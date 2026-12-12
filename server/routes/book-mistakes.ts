import { Router } from 'express'
import { database } from '../db/database.js'
import { matchSyllabusNode } from '../data/syllabus.js'
import { getRequestVaultPath } from '../services/user-sandbox.js'
import { appendMistakeToConceptPage } from '../services/syllabus-wiki-scaffold.js'

export const bookMistakesRouter = Router()

const VALID_REASONS = new Set(['概念不清', '计算失误', '没思路'])

function inferCoursewareId(domain: string, subject: string, chapterName: string, note: string): string {
  if (domain !== 'cs_408') return ''
  const text = `${subject} ${chapterName} ${note}`.toLowerCase()
  if (/pv|信号量|同步|互斥|生产者|消费者|读者|写者/.test(text)) return 'cw-pv-sync-mutex'
  if (/页表|虚拟内存|虚拟存储|tlb|地址转换|分段|分页/.test(text)) return 'cw-two-level-paging'
  if (/页面置换|lru|fifo|opt|缺页|抖动/.test(text)) return 'cw-page-replacement'
  if (/银行家|死锁|安全序列/.test(text)) return 'cw-banker-algorithm'
  if (/cache|高速缓存|组相联|直接映射|全相联|命中率/.test(text)) return 'cw-cache-mapping'
  if (/流水线|冒险|旁路|forwarding|指令周期/.test(text)) return 'cw-cpu-pipeline'
  if (/ieee|754|浮点|补码|原码|定点数/.test(text)) return 'cw-ieee754-float'
  if (/存储器|字位扩展|74ls138|片选|ram|rom/.test(text)) return 'cw-memory-expansion'
  if (/排序|快排|堆排序|归并|希尔|稳定性/.test(text)) return 'cw-sorting-algorithms'
  if (/avl|平衡二叉树|旋转/.test(text)) return 'cw-avl-tree'
  if (/kmp|模式匹配|next/.test(text)) return 'cw-kmp-match'
  if (/dijkstra|最短路径|floyd|拓扑|关键路径/.test(text)) return 'cw-dijkstra-graph'
  if (/拥塞控制|慢开始|拥塞避免|快重传|快恢复/.test(text)) return 'cw-tcp-congestion'
  if (/tcp|三次握手|四次挥手|状态机/.test(text)) return 'cw-tcp-protocol'
  if (/csma|碰撞|退避|以太网|争用期/.test(text)) return 'cw-csma-cd'
  return ''
}

// 获取习题册错题列表与到期汇总
bookMistakesRouter.get('/book-mistakes', (req, res) => {
  try {
    const userId = req.user?.id || 'default'
    const status = (req.query.status as 'active' | 'mastered' | 'all') || 'active'
    const domain = req.query.domain ? String(req.query.domain) : undefined
    const bookId = req.query.bookId ? String(req.query.bookId) : undefined
    const questionType = req.query.questionType ? String(req.query.questionType) : undefined
    const dueOnly = req.query.dueOnly === 'true' || req.query.dueOnly === '1'

    const items = database.listBookMistakes(userId, {
      status,
      domain,
      bookId,
      questionType,
      dueOnly,
    })
    const summary = database.getBookMistakeSummary(userId, undefined, domain)

    res.json({
      items,
      summary: {
        activeCount: summary.activeCount,
        dueCount: summary.dueCount,
        masteredCount: summary.masteredCount,
      },
      dueItems: summary.dueItems,
    })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '读取习题册错题失败' })
  }
})

