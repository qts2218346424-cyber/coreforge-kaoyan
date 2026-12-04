const STRUCTURAL_LABEL_RE =
  /^(?:[一二三四五六七八九十]+[、.．]\s*.{0,32}|第[一二三四五六七八九十\d]+[章节条点步].{0,32}|\d+[、.．)]\s*.{0,32}|[（(][一二三四五六七八九十\d]+[)）]\s*.{0,32}|(?:定义|概念|定理|推论|性质|特点|特性|条件|公式|结论|方法|步骤|原理|机制|考点|重点|难点|易错|易错坑点|易混点|坑点|注意|提示|总结|例题|解答|证明|推导|解析|对比|区别|适用条件|时间复杂度|空间复杂度|黄金结论|构造算法|解决办法|重要特性|关键结论|核心结论|核心公式|关键点|要点|说明|举例|示例|补充|备注|拓展|延伸|方法论|基本特征|基本形式|作用|本质|识别标志|外观极为相似)(?:[一二三四五六七八九十\d]*)[：:\s]*)$/

const META_INTRO_RE =
  /^(?:考情分析|来源|来源归档|使用指引|关联手册|名师箴言|重要提示|痛点诊断|题型定位|复习建议|友情提示|说明|备注)[：:\s]*$/

const QUESTION_PROMPT_RE =
  /^(?:Q\s*[：:.]|问\s*[：:.]|为什么|为何|如何|怎么|怎样|什么是|何为|区别|辨析)/i

const CONDITION_LEAD_RE = /^(?:若|如果|当|设|已知|前提|条件)/

const BRACKET_TAG_RE = /^[【\[].+[】\]]$/

const EMOJI_LEAD_RE =
  /^[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}⚠️💡📌🔥✅❌🎯📖🧠⚡⭐🌟🚀📊📐🔍]/u

/**
 * 判断是否为纯背景/元信息导语标签（如“考情分析”、“来源”），既不挖空自身也不挖空其导语正文。
 */
export function isMetaIntroLabel(rawText: string): boolean {
  const trimmed = rawText.trim().replace(/[：:]$/, '')
  return META_INTRO_RE.test(trimmed)
}

/**
 * 判断文本是否为“提问句 / 题干前提 / 方括号标注”（绝对不应被挖空）。
 */
export function isQuestionOrPromptText(rawText: string): boolean {
  const trimmed = rawText.trim()
  if (!trimmed) return false
  if (/[？?]$/.test(trimmed)) return true
  if (QUESTION_PROMPT_RE.test(trimmed)) return true
  if (CONDITION_LEAD_RE.test(trimmed) && trimmed.length <= 20) return true
  if (BRACKET_TAG_RE.test(trimmed)) return true
  return false
}

/**
 * 判断讲义加粗词是否为结构引导词/标签或提问句（不应被挖空遮挡）。
 */
export function isStructuralLabelText(rawText: string, followedByColon: boolean): boolean {
  const trimmed = rawText.trim()
  if (trimmed.length < 2 || trimmed.length > 44) return true
  if (isMetaIntroLabel(trimmed)) return true
  if (isQuestionOrPromptText(trimmed)) return true
  if (/[：:]$/.test(trimmed)) return true
  if (followedByColon && trimmed.length <= 32) return true
  if (STRUCTURAL_LABEL_RE.test(trimmed)) return true
  if (EMOJI_LEAD_RE.test(trimmed) && trimmed.length <= 28) return true
  return false
}

/**
 * 从「标签加粗词：正文结论」后的文本节点提取完整第一句核心知识点短语用于自动挖空。
 */
export function extractColonClozePhrase(
  textAfterColon: string,
): { prefix: string; target: string; suffix: string } | null {
  const leadingMatch = textAfterColon.match(/^([：:\s]+)/)
  if (!leadingMatch) return null
  const prefix = leadingMatch[1]
  const rest = textAfterColon.slice(prefix.length)
  if (!rest) return null

  const stopMatch = rest.match(/[。；;！？!?\n]/)
  const rawClause = stopMatch && stopMatch.index !== undefined ? rest.slice(0, stopMatch.index) : rest
  let target = rawClause.trim()
  if (target.length > 68) {
    const commaMatch = target.match(/^(.{8,64}?)[，,]/)
    target = commaMatch ? commaMatch[1].trim() : target.slice(0, 64).trim()
  }
  if (target.length < 3 || target.length > 68) return null

  const targetStartInRest = rest.indexOf(target)
  if (targetStartInRest < 0) return null
  const finalPrefix = prefix + rest.slice(0, targetStartInRest)
  const suffix = rest.slice(targetStartInRest + target.length)
  return { prefix: finalPrefix, target, suffix }
}

