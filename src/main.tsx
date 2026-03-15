import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import './global.css'
import { useEditorStore } from '@/stores/editorStore'
import { useExtensionStore } from '@/stores/extensionStore'
import { useNotifStore } from '@/components/common/NotificationContainer'

// Set up global IDE extension API (backward-compatible with existing extensions)
window.IDE = {
  extensions: [],
  registerExtension(name: string, registerFn: (api: any) => void) {
    const api = {
      commands: {
        register(cmdName: string, callback: () => void) {
          useExtensionStore.getState().registerCommand(cmdName, callback, name)
        },
      },
      panels: {
        add(_opts: any) {
          // Future: custom extension panels
        },
      },
      editor: {
        insertText(text: string) {
          const editor = useEditorStore.getState().editorInstance
          if (!editor) return
          const pos = editor.getPosition()
          if (pos) {
            editor.executeEdits('extension', [
              {
                range: {
                  startLineNumber: pos.lineNumber,
                  startColumn: pos.column,
                  endLineNumber: pos.lineNumber,
                  endColumn: pos.column,
                },
                text,
              },
            ])
            editor.focus()
          }
        },
        getSelectedText() {
          const editor = useEditorStore.getState().editorInstance
          if (!editor) return ''
          const sel = editor.getSelection()
          return sel ? editor.getModel()?.getValueInRange(sel) || '' : ''
        },
        getValue() {
          const editor = useEditorStore.getState().editorInstance
          return editor ? editor.getValue() : ''
        },
        getLanguage() {
          const tab = useEditorStore.getState().getActiveTab()
          return tab?.language || 'plaintext'
        },
        getFileName() {
          const tab = useEditorStore.getState().getActiveTab()
          return tab?.name || ''
        },
      },
      notifications: {
        show(message: string, type: 'info' | 'warning' | 'error' = 'info') {
          useNotifStore.getState().show(message, type)
        },
      },
    }
    registerFn(api)
    this.extensions.push({ name })
  },
}

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