// 3 步秒录一道习题册错题
bookMistakesRouter.post('/book-mistakes', (req, res) => {
  try {
    const userId = req.user?.id || 'default'
    const {
      bookId,
      bookName,
      domain,
      subject,
      chapterId,
      chapterName,
      questionNo,
      reason,
      questionType,
      syllabusId,
      coursewareId,
      photoData,
      note,
    } = req.body as Record<string, string | undefined>

    if (!bookId || !bookName || !chapterName || !questionNo || !reason) {
      res.status(400).json({ error: '请填写完整的书名、章节、题号和错因' })
      return
    }

    const cleanQuestionNo = String(questionNo).trim().slice(0, 32)
    if (!cleanQuestionNo) {
      res.status(400).json({ error: '题号不能为空' })
      return
    }

    const cleanReason = VALID_REASONS.has(String(reason).trim())
      ? String(reason).trim()
      : String(reason).trim().slice(0, 24) || '概念不清'

    const cleanPhoto = typeof photoData === 'string' ? photoData.trim() : ''
    if (cleanPhoto.length > 600_000) {
      res.status(400).json({ error: '图片体积过大，请压缩后再上传' })
      return
    }
    if (cleanPhoto && !/^data:image\/(png|jpeg|jpg|webp);base64,/i.test(cleanPhoto)) {
      res.status(400).json({ error: '仅支持 PNG / JPG / WebP 图片格式' })
      return
    }

    const finalDomain = domain ? String(domain).trim() : 'math'
    const finalSubject = subject ? String(subject).trim() : finalDomain === 'cs_408' ? '408综合' : '考研数学'
    const cleanChapter = String(chapterName).trim().slice(0, 100)
    const cleanNote = typeof note === 'string' ? note.trim().slice(0, 800) : ''

    let resolvedSyllabusId = typeof syllabusId === 'string' ? syllabusId.trim() : ''
    if (!resolvedSyllabusId && (finalDomain === 'cs_408' || finalDomain === 'math')) {
      const matched = matchSyllabusNode(finalDomain, `${finalSubject} ${cleanChapter} ${cleanNote}`)
      if (matched) resolvedSyllabusId = matched.id
    }

    const resolvedCoursewareId =
      (typeof coursewareId === 'string' && coursewareId.trim()) ||
      inferCoursewareId(finalDomain, finalSubject, cleanChapter, cleanNote)

    const { item, isDuplicateBumped } = database.createOrBumpBookMistake({
      userId,
      bookId: String(bookId).trim().slice(0, 64),
      bookName: String(bookName).trim().slice(0, 80),
      domain: finalDomain,
      subject: finalSubject.slice(0, 60),
      chapterId: String(chapterId || cleanChapter).trim().slice(0, 64),
      chapterName: cleanChapter,
      questionNo: cleanQuestionNo,
      reason: cleanReason,
      questionType: typeof questionType === 'string' ? questionType.trim().slice(0, 60) : '',
      syllabusId: resolvedSyllabusId,
      coursewareId: resolvedCoursewareId,
      photoData: cleanPhoto,
      note: cleanNote,
    })

    // 自动将错题挂到对应考点页的「易错点」小节（不阻塞错题主流程）
    const conceptLink = appendMistakeToConceptPage(getRequestVaultPath(req), {
      syllabusId: resolvedSyllabusId || undefined,
      domain: finalDomain,
      subject: finalSubject,
      title: `${item.bookName} ${item.chapterName} 第${item.questionNo}题`,
      reason: cleanReason,
      detail: cleanNote,
    })

    res.json({
      success: true,
      item,
      isDuplicateBumped,
      conceptNotePath: conceptLink?.notePath,
      message: isDuplicateBumped
        ? `已更新 ${item.bookName} ${item.chapterName} 第 ${item.questionNo} 题（累计错 ${item.wrongCount} 次，明天提醒重做）`
        : `已记录！将在 1、3、7、15 天后提醒重做 ${item.bookName} ${item.chapterName} 第 ${item.questionNo} 题`,
    })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '保存习题册错题失败' })
  }
})

// 重做反馈：做对了进阶（1->3->7->15天->移出），做错了重置第1天
bookMistakesRouter.post('/book-mistakes/:id/review', (req, res) => {
  try {
    const userId = req.user?.id || 'default'
    const { id } = req.params
    const { result, masterNow } = req.body as { result?: 'correct' | 'wrong'; masterNow?: boolean }
    if (result !== 'correct' && result !== 'wrong') {
      res.status(400).json({ error: 'result 必须为 correct 或 wrong' })
      return
    }
    const { item, message } = database.reviewBookMistake(id, userId, result, Boolean(masterNow))
    if (!item) {
      res.status(404).json({ error: message || '错题不存在' })
      return
    }
    res.json({ success: true, item, message })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '更新重做状态失败' })
  }
})

