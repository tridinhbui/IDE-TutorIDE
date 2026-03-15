import { useState, useCallback } from 'react'
import { useUIStore } from '@/stores/uiStore'

export function ResizeHandle() {
  const [dragging, setDragging] = useState(false)
  const setTerminalHeight = useUIStore((s) => s.setTerminalHeight)

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    setDragging(true)
    const startY = e.clientY
    const startH = useUIStore.getState().terminalHeight

    const onMove = (ev: MouseEvent) => {
      const delta = startY - ev.clientY
      const newH = Math.max(80, Math.min(600, startH + delta))
      setTerminalHeight(newH)
    }
    const onUp = () => {
      setDragging(false)
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup', onUp)
    }
    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup', onUp)
  }, [])

  return (
    <div
      onMouseDown={onMouseDown}
      className={`h-1 cursor-ns-resize flex-shrink-0 transition-colors ${
        dragging ? 'bg-cockpit-accent' : 'hover:bg-cockpit-accent/50'
      }`}
    />
  )
}
