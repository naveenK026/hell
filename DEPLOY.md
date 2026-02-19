Deployment instructions — SourceCentral

Option A — Vercel (recommended)
1. Create a GitHub repository and push this project.
2. Sign in to https://vercel.com and import the GitHub repo.
3. Vercel will detect Next.js and deploy automatically. You can set environment variables in the Vercel dashboard if needed.

Commands:
```bash
# from project root
git init
git add .
git commit -m "Add SourceCentral site"
# create repo on GitHub and then
git remote add origin git@github.com:<your-org>/<repo>.git
git push -u origin main
```

Option B — Netlify
1. Create a GitHub repo and push the project.
2. Sign in to https://app.netlify.com and connect the repo.
3. Set build command: `npm run build` and publish directory: `.next` (or use Next.js build + adapter; Vercel is easier).

Option C — Temporary share (no account)
- I can deploy a temporary preview if you provide a Vercel token or connect your GitHub account to me (not recommended to share secrets here). Alternatively, I can provide a step-by-step walk-through and do the deploy with your access.

What I can do next if you want:
- Deploy to Vercel using your GitHub repo (I can push a branch and trigger deployment) — you'll need to grant access.
- Create a Git remote for you and prepare a CI config file.

Tell me which option you prefer and whether you want me to proceed with a deployment (I'll need either GitHub access or a Vercel token).