import { useCallback, useRef, useState } from 'react'
import { useUIStore } from '@/stores/uiStore'
import { AnimatePresence, motion } from 'framer-motion'
import { RoadmapSidebar } from '../sidebar/RoadmapSidebar'
import { EditorArea } from '../editor/EditorArea'
import { LessonDetail } from '../lesson/LessonDetail'
import { DocumentPanel } from '../document/DocumentPanel'
import { ConsolePanel } from '../console/ConsolePanel'
import { StatusBar } from '../status-bar/StatusBar'

export function AppShell() {
  const sidebar = useUIStore((s) => s.sidebarVisible)
  const docPanel = useUIStore((s) => s.docPanelVisible)
  const terminal = useUIStore((s) => s.terminalVisible)
  const sidebarWidth = useUIStore((s) => s.sidebarWidth)
  const docPanelWidth = useUIStore((s) => s.docPanelWidth)
  const terminalHeight = useUIStore((s) => s.terminalHeight)
  const setSidebarWidth = useUIStore((s) => s.setSidebarWidth)
  const setDocPanelWidth = useUIStore((s) => s.setDocPanelWidth)
  const setTerminalHeight = useUIStore((s) => s.setTerminalHeight)

  return (
    <div className="flex flex-col h-screen bg-cockpit-bg overflow-hidden">
      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <AnimatePresence initial={false}>
          {sidebar && (
            <motion.aside
              key="sidebar"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: sidebarWidth, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.15, ease: 'easeInOut' }}
              className="flex-shrink-0 overflow-hidden border-r border-cockpit-border bg-cockpit-panel"
            >
              <RoadmapSidebar />
            </motion.aside>
          )}
        </AnimatePresence>

        {sidebar && (
          <DragHandle
            direction="horizontal"
            getValue={() => useUIStore.getState().sidebarWidth}
            onDrag={(startVal, delta) => setSidebarWidth(startVal + delta)}
          />
        )}

        {/* Editor */}
        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          <EditorArea />
        </div>

        {docPanel && (
          <DragHandle
            direction="horizontal"
            getValue={() => useUIStore.getState().docPanelWidth}
            onDrag={(startVal, delta) => setDocPanelWidth(startVal - delta)}
          />
        )}

        {/* Right panel */}
        <AnimatePresence initial={false}>
          {docPanel && (
            <motion.aside
              key="right-panel"
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: docPanelWidth, opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.15, ease: 'easeInOut' }}
              className="flex-shrink-0 overflow-hidden border-l border-cockpit-border bg-cockpit-panel flex flex-col"
            >
              <RightPanel />
            </motion.aside>
          )}
        </AnimatePresence>
      </div>

      {terminal && (
        <DragHandle
          direction="vertical"
          getValue={() => useUIStore.getState().terminalHeight}
          onDrag={(startVal, delta) => setTerminalHeight(startVal - delta)}
        />
      )}

      <AnimatePresence initial={false}>
        {terminal && (
          <motion.div
            key="terminal"
            initial={{ height: 0 }}
            animate={{ height: terminalHeight }}
            exit={{ height: 0 }}
            transition={{ duration: 0.15 }}
            className="flex-shrink-0 overflow-hidden border-t border-cockpit-border"
          >
            <ConsolePanel />
          </motion.div>
        )}
      </AnimatePresence>

      <StatusBar />
    </div>
  )
}

function DragHandle({
  direction,
  getValue,
  onDrag,
}: {
  direction: 'horizontal' | 'vertical'
  getValue: () => number
  onDrag: (startValue: number, delta: number) => void
}) {
  const [dragging, setDragging] = useState(false)
  const isH = direction === 'horizontal'

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    setDragging(true)
    const startPos = isH ? e.clientX : e.clientY
    const startVal = getValue()

    const onMove = (ev: MouseEvent) => {
      const current = isH ? ev.clientX : ev.clientY
      onDrag(startVal, current - startPos)
    }
    const onUp = () => {
      setDragging(false)
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup', onUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }

    document.body.style.cursor = isH ? 'col-resize' : 'row-resize'
    document.body.style.userSelect = 'none'
    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup', onUp)
  }, [direction, getValue, onDrag])

  return (
    <div
      onMouseDown={onMouseDown}
      className={`flex-shrink-0 relative transition-colors ${
        isH ? 'w-[3px] cursor-col-resize' : 'h-[3px] cursor-ns-resize'
      } ${dragging ? 'bg-cockpit-accent' : 'hover:bg-cockpit-accent/40'}`}
    >
      <div className={`absolute ${
        isH ? 'inset-y-0 -left-2 -right-2' : 'inset-x-0 -top-2 -bottom-2'
      }`} />
    </div>
  )
}

function RightPanel() {
  const [tab, setTab] = useState<'lesson' | 'doc'>('lesson')

  return (
    <div className="flex flex-col h-full">
      <div className="flex border-b border-cockpit-border flex-shrink-0">
        <button
          onClick={() => setTab('lesson')}
          className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
            tab === 'lesson'
              ? 'text-cockpit-accent border-b-2 border-cockpit-accent bg-cockpit-accent/5'
              : 'text-cockpit-text-dim hover:text-cockpit-text'
          }`}
        >
          Lesson
        </button>
        <button
          onClick={() => setTab('doc')}
          className={`flex-1 py-2.5 text-sm font-medium transition-colors ${
            tab === 'doc'
              ? 'text-cockpit-accent border-b-2 border-cockpit-accent bg-cockpit-accent/5'
              : 'text-cockpit-text-dim hover:text-cockpit-text'
          }`}
        >
          Document
        </button>
      </div>
      <div className="flex-1 overflow-hidden">
        {tab === 'lesson' ? <LessonDetail /> : <DocumentPanel />}
      </div>
    </div>
  )
}
