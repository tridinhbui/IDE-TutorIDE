import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UIState {
  sidebarVisible: boolean
  terminalVisible: boolean
  docPanelVisible: boolean
  commandBarOpen: boolean
  focusMode: boolean

  sidebarWidth: number
  docPanelWidth: number
  terminalHeight: number

  toggleSidebar: () => void
  toggleTerminal: () => void
  toggleDocPanel: () => void
  toggleCommandBar: () => void
  toggleFocusMode: () => void
  setSidebarWidth: (w: number) => void
  setDocPanelWidth: (w: number) => void
  setTerminalHeight: (h: number) => void
}

export const useUIStore = create<UIState>()(
  persist(
    (set, get) => ({
      sidebarVisible: true,
      terminalVisible: true,
      docPanelVisible: true,
      commandBarOpen: false,
      focusMode: false,

      sidebarWidth: 280,
      docPanelWidth: 320,
      terminalHeight: 220,

      toggleSidebar: () => set((s) => ({ sidebarVisible: !s.sidebarVisible })),
      toggleTerminal: () => set((s) => ({ terminalVisible: !s.terminalVisible })),
      toggleDocPanel: () => set((s) => ({ docPanelVisible: !s.docPanelVisible })),
      toggleCommandBar: () => set((s) => ({ commandBarOpen: !s.commandBarOpen })),
      toggleFocusMode: () => {
        const { focusMode } = get()
        if (focusMode) {
          set({ focusMode: false, sidebarVisible: true, docPanelVisible: true, terminalVisible: true })
        } else {
          set({ focusMode: true, sidebarVisible: false, docPanelVisible: false, terminalVisible: false })
        }
      },

      setSidebarWidth: (w) => set({ sidebarWidth: Math.max(200, Math.min(500, w)) }),
      setDocPanelWidth: (w) => set({ docPanelWidth: Math.max(240, Math.min(500, w)) }),
      setTerminalHeight: (h) => set({ terminalHeight: Math.max(80, Math.min(600, h)) }),
    }),
    {
      name: 'ui-layout',
      partialize: (s) => ({
        sidebarWidth: s.sidebarWidth,
        docPanelWidth: s.docPanelWidth,
        terminalHeight: s.terminalHeight,
      }),
    }
  )
)
