/**
 * 数学题干安全摘要截断器：
 * 绝不从 $...$ 或 $$...$$ 数学定界符内部硬截断字符串，避免「举一反三」等预览卡片将未闭合 LaTeX 源码原样吐出。
 */
export function buildSafeQuestionPreview(raw: string, maxChars = 96): string {
  const cleaned = String(raw || '')
    .replace(/^【[^】]{2,40}】/, '')
    .replace(/!\[[^\]]*\]\([^)]+\)/g, '[配图]')
    .replace(/\r?\n+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()

  if (!cleaned) return ''

  // 将卡片摘要里的块级 $$...$$ 与 \(...\) / \[...\] 定界符统一归一化为行内 $...$（内部换行转空格），避免卡片内换行破裂或单行 $ 失配
  const inlineNormalized = cleaned
    .replace(/\\\[([\s\S]*?)\\\]/g, (_m, inner) => {
      const body = String(inner || '').replace(/\s+/g, ' ').trim()
      return body ? `$${body}$` : ''
    })
    .replace(/\\\(([\s\S]*?)\\\)/g, (_m, inner) => {
      const body = String(inner || '').replace(/\s+/g, ' ').trim()
      return body ? `$${body}$` : ''
    })
    .replace(/\$\$([\s\S]*?)\$\$/g, (_m, inner) => {
      const body = String(inner || '').replace(/\s+/g, ' ').trim()
      return body ? `$${body}$` : ''
    })

  // 扫描所有成对数学公式区间，确保截断点绝不落在某个 $...$ 公式中间
  const tokens: Array<{ text: string; isMath: boolean }> = []
  const mathRe = /(?<!\\)\$(?!\$)([^\n$]+?)(?<!\\)\$(?!\$)/g
  let lastIdx = 0
  let m: RegExpExecArray | null
  while ((m = mathRe.exec(inlineNormalized)) !== null) {
    if (m.index > lastIdx) {
      tokens.push({ text: inlineNormalized.slice(lastIdx, m.index), isMath: false })
    }
    tokens.push({ text: m[0], isMath: true })
    lastIdx = m.index + m[0].length
  }
  if (lastIdx < inlineNormalized.length) {
    // 若末尾残留孤立未闭合 $，剥离转义或剔除后续半截公式避免原样露出源码
    const tail = inlineNormalized.slice(lastIdx)
    const strayDollarIdx = tail.search(/(?<!\\)\$/)
    const safeTail = strayDollarIdx >= 0 ? tail.slice(0, strayDollarIdx).trimEnd() : tail
    if (safeTail) {
      tokens.push({ text: safeTail, isMath: false })
    }
  }

  let out = ''
  let visibleLen = 0
  let truncated = false

  for (const tk of tokens) {
    if (tk.isMath) {
      // 对包含复杂矩阵等超长公式，如果放在摘要中完全超限，改用直观紧凑公式占位标识或尽量完整保留首条公式
      const mathVisibleEstimate = tk.text.replace(/\\[a-zA-Z]+|[${}\s^_]/g, '').length + 4
      if (visibleLen > 0 && visibleLen + mathVisibleEstimate > maxChars + 28) {
        truncated = true
        break
      }
      out += tk.text
      visibleLen += mathVisibleEstimate
    } else {
      const remain = maxChars - visibleLen
      if (remain <= 0) {
        truncated = true
        break
      }
      if (tk.text.length <= remain) {
        out += tk.text
        visibleLen += tk.text.length
      } else {
        out += tk.text.slice(0, remain).trimEnd()
        truncated = true
        break
      }
    }
  }

  const finalStr = out.trim()
  return truncated ? `${finalStr}…` : finalStr
}
