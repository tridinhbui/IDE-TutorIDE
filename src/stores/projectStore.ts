import { create } from 'zustand'

const MODULE_ICONS: Record<string, string> = {}

export interface ProjectModule {
  name: string
  displayName: string
  path: string
  icon: string
  files: FileEntry[]
  isExpanded: boolean
}

interface FileEntry {
  name: string
  path: string
  isDirectory: boolean
}

interface ProjectState {
  rootPath: string | null
  modules: ProjectModule[]
  loadFolder: (folderPath: string) => Promise<void>
  toggleModule: (name: string) => void
  loadModuleFiles: (moduleName: string) => Promise<void>
}

export const useProjectStore = create<ProjectState>((set, get) => ({
  rootPath: null,
  modules: [],

  loadFolder: async (folderPath) => {
    const entries = await window.electronAPI.readDir(folderPath)
    const dirs = entries
      .filter((e) => e.isDirectory && !e.name.startsWith('.') && e.name !== 'node_modules')
      .sort((a, b) => a.name.localeCompare(b.name))
    const rootFiles = entries
      .filter((e) => !e.isDirectory && !e.name.startsWith('.'))
      .sort((a, b) => a.name.localeCompare(b.name))

    const modules: ProjectModule[] = dirs.map((d) => ({
      name: d.name,
      displayName: d.name.charAt(0).toUpperCase() + d.name.slice(1),
      path: d.path,
      icon: MODULE_ICONS[d.name.toLowerCase()] || '',
      files: [],
      isExpanded: false,
    }))

    if (rootFiles.length > 0) {
      modules.push({
        name: '__root__',
        displayName: 'Files',
        path: folderPath,
        icon: '',
        files: rootFiles.map((f) => ({
          name: f.name,
          path: f.path,
          isDirectory: false,
        })),
        isExpanded: false,
      })
    }

    set({ rootPath: folderPath, modules })
  },

  toggleModule: (name) => {
    const { modules, loadModuleFiles } = get()
    const mod = modules.find((m) => m.name === name)
    if (mod && !mod.isExpanded && mod.files.length === 0 && mod.name !== '__root__') {
      loadModuleFiles(name)
    }
    set({
      modules: modules.map((m) =>
        m.name === name ? { ...m, isExpanded: !m.isExpanded } : m
      ),
    })
  },

  loadModuleFiles: async (moduleName) => {
    const { modules } = get()
    const mod = modules.find((m) => m.name === moduleName)
    if (!mod) return
    const entries = await window.electronAPI.readDir(mod.path)
    const files = entries
      .filter((e) => !e.name.startsWith('.'))
      .sort((a, b) => {
        if (a.isDirectory !== b.isDirectory) return a.isDirectory ? -1 : 1
        return a.name.localeCompare(b.name)
      })
    set({
      modules: modules.map((m) =>
        m.name === moduleName
          ? { ...m, files: files.map((f) => ({ name: f.name, path: f.path, isDirectory: f.isDirectory })) }
          : m
      ),
    })
  },
}))
