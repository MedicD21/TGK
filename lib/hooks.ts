'use client'

import { useEffect, useState, useRef } from 'react'
import { animateValue } from './utils'

// Hook for counting up numbers when element is in view
export function useCountUp(end: number, duration: number = 2000) {
  const [count, setCount] = useState(0)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef<HTMLElement>(null)

  useEffect(() => {
    if (hasAnimated) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasAnimated(true)
          animateValue(0, end, duration, setCount)
          observer.disconnect()
        }
      },
      { threshold: 0.5 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [end, duration, hasAnimated])

  return { count, ref }
}

// Hook for managing chatbot state
export function useChatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Array<{ text: string; isUser: boolean }>>([
    {
      text: "Hi! I'm here to help you learn about The Good Kitchen Project. What would you like to know?",
      isUser: false,
    },
  ])

  const addMessage = (text: string, isUser: boolean) => {
    setMessages((prev) => [...prev, { text, isUser }])
  }

  const toggleChat = () => setIsOpen((prev) => !prev)
  const closeChat = () => setIsOpen(false)

  return {
    isOpen,
    messages,
    addMessage,
    toggleChat,
    closeChat,
  }
}
