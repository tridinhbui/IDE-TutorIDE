import { useState, useCallback, useRef } from 'react'

interface PanelResizeHandleProps {
  direction: 'horizontal' | 'vertical'
  onResize: (delta: number) => void
}

export function PanelResizeHandle({ direction, onResize }: PanelResizeHandleProps) {
  const [dragging, setDragging] = useState(false)
  const startPosRef = useRef(0)

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault()
    setDragging(true)
    startPosRef.current = direction === 'horizontal' ? e.clientX : e.clientY

    const onMove = (ev: MouseEvent) => {
      const currentPos = direction === 'horizontal' ? ev.clientX : ev.clientY
      onResize(currentPos - startPosRef.current)
    }

    const onUp = () => {
      setDragging(false)
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup', onUp)
      document.body.style.cursor = ''
      document.body.style.userSelect = ''
    }

    document.body.style.cursor = direction === 'horizontal' ? 'col-resize' : 'row-resize'
    document.body.style.userSelect = 'none'
    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup', onUp)
  }, [direction, onResize])

  const isHorizontal = direction === 'horizontal'

  return (
    <div
      onMouseDown={onMouseDown}
      className={`flex-shrink-0 transition-colors relative ${
        isHorizontal
          ? 'w-[3px] cursor-col-resize'
          : 'h-[3px] cursor-ns-resize'
      } ${dragging ? 'bg-cockpit-accent' : 'hover:bg-cockpit-accent/40'}`}
    >
      <div
        className={`absolute ${
          isHorizontal
            ? 'inset-y-0 -left-2 -right-2'
            : 'inset-x-0 -top-2 -bottom-2'
        }`}
      />
    </div>
  )
}
