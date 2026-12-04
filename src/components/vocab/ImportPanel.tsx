import { useState, useRef } from 'react'
import {
  Upload,
  FileText,
  Loader2,
  Check,
  AlertCircle,
  ChevronDown,
  ChevronRight,
  X,
  ClipboardPaste,
  Download,
  Trash2,
  Calendar,
} from 'lucide-react'
import WarmButton from '../ui/WarmButton'
import { api, type VocabImportResult } from '../../services/api'

type Format = 'csv' | 'json'

interface ParsedPreviewRow {
  word: string
  phonetic: string
  partOfSpeech: string
  definition: string
  examMeaning: string
  examYears: string
  examCount: string
}

const CSV_TEMPLATE = `word,phonetic,partOfSpeech,definition,examMeaning,examYears,examCount,example,exampleCn,frequency,roots,synonyms
compromise,/ˈkɒmprəmaɪz/,v./n.,妥协；折中,损害；危及（高频熟词僻义）,"2024,2021,2018",5,Lack of sleep will compromise your health.,睡眠不足会损害你的健康。,高频,com(共同)+promise,jeopardize; undermine
ambiguous,/æmˈbɪɡjuəs/,adj.,模棱两可的；含糊不清的,,"2023,2020",3,The wording is deliberately ambiguous.,措辞故意含糊不清。,高频,ambi(两者)+gu,vague; obscure`

const JSON_TEMPLATE = `[
  {
    "word": "compromise",
    "phonetic": "/ˈkɒmprəmaɪz/",
    "partOfSpeech": "v./n.",
    "definition": "妥协；折中",
    "examMeaning": "损害；危及（高频熟词僻义）",
    "examYears": [2024, 2021, 2018],
    "examCount": 5,
    "example": "Lack of sleep will compromise your health.",
    "exampleCn": "睡眠不足会损害你的健康。",
    "frequency": "高频",
    "roots": "com(共同)+promise",
    "synonyms": "jeopardize, undermine"
  }
]`

function parseCsvLine(line: string): string[] {
  const result: string[] = []
  let current = ''
  let inQuotes = false
  for (let i = 0; i < line.length; i++) {
    const ch = line[i]
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"'
        i++
      } else {
        inQuotes = !inQuotes
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim())
      current = ''
    } else {
      current += ch
    }
  }
  result.push(current.trim())
  return result
}

