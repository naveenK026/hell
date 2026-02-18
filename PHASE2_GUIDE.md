# Phase 2 Implementation Guide: AI Intelligence Engine

## Overview

Phase 2 focuses on building the core AI-powered sourcing feature. Users will be able to:
- Chat naturally with the platform
- Ask questions about products, suppliers, and tariffs
- Receive AI-generated market intelligence with rich UI components
- View supplier recommendations in a beautiful card layout

---

## 📋 Implementation Checklist

- [ ] Set up chat page and components
- [ ] Create chat message store (Zustand or Context API)
- [ ] Implement Vercel AI SDK integration
- [ ] Create market intelligence tool
- [ ] Build MarketAnalysisCard component
- [ ] Build SupplierListComponent
- [ ] Create API routes for tools
- [ ] Test streaming responses
- [ ] Add error handling and fallbacks
- [ ] Deploy and test in production

---

## 1. Set Up Chat Page & Components

### Create Chat Page

**File**: `src/app/chat/page.tsx`

```typescript
'use client'

import { useState } from 'react'
import { ChatInterface } from '@/components/chat/ChatInterface'
import { Header } from '@/components/Header'

export default function ChatPage() {
  return (
    <div className="flex flex-col h-screen bg-white">
      <Header />
      <ChatInterface />
    </div>
  )
}
```

### Create Chat Interface Component

**File**: `src/components/chat/ChatInterface.tsx`

Structure:
```typescript
export function ChatInterface() {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)

  // Handle sending message
  const handleSubmit = async (e: React.FormEvent) => {
    // 1. Add user message to state
    // 2. Call AI API with streaming
    // 3. Render AI response with components
  }

  return (
    <div className="flex flex-col h-full">
      <MessageList messages={messages} />
      <MessageInput onSubmit={handleSubmit} />
    </div>
  )
}
```

### Create Supporting Components

**MessageList** - Display chat history with proper formatting
**MessageInput** - Input field with send button
**Message** - Individual message with user/AI differentiation

---

## 2. Vercel AI SDK Integration

### Install Dependencies

```bash
npm install ai react-hook-form
```

### Create useChat Hook Usage

**File**: `src/hooks/useChat.ts`

```typescript
'use client'

import { useCallback, useState } from 'react'

interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
}

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const sendMessage = useCallback(async (userMessage: string) => {
    setError(null)
    setLoading(true)

    try {
      // Add user message
      const newUserMessage: Message = {
        id: Date.now().toString(),
        role: 'user',
        content: userMessage
      }
      setMessages(prev => [...prev, newUserMessage])

      // Call API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, newUserMessage]
        })
      })

      if (!response.ok) throw new Error('Failed to get response')

      // Handle streaming response
      const reader = response.body?.getReader()
      if (!reader) throw new Error('No response body')

      let fullResponse = ''
      const decoder = new TextDecoder()

      const newAssistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: ''
      }
      setMessages(prev => [...prev, newAssistantMessage])

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        fullResponse += decoder.decode(value)
        setMessages(prev => [
          ...prev.slice(0, -1),
          { ...newAssistantMessage, content: fullResponse }
        ])
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error')
    } finally {
      setLoading(false)
    }
  }, [messages])

  return { messages, loading, error, sendMessage }
}
```

---

## 3. Create AI Tools

### API Route for Chat

**File**: `src/app/api/chat/route.ts`

```typescript
import { openai } from '@ai-sdk/openai'
import { streamText, tool } from 'ai'
import { z } from 'zod'
import { findProductByName, findSuppliersByProduct } from '@/lib/mockData'

// Tool 1: Get Market Data
const marketDataTool = tool({
  description: 'Get market intelligence data for a product',
  parameters: z.object({
    productName: z.string().describe('Name of the product to get data for')
  }),
  execute: async ({ productName }) => {
    const product = findProductByName(productName)
    if (!product) return { error: 'Product not found' }

    return {
      product_name: product.product_name,
      hs_code: product.hs_code,
      market_cap_billion: product.market_cap_billion,
      top_exporter: product.top_exporter,
      top_importer: product.top_importer,
      raw_materials: product.raw_materials,
      tariff_india: product.tariff_from_india,
      tariff_china: product.tariff_from_china
    }
  }
})

// Tool 2: Find Suppliers
const suppliersTool = tool({
  description: 'Find Indian suppliers for a specific product',
  parameters: z.object({
    productKeyword: z.string().describe('Product type to search suppliers for')
  }),
  execute: async ({ productKeyword }) => {
    const suppliers = findSuppliersByProduct(productKeyword)
    return suppliers.slice(0, 5).map(s => ({
      id: s.id,
      business_name: s.business_name,
      location: s.location,
      verified: s.verified,
      rating: s.rating,
      certifications: s.certifications
    }))
  }
})

export async function POST(req: Request) {
  const { messages } = await req.json()

  const result = await streamText({
    model: openai('gpt-4o'),
    messages,
    tools: {
      marketData: marketDataTool,
      findSuppliers: suppliersTool
    },
    system: `You are SourceCentral, an intelligent sourcing assistant helping buyers find Indian suppliers.
    
    When users ask about products:
    1. Use marketData tool to get product intelligence
    2. Use findSuppliers tool to get matching suppliers
    3. Present findings in a helpful format
    
    Always be professional, accurate, and helpful. Suggest next steps.`
  })

  return result.toTextStreamResponse()
}
```

