import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  Bot,
  ExternalLink,
  GripHorizontal,
  Loader2,
  Maximize2,
  Minimize2,
  Minus,
  PanelRight,
  PictureInPicture2,
  Send,
  Sparkles,
  Square,
  Trash2,
  X,
} from 'lucide-react'
import * as authService from '../services/auth'
import type { HandoutItem } from '../data/handoutsData'
import MarkdownRenderer from './MarkdownRenderer'

export interface HandoutFloatingAiPanelProps {
  isOpen: boolean
  onClose: () => void
  handout: HandoutItem
  cleanContent: string
  skin: 'light' | 'sepia' | 'dark'
  mode?: 'docked' | 'floating'
  onModeChange?: (mode: 'docked' | 'floating') => void
  selectedExcerpt?: string
  onClearExcerpt?: () => void
  onOpenFullChat?: () => void
}

interface FloatingChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  streaming?: boolean
  excerpt?: string
}

const QUICK_PROMPTS = [
  '用通俗例子讲透核心原理',
  '梳理本篇必考易错坑点',
  '出一道真题风格变式题考我',
  '总结 3 条考前速记口诀',
]

export default function HandoutFloatingAiPanel({
  isOpen,
  onClose,
  handout,
  cleanContent,
  skin,
  mode = 'docked',
  onModeChange,
  selectedExcerpt,
  onClearExcerpt,
  onOpenFullChat,
}: HandoutFloatingAiPanelProps) {
  const [messages, setMessages] = useState<FloatingChatMessage[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [minimized, setMinimized] = useState(false)
  const [expanded, setExpanded] = useState(false)
  const [dragOffset, setDragOffset] = useState<{ x: number; y: number }>({ x: 0, y: 0 })

  const abortRef = useRef<AbortController | null>(null)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)
  const dragStateRef = useRef<{
    dragging: boolean
    startX: number
    startY: number
    origX: number
    origY: number
  }>({ dragging: false, startX: 0, startY: 0, origX: 0, origY: 0 })

  // 切换讲义时重置局部会话并中止未完成请求，防止串篇
  useEffect(() => {
    abortRef.current?.abort()
    abortRef.current = null
    setMessages([])
    setInput('')
    setLoading(false)
  }, [handout.id])

  // 关闭时中止正在进行的请求并复位最小化/拖拽偏移
  useEffect(() => {
    if (!isOpen) {
      abortRef.current?.abort()
      abortRef.current = null
      setLoading(false)
      setMinimized(false)
      setDragOffset({ x: 0, y: 0 })
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen || minimized) return
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isOpen, minimized])

  // 自由悬浮模式下允许按住顶栏拖动位置（仅桌面端生效）
  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!dragStateRef.current.dragging) return
      const dx = e.clientX - dragStateRef.current.startX
      const dy = e.clientY - dragStateRef.current.startY
      const maxLeft = typeof window !== 'undefined' ? -(window.innerWidth - 440) : -600
      const maxTop = typeof window !== 'undefined' ? -(window.innerHeight - 240) : -500
      setDragOffset({
        x: Math.max(maxLeft, Math.min(20, dragStateRef.current.origX + dx)),
        y: Math.max(maxTop, Math.min(20, dragStateRef.current.origY + dy)),
      })
    }
    const onPointerUp = () => {
      dragStateRef.current.dragging = false
      document.body.style.userSelect = ''
    }
    window.addEventListener('pointermove', onPointerMove)
    window.addEventListener('pointerup', onPointerUp)
    window.addEventListener('pointercancel', onPointerUp)
    return () => {
      document.body.style.userSelect = ''
      window.removeEventListener('pointermove', onPointerMove)
      window.removeEventListener('pointerup', onPointerUp)
      window.removeEventListener('pointercancel', onPointerUp)
    }
  }, [])

  const handleHeaderPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (mode !== 'floating' || minimized) return
    if (typeof window !== 'undefined' && window.innerWidth < 640) return
    if ((e.target as HTMLElement)?.closest('button')) return
    e.preventDefault()
    e.stopPropagation()
    try {
      e.currentTarget.setPointerCapture(e.pointerId)
    } catch {}
    document.body.style.userSelect = 'none'
    dragStateRef.current = {
      dragging: true,
      startX: e.clientX,
      startY: e.clientY,
      origX: dragOffset.x,
      origY: dragOffset.y,
    }
  }

  const contextPrompt = useMemo(() => {
    const theoremsText =
      handout.keyTheorems && handout.keyTheorems.length > 0
        ? handout.keyTheorems.map((t, i) => `${i + 1}. ${t}`).join('\n')
        : '（无单独罗列）'
    const excerptContent = cleanContent.slice(0, 3600)
    return [
      '你是「研核 AI 伴学导师」，正在讲义精读伴学舱中为考研学生提供即时答疑。',
      '【回答要求】：全程使用清晰严谨的简体中文，紧密结合下方讲义上下文展开推导、举例或出题，数学公式使用 KaTeX ($...$ / $$...$$)，直接切中要点，避免空泛套话。',
      `【当前讲义标题】：${handout.title}`,
      `【所属学科】：${handout.subject}（${handout.difficulty}）`,
      `【核心摘要】：${handout.summary}`,
      `【核心定理/要点】：\n${theoremsText}`,
      `【讲义正文节选】：\n${excerptContent}`,
    ].join('\n\n')
  }, [handout, cleanContent])

  const stopGenerating = useCallback(() => {
    abortRef.current?.abort()
    abortRef.current = null
    setLoading(false)
    setMessages(prev => prev.map(m => (m.streaming ? { ...m, streaming: false } : m)))
  }, [])

  const sendMessage = useCallback(
    async (rawText?: string) => {
      const trimmed = (rawText ?? input).trim()
      if (!trimmed || loading) return

      const usedExcerpt = (selectedExcerpt || '').trim()
      const userDisplayContent = trimmed
      const actualPrompt = usedExcerpt
        ? `针对讲义中选中的片段：\n「${usedExcerpt}」\n\n我的问题是：${trimmed}`
        : trimmed

      const historyPayload = messages
        .filter(m => !m.streaming && m.content.trim())
        .slice(-8)
        .map(m => ({ role: m.role, content: m.content }))

      const userMsg: FloatingChatMessage = {
        id: `u_${Date.now()}`,
        role: 'user',
        content: userDisplayContent,
        excerpt: usedExcerpt || undefined,
      }
      const assistantId = `a_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
      const assistantMsg: FloatingChatMessage = {
        id: assistantId,
        role: 'assistant',
        content: '',
        streaming: true,
      }

      setMessages(prev => [...prev, userMsg, assistantMsg])
      if (!rawText) setInput('')
      if (usedExcerpt) onClearExcerpt?.()
      setLoading(true)

      const controller = new AbortController()
      abortRef.current = controller

      try {
        const res = await fetch('/api/agent/chat', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            ...authService.getAuthHeaders(),
          },
          body: JSON.stringify({
            message: actualPrompt,
            history: historyPayload,
            agentName: '讲义精读 AI 伴学导师',
            agentPrompt: contextPrompt,
          }),
          signal: controller.signal,
        })

        if (!res.ok) {
          const errData = await res.json().catch(() => null)
          throw new Error(errData?.error || `AI 请求失败 (${res.status})`)
        }

        const contentType = res.headers.get('content-type') || ''
        if (contentType.includes('text/event-stream')) {
          const reader = res.body?.getReader()
          const decoder = new TextDecoder()
          let buffer = ''

          while (reader) {
            const { done, value } = await reader.read()
            if (done) break
            buffer += decoder.decode(value, { stream: true })
            const lines = buffer.split('\n')
            buffer = lines.pop() || ''

            for (const line of lines) {
              if (!line.startsWith('data: ')) continue
              try {
                const event = JSON.parse(line.slice(6))
                if (event.type === 'text' && typeof event.content === 'string') {
                  setMessages(prev =>
                    prev.map(m => (m.id === assistantId ? { ...m, content: m.content + event.content } : m))
                  )
                } else if (event.type === 'error') {
                  setMessages(prev =>
                    prev.map(m =>
                      m.id === assistantId
                        ? { ...m, content: `请求异常：${event.content || 'AI 服务暂不可用'}`, streaming: false }
                        : m
                    )
                  )
                } else if (event.type === 'done') {
                  setMessages(prev => prev.map(m => (m.id === assistantId ? { ...m, streaming: false } : m)))
                }
              } catch {
                // 忽略残缺 SSE 帧
              }
            }
          }
          setMessages(prev => prev.map(m => (m.id === assistantId ? { ...m, streaming: false } : m)))
        } else {
          const data = await res.json().catch(() => ({}))
          const reply = data?.reply || data?.content || data?.message || '已收到你的问题。'
          setMessages(prev =>
            prev.map(m => (m.id === assistantId ? { ...m, content: String(reply), streaming: false } : m))
          )
        }
      } catch (err: unknown) {
        if ((err as { name?: string })?.name === 'AbortError') {
          setMessages(prev =>
            prev.map(m =>
              m.id === assistantId
                ? { ...m, content: m.content || '（已停止生成）', streaming: false }
                : m
            )
          )
        } else {
          const msg = err instanceof Error ? err.message : '网络异常，请稍后重试'
          setMessages(prev =>
            prev.map(m => (m.id === assistantId ? { ...m, content: `⚠️ ${msg}`, streaming: false } : m))
          )
        }
      } finally {
        abortRef.current = null
        setLoading(false)
      }
    },
    [input, loading, selectedExcerpt, messages, onClearExcerpt, contextPrompt]
  )

  if (!isOpen) return null

  const isDark = skin === 'dark'
  const isSepia = skin === 'sepia'

  const panelSurface = isDark
    ? 'dark cinema-dark-lock handout-dark-scope bg-[#121826]/95 text-slate-100 border-white/15'
    : isSepia
      ? 'bg-[#f4f8ef]/95 text-[#1f2e24] border-[#c5d9bd]'
      : 'bg-white/95 text-slate-800 border-slate-200/90'

  const headerSurface = isDark
    ? 'bg-white/[0.04] border-white/10'
    : isSepia
      ? 'bg-[#e6f0e1]/90 border-[#c9dcc1]'
      : 'bg-gradient-to-r from-indigo-50/90 via-purple-50/70 to-white border-slate-200/80'

  const subText = isDark ? 'text-slate-400' : isSepia ? 'text-[#4f6b56]' : 'text-slate-500'

  const chipCls = isDark
    ? 'bg-white/5 hover:bg-indigo-500/20 text-slate-200 border-white/10 hover:border-indigo-400/40'
    : isSepia
      ? 'bg-white/80 hover:bg-[#dcead6] text-[#264933] border-[#c5d9bd]'
      : 'bg-slate-50 hover:bg-indigo-50 text-slate-700 border-slate-200 hover:border-indigo-300'

  // 收起态：右下角悬浮胶囊
  if (minimized) {
    return (
      <button
        type="button"
        onClick={() => setMinimized(false)}
        className={`fixed right-4 bottom-4 sm:right-6 sm:bottom-6 z-[60] flex items-center gap-2 px-3.5 py-2.5 rounded-full border backdrop-blur-md transition-all cursor-pointer active:scale-95 ${
          isDark
            ? 'dark cinema-dark-lock bg-indigo-600/90 hover:bg-indigo-500 text-white border-indigo-400/40 shadow-xl'
            : isSepia
              ? 'bg-[#2d6a4f] hover:bg-[#245740] text-white border-[#1f4d38] shadow-xl'
              : 'bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-500 shadow-xl'
        }`}
        title="展开 AI 伴学问答舱"
      >
        <Sparkles className="w-4 h-4 shrink-0" />
        <span className="text-xs font-bold">AI 伴学</span>
        {messages.length > 0 && (
          <span className="px-1.5 py-0.2 rounded-full bg-white/20 text-[10px] font-semibold">
            {messages.filter(m => m.role === 'assistant').length}
          </span>
        )}
      </button>
    )
  }

  const isDocked = mode === 'docked'
  const containerLayoutCls = isDocked
    ? // 桌面端停靠讲义右侧分栏（完全不遮挡正文），移动端底部半屏抽屉
      `fixed inset-x-2 bottom-2 z-[60] rounded-2xl border shadow-2xl ${expanded ? 'h-[78dvh]' : 'h-[48dvh]'} sm:static sm:inset-auto sm:z-auto sm:h-full sm:rounded-none sm:border-0 sm:border-l sm:shadow-none sm:shrink-0 ${
        expanded ? 'sm:w-[440px] lg:w-[480px]' : 'sm:w-[350px] lg:w-[400px]'
      }`
    : // 自由悬浮模式（桌面端支持按住顶栏拖动到任意位置）
      `fixed z-[60] inset-x-2 bottom-2 ${expanded ? 'h-[78dvh]' : 'h-[48dvh]'} sm:inset-x-auto sm:right-5 sm:bottom-5 rounded-2xl border shadow-[0_20px_55px_rgba(15,23,42,0.28)] ${
        expanded ? 'sm:w-[540px] sm:h-[74dvh]' : 'sm:w-[390px] sm:h-[520px] sm:max-h-[80dvh]'
      }`

  const floatingTransformStyle =
    !isDocked && typeof window !== 'undefined' && window.innerWidth >= 640
      ? { transform: `translate3d(${dragOffset.x}px, ${dragOffset.y}px, 0)` }
      : undefined

  return (
    <div
      style={floatingTransformStyle}
      className={`flex flex-col overscroll-contain backdrop-blur-md overflow-hidden transition-[width,height] duration-200 ${containerLayoutCls} ${panelSurface}`}
      role="dialog"
      aria-label="讲义 AI 伴学问答舱"
    >
      {/* 顶栏（悬浮模式下按住可拖动） */}
      <div
        onPointerDown={handleHeaderPointerDown}
        className={`px-3.5 py-2.5 border-b flex items-center justify-between gap-2 shrink-0 ${
          !isDocked ? 'sm:cursor-grab sm:active:cursor-grabbing select-none touch-none' : ''
        } ${headerSurface}`}
      >
        <div className="flex items-center gap-2 min-w-0">
          {!isDocked && (
            <GripHorizontal className={`hidden sm:block w-3.5 h-3.5 shrink-0 opacity-50 ${subText}`} />
          )}
          <div
            className={`w-7 h-7 rounded-xl flex items-center justify-center shrink-0 ${
              isDark
                ? 'bg-indigo-500/25 text-indigo-300'
                : isSepia
                  ? 'bg-[#2d6a4f]/15 text-[#2d6a4f]'
                  : 'bg-indigo-100 text-indigo-600'
            }`}
          >
            <Bot className="w-4 h-4" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-extrabold truncate">AI 伴学 · 随读随问</span>
              <span
                className={`text-[10px] px-1.5 py-0.2 rounded-full font-semibold ${
                  isDark
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : isSepia
                      ? 'bg-[#cfe3c6] text-[#1d4c33]'
                      : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                }`}
              >
                {isDocked ? '并排不遮挡' : '可拖动悬浮'}
              </span>
            </div>
            <p className={`text-[10.5px] truncate ${subText}`} title={handout.title}>
              {handout.subject} · {handout.title}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          {messages.length > 0 && (
            <button
              type="button"
              onClick={() => {
                stopGenerating()
                setMessages([])
              }}
              className="p-1.5 rounded-lg hover:bg-current/10 transition-colors cursor-pointer"
              title="清空本次对话"
              aria-label="清空对话"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          )}
          {onModeChange && (
            <button
              type="button"
              onClick={() => onModeChange(isDocked ? 'floating' : 'docked')}
              className="hidden sm:flex p-1.5 rounded-lg hover:bg-current/10 transition-colors cursor-pointer"
              title={isDocked ? '切换为可拖动悬浮窗' : '停靠到讲义右侧（不遮挡）'}
              aria-label={isDocked ? '切换为可拖动悬浮窗' : '停靠到讲义右侧'}
            >
              {isDocked ? <PictureInPicture2 className="w-3.5 h-3.5" /> : <PanelRight className="w-3.5 h-3.5" />}
            </button>
          )}
          {onOpenFullChat && (
            <button
              type="button"
              onClick={onOpenFullChat}
              className="p-1.5 rounded-lg hover:bg-current/10 transition-colors cursor-pointer"
              title="在完整 AI 伴学页面打开"
              aria-label="完整对话"
            >
              <ExternalLink className="w-3.5 h-3.5" />
            </button>
          )}
          <button
            type="button"
            onClick={() => setExpanded(prev => !prev)}
            className="flex p-1.5 rounded-lg hover:bg-current/10 transition-colors cursor-pointer"
            title={expanded ? '恢复紧凑高度/宽度' : '展开更大阅读区'}
            aria-label={expanded ? '恢复紧凑尺寸' : '展开更大尺寸'}
          >
            {expanded ? <Minimize2 className="w-3.5 h-3.5" /> : <Maximize2 className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setMinimized(true)}
            className="p-1.5 rounded-lg hover:bg-current/10 transition-colors cursor-pointer"
            title="收起为悬浮胶囊"
            aria-label="最小化"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg hover:bg-current/10 transition-colors cursor-pointer"
            title="关闭 AI 伴学"
            aria-label="关闭"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* 对话消息流 */}
      <div className="flex-1 overflow-y-auto px-3.5 py-3 space-y-3 text-xs">
        {messages.length === 0 ? (
          <div className="space-y-3 py-2">
            <div
              className={`p-3 rounded-xl border text-xs leading-relaxed ${
                isDark
                  ? 'bg-white/[0.04] border-white/10 text-slate-300'
                  : isSepia
                    ? 'bg-[#e7f0e2] border-[#c8dcc0] text-[#284231]'
                    : 'bg-indigo-50/60 border-indigo-100 text-slate-700'
              }`}
            >
              <div className="font-bold mb-1 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
                <span>已自动载入本篇讲义内容，随时提问</span>
              </div>
              <p className={subText}>
                你可以直接点击下方快捷问题，或在讲义正文中<strong>划选任意段落/公式</strong>后追问，一边看讲义一边答疑。
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
              {QUICK_PROMPTS.map(prompt => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className={`text-left px-2.5 py-2 rounded-xl border text-[11.5px] font-medium transition-all cursor-pointer active:scale-[0.98] ${chipCls}`}
                >
                  ✨ {prompt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          messages.map(msg => (
            <div key={msg.id} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div
                className={`max-w-[92%] rounded-2xl px-3 py-2 text-xs leading-relaxed ${
                  msg.role === 'user'
                    ? isSepia
                      ? 'bg-[#2d6a4f] text-white rounded-br-sm'
                      : 'bg-indigo-600 text-white rounded-br-sm'
                    : isDark
                      ? 'bg-white/[0.06] border border-white/10 text-slate-100 rounded-bl-sm'
                      : isSepia
                        ? 'bg-white/90 border border-[#cde0c5] text-[#1f2e24] rounded-bl-sm'
                        : 'bg-slate-100/90 border border-slate-200/80 text-slate-800 rounded-bl-sm'
                }`}
              >
                {msg.excerpt && (
                  <div className="mb-1.5 px-2 py-1 rounded-lg bg-black/15 text-[10.5px] opacity-90 line-clamp-2">
                    引用片段：{msg.excerpt}
                  </div>
                )}
                {msg.role === 'user' ? (
                  <div className="whitespace-pre-wrap break-words">{msg.content}</div>
                ) : (
                  <div className="prose prose-xs max-w-none dark:prose-invert">
                    {msg.content ? (
                      <MarkdownRenderer
                        content={msg.content}
                        className={isDark ? 'text-slate-100 text-xs' : isSepia ? 'text-[#1f2e24] text-xs' : 'text-slate-800 text-xs'}
                      />
                    ) : (
                      <span className="inline-flex items-center gap-1.5 opacity-75">
                        <Loader2 className="w-3.5 h-3.5 animate-spin" />
                        <span>正在结合讲义思考推导...</span>
                      </span>
                    )}
                    {msg.streaming && msg.content && (
                      <span className="inline-block w-1.5 h-3.5 ml-1 bg-indigo-400 animate-pulse align-middle rounded-xs" />
                    )}
                  </div>
                )}
              </div>
            </div>
          ))
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* 划词引用条 + 输入区 */}
      <div className={`p-2.5 border-t shrink-0 space-y-2 ${isDark ? 'border-white/10 bg-white/[0.02]' : isSepia ? 'border-[#cde0c5] bg-[#eaf2e5]/70' : 'border-slate-200/80 bg-slate-50/70'}`}>
        {selectedExcerpt && (
          <div
            className={`flex items-center justify-between gap-2 px-2.5 py-1 rounded-xl border text-[11px] ${
              isDark
                ? 'bg-indigo-500/15 border-indigo-400/30 text-indigo-200'
                : isSepia
                  ? 'bg-[#dcead6] border-[#b8d1ae] text-[#1f4730]'
                  : 'bg-indigo-50 border-indigo-200 text-indigo-800'
            }`}
          >
            <span className="truncate">📌 已选中：{selectedExcerpt}</span>
            {onClearExcerpt && (
              <button
                type="button"
                onClick={onClearExcerpt}
                className="p-0.5 rounded hover:bg-black/10 shrink-0 cursor-pointer"
                aria-label="清除选中片段"
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>
        )}

        <div className="flex items-end gap-1.5">
          <textarea
            ref={inputRef}
            rows={2}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                sendMessage()
              }
            }}
            placeholder="围绕当前讲义任意提问（Enter 发送，Shift+Enter 换行）..."
            className={`flex-1 resize-none rounded-xl border px-3 py-2 text-xs outline-none transition-colors ${
              isDark
                ? 'bg-white/5 border-white/15 text-slate-100 placeholder:text-slate-500 focus:border-indigo-400'
                : isSepia
                  ? 'bg-white border-[#c4d8bc] text-[#1f2e24] placeholder:text-[#6f8775] focus:border-[#2d6a4f]'
                  : 'bg-white border-slate-200 text-slate-800 placeholder:text-slate-400 focus:border-indigo-400'
            }`}
          />
          {loading ? (
            <button
              type="button"
              onClick={stopGenerating}
              className="h-9 px-3 rounded-xl bg-rose-500 hover:bg-rose-600 text-white text-xs font-bold flex items-center gap-1 shrink-0 cursor-pointer"
              title="停止生成"
            >
              <Square className="w-3.5 h-3.5 fill-current" />
            </button>
          ) : (
            <button
              type="button"
              disabled={!input.trim()}
              onClick={() => sendMessage()}
              className={`h-9 px-3 rounded-xl text-white text-xs font-bold flex items-center gap-1 shrink-0 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                isSepia ? 'bg-[#2d6a4f] hover:bg-[#23543e]' : 'bg-indigo-600 hover:bg-indigo-700'
              }`}
              title="发送问题"
            >
              <Send className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
