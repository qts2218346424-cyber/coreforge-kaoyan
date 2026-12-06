import { useState, useEffect, useCallback } from 'react'
import {
  api,
  checkApiHealth,
  type GraphData,
  type HealthReport,
  type VaultStats,
  type FileListItem,
  type TreeNode,
} from '../services/api'

// ── 模块级 SWR 内存快照 + 15 秒 TTL + 并发请求去重（跨路由切换零等待且免重复请求） ──
const STALE_MS = 15_000

let cachedStats: VaultStats | null = null
let cachedStatsAt = 0
let inFlightStats: Promise<VaultStats> | null = null

let cachedHealth: HealthReport | null = null
let cachedHealthAt = 0
let inFlightHealth: Promise<HealthReport> | null = null

let cachedGraph: GraphData | null = null
let cachedGraphAt = 0
let inFlightGraph: Promise<GraphData> | null = null

let cachedTree: TreeNode[] | null = null
let cachedTreeAt = 0
let inFlightTree: Promise<TreeNode[]> | null = null

let cachedHealthStatus: boolean | null = null
let cachedHealthStatusAt = 0
let inFlightHealthStatus: Promise<boolean> | null = null

export function clearVaultDataCache(): void {
  cachedStats = null
  cachedStatsAt = 0
  inFlightStats = null

  cachedHealth = null
  cachedHealthAt = 0
  inFlightHealth = null

  cachedGraph = null
  cachedGraphAt = 0
  inFlightGraph = null

  cachedTree = null
  cachedTreeAt = 0
  inFlightTree = null

  cachedHealthStatus = null
  cachedHealthStatusAt = 0
  inFlightHealthStatus = null
}

interface UseVaultGraphResult {
  data: GraphData | null
  loading: boolean
  error: string | null
  reload: () => void
}

