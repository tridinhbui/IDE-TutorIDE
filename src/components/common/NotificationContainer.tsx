import { create } from 'zustand'
import { AnimatePresence } from 'framer-motion'
import { Notification } from './Notification'

interface Notification {
  id: number
  message: string
  type: 'info' | 'warning' | 'error'
}

interface NotifState {
  items: Notification[]
  show: (message: string, type?: 'info' | 'warning' | 'error') => void
  remove: (id: number) => void
}

let notifId = 0

export const useNotifStore = create<NotifState>((set) => ({
  items: [],
  show: (message, type = 'info') => {
    const id = ++notifId
    set((s) => ({ items: [...s.items, { id, message, type }] }))
    setTimeout(() => {
      set((s) => ({ items: s.items.filter((n) => n.id !== id) }))
    }, 4000)
  },
  remove: (id) => set((s) => ({ items: s.items.filter((n) => n.id !== id) })),
}))

export function NotificationContainer() {
  const items = useNotifStore((s) => s.items)

  return (
    <div className="fixed bottom-8 right-4 z-[9000] flex flex-col-reverse gap-1.5">
      <AnimatePresence>
        {items.map((n) => <Notification key={n.id} item={n} />)}
      </AnimatePresence>
    </div>
  )
}
