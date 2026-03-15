import { motion } from 'framer-motion'

interface NotificationItem {
  id: number
  message: string
  type: 'info' | 'warning' | 'error'
}

interface Props {
  item: NotificationItem
}

const borderColors = {
  info: 'border-l-cockpit-accent',
  warning: 'border-l-cockpit-warning',
  error: 'border-l-cockpit-error',
}

export function Notification({ item }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 10, scale: 0.95 }}
      transition={{ duration: 0.15 }}
      className={`bg-cockpit-surface border border-cockpit-border border-l-[3px] ${borderColors[item.type]} rounded-lg px-3 py-2.5 text-[13px] text-cockpit-text shadow-lg max-w-[340px]`}
    >
      {item.message}
    </motion.div>
  )
}
