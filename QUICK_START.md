# SourceCentral - Quick Reference Guide

## 🚀 Start Here

### Running the App
```bash
cd /Users/naveenkumar/Desktop/sourcentral
npm run dev
# Visit: http://localhost:3000
```

### Build for Production
```bash
npm run build
npm start
```

---

## 📁 Key Files at a Glance

| File | Purpose |
|------|---------|
| `src/app/page.tsx` | Landing page |
| `src/app/login/page.tsx` | Login form |
| `src/app/signup/page.tsx` | Signup form |
| `src/lib/mockData.ts` | Mock products & suppliers |
| `.env.local` | Environment variables |
| `README.md` | Project overview |

---

## 🔧 Environment Setup

### Create `.env.local`
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
OPENAI_API_KEY=sk-your-key
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### Get Credentials
1. **Supabase**: https://app.supabase.com → Settings → API
2. **OpenAI**: https://platform.openai.com/api-keys

---

## 📚 Documentation

- **Getting Started**: See README.md
- **Phase 1 Details**: PHASE1_SUMMARY.md
- **Database Setup**: SUPABASE_SETUP.md
- **Phase 2 Roadmap**: PHASE2_GUIDE.md
- **Final Report**: COMPLETION_REPORT.md

---

## 🎨 Landing Page Sections

1. **Header** - Navigation & auth buttons
2. **Hero** - Main value proposition
3. **Features** - 6 key features
4. **How It Works** - 5-step process
5. **For Suppliers** - Supplier benefits
6. **Footer** - Links & social

---

## 🔑 Key Features Built

### ✅ Phase 1 Complete
- Landing page (responsive)
- Login/signup pages
- Mock data (10 products, 20 suppliers)
- Database type definitions
- Supabase clients

### ⭐ Phase 2 Coming
- Chat interface
- AI market intelligence
- Supplier discovery
- Rich UI components

---

## 📊 Mock Data Quick Access

### Get All Products
```javascript
import { getAllProducts } from '@/lib/mockData'
const products = getAllProducts()
```

### Find Product by Name
```javascript
import { findProductByName } from '@/lib/mockData'
const product = findProductByName('cotton shirts')
```

### Find Suppliers
```javascript
import { findSuppliersByProduct } from '@/lib/mockData'
const suppliers = findSuppliersByProduct('textiles')
```

---

## 🧩 Component Hierarchy

```
App (page.tsx)
├── Header (navigation)
├── HeroSection
├── FeaturesSection
├── HowItWorksSection
├── ForSuppliersSection
└── Footer
```

---

## 🎯 Common Tasks

### Add a New Page
1. Create `src/app/[name]/page.tsx`
2. Export default component
3. Add to Header navigation if needed

### Add a UI Component
```bash
npx shadcn@latest add [component-name] -y
```

### Run TypeScript Check
```bash
npx tsc --noEmit
```

### Format Code
```bash
npx prettier --write .
```

---

## 🚀 Deployment

### Deploy to Vercel
1. Push to GitHub
2. Visit https://vercel.com/new
3. Select repository
4. Add environment variables
5. Deploy

### Environment Variables on Vercel
- Go to Project Settings → Environment Variables
- Add all variables from `.env.local`
- Redeploy

---

## 📞 Useful Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Run linter
npm run lint

# Build and test
npm run build && npm run lint
```

---

## 🐛 Troubleshooting

### Dev Server Won't Start
- Check port 3000 is free: `lsof -i :3000`
- Clear cache: `rm -rf .next`
- Reinstall: `rm -rf node_modules && npm install`

### Build Errors
- Check TypeScript: `npx tsc --noEmit`
- Review error messages carefully
- Ensure all imports are correct

### Environment Variables Not Loading
- Ensure file is named exactly `.env.local`
- Restart dev server after changes
- Check all variable names

---

## 💡 Tips & Tricks

### Use Mock Data in Development
```typescript
import { getAllSuppliers, getAllProducts } from '@/lib/mockData'

// In your component
const suppliers = getAllSuppliers().slice(0, 5)
```

### Create Responsive Breakpoints
```tsx
// Mobile first
<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
```

### Add Tailwind Utilities
Edit `tailwind.config.ts` to extend configuration

### Debug React Components
Use React DevTools browser extension

---

## 📈 Performance Tips

- Images: Use `next/image` component
- Fonts: Use `next/font` for optimization
- Code splitting: Automatic with dynamic imports
- CSS: Tailwind purges unused classes

---

## 🎓 Learning Resources

- **Next.js**: https://nextjs.org/learn
- **React**: https://react.dev/learn
- **TypeScript**: https://www.typescriptlang.org/docs/
- **Tailwind**: https://tailwindcss.com/docs
- **Vercel**: https://vercel.com/docs

---

## 📋 Next Steps

1. ✅ **Explore the app** at http://localhost:3000
2. ⭐ **Set up Supabase** (see SUPABASE_SETUP.md)
3. ⭐ **Add OpenAI API key**
4. ⭐ **Begin Phase 2** (see PHASE2_GUIDE.md)

---

## 💬 Questions?

- Check documentation files in root directory
- Review code comments in component files
- Check Next.js official docs
- Look at PHASE2_GUIDE.md for integration help

---

**Happy coding! 🚀**
