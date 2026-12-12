import type { ThemeStyle } from '../../hooks/useThemeStyle'
import { THEME_PREVIEW_PALETTES, type ThemePreviewPalette } from './themePalettes'

export { THEME_PREVIEW_PALETTES, type ThemePreviewPalette }

interface ThemeMiniPreviewProps {
  styleId: ThemeStyle
  active?: boolean
}

export function ThemeMiniPreview({ styleId, active = false }: ThemeMiniPreviewProps) {
  const p = THEME_PREVIEW_PALETTES[styleId]
  const isDarkTheme = styleId === 'dark'

  return (
    <div
      aria-hidden="true"
      style={{
        backgroundColor: p.canvasBg,
        borderColor: active ? p.accentBg : p.borderColor,
      }}
      className="w-full h-24 rounded-xl border overflow-hidden flex shadow-2xs transition-colors"
    >
      {/* 微型左侧会话侧栏 */}
      <div
        style={{
          backgroundColor: p.sidebarBg,
          borderRightColor: p.borderColor,
        }}
        className="w-11 shrink-0 border-r p-1.5 flex flex-col justify-between"
      >
        <div className="space-y-1.5">
          <div className="flex items-center gap-1">
            {p.swatches.map((hex, i) => (
              <span
                key={i}
                style={{ backgroundColor: hex }}
                className="w-1.5 h-1.5 rounded-full opacity-90"
              />
            ))}
          </div>
          <div
            style={{ backgroundColor: p.accentBg }}
            className="h-2 rounded-sm opacity-85"
          />
          <div
            style={{ backgroundColor: p.lineMuted }}
            className="h-1.5 w-4/5 rounded-sm opacity-30"
          />
          <div
            style={{ backgroundColor: p.lineMuted }}
            className="h-1.5 w-3/5 rounded-sm opacity-25"
          />
        </div>
        <div
          style={{ backgroundColor: p.accentBg }}
          className="h-1.5 w-5 rounded-full opacity-55"
        />
      </div>

      {/* 微型右侧聊天主画布与讲义流 */}
      <div className="flex-1 min-w-0 p-2 flex flex-col justify-between gap-1.5">
        {/* 微型顶栏 */}
        <div className="flex items-center justify-between">
          <div
            style={{ backgroundColor: p.cardBg, borderColor: p.borderColor }}
            className="h-2.5 w-14 rounded-md border"
          />
          <div
            style={{ backgroundColor: p.accentBg }}
            className="h-2 w-5 rounded-full opacity-80"
          />
        </div>

        {/* 用户气泡 + AI 讲义卡片 */}
        <div className="space-y-1.5 flex-1 flex flex-col justify-center">
          <div className="flex justify-end">
            <div
              style={{
                backgroundColor: p.userBubbleBg,
                borderColor: isDarkTheme ? 'rgba(242,127,36,0.45)' : 'transparent',
              }}
              className="h-2.5 w-14 rounded-lg border opacity-95"
            />
          </div>
          <div
            style={{
              backgroundColor: p.cardBg,
              borderColor: p.borderColor,
              boxShadow: isDarkTheme ? 'inset 0 1px 0 rgba(255,255,255,0.08)' : undefined,
            }}
            className="rounded-lg border p-1.5 space-y-1"
          >
            <div
              style={{ backgroundColor: p.linePrimary }}
              className="h-1.5 w-4/5 rounded-sm opacity-75"
            />
            <div
              style={{ backgroundColor: p.lineMuted }}
              className="h-1.5 w-3/5 rounded-sm opacity-45"
            />
          </div>
        </div>

        {/* 微型底部输入舱 */}
        <div
          style={{ backgroundColor: p.cardBg, borderColor: p.borderColor }}
          className="h-3.5 rounded-md border px-1.5 flex items-center justify-between"
        >
          <div
            style={{ backgroundColor: p.lineMuted }}
            className="h-1 w-10 rounded-full opacity-35"
          />
          <div
            style={{ backgroundColor: p.accentBg }}
            className="h-2 w-4 rounded-sm"
          />
        </div>
      </div>
    </div>
  )
}
