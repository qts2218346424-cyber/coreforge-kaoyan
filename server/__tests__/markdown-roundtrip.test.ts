import test from 'node:test'
import assert from 'node:assert/strict'
import {
  htmlToMarkdown,
  inlineMarkdownToHtml,
  markdownToRichHtml,
  normalizeMarkdownForCompare,
} from '../../src/utils/markdownRichCodec.js'

test('Intraword underscores in identifiers remain intact without turning into <em> or *...*', () => {
  const cases = [
    'tester_cf_2026',
    'max_size_t',
    'foo_bar_baz',
    '账号 tester_cf_2026 已登录',
    '请勿修改 user_id_1 与 auth_token_v2',
  ]

  for (const input of cases) {
    const html = inlineMarkdownToHtml(input)
    assert.equal(html.includes('<em>'), false, `unexpected <em> in: ${html}`)
    assert.equal(html.includes('<strong>'), false, `unexpected <strong> in: ${html}`)

    const richHtml = markdownToRichHtml(input)
    const roundTripped = htmlToMarkdown(richHtml)
    assert.equal(roundTripped, input)
  }
})

test('Inline code, links, wikilinks and math formulas keep internal underscores untouched', () => {
  const md = [
    '使用 `my_var_name` 和 `get_user_by_id()` 进行调试',
    '访问 [个人资料](https://example.com/a_b_c/profile_v1) 或 [[数据结构_AVL_树]]',
    '公式下标 $a_n_k + x_i$ 与 $\\sum_{i=1}^n x_i$ 保持原样',
  ].join('\n\n')

  const richHtml = markdownToRichHtml(md)
  assert.equal(richHtml.includes('<em>'), false)
  assert.ok(richHtml.includes('<code>my_var_name</code>'))
  assert.ok(richHtml.includes('href="https://example.com/a_b_c/profile_v1"'))
  assert.ok(richHtml.includes('[[数据结构_AVL_树]]'))

  const back = htmlToMarkdown(richHtml)
  assert.ok(back.includes('`my_var_name`'))
  assert.ok(back.includes('`get_user_by_id()`'))
  assert.ok(back.includes('[个人资料](https://example.com/a_b_c/profile_v1)'))
  assert.ok(back.includes('$a_n_k + x_i$'))
})

test('Standalone emphasis delimiters still parse as strong and em cleanly', () => {
  assert.equal(inlineMarkdownToHtml('_italic_'), '<em>italic</em>')
  assert.equal(inlineMarkdownToHtml('__bold__'), '<strong>bold</strong>')
  assert.equal(inlineMarkdownToHtml('**bold** 与 *italic*'), '<strong>bold</strong> 与 <em>italic</em>')
  assert.equal(inlineMarkdownToHtml('括号中 (_italic_) 也正常'), '括号中 (<em>italic</em>) 也正常')
})

test('normalizeMarkdownForCompare normalizes CRLF without altering underscores', () => {
  const crlf = '# tester_cf_2026\r\n\r\n变量 `max_size_t`\r\n'
  const lf = '# tester_cf_2026\n\n变量 `max_size_t`\n'
  assert.equal(normalizeMarkdownForCompare(crlf), lf)
})
