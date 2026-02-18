'use client'

import { useState, useEffect, useRef, FormEvent } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { ChatMessages } from '@/components/ChatMessages'
import { ChatInput } from '@/components/ChatInput'
import { Menu, LogOut, Plus, ChevronLeft } from 'lucide-react'
import { motion } from 'framer-motion'

interface Message {
  id: string
  content: string
  role: 'user' | 'assistant'
}

export default function ChatPage() {
  const [isOpen, setIsOpen] = useState(false)
  const [userEmail, setUserEmail] = useState<string | null>(null)
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const assistantMessageIdRef = useRef<string | null>(null)

  useEffect(() => {
    const email = localStorage.getItem('userEmail')
    setUserEmail(email)
  }, [])

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const handleLogout = () => {
    localStorage.removeItem('userEmail')
    localStorage.removeItem('userRole')
    window.location.href = '/'
  }

  const handleSendMessage = async (e: FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      content: input,
      role: 'user',
    }

    console.log('[Chat] Sending message:', input)
    setMessages((prev) => [...prev, userMessage])
    setInput('')
    setIsLoading(true)

    try {
      console.log('[Chat] Fetching /api/chat...')
      let response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage],
        }),
      })

      // If /api/chat fails (e.g., no API key), try the simple chat endpoint
      if (!response.ok) {
        console.log('[Chat] /api/chat failed, trying /api/simple-chat')
        response = await fetch('/api/simple-chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            messages: [...messages, userMessage],
          }),
        })
      }

      console.log('[Chat] Response status:', response.status, response.ok)

      if (!response.ok) {
        const text = await response.text()
        throw new Error(`HTTP ${response.status}: ${text}`)
      }

      const assistantId = `${Date.now() + 1}`
      assistantMessageIdRef.current = assistantId
      const assistantMessage: Message = {
        id: assistantId,
        content: '',
        role: 'assistant',
      }
      console.log('[Chat] Adding assistant message:', assistantMessage)
      setMessages((prev) => {
        const updated = [...prev, assistantMessage]
        console.log('[Chat] State updated with assistant message, total messages:', updated.length, 'assistant id:', assistantId)
        return updated
      })

      const reader = response.body?.getReader()
      const decoder = new TextDecoder()
      let fullMessage = ''

      if (!reader) throw new Error('No reader available')

      console.log('[Chat] Starting to read stream...')

      while (true) {
        const { done, value } = await reader.read()
        if (done) {
          console.log('[Chat] Stream complete. Total content length:', fullMessage.length)
          console.log('[Chat] Final content:', fullMessage.substring(0, 150))
          break
        }

        const chunk = decoder.decode(value, { stream: true })
        if (!chunk) continue

        console.log('[Chat] Received chunk:', chunk.length, 'bytes')
        fullMessage += chunk

        // Update message using ID reference to avoid closure issues
        setMessages((prev) => {
          const updated = [...prev]
          const messageIndex = updated.findIndex((m) => m.id === assistantId)
          if (messageIndex >= 0) {
            updated[messageIndex] = {
              ...updated[messageIndex],
              content: fullMessage,
            }
            console.log('[Chat] Updated message at index', messageIndex, 'content length:', fullMessage.length)
          } else {
            console.warn('[Chat] Could not find message with ID:', assistantId)
          }
          return updated
        })
      }
    } catch (error) {
      console.error('[Chat] Error:', error)
      const errorMessage: Message = {
        id: (Date.now() + 2).toString(),
        content: `Sorry, there was an error: ${error instanceof Error ? error.message : 'Unknown error'}`,
        role: 'assistant',
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="flex h-screen bg-[#FDFCF8]">
      {/* Sidebar */}
      <motion.div
        initial={{ x: -300 }}
        animate={{ x: isOpen ? 0 : -300 }}
        transition={{ duration: 0.3 }}
        className="fixed left-0 top-0 h-screen w-64 bg-white border-r border-[#E6E4D9] z-40 lg:relative lg:translate-x-0 p-4"
      >
        <div className="flex flex-col h-full">
          {/* Sidebar Header */}
          <div className="mb-6">
            <Link href="/dashboard" className="flex items-center space-x-2 hover:opacity-75">
              <div className="w-8 h-8 bg-gradient-to-br from-[#0F3D39] to-[#4A6C6F] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">SC</span>
              </div>
              <span className="font-bold text-[#1A1A1A]">SourceCentral</span>
            </Link>
          </div>

          {/* New Chat Button */}
          <Button className="w-full mb-4 bg-[#0F3D39] hover:bg-[#0a2824] text-white">
            <Plus size={18} className="mr-2" />
            New Chat
          </Button>

          {/* Chat History */}
          <div className="flex-1 overflow-y-auto mb-6">
            <h3 className="text-xs font-semibold text-[#4B5563] uppercase mb-3">Today</h3>
            <div className="space-y-2">
              <div className="px-3 py-2 rounded bg-[#FDFCF8] text-sm text-[#1A1A1A] cursor-pointer hover:bg-[#F3F1E6]">
                Find leather suppliers in Kanpur
              </div>
              <div className="px-3 py-2 rounded text-sm text-[#4B5563] cursor-pointer hover:bg-[#F3F1E6]">
                Compare tariff rates
              </div>
            </div>
          </div>

          {/* Sidebar Footer */}
          <div className="space-y-2 border-t border-[#E6E4D9] pt-4">
            <div className="text-xs text-[#4B5563]">
              {userEmail ? <p>Signed in as: {userEmail}</p> : <p>Not signed in</p>}
            </div>
            <Button
              variant="outline"
              className="w-full border-[#E6E4D9] text-[#4B5563] hover:bg-[#F3F1E6]"
              onClick={handleLogout}
            >
              <LogOut size={16} className="mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <nav className="border-b border-[#E6E4D9] bg-white/80 backdrop-blur-md sticky top-0 z-30">
          <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 hover:bg-[#F3F1E6] rounded"
              >
                <Menu size={20} />
              </button>
              <Link href="/dashboard" className="flex items-center text-[#4B5563] hover:text-[#1A1A1A]">
                <ChevronLeft size={20} />
                <span className="text-sm">Back to Dashboard</span>
              </Link>
            </div>
            <h1 className="text-lg font-semibold text-[#1A1A1A]">Sourcing Intelligence</h1>
            <div className="w-8"></div>
          </div>
        </nav>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col overflow-hidden">
          {/* Messages Container */}
          <div className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-6">
            {messages.length === 0 ? (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex flex-col items-center justify-center h-full text-center"
              >
                <div className="max-w-md">
                  <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-[#0F3D39] to-[#4A6C6F] rounded-lg flex items-center justify-center">
                    <span className="text-white text-3xl font-bold">SC</span>
                  </div>
                  <h2 className="text-2xl font-bold text-[#1A1A1A] mb-2">Welcome to Sourcing Intelligence</h2>
                  <p className="text-[#4B5563] mb-6">
                    Ask me anything about finding suppliers in India, analyzing tariffs, understanding market prices, or negotiating deals.
                  </p>
                  <div className="space-y-2 text-left bg-[#F3F1E6] rounded-lg p-4">
                    <p className="text-sm font-semibold text-[#1A1A1A] mb-3">Try asking:</p>
                    <ul className="text-sm text-[#4B5563] space-y-1">
                      <li>• Find leather suppliers in Kanpur</li>
                      <li>• What are tariffs on leather to the USA?</li>
                      <li>• What's the current cotton market price?</li>
                      <li>• Negotiate $8/unit for 5000 denim units</li>
                    </ul>
                  </div>
                </div>
              </motion.div>
            ) : (
              <>
                <ChatMessages messages={messages} isLoading={isLoading} />
                <div ref={messagesEndRef} />
              </>
            )}
          </div>

          {/* Input Area */}
          <div className="border-t border-[#E6E4D9] bg-white/80 backdrop-blur-md px-4 sm:px-6 lg:px-8 py-4">
            <form
              onSubmit={handleSendMessage}
              className="flex space-x-2"
            >
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about suppliers, tariffs, or pricing..."
                disabled={isLoading}
                className="flex-1 px-4 py-3 bg-white border border-[#E6E4D9] rounded-lg text-[#1A1A1A] placeholder-[#4B5563] focus:outline-none focus:ring-2 focus:ring-[#0F3D39] disabled:opacity-50"
              />
              <Button
                type="submit"
                disabled={isLoading || !input.trim()}
                className="bg-[#0F3D39] hover:bg-[#0a2824] text-white px-6"
              >
                Send
              </Button>
            </form>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/20 z-30 lg:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </div>
  )
}