---

## 4. Create Rich UI Components

### MarketAnalysisCard Component

**File**: `src/components/chat/MarketAnalysisCard.tsx`

```typescript
'use client'

import { Card } from '@/components/ui/card'
import { TrendingUp, Globe, Package, AlertCircle } from 'lucide-react'

interface MarketAnalysisCardProps {
  productName: string
  marketCapBillion: number
  topExporter: string
  topImporter: string
  tariffIndia: number
  tariffChina: number
  rawMaterials: string[]
}

export function MarketAnalysisCard({
  productName,
  marketCapBillion,
  topExporter,
  topImporter,
  tariffIndia,
  tariffChina,
  rawMaterials
}: MarketAnalysisCardProps) {
  const savingsPercent = ((tariffChina - tariffIndia) / tariffChina * 100).toFixed(1)

  return (
    <Card className="p-6 bg-gradient-to-br from-blue-50 to-indigo-50 border-blue-200">
      <div className="space-y-6">
        {/* Header */}
        <div>
          <h3 className="text-xl font-bold text-gray-900">{productName}</h3>
          <p className="text-sm text-gray-600">Market Intelligence Report</p>
        </div>

        {/* Market Stats Grid */}
        <div className="grid grid-cols-2 gap-4">
          {/* Market Cap */}
          <div className="bg-white p-4 rounded-lg border border-gray-200">
            <div className="flex items-center space-x-2 mb-2">
              <TrendingUp className="h-4 w-4 text-blue-600" />
              <span className="text-xs font-medium text-gray-600">Market Size</span>
            </div>
            <p className="text-2xl font-bold text-gray-900">${marketCapBillion}B</p>
          </div>

          {/* Tariff Savings */}
          <div className="bg-white p-4 rounded-lg border border-green-200 bg-green-50">
            <div className="flex items-center space-x-2 mb-2">
              <AlertCircle className="h-4 w-4 text-green-600" />
              <span className="text-xs font-medium text-gray-600">India Advantage</span>
            </div>
            <p className="text-2xl font-bold text-green-600">{savingsPercent}%</p>
            <p className="text-xs text-gray-600">vs China tariffs</p>
          </div>
        </div>

        {/* Trade Leaders */}
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center space-x-2 mb-3">
            <Globe className="h-4 w-4 text-indigo-600" />
            <span className="text-sm font-medium text-gray-900">Global Trade</span>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <p className="text-xs text-gray-600">Top Exporter</p>
              <p className="font-semibold text-gray-900">{topExporter}</p>
            </div>
            <div>
              <p className="text-xs text-gray-600">Top Importer</p>
              <p className="font-semibold text-gray-900">{topImporter}</p>
            </div>
          </div>
        </div>

        {/* Tariff Comparison */}
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <div className="flex items-center space-x-2 mb-3">
            <Package className="h-4 w-4 text-gray-600" />
            <span className="text-sm font-medium text-gray-900">Import Tariffs</span>
          </div>
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">🇮🇳 India</span>
              <span className="font-bold text-green-600">{tariffIndia}%</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">🇨🇳 China</span>
              <span className="font-bold text-red-600">{tariffChina}%</span>
            </div>
          </div>
        </div>

        {/* Raw Materials */}
        <div className="bg-white p-4 rounded-lg border border-gray-200">
          <p className="text-sm font-medium text-gray-900 mb-2">Key Raw Materials</p>
          <div className="flex flex-wrap gap-2">
            {rawMaterials.map((material, idx) => (
              <span
                key={idx}
                className="px-3 py-1 bg-blue-100 text-blue-700 text-xs rounded-full"
              >
                {material}
              </span>
            ))}
          </div>
        </div>
      </div>
    </Card>
  )
}
```

