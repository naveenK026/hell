import { openai } from '@ai-sdk/openai'
import { streamText } from 'ai'

// Mock supplier database
const suppliers = [
  {
    id: 'sup001',
    name: 'Kanpur Leather Co.',
    location: 'Kanpur, Uttar Pradesh',
    products: ['Leather', 'Hides', 'Finished Leather'],
    rating: 4.8,
    certification: 'ISO 9001:2015',
    leadTime: 21,
    moq: 500,
  },
  {
    id: 'sup002',
    name: 'Premium Hides Ltd.',
    location: 'Chennai, Tamil Nadu',
    products: ['Hides', 'Leather', 'Crust Leather'],
    rating: 4.6,
    certification: 'OEKO-TEX',
    leadTime: 18,
    moq: 300,
  },
  {
    id: 'sup003',
    name: 'Tiruppur Textiles Inc.',
    location: 'Tiruppur, Tamil Nadu',
    products: ['Cotton Fabric', 'Denim', 'Knit Fabric'],
    rating: 4.7,
    certification: 'ISO 9001:2015, GOTS',
    leadTime: 14,
    moq: 1000,
  },
  {
    id: 'sup004',
    name: 'Rajasthan Ceramics',
    location: 'Jaipur, Rajasthan',
    products: ['Ceramic Tiles', 'Pottery', 'Stoneware'],
    rating: 4.5,
    certification: 'ISO 14001',
    leadTime: 28,
    moq: 5000,
  },
]

// Mock tariff data
const tariffData: Record<string, Record<string, number>> = {
  'leather': { 'UK': 0, 'USA': 12, 'EU': 8.5, 'Canada': 9 },
  'cotton': { 'UK': 0, 'USA': 16.5, 'EU': 0, 'Canada': 15 },
  'ceramics': { 'UK': 0, 'USA': 13, 'EU': 10, 'Canada': 12 },
}

// Mock market prices
const marketPrices: Record<string, { price: number; change: number; unit: string }> = {
  'cotton': { price: 92.45, change: 2.3, unit: 'per lb' },
  'polyester': { price: 1.85, change: -1.2, unit: 'per lb' },
  'leather': { price: 8.50, change: 1.8, unit: 'per sq ft' },
  'ceramic': { price: 12.30, change: 0.5, unit: 'per sq meter' },
}

export async function POST(req: Request) {
  const { messages } = await req.json()

  console.log('[Chat API] Received messages:', messages.length)
  console.log('[Chat API] Last message:', messages[messages.length - 1]?.content.substring(0, 50))

  // Enhance system context with data from mock databases
  const systemContext = `You are SourceCentral, an AI-powered intelligent sourcing assistant for imports from India.
Your role is to help buyers find verified suppliers, analyze tariffs, negotiate prices, and understand market conditions.

Here are suppliers available:
${suppliers.map((s) => `- ${s.name} in ${s.location}: ${s.products.join(', ')} (Rating: ${s.rating}/5, Lead: ${s.leadTime}d, MOQ: ${s.moq})`).join('\n')}

Tariff information:
- Leather: UK 0% (FTA), USA 12%, EU 8.5%, Canada 9%
- Cotton: UK 0% (FTA), USA 16.5%, EU 0% (FTA), Canada 15%
- Ceramics: UK 0% (FTA), USA 13%, EU 10%, Canada 12%

Current market prices:
- Cotton: $92.45/lb (↑2.3%)
- Polyester: $1.85/lb (↓1.2%)
- Leather: $8.50/sqft (↑1.8%)
- Ceramic: $12.30/sqm (↑0.5%)

When users ask about suppliers, tariffs, or market intelligence, reference this data.
Be specific with ratings, lead times, and certifications. Provide actionable sourcing strategies.`

  console.log('[Chat API] System prompt ready')
  console.log('[Chat API] Creating stream with openai model...')

  const result = streamText({
    model: openai('gpt-4o-mini'),
    system: systemContext,
    messages: messages.map((msg: any) => ({
      role: msg.role,
      content: msg.content,
    })),
  })

  console.log('[Chat API] Stream created, returning response')

  // Use toTextStreamResponse which returns a proper streaming Response
  return result.toTextStreamResponse()
}
