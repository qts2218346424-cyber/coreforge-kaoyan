import React, { useState } from 'react'
import { useAuth } from '../contexts/AuthContext'
import {
  Layers, Globe, Folder, MessageSquare, X, CheckCircle2,
  Clock, Info, Sparkles, Brain, Activity, ArrowRight,
} from 'lucide-react'
import type { AIProject } from '../services/ai-workspace'

interface MemoryTierModalProps {
  isOpen: boolean
  onClose: () => void
  activeProject: AIProject
  activeConvTitle?: string
  totalConversationsCount: number
  onUpdateProjectDesc?: (newDesc: string) => void
  onOpenCognitiveHub?: (tab: 'memory' | 'team' | 'evolution') => void
}

const FIVE_LAYERS = [
  {
    id: 'L1',
    name: '工作记忆',
    badge: '本轮瞬时',
    desc: '聚焦当前任务、意图、涉及学科、关键词与活跃教学策略，按需裁剪零冗余。',
    cls: 'border-sky-200 dark:border-sky-900/50 bg-sky-50/60 dark:bg-sky-950/20 text-sky-700 dark:text-sky-300',
  },
  {
    id: 'L2',
    name: '会话记忆',
    badge: '会话隔离',
    desc: '持久化本会话压缩摘要、核心话题与待解疑问，切换会话完全隔断互不串台。',
    cls: 'border-emerald-200 dark:border-emerald-900/50 bg-emerald-50/60 dark:bg-emerald-950/20 text-emerald-700 dark:text-emerald-300',
  },
  {
    id: 'L3',
    name: '情景记忆',
    badge: '事件时间轴',
    desc: '记录刷题新错、反复错、错题恢复、辅导与计划进化事件，支撑复盘分析师审计。',
    cls: 'border-amber-200 dark:border-amber-900/50 bg-amber-50/60 dark:bg-amber-950/20 text-amber-700 dark:text-amber-300',
  },
  {
    id: 'L4',
    name: '语义记忆',
    badge: '双时序 + 笔记',
    desc: '整合 wiki/memory-facts.json 时序事实、考纲红点与个人 Vault 高质笔记混合检索。',
    cls: 'border-violet-200 dark:border-violet-900/50 bg-violet-50/60 dark:bg-violet-950/20 text-violet-700 dark:text-violet-300',
  },
  {
    id: 'L5',
    name: '长期学习画像',
    badge: '跨期演进',
    desc: '聚合四科正确率、活跃错题、SM-2 留存率、高频错因与策略偏好，驱动自我进化。',
    cls: 'border-indigo-200 dark:border-indigo-900/50 bg-indigo-50/60 dark:bg-indigo-950/20 text-indigo-700 dark:text-indigo-300',
  },
]

