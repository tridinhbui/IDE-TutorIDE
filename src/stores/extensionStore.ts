import { create } from 'zustand'

export interface Command {
  name: string
  callback: () => void
  source: string
}

interface ExtensionState {
  commands: Command[]
  registerCommand: (name: string, callback: () => void, source: string) => void
  getFilteredCommands: (query: string) => Command[]
}

export const useExtensionStore = create<ExtensionState>((set, get) => ({
  commands: [],

  registerCommand: (name, callback, source) => {
    set((s) => ({
      commands: [...s.commands, { name, callback, source }],
    }))
  },

  getFilteredCommands: (query) => {
    const { commands } = get()
    if (!query) return commands
    const lower = query.toLowerCase()
    return commands.filter((c) => c.name.toLowerCase().includes(lower))
  },
}))
