import { useEffect, useRef, useCallback, useState } from 'react'
import type { VaultEvent } from '../services/api'

type EventHandler = (event: VaultEvent) => void

export function useVaultEvents(onEvent?: EventHandler, enabled = true) {
  const [connected, setConnected] = useState(false)
  const [lastEvent, setLastEvent] = useState<VaultEvent | null>(null)
  const eventSourceRef = useRef<EventSource | null>(null)
  const reconnectTimeoutRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)
  const reconnectDelayRef = useRef(1000)
  const onEventRef = useRef(onEvent)
  onEventRef.current = onEvent

  const disconnect = useCallback(() => {
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current)
      reconnectTimeoutRef.current = undefined
    }
    if (eventSourceRef.current) {
      eventSourceRef.current.close()
      eventSourceRef.current = null
    }
    setConnected(false)
  }, [])

  const connect = useCallback(() => {
    if (!enabled) return
    if (typeof navigator !== 'undefined' && navigator.onLine === false) return
    if (typeof document !== 'undefined' && document.hidden) return

    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current)
      reconnectTimeoutRef.current = undefined
    }
    if (eventSourceRef.current) {
      eventSourceRef.current.close()
    }

    const es = new EventSource('/api/vault/events')
    eventSourceRef.current = es

    es.onopen = () => {
      setConnected(true)
      reconnectDelayRef.current = 1000 // Reset delay
    }

    es.onmessage = (event) => {
      try {
        const data: VaultEvent = JSON.parse(event.data)
        setLastEvent(data)
        onEventRef.current?.(data)
      } catch {
        // ignore parse errors (keepalive messages)
      }
    }

    es.onerror = () => {
      setConnected(false)
      es.close()
      eventSourceRef.current = null

      // 页面切后台或浏览器离线时暂停重连，待恢复可见/在线时再由监听触发立即重连
      if (typeof navigator !== 'undefined' && navigator.onLine === false) return
      if (typeof document !== 'undefined' && document.hidden) return

      // Exponential backoff reconnect with ±20% jitter
      const baseDelay = reconnectDelayRef.current
      const jitter = 0.8 + Math.random() * 0.4
      const delay = Math.round(baseDelay * jitter)
      reconnectTimeoutRef.current = setTimeout(() => {
        reconnectDelayRef.current = Math.min(baseDelay * 2, 30000)
        connect()
      }, delay)
    }
  }, [enabled])

  useEffect(() => {
    if (!enabled) {
      disconnect()
      return
    }
    connect()

    const handleVisibilityChange = () => {
      if (document.hidden) return
      if (!eventSourceRef.current && (typeof navigator === 'undefined' || navigator.onLine !== false)) {
        reconnectDelayRef.current = 1000
        connect()
      }
    }

    const handleOnline = () => {
      reconnectDelayRef.current = 1000
      if (!document.hidden && !eventSourceRef.current) {
        connect()
      }
    }

    const handleOffline = () => {
      disconnect()
    }

    document.addEventListener('visibilitychange', handleVisibilityChange)
    window.addEventListener('online', handleOnline)
    window.addEventListener('offline', handleOffline)

    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange)
      window.removeEventListener('online', handleOnline)
      window.removeEventListener('offline', handleOffline)
      disconnect()
    }
  }, [enabled, connect, disconnect])

  return { connected, lastEvent }
}