export function useVaultGraph(): UseVaultGraphResult {
  const [data, setData] = useState<GraphData | null>(() => cachedGraph)
  const [loading, setLoading] = useState(() => !cachedGraph)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback((force = false) => {
    if (!force && cachedGraph && Date.now() - cachedGraphAt < STALE_MS) {
      setData(cachedGraph)
      setLoading(false)
      return
    }
    if (!cachedGraph) setLoading(true)
    setError(null)
    if (force || !inFlightGraph) {
      inFlightGraph = api.getGraph().then((res) => {
        cachedGraph = res
        cachedGraphAt = Date.now()
        return res
      }).finally(() => {
        inFlightGraph = null
      })
    }
    inFlightGraph
      .then((res) => {
        setData(res)
      })
      .catch((err) => {
        setError(err.message)
        if (!cachedGraph) setData(null)
      })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => { load(false) }, [load])

  const reload = useCallback(() => load(true), [load])
  return { data, loading, error, reload }
}

interface UseVaultHealthResult {
  report: HealthReport | null
  loading: boolean
  error: string | null
  reload: () => void
}

export function useVaultHealth(): UseVaultHealthResult {
  const [report, setReport] = useState<HealthReport | null>(() => cachedHealth)
  const [loading, setLoading] = useState(() => !cachedHealth)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback((force = false) => {
    if (!force && cachedHealth && Date.now() - cachedHealthAt < STALE_MS) {
      setReport(cachedHealth)
      setLoading(false)
      return
    }
    if (!cachedHealth) setLoading(true)
    setError(null)
    if (force || !inFlightHealth) {
      inFlightHealth = api.getHealth().then((res) => {
        cachedHealth = res
        cachedHealthAt = Date.now()
        return res
      }).finally(() => {
        inFlightHealth = null
      })
    }
    inFlightHealth
      .then((res) => {
        setReport(res)
      })
      .catch((err) => {
        setError(err.message)
        if (!cachedHealth) setReport(null)
      })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => { load(false) }, [load])

  const reload = useCallback(() => load(true), [load])
  return { report, loading, error, reload }
}

interface UseVaultStatsResult {
  stats: VaultStats | null
  loading: boolean
  error: string | null
  reload: () => void
}

export function useVaultStats(): UseVaultStatsResult {
  const [stats, setStats] = useState<VaultStats | null>(() => cachedStats)
  const [loading, setLoading] = useState(() => !cachedStats)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback((force = false) => {
    if (!force && cachedStats && Date.now() - cachedStatsAt < STALE_MS) {
      setStats(cachedStats)
      setLoading(false)
      return
    }
    if (!cachedStats) setLoading(true)
    setError(null)
    if (force || !inFlightStats) {
      inFlightStats = api.getStats().then((res) => {
        cachedStats = res
        cachedStatsAt = Date.now()
        return res
      }).finally(() => {
        inFlightStats = null
      })
    }
    inFlightStats
      .then((res) => {
        setStats(res)
      })
      .catch((err) => {
        setError(err.message)
        if (!cachedStats) setStats(null)
      })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => { load(false) }, [load])

  const reload = useCallback(() => load(true), [load])
  return { stats, loading, error, reload }
}

interface UseVaultFilesResult {
  files: FileListItem[]
  loading: boolean
  error: string | null
  search: (query: string) => void
}

export function useVaultFiles(): UseVaultFilesResult {
  const [files, setFiles] = useState<FileListItem[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [query, setQuery] = useState('')

  const load = useCallback((q: string) => {
    setLoading(true)
    setError(null)
    api.getFiles(q || undefined)
      .then(setFiles)
      .catch((err) => {
        setError(err.message)
        setFiles([])
      })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => { load(query) }, [query, load])

  const search = useCallback((q: string) => setQuery(q), [])

  return { files, loading, error, search }
}

interface UseVaultTreeResult {
  tree: TreeNode[]
  loading: boolean
  error: string | null
  reload: () => void
}

export function useVaultTree(): UseVaultTreeResult {
  const [tree, setTree] = useState<TreeNode[]>(() => cachedTree || [])
  const [loading, setLoading] = useState(() => !cachedTree)
  const [error, setError] = useState<string | null>(null)

  const load = useCallback((force = false) => {
    if (!force && cachedTree && Date.now() - cachedTreeAt < STALE_MS) {
      setTree(cachedTree)
      setLoading(false)
      return
    }
    if (!cachedTree) setLoading(true)
    setError(null)
    if (force || !inFlightTree) {
      inFlightTree = api.getTree().then((res) => {
        cachedTree = res
        cachedTreeAt = Date.now()
        return res
      }).finally(() => {
        inFlightTree = null
      })
    }
    inFlightTree
      .then((res) => {
        setTree(res)
      })
      .catch((err) => {
        setError(err.message)
        if (!cachedTree) setTree([])
      })
      .finally(() => setLoading(false))
  }, [])

  useEffect(() => { load(false) }, [load])

  useEffect(() => {
    const handleSync = () => { load(true) }
    const handleStorage = (e: StorageEvent) => {
      if (e.key === null || e.key === 'coreforge_vault_updated') {
        load(true)
      }
    }
    window.addEventListener('vault-updated', handleSync)
    window.addEventListener('storage', handleStorage)
    return () => {
      window.removeEventListener('vault-updated', handleSync)
      window.removeEventListener('storage', handleStorage)
    }
  }, [load])

  const reload = useCallback(() => load(true), [load])
  return { tree, loading, error, reload }
}

// 检查 API 后端服务连通性（带内存快照与 15s TTL 去重）
export function useApiHealth() {
  const [healthy, setHealthy] = useState<boolean | null>(() => cachedHealthStatus)

  useEffect(() => {
    if (cachedHealthStatus !== null && Date.now() - cachedHealthStatusAt < STALE_MS) {
      setHealthy(cachedHealthStatus)
      return
    }
    if (!inFlightHealthStatus) {
      inFlightHealthStatus = checkApiHealth().then((res) => {
        cachedHealthStatus = res
        cachedHealthStatusAt = Date.now()
        return res
      }).finally(() => {
        inFlightHealthStatus = null
      })
    }
    inFlightHealthStatus.then((res) => {
      setHealthy(res)
    })
  }, [])

  return healthy
}
