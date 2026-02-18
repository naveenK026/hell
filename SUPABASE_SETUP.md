# Supabase Setup Guide for SourceCentral

## 1. Create a Supabase Project

### Step 1: Sign Up / Log In
1. Go to [https://app.supabase.com](https://app.supabase.com)
2. Sign in with GitHub or create an account
3. Click "New Project"

### Step 2: Create Project
- **Project Name**: `sourcentral` (or your choice)
- **Database Password**: Create a strong password and save it
- **Region**: Choose closest to your users (e.g., `us-east-1` for North America)
- Click "Create new project"

### Step 3: Wait for Setup
- Project setup takes 1-2 minutes
- You'll see a success message when ready

---

## 2. Get API Credentials

### Access Your Credentials
1. Go to Project Settings (bottom left) → API
2. Copy these values and add to `.env.local`:

```env
NEXT_PUBLIC_SUPABASE_URL=<Your Project URL>
NEXT_PUBLIC_SUPABASE_ANON_KEY=<Your Anon Key>
```

Example:
```env
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## 3. Create Database Tables

### Option A: SQL Editor (Recommended)

1. Go to SQL Editor in Supabase dashboard
2. Click "New Query"
3. Copy and paste the schema below
4. Click "Run"

### Schema SQL

```sql
-- USERS TABLE
CREATE TABLE IF NOT EXISTS users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  role TEXT CHECK (role IN ('buyer', 'supplier')) NOT NULL,
  company_name TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- PRODUCT INTELLIGENCE TABLE (Global Market Data)
CREATE TABLE IF NOT EXISTS product_intelligence (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  hs_code TEXT NOT NULL UNIQUE,
  product_name TEXT NOT NULL,
  raw_materials TEXT[] NOT NULL,
  market_cap_billion FLOAT,
  top_exporter TEXT,
  top_importer TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- SUPPLIERS TABLE
CREATE TABLE IF NOT EXISTS suppliers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  business_name TEXT NOT NULL,
  location TEXT NOT NULL,
  verified BOOLEAN DEFAULT FALSE,
  products_dealt TEXT[] NOT NULL,
  rating FLOAT DEFAULT 0,
  employee_count TEXT,
  certifications TEXT[] DEFAULT ARRAY[]::TEXT[],
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- NEGOTIATION RULES TABLE
CREATE TABLE IF NOT EXISTS negotiation_rules (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  supplier_id UUID REFERENCES suppliers(id) ON DELETE CASCADE NOT NULL,
  product_keyword TEXT NOT NULL,
  min_quantity INT NOT NULL,
  max_quantity INT NOT NULL,
  min_price FLOAT NOT NULL,
  target_price FLOAT NOT NULL,
  auto_reject_price FLOAT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- RFQ CONVERSATIONS TABLE
CREATE TABLE IF NOT EXISTS rfq_conversations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  buyer_id UUID REFERENCES users(id) ON DELETE CASCADE NOT NULL,
  supplier_id UUID REFERENCES suppliers(id) ON DELETE CASCADE NOT NULL,
  product_context TEXT,
  status TEXT CHECK (status IN ('ai_handling', 'escalated_to_human', 'closed')) NOT NULL DEFAULT 'ai_handling',
  messages JSONB NOT NULL DEFAULT '[]'::JSONB,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT TIMEZONE('utc'::text, NOW()) NOT NULL
);

-- INDEXES FOR PERFORMANCE
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_product_hs_code ON product_intelligence(hs_code);
CREATE INDEX IF NOT EXISTS idx_suppliers_user_id ON suppliers(user_id);
CREATE INDEX IF NOT EXISTS idx_suppliers_verified ON suppliers(verified);
CREATE INDEX IF NOT EXISTS idx_negotiation_rules_supplier ON negotiation_rules(supplier_id);
CREATE INDEX IF NOT EXISTS idx_rfq_buyer_id ON rfq_conversations(buyer_id);
CREATE INDEX IF NOT EXISTS idx_rfq_supplier_id ON rfq_conversations(supplier_id);
CREATE INDEX IF NOT EXISTS idx_rfq_status ON rfq_conversations(status);
```

---

## 4. Set Up Authentication

### Enable Auth Providers

1. Go to **Authentication** → **Providers**
2. Enable **Email**:
   - Click "Email"
   - Toggle "Enable Email Signup"
   - Save

3. Enable **Google OAuth** (Optional):
   - Click "Google"
   - You'll need Google Cloud credentials
   - Follow setup instructions

### Email Configuration

1. Go to **Authentication** → **Email Templates**
2. Customize templates if needed (pre-configured by default)

---

## 5. Seed Sample Data (Optional)

To populate mock data into your database:

### Option A: Manual SQL Insert

1. Go to SQL Editor
2. Create a new query
3. Copy and paste sample data inserts (see below)
4. Run

### Sample Data Insert (Cotton Shirts Example)

```sql
-- Insert sample product
INSERT INTO product_intelligence (hs_code, product_name, raw_materials, market_cap_billion, top_exporter, top_importer)
VALUES (
  '6205.20.00',
  'Cotton Shirts',
  ARRAY['Cotton Yarn', 'Buttons', 'Thread', 'Dyes'],
  23.5,
  'Vietnam',
  'USA'
) ON CONFLICT (hs_code) DO NOTHING;

-- Insert sample supplier (after creating a user)
INSERT INTO suppliers (user_id, business_name, location, verified, products_dealt, rating, certifications)
VALUES (
  '00000000-0000-0000-0000-000000000001', -- Replace with actual user UUID
  'Rajesh Textiles Ltd',
  'Tiruppur, Tamil Nadu',
  TRUE,
  ARRAY['Cotton Shirts', 'Denim Jeans'],
  4.7,
  ARRAY['GOTS', 'OEKO-TEX']
);
```

---

## 6. Row Level Security (RLS) - Production Setup

### Important: Enable RLS for Security

1. Go to **Authentication** → **Policies**
2. For each table, create policies:

#### Example Policy for Users Table

```sql
-- Users can view their own profile
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  USING (auth.uid() = id);

-- Users can update their own profile
CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  USING (auth.uid() = id);
```

#### Example Policy for Suppliers Table

```sql
-- Public can view verified suppliers
CREATE POLICY "Public can view verified suppliers"
  ON suppliers FOR SELECT
  USING (verified = true);

-- Suppliers can view their own profile
CREATE POLICY "Suppliers can view own profile"
  ON suppliers FOR SELECT
  USING (auth.uid() = user_id);

-- Suppliers can update own profile
CREATE POLICY "Suppliers can update own profile"
  ON suppliers FOR UPDATE
  USING (auth.uid() = user_id);
```

---

## 7. Test Connection

### From SourceCentral App

1. Update `.env.local` with your credentials
2. Restart development server: `npm run dev`
3. Check browser console for any auth errors

### Test Query (Run in Browser Console)

```javascript
import { createClient } from '@supabase/supabase-js'

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
)

// Test getting all products
const { data, error } = await supabase
  .from('product_intelligence')
  .select('*')

console.log('Products:', data)
if (error) console.error('Error:', error)
```

---

## 8. Backup & Restore

### Automated Backups
- Supabase automatically backs up your database
- Go to **Settings** → **Backups** to see backup history
- You can restore from any backup

### Manual Export
1. Go to **SQL Editor**
2. Click "Save" to export queries
3. Download as SQL file

---

## 9. Environment Variables Checklist

- [ ] `NEXT_PUBLIC_SUPABASE_URL` - Added to `.env.local`
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Added to `.env.local`
- [ ] Tables created and verified
- [ ] Authentication enabled
- [ ] (Optional) Sample data seeded
- [ ] (Production) RLS policies configured

---

## 10. Troubleshooting

### Connection Issues
- Verify URL format: `https://projectid.supabase.co`
- Check API key is not expired
- Ensure `.env.local` is in root directory

### Authentication Issues
- Make sure email provider is enabled
- Check email domain whitelist (if configured)
- Verify redirect URLs are correct

### Database Issues
- Check table names match exactly (case-sensitive)
- Verify column names in your queries
- Check RLS policies aren't blocking access

### Need Help?
- Supabase Docs: https://supabase.com/docs
- Supabase Discord: https://discord.supabase.com
- GitHub Issues: Create an issue in this repo

---

## Next Steps

1. ✅ Create Supabase project
2. ✅ Get API credentials
3. ✅ Create database tables
4. ✅ Update `.env.local`
5. ⭐ (Phase 2) Implement Supabase auth in app
6. ⭐ (Phase 3) Connect chat interface to database
7. ⭐ (Phase 4) Deploy to production

---

**Status**: Setup complete when `.env.local` is updated and development server runs without errors.
