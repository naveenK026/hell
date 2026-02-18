# SourceCentral MVP

**Intelligence-Led B2B Sourcing Platform**

> Alibaba meets ChatGPT—a platform where global buyers research Indian products using natural language and connect with suppliers through AI-negotiated RFQs.

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ (installed via `npm --version`)
- npm 9+ 

### Installation

```bash
# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your Supabase and OpenAI credentials
```

### Development

```bash
# Run development server
npm run dev

# Open browser
open http://localhost:3000
```

### Build & Deploy

```bash
# Production build
npm run build

# Start production server
npm start
```

---

## 📋 Project Structure

```
src/
├── app/
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Landing page
│   ├── login/page.tsx       # Login page
│   ├── signup/page.tsx      # Signup page
│   └── globals.css          # Global styles
├── components/
│   ├── Header.tsx           # Navigation header
│   ├── HeroSection.tsx      # Hero section
│   ├── FeaturesSection.tsx  # Features showcase
│   ├── HowItWorksSection.tsx # Process explanation
│   ├── ForSuppliersSection.tsx # Supplier value prop
│   ├── Footer.tsx           # Footer
│   └── ui/                  # Shadcn/UI components
├── lib/
│   ├── mockData.ts          # Mock products & suppliers
│   ├── utils.ts             # Utility functions
│   └── supabase/
│       ├── client.ts        # Browser client
│       └── server.ts        # Server client
└── types/
    └── database.ts          # Database type definitions
```

---

## 🎯 Phase 1: Completed ✅

✅ Next.js 14+ setup with TypeScript  
✅ Tailwind CSS & Shadcn/UI components  
✅ Landing page with hero, features, and CTA  
✅ Auth pages (Login/Signup)  
✅ Mock data for 10 products and 20 suppliers  
✅ Environment configuration  

---

## 🔄 Phase 2: AI Intelligence Engine (Next)

### Tasks
- [ ] Set up Vercel AI SDK integration
- [ ] Create `/src/app/chat/page.tsx` chat interface
- [ ] Implement `getMarketData` AI tool
- [ ] Create `MarketAnalysisCard` React component
- [ ] Stream AI responses with rich UI components

---

## 🗄️ Phase 3: Database & Backend (Upcoming)

### Supabase Setup Required
- Create project at https://supabase.com
- Configure PostgreSQL tables
- Set up auth credentials

### Core Tables
- `users` - Buyers and Suppliers
- `product_intelligence` - Global market data
- `suppliers` - Verified supplier profiles
- `negotiation_rules` - AI negotiation parameters
- `rfq_conversations` - Chat history and RFQs

---

## 📝 Tech Stack

- **Frontend**: Next.js 14+, React, TypeScript
- **Styling**: Tailwind CSS, Shadcn/UI
- **AI/LLM**: Vercel AI SDK, OpenAI GPT-4o
- **Backend/Auth**: Supabase (PostgreSQL, Auth)
- **Form**: React Hook Form, Zod

---

## 🔐 Environment Variables

Create `.env.local`:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key

# OpenAI (for Vercel AI SDK)
OPENAI_API_KEY=your_openai_api_key

# App URLs
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

---

## 📄 License

Proprietary - SourceCentral © 2026

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
