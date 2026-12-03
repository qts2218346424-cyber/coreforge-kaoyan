import { useState } from 'react'
import { Copy } from 'lucide-react'

// 词汇 5 级掌握度色谱数据
const VOCAB_SWATCH_LEVELS = [
  { level: '第 1 阶', name: '生词录入 · 未背', hex: '#f4f4f5', desc: '刚从真题长难句或大纲中提取，尚未形成记忆痕迹', example: 'ephemeral · 短暂的' },
  { level: '第 2 阶', name: '初次认知 · 模糊', hex: '#e4e4e7', desc: '艾宾浩斯第 1 天复习，能模糊辨识词性与常见词根', example: 'ambiguous · 模棱两可的' },
  { level: '第 3 阶', name: '词根联想 · 熟悉', hex: '#a1a1aa', desc: '掌握词缀派生，在真题阅读上下文可自主推导词义', example: 'comprehensive · 全面的' },
  { level: '第 4 阶', name: '熟练掌握 · 秒杀', hex: '#52525b', desc: '熟记熟词生义与常见考法，听辨与写作皆能自如运用', example: 'arbitrary · 武断的/专断的' },
  { level: '第 5 阶', name: '绝对斩词 · 永久', hex: '#18181b', desc: '连续 5 次以上正确复述，已完全固化为长期本能记忆', example: 'paradox · 悖论' },
]

// 英语常考词根词缀矩阵
const ROOT_AFFIX_SWATCHES = [
  { hex: '#faf5ff', textHex: '#9333ea', name: 'spec / spect', meaning: '看、注视', words: 'inspect, perspective, retrospect' },
  { hex: '#f3e8ff', textHex: '#7e22ce', name: 'dict / dic', meaning: '说、指示', words: 'predict, contradict, dictate' },
  { hex: '#e9d5ff', textHex: '#6b21a8', name: 'tract', meaning: '拉、引', words: 'abstract, attract, distract' },
  { hex: '#d8b4fe', textHex: '#581c87', name: 'vert / vers', meaning: '转、变', words: 'divert, inverse, reverse' },
  { hex: '#c084fc', textHex: '#3b0764', name: 'gen / gener', meaning: '出生、种族', words: 'generate, homogeneous, genuine' },
  { hex: '#a855f7', textHex: '#ffffff', name: 'chron', meaning: '时间', words: 'chronicle, synchronous, chronic' },
  { hex: '#9333ea', textHex: '#ffffff', name: 'cogn / gnos', meaning: '知道、认识', words: 'recognize, diagnose, cognizant' },
]

/** 词汇掌握度五阶色谱与高频词根族谱组件 */
export default function VocabMasteryPalette() {
  const [copiedWord, setCopiedWord] = useState<string | null>(null)

  const handleCopy = (word: string) => {
    navigator.clipboard?.writeText?.(word)
    setCopiedWord(word)
    setTimeout(() => setCopiedWord(null), 2000)
  }

  return (
    <div className="space-y-6 animate-fade-in-up pb-4">
      <div className="flex flex-wrap items-center justify-between gap-2 py-1">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white dark:bg-slate-800 shadow-xs border border-slate-200/80 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-100">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span>词汇认知深度色谱 · 5 阶梯度模型</span>
          <span className="text-slate-300 dark:text-slate-600">|</span>
          <span className="text-slate-400 font-mono text-2xs">2026 研考词库</span>
        </div>

        <div className="px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-600 dark:text-slate-300 font-medium">
          艾宾浩斯 24h 追踪
        </div>
      </div>

      {/* 阶度卡片网格 */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-black/[0.08] dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">记忆深度五阶梯度</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">从初识模糊到长期永久记忆的认知阶跃轨迹</p>
          </div>
          <span className="text-2xs font-mono text-slate-500 dark:text-slate-400">五阶抗遗忘模型</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-5 gap-3">
          {VOCAB_SWATCH_LEVELS.map((item) => (
            <div
              key={item.level}
              onClick={() => handleCopy(item.example)}
              className="group p-3.5 rounded-xl border border-slate-200/80 dark:border-slate-800 hover:border-slate-900 dark:hover:border-indigo-400 transition-all cursor-pointer bg-slate-50/50 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 shadow-xs flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className="text-2xs font-mono font-semibold text-slate-400">{item.level}</span>
                  <div
                    className="w-5 h-5 rounded-full border border-black/10 shadow-inner group-hover:scale-110 transition-transform"
                    style={{ backgroundColor: item.hex }}
                  />
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-slate-100">{item.name}</div>
                <p className="text-2xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">{item.desc}</p>
              </div>

              <div className="mt-3 pt-2 border-t border-slate-100 dark:border-slate-700 text-2xs font-mono text-slate-600 dark:text-slate-300 flex items-center justify-between">
                <span className="truncate">{item.example}</span>
                <Copy className="h-3 w-3 text-slate-400 group-hover:text-slate-900 dark:group-hover:text-white shrink-0" />
              </div>
            </div>
          ))}
        </div>
        {copiedWord && (
          <div className="text-center text-xs text-emerald-600 font-medium">
            ✅ 已复制示例单词: {copiedWord}
          </div>
        )}
      </div>

      {/* 词根词缀高频谱系 */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-black/[0.08] dark:border-slate-800 p-5 sm:p-6 shadow-xs space-y-4">
        <div className="flex items-center justify-between pb-3 border-b border-slate-100 dark:border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-slate-100">核心高频词根族谱</h3>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">考研真题命题率最高的前缀、词根与衍生词群</p>
          </div>
          <span className="text-2xs font-semibold text-purple-700 dark:text-purple-300 bg-purple-50 dark:bg-purple-950/50 px-2 py-0.5 rounded border border-purple-200 dark:border-purple-800">
            紫罗兰考点系
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {ROOT_AFFIX_SWATCHES.map(root => (
            <div
              key={root.name}
              className="p-3 rounded-xl border border-slate-200/80 dark:border-slate-800 bg-slate-50/40 dark:bg-slate-800/40 hover:bg-white dark:hover:bg-slate-800 hover:border-purple-300 transition-all shadow-xs space-y-1.5"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs font-bold text-slate-900 dark:text-slate-100">{root.name}</span>
                <span className="text-2xs font-medium text-purple-700 dark:text-purple-300 bg-purple-100/70 dark:bg-purple-950/60 px-1.5 py-0.2 rounded">
                  {root.meaning}
                </span>
              </div>
              <div className="text-2xs font-mono text-slate-500 dark:text-slate-400 leading-snug">
                {root.words}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
