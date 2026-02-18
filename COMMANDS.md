# SourceCentral Development Commands

## Quick Start

### 1. Start Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.
- Hot reload enabled - changes reflect immediately
- Dev server will stay running

### 2. Build for Production
```bash
npm run build
```
Creates optimized production build in `.next` folder.

### 3. Run Production Build
```bash
npm run start
```
Runs the production-built app locally (after `npm run build`).

### 4. Type Check
```bash
npm run type-check
```
Runs TypeScript type checking to catch errors.

### 5. Lint Code
```bash
npm run lint
```
Checks code quality with ESLint.

---

## Testing the Authentication Flow

### Test Signup → Dashboard Flow:
1. Go to [http://localhost:3000](http://localhost:3000)
2. Click **"Start Sourcing Now"** or **"Become a Supplier"**
3. Fill in the form:
   - **Role**: Choose "Buyer" or "Supplier" (determines userRole)
   - **Company Name**: Enter any company name (saved to localStorage)
   - **Email**: Enter any email (e.g., `test@company.com`)
   - **Password**: Enter at least 6 characters
   - **Confirm Password**: Must match password
4. Click **"Create Account"**
   - ✅ Form validates instantly
   - ✅ Data saves to localStorage
   - ✅ Auto-redirects to `/dashboard` after 1.5s
5. Dashboard shows:
   - Welcome greeting with user email
   - Search interface
   - Recent searches
   - Quick actions
   - Stats display
   - **Logout** button clears localStorage

### Test Login → Dashboard Flow:
1. Click **"Logout"** on dashboard (clears localStorage)
2. Go to [http://localhost:3000/login](http://localhost:3000/login)
3. Enter same email and password from signup
4. Click **"Log In"**
   - ✅ Form validates instantly
   - ✅ Data saves to localStorage
   - ✅ Auto-redirects to `/dashboard` after 1.5s

### Test Session Persistence:
1. After login, refresh the page
2. Dashboard remains accessible because email is in localStorage
3. Logout by clicking the logout button

---

## Design System

### Color Palette (Nature-Tech Minimalist)
- **Primary**: Deep Forest Green (`#0F3D39`)
- **Secondary**: Muted Sage (`#4A6C6F`)
- **Background**: Warm Cream (`#FDFCF8`), Soft Sand (`#F3F1E6`)
- **Text**: Charcoal Headings (`#1A1A1A`), Slate Body (`#4B5563`)
- **Success**: Emerald (`#10B981`)

### Components Using New Design
- ✅ **Header**: Forest green gradient, Framer Motion animations
- ✅ **HeroSection**: Interactive chat demo with typing animation
- ✅ **Login Page**: New color scheme, motion effects, localStorage integration
- ✅ **Signup Page**: Role selector, motion effects, localStorage integration
- ✅ **Dashboard**: Glassmorphism cards, animated stats, logout functionality

---

## File Structure

```
src/
├── app/
│   ├── page.tsx           → Landing page
│   ├── login/
│   │   └── page.tsx       → Login form with localStorage
│   ├── signup/
│   │   └── page.tsx       → Signup form with localStorage
│   ├── dashboard/
│   │   └── page.tsx       → Post-login dashboard (NEW)
│   ├── layout.tsx         → Root layout
│   └── globals.css        → Tailwind config + color theme
├── components/
│   ├── Header.tsx         → Navigation (redesigned)
│   ├── HeroSection.tsx    → Hero with chat demo (redesigned)
│   ├── FeaturesSection.tsx
│   ├── HowItWorksSection.tsx
│   ├── ForSuppliersSection.tsx
│   └── Footer.tsx
├── lib/
│   ├── mockData.ts        → 10 products, 20 suppliers
│   └── supabase/          → Supabase configuration
└── types/
    └── database.ts        → TypeScript type definitions
```

---

## Debugging

### Enable TypeScript Strict Mode
In `tsconfig.json`, strict mode helps catch errors during development:
```json
{
  "compilerOptions": {
    "strict": true
  }
}
```

### Check Browser Console
- Open DevTools (F12)
- Check Console tab for errors
- localStorage is visible in Application → Storage → Local Storage

### Monitor Redirects
Watch network tab when submitting forms - you should see:
1. Form submission
2. 1-1.5 second delay
3. Navigation to `/dashboard`

### Test on Different Screen Sizes
- Mobile: 375px width
- Tablet: 768px width
- Desktop: 1024px+ width
- All components are fully responsive

---

## Environment Variables

Create `.env.local` in the project root:
```
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key
```

(Currently using localStorage as temporary auth - Supabase integration ready for Phase 2)

---

## Next Steps (Phase 2)

- [ ] Integrate Vercel AI SDK for chat interface
- [ ] Add OpenAI GPT-4o connection
- [ ] Create `/chat` page with streaming
- [ ] Implement market intelligence tools
- [ ] Add supplier discovery component
- [ ] Build negotiation simulator
- [ ] Connect Supabase backend for persistence

---

## Performance Tips

1. **Build Size**: Currently ~700KB (optimized with Tailwind CSS v4)
2. **Load Time**: ~1-2s on 4G network
3. **First Paint**: Optimized with Framer Motion
4. **Images**: Using Next.js Image component (add images to public/)

---

## Troubleshooting

### Port 3000 Already In Use
```bash
# Kill process on port 3000 (Mac/Linux)
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### Clear Node Modules
```bash
rm -rf node_modules
npm install
npm run dev
```

### Clear Next.js Cache
```bash
rm -rf .next
npm run dev
```

---

**Last Updated**: After HeroSection redesign, login/signup auth flow, and dashboard creation.