export default function MemoryTierModal({
  isOpen,
  onClose,
  activeProject,
  totalConversationsCount,
  onUpdateProjectDesc,
  onOpenCognitiveHub,
}: MemoryTierModalProps) {
  const { isAdmin } = useAuth()
  const [editingDesc, setEditingDesc] = useState(activeProject?.description || '')
  const [descSaved, setDescSaved] = useState(false)

  if (!isOpen) return null

  const handleSaveDesc = () => {
    if (onUpdateProjectDesc) {
      onUpdateProjectDesc(editingDesc)
      setDescSaved(true)
      setTimeout(() => setDescSaved(false), 2000)
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-900/60 backdrop-blur-xs">
      <div className="bg-surface border border-cream-300 dark:border-slate-700 rounded-2xl w-full max-w-4xl max-h-[90vh] flex flex-col shadow-xl overflow-hidden">
        <div className="px-5 py-4 border-b border-cream-200 dark:border-slate-800 flex items-center justify-between bg-cream-50/70 dark:bg-slate-800/50">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-600 text-white shadow-xs">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-warm-900 dark:text-slate-100 flex items-center gap-2 flex-wrap">
                <span>CoreForge 研核 · 五层认知记忆与项目隔离架构</span>
                <span className="text-2xs px-2 py-0.5 rounded-full bg-indigo-500/12 text-indigo-700 dark:text-indigo-300 font-semibold">
                  五层协同体系
                </span>
              </h2>
              <p className="text-xs text-warm-500 dark:text-slate-400 mt-0.5">
                完整打通工作记忆、会话记忆、情景记忆、语义记忆与长期学习画像，兼容三层项目隔离
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl hover:bg-cream-200 dark:hover:bg-slate-700 text-warm-400 hover:text-warm-700 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-5 text-warm-800 dark:text-slate-200 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5">
            {FIVE_LAYERS.map(layer => (
              <div key={layer.id} className={`p-3 rounded-xl border flex flex-col justify-between gap-2 ${layer.cls}`}>
                <div>
                  <div className="flex items-center justify-between mb-1.5 gap-1">
                    <span className="font-bold text-xs">{layer.id} · {layer.name}</span>
                  </div>
                  <p className="text-2xs text-warm-600 dark:text-slate-300 leading-relaxed">{layer.desc}</p>
                </div>
                <div className="pt-1.5 border-t border-black/5 dark:border-white/10 text-[10px] font-semibold flex items-center gap-1">
                  <Clock className="w-3 h-3 shrink-0" />
                  <span>{layer.badge}</span>
                </div>
              </div>
            ))}
          </div>

          {onOpenCognitiveHub && (
            <div className="rounded-xl border border-indigo-200 dark:border-indigo-800/60 bg-indigo-50/50 dark:bg-indigo-950/25 p-4 flex flex-wrap items-center justify-between gap-3">
              <div className="space-y-0.5">
                <div className="text-xs font-bold text-indigo-800 dark:text-indigo-200 flex items-center gap-1.5">
                  <Brain className="w-4 h-4" />
                  <span>查看实时五层记忆数据、发起六师协同会诊或管理进化提案</span>
                </div>
                <p className="text-2xs text-slate-600 dark:text-slate-400">
                  全部数据均按身份本地存储于 SQLite，支持一键巩固、采纳与随时撤销。
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => { onClose(); onOpenCognitiveHub('memory') }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>打开五层记忆全景</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => { onClose(); onOpenCognitiveHub('evolution') }}
                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg border border-indigo-300 dark:border-indigo-700 text-indigo-700 dark:text-indigo-300 text-xs font-semibold hover:bg-white/60 dark:hover:bg-white/5 cursor-pointer"
                >
                  <Activity className="w-3.5 h-3.5" />
                  <span>自我进化看板</span>
                </button>
              </div>
            </div>
          )}

          <div className="bg-cream-100/60 dark:bg-slate-800/60 p-4 rounded-xl border border-cream-200 dark:border-slate-700 space-y-2.5">
            <h3 className="font-bold text-xs text-warm-900 dark:text-slate-100 flex items-center gap-1.5">
              <Info className="w-4 h-4 text-indigo-600" />
              <span>与三层项目隔离的关系</span>
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5 text-2xs leading-relaxed text-warm-600 dark:text-slate-300">
              <div className="flex items-start gap-1.5"><Globe className="w-3.5 h-3.5 text-indigo-500 mt-0.5 shrink-0" /><span><b>全局层</b>：L4 语义事实与 L5 长期学习画像跨项目生效，确保导师始终懂你的总体备考阶段。</span></div>
              <div className="flex items-start gap-1.5"><Folder className="w-3.5 h-3.5 text-amber-500 mt-0.5 shrink-0" /><span><b>项目层</b>：专属工作目录与项目描述严格隔离，防止跨科资料串台。</span></div>
              <div className="flex items-start gap-1.5"><MessageSquare className="w-3.5 h-3.5 text-emerald-500 mt-0.5 shrink-0" /><span><b>会话层</b>：L1 工作记忆与 L2 会话摘要按 sessionId 独立维护，撤回重发无污染。</span></div>
            </div>
          </div>

          <div className="p-4 rounded-xl border border-cream-200 dark:border-slate-700 bg-surface space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Folder className="w-4 h-4 text-accent-orange" />
                <span className="font-bold text-xs text-warm-900 dark:text-slate-100">
                  当前活动项目：{activeProject?.name || '默认知识库项目'}
                </span>
              </div>
              <span className="text-2xs text-warm-400 font-mono">ID: {activeProject?.id}</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-2xs">
              <div className="p-2.5 rounded-lg bg-cream-50 dark:bg-slate-800/40 border border-cream-200/80 dark:border-slate-700">
                <span className="text-warm-400 font-medium block mb-1">专属研学空间</span>
                <span className="font-mono text-warm-800 dark:text-slate-200 break-all select-all">
                  {isAdmin ? (activeProject?.cwd || '（默认主知识库空间）') : '云端个人沙盒隔离空间'}
                </span>
              </div>
              <div className="p-2.5 rounded-lg bg-cream-50 dark:bg-slate-800/40 border border-cream-200/80 dark:border-slate-700">
                <span className="text-warm-400 font-medium block mb-1">当前项目会话数</span>
                <span className="font-bold text-indigo-600 dark:text-indigo-300 tabular-nums">{totalConversationsCount} 个独立研学会话</span>
              </div>
            </div>

            <div>
              <label className="text-2xs font-bold text-warm-700 dark:text-slate-300 block mb-1.5 flex items-center justify-between">
                <span>项目专属领域记忆与要求</span>
                {descSaved && (
                  <span className="text-2xs text-emerald-600 font-semibold flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> 已保存生效
                  </span>
                )}
              </label>
              <textarea
                value={editingDesc}
                onChange={e => setEditingDesc(e.target.value)}
                placeholder="为该项目注入专属记忆要求..."
                rows={3}
                className="w-full text-xs p-2.5 rounded-xl border border-cream-300 dark:border-slate-600 bg-cream-50/50 dark:bg-slate-800 focus:outline-hidden focus:border-indigo-500 transition-colors leading-relaxed"
              />
              <div className="flex justify-end mt-2">
                <button
                  onClick={handleSaveDesc}
                  className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 transition-all shadow-xs cursor-pointer active:scale-95"
                >
                  保存项目专属记忆
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="px-5 py-3 border-t border-cream-200 dark:border-slate-800 bg-cream-50/70 dark:bg-slate-800/50 flex items-center justify-between text-xs">
          <span className="text-2xs text-warm-500 dark:text-slate-400">
            五层记忆与六角色协作引擎已接入当前会话运行时
          </span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-xl bg-cream-200 dark:bg-slate-700 hover:bg-cream-300 text-warm-800 dark:text-slate-200 font-semibold transition-colors cursor-pointer"
          >
            关闭面板
          </button>
        </div>
      </div>
    </div>
  )
}
