Deploying SourceCentral to Vercel

Option A — Deploy via GitHub + Vercel (recommended)
1. Create a GitHub repository and push the project:

```bash
git init
git add .
git commit -m "Initial SourceCentral"
# create a repo on GitHub then:
git remote add origin git@github.com:<your-username>/sourcecentral.git
git branch -M main
git push -u origin main
```

2. Sign into https://vercel.com and "Import Project" from GitHub. Select the `sourcecentral` repo.
3. Vercel will auto-detect Next.js. Set any environment variables if needed, then Deploy.

Option B — Deploy from local using Vercel CLI
1. Install Vercel CLI:

```bash
npm i -g vercel
```

2. From project root run:

```bash
vercel login
vercel --prod
```

3. Follow the interactive prompts to connect or create a Vercel project.

Notes & Tips
- Build command: `npm run build` (Vercel uses this by default for Next.js)
- Output directory: handled by Next.js integration
- If you want me to trigger a deployment from here, provide either:
  - A GitHub repository URL with a deploy key or
  - A Vercel token (not recommended to paste in chat) and confirm you consent.

If you'd like, I can walk through the GitHub + Vercel setup step-by-step while you do the clicks, or I can prepare a PR/branch and give exact commands to push.