function formatYearsPreview(val: unknown): string {
  if (!val) return ''
  if (Array.isArray(val)) return val.join(', ')
  return String(val).replace(/[\[\]"']/g, '').trim()
}

function parsePreview(format: Format, data: string): { rows: ParsedPreviewRow[]; total: number } {
  try {
    if (format === 'json') {
      const parsed = JSON.parse(data)
      const arr = Array.isArray(parsed) ? parsed : Array.isArray(parsed?.words) ? parsed.words : []
      if (!Array.isArray(arr)) return { rows: [], total: 0 }
      return {
        total: arr.length,
        rows: arr.slice(0, 10).map((r: Record<string, any>) => ({
          word: String(r.word || r['单词'] || ''),
          phonetic: String(r.phonetic || r.ipa || r['音标'] || ''),
          partOfSpeech: String(r.partOfSpeech || r.pos || r['词性'] || ''),
          definition: String(r.definition || r.meaning || r['释义'] || ''),
          examMeaning: String(r.examMeaning || r['熟词僻义'] || ''),
          examYears: formatYearsPreview(r.examYears ?? r.years ?? r['真题年份'] ?? r['年份']),
          examCount: String(r.examCount ?? r.count ?? r['真题次数'] ?? ''),
        })),
      }
    }

    const lines = data.replace(/^\uFEFF/, '').split(/\r?\n/).filter((l) => l.trim())
    if (lines.length === 0) return { rows: [], total: 0 }
    const firstCols = parseCsvLine(lines[0]).map((c) => c.toLowerCase())
    const hasHeader =
      firstCols.includes('word') ||
      firstCols.includes('单词') ||
      firstCols.includes('definition') ||
      firstCols.includes('释义')
    const defaultHeaders = ['word', 'phonetic', 'definition', 'examYears', 'examCount', 'examMeaning', 'example', 'exampleCn', 'frequency']
    const headers = hasHeader ? parseCsvLine(lines[0]) : defaultHeaders
    const start = hasHeader ? 1 : 0

    const rows = lines.slice(start, start + 10).map((line) => {
      const cols = parseCsvLine(line)
      const map: Record<string, string> = {}
      headers.forEach((h, i) => {
        map[h.trim()] = cols[i] || ''
      })
      return {
        word: map.word || map['单词'] || '',
        phonetic: map.phonetic || map.ipa || map['音标'] || '',
        partOfSpeech: map.partOfSpeech || map.pos || map['词性'] || '',
        definition: map.definition || map.meaning || map['释义'] || '',
        examMeaning: map.examMeaning || map['熟词僻义'] || '',
        examYears: formatYearsPreview(map.examYears || map.years || map['真题年份'] || map['年份']),
        examCount: map.examCount || map.count || map['真题次数'] || '',
      }
    })
    return { rows, total: Math.max(0, lines.length - start) }
  } catch {
    return { rows: [], total: 0 }
  }
}

export default function ImportPanel({
  onImportSuccess,
  onGoToLibrary,
  onGoToStudy,
}: {
  onImportSuccess?: () => void
  onGoToLibrary?: () => void
  onGoToStudy?: () => void
}) {
  const [format, setFormat] = useState<Format>('json')
  const [rawData, setRawData] = useState('')
  const [fileName, setFileName] = useState('')
  const [sourceBook, setSourceBook] = useState('2026新考纲核心词汇')
  const [mergeMode, setMergeMode] = useState<'overwrite' | 'skip'>('overwrite')
  const [loading, setLoading] = useState(false)
  const [clearing, setClearing] = useState(false)
  const [result, setResult] = useState<VocabImportResult | null>(null)
  const [error, setError] = useState('')
  const [guideOpen, setGuideOpen] = useState(true)
  const fileRef = useRef<HTMLInputElement>(null)

  const { rows: preview, total } = parsePreview(format, rawData)

  const handleFile = (file: File) => {
    setError('')
    setResult(null)
    setFileName(file.name)
    if (file.name.toLowerCase().endsWith('.csv')) setFormat('csv')
    else if (file.name.toLowerCase().endsWith('.json')) setFormat('json')

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') setRawData(reader.result)
    }
    reader.onerror = () => setError('文件读取失败')
    reader.readAsText(file)
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    const file = e.dataTransfer.files[0]
    if (file) handleFile(file)
  }

  const handleImport = async () => {
    if (!rawData.trim()) return
    setLoading(true)
    setError('')
    setResult(null)
    try {
      const res = await api.importVocab(format, rawData, {
        mergeMode,
        sourceBook: sourceBook.trim() || '自定义考纲词库',
      })
      setResult(res)
      onImportSuccess?.()
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : '导入失败')
    } finally {
      setLoading(false)
    }
  }

  const handleClearCustom = async () => {
    if (!window.confirm('确定要清空您已导入的自定义考纲词汇吗？（内置基础词库及已背诵进度不受影响）')) {
      return
    }
    setClearing(true)
    setError('')
    try {
      await api.clearCustomVocab()
      setResult(null)
      onImportSuccess?.()
      window.alert('已清空自定义导入词库')
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : '清空失败')
    } finally {
      setClearing(false)
    }
  }

  const downloadTemplate = (type: Format) => {
    const content = type === 'csv' ? '\uFEFF' + CSV_TEMPLATE : JSON_TEMPLATE
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `考研新考纲词汇导入模板.${type}`
    a.click()
    URL.revokeObjectURL(url)
  }

  const clearData = () => {
    setRawData('')
    setFileName('')
    setResult(null)
    setError('')
    if (fileRef.current) fileRef.current.value = ''
  }

  return (
    <div className="space-y-5 font-sans">
      {/* 顶栏说明与模板下载 */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div>
          <h3 className="text-sm font-black text-slate-900 dark:text-slate-100 flex items-center gap-2">
            <Calendar className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>导入新考纲词汇与真题年份词表</span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            原生支持真题出现年份（如 2024, 2022）、真题考频次数、熟词僻义、词性与例句，导入后可直接在背词计划中按年份/词书筛选
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => downloadTemplate('json')}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>JSON 模板</span>
          </button>
          <button
            type="button"
            onClick={() => downloadTemplate('csv')}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-xs font-semibold text-slate-700 dark:text-slate-200 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>CSV 模板</span>
          </button>
          <button
            type="button"
            disabled={clearing}
            onClick={handleClearCustom}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 hover:bg-rose-100 border border-rose-200/70 dark:border-rose-800 text-xs font-semibold text-rose-600 dark:text-rose-300 cursor-pointer"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>{clearing ? '清空中...' : '清空已导入词库'}</span>
          </button>
        </div>
      </div>

      {/* 词书名称 + 重名合并策略 + 格式选择 */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
        <div className="space-y-1">
          <label className="font-bold text-slate-700 dark:text-slate-200">词书 / 考纲标签</label>
          <input
            type="text"
            value={sourceBook}
            onChange={(e) => setSourceBook(e.target.value)}
            placeholder="例如：2026新考纲核心词汇"
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 outline-none focus:border-indigo-500"
          />
        </div>

        <div className="space-y-1">
          <label className="font-bold text-slate-700 dark:text-slate-200">已有词汇处理方式</label>
          <select
            value={mergeMode}
            onChange={(e) => setMergeMode(e.target.value as 'overwrite' | 'skip')}
            className="w-full px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-100 outline-none cursor-pointer"
          >
            <option value="overwrite">更新并补充真题年份与考义（推荐）</option>
            <option value="skip">跳过词库已有单词</option>
          </select>
        </div>

        <div className="space-y-1">
          <label className="font-bold text-slate-700 dark:text-slate-200">数据格式</label>
          <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 rounded-xl p-1">
            {(['json', 'csv'] as const).map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => {
                  setFormat(f)
                  setResult(null)
                }}
                className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                  format === f
                    ? 'bg-white dark:bg-slate-700 text-slate-900 dark:text-white shadow-2xs'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              >
                {f.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 拖拽上传区 */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={handleDrop}
        onClick={() => fileRef.current?.click()}
        className="border-2 border-dashed border-slate-300 dark:border-slate-700 rounded-2xl p-6 flex flex-col items-center gap-2 cursor-pointer hover:border-indigo-500 transition-colors bg-slate-50/50 dark:bg-slate-800/30"
      >
        <Upload className="w-7 h-7 text-indigo-500" />
        <p className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">
          {fileName ? (
            <span className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-indigo-600" />
              {fileName}
              <X
                className="w-4 h-4 text-slate-400 hover:text-rose-600"
                onClick={(e) => {
                  e.stopPropagation()
                  clearData()
                }}
              />
            </span>
          ) : (
            '拖拽 .json / .csv 词表文件到此处，或点击选择文件'
          )}
        </p>
        <p className="text-[11px] text-slate-400">自动识别中文或英文表头（单词 / 真题年份 / 熟词僻义 / 音标 / 例句等）</p>
        <input
          ref={fileRef}
          type="file"
          accept=".csv,.json,.txt"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0]
            if (f) handleFile(f)
          }}
        />
      </div>

      {/* 粘贴框 */}
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <ClipboardPaste className="w-3.5 h-3.5 text-slate-400" />
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">或直接粘贴词表内容</span>
        </div>
        <textarea
          value={rawData}
          onChange={(e) => {
            setRawData(e.target.value)
            setFileName('')
            setResult(null)
          }}
          placeholder={format === 'csv' ? CSV_TEMPLATE : JSON_TEMPLATE}
          rows={5}
          className="w-full bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl p-3 text-xs font-mono text-slate-800 dark:text-slate-100 placeholder:text-slate-400 outline-none focus:border-indigo-500 resize-y"
        />
      </div>

      {/* 实时解析预览 */}
      {preview.length > 0 && (
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-4 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500 dark:text-slate-400">
              已识别 <b className="text-indigo-600 dark:text-indigo-400">{total}</b> 条词汇记录
            </span>
            {total > 10 && <span className="text-[11px] text-slate-400">仅预览前 10 条</span>}
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-400">
                  <th className="py-2 pr-3 text-left font-medium">单词</th>
                  <th className="py-2 pr-3 text-left font-medium">音标 / 词性</th>
                  <th className="py-2 pr-3 text-left font-medium">释义 / 熟词僻义</th>
                  <th className="py-2 text-left font-medium">真题出现年份</th>
                </tr>
              </thead>
              <tbody>
                {preview.map((row, i) => (
                  <tr key={i} className="border-b border-slate-100 dark:border-slate-800/70 last:border-0">
                    <td className="py-2 pr-3 font-bold text-slate-900 dark:text-slate-100 whitespace-nowrap">
                      {row.word}
                    </td>
                    <td className="py-2 pr-3 text-slate-500 dark:text-slate-400 whitespace-nowrap font-mono">
                      {[row.partOfSpeech, row.phonetic].filter(Boolean).join(' ') || '-'}
                    </td>
                    <td className="py-2 pr-3 text-slate-700 dark:text-slate-200">
                      <div>{row.definition}</div>
                      {row.examMeaning && (
                        <div className="text-[11px] text-rose-600 dark:text-rose-400">
                          考点义：{row.examMeaning}
                        </div>
                      )}
                    </td>
                    <td className="py-2 text-amber-700 dark:text-amber-300 font-mono whitespace-nowrap">
                      {row.examYears || (row.examCount ? `${row.examCount}次` : '-')}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* 导入按钮 */}
      <WarmButton
        onClick={handleImport}
        disabled={!rawData.trim() || loading}
        size="lg"
        className="w-full flex items-center justify-center gap-2"
      >
        {loading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>正在导入与合并词表...</span>
          </>
        ) : (
          <span>确认导入 {total > 0 ? `${total} 个词汇` : ''} 至个人词库</span>
        )}
      </WarmButton>

      {error && (
        <div className="flex items-center gap-2 text-xs text-rose-600 bg-rose-50 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800 rounded-xl p-3">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      {result && (
        <div className="bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-4 space-y-2.5 text-xs">
          <div className="flex items-center gap-2 font-bold text-emerald-800 dark:text-emerald-200">
            <Check className="w-4 h-4" />
            <span>考纲词表导入完成</span>
          </div>
          <div className="flex flex-wrap gap-5 text-slate-700 dark:text-slate-200">
            <span>新增入库：<b className="text-emerald-600">{result.imported}</b></span>
            {typeof result.updated === 'number' && (
              <span>更新补充：<b className="text-indigo-600">{result.updated}</b></span>
            )}
            <span>跳过重复：<b>{result.skipped}</b></span>
            <span>词库总池：<b>{result.total}</b> 词</span>
          </div>
          {result.errors.length > 0 && (
            <div className="space-y-1 pt-1 text-rose-600">
              <div className="font-semibold">解析异常 ({result.errors.length})：</div>
              {result.errors.slice(0, 8).map((e, idx) => (
                <div key={idx}>{e}</div>
              ))}
            </div>
          )}
          {(onGoToLibrary || onGoToStudy) && (
            <div className="flex flex-wrap gap-2 pt-2 border-t border-emerald-200/70 dark:border-emerald-800/60">
              {onGoToStudy && (
                <button
                  type="button"
                  onClick={onGoToStudy}
                  className="px-3.5 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold cursor-pointer"
                >
                  前往背诵新导入词汇 →
                </button>
              )}
              {onGoToLibrary && (
                <button
                  type="button"
                  onClick={onGoToLibrary}
                  className="px-3.5 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold cursor-pointer"
                >
                  浏览真题词库列表
                </button>
              )}
            </div>
          )}
        </div>
      )}

      {/* 字段规范说明 */}
      <div className="bg-slate-50 dark:bg-slate-800/40 border border-slate-200/80 dark:border-slate-800 rounded-2xl overflow-hidden">
        <button
          type="button"
          onClick={() => setGuideOpen(!guideOpen)}
          className="w-full flex items-center gap-2 p-3.5 text-xs font-bold text-slate-700 dark:text-slate-200 cursor-pointer"
        >
          {guideOpen ? <ChevronDown className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
          <span>新考纲词汇支持的字段与格式规范</span>
        </button>
        {guideOpen && (
          <div className="px-4 pb-4 space-y-2 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
            <p>支持自动识别英文或中文表头列名：</p>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 list-disc ml-4">
              <li><code>word</code> / <code>单词</code>（必填）</li>
              <li><code>definition</code> / <code>释义</code>（必填）</li>
              <li><code>examYears</code> / <code>真题年份</code>（如 <code>[2024,2021]</code> 或 <code>"2024,2021"</code>）</li>
              <li><code>examCount</code> / <code>真题次数</code>（如 <code>5</code>）</li>
              <li><code>examMeaning</code> / <code>熟词僻义</code>（真题高频考点义）</li>
              <li><code>partOfSpeech</code> / <code>词性</code>、<code>phonetic</code> / <code>音标</code></li>
              <li><code>example</code> / <code>例句</code>、<code>exampleCn</code> / <code>译文</code></li>
              <li><code>roots</code> / <code>词根</code>、<code>synonyms</code> / <code>同义词</code>、<code>sourceBook</code> / <code>词书</code></li>
            </ul>
          </div>
        )}
      </div>
    </div>
  )
}
