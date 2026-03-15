import { useRef, useEffect } from 'react'
import { Terminal } from '@xterm/xterm'
import { FitAddon } from '@xterm/addon-fit'
import '@xterm/xterm/css/xterm.css'

export function useTerminal(containerRef: React.RefObject<HTMLDivElement | null>) {
  const termRef = useRef<Terminal | null>(null)
  const fitRef = useRef<FitAddon | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const term = new Terminal({
      theme: {
        background: '#ffffff',
        foreground: '#0f172a',
        cursor: '#2563eb',
        selectionBackground: '#bfdbfe',
        black: '#334155',
        red: '#dc2626',
        green: '#16a34a',
        yellow: '#d97706',
        blue: '#2563eb',
        magenta: '#9333ea',
        cyan: '#0284c7',
        white: '#f8fafc',
        brightBlack: '#64748b',
        brightRed: '#ef4444',
        brightGreen: '#22c55e',
        brightYellow: '#f59e0b',
        brightBlue: '#3b82f6',
        brightMagenta: '#a855f7',
        brightCyan: '#06b6d4',
        brightWhite: '#ffffff',
      },
      fontFamily: '"JetBrains Mono", "Fira Code", Consolas, monospace',
      fontSize: 13,
      cursorBlink: true,
      scrollback: 2000,
      convertEol: true,
    })

    const fitAddon = new FitAddon()
    term.loadAddon(fitAddon)
    term.open(containerRef.current)

    termRef.current = term
    fitRef.current = fitAddon

    setTimeout(() => fitAddon.fit(), 100)

    const cleanupData = window.electronAPI.onTerminalData((data) => term.write(data))
    const cleanupExit = window.electronAPI.onTerminalExit(() => {
      term.write('\r\n\x1b[33m[Process exited]\x1b[0m\r\n')
    })

    term.onData((data) => window.electronAPI.writeTerminal(data))
    window.electronAPI.createTerminal(null)

    const ro = new ResizeObserver(() => {
      try {
        fitAddon.fit()
        window.electronAPI.resizeTerminal(term.cols, term.rows)
      } catch {}
    })
    ro.observe(containerRef.current)

    return () => {
      cleanupData()
      cleanupExit()
      ro.disconnect()
      term.dispose()
    }
  }, [])

  return { termRef, fitRef }
}
