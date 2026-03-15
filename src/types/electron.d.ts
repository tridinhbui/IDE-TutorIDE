interface FileEntry {
  name: string
  path: string
  isDirectory: boolean
}

interface OpenedFile {
  path: string
  name: string
  content: string
}

interface TerminalResult {
  pid: number
  mode: string
}

interface ElectronAPI {
  appUrl: string
  readDir: (dirPath: string) => Promise<FileEntry[]>
  readFile: (filePath: string) => Promise<string>
  writeFile: (filePath: string, content: string) => Promise<{ success: boolean }>
  openFolder: () => Promise<string | null>
  createTerminal: (cwd: string | null) => Promise<TerminalResult>
  writeTerminal: (data: string) => void
  resizeTerminal: (cols: number, rows: number) => void
  onFileOpened: (cb: (data: OpenedFile) => void) => () => void
  onFolderOpened: (cb: (folderPath: string) => void) => () => void
  onSaveRequested: (cb: () => void) => () => void
  onTerminalData: (cb: (data: string) => void) => () => void
  onTerminalExit: (cb: () => void) => () => void
  onTerminalToggle: (cb: () => void) => () => void
  onSidebarToggle: (cb: () => void) => () => void
  onDocPanelToggle: (cb: () => void) => () => void
  onCommandPalette: (cb: () => void) => () => void
  listExtensions: () => Promise<Array<{ name: string; path: string }>>
  runCode: (code: string, language?: string) => Promise<{ output: string; error: boolean }>
  onSettingsOpen: (cb: () => void) => () => void
}

declare global {
  interface Window {
    electronAPI: ElectronAPI
    IDE: {
      extensions: Array<{ name: string }>
      registerExtension: (name: string, registerFn: (api: any) => void) => void
    }
  }
}

export {}
