import { motion } from 'framer-motion'
import React from 'react'

interface Message {
  id: string
  content: string
  role: 'user' | 'assistant'
}

interface ChatMessagesProps {
  messages: Message[]
  isLoading?: boolean
}

export function ChatMessages({ messages, isLoading }: ChatMessagesProps) {
  return (
    <div className="flex flex-col space-y-4 flex-1 overflow-y-auto pr-2 w-full">
      {messages.map((message, index) => (
        <motion.div
          key={message.id || index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
          className={`flex w-full ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
        >
          <div
            className={`max-w-xs lg:max-w-md xl:max-w-lg px-4 py-3 rounded-lg ${
              message.role === 'user'
                ? 'bg-[#0F3D39] text-white rounded-br-none'
                : 'bg-[#F3F1E6] text-[#1A1A1A] rounded-bl-none border border-[#E6E4D9]'
            }`}
          >
            <p className="whitespace-pre-wrap break-words leading-relaxed">
              {message.content}
            </p>
          </div>
        </motion.div>
      ))}

      {isLoading && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex justify-start"
        >
          <div className="flex space-x-2 px-4 py-3 bg-[#F3F1E6] rounded-lg rounded-bl-none border border-[#E6E4D9]">
            <div className="w-2 h-2 bg-[#4A6C6F] rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-[#4A6C6F] rounded-full animate-bounce delay-100"></div>
            <div className="w-2 h-2 bg-[#4A6C6F] rounded-full animate-bounce delay-200"></div>
          </div>
        </motion.div>
      )}
    </div>
  )
}