function getNextSiblingTextNode(el: Element): Text | null {
  let node: Node | null = el.nextSibling
  while (node) {
    if (node.nodeType === Node.TEXT_NODE) {
      if ((node.textContent || '').length > 0) return node as Text
      node = node.nextSibling
      continue
    }
    if (node.nodeType === Node.ELEMENT_NODE) {
      return null
    }
    node = node.nextSibling
  }
  return null
}

/**
 * 检查 strong 是否紧跟括号补充说明（或短文本）后再接冒号（例如 `**从分支总数看**（除根节点外...）：`），扩大扫描窗口到 64 字符。
 */
function hasNearColonAfterParenthetical(strongEl: Element): Text | null {
  let node: Node | null = strongEl.nextSibling
  let scanned = 0
  while (node && scanned < 64) {
    if (node.nodeType === Node.TEXT_NODE) {
      const txt = node.textContent || ''
      const colonIdx = txt.search(/[：:]/)
      if (colonIdx >= 0 && scanned + colonIdx <= 64) {
        return node as Text
      }
      scanned += txt.length
    } else if (node.nodeType === Node.ELEMENT_NODE) {
      const tag = (node as Element).tagName.toLowerCase()
      if (tag === 'br' || tag === 'strong') return null
      scanned += ((node as Element).textContent || '').length
    }
    node = node.nextSibling
  }
  return null
}

/**
 * 判断某 strong 是否在当前块级元素内处于“首部题干/引导位置”。
 */
function isBlockLeadHeadingStrong(strongEl: Element): boolean {
  const block = strongEl.closest('p, li, blockquote')
  if (!block) return false

  // 检查 strong 前面是否只有空白、列表序号或短提示符号
  let prev: Node | null = strongEl.previousSibling
  let beforeText = ''
  while (prev) {
    if (prev.nodeType === Node.TEXT_NODE) {
      beforeText = (prev.textContent || '') + beforeText
    } else if (prev.nodeType === Node.ELEMENT_NODE) {
      return false
    }
    prev = prev.previousSibling
  }
  const cleanBefore = beforeText.trim()
  const isAtBlockStart =
    cleanBefore === '' ||
    /^(?:\d+[.、)]|[(（]\d+[)）]|[•\-⚠️💡⭐📌🎯])$/.test(cleanBefore)
  if (!isAtBlockStart) return false

  // 如果后面只剩下冒号/空白，或独占整段（非列表项纯答案），或者下一个兄弟块是公式/子列表，则必为引导题干
  let afterText = ''
  let next: Node | null = strongEl.nextSibling
  while (next) {
    afterText += next.textContent || ''
    next = next.nextSibling
  }
  const cleanAfter = afterText.trim()
  if (/^[：:。]*$/.test(cleanAfter)) return true

  const nextBlock = block.nextElementSibling
  if (
    nextBlock &&
    (nextBlock.classList.contains('katex-display') ||
      nextBlock.querySelector('.katex-display') !== null ||
      nextBlock.tagName === 'UL' ||
      nextBlock.tagName === 'OL')
  ) {
    // 若 block 是 <p> 且自身很短，或者包含括号说明 + 冒号，则视为下方公式/列表的题干
    if (cleanAfter.length <= 36 && /[：:]$/.test(cleanAfter)) return true
  }

  // 若父块是 <li>，检查 <li> 内 strong 之后是否紧跟 .katex-display 或嵌套 ul/ol
  if (block.tagName === 'LI') {
    const hasSubBlock = Array.from(block.children).some(
      (ch) =>
        ch !== strongEl &&
        (ch.tagName === 'UL' || ch.tagName === 'OL' || ch.classList.contains('katex-display') || ch.querySelector('.katex-display') !== null),
    )
    if (hasSubBlock && (cleanAfter === '' || /^[：:]$/.test(cleanAfter) || /^[（(].{1,48}[)）][：:]$/.test(cleanAfter))) {
      return true
    }
  }

  return false
}

function wrapTextSliceAsCloze(
  textNode: Text,
  prefix: string,
  target: string,
  suffix: string,
): boolean {
  const parent = textNode.parentNode
  if (!parent) return false
  const frag = document.createDocumentFragment()
  if (prefix) frag.appendChild(document.createTextNode(prefix))
  const span = document.createElement('span')
  span.className = 'handout-cloze-item'
  span.dataset.clozeTarget = 'true'
  span.dataset.clozeAuto = 'true'
  span.textContent = target
  frag.appendChild(span)
  if (suffix) frag.appendChild(document.createTextNode(suffix))
  parent.replaceChild(frag, textNode)
  return true
}

/**
 * 清理容器内之前标记的智能挖空状态与自动包裹 span。
 */
