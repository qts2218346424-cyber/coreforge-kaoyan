/**
 * 真题缺图审计：npx tsx scripts/audit-exam-figures.ts
 * 列出 ① 题干/选项提到图（如图、【图】、题X图…）但没有任何图片的题；
 *      ② 仍引用外链图片（国内可能打不开）或相对路径图片的题；
 *      ③ 引用的本地图片文件不存在的题。
 * 已确认无需配图的题（表格/代码已在文字中）写在 NO_FIGURE_NEEDED 里。
 */
import { existsSync } from 'fs'
import { join } from 'path'
import { ALL_EXAM_PAPERS, ALL_ENGLISH_REAL_PAPERS } from '../src/data/examPapers/index'
import { NO_FIGURE_NEEDED } from './exam-figures-no-need'

const FIG_RE = /如图|见图|下图|图示|图中|【图】|【表】|附图|图形如|阴影部分|题\s*\d+(\s*[～~-]\s*\d+)?\s*图/
const IMG_RE = /!\[[^\]]*\]\(([^)\s]+)\)/g
const seen = new Set<string>()
const missing: string[] = []
const external: string[] = []
const broken: string[] = []
for (const p of [...ALL_EXAM_PAPERS, ...ALL_ENGLISH_REAL_PAPERS]) {
  if (seen.has(p.id)) continue
  seen.add(p.id)
  for (const q of p.questions) {
    const passage = q.passageId ? p.passages?.find((x) => x.id === q.passageId)?.text || '' : ''
    const text = [q.question, ...(q.options || []), passage].join('\n')
    const srcs = [...text.matchAll(IMG_RE)].map((m) => m[1])
    const tag = `${p.category} ${p.year} 第${q.paperQuestionNumber}题 (${q.id})`
    if (srcs.length === 0 && (q.hasFigure || FIG_RE.test(text)) && !NO_FIGURE_NEEDED.has(q.id)) missing.push(tag)
    for (const s of srcs) {
      if (/^https?:\/\//.test(s)) external.push(`${tag} → ${s}`)
      else if (!s.startsWith('/')) broken.push(`${tag} → ${s}（相对路径）`)
      else if (!existsSync(join(process.cwd(), 'public', s))) broken.push(`${tag} → ${s}（文件不存在）`)
    }
  }
}
const show = (title: string, list: string[]) => {
  console.log(`\n## ${title}：${list.length}`)
  list.forEach((l) => console.log(`- ${l}`))
}
show('提到图但无图片', missing)
show('外链图片', external)
show('图片路径失效', broken)
process.exitCode = missing.length + broken.length > 0 ? 1 : 0