### SupplierCard Component

**File**: `src/components/chat/SupplierCard.tsx`

```typescript
'use client'

import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { MapPin, Star, Shield, ExternalLink } from 'lucide-react'

interface SupplierCardProps {
  id: string
  businessName: string
  location: string
  verified: boolean
  rating: number
  certifications: string[]
  onContact?: () => void
}

export function SupplierCard({
  id,
  businessName,
  location,
  verified,
  rating,
  certifications,
  onContact
}: SupplierCardProps) {
  return (
    <Card className="p-4 bg-white border border-gray-200 hover:shadow-lg transition-shadow">
      <div className="space-y-3">
        {/* Header */}
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h4 className="font-bold text-gray-900">{businessName}</h4>
              {verified && (
                <div className="flex items-center gap-1 bg-green-100 px-2 py-1 rounded">
                  <Shield className="h-3 w-3 text-green-600" />
                  <span className="text-xs text-green-700">Verified</span>
                </div>
              )}
            </div>
            <div className="flex items-center gap-1 text-sm text-gray-600 mt-1">
              <MapPin className="h-3 w-3" />
              {location}
            </div>
          </div>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-1">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`h-3 w-3 ${
                  i < Math.floor(rating) ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-600 ml-1">{rating}/5</span>
        </div>

        {/* Certifications */}
        {certifications.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {certifications.slice(0, 3).map((cert, idx) => (
              <span
                key={idx}
                className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded"
              >
                {cert}
              </span>
            ))}
          </div>
        )}

        {/* CTA */}
        <Button
          onClick={onContact}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white text-sm"
        >
          <ExternalLink className="h-3 w-3 mr-2" />
          Send RFQ
        </Button>
      </div>
    </Card>
  )
}
```

---

## 5. Update Chat Messages Component

**File**: `src/components/chat/ChatMessages.tsx`

This component should handle rendering of:
- Text messages from user and AI
- Rich component rendering (MarketAnalysisCard, SupplierCard)
- Loading states
- Error messages

---

## 6. Testing the Integration

### Test Queries

1. **Market Intelligence**
   - "Tell me about cotton shirts in India"
   - "What are the tariffs for ceramic tiles from India?"
   - "Show me market data for denim jeans"

2. **Supplier Discovery**
   - "Find me leather shoe suppliers in India"
   - "Show me verified auto parts manufacturers"
   - "List textile suppliers"

3. **Combined Queries**
   - "Find me cotton shirt suppliers and compare tariffs"
   - "What are the market opportunities for auto parts?"

---

## 7. Performance Optimization

### Streaming Optimization
- Use `streamText()` from Vercel AI SDK
- React will render components as they arrive
- Display loading skeleton while waiting for tools to execute

### Caching
- Cache market data with SWR or React Query
- Avoid redundant API calls for same products

### Error Handling
- Show fallback UI if tool fails
- Provide helpful error messages
- Allow users to retry

---

## 8. Deployment Checklist

Before deploying to Vercel:

- [ ] Test all AI tool calling flows
- [ ] Verify streaming works correctly
- [ ] Add error boundaries
- [ ] Set up analytics/logging
- [ ] Configure rate limiting
- [ ] Test on production environment
- [ ] Set up monitoring

---

## 9. Key Files to Create

```
src/
  app/
    api/
      chat/
        route.ts              ← AI endpoint
    chat/
      page.tsx               ← Chat page
  components/
    chat/
      ChatInterface.tsx      ← Main chat component
      ChatMessages.tsx       ← Message display
      MessageInput.tsx       ← Input field
      MarketAnalysisCard.tsx ← Market data card
      SupplierCard.tsx       ← Supplier card
      SupplierList.tsx       ← Supplier list
  hooks/
    useChat.ts               ← Chat hook
```

---

## 10. Next Steps After Phase 2

1. ✅ Phase 1: Landing page & auth
2. ⭐ **Phase 2**: AI Intelligence Engine
3. Phase 3: Real database integration
4. Phase 4: Supplier negotiation engine
5. Phase 5: Production deployment

---

## Resources

- Vercel AI SDK: https://sdk.vercel.ai/docs
- OpenAI API: https://platform.openai.com/docs
- Next.js Server Components: https://nextjs.org/docs/app/building-your-application/rendering/server-components
- React Streaming: https://react.dev/reference/react/use
