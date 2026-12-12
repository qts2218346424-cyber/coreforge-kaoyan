/**
 * 课堂学习课程 · 考纲检查
 *
 *   npm run check:courses            # 检查并输出覆盖情况
 *   npm run check:courses -- --quiet # 只输出问题
 *
 * 失败（退出码 1）：已上线课时没标考点、考点 id 不存在或不属于本科目、课程文字出现 error 级超纲词。
 * 提示：warn 级超纲词、还没有课的大纲考点。
 */
import { COURSES, OUT_OF_SYLLABUS, getSubjectSyllabus, getSyllabusPoint, type Lesson } from '../src/data/courses'

const quiet = process.argv.includes('--quiet')

/** 英文/数字术语按整词匹配（避免 FCFS 命中 CFS），中文术语按子串匹配。 */
function hasTerm(text: string, term: string): boolean {
  const t = term.toLowerCase()
  const lower = text.toLowerCase()
  if (!/^[\x20-\x7e]+$/.test(term)) return lower.includes(t)
  const esc = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
  return new RegExp(`(^|[^a-z0-9])${esc}($|[^a-z0-9])`).test(lower)
}
const errors: string[] = []
const warns: string[] = []

/** 收集一节课里所有字符串（标题、正文、选项、解析、代码…） */
function collectText(value: unknown, out: string[] = []): string[] {
  if (typeof value === 'string') out.push(value)
  else if (Array.isArray(value)) value.forEach(v => collectText(v, out))
  else if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value)) {
      if (k === 'id' || k === 'syllabus' || k === 'examLink') continue
      collectText(v, out)
    }
  }
  return out
}

for (const course of COURSES) {
  const syl = getSubjectSyllabus(course.subject)
  if (!syl) {
    errors.push(`[${course.title}] 没有对应的大纲（syllabus.ts 里缺 subject=「${course.subject}」）`)
    continue
  }
  const terms = OUT_OF_SYLLABUS[course.subject] ?? []
  const covered = new Map<string, string[]>()

  for (const chapter of course.chapters) {
    if (chapter.status !== 'ready') continue
    for (const lesson of chapter.lessons as Lesson[]) {
      const where = `[${course.title} / ${chapter.title} / ${lesson.title}]`
      if (!lesson.syllabus?.length) errors.push(`${where} 没有标注大纲考点（Lesson.syllabus）`)
      for (const id of lesson.syllabus ?? []) {
        const hit = getSyllabusPoint(id)
        if (!hit) errors.push(`${where} 考点 id 不存在：${id}`)
        else if (hit.subject !== course.subject) errors.push(`${where} 考点 ${id} 属于「${hit.subject}」，不是本课程科目`)
        else covered.set(id, [...(covered.get(id) ?? []), lesson.title])
      }
      const text = collectText(lesson.steps).join('\n') + '\n' + lesson.title + '\n' + lesson.goal
      for (const t of terms) {
        if (hasTerm(text, t.term)) {
          const msg = `${where} 出现超纲词「${t.term}」${t.note ? `（${t.note}）` : ''}`
          if (t.level === 'error') errors.push(msg)
          else warns.push(msg)
        }
      }
    }
  }

  if (!quiet) {
    const all = syl.sections.flatMap(s => s.points)
    console.log(`\n■ ${course.title}  大纲覆盖 ${covered.size}/${all.length}（${syl.source}）`)
    for (const sec of syl.sections) {
      console.log(`  ${sec.title}`)
      for (const pt of sec.points) {
        const by = covered.get(pt.id)
        const exams = pt.exams ? ` [${pt.exams.join('/')}]` : ''
        console.log(`    ${by ? '✓' : '·'} ${pt.id} ${pt.title}${exams}${by ? ` ← ${by.join('、')}` : ''}`)
      }
    }
  }
}

if (warns.length) {
  console.log(`\n提示 ${warns.length} 条：`)
  warns.forEach(w => console.log('  ! ' + w))
}
if (errors.length) {
  console.error(`\n问题 ${errors.length} 条：`)
  errors.forEach(e => console.error('  ✗ ' + e))
  process.exit(1)
}
console.log('\n考纲检查通过')
