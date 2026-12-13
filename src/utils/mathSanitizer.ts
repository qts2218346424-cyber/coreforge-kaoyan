/**
 * 修复在 JSON / JS 字符串拼接过程中被误转义为 ASCII 控制字符的 LaTeX 命令：
 * - \f (0x0c): \frac, \forall
 * - \b (0x08): \beta, \begin, \binom, \bar, \boxed, \big, \bigl, \bigr, \bf
 * - \t (0x09): \to, \times, \theta, \text, \textrm, \textbf, \tan, \tau, \tfrac, \triangle, \tilde, \top
 * - \r (0x0d): \right, \rightarrow, \rho, \rangle
 */
export function healEscapedLatexControlChars(latex: string): string {
  if (!latex) return ''
  return latex
    .replace(/\x0c(rac|orall)(?![a-zA-Z])/g, '\\f$1')
    .replace(/\x08(eta|egin|inom|ar|oxed|ig[glr]?|f)(?![a-zA-Z])/g, '\\b$1')
    .replace(/\t(imes|heta|ext(?:rm|bf)?|o|an|au|frac|riangle|ilde|op)(?![a-zA-Z])/g, '\\t$1')
    .replace(/\r(?!\n)(ight(?:arrow|leftarrow)?|ho|angle)(?![a-zA-Z])/g, '\\r$1')
}

const BARE_LATEX_CMD_RE =
  /(?<!\\)\b(chi|sim|dots|sum|prod|sqrt|mu|sigma|alpha|beta|gamma|delta|lambda|theta|omega|pi|infty|partial|subset|cup|cap|times|div|pm|leq|geq|neq|approx|equiv)\b/g

const TEXT_MACRO_PREFIX_RE = /^\\(?:text|textrm|textbf|mathrm|mathbf|operatorname)\b/

function readBraced(src: string, openIdx: number): { endIdx: number } | null {
  if (openIdx >= src.length || src[openIdx] !== '{') return null
  let depth = 0
  for (let i = openIdx; i < src.length; i++) {
    const ch = src[i]
    if (ch === '\\') {
      i += 1
      continue
    }
    if (ch === '{') depth++
    else if (ch === '}') {
      depth--
      if (depth === 0) return { endIdx: i + 1 }
    }
  }
  return null
}

/**
 * 在保护 \text{...} / \mathrm{...} / \textbf{...} / \operatorname{...} 内部英文单词的前提下，
 * 为数学区域中丢失反斜杠的常见希腊字母与运算符（如 chi^2, pi, sum, times）自动补全反斜杠。
 */
export function fixBareLatexCommands(latex: string): string {
  if (!latex) return ''
  let out = ''
  let i = 0
  let plainStart = 0

  while (i < latex.length) {
    if (latex[i] === '\\') {
      const slice = latex.slice(i)
      const macroMatch = slice.match(TEXT_MACRO_PREFIX_RE)
      if (macroMatch) {
        let bracePos = i + macroMatch[0].length
        while (bracePos < latex.length && latex[bracePos] === ' ') bracePos++
        const grp = readBraced(latex, bracePos)
        if (grp) {
          if (i > plainStart) {
            out += latex.slice(plainStart, i).replace(BARE_LATEX_CMD_RE, '\\$1')
          }
          out += latex.slice(i, grp.endIdx)
          i = grp.endIdx
          plainStart = i
          continue
        }
      }
      i += 2
      continue
    }
    i++
  }

  if (plainStart < latex.length) {
    out += latex.slice(plainStart).replace(BARE_LATEX_CMD_RE, '\\$1')
  }
  return out
}
