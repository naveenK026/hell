import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Send } from 'lucide-react'
import { useState } from 'react'

interface ChatInputProps {
  onSubmit: (message: string) => void
  isLoading?: boolean
  placeholder?: string
}

export function ChatInput({ onSubmit, isLoading, placeholder = 'Ask about suppliers, tariffs, or pricing...' }: ChatInputProps) {
  const [input, setInput] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (input.trim() && !isLoading) {
      onSubmit(input)
      setInput('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="flex space-x-2 border-t border-[#E6E4D9] pt-4">
      <Input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder={placeholder}
        disabled={isLoading}
        className="flex-1 bg-white border-[#E6E4D9] text-[#1A1A1A] placeholder-[#4B5563]"
      />
      <Button
        type="submit"
        disabled={isLoading || !input.trim()}
        className="bg-[#0F3D39] hover:bg-[#0a2824] text-white px-4"
      >
        <Send size={18} />
      </Button>
    </form>
  )
}
