# Meal Planner — Jimmy & Shana

A weekly meal planning app for two people with full recipes, shopping lists, and cooking guides.

## Deployment to Netlify

### First-time setup:

1. **Create a GitHub repo** (if you don't have one):
   ```bash
   git init
   git add .
   git commit -m "Initial meal planner setup"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/meal-planner.git
   git push -u origin main
   ```

2. **Connect to Netlify**:
   - Go to [netlify.com](https://netlify.com)
   - Click "New site from Git"
   - Select your GitHub repo
   - Build command: `npm run build`
   - Publish directory: `build`
   - Click "Deploy"

3. **Your site is live!** You'll get a URL like `https://meal-planner-xyz.netlify.app`

---

## Updating for a new week

Every Sunday, to deploy a new week's meal plan:

### 1. Create a new meal plan file
Keep the existing structure but update the recipe data:
- Edit `src/App.jsx` with new meals, ingredients, portions
- Keep the same component structure (breakdowns, shopping list, cook guide)

### 2. Test locally
```bash
npm start
# App opens at http://localhost:3000
# Test all tabs: Overview, Week Plan, Recipes, Shopping, Cook Guide
```

### 3. Deploy to production
```bash
npm run build
npm run deploy
# or just push to GitHub and Netlify auto-deploys
```

---

## File structure

```
meal-planner/
├── public/
│   └── index.html          # HTML template
├── src/
│   ├── App.jsx             # Main React component (edit this each week)
│   └── index.js            # Entry point
├── package.json            # Dependencies & scripts
├── netlify.toml            # Netlify configuration
└── README.md               # This file
```

---

## Weekly update checklist

- [ ] Update all meal names and ingredients in `src/App.jsx`
- [ ] Adjust calorie/protein targets if needed
- [ ] Update shopping list quantities
- [ ] Verify all exclusions (no pork, no apples, no cottage cheese, no mushrooms, no olives)
- [ ] Test locally with `npm start`
- [ ] Deploy with `npm run deploy` or push to GitHub
- [ ] Share the URL with Shana

---

## Key data to update each week

In `src/App.jsx`, these are the main sections you'll edit:

1. **FULL_DAYS** — Day names (usually Sunday–Saturday)
2. **TONIGHT** — Tonight's dinner (if applicable)
3. **BREAKFASTS** — Breakfast options
4. **LUNCHES** — Lunch recipes (3 varieties)
5. **DINNERS** — Dinner recipes (5 varieties)
6. **DAY_MAP** — Maps each day to its breakfast, lunch, dinner
7. **SHOPPING** — Full shopping list by category
8. **COOK_STEPS** — Sunday prep timeline

Keep everything else (UI structure, styling, functionality) the same.

---

## Notes

- The app is fully responsive and works on desktop, tablet, and mobile
- All portions are clearly scaled for Jimmy and Shana
- Shopping list and cook guide are automatically generated from the data
- No backend needed — it's a static React app
- Deploys are instant once pushed to GitHub or run `npm run deploy`
