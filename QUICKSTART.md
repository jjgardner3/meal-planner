# Quick Start Guide

## Local Development

```bash
# Install dependencies (first time only)
npm install

# Start development server
npm start

# Your app opens at http://localhost:3000
# Changes auto-reload as you edit
```

---

## Deploy to Netlify

### Option 1: GitHub Auto-Deploy (Recommended)

1. Create a free GitHub account if you don't have one
2. Create a new repository called `meal-planner`
3. Push this folder to GitHub:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/meal-planner.git
   git push -u origin main
   ```
4. Go to [netlify.com](https://netlify.com) and sign in with GitHub
5. Click "New site from Git" → Select your repo
6. Deploy settings should auto-populate. Just click "Deploy site"
7. Your site is live! You'll get a URL

**Every time you push to GitHub, Netlify auto-deploys**

### Option 2: Netlify CLI (Direct Deploy)

```bash
# Install Netlify CLI globally (one time)
npm install -g netlify-cli

# Build the app
npm run build

# Deploy to production
netlify deploy --prod --dir=build
```

---

## Weekly Workflow

Every Sunday:

1. **Edit the meal plan**
   - Open `src/App.jsx`
   - Update `TONIGHT`, `BREAKFASTS`, `LUNCHES`, `DINNERS`, `SHOPPING`, `COOK_STEPS`, `DAY_MAP`
   - Keep the UI structure and styling the same

2. **Test locally**
   ```bash
   npm start
   # Verify all tabs work correctly
   # Check shopping list quantities
   # Make sure portions are accurate
   ```

3. **Deploy**
   - If using GitHub: `git add . && git commit -m "Week of April 26" && git push`
   - If using Netlify CLI: `npm run build && netlify deploy --prod --dir=build`

4. **Share the URL** with Shana

---

## Troubleshooting

**"npm: command not found"**
- Install Node.js from [nodejs.org](https://nodejs.org)
- Download the LTS version

**"Port 3000 is already in use"**
```bash
# Use a different port
npm start -- --port 3001
```

**App looks broken after editing**
- Check the browser console (F12 → Console tab) for error messages
- Make sure you didn't break the JavaScript syntax
- Compare your edits to the original structure

**Deployment failed**
- Run `npm run build` locally to check for build errors
- Make sure all imports are correct
- Check the Netlify deploy logs for details

---

## Questions?

Refer to the README.md for more details on file structure and what to edit each week.
