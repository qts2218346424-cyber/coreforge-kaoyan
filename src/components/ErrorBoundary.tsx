import React, { Component, type ErrorInfo, type ReactNode } from 'react'
import { AlertCircle, RefreshCw, Home, Trash2 } from 'lucide-react'

interface Props {
  children: ReactNode
  variant?: 'fullscreen' | 'inline'
  resetKey?: string
}

interface State {
  hasError: boolean
  error: Error | null
}

export default class ErrorBoundary extends Component<Props, State> {
  public state: State = {
    hasError: false,
    error: null,
  }

  public static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error }
  }

  public componentDidUpdate(prevProps: Props) {
    if (this.state.hasError && prevProps.resetKey !== this.props.resetKey) {
      this.setState({ hasError: false, error: null })
    }
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error('[CoreForge ErrorBoundary 捕获到异常]:', error, errorInfo)
  }

  private handleRetryInPlace = () => {
    this.setState({ hasError: false, error: null })
  }

  private handleHardReload = () => {
    try {
      sessionStorage.clear()
    } catch {}
    const url = new URL(window.location.href)
    url.searchParams.set('_v', Date.now().toString())
    window.location.href = url.toString()
  }

  private handleClearCacheAndReset = () => {
    try {
      const preserveKeys = ['coreforge_user', 'coreforge_auth_token', 'coreforge_auth_user']
      const preserved: Record<string, string> = {}
      for (const k of preserveKeys) {
        const val = localStorage.getItem(k)
        if (val) preserved[k] = val
      }
      localStorage.clear()
      sessionStorage.clear()
      for (const [k, v] of Object.entries(preserved)) {
        localStorage.setItem(k, v)
      }
    } catch {}
    window.location.href = '/'
  }

  private handleGoHome = () => {
    window.location.href = '/dashboard'
  }

  public render() {
    if (this.state.hasError) {
      const errMsg = this.state.error?.message || ''
      const isChunkOrHookError =
        errMsg.includes('hooks') ||
        errMsg.includes('dynamically imported') ||
        errMsg.includes('Loading chunk') ||
        errMsg.includes('Unexpected token')

      const isInline = this.props.variant === 'inline'

      return (
        <div
          className={
            isInline
              ? 'min-h-[60vh] w-full flex items-center justify-center p-4 sm:p-6 font-sans'
              : 'min-h-screen w-full flex items-center justify-center p-6 bg-slate-900 text-slate-100 font-sans'
          }
        >
          <div
            className={
              isInline
                ? 'max-w-md w-full bg-white/95 dark:bg-slate-900/95 border border-slate-200 dark:border-slate-700/80 text-slate-900 dark:text-slate-100 rounded-2xl p-6 sm:p-8 shadow-xl backdrop-blur-md text-center'
                : 'max-w-md w-full bg-slate-800/90 border border-slate-700/80 rounded-2xl p-6 sm:p-8 shadow-xl backdrop-blur-md text-center'
            }
          >
            <div className="w-14 h-14 mx-auto mb-4 rounded-2xl bg-rose-500/10 border border-rose-500/20 flex items-center justify-center text-rose-500 dark:text-rose-400">
              <AlertCircle className="w-7 h-7" />
            </div>

            <h2 className={`text-xl font-bold mb-2 ${isInline ? 'text-slate-900 dark:text-white' : 'text-white'}`}>
              {isInline ? '当前页面模块加载异常' : '研学工作台渲染异常'}
            </h2>
            <p className={`text-xs mb-6 leading-relaxed ${isInline ? 'text-slate-500 dark:text-slate-400' : 'text-slate-400'}`}>
              {isChunkOrHookError
                ? '检测到系统静态资源已完成最新编译发布。请点击下方「一键硬刷新」同步最新页面模块即可恢复。'
                : '页面加载时遇到了一点小波折，通常是由于浏览器资源缓存未刷新或网络波动引起的。'}
            </p>

            {errMsg && (
              <div
                className={`mb-6 p-3 rounded-xl border text-2xs font-mono text-left break-all max-h-32 overflow-y-auto ${
                  isInline
                    ? 'bg-slate-50 dark:bg-slate-950/60 border-slate-200 dark:border-slate-800 text-rose-600 dark:text-rose-300'
                    : 'bg-slate-950/60 border-slate-800 text-rose-300'
                }`}
              >
                {errMsg}
              </div>
            )}

            <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
              {isInline && (
                <button
                  type="button"
                  onClick={this.handleRetryInPlace}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] text-white text-xs font-semibold shadow-sm transition-all cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>重试当前页面</span>
                </button>
              )}

              <button
                type="button"
                onClick={this.handleHardReload}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 active:scale-[0.98] text-white text-xs font-semibold shadow-xl shadow-indigo-600/30 transition-all cursor-pointer"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>一键硬刷新同步</span>
              </button>

              <button
                type="button"
                onClick={this.handleGoHome}
                className={`w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl active:scale-[0.98] text-xs font-semibold transition-all cursor-pointer ${
                  isInline
                    ? 'bg-slate-100 hover:bg-slate-200 text-slate-700 dark:bg-slate-700 dark:hover:bg-slate-600 dark:text-slate-200'
                    : 'bg-slate-700 hover:bg-slate-600 text-slate-200'
                }`}
              >
                <Home className="w-3.5 h-3.5" />
                <span>返回总览</span>
              </button>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-700/60 flex justify-center">
              <button
                type="button"
                onClick={this.handleClearCacheAndReset}
                className="text-2xs text-slate-500 hover:text-slate-300 transition-colors inline-flex items-center gap-1 cursor-pointer"
                title="重置前端本地组件缓存（保留登录凭证）"
              >
                <Trash2 className="w-3 h-3" />
                <span>清除前端视图缓存并重启</span>
              </button>
            </div>
          </div>
        </div>
      )
    }

    return this.props.children
  }
}