export function clearSmartClozeFromContainer(container: HTMLElement): void {
  const autoSpans = Array.from(container.querySelectorAll<HTMLSpanElement>('span[data-cloze-auto="true"]'))
  for (const span of autoSpans) {
    const parent = span.parentNode
    if (!parent) continue
    const textNode = document.createTextNode(span.textContent || '')
    parent.replaceChild(textNode, span)
    parent.normalize()
  }

  const marked = container.querySelectorAll<HTMLElement>('[data-cloze-target="true"]')
  marked.forEach((el) => {
    el.classList.remove('handout-cloze-item', 'cloze-revealed')
    el.removeAttribute('role')
    el.removeAttribute('aria-pressed')
    delete el.dataset.clozeTarget
    delete el.dataset.clozeIdx
  })
}

/**
 * 依据语义规则标记讲义正文中的核心考点、表格右侧答案、行内代码术语与公式，返回总挖空数量。
 * 核心原则：留问题、留题干/结构标签、遮知识点答案与核心公式。
 */
export function applySmartClozeToContainer(
  container: HTMLElement,
  options: { includeFormulas: boolean },
): number {
  clearSmartClozeFromContainer(container)

  const excludedSelector = 'h1, h2, h3, h4, h5, h6, thead, th, pre, code'
  const skippedColonPairs: Array<{ strongEl: HTMLElement; nextText: Text }> = []
  const questionBlocks: HTMLElement[] = []
  const markedBlocks = new Set<Element>()
  const markedTextNodes = new Set<Text>()

  // 1. 语义过滤 <strong>：保护提问句、元信息导语与块首引导题干，仅保留实质性核心概念
  const strongEls = Array.from(container.querySelectorAll<HTMLElement>('strong'))
  for (const strongEl of strongEls) {
    if (strongEl.closest(excludedSelector)) continue
    if (strongEl.closest('[data-cloze-target="true"]')) continue
    if (strongEl.closest('td:first-child')) continue
    const text = (strongEl.textContent || '').trim()
    const nextText = getNextSiblingTextNode(strongEl)
    const directColon = Boolean(nextText && /^[：:]/.test(nextText.textContent || ''))
    const nearColonText = !directColon ? hasNearColonAfterParenthetical(strongEl) : null
    const followedByColon = directColon || Boolean(nearColonText)

    // 纯元信息导语（如 考情分析、来源）：绝不挖空自身，也不挖空后续导语
    if (isMetaIntroLabel(text)) {
      continue
    }

    if (isQuestionOrPromptText(text)) {
      const block = strongEl.closest('p, li, blockquote') as HTMLElement | null
      if (block) questionBlocks.push(block)
      continue
    }

    const isLeadTitle = isBlockLeadHeadingStrong(strongEl)

    if (!isLeadTitle && !isStructuralLabelText(text, followedByColon)) {
      strongEl.classList.add('handout-cloze-item')
      strongEl.dataset.clozeTarget = 'true'
      const block = strongEl.closest('p, li, blockquote, td')
      if (block) markedBlocks.add(block)
    } else if (directColon && nextText) {
      skippedColonPairs.push({ strongEl, nextText })
    } else if (nearColonText) {
      skippedColonPairs.push({ strongEl, nextText: nearColonText })
    }
  }

  // 2. 针对「Q: 为什么...？」问答块：保留问题，自动遮挡后续回答句子
  for (const qBlock of questionBlocks) {
    if (markedBlocks.has(qBlock)) continue
    const br = qBlock.querySelector('br')
    if (br && br.nextSibling && br.nextSibling.nodeType === Node.TEXT_NODE) {
      const ansNode = br.nextSibling as Text
      const rawAns = ansNode.textContent || ''
      const stopMatch = rawAns.match(/[。；;!\n]/)
      const ansClause = (stopMatch && stopMatch.index !== undefined ? rawAns.slice(0, stopMatch.index) : rawAns).trim()
      if (ansClause.length >= 4 && ansClause.length <= 72) {
        const idx = rawAns.indexOf(ansClause)
        if (idx >= 0 && wrapTextSliceAsCloze(ansNode, rawAns.slice(0, idx), ansClause, rawAns.slice(idx + ansClause.length))) {
          markedBlocks.add(qBlock)
          markedTextNodes.add(ansNode)
          continue
        }
      }
    }
    const nextP = qBlock.nextElementSibling
    if (nextP && nextP.tagName.toLowerCase() === 'p' && !markedBlocks.has(nextP)) {
      const firstText = Array.from(nextP.childNodes).find(
        (n): n is Text => n.nodeType === Node.TEXT_NODE && (n.textContent || '').trim().length >= 4,
      )
      if (firstText) {
        const rawAns = firstText.textContent || ''
        const stopMatch = rawAns.match(/[。；;!\n]/)
        const ansClause = (stopMatch && stopMatch.index !== undefined ? rawAns.slice(0, stopMatch.index) : rawAns).trim()
        if (ansClause.length >= 4 && ansClause.length <= 72) {
          const idx = rawAns.indexOf(ansClause)
          if (idx >= 0 && wrapTextSliceAsCloze(firstText, rawAns.slice(0, idx), ansClause, rawAns.slice(idx + ansClause.length))) {
            markedBlocks.add(nextP)
            markedTextNodes.add(firstText)
          }
        }
      }
    }
  }

  // 3. 针对「标签/考点名：核心内容」：允许同段多个「标签：答案」独立挖空（只要该文本节点尚未被包裹）
  for (const { nextText } of skippedColonPairs) {
    if (!nextText.parentNode || markedTextNodes.has(nextText)) continue
    const rawAfter = nextText.textContent || ''
    const colonOffset = rawAfter.search(/[：:]/)
    if (colonOffset < 0) continue
    const beforeColon = rawAfter.slice(0, colonOffset)
    const afterColon = rawAfter.slice(colonOffset)
    const extracted = extractColonClozePhrase(afterColon)
    if (!extracted) continue

    if (wrapTextSliceAsCloze(nextText, beforeColon + extracted.prefix, extracted.target, extracted.suffix)) {
      markedTextNodes.add(nextText)
    }
  }

  // 4. 表格智能挖空：保留第一列（名称/题干），遮挡右侧非首列单元格中的知识要点
  const tableRows = Array.from(container.querySelectorAll<HTMLTableRowElement>('tbody tr'))
  for (const row of tableRows) {
    const cells = Array.from(row.querySelectorAll<HTMLTableCellElement>('td'))
    for (let idx = 1; idx < cells.length; idx++) {
      const cell = cells[idx]
      if (cell.querySelector('[data-cloze-target="true"]')) continue
      const txt = (cell.textContent || '').trim()
      if (txt.length < 2 || txt.length > 80) continue
      if (/^[\p{P}\p{S}\s]+$/u.test(txt)) continue
      cell.classList.add('handout-cloze-item')
      cell.dataset.clozeTarget = 'true'
    }
  }

  // 5. 标记正文短行内代码术语（如 `P(empty)`、`O(n log n)`），排除代码块与表头
  const inlineCodes = Array.from(container.querySelectorAll<HTMLElement>('code'))
  for (const codeEl of inlineCodes) {
    if (codeEl.closest('h1, h2, h3, h4, h5, h6, thead, th, pre')) continue
    if (codeEl.closest('[data-cloze-target="true"]')) continue
    if (codeEl.closest('td:first-child')) continue
    const txt = (codeEl.textContent || '').trim()
    if (txt.length < 2 || txt.length > 28) continue
    if (/^[\p{P}\p{S}\s]+$/u.test(txt)) continue
    codeEl.classList.add('handout-cloze-item')
    codeEl.dataset.clozeTarget = 'true'
  }

  // 6. 标记正文中的行内公式与独立块级公式（排除标题与表头）
  if (options.includeFormulas) {
    const displayMathEls = Array.from(container.querySelectorAll<HTMLElement>('.katex-display'))
    for (const dmEl of displayMathEls) {
      if (dmEl.closest('h1, h2, h3, h4, h5, h6, thead, th')) continue
      if (dmEl.closest('[data-cloze-target="true"]')) continue
      const txt = (dmEl.textContent || '').trim()
      if (!txt || txt.length > 180) continue
      dmEl.classList.add('handout-cloze-item')
      dmEl.dataset.clozeTarget = 'true'
    }

    const katexEls = Array.from(container.querySelectorAll<HTMLElement>('.katex'))
    for (const katexEl of katexEls) {
      if (katexEl.closest('h1, h2, h3, h4, h5, h6, thead, th, .katex-display')) continue
      if (katexEl.closest('[data-cloze-target="true"]')) continue
      const txt = (katexEl.textContent || '').trim()
      if (!txt || txt.length > 44) continue
      katexEl.classList.add('handout-cloze-item')
      katexEl.dataset.clozeTarget = 'true'
    }
  }

  const allTargets = Array.from(container.querySelectorAll<HTMLElement>('[data-cloze-target="true"]'))
  allTargets.forEach((el, idx) => {
    el.dataset.clozeIdx = String(idx)
    el.setAttribute('role', 'button')
    el.setAttribute('aria-pressed', el.classList.contains('cloze-revealed') ? 'true' : 'false')
  })
  return allTargets.length
}
