/**
 * AI 伴学输入舱底部工具栏容器自适应档位计算（纯函数，无 DOM 依赖）
 * 根据输入舱卡片真实像素宽度动态决定平铺、精简文案或折叠至上拉菜单，彻底避免按钮竖排换行或横向溢出
 */

export interface ComposerLayoutState {
  /** 是否将 5 项教学风格平铺展开（否则收敛为当前风格胶囊上拉选单） */
  showInlineTones: boolean
  /** 是否将次要开关（分步辅导 / 靶向考情 / 深挖追问）折叠至「更多」上拉菜单 */
  collapseSecondaryTools: boolean
  /** 平铺状态下「靶向考情」「深挖追问」是否展示完整文字（否则显示短标签或仅图标） */
  showSecondaryLabels: boolean
  /** 超窄屏下传图/文件/笔记/深度思考是否进入紧凑模式（图标优先 / 简称） */
  compactPrimaryLabels: boolean
  /** 积分徽章是否显示完整说明文案 `分 (-0.1/次)`（否则仅显示 `分`） */
  showFullPointsText: boolean
  /** 是否在发送按钮旁展示 `Enter 发送` 提示 */
  showEnterHint: boolean
}

export function resolveComposerLayout(width: number): ComposerLayoutState {
  const safeWidth = Number.isFinite(width) && width > 0 ? width : 960

  return {
    showInlineTones: safeWidth >= 960,
    collapseSecondaryTools: safeWidth < 780,
    showSecondaryLabels: safeWidth >= 860,
    compactPrimaryLabels: safeWidth < 520,
    showFullPointsText: safeWidth >= 900,
    showEnterHint: safeWidth >= 1060,
  }
}
