import { useCallback, useRef, useEffect } from 'react'
import Editor, { type OnMount, loader } from '@monaco-editor/react'
import { useEditorStore } from '@/stores/editorStore'
import { useSettingsStore } from '@/stores/settingsStore'

let themeRegistered = false

export function MonacoWrapper() {
  const tabs = useEditorStore((s) => s.tabs)
  const activeTabId = useEditorStore((s) => s.activeTabId)
  const setEditorInstance = useEditorStore((s) => s.setEditorInstance)
  const markModified = useEditorStore((s) => s.markModified)
  const updateContent = useEditorStore((s) => s.updateContent)
  const setSelectedText = useEditorStore((s) => s.setSelectedText)
  const monacoRef = useRef<any>(null)
  const editorRef = useRef<any>(null)
  const decorationsRef = useRef<any>([])

  const editorFontSize = useSettingsStore((s) => s.editorFontSize)
  const activeTab = tabs.find((t) => t.id === activeTabId)

  const highlightBlanks = useCallback(() => {
    const editor = editorRef.current
    const monaco = monacoRef.current
    if (!editor || !monaco) return

    const model = editor.getModel()
    if (!model) return

    const text = model.getValue()
    const newDecorations: any[] = []
    const regex = /___/g
    let match

    while ((match = regex.exec(text)) !== null) {
      const startPos = model.getPositionAt(match.index)
      const endPos = model.getPositionAt(match.index + 3)
      newDecorations.push({
        range: new monaco.Range(startPos.lineNumber, startPos.column, endPos.lineNumber, endPos.column),
        options: {
          inlineClassName: 'blank-highlight',
          hoverMessage: { value: 'Fill in this blank' },
        },
      })
    }

    decorationsRef.current = editor.deltaDecorations(decorationsRef.current, newDecorations)
  }, [])

  const handleMount: OnMount = useCallback((editor, monaco) => {
    monacoRef.current = monaco
    editorRef.current = editor
    setEditorInstance(editor)

    if (!themeRegistered) {
      monaco.editor.defineTheme('cockpit-light', {
        base: 'vs',
        inherit: true,
        rules: [
          { token: 'keyword', foreground: '0a0a0a', fontStyle: 'bold' },
          { token: 'string', foreground: '404040' },
          { token: 'comment', foreground: '737373', fontStyle: 'italic' },
          { token: 'number', foreground: '525252' },
          { token: 'type', foreground: '404040' },
          { token: 'function', foreground: '0a0a0a' },
          { token: 'variable', foreground: '0a0a0a' },
          { token: 'constant', foreground: '525252' },
          { token: 'operator', foreground: '404040' },
          { token: 'regexp', foreground: '525252' },
        ],
        colors: {
          'editor.background': '#ffffff',
          'editor.foreground': '#0a0a0a',
          'editor.lineHighlightBackground': '#fafafa',
          'editorCursor.foreground': '#0a0a0a',
          'editor.selectionBackground': '#e5e5e5',
          'editorLineNumber.foreground': '#a3a3a3',
          'editorLineNumber.activeForeground': '#525252',
          'editor.inactiveSelectionBackground': '#f5f5f5',
          'editorIndentGuide.background': '#e5e5e5',
          'editorIndentGuide.activeBackground': '#d4d4d4',
          'editorWidget.background': '#ffffff',
          'editorWidget.border': '#e5e5e5',
          'editorSuggestWidget.background': '#ffffff',
          'editorSuggestWidget.border': '#e5e5e5',
          'editorSuggestWidget.selectedBackground': '#f5f5f5',
          'minimap.background': '#ffffff',
        },
      })
      themeRegistered = true
    }
    monaco.editor.setTheme('cockpit-light')

    editor.addCommand(monaco.KeyMod.CtrlCmd | monaco.KeyCode.KeyS, () => {
      const tab = useEditorStore.getState().getActiveTab()
      if (tab?.path) {
        const content = editor.getValue()
        window.electronAPI.writeFile(tab.path, content).then(() => {
          useEditorStore.getState().markSaved(tab.id, content)
        })
      }
    })

    // Shift+Alt+F to format
    editor.addCommand(monaco.KeyMod.Shift | monaco.KeyMod.Alt | monaco.KeyCode.KeyF, () => {
      editor.getAction('editor.action.formatDocument')?.run()
    })

    editor.onDidChangeCursorSelection(() => {
      const sel = editor.getModel()?.getValueInRange(editor.getSelection()!) || ''
      setSelectedText(sel)
    })

    editor.onDidChangeModelContent(() => {
      highlightBlanks()
    })

    setTimeout(highlightBlanks, 100)
  }, [highlightBlanks])

  const handleChange = useCallback(
    (value: string | undefined) => {
      if (activeTabId && value !== undefined) {
        updateContent(activeTabId, value)
        const tab = tabs.find((t) => t.id === activeTabId)
        if (tab && !tab.modified) {
          markModified(activeTabId)
        }
      }
    },
    [activeTabId, tabs],
  )

  if (!activeTab) return null

  return (
    <Editor
      key={activeTab.id}
      path={activeTab.path || `inmemory://${activeTab.id}`}
      defaultLanguage={activeTab.language}
      defaultValue={activeTab.content}
      theme="cockpit-light"
      onChange={handleChange}
      onMount={handleMount}
      options={{
        fontSize: editorFontSize,
        fontFamily: "'JetBrains Mono', 'Fira Code', Consolas, monospace",
        fontLigatures: true,
        lineNumbers: 'on',
        minimap: { enabled: false },
        scrollBeyondLastLine: false,
        automaticLayout: true,
        wordWrap: 'off',
        renderWhitespace: 'selection',
        tabSize: 2,
        insertSpaces: true,
        bracketPairColorization: { enabled: true },
        suggestOnTriggerCharacters: true,
        quickSuggestions: { other: true, comments: false, strings: false },
        parameterHints: { enabled: true },
        padding: { top: 8, bottom: 8 },
        formatOnPaste: true,
        formatOnType: true,
        smoothScrolling: true,
        cursorBlinking: 'smooth',
        cursorSmoothCaretAnimation: 'on',
      }}
      loading={
        <div className="flex items-center justify-center h-full text-cockpit-text-dim">
          Loading editor...
        </div>
      }
    />
  )
}
