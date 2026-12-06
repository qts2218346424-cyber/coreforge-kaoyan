import { Router } from 'express'
import { config, anthropic, markSelfWrite, invalidateCache, resolveCustomization } from '../context.js'
import { createFile } from '../vault-parser.js'
import { calculateSM2 } from '../algorithms/sm2.js'
import { requireAuth } from '../middleware/auth.js'
import {
  type FlashcardItem,
  resolveFlashcardVaultDir,
  loadFlashcardsForVault,
  saveFlashcardsForVault,
  markFlashcardDeleted,
} from '../services/flashcard-store.js'

export type { FlashcardItem }
export const flashcardsRouter = Router()

// 仅校验属于 flashcardsRouter 自身的路径，确保绝不越界拦截其他同级路由器
flashcardsRouter.use((req, res, next) => {
  if (req.path !== '/flashcards' && !req.path.startsWith('/flashcards/')) {
    next()
    return
  }
  requireAuth(req, res, next)
})

// ===== API 端点实现（每个用户独立沙箱存储，与公共讲义完全分离，互不冲突）=====

// 1. 获取闪卡列表
flashcardsRouter.get('/flashcards/list', (req, res) => {
  try {
    const { domain, subject, forgottenOnly } = req.query as {
      domain?: string
      subject?: string
      forgottenOnly?: string
    }

    const vaultDir = resolveFlashcardVaultDir(req)
    let cards = loadFlashcardsForVault(vaultDir)

    if (domain && domain !== 'all') {
      cards = cards.filter(c => c.domain === domain)
    }
    if (subject && subject !== 'all') {
      cards = cards.filter(c => c.subject === subject)
    }
    if (forgottenOnly === 'true') {
      cards = cards.filter(c => c.isForgotten)
    }

    res.json({
      success: true,
      cards,
      totalCount: cards.length,
      forgottenCount: cards.filter(c => c.isForgotten).length,
      dueCount: cards.filter(c => {
        if (!c.nextReviewAt) return true
        return new Date(c.nextReviewAt) <= new Date()
      }).length
    })
  } catch (err: any) {
    res.status(500).json({ error: err.message || '获取闪卡列表失败' })
  }
})

