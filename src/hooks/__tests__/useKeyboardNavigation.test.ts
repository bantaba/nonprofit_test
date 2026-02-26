/**
 * Unit Tests for useKeyboardNavigation Hook
 * Validates: Requirements 6.1, 6.2
 */

import { renderHook, cleanup } from '@testing-library/react'
import { useKeyboardNavigation, useFocusTrap, useRovingTabIndex } from '../useKeyboardNavigation'
import { createRef } from 'react'

describe('useKeyboardNavigation Hook', () => {
  afterEach(() => {
    cleanup()
  })

  describe('Basic Keyboard Events', () => {
    test('calls onEscape when Escape key pressed', () => {
      const ref = createRef<HTMLDivElement>()
      const onEscape = jest.fn()

      // Create actual DOM element
      const div = document.createElement('div')
      Object.defineProperty(ref, 'current', { value: div, writable: true })

      renderHook(() => useKeyboardNavigation(ref, { onEscape }))

      const event = new KeyboardEvent('keydown', { key: 'Escape' })
      div.dispatchEvent(event)

      expect(onEscape).toHaveBeenCalled()
    })

    test('calls onEnter when Enter key pressed', () => {
      const ref = createRef<HTMLDivElement>()
      const onEnter = jest.fn()

      const div = document.createElement('div')
      Object.defineProperty(ref, 'current', { value: div, writable: true })

      renderHook(() => useKeyboardNavigation(ref, { onEnter }))

      const event = new KeyboardEvent('keydown', { key: 'Enter' })
      div.dispatchEvent(event)

      expect(onEnter).toHaveBeenCalled()
    })

    test('calls onArrowUp when ArrowUp key pressed', () => {
      const ref = createRef<HTMLDivElement>()
      const onArrowUp = jest.fn()

      const div = document.createElement('div')
      Object.defineProperty(ref, 'current', { value: div, writable: true })

      renderHook(() => useKeyboardNavigation(ref, { onArrowUp }))

      const event = new KeyboardEvent('keydown', { key: 'ArrowUp' })
      div.dispatchEvent(event)

      expect(onArrowUp).toHaveBeenCalled()
    })

    test('calls onArrowDown when ArrowDown key pressed', () => {
      const ref = createRef<HTMLDivElement>()
      const onArrowDown = jest.fn()

      const div = document.createElement('div')
      Object.defineProperty(ref, 'current', { value: div, writable: true })

      renderHook(() => useKeyboardNavigation(ref, { onArrowDown }))

      const event = new KeyboardEvent('keydown', { key: 'ArrowDown' })
      div.dispatchEvent(event)

      expect(onArrowDown).toHaveBeenCalled()
    })
  })

  describe('Arrow Key Navigation', () => {
    test('calls onArrowLeft when ArrowLeft key pressed', () => {
      const ref = createRef<HTMLDivElement>()
      const onArrowLeft = jest.fn()

      const div = document.createElement('div')
      Object.defineProperty(ref, 'current', { value: div, writable: true })

      renderHook(() => useKeyboardNavigation(ref, { onArrowLeft }))

      const event = new KeyboardEvent('keydown', { key: 'ArrowLeft' })
      div.dispatchEvent(event)

      expect(onArrowLeft).toHaveBeenCalled()
    })

    test('calls onArrowRight when ArrowRight key pressed', () => {
      const ref = createRef<HTMLDivElement>()
      const onArrowRight = jest.fn()

      const div = document.createElement('div')
      Object.defineProperty(ref, 'current', { value: div, writable: true })

      renderHook(() => useKeyboardNavigation(ref, { onArrowRight }))

      const event = new KeyboardEvent('keydown', { key: 'ArrowRight' })
      div.dispatchEvent(event)

      expect(onArrowRight).toHaveBeenCalled()
    })
  })

  describe('Tab Navigation', () => {
    test('calls onTab when Tab key pressed', () => {
      const ref = createRef<HTMLDivElement>()
      const onTab = jest.fn()

      const div = document.createElement('div')
      Object.defineProperty(ref, 'current', { value: div, writable: true })

      renderHook(() => useKeyboardNavigation(ref, { onTab }))

      const event = new KeyboardEvent('keydown', { key: 'Tab' })
      div.dispatchEvent(event)

      expect(onTab).toHaveBeenCalled()
    })

    test('calls onShiftTab when Shift+Tab pressed', () => {
      const ref = createRef<HTMLDivElement>()
      const onShiftTab = jest.fn()

      const div = document.createElement('div')
      Object.defineProperty(ref, 'current', { value: div, writable: true })

      renderHook(() => useKeyboardNavigation(ref, { onShiftTab }))

      const event = new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true })
      div.dispatchEvent(event)

      expect(onShiftTab).toHaveBeenCalled()
    })
  })

  describe('Enabled/Disabled State', () => {
    test('does not call handlers when enabled is false', () => {
      const ref = createRef<HTMLDivElement>()
      const onEscape = jest.fn()

      const div = document.createElement('div')
      Object.defineProperty(ref, 'current', { value: div, writable: true })

      renderHook(() => useKeyboardNavigation(ref, { onEscape, enabled: false }))

      const event = new KeyboardEvent('keydown', { key: 'Escape' })
      div.dispatchEvent(event)

      expect(onEscape).not.toHaveBeenCalled()
    })

    test('calls handlers when enabled is true', () => {
      const ref = createRef<HTMLDivElement>()
      const onEscape = jest.fn()

      const div = document.createElement('div')
      Object.defineProperty(ref, 'current', { value: div, writable: true })

      renderHook(() => useKeyboardNavigation(ref, { onEscape, enabled: true }))

      const event = new KeyboardEvent('keydown', { key: 'Escape' })
      div.dispatchEvent(event)

      expect(onEscape).toHaveBeenCalled()
    })
  })

  describe('Cleanup', () => {
    test('removes event listener on unmount', () => {
      const ref = createRef<HTMLDivElement>()
      const onEscape = jest.fn()

      const div = document.createElement('div')
      const removeEventListenerSpy = jest.spyOn(div, 'removeEventListener')
      Object.defineProperty(ref, 'current', { value: div, writable: true })

      const { unmount } = renderHook(() => useKeyboardNavigation(ref, { onEscape }))

      unmount()

      expect(removeEventListenerSpy).toHaveBeenCalledWith('keydown', expect.any(Function))
    })
  })
})