// 更新错因/题型/备注
bookMistakesRouter.patch('/book-mistakes/:id', (req, res) => {
  try {
    const userId = req.user?.id || 'default'
    const { id } = req.params
    const patch = req.body as Record<string, any>
    const updated = database.updateBookMistake(id, userId, {
      reason: typeof patch.reason === 'string' ? patch.reason.trim().slice(0, 24) : undefined,
      questionType: typeof patch.questionType === 'string' ? patch.questionType.trim().slice(0, 60) : undefined,
      syllabusId: typeof patch.syllabusId === 'string' ? patch.syllabusId.trim().slice(0, 64) : undefined,
      coursewareId: typeof patch.coursewareId === 'string' ? patch.coursewareId.trim().slice(0, 64) : undefined,
      note: typeof patch.note === 'string' ? patch.note.trim().slice(0, 800) : undefined,
      status: patch.status === 'active' || patch.status === 'mastered' ? patch.status : undefined,
    })
    if (!updated) {
      res.status(404).json({ error: '错题记录不存在' })
      return
    }
    res.json({ success: true, item: updated })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '更新失败' })
  }
})

// 删除习题册错题
bookMistakesRouter.delete('/book-mistakes/:id', (req, res) => {
  try {
    const userId = req.user?.id || 'default'
    const { id } = req.params
    const ok = database.deleteBookMistake(id, userId)
    if (!ok) {
      res.status(404).json({ error: '错题记录不存在' })
      return
    }
    res.json({ success: true })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '删除失败' })
  }
})

// 导出兼容 Obsidian 的 Markdown 错题清单（支持按学科域隔离导出）
bookMistakesRouter.get('/book-mistakes/export-md', (req, res) => {
  try {
    const userId = req.user?.id || 'default'
    const domain = req.query.domain ? String(req.query.domain) : undefined
    const items = database.listBookMistakes(userId, { status: 'all', domain })
    const domainTitle =
      domain === 'cs_408'
        ? '408 计算机习题册错题清单'
        : domain === 'math'
          ? '考研数学习题册错题清单'
          : domain === 'politics'
            ? '考研政治习题册错题清单'
            : '考研习题册错题清单'
    const filePrefix =
      domain === 'cs_408'
        ? '408习题册错题清单'
        : domain === 'math'
          ? '考研数学习题册错题清单'
          : domain === 'politics'
            ? '考研政治习题册错题清单'
            : '考研习题册错题清单'
    const lines: string[] = [
      '---',
      'tags: [考研错题本, 习题册秒录]',
      `exportedAt: ${new Date().toISOString()}`,
      '---',
      '',
      `# ${domainTitle}`,
      '',
    ]

    const grouped = new Map<string, typeof items>()
    for (const item of items) {
      const key = `${item.bookName}（${item.subject}）`
      if (!grouped.has(key)) grouped.set(key, [])
      grouped.get(key)!.push(item)
    }

    for (const [bookTitle, list] of grouped.entries()) {
      lines.push(`## ${bookTitle}`, '')
      for (const it of list) {
        const mark = it.status === 'mastered' ? '[x]' : '[ ]'
        const typeTag = it.questionType ? ` · 题型:${it.questionType}` : ''
        const noteSuffix = it.note ? ` — ${it.note}` : ''
        lines.push(
          `- ${mark} **${it.chapterName} 第 ${it.questionNo} 题** | 错因：\`${it.reason}\`${typeTag} | 下次重做：${it.nextReviewAt}${noteSuffix}`
        )
      }
      lines.push('')
    }

    res.json({
      filename: `${filePrefix}-${new Date().toISOString().slice(0, 10)}.md`,
      markdown: lines.join('\n'),
      count: items.length,
    })
  } catch (err: any) {
    res.status(500).json({ error: err?.message || '导出失败' })
  }
})