// 2. 创建新闪卡
flashcardsRouter.post('/flashcards/create', (req, res) => {
  try {
    const {
      title,
      domain = 'cs_408',
      subject = '操作系统',
      chapter = '核心考点',
      front,
      back,
      mnemonic,
      pitfall,
      isForgotten = true,
      difficulty = 'medium',
      tags = []
    } = req.body

    if (!title?.trim() || !front?.trim() || !back?.trim()) {
      res.status(400).json({ error: '标题、正面问题和背面解析不能为空' })
      return
    }

    const vaultDir = resolveFlashcardVaultDir(req)
    const cards = loadFlashcardsForVault(vaultDir)
    const customStudy = resolveCustomization(config).study
    const now = new Date().toISOString()
    const newCard: FlashcardItem = {
      id: `fc-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      title: title.trim(),
      domain,
      subject,
      chapter,
      front: front.trim(),
      back: back.trim(),
      mnemonic: mnemonic?.trim(),
      pitfall: pitfall?.trim(),
      isForgotten: Boolean(isForgotten),
      difficulty,
      tags: Array.isArray(tags) ? tags : [subject, '自定义考点'],
      repetition: 0,
      intervalDays: 1,
      easinessFactor: customStudy.initialEasinessFactor,
      reviewCount: 0,
      masteryLevel: isForgotten ? 0 : 1,
      nextReviewAt: new Date(Date.now() + 86400000).toISOString().split('T')[0],
      createdAt: now,
      updatedAt: now
    }

    cards.unshift(newCard)
    saveFlashcardsForVault(vaultDir, cards)
    res.json({ success: true, card: newCard })
  } catch (err: any) {
    res.status(500).json({ error: err.message || '创建卡片失败' })
  }
})

// 3. 更新闪卡
flashcardsRouter.put('/flashcards/:id', (req, res) => {
  try {
    const id = String(req.params.id || '')
    const updates = req.body
    const vaultDir = resolveFlashcardVaultDir(req)
    const cards = loadFlashcardsForVault(vaultDir)
    const idx = cards.findIndex(c => c.id === id)

    if (idx === -1) {
      res.status(404).json({ error: '卡片不存在' })
      return
    }

    cards[idx] = {
      ...cards[idx],
      ...updates,
      id: cards[idx].id,
      updatedAt: new Date().toISOString()
    }

    saveFlashcardsForVault(vaultDir, cards)
    res.json({ success: true, card: cards[idx] })
  } catch (err: any) {
    res.status(500).json({ error: err.message || '更新卡片失败' })
  }
})

// 4. 切换易忘状态 (⭐ 容易遗忘)
flashcardsRouter.post('/flashcards/toggle-forgotten', (req, res) => {
  try {
    const { id, isForgotten } = req.body as { id: string; isForgotten?: boolean }
    const vaultDir = resolveFlashcardVaultDir(req)
    const cards = loadFlashcardsForVault(vaultDir)
    const card = cards.find(c => c.id === id)

    if (!card) {
      res.status(404).json({ error: '未找到指定卡片' })
      return
    }

    card.isForgotten = typeof isForgotten === 'boolean' ? isForgotten : !card.isForgotten
    card.updatedAt = new Date().toISOString()
    if (card.isForgotten && card.masteryLevel > 1) {
      card.masteryLevel = 1
    }

    saveFlashcardsForVault(vaultDir, cards)
    res.json({ success: true, card })
  } catch (err: any) {
    res.status(500).json({ error: err.message || '更新易忘标记失败' })
  }
})

// 5. 记录复习结果（结合 SM-2 艾宾浩斯间隔算法）
flashcardsRouter.post('/flashcards/review', (req, res) => {
  try {
    const { id, remembered, grade: rawGrade } = req.body as {
      id: string
      remembered: boolean
      grade?: number
    }

    const vaultDir = resolveFlashcardVaultDir(req)
    const cards = loadFlashcardsForVault(vaultDir)
    const card = cards.find(c => c.id === id)

    if (!card) {
      res.status(404).json({ error: '卡片不存在' })
      return
    }

    // 若未传入显式 grade，则根据 remembered 自适应评分
    const grade = typeof rawGrade === 'number' ? rawGrade : (remembered ? 4 : 1)
    const sm2Result = calculateSM2(
      {
        repetition: card.repetition,
        intervalDays: card.intervalDays,
        easinessFactor: card.easinessFactor,
        reviewCount: card.reviewCount,
      },
      grade
    )

    card.repetition = sm2Result.repetition
    card.intervalDays = sm2Result.intervalDays
    card.easinessFactor = sm2Result.easinessFactor
    card.reviewCount = sm2Result.reviewCount
    card.lastReviewedAt = sm2Result.lastReviewAt
    card.nextReviewAt = sm2Result.nextReviewAt

    if (remembered) {
      card.masteryLevel = Math.min(3, card.masteryLevel + 1)
      if (card.masteryLevel >= 3) {
        card.isForgotten = false // 牢固掌握后可自动从易忘队列毕业
      }
    } else {
      card.masteryLevel = 0
      card.isForgotten = true // 遗忘时重新挂星
    }
    card.updatedAt = new Date().toISOString()

    saveFlashcardsForVault(vaultDir, cards)
    res.json({ success: true, card, sm2Result })
  } catch (err: any) {
    res.status(500).json({ error: err.message || '复习记录失败' })
  }
})

// 6. 删除卡片
flashcardsRouter.delete('/flashcards/:id', (req, res) => {
  try {
    const id = String(req.params.id || '')
    const vaultDir = resolveFlashcardVaultDir(req)
    let cards = loadFlashcardsForVault(vaultDir)
    const lenBefore = cards.length
    cards = cards.filter(c => c.id !== id)

    if (cards.length === lenBefore) {
      res.status(404).json({ error: '卡片未找到' })
      return
    }

    saveFlashcardsForVault(vaultDir, cards)
    markFlashcardDeleted(vaultDir, id)

    res.json({ success: true, message: '卡片已成功删除' })
  } catch (err: any) {
    res.status(500).json({ error: err.message || '删除卡片失败' })
  }
})

// 7. AI 一键提炼知识点闪卡
flashcardsRouter.post('/flashcards/ai-generate', async (req, res) => {
  try {
    const { concept, text, subject = '操作系统', domain = 'cs_408' } = req.body

    if (!concept && !text) {
      res.status(400).json({ error: '请输入想提炼的知识点概念或提供讲义文本' })
      return
    }

    const inputDesc = concept ? `知识点概念：${concept}` : `讲义/参考书片段：\n${text.slice(0, 3000)}`
    const prompt = `你是一个深谙全国硕士研究生招生考试（408计算机综合、考研数学与考研政治/马原）的顶级命题与记忆学专家。
请根据以下知识点，制作 1 张极其精准、适合考研反复背诵的知识点记忆闪卡 (Flashcard)：

【知识点输入】：
学科：${subject}
${inputDesc}

【任务要求】：
1. title: 简短明了的知识点名称（10-25字）；
2. front: 正面记忆提问。设计成考研高频设问形式，直击该知识点的核心机制与极易混淆处；
3. back: 背面深度解析。分点列出核心考点要点、机制原理、核心公式（支持 KaTeX LaTeX $...$），排版清晰美观；
4. mnemonic: 记忆口诀/速记技巧。编一个琅琅上口、通俗生动的考研助记口诀；
5. pitfall: 考研命题陷阱。点出统考大题或选择题最常见的易错干扰项或丢分陷阱；
6. chapter: 推断所属章节（如：存储系统、进程管理、线性表、极限等）。

请严格只输出合法的 JSON 格式，禁止输出任何前缀或 markdown 外的多余字符：
{
  "title": "知识点标题",
  "chapter": "所属章节",
  "front": "正面考研提问",
  "back": "背面核心解析要点与公式",
  "mnemonic": "朗朗上口的速记口诀",
  "pitfall": "典型命题陷阱分析",
  "difficulty": "medium",
  "tags": ["${subject}", "核心考点"]
}`

    let cardData: any = null
    if (anthropic) {
      try {
        const model = config.ai?.model || 'deepseek-flash'
        const aiRes: any = await anthropic.messages.create({
          model,
          max_tokens: 2500,
          system: '你是一个严格输出结构化 JSON 的考研知识卡片生成引擎。只输出纯 JSON 对象，格式规范。',
          messages: [{ role: 'user', content: prompt }]
        })

        let raw = ''
        if (Array.isArray(aiRes.content)) {
          const t = aiRes.content.find((c: any) => c.type === 'text')
          raw = t?.text || aiRes.content[0]?.text || ''
        } else if (typeof aiRes.content === 'string') {
          raw = aiRes.content
        }

        const jsonMatch = raw.match(/\{[\s\S]*\}/)
        if (jsonMatch) {
          cardData = JSON.parse(jsonMatch[0])
        }
      } catch (aiErr: any) {
        console.warn('AI generate flashcard failed, fallback to heuristic template:', aiErr.message)
      }
    }

    if (!cardData) {
      const targetName = concept || '408核心概念'
      cardData = {
        title: `${targetName} 核心机制与考点精解`,
        chapter: `${subject}高频章节`,
        front: `关于【${targetName}】，其核心定义、工作机理与在系统中的关键作用是什么？`,
        back: `### 核心考点机制\n1. **基本定义**：${targetName} 是该学科的重要考研考点；\n2. **实现原理**：注重掌握其硬件/软件运行环境与状态转移；\n3. **考研真题考法**：常以综合大题或核心选择题形式考查对比与计算。`,
        mnemonic: `💡 记忆口诀：吃透${targetName}概念理，区分物理与逻辑；公式定义记牢固，真题大题不丢分。`,
        pitfall: `⚠️ 典型陷阱：注意不要混淆概念的适用边界与前提条件。`,
        difficulty: 'medium',
        tags: [subject, '考研必背']
      }
    }

    res.json({
      success: true,
      cardData: {
        domain,
        subject,
        ...cardData
      }
    })
  } catch (err: any) {
    res.status(500).json({ error: err.message || 'AI 生成闪卡失败' })
  }
})

