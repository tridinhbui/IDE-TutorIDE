import { useEffect } from 'react'

export function useIPCEvent(
  subscribe: (cb: (...args: any[]) => void) => () => void,
  handler: (...args: any[]) => void,
) {
  useEffect(() => {
    const cleanup = subscribe(handler)
    return cleanup
  }, [])
}
