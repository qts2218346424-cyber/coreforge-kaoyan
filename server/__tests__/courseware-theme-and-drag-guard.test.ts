import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  enhanceCoursewareHtml,
  type CoursewareThemeVariant,
} from '../../src/utils/coursewareThemePatch.js'

const SAMPLE_HTML = `<!doctype html>
<html lang="zh-CN">
<head><title>Demo</title></head>
<body>
  <div class="layout">
    <div class="panel"><input type="range" min="0" max="10" /></div>
    <div class="canvas-panel"><canvas></canvas></div>
  </div>
</body>
</html>`

describe('courseware optical studio theme & drag guard', () => {
  it('renders crisp optical studio palettes across all 4 variants without flat dull gray #09090b canvas', () => {
    const expectations: Record<
      CoursewareThemeVariant,
      { bg: string; panelBg: string; scopeBg: string; isLight: boolean }
    > = {
      'studio-light': { bg: '#f8fafc', panelBg: '#ffffff', scopeBg: '#0b1222', isLight: true },
      landing: { bg: '#f6f9f4', panelBg: '#ffffff', scopeBg: '#0d1822', isLight: true },
      'studio-eyecare': { bg: '#f4f7f2', panelBg: '#fafbf8', scopeBg: '#0d1816', isLight: true },
      'studio-dark': { bg: '#07080a', panelBg: '#111216', scopeBg: '#0b0c10', isLight: false },
    }

    for (const [variant, tokens] of Object.entries(expectations) as Array<
      [CoursewareThemeVariant, { bg: string; panelBg: string; scopeBg: string; isLight: boolean }]
    >) {
      const html = enhanceCoursewareHtml(SAMPLE_HTML, { variant })
      assert.ok(html.includes(`data-variant="${variant}"`), `missing data-variant for ${variant}`)
      assert.ok(html.includes(`--bg-color: ${tokens.bg} !important;`), `missing --bg-color for ${variant}`)
      assert.ok(html.includes(`background: ${tokens.panelBg} !important;`), `missing panelBg for ${variant}`)
      assert.ok(html.includes(`background-color: ${tokens.scopeBg} !important;`), `missing scopeBg for ${variant}`)
      assert.ok(!html.includes('--bg-color: #09090b'), `${variant} should not regress to dull #09090b`)
      if (tokens.isLight) {
        assert.ok(!html.includes('#09090b'), `${variant} light variant should not contain #09090b`)
        assert.ok(!html.includes('#111216'), `${variant} light variant should not contain #111216`)
      }
    }
  })

  it('injects viewport meta once and adds overscroll/pointer-capture/wheel interaction guards', () => {
    const patched = enhanceCoursewareHtml(SAMPLE_HTML, { variant: 'landing' })
    assert.ok(patched.includes('name="viewport"'))
    assert.ok(patched.includes('overscroll-behavior: contain !important;'))
    assert.ok(patched.includes('touch-action: none !important;'))
    assert.ok(patched.includes('id="coreforge-cw-interaction-guard"'))
    assert.ok(patched.includes('setPointerCapture'))
    assert.ok(patched.includes("document.addEventListener('wheel'"))
    assert.ok(patched.includes("document.addEventListener('touchmove'"))

    const withExistingViewport = SAMPLE_HTML.replace(
      '<head>',
      '<head><meta name="viewport" content="width=device-width, initial-scale=1">'
    )
    const noDup = enhanceCoursewareHtml(withExistingViewport, { variant: 'studio-light' })
    assert.equal(noDup.match(/name=["']viewport["']/gi)?.length, 1)
  })
})
