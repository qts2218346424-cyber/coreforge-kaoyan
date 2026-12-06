export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

function unescapeHtmlEntities(value: string): string {
  return value
    .replace(/&#0*39;|&#x0*27;/gi, "'")
    .replace(/&quot;/gi, '"')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&amp;/gi, '&')
}

export function sanitizeHrefOrSrc(rawUrl: string, allowDataImage = false): string {
  const decoded = rawUrl
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#0*39;/g, "'")
    .trim()
  if (!decoded) return '#'
  // 允许站内相对路径与锚点
  if (decoded.startsWith('/') || decoded.startsWith('./') || decoded.startsWith('../') || decoded.startsWith('#')) {
    return escapeHtml(decoded)
  }
  if (allowDataImage && /^data:image\/(?:png|jpeg|jpg|gif|webp|bmp);base64,[a-zA-Z0-9+/=]+$/i.test(decoded)) {
    return decoded
  }
  try {
    const parsed = new URL(decoded)
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:' || parsed.protocol === 'mailto:') {
      return escapeHtml(decoded)
    }
  } catch {
    // 非法 URL 拒绝
  }
  return '#'
}

export function normalizeMarkdownForCompare(md: string): string {
  return md.replace(/\r\n/g, '\n')
}

export function splitFrontmatter(markdown: string): { frontmatter: string; body: string } {
  const match = markdown.match(/^(---\r?\n[\s\S]*?\r?\n---\r?\n?)/)
  if (!match) {
    return { frontmatter: '', body: markdown }
  }
  return {
    frontmatter: match[1],
    body: markdown.slice(match[1].length),
  }
}

export function inlineMarkdownToHtml(value: string): string {
  const tokens: string[] = []
  const stash = (fragment: string): string => {
    const id = `\uE000TOK_${tokens.length}\uE001`
    tokens.push(fragment)
    return id
  }

  let html = escapeHtml(value)

  // 1. 解析并暂存标准 Markdown 图片：![alt](url)
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_m, alt, src) => {
    const safeSrc = sanitizeHrefOrSrc(src, true)
    return stash(`<img src="${safeSrc}" alt="${alt}" style="max-width: 100%; border-radius: 8px; margin: 8px 0;" />`)
  })

  // 2. 解析并暂存 Obsidian 维基图片：![[filename.png]]
  html = html.replace(/!\[\[(.*?\.(?:png|jpg|jpeg|gif|webp|svg|bmp))\]\]/gi, (_m, fname) => {
    const safeFile = encodeURIComponent(fname.replace(/&amp;/g, '&'))
    return stash(
      `<img src="/api/vault/attachment?path=attachments/${safeFile}" alt="${fname}" style="max-width: 100%; border-radius: 8px; margin: 8px 0;" />`
    )
  })

  // 3. 暂存行内代码，防止代码内部下划线/星号（如 `max_size_t`、`*ptr`）被当成强调语法
  html = html.replace(/`([^`]+)`/g, (_m, code) => stash(`<code>${code}</code>`))

  // 4. 暂存行内数学公式，保护下标（如 $a_n_k$、$\sum_{i=1}^n x_i$）不被转成斜体
  html = html.replace(/(^|[^\\])\$([^\s$][^$\n]*?[^\s$\\]|[^\s$\\])\$(?!\$)/g, (m, prefix, formula) => {
    // 跳过明显像价格的纯数字串（如 $100）
    if (/^\d+(?:\.\d+)?$/.test(formula.trim())) return m
    return `${prefix}${stash(`$${formula}$`)}`
  })

  // 5. 暂存 Markdown 链接，防止 href 中的下划线被误拆
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_m, label, href) => {
    const safeHref = sanitizeHrefOrSrc(href, false)
    return stash(`<a href="${safeHref}">${label}</a>`)
  })

  // 6. 暂存 Obsidian 双链 [[target]]，保护内部下划线
  html = html.replace(/\[\[([^\]]+)\]\]/g, (_m, target) => stash(`<span class="wiki-link">[[${target}]]</span>`))

  // 7. 粗体 / 删除线 / 斜体（严格遵守 CommonMark Intraword Underscores：单词/标识符内部的 _ 不生效）
  html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
  html = html.replace(
    /(?<![\p{L}\p{N}_])__([^\s_](?:[^_]*[^\s_])?)__(?![\p{L}\p{N}_])/gu,
    '<strong>$1</strong>'
  )
  html = html.replace(/~~([^~]+)~~/g, '<del>$1</del>')
  html = html.replace(/(^|[^*])\*([^*]+)\*(?!\*)/g, '$1<em>$2</em>')
  html = html.replace(
    /(?<![\p{L}\p{N}_])_([^\s_](?:[^_]*[^\s_])?)_(?![\p{L}\p{N}_])/gu,
    '<em>$1</em>'
  )

  // 8. 还原占位符
  return html.replace(/\uE000TOK_(\d+)\uE001/g, (_m, idxStr) => tokens[Number(idxStr)] ?? '')
}

export function markdownToRichHtml(markdown: string): string {
  const { body } = splitFrontmatter(markdown)
  const lines = body.split(/\r?\n/)
  const html: string[] = []
  let inCode = false
  let codeBuffer: string[] = []
  let listType: 'ul' | 'ol' | null = null

  const closeList = () => {
    if (listType) {
      html.push(`</${listType}>`)
      listType = null
    }
  }

  for (const line of lines) {
    if (line.trim().startsWith('```')) {
      if (inCode) {
        html.push(`<pre><code>${escapeHtml(codeBuffer.join('\n'))}</code></pre>`)
        codeBuffer = []
        inCode = false
      } else {
        closeList()
        inCode = true
      }
      continue
    }
    if (inCode) {
      codeBuffer.push(line)
      continue
    }
    if (!line.trim()) {
      closeList()
      continue
    }

    const heading = line.match(/^(#{1,3})\s+(.+)$/)
    if (heading) {
      closeList()
      html.push(`<h${heading[1].length}>${inlineMarkdownToHtml(heading[2])}</h${heading[1].length}>`)
      continue
    }
    const unordered = line.match(/^\s*[-*]\s+(.+)$/)
    const ordered = line.match(/^\s*\d+\.\s+(.+)$/)
    if (unordered || ordered) {
      const nextType = unordered ? 'ul' : 'ol'
      if (listType !== nextType) {
        closeList()
        listType = nextType
        html.push(`<${nextType}>`)
      }
      html.push(`<li>${inlineMarkdownToHtml((unordered || ordered)![1])}</li>`)
      continue
    }
    if (/^\s*>\s?/.test(line)) {
      closeList()
      html.push(`<blockquote>${inlineMarkdownToHtml(line.replace(/^\s*>\s?/, ''))}</blockquote>`)
      continue
    }
    if (/^\s*---+\s*$/.test(line)) {
      closeList()
      html.push('<hr />')
      continue
    }
    closeList()
    html.push(`<p>${inlineMarkdownToHtml(line)}</p>`)
  }

  if (inCode) html.push(`<pre><code>${escapeHtml(codeBuffer.join('\n'))}</code></pre>`)
  closeList()
  return html.join('')
}

