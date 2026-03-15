import { useSettingsStore, LANGUAGE_LABELS, type Language } from '@/stores/settingsStore'

export function SettingsModal() {
  const open = useSettingsStore(s => s.settingsOpen)
  const close = useSettingsStore(s => s.closeSettings)
  const editorFontSize = useSettingsStore(s => s.editorFontSize)
  const consoleFontSize = useSettingsStore(s => s.consoleFontSize)
  const sidebarFontSize = useSettingsStore(s => s.sidebarFontSize)
  const language = useSettingsStore(s => s.language)
  const setEditorFontSize = useSettingsStore(s => s.setEditorFontSize)
  const setConsoleFontSize = useSettingsStore(s => s.setConsoleFontSize)
  const setSidebarFontSize = useSettingsStore(s => s.setSidebarFontSize)
  const setLanguage = useSettingsStore(s => s.setLanguage)

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/50"
      onClick={(e) => e.target === e.currentTarget && close()}
    >
      <div className="bg-white border border-cockpit-border rounded-lg shadow-2xl w-full max-w-lg mx-4 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3 border-b border-cockpit-border">
          <span className="text-base font-semibold text-cockpit-text">Settings</span>
          <button onClick={close} className="text-cockpit-text-dim hover:text-cockpit-text text-xl leading-none px-1">
            ×
          </button>
        </div>

        <div className="p-5 space-y-5 max-h-[70vh] overflow-y-auto">
          {/* Language */}
          <div>
            <label className="block text-sm font-medium text-cockpit-text mb-2">Default Language</label>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className="w-full bg-cockpit-surface border border-cockpit-border rounded px-3 py-2 text-sm text-cockpit-text"
            >
              {(Object.keys(LANGUAGE_LABELS) as Language[]).map(l => (
                <option key={l} value={l}>{LANGUAGE_LABELS[l]}</option>
              ))}
            </select>
          </div>

          {/* Editor Font Size */}
          <div>
            <label className="block text-sm font-medium text-cockpit-text mb-2">
              Editor Font Size: {editorFontSize}px
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={10}
                max={24}
                value={editorFontSize}
                onChange={e => setEditorFontSize(Number(e.target.value))}
                className="flex-1 accent-cockpit-accent"
              />
              <input
                type="number"
                min={10}
                max={24}
                value={editorFontSize}
                onChange={e => setEditorFontSize(Number(e.target.value))}
                className="w-16 bg-cockpit-surface border border-cockpit-border rounded px-2 py-1 text-sm text-center text-cockpit-text"
              />
            </div>
          </div>

          {/* Console Font Size */}
          <div>
            <label className="block text-sm font-medium text-cockpit-text mb-2">
              Console Font Size: {consoleFontSize}px
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={10}
                max={24}
                value={consoleFontSize}
                onChange={e => setConsoleFontSize(Number(e.target.value))}
                className="flex-1 accent-cockpit-accent"
              />
              <input
                type="number"
                min={10}
                max={24}
                value={consoleFontSize}
                onChange={e => setConsoleFontSize(Number(e.target.value))}
                className="w-16 bg-cockpit-surface border border-cockpit-border rounded px-2 py-1 text-sm text-center text-cockpit-text"
              />
            </div>
          </div>

          {/* Sidebar Font Size */}
          <div>
            <label className="block text-sm font-medium text-cockpit-text mb-2">
              Panel Font Size: {sidebarFontSize}px
            </label>
            <div className="flex items-center gap-3">
              <input
                type="range"
                min={10}
                max={24}
                value={sidebarFontSize}
                onChange={e => setSidebarFontSize(Number(e.target.value))}
                className="flex-1 accent-cockpit-accent"
              />
              <input
                type="number"
                min={10}
                max={24}
                value={sidebarFontSize}
                onChange={e => setSidebarFontSize(Number(e.target.value))}
                className="w-16 bg-cockpit-surface border border-cockpit-border rounded px-2 py-1 text-sm text-center text-cockpit-text"
              />
            </div>
          </div>
        </div>

        <div className="px-5 py-3 border-t border-cockpit-border flex justify-end">
          <button
            onClick={close}
            className="px-4 py-2 text-sm font-medium rounded bg-cockpit-accent text-white hover:bg-cockpit-accent-hover transition-colors"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  )
}