describe('useFocusTrap Hook', () => {
  afterEach(() => {
    cleanup()
  })

  describe('Focus Trapping', () => {
    test('focuses first element when activated', () => {
      const ref = createRef<HTMLDivElement>()
      const div = document.createElement('div')
      
      const button1 = document.createElement('button')
      const button2 = document.createElement('button')
      div.appendChild(button1)
      div.appendChild(button2)
      document.body.appendChild(div)

      Object.defineProperty(ref, 'current', { value: div, writable: true })

      renderHook(() => useFocusTrap(ref, true))

      expect(document.activeElement).toBe(button1)

      document.body.removeChild(div)
    })

    test('does not trap focus when isActive is false', () => {
      const ref = createRef<HTMLDivElement>()
      const div = document.createElement('div')
      
      const button = document.createElement('button')
      div.appendChild(button)
      document.body.appendChild(div)

      Object.defineProperty(ref, 'current', { value: div, writable: true })

      renderHook(() => useFocusTrap(ref, false))

      expect(document.activeElement).not.toBe(button)

      document.body.removeChild(div)
    })
  })
})

describe('useRovingTabIndex Hook', () => {
  afterEach(() => {
    cleanup()
  })

  describe('Initialization', () => {
    test('sets initial tabindex on items', () => {
      const ref = createRef<HTMLDivElement>()
      const div = document.createElement('div')
      
      const button1 = document.createElement('button')
      const button2 = document.createElement('button')
      const button3 = document.createElement('button')
      button1.className = 'item'
      button2.className = 'item'
      button3.className = 'item'
      div.appendChild(button1)
      div.appendChild(button2)
      div.appendChild(button3)
      document.body.appendChild(div)

      Object.defineProperty(ref, 'current', { value: div, writable: true })

      renderHook(() => useRovingTabIndex(ref, '.item'))

      expect(button1.getAttribute('tabindex')).toBe('0')
      expect(button2.getAttribute('tabindex')).toBe('-1')
      expect(button3.getAttribute('tabindex')).toBe('-1')

      document.body.removeChild(div)
    })

    test('does not set tabindex when enabled is false', () => {
      const ref = createRef<HTMLDivElement>()
      const div = document.createElement('div')
      
      const button = document.createElement('button')
      button.className = 'item'
      div.appendChild(button)
      document.body.appendChild(div)

      Object.defineProperty(ref, 'current', { value: div, writable: true })

      renderHook(() => useRovingTabIndex(ref, '.item', { enabled: false }))

      expect(button.getAttribute('tabindex')).toBeNull()

      document.body.removeChild(div)
    })
  })
})
