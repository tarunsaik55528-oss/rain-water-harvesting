import { useEffect } from 'react'

export function useTouchInteraction({
  onSwipeUp,
  onSwipeDown,
  onHorizontalDrag,
  onTap
}, deps = []) {
  useEffect(() => {
    let startX = 0
    let startY = 0
    let startTime = 0

    const handleTouchStart = (event) => {
      const touch = event.touches[0]
      startX = touch.clientX
      startY = touch.clientY
      startTime = Date.now()
    }

    const handleTouchMove = (event) => {
      if (!startX || !startY) return

      const currentX = event.touches[0].clientX
      const currentY = event.touches[0].clientY

      const diffX = currentX - startX
      const diffY = currentY - startY

      // Horizontal drag for subtle camera movement
      if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 10 && onHorizontalDrag) {
        onHorizontalDrag(diffX)
      }
    }

    const handleTouchEnd = (event) => {
      const currentX = event.changedTouches[0].clientX
      const currentY = event.changedTouches[0].clientY

      const diffX = currentX - startX
      const diffY = currentY - startY
      const diffTime = Date.now() - startTime

      // Swipe detection
      if (Math.abs(diffY) > Math.abs(diffX) && Math.abs(diffY) > 50 && diffTime < 300) {
        if (diffY < 0 && onSwipeUp) {
          onSwipeUp()
        } else if (diffY > 0 && onSwipeDown) {
          onSwipeDown()
        }
      }

      // Tap detection
      if (Math.abs(diffX) < 30 && Math.abs(diffY) < 30 && diffTime < 300 && onTap) {
        onTap()
      }

      startX = 0
      startY = 0
      startTime = 0
    }

    document.addEventListener('touchstart', handleTouchStart, { passive: true })
    document.addEventListener('touchmove', handleTouchMove, { passive: true })
    document.addEventListener('touchend', handleTouchEnd)

    return () => {
      document.removeEventListener('touchstart', handleTouchStart)
      document.removeEventListener('touchmove', handleTouchMove)
      document.removeEventListener('touchend', handleTouchEnd)
    }
  }, [onSwipeUp, onSwipeDown, onHorizontalDrag, onTap, ...deps])
}
