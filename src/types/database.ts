/**
 * Database type definitions for SourceCentral MVP
 * Auto-generate these from Supabase once tables are created
 */

export type User = {
  id: string
  email: string
  role: 'buyer' | 'supplier'
  company_name: string
  created_at: string
  updated_at: string
}

export type ProductIntelligence = {
  id: string
  hs_code: string
  product_name: string
  raw_materials: string[]
  market_cap_billion: number
  top_exporter: string
  top_importer: string
  created_at: string
}

export type Supplier = {
  id: string
  user_id: string
  business_name: string
  location: string
  verified: boolean
  products_dealt: string[]
  created_at: string
}

export type NegotiationRule = {
  id: string
  supplier_id: string
  product_keyword: string
  min_quantity: number
  max_quantity: number
  min_price: number
  target_price: number
  auto_reject_price: number
  created_at: string
}

export type RFQConversation = {
  id: string
  buyer_id: string
  supplier_id: string
  product_context: string
  status: 'ai_handling' | 'escalated_to_human' | 'closed'
  messages: Message[]
  created_at: string
  updated_at: string
}

export type Message = {
  id: string
  role: 'buyer' | 'supplier' | 'ai'
  content: string
  timestamp: string
}
