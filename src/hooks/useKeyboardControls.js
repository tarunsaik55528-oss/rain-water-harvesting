import { useEffect } from 'react'

export function useKeyboardControls(onKey, deps = []) {
  useEffect(() => {
    const handleKeyDown = (event) => {
      // Don't intercept if user is typing in an input field
      const activeElement = document.activeElement
      if (
        activeElement.tagName === 'INPUT' ||
        activeElement.tagName === 'TEXTAREA' ||
        activeElement.tagName === 'SELECT'
      ) {
        return
      }

      const keyMap = {
        ArrowLeft: 'ArrowLeft',
        ArrowRight: 'ArrowRight',
        ArrowUp: 'ArrowUp',
        ArrowDown: 'ArrowDown',
        ' ': 'Space',
        Enter: 'Enter',
        Escape: 'Escape',
        c: 'c',
        C: 'c',
        a: 'a',
        A: 'a',
        h: 'h',
        H: 'h',
        '1': '1',
        '2': '2',
        '3': '3',
        '4': '4',
        '5': '5',
        '6': '6',
        '7': '7'
      }

      const key = keyMap[event.key]
      if (key) {
        onKey(key)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [onKey, ...deps])
}
