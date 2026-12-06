import { useMemo } from 'react'
import { splitPassageMarks } from '../../data/englishPassageUtils'

/**
 * 篇章段落文本渲染：把 (41)~(50) 题号标记渲染成可点击徽标，
 * 英语一翻译 (46)~(50) 标记后的原句按原卷样式加下划线。
 * 无标记的段落原样输出纯文本，不影响点词查词。
 */
export default function MarkedPassageText({
  text,
  segments,
  activeNum,
  onJump,
}: {
  text: string
  /** 翻译题号 → 待译原句（collectUnderlinedSegments 的结果） */
  segments?: Map<number, string>
  /** 当前所在题号，对应标记高亮 */
  activeNum?: number
  onJump?: (num: number) => void
}) {
  const pieces = useMemo(() => splitPassageMarks(text, segments), [text, segments])
  if (pieces.length === 1 && pieces[0].kind === 'text') return <>{text}</>

  return (
    <>
      {pieces.map((pc, i) => {
        if (pc.kind === 'text') return <span key={i}>{pc.text}</span>
        const active = activeNum === pc.num
        return (
          <span key={i}>
            <button
              type="button"
              onClick={() => pc.num && onJump?.(pc.num)}
              title={`跳转至第 ${pc.num} 题`}
              className={`inline-flex items-center mx-0.5 px-1.5 rounded-md border font-mono text-[0.72em] font-bold align-[0.1em] cursor-pointer select-none transition-colors ${
                active
                  ? 'bg-indigo-600 border-indigo-700 text-white'
                  : 'bg-indigo-50 dark:bg-indigo-950/60 border-indigo-200 dark:border-indigo-800 text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100'
              }`}
            >
              {pc.num}
            </button>
            {pc.underlined && (
              <span
                data-underlined="true"
                className={`inline underline decoration-2 underline-offset-[5px] decoration-indigo-600/85 dark:decoration-indigo-400/90 border-b-2 border-indigo-500/75 dark:border-indigo-400/80 pb-[1px] ${
                  active ? 'bg-indigo-100/75 dark:bg-indigo-950/60 rounded-xs px-0.5' : ''
                }`}
              >
                {pc.underlined}
              </span>
            )}
          </span>
        )
      })}
    </>
  )
}
