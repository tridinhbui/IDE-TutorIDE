import { create } from 'zustand'

const LANG_MAP: Record<string, string> = {
  js: 'javascript', jsx: 'javascript', ts: 'typescript', tsx: 'typescript',
  py: 'python', html: 'html', htm: 'html', css: 'css', scss: 'scss', less: 'less',
  json: 'json', md: 'markdown', sh: 'shell', bash: 'shell',
  yaml: 'yaml', yml: 'yaml', xml: 'xml', sql: 'sql', rs: 'rust', go: 'go',
  java: 'java', c: 'c', cpp: 'cpp', h: 'cpp', cs: 'csharp', php: 'php',
  rb: 'ruby', swift: 'swift', kt: 'kotlin', toml: 'ini', dockerfile: 'dockerfile',
}

function detectLanguage(fileName: string): string {
  const name = fileName.toLowerCase()
  if (name === 'dockerfile') return 'dockerfile'
  const ext = name.split('.').pop() || ''
  return LANG_MAP[ext] || 'plaintext'
}

export interface TabInfo {
  id: string
  path: string | null
  name: string
  content: string
  language: string
  modified: boolean
}

interface EditorState {
  tabs: TabInfo[]
  activeTabId: string | null
  editorInstance: any | null
  selectedText: string
  contentVersion: number

  openTab: (path: string | null, name: string, content: string, options?: { updateIfExists?: boolean }) => void
  closeTab: (id: string) => void
  activateTab: (id: string) => void
  markModified: (id: string) => void
  markSaved: (id: string, content: string) => void
  setEditorInstance: (editor: any) => void
  updateContent: (id: string, content: string) => void
  setSelectedText: (text: string) => void
  getActiveTab: () => TabInfo | null
}

let tabCounter = 0

export const useEditorStore = create<EditorState>((set, get) => ({
  tabs: [],
  activeTabId: null,
  editorInstance: null,
  selectedText: '',
  contentVersion: 0,

  openTab: (path, name, content, options) => {
    const { tabs } = get()
    const existingByPath = path ? tabs.find((t) => t.path === path) : null
    if (existingByPath) {
      set({ activeTabId: existingByPath.id })
      return
    }
    // For virtual files (path=null): reuse tab with same name if updateIfExists
    if (path === null && options?.updateIfExists) {
      const existingByName = tabs.find((t) => t.path === null && t.name === name)
      if (existingByName) {
        set((s) => ({
          tabs: s.tabs.map((t) =>
            t.id === existingByName.id ? { ...t, content, modified: false } : t
          ),
          activeTabId: existingByName.id,
        }))
        return
      }
    }
    const id = `tab-${++tabCounter}`
    const language = detectLanguage(name)
    const newTab: TabInfo = { id, path, name, content, language, modified: false }
    set((s) => ({
      tabs: [...s.tabs, newTab],
      activeTabId: id,
    }))
  },

  closeTab: (id) => {
    set((s) => {
      const idx = s.tabs.findIndex((t) => t.id === id)
      const newTabs = s.tabs.filter((t) => t.id !== id)
      let newActive = s.activeTabId
      if (s.activeTabId === id) {
        newActive = newTabs[Math.min(idx, newTabs.length - 1)]?.id || null
      }
      return { tabs: newTabs, activeTabId: newActive }
    })
  },

  activateTab: (id) => set({ activeTabId: id }),

  markModified: (id) =>
    set((s) => ({
      tabs: s.tabs.map((t) => (t.id === id ? { ...t, modified: true } : t)),
    })),

  markSaved: (id, content) =>
    set((s) => ({
      tabs: s.tabs.map((t) =>
        t.id === id ? { ...t, modified: false, content } : t
      ),
    })),

  setEditorInstance: (editor) => set({ editorInstance: editor }),

  updateContent: (id, content) =>
    set((s) => ({
      tabs: s.tabs.map((t) => (t.id === id ? { ...t, content } : t)),
      contentVersion: s.contentVersion + 1,
    })),

  setSelectedText: (text) => set({ selectedText: text }),

  getActiveTab: () => {
    const { tabs, activeTabId } = get()
    return tabs.find((t) => t.id === activeTabId) || null
  },
}))