// 8. 导出闪卡到当前用户专属知识库 (wiki/03-记忆闪卡/)
// 支持通过 req.body.cardIds 指定要保存的卡片 ID 列表；未传 cardIds 时保持兼容全量导出
flashcardsRouter.post('/flashcards/export-obsidian', (req, res) => {
  try {
    const vaultDir = resolveFlashcardVaultDir(req)
    const allCards = loadFlashcardsForVault(vaultDir)
    let cards = allCards

    const rawCardIds = req.body?.cardIds
    if (rawCardIds !== undefined) {
      if (!Array.isArray(rawCardIds)) {
        res.status(400).json({ error: 'cardIds 参数格式错误，需为字符串数组' })
        return
      }
      const requestedIds = Array.from(
        new Set(rawCardIds.map(id => String(id || '').trim()).filter(Boolean))
      )
      if (requestedIds.length === 0) {
        res.status(400).json({ error: '请至少选择 1 张要保存到知识库的闪卡' })
        return
      }
      const idSet = new Set(requestedIds)
      cards = allCards.filter(c => idSet.has(c.id))
      if (cards.length === 0) {
        res.status(404).json({ error: '未找到所选闪卡，请刷新后重试' })
        return
      }
    }

    const vaultCfg = resolveCustomization(config).vault
    const targetDir = vaultCfg.flashcardsDir || 'wiki/03-记忆闪卡'
    const writeFrontmatter = vaultCfg.autoWriteFrontmatter !== false
    let exportedCount = 0

    for (const card of cards) {
      const cleanTitle = card.title.replace(/[\\/:*?"<>|]/g, '_')
      const filePath = `${targetDir}/${card.subject}/${cleanTitle}.md`
      const frontmatterBlock = writeFrontmatter
        ? `---
title: ${card.title}
type: flashcard
flashcardId: ${card.id}
domain: ${card.domain}
subject: ${card.subject}
chapter: ${card.chapter || '核心考点'}
isForgotten: ${card.isForgotten}
masteryLevel: ${card.masteryLevel}
reviewCount: ${card.reviewCount}
tags: [${card.tags.join(', ')}]
updated: ${new Date().toISOString().split('T')[0]}
---

`
        : ''
      const content = `${frontmatterBlock}# 🎴 考研记忆闪卡：${card.title}

> **学科**：${card.subject} · ${card.chapter || '通用考点'}  
> **易忘状态**：${card.isForgotten ? '🔥 重点易忘标记' : '✅ 正常掌握'}  
> **艾宾浩斯复习轮次**：第 ${card.repetition} 轮 (已复习 ${card.reviewCount} 次)

---

## ❓ 记忆挑战（正面提问）

${card.front}

---

## 💡 核心解析与机理（背面答案）

${card.back}

${card.mnemonic ? `\n> **${card.mnemonic}**\n` : ''}
${card.pitfall ? `\n> **${card.pitfall}**\n` : ''}
`

      createFile(vaultDir, filePath, content)
      markSelfWrite(filePath)
      card.sourceNotePath = filePath
      exportedCount++
    }

    if (exportedCount > 0) {
      saveFlashcardsForVault(vaultDir, allCards)
    }

    invalidateCache(req.user?.id)
    res.json({
      success: true,
      exportedCount,
      exportedIds: cards.map(c => c.id),
      message: `已将选中的 ${exportedCount} 张个人记忆闪卡写入专属知识库 (${targetDir})！`,
      targetDir
    })
  } catch (err: any) {
    res.status(500).json({ error: err.message || '导出 Obsidian 失败' })
  }
})
