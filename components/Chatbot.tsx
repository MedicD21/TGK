'use client'

import { useState, useRef, useEffect } from 'react'
import { CHATBOT_FAQS } from '@/lib/constants'

interface Message {
  text: string
  isUser: boolean
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hi! I'm here to help you learn about The Good Kitchen Project. What would you like to know?",
      isUser: false,
    },
  ])
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const findAnswer = (userMessage: string): string => {
    const lowerMessage = userMessage.toLowerCase()

    // Check for greetings
    if (lowerMessage.match(/^(hi|hello|hey|greetings)/)) {
      return "Hello! I'm here to help. You can ask me about our mission, how to donate, chef partnerships, or anything else about The Good Kitchen Project."
    }

    // Check FAQ matches
    for (const faq of CHATBOT_FAQS) {
      const keywords = faq.question.toLowerCase().split(' ')
      if (keywords.some((keyword) => lowerMessage.includes(keyword))) {
        return faq.answer
      }
    }

    // Check for specific topics
    if (lowerMessage.includes('navigate') || lowerMessage.includes('page')) {
      return "You can navigate our site using the menu at the top. We have pages for About, How It Works, Chef Partners, Impact, Donate, and Contact. What would you like to learn more about?"
    }

    if (lowerMessage.includes('email') || lowerMessage.includes('contact directly')) {
      return "You can reach us through our Contact page, or email us directly. We'd be happy to answer any specific questions you have!"
    }

    // Default response
    return "That's a great question! I can help with information about our mission, donations, chef partnerships, and how we operate. You can also visit our Contact page for specific inquiries, or browse our site to learn more. What specifically would you like to know?"
  }

  const handleSend = () => {
    if (!input.trim()) return

    const userMessage: Message = { text: input, isUser: true }
    setMessages((prev) => [...prev, userMessage])

    // Simulate thinking delay
    setTimeout(() => {
      const botResponse: Message = {
        text: findAnswer(input),
        isUser: false,
      }
      setMessages((prev) => [...prev, botResponse])
    }, 500)

    setInput('')
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const quickQuestions = [
    'What do you do?',
    'How can I donate?',
    'How can chefs help?',
    'Where do you operate?',
  ]

  return (
    <>
      {/* Chat Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-16 h-16 bg-warm-orange text-white rounded-full shadow-lg hover:bg-opacity-90 transition-all duration-300 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-warm-orange focus:ring-offset-2 z-50"
          aria-label="Open chat"
        >
          <svg
            className="w-8 h-8 mx-auto"
            fill="none"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 w-96 h-[600px] bg-white rounded-2xl shadow-2xl flex flex-col z-50 border border-gray-200">
          {/* Header */}
          <div className="bg-sage text-white p-4 rounded-t-2xl flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-lg">💬</span>
              </div>
              <div>
                <div className="font-semibold">Good Kitchen Helper</div>
                <div className="text-xs text-white/80">Always here to help</div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/80 hover:text-white"
              aria-label="Close chat"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message, index) => (
              <div
                key={index}
                className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[80%] p-3 rounded-2xl ${
                    message.isUser
                      ? 'bg-sage text-white rounded-br-none'
                      : 'bg-gray-100 text-charcoal rounded-bl-none'
                  }`}
                >
                  <p className="text-sm">{message.text}</p>
                </div>
              </div>
            ))}
            <div ref={messagesEndRef} />

            {/* Quick Questions */}
            {messages.length === 1 && (
              <div className="space-y-2">
                <p className="text-xs text-gray-500 text-center">Quick questions:</p>
                {quickQuestions.map((question, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setInput(question)
                      setTimeout(() => handleSend(), 100)
                    }}
                    className="w-full text-left text-sm p-2 rounded-lg bg-gray-50 hover:bg-sage/10 transition-colors border border-gray-200"
                  >
                    {question}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-gray-200">
            <div className="flex space-x-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={handleKeyPress}
                placeholder="Type your message..."
                className="flex-1 px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-sage text-sm"
              />
              <button
                onClick={handleSend}
                className="bg-sage text-white p-2 rounded-full hover:bg-opacity-90 transition-colors focus:outline-none focus:ring-2 focus:ring-sage focus:ring-offset-2"
                aria-label="Send message"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