function renderHtmlStringFallback(html: string): string {
  interface VirtualNode {
    tag: string
    attrs: Record<string, string>
    children: Array<VirtualNode | string>
  }

  const root: VirtualNode = { tag: 'root', attrs: {}, children: [] }
  const stack: VirtualNode[] = [root]
  const voidTags = new Set(['br', 'hr', 'img'])
  const tokenRe = /<(\/?)([a-zA-Z0-9-]+)([^>]*?)(\/?)>|([^<]+)/g
  let match: RegExpExecArray | null

  const parseAttrs = (raw: string): Record<string, string> => {
    const attrs: Record<string, string> = {}
    const attrRe = /([a-zA-Z0-9_-]+)\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+))/g
    let m: RegExpExecArray | null
    while ((m = attrRe.exec(raw)) !== null) {
      attrs[m[1].toLowerCase()] = unescapeHtmlEntities(m[2] ?? m[3] ?? m[4] ?? '')
    }
    return attrs
  }

  while ((match = tokenRe.exec(html)) !== null) {
    if (match[5] !== undefined) {
      const text = unescapeHtmlEntities(match[5]).replace(/\u00A0/g, ' ')
      stack[stack.length - 1].children.push(text)
      continue
    }
    const isClosing = match[1] === '/'
    const tag = match[2].toLowerCase()
    const rawAttrs = match[3] || ''
    const isSelfClosing = match[4] === '/' || voidTags.has(tag)

    if (isClosing) {
      for (let i = stack.length - 1; i > 0; i--) {
        if (stack[i].tag === tag) {
          stack.length = i
          break
        }
      }
      continue
    }

    const node: VirtualNode = { tag, attrs: parseAttrs(rawAttrs), children: [] }
    stack[stack.length - 1].children.push(node)
    if (!isSelfClosing) {
      stack.push(node)
    }
  }

  const renderNode = (node: VirtualNode | string, parentTag?: string): string => {
    if (typeof node === 'string') return node
    const childrenText = node.children.map(child => renderNode(child, node.tag)).join('')
    switch (node.tag) {
      case 'strong':
      case 'b':
        return childrenText.trim() ? `**${childrenText}**` : ''
      case 'em':
      case 'i':
        return childrenText.trim() ? `*${childrenText}*` : ''
      case 'del':
      case 's':
        return childrenText.trim() ? `~~${childrenText}~~` : ''
      case 'code':
        return parentTag === 'pre' ? childrenText : `\`${childrenText}\``
      case 'pre': {
        const plain = node.children.map(c => (typeof c === 'string' ? c : renderNode(c, 'pre'))).join('')
        return `\`\`\`\n${plain}\n\`\`\`\n\n`
      }
      case 'br':
        return '\n'
      case 'h1':
        return `# ${childrenText.trim()}\n\n`
      case 'h2':
        return `## ${childrenText.trim()}\n\n`
      case 'h3':
        return `### ${childrenText.trim()}\n\n`
      case 'blockquote':
        return `${childrenText.split('\n').filter(Boolean).map(line => `> ${line}`).join('\n')}\n\n`
      case 'hr':
        return '---\n\n'
      case 'a': {
        const href = node.attrs.href || ''
        return href ? `[${childrenText}](${href})` : childrenText
      }
      case 'li':
        return childrenText.replace(/\n+$/, '')
      case 'img': {
        const src = node.attrs.src || ''
        const alt = node.attrs.alt || '笔记插图'
        return src ? `![${alt}](${src})\n\n` : ''
      }
      case 'ul': {
        const items = node.children.filter((c): c is VirtualNode => typeof c !== 'string' && c.tag === 'li')
        return `${items.map(item => `- ${renderNode(item, 'ul')}`).join('\n')}\n\n`
      }
      case 'ol': {
        const items = node.children.filter((c): c is VirtualNode => typeof c !== 'string' && c.tag === 'li')
        return `${items.map((item, idx) => `${idx + 1}. ${renderNode(item, 'ol')}`).join('\n')}\n\n`
      }
      case 'p':
      case 'div': {
        const cleaned = childrenText.replace(/^\n+|\n+$/g, '')
        return cleaned ? `${cleaned}\n\n` : '\n'
      }
      default:
        return childrenText
    }
  }

  return root.children
    .map(child => renderNode(child))
    .join('')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

