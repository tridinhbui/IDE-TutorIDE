import { useState, useEffect, useRef, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useUIStore } from '@/stores/uiStore'
import { useExtensionStore, type Command } from '@/stores/extensionStore'
import { useEditorStore } from '@/stores/editorStore'
import { useProjectStore } from '@/stores/projectStore'
import { CommandItem } from './CommandItem'

export function CommandBar() {
  const isOpen = useUIStore((s) => s.commandBarOpen)
  const toggleCommandBar = useUIStore((s) => s.toggleCommandBar)
  const extensionCommands = useExtensionStore((s) => s.commands)
  const [query, setQuery] = useState('')
  const [selectedIdx, setSelectedIdx] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const builtinCommands: Command[] = [
    { name: 'Toggle Terminal', callback: () => useUIStore.getState().toggleTerminal(), source: 'built-in' },
    { name: 'Toggle Sidebar', callback: () => useUIStore.getState().toggleSidebar(), source: 'built-in' },
    { name: 'Toggle Document Panel', callback: () => useUIStore.getState().toggleDocPanel(), source: 'built-in' },
    { name: 'Toggle Focus Mode', callback: () => useUIStore.getState().toggleFocusMode(), source: 'built-in' },
    {
      name: 'Open Folder',
      callback: async () => {
        const folder = await window.electronAPI.openFolder()
        if (folder) useProjectStore.getState().loadFolder(folder)
      },
      source: 'built-in',
    },
    {
      name: 'Save File',
      callback: () => {
        const tab = useEditorStore.getState().getActiveTab()
        const editor = useEditorStore.getState().editorInstance
        if (tab?.path && editor) {
          const content = editor.getValue()
          window.electronAPI.writeFile(tab.path, content).then(() => {
            useEditorStore.getState().markSaved(tab.id, content)
          })
        }
      },
      source: 'built-in',
    },
  ]

  const allCommands = [...builtinCommands, ...extensionCommands]
  const filtered = query
    ? allCommands.filter((c) => c.name.toLowerCase().includes(query.toLowerCase()))
    : allCommands

  useEffect(() => {
    if (isOpen) {
      setQuery('')
      setSelectedIdx(0)
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  useEffect(() => {
    setSelectedIdx(0)
  }, [query])

  // Keyboard shortcut
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault()
        toggleCommandBar()
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  const executeCommand = useCallback(
    (cmd: Command) => {
      toggleCommandBar()
      cmd.callback()
    },
    [toggleCommandBar],
  )

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      toggleCommandBar()
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIdx((i) => Math.min(i + 1, filtered.length - 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIdx((i) => Math.max(i - 1, 0))
    } else if (e.key === 'Enter' && filtered[selectedIdx]) {
      executeCommand(filtered[selectedIdx])
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.1 }}
            className="fixed inset-0 bg-black/40 z-[8000]"
            onClick={toggleCommandBar}
          />
          {/* Command bar */}
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.15, ease: 'easeOut' }}
            className="fixed top-[18vh] left-1/2 -translate-x-1/2 w-[520px] max-w-[90vw] z-[8001] bg-cockpit-surface border border-cockpit-border rounded-xl shadow-2xl shadow-black/50 overflow-hidden"
          >
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Type a command... (e.g. next, check)"
              className="w-full px-4 py-3 bg-cockpit-panel border-b border-cockpit-border text-cockpit-text text-sm focus:outline-none placeholder:text-cockpit-text-dim/50"
            />
            <div className="max-h-[320px] overflow-y-auto py-1">
              {filtered.length === 0 && (
                <div className="px-4 py-3 text-cockpit-text-dim text-sm">No commands found</div>
              )}
              {filtered.map((cmd, i) => (
                <CommandItem
                  key={cmd.name + cmd.source}
                  command={cmd}
                  active={i === selectedIdx}
                  onRun={executeCommand}
                />
              ))}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
