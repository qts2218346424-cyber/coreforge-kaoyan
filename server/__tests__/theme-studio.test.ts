import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  THEME_CONFIGS,
  THEME_CYCLE_ORDER,
} from '../../src/hooks/useThemeStyle.js'
import { THEME_PREVIEW_PALETTES } from '../../src/components/theme/themePalettes.js'
import {
  CHAT_BACKDROP_OPTIONS,
  resolveChatBackdropClass,
} from '../../src/features/ai-chat/useChatBackdrop.js'

describe('theme studio & chat backdrop system', () => {
  it('maintains the exact four visual themes with complete metadata and preview palettes', () => {
    assert.deepEqual(THEME_CYCLE_ORDER, ['vibrant', 'minimal', 'eyecare', 'dark'])

    for (const styleId of THEME_CYCLE_ORDER) {
      const meta = THEME_CONFIGS[styleId]
      const palette = THEME_PREVIEW_PALETTES[styleId]

      assert.ok(meta, `missing THEME_CONFIGS entry for ${styleId}`)
      assert.equal(meta.id, styleId)
      assert.ok(meta.name.length > 0)
      assert.ok(meta.shortName.length > 0)
      assert.match(meta.accentColor, /^#[0-9a-fA-F]{6}$/)

      assert.ok(palette, `missing THEME_PREVIEW_PALETTES entry for ${styleId}`)
      assert.equal(palette.id, styleId)
      assert.ok(palette.badgeLabel.length > 0)
      assert.ok(palette.tagline.length > 0)
      assert.equal(palette.swatches.length, 3)
      assert.match(palette.canvasBg, /^#[0-9a-fA-F]{6}$/)
      assert.match(palette.accentBg, /^#[0-9a-fA-F]{6}$/)
    }
  })

  it('maps all six chat backdrops and four subject aurora presets cleanly', () => {
    assert.equal(CHAT_BACKDROP_OPTIONS.length, 6)
    assert.equal(resolveChatBackdropClass('aurora', '408'), 'chat-canvas-aurora chat-aurora-408')
    assert.equal(resolveChatBackdropClass('aurora', 'math'), 'chat-canvas-aurora chat-aurora-math')
    assert.equal(resolveChatBackdropClass('aurora', 'english'), 'chat-canvas-aurora chat-aurora-english')
    assert.equal(resolveChatBackdropClass('aurora', 'politics'), 'chat-canvas-aurora chat-aurora-politics')
    assert.equal(resolveChatBackdropClass('parchment'), 'chat-canvas-parchment')
    assert.equal(resolveChatBackdropClass('sage'), 'chat-canvas-sage')
    assert.equal(resolveChatBackdropClass('blueprint'), 'chat-canvas-blueprint')
    assert.equal(resolveChatBackdropClass('cosmos'), 'chat-canvas-cosmos dark')
    assert.equal(resolveChatBackdropClass('minimal'), 'chat-canvas-minimal')
  })
})