function renderDomRootToMarkdown(root: HTMLElement): string {
  const render = (node: Node): string => {
    if (node.nodeType === Node.TEXT_NODE) {
      return (node.textContent || '').replace(/\u00A0/g, ' ')
    }
    if (node.nodeType !== Node.ELEMENT_NODE) return ''
    const element = node as HTMLElement
    const tag = element.tagName.toLowerCase()
    const children = Array.from(element.childNodes).map(render).join('')

    switch (tag) {
      case 'strong':
      case 'b':
        return children.trim() ? `**${children}**` : ''
      case 'em':
      case 'i':
        return children.trim() ? `*${children}*` : ''
      case 'del':
      case 's':
        return children.trim() ? `~~${children}~~` : ''
      case 'code':
        return element.parentElement?.tagName.toLowerCase() === 'pre' ? children : `\`${children}\``
      case 'pre':
        return `\`\`\`\n${(element.textContent || '').replace(/\u00A0/g, ' ')}\n\`\`\`\n\n`
      case 'br':
        return '\n'
      case 'h1':
        return `# ${children.trim()}\n\n`
      case 'h2':
        return `## ${children.trim()}\n\n`
      case 'h3':
        return `### ${children.trim()}\n\n`
      case 'blockquote':
        return `${children.split('\n').filter(Boolean).map(line => `> ${line}`).join('\n')}\n\n`
      case 'hr':
        return '---\n\n'
      case 'a': {
        const href = element.getAttribute('href') || ''
        return href ? `[${children}](${href})` : children
      }
      case 'li':
        return children.replace(/\n+$/, '')
      case 'img': {
        const src = element.getAttribute('src') || ''
        const alt = element.getAttribute('alt') || '笔记插图'
        return src ? `![${alt}](${src})\n\n` : ''
      }
      case 'ul':
        return `${Array.from(element.children).map(item => `- ${render(item)}`).join('\n')}\n\n`
      case 'ol':
        return `${Array.from(element.children).map((item, index) => `${index + 1}. ${render(item)}`).join('\n')}\n\n`
      case 'p':
      case 'div': {
        const cleaned = children.replace(/^\n+|\n+$/g, '')
        return cleaned ? `${cleaned}\n\n` : '\n'
      }
      default:
        return children
    }
  }

  return Array.from(root.childNodes)
    .map(render)
    .join('')
    .replace(/\r\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim()
}

export function htmlToMarkdown(input: string | HTMLElement): string {
  if (typeof input !== 'string') {
    return renderDomRootToMarkdown(input)
  }
  if (typeof DOMParser !== 'undefined') {
    const parsed = new DOMParser().parseFromString(input, 'text/html')
    return renderDomRootToMarkdown(parsed.body)
  }
  return renderHtmlStringFallback(input)
}
