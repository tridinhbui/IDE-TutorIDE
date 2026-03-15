import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type Language = 'python' | 'javascript' | 'c' | 'cpp'

export const LANGUAGE_LABELS: Record<Language, string> = {
  python: 'Python',
  javascript: 'JavaScript',
  c: 'C',
  cpp: 'C++',
}

export const LANGUAGE_EXTENSIONS: Record<Language, string> = {
  python: '.py',
  javascript: '.js',
  c: '.c',
  cpp: '.cpp',
}

export const LANGUAGE_MONACO: Record<Language, string> = {
  python: 'python',
  javascript: 'javascript',
  c: 'c',
  cpp: 'cpp',
}

interface SettingsState {
  editorFontSize: number
  consoleFontSize: number
  sidebarFontSize: number
  language: Language
  settingsOpen: boolean

  setEditorFontSize: (s: number) => void
  setConsoleFontSize: (s: number) => void
  setSidebarFontSize: (s: number) => void
  setLanguage: (l: Language) => void
  openSettings: () => void
  closeSettings: () => void
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      editorFontSize: 14,
      consoleFontSize: 14,
      sidebarFontSize: 14,
      language: 'python',
      settingsOpen: false,

      setEditorFontSize: (s) => set({ editorFontSize: Math.max(10, Math.min(24, s)) }),
      setConsoleFontSize: (s) => set({ consoleFontSize: Math.max(10, Math.min(24, s)) }),
      setSidebarFontSize: (s) => set({ sidebarFontSize: Math.max(10, Math.min(24, s)) }),
      setLanguage: (l) => set({ language: l }),
      openSettings: () => set({ settingsOpen: true }),
      closeSettings: () => set({ settingsOpen: false }),
    }),
    {
      name: 'app-settings',
      partialize: (s) => ({
        editorFontSize: s.editorFontSize,
        consoleFontSize: s.consoleFontSize,
        sidebarFontSize: s.sidebarFontSize,
        language: s.language,
      }),
    }
  )
)
