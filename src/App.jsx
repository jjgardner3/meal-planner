import { useState } from "react";

const FULL_DAYS = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];

const TONIGHT = {
  name: "Seared scallops with lemon butter & roasted green beans",
  note: "Sunday 4/26 — 15 min from scratch, no prep needed tonight",
  ingredients: [
    "1 lb large sea scallops",
    "3 tbsp butter",
    "4 garlic cloves, minced",
    "Juice of 2 lemons",
    "1.5 lbs green beans, trimmed",
    "2 tbsp olive oil",
    "Fresh thyme sprigs",
    "Salt and pepper",
    "Red pepper flakes (optional)",
  ],
  steps: [
    "Pat scallops completely dry with paper towels. Season with salt and pepper.",
    "Toss green beans with 1 tbsp olive oil, salt, pepper. Roast in oven at 400°F for 12 min.",
    "Heat 1.5 tbsp butter in a large skillet over medium-high until foamy. Add half the scallops in a single layer.",
    "Sear 2 min per side until golden. Do not move them. Transfer to a plate. Repeat with remaining butter and scallops.",
    "Add minced garlic to the pan. Cook 30 sec until fragrant.",
    "Add lemon juice and thyme. Let it sizzle 1 min.",
    "Return scallops to the pan for 30 sec to coat.",
    "Serve scallops with lemon butter sauce alongside roasted green beans.",
  ],
  cal_jimmy: 520, prot_jimmy: "52g",
  cal_shana: 380, prot_shana: "38g",
};



const BREAKFASTS = {
  light_eggs: {
    name: "Soft scrambled eggs with toast",
    time: "5 min",
    ingredients_jimmy: [
      "2 whole eggs + 1 egg white",
      "1 tsp butter",
      "1 slice whole grain toast",
      "½ avocado, sliced",
      "Salt, pepper, hot sauce",
    ],
    ingredients_shana: [
      "2 whole eggs + 1 egg white",
      "1 tsp butter",
      "1 slice whole grain toast",
      "⅓ avocado, sliced",
      "Salt, pepper, hot sauce",
    ],
    steps: [
      "Heat butter in a non-stick pan over low heat.",
      "Whisk eggs with salt and pepper. Pour in.",
      "Stir gently and slowly — cook 3–4 min until just set but still soft.",
      "Toast bread. Plate eggs alongside.",
      "Top with sliced avocado. Add hot sauce if desired.",
    ],
    cal_jimmy: 320, prot_jimmy: "22g", carbs_jimmy: "20g",
    cal_shana: 280, prot_shana: "18g", carbs_shana: "20g",
    note: "Light portion for Jimmy. Don't force volume.",
    tip: "Cook low and slow — the eggs are better soft than firm."
  },
  yogurt_berries: {
    name: "Greek yogurt with berries & hemp seeds",
    time: "2 min",
    ingredients_jimmy: [
      "1.5 cups plain full-fat Greek yogurt",
      "⅓ cup mixed berries",
      "2 tbsp hemp seeds",
      "½ tsp honey (optional)",
    ],
    ingredients_shana: [
      "1.25 cups plain full-fat Greek yogurt",
      "¼ cup mixed berries",
      "1.5 tbsp hemp seeds",
      "¼ tsp honey (optional)",
    ],
    steps: [
      "Spoon yogurt into a bowl.",
      "Top with berries and hemp seeds.",
      "Drizzle with honey if desired.",
    ],
    cal_jimmy: 300, prot_jimmy: "28g", carbs_jimmy: "20g",
    cal_shana: 250, prot_shana: "22g", carbs_shana: "16g",
    note: "Very light. Protein comes from lunch & dinner.",
    tip: "Full-fat yogurt is more satiating than low-fat."
  },
};

const LUNCHES = {
  turkey_chickpea_bowl: {
    name: "Seasoned turkey & chickpea bowl with roasted veg",
    time: "5 min — assembled from Sunday prep",
    ingredients_jimmy: [
      "5 oz cooked ground turkey (warm)",
      "¾ cup roasted chickpeas (crispy)",
      "1 cup roasted zucchini & red pepper",
      "½ cup brown rice (workout day) or skip (rest day)",
      "2 tbsp tahini drizzle",
      "Fresh spinach handful",
    ],
    ingredients_shana: [
      "3.5 oz cooked ground turkey (warm)",
      "½ cup roasted chickpeas (crispy)",
      "¾ cup roasted zucchini & red pepper",
      "⅓ cup brown rice (workout day) or skip (rest day)",
      "1.5 tbsp tahini drizzle",
      "Spinach handful",
    ],
    steps: [
      "Pull labeled container from fridge.",
      "Microwave turkey 60 sec to warm.",
      "Layer in bowl: rice (if workout day), turkey, chickpeas, roasted veg, spinach.",
      "Drizzle tahini over top.",
      "Toss and eat.",
    ],
    cal_jimmy: 540, prot_jimmy: "36g",
    cal_shana: 390, prot_shana: "25g",
    tip: "Mon, Wed, Fri. Chickpeas provide fiber & plant protein.",
  },
  chicken_white_bean_salad: {
    name: "Warm chicken & white bean salad with lemon vinaigrette",
    time: "5 min — assembled from Sunday prep",
    ingredients_jimmy: [
      "5 oz shredded roasted chicken (warm)",
      "¾ cup white beans (warm or cold)",
      "3 cups mixed greens",
      "½ cup roasted red peppers",
      "½ cup cucumber, diced",
      "¼ cup cherry tomatoes, halved",
      "2 tbsp lemon vinaigrette",
      "1 tbsp pepitas",
    ],
    ingredients_shana: [
      "3.5 oz shredded roasted chicken (warm)",
      "½ cup white beans (warm or cold)",
      "2.25 cups mixed greens",
      "⅓ cup roasted red peppers",
      "⅓ cup cucumber, diced",
      "3 tbsp cherry tomatoes, halved",
      "1.5 tbsp lemon vinaigrette",
      "2 tsp pepitas",
    ],
    steps: [
      "Warm chicken and beans together 60 sec in microwave.",
      "Toss warm ingredients with greens in a bowl.",
      "Top with roasted peppers, cucumber, tomatoes.",
      "Drizzle with lemon vinaigrette.",
      "Sprinkle pepitas.",
    ],
    cal_jimmy: 480, prot_jimmy: "40g",
    cal_shana: 340, prot_shana: "28g",
    tip: "Tue, Thu, Sat. White beans + chicken = complete protein.",
  },
};

const DINNERS = {
  chicken_roast: {
    name: "Herb-roasted chicken breast with roasted broccoli & cauliflower",
    days: "Mon & Tue",
    time: "25 min — seasoned Sunday, roasted fresh",
    ingredients_jimmy: [
      "6 oz boneless chicken breast",
      "1.5 tbsp olive oil",
      "2 garlic cloves, minced",
      "1 tsp fresh thyme (or ½ tsp dried)",
      "Zest of ½ lemon · juice of ¼ lemon",
      "2.5 cups broccoli florets",
      "1.5 cups cauliflower florets",
      "Salt and pepper",
    ],
    ingredients_shana: [
      "5 oz boneless chicken breast",
      "1 tbsp olive oil",
      "1.5 garlic cloves, minced",
      "¾ tsp fresh thyme",
      "Zest of ⅓ lemon · juice of ⅙ lemon",
      "2 cups broccoli florets",
      "1 cup cauliflower florets",
      "Salt and pepper",
    ],
    steps: [
      "Preheat oven to 425°F.",
      "Pat chicken dry. Season with salt, pepper, garlic, thyme, lemon zest.",
      "Toss broccoli and cauliflower with olive oil, salt, pepper on two sheet pans.",
      "Place chicken on one pan with a light drizzle of oil.",
      "Roast all 25 min until chicken reaches 165°F internal and veg is caramelized.",
      "Squeeze fresh lemon juice over everything.",
      "Serve immediately.",
    ],
    cal_jimmy: 480, prot_jimmy: "48g",
    cal_shana: 340, prot_shana: "34g",
    tip: "Simple, clean, restaurant-quality. Veg pre-cut Sunday makes weeknight easy.",
  },
  turkey_tomato_chickpea: {
    name: "Turkey, tomato & chickpea pasta-style bowl (no pasta)",
    days: "Wed",
    time: "20 min — fresh cook",
    ingredients_jimmy: [
      "5 oz lean ground turkey",
      "¾ can (15 oz) chickpeas, drained",
      "1 can (14 oz) diced tomatoes",
      "3 garlic cloves, minced",
      "2 tbsp olive oil",
      "1 tsp dried oregano",
      "½ tsp smoked paprika",
      "¼ tsp red pepper flakes",
      "2 cups zucchini noodles or 1 cup roasted zucchini chunks",
      "Juice of ½ lemon",
      "Fresh basil (optional)",
      "Salt and pepper",
    ],
    ingredients_shana: [
      "3.5 oz lean ground turkey",
      "½ cup chickpeas, drained",
      "¾ can (14 oz) diced tomatoes",
      "2 garlic cloves, minced",
      "1.5 tbsp olive oil",
      "¾ tsp dried oregano",
      "⅜ tsp smoked paprika",
      "⅛ tsp red pepper flakes",
      "1.5 cups zucchini noodles or ¾ cup roasted zucchini chunks",
      "Juice of ⅓ lemon",
      "Fresh basil (optional)",
      "Salt and pepper",
    ],
    steps: [
      "Heat oil in a large skillet over medium-high.",
      "Add minced garlic. Cook 30 sec until fragrant.",
      "Add ground turkey. Break apart and brown, 4–5 min.",
      "Add diced tomatoes, chickpeas, oregano, paprika, red pepper flakes.",
      "Simmer 8–10 min, stirring occasionally.",
      "Add zucchini noodles. Stir and cook 2 min until just tender.",
      "Finish with lemon juice. Season with salt and pepper.",
      "Top with fresh basil if desired.",
    ],
    cal_jimmy: 520, prot_jimmy: "42g",
    cal_shana: 380, prot_shana: "29g",
    tip: "Zucchini noodles = low carb, high volume. Chickpeas add fiber & protein.",
  },
  fish_asparagus: {
    name: "Pan-seared cod with lemon-dill butter & roasted asparagus",
    days: "Thu",
    time: "15 min",
    ingredients_jimmy: [
      "6 oz cod or halibut fillet",
      "1.5 tbsp butter",
      "1.5 tbsp olive oil",
      "3 garlic cloves, minced",
      "1.5 tsp fresh dill (or ¾ tsp dried)",
      "Juice of 1 lemon",
      "2 bunches asparagus, trimmed",
      "Salt and pepper",
    ],
    ingredients_shana: [
      "5 oz cod or halibut fillet",
      "1 tbsp butter",
      "1 tbsp olive oil",
      "2 garlic cloves, minced",
      "1 tsp fresh dill",
      "Juice of ¾ lemon",
      "1.5 bunches asparagus, trimmed",
      "Salt and pepper",
    ],
    steps: [
      "Preheat oven to 400°F.",
      "Toss asparagus with ½ tbsp olive oil, salt, pepper. Roast on a sheet pan 12–14 min.",
      "Pat fish completely dry. Season with salt, pepper, dill.",
      "Heat butter and oil in a skillet over medium-high.",
      "Add fish. Sear 3–4 min per side until opaque.",
      "Add minced garlic to the pan. Cook 30 sec.",
      "Pour in lemon juice. Let it sizzle 30 sec.",
      "Serve fish with lemon-dill pan sauce. Asparagus on the side.",
    ],
    cal_jimmy: 420, prot_jimmy: "44g",
    cal_shana: 300, prot_shana: "31g",
    tip: "Light, elegant, done in 15 min. Asparagus roasts alongside.",
  },
  turkey_veggie_stir_fry: {
    name: "Turkey & white bean stir-fry with broccoli & bell peppers",
    days: "Fri & Sat",
    time: "15 min — fresh cook",
    ingredients_jimmy: [
      "6 oz lean ground turkey",
      "¾ cup white beans, drained",
      "3 cups broccoli florets",
      "1.5 red bell peppers, sliced",
      "3 garlic cloves, minced",
      "1 tbsp fresh ginger, minced",
      "3 tbsp tamari",
      "1 tbsp rice vinegar",
      "1 tsp sesame oil",
      "1.5 tbsp avocado oil",
      "2 green onions, sliced",
      "Salt and pepper",
    ],
    ingredients_shana: [
      "4.5 oz lean ground turkey",
      "½ cup white beans, drained",
      "2 cups broccoli florets",
      "1 red bell pepper, sliced",
      "2 garlic cloves, minced",
      "¾ tbsp fresh ginger, minced",
      "2.25 tbsp tamari",
      "¾ tbsp rice vinegar",
      "¾ tsp sesame oil",
      "1 tbsp avocado oil",
      "1.5 green onions, sliced",
      "Salt and pepper",
    ],
    steps: [
      "Heat avocado oil in a large wok or skillet over HIGH heat until just smoking.",
      "Add turkey. Break apart, cook 4–5 min until browned. Transfer to a plate.",
      "Add more oil if needed. Add broccoli and bell pepper. Stir-fry 3–4 min until tender-crisp.",
      "Add minced garlic and ginger. Stir-fry 60 sec.",
      "Return turkey to the pan. Add white beans.",
      "Pour in tamari, rice vinegar, sesame oil. Toss to coat, 1 min.",
      "Finish with sliced green onions. Season with salt and pepper.",
      "Serve immediately.",
    ],
    cal_jimmy: 520, prot_jimmy: "46g",
    cal_shana: 380, prot_shana: "32g",
    tip: "High heat essential. Vegetables should be crisp. Beans add creaminess.",
  },
};

const TAHINI_DRIZZLE = {
  name: "Tahini drizzle (for bowl meals)",
  time: "1 min",
  ingredients: [
    "2 tbsp tahini",
    "½ lemon, juiced",
    "1 garlic clove, minced",
    "2 tbsp water (add slowly)",
    "Pinch of salt",
  ],
  steps: [
    "Whisk tahini, lemon juice, garlic, salt in a small bowl.",
    "Add water 1 tbsp at a time until pourable.",
    "Drizzle cold over bowls — never heat.",
  ],
  note: "Makes enough for 3 bowls.",
  tip: "Make fresh Sunday for bowl lunches.",
};

const DAY_MAP = {
  Sunday:   { b:"yogurt_berries", l:"chicken_white_bean_salad", d:"scallops_night" },
  Monday:   { b:"light_eggs", l:"turkey_chickpea_bowl", d:"chicken_roast" },
  Tuesday:  { b:"yogurt_berries", l:"chicken_white_bean_salad", d:"chicken_roast" },
  Wednesday: { b:"light_eggs", l:"turkey_chickpea_bowl", d:"turkey_tomato_chickpea" },
  Thursday: { b:"yogurt_berries", l:"chicken_white_bean_salad", d:"fish_asparagus" },
  Friday:   { b:"light_eggs", l:"turkey_chickpea_bowl", d:"turkey_veggie_stir_fry" },
  Saturday: { b:"yogurt_berries", l:"chicken_white_bean_salad", d:"turkey_veggie_stir_fry" }
};

const SHOPPING = [
  { cat:"Proteins (fresh)", items:[
    {n:"Large sea scallops",q:"1 lb"},
    {n:"Boneless chicken breasts",q:"2.5 lbs"},
    {n:"Ground turkey (93/7 lean)",q:"2 lbs"},
    {n:"Cod or halibut fillets",q:"12 oz"},
    {n:"Rotisserie chicken",q:"1 whole (for backup)"},
    {n:"Eggs (large)",q:"18–20"},
    {n:"Plain full-fat Greek yogurt",q:"48 oz"},
    {n:"Feta cheese (optional)",q:"¼ lb"},
  ]},
  { cat:"Produce (fresh)", items:[
    {n:"Green beans",q:"2 lbs"},
    {n:"Broccoli",q:"2 large heads"},
    {n:"Cauliflower",q:"1 large head"},
    {n:"Asparagus",q:"3 bunches"},
    {n:"Zucchini",q:"3 medium"},
    {n:"Red bell peppers",q:"3"},
    {n:"Yellow bell pepper",q:"1"},
    {n:"Red onion",q:"2 medium"},
    {n:"White onion",q:"1 large"},
    {n:"Baby spinach",q:"2 × 5 oz bags"},
    {n:"Mixed salad greens",q:"2 × 5 oz bags"},
    {n:"Cherry tomatoes",q:"1.5 pints"},
    {n:"Cucumber",q:"2 medium"},
    {n:"Carrots (optional, for snacks)",q:"3 medium"},
    {n:"Bananas",q:"4–5"},
    {n:"Mixed berries",q:"¾ lb"},
    {n:"Avocados",q:"2"},
    {n:"Lemon",q:"12"},
    {n:"Fresh garlic",q:"2 bulbs"},
    {n:"Fresh ginger",q:"1 small piece"},
    {n:"Fresh dill",q:"1 bunch"},
    {n:"Fresh thyme",q:"1 small bunch"},
  ]},
  { cat:"Pantry & grains", items:[
    {n:"Brown rice or white rice",q:"Check"},
    {n:"Rolled oats",q:"Check"},
    {n:"Whole grain bread",q:"1 loaf"},
    {n:"Canned chickpeas (15 oz)",q:"3 cans"},
    {n:"Canned white beans (15 oz)",q:"2 cans"},
    {n:"Canned diced tomatoes (14 oz)",q:"2 cans"},
    {n:"Low-sodium chicken broth",q:"32 oz"},
    {n:"Vegetable broth",q:"16 oz"},
    {n:"Dijon mustard",q:"Check"},
    {n:"Balsamic vinegar",q:"Check"},
    {n:"Red wine vinegar",q:"Check"},
    {n:"Lemon juice (or use fresh)",q:"Check"},
    {n:"Tamari or soy sauce",q:"Check"},
    {n:"Rice vinegar",q:"Check"},
    {n:"Sesame oil",q:"Check"},
    {n:"Tahini",q:"Check"},
    {n:"Almond butter",q:"Check"},
    {n:"Hemp seeds",q:"Check"},
    {n:"Pepitas",q:"Check"},
    {n:"Honey",q:"Check"},
    {n:"Protein powder",q:"Check"},
  ]},
  { cat:"Spices & condiments", items:[
    {n:"Smoked paprika",q:""},{n:"Ground cumin",q:""},{n:"Dried oregano",q:""},
    {n:"Dried thyme",q:""},{n:"Garlic powder",q:""},{n:"Onion powder",q:""},
    {n:"Dijon mustard",q:""},{n:"Hot sauce",q:""},{n:"Red pepper flakes",q:""},
    {n:"Avocado oil or neutral oil",q:""},{n:"Olive oil",q:""},{n:"Butter",q:"Check"},
  ]},
];

const COOK_STEPS = [
  { time:"0–15 min", title:"Start grains & setup", parallel:true, tasks:[
    "Start brown rice on lowest simmer if using — 45 min hands-off.",
    "Preheat oven to 425°F for roasting vegetables.",
    "Boil water for hard-boiled eggs (12 total).",
    "Pull all proteins from fridge. Set out and label containers.",
    "Wash and dry all produce.",
  ]},
  { time:"15–45 min", title:"Protein seasoning & roasting setup", parallel:true, tasks:[
    "Hard-boiled eggs: 12 min exactly in boiling water, then ice bath. Store unpeeled.",
    "Chicken breasts: pat dry, season with salt, pepper, garlic, thyme, lemon zest. Wrap individually. Refrigerate — roast fresh Mon & Tue.",
    "Rotisserie chicken: shred meat off the carcass. Store in a container. Use for Tue/Thu/Sat salads.",
    "Green beans for Sunday night: trim. Toss with olive oil, salt, pepper. Store in container — will roast fresh Sunday evening.",
    "Broccoli & cauliflower for Mon/Tue: cut florets, store in separate containers.",
    "Asparagus for Thu: trim, store in container.",
    "Zucchini for Wed: cut into noodles with a spiralizer or vegetable peeler. Store in container.",
  ]},
  { time:"45–80 min", title:"Vegetable roasting & assembly", parallel:true, tasks:[
    "Sheet pan 1 — chickpeas: drain, rinse, dry 3 cans thoroughly. Toss with 3 tbsp olive oil, 1.5 tsp smoked paprika, ¾ tsp cumin, ¾ tsp garlic powder, salt. Single layer. Roast 25–30 min, shake at 15.",
    "Sheet pan 2 — mixed veg: cut zucchini chunks (for Mon/Wed/Fri bowls), red peppers (for Wed & Fri stir-fry), roast at 400°F for 20 min with olive oil, salt, pepper.",
    "Roasted red peppers: buy jarred or roast fresh on a separate pan — will use for Tue/Thu salads.",
    "Prepare lemon vinaigrette: whisk lemon juice, Dijon, garlic, honey, salt, pepper. Slowly whisk in olive oil to emulsify. Jar it.",
    "Make tahini drizzle: tahini, lemon, garlic, water, salt. Whisk smooth. Jar it.",
  ]},
  { time:"80–110 min", title:"Bundle by day & organize fridge", parallel:false, tasks:[
    "Cool all roasted vegetables 10 min before storing — hot = condensation = soggy.",
    "LUNCH Mon/Wed/Fri (turkey & chickpea bowls): portion roasted chickpeas, roasted zucchini, rice into 3 containers. Spinach and tahini stay separate — add fresh. Ground turkey will be cooked fresh.",
    "LUNCH Tue/Thu/Sat (warm chicken & white bean salad): portion white beans, roasted red peppers, lemon vinaigrette into 3 containers. Greens and rotisserie chicken stay separate.",
    "DINNER veg bags: Sun — green beans (will roast fresh). Mon/Tue — broccoli & cauliflower in one bag. Wed — zucchini noodles in one bag. Thu — asparagus in one bag. Fri/Sat — broccoli & red pepper slices in one bag.",
    "PROTEINS (raw, top shelf): chicken breasts individually wrapped. Scallops in coldest part — use today or within 2 hours.",
    "GREENS (middle shelf): wash and spin-dry all salad greens. Store with paper towel — stays crisp.",
    "DRESSINGS & DRIZZLES: lemon vinaigrette in jar, tahini in jar, ready to use.",
    "Label everything with day, person, meal. Stack left to right by day.",
  ]},
  { time:"110–120 min", title:"Final check & cleanup", parallel:false, tasks:[
    "Verify all containers labeled and stacked by day.",
    "Raw proteins visible and accessible (chicken, fish, scallops).",
    "Salad greens stored with paper towel.",
    "Dressings and tahini in jars, ready to drizzle.",
    "Scallops in coldest part — will use in 2 hours.",
    "Take a photo of your organized fridge if helpful for reference.",
    "Clean all surfaces and put away tools.",
  ]},
];

const BUNDLE_MAP = [
  { day:"Sun dinner", meal:"Seared scallops with lemon butter & green beans", heatType:"fresh", heat:"Sear & roast 15 min", cold:"None", portion:"Jimmy: 6 oz scallops; Shana: 4.5 oz scallops" },
  { day:"Mon & Tue lunch", meal:"Turkey & chickpea bowl with tahini", heatType:"warm assembly", heat:"Warm turkey 60 sec", cold:"Fresh spinach, tahini drizzle", portion:"Jimmy: 5 oz turkey + chickpeas; Shana: 3.5 oz turkey + chickpeas" },
  { day:"Mon & Tue dinner", meal:"Herb-roasted chicken with roasted veg", heatType:"fresh", heat:"Roast 25 min at 425°F", cold:"None", portion:"Jimmy: 6 oz chicken; Shana: 5 oz chicken" },
  { day:"Wed lunch", meal:"Turkey & chickpea bowl with tahini", heatType:"warm assembly", heat:"Warm turkey 60 sec", cold:"Fresh spinach, tahini drizzle", portion:"Jimmy: 5 oz turkey + chickpeas; Shana: 3.5 oz turkey + chickpeas" },
  { day:"Wed dinner", meal:"Turkey, tomato & chickpea bowl", heatType:"fresh", heat:"Fresh cook 20 min", cold:"None", portion:"Jimmy: 5 oz turkey; Shana: 3.5 oz turkey" },
  { day:"Thu lunch", meal:"Warm chicken & white bean salad", heatType:"warm assembly", heat:"Warm chicken & beans 60 sec", cold:"Greens added fresh, lemon vinaigrette", portion:"Jimmy: 5 oz chicken + beans; Shana: 3.5 oz chicken + beans" },
  { day:"Thu dinner", meal:"Pan-seared cod with roasted asparagus", heatType:"fresh", heat:"Sear & roast 15 min", cold:"None", portion:"Jimmy: 6 oz fish; Shana: 5 oz fish" },
  { day:"Fri lunch", meal:"Turkey & chickpea bowl with tahini", heatType:"warm assembly", heat:"Warm turkey 60 sec", cold:"Fresh spinach, tahini drizzle", portion:"Jimmy: 5 oz turkey + chickpeas; Shana: 3.5 oz turkey + chickpeas" },
  { day:"Fri & Sat dinner", meal:"Turkey & white bean stir-fry", heatType:"fresh", heat:"Fresh cook 15 min", cold:"None", portion:"Jimmy: 6 oz turkey + beans; Shana: 4.5 oz turkey + beans" },
  { day:"Sat lunch", meal:"Warm rotisserie chicken & white bean salad", heatType:"warm assembly", heat:"Warm chicken & beans 60 sec", cold:"Greens added fresh, lemon vinaigrette", portion:"Jimmy: 5 oz chicken + beans; Shana: 3.5 oz chicken + beans" },
];

const SNACKS = [
  {n:"2 hard-boiled eggs + hot sauce",c:"140 cal",p:"12g protein",t:"anytime"},
  {n:"Greek yogurt (½ cup) + berries",c:"150 cal",p:"14g protein",t:"anytime"},
  {n:"Banana + 1 tbsp almond butter",c:"180 cal",p:"5g protein",t:"post-workout"},
  {n:"Protein shake (1 scoop + water)",c:"120–150 cal",p:"25g protein",t:"strength days"},
];

const ALL_RECIPES = [
  { label:"Soft eggs (light)", data:BREAKFASTS.light_eggs },
  { label:"Yogurt & berries", data:BREAKFASTS.yogurt_berries },
  { label:"Turkey & chickpea bowl", data:LUNCHES.turkey_chickpea_bowl },
  { label:"Warm chicken salad", data:LUNCHES.chicken_white_bean_salad },
  { label:"Herb-roasted chicken", data:DINNERS.chicken_roast },
  { label:"Turkey tomato chickpea", data:DINNERS.turkey_tomato_chickpea },
  { label:"Pan-seared cod", data:DINNERS.fish_asparagus },
  { label:"Turkey stir-fry", data:DINNERS.turkey_veggie_stir_fry },
  { label:"Tahini drizzle", data:TAHINI_DRIZZLE },
];

function Tip({ text }) {
  return <div style={{borderLeft:"2px solid #5DCAA5",padding:"8px 12px",background:"#f5f5f5",marginTop:10,fontSize:12,color:"#555",lineHeight:1.6}}>{text}</div>;
}

function MealCard({ meal, type, person }) {
  const [open, setOpen] = useState(false);
  
  let cal, prot, ingredients, note;
  if (person === "jimmy") {
    cal = meal.cal_jimmy;
    prot = meal.prot_jimmy;
    ingredients = meal.ingredients_jimmy;
    note = meal.note;
  } else if (person === "shana") {
    cal = meal.cal_shana;
    prot = meal.prot_shana;
    ingredients = meal.ingredients_shana;
    note = meal.note;
  } else {
    cal = meal.cal || meal.cal_jimmy;
    prot = meal.prot || meal.prot_jimmy;
    ingredients = meal.ingredients || meal.ingredients_jimmy;
    note = meal.note;
  }
  
  return (
    <div style={{background:"#fff",border:"0.5px solid #e5e5e5",borderRadius:12,marginBottom:10,overflow:"hidden"}}>
      <div onClick={() => setOpen(o=>!o)} style={{padding:"14px 16px",cursor:"pointer"}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"space-between"}}>
          <div style={{flex:1,minWidth:0}}>
            <div style={{fontSize:11,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.05em",color:"#999",marginBottom:3}}>{type}</div>
            <div style={{fontSize:14,fontWeight:500}}>
              {meal.name}
              {person && <span style={{fontSize:11,padding:"2px 7px",borderRadius:6,background:"#f0f0f0",color:"#666",fontWeight:500,marginLeft:7,textTransform:"capitalize"}}>{person}</span>}
            </div>
          </div>
          <div style={{fontSize:18,color:"#ccc",marginLeft:12,flexShrink:0}}>{open?"−":"+"}</div>
        </div>
        <div style={{fontSize:12,color:"#888",marginTop:6}}>{cal} cal · {prot}{note && note.length < 40 ? ` · ${note}` : ""}</div>
      </div>
      {open && (
        <div style={{borderTop:"0.5px solid #f0f0f0",padding:"14px 16px"}}>
          <div style={{fontSize:11,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.05em",color:"#999",margin:"12px 0 7px"}}>Ingredients</div>
          <ul style={{listStyle:"none",padding:0,marginBottom:14}}>
            {(ingredients||[]).map((ing,i)=>(
              <li key={i} style={{fontSize:12,color:"#555",padding:"4px 0",borderBottom:"0.5px solid #f5f5f5",lineHeight:1.5}}>{ing}</li>
            ))}
          </ul>
          {meal.steps && (
            <>
              <div style={{fontSize:11,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.05em",color:"#999",marginBottom:7}}>Steps</div>
              <ol style={{listStyle:"none",padding:0}}>
                {(meal.steps||[]).map((s,i)=>(
                  <li key={i} style={{display:"flex",gap:10,padding:"5px 0",borderBottom:"0.5px solid #f5f5f5",fontSize:12,color:"#555",lineHeight:1.6}}>
                    <span style={{minWidth:20,height:20,background:"#f0f0f0",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:500,flexShrink:0,marginTop:1}}>{i+1}</span>
                    {s}
                  </li>
                ))}
              </ol>
            </>
          )}
          {meal.tip && <Tip text={meal.tip} />}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("overview");
  const [day, setDay] = useState("Sunday");
  const [recIdx, setRecIdx] = useState(0);
  const [checked, setChecked] = useState({});
  const [person, setPerson] = useState("both");

  const plan = DAY_MAP[day];
  const bData = BREAKFASTS[plan.b];
  const lData = LUNCHES[plan.l];
  const dData = plan.d === "scallops_night" ? TONIGHT : DINNERS[plan.d];

  const toggleCheck = (k) => setChecked(p=>({...p,[k]:!p[k]}));

  const navBtn = (t, label) => (
    <button key={t} onClick={()=>setTab(t)} style={{padding:"7px 14px",fontSize:13,borderRadius:8,border:tab===t?"0.5px solid #ccc":"0.5px solid transparent",background:tab===t?"#f0f0f0":"transparent",fontWeight:tab===t?500:400,cursor:"pointer",color:tab===t?"#111":"#666"}}>{label}</button>
  );
  const dayBtn = (d) => (
    <button key={d} onClick={()=>setDay(d)} style={{padding:"5px 10px",fontSize:12,borderRadius:8,border:day===d?"0.5px solid #ccc":"0.5px solid #e5e5e5",background:day===d?"#f0f0f0":"transparent",fontWeight:day===d?500:400,cursor:"pointer",color:day===d?"#111":"#666"}}>{d.slice(0,3)}</button>
  );
  const recBtn = (i,label) => (
    <button key={i} onClick={()=>setRecIdx(i)} style={{padding:"5px 10px",fontSize:12,borderRadius:8,border:recIdx===i?"0.5px solid #ccc":"0.5px solid #e5e5e5",background:recIdx===i?"#f0f0f0":"transparent",fontWeight:recIdx===i?500:400,cursor:"pointer",color:recIdx===i?"#111":"#666",whiteSpace:"nowrap"}}>{label}</button>
  );

  const rec = ALL_RECIPES[recIdx];
  const recData = rec.data;

  return (
    <div style={{fontFamily:"system-ui,sans-serif",padding:"16px 0",maxWidth:780,margin:"0 auto"}}>
      <div style={{marginBottom:16}}>
        <div style={{fontSize:17,fontWeight:500,marginBottom:3}}>Meal plan — Jimmy & Shana (two people)</div>
        <div style={{fontSize:12,color:"#888"}}>Stone Ridge, NY · April 26 – May 2, 2026 · no pork · no mushrooms · no olives · no cottage cheese · no apples · eat by 7 PM</div>
      </div>

      <div style={{display:"flex",gap:4,flexWrap:"wrap",marginBottom:20,borderBottom:"0.5px solid #e5e5e5",paddingBottom:12}}>
        {navBtn("overview","Overview")}
        {navBtn("plan","Week plan")}
        {navBtn("recipes","Recipes")}
        {navBtn("shopping","Shopping")}
        {navBtn("cook","Cook guide")}
      </div>

      {tab === "overview" && (
        <div>
          <div style={{background:"#EAF3DE",borderRadius:12,padding:"14px 16px",marginBottom:16}}>
            <div style={{fontSize:13,fontWeight:500,color:"#3B6D11",marginBottom:6}}>Two-person meal plan (April 26 – May 2)</div>
            <div style={{fontSize:12,color:"#3B6D11",lineHeight:1.6,marginBottom:10}}>
              <strong>Sunday 4/26 prep:</strong> 120 min bulk prep. No pork. Ground turkey featured. Chickpeas & white beans spread throughout the week. Light breakfast for Jimmy (he's not a big breakfast eater). Fresh sear/roast dinners for restaurant quality.
            </div>
            <div style={{fontSize:12,color:"#3B6D11"}}>
              <strong>Tonight (Sun 4/26):</strong> Seared scallops with lemon butter & roasted green beans. 15 min, no leftover ingredients.
            </div>
          </div>

          <div style={{background:"#fff",border:"0.5px solid #e5e5e5",borderRadius:12,padding:"14px 16px",marginBottom:16}}>
            <div style={{fontSize:13,fontWeight:500,marginBottom:8}}>Tonight's dinner (Sunday, April 26)</div>
            <MealCard meal={TONIGHT} type="Dinner" person={null} />
          </div>
          
          <div style={{fontSize:13,fontWeight:500,marginBottom:10}}>Weekly structure</div>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:8}}>
            {[
              ["Jimmy", "2,200–2,400 cal\n160–185g protein\nLight breakfast"],
              ["Shana", "1,500–1,600 cal\n110–130g protein\nNo pork"],
            ].map(([name, metrics]) => (
              <div key={name} style={{background:"#f7f7f7",borderRadius:10,padding:"12px 14px"}}>
                <div style={{fontSize:13,fontWeight:500,marginBottom:4}}>{name}</div>
                <div style={{fontSize:12,color:"#666",whiteSpace:"pre-line",lineHeight:1.6}}>{metrics}</div>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "plan" && (
        <div>
          <div style={{background:"#f7f7f7",borderRadius:12,padding:"14px 16px",marginBottom:16}}>
            <div style={{fontSize:13,fontWeight:500,marginBottom:10}}>View by day — and by person</div>
            <div style={{display:"flex",gap:8,marginBottom:12}}>
              <button onClick={()=>setPerson("both")} style={{flex:1,padding:"8px 0",fontSize:12,borderRadius:8,border:`1.5px solid ${person==="both"?"#ccc":"#e5e5e5"}`,background:person==="both"?"#f0f0f0":"#fff",color:person==="both"?"#111":"#888",cursor:"pointer",fontWeight:person==="both"?500:400}}>Both</button>
              <button onClick={()=>setPerson("jimmy")} style={{flex:1,padding:"8px 0",fontSize:12,borderRadius:8,border:`1.5px solid ${person==="jimmy"?"#C0DD97":"#e5e5e5"}`,background:person==="jimmy"?"#EAF3DE":"#fff",color:person==="jimmy"?"#3B6D11":"#888",cursor:"pointer",fontWeight:person==="jimmy"?500:400}}>Jimmy</button>
              <button onClick={()=>setPerson("shana")} style={{flex:1,padding:"8px 0",fontSize:12,borderRadius:8,border:`1.5px solid ${person==="shana"?"#ccc":"#e5e5e5"}`,background:person==="shana"?"#F1EFE8":"#fff",color:person==="shana"?"#5F5E5A":"#888",cursor:"pointer",fontWeight:person==="shana"?500:400}}>Shana</button>
            </div>
          </div>

          <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:14}}>{FULL_DAYS.map(d=>dayBtn(d))}</div>

          {person==="both"&&<div style={{marginBottom:14,fontSize:12,color:"#888"}}>Scroll down to see both portions.</div>}

          <div style={{marginBottom:16}}>
            <MealCard meal={bData} type="Breakfast" person={person==="both"?null:person} />
            <MealCard meal={lData} type="Lunch" person={person==="both"?null:person} />
            <MealCard meal={dData} type={`Dinner${dData.days?` — ${dData.days}`:""}`} person={person==="both"?null:person} />
          </div>

          <div style={{fontSize:11,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.05em",color:"#999",margin:"16px 0 8px"}}>Snacks — choose 1–2 per day</div>
          {SNACKS.map((s,i)=>(
            <div key={i} style={{background:"#fff",border:"0.5px solid #e5e5e5",borderRadius:10,padding:"10px 14px",marginBottom:6}}>
              <div style={{fontSize:13,fontWeight:500}}>{s.n}</div>
              <div style={{fontSize:12,color:"#888",marginTop:2}}>{s.c} · {s.p} · <span style={{color:"#bbb"}}>{s.t}</span></div>
            </div>
          ))}
        </div>
      )}

      {tab === "recipes" && (
        <div>
          <div style={{display:"flex",gap:6,flexWrap:"wrap",marginBottom:16}}>{ALL_RECIPES.map((r,i)=>recBtn(i,r.label))}</div>
          <div style={{background:"#fff",border:"0.5px solid #e5e5e5",borderRadius:12,padding:16}}>
            <div style={{fontSize:15,fontWeight:500,marginBottom:2}}>{recData.name || rec.label}</div>
            <div style={{fontSize:11,color:"#aaa",marginBottom:14}}>{recData.time}{recData.days?` · ${recData.days}`:""}</div>
            
            {recData.ingredients_jimmy ? (
              <>
                <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:12,marginBottom:14}}>
                  <div>
                    <div style={{fontSize:11,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.05em",color:"#999",marginBottom:8}}>Jimmy's portion</div>
                    <ul style={{listStyle:"none",padding:0}}>
                      {(recData.ingredients_jimmy||[]).map((ing,i)=>(
                        <li key={i} style={{fontSize:12,color:"#555",padding:"4px 0",borderBottom:"0.5px solid #f0f0f0",lineHeight:1.5}}>{ing}</li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <div style={{fontSize:11,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.05em",color:"#999",marginBottom:8}}>Shana's portion</div>
                    <ul style={{listStyle:"none",padding:0}}>
                      {(recData.ingredients_shana||[]).map((ing,i)=>(
                        <li key={i} style={{fontSize:12,color:"#555",padding:"4px 0",borderBottom:"0.5px solid #f0f0f0",lineHeight:1.5}}>{ing}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </>
            ) : (
              <>
                <div style={{fontSize:11,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.05em",color:"#999",marginBottom:8}}>Ingredients</div>
                <ul style={{listStyle:"none",padding:0,marginBottom:16}}>
                  {(recData.ingredients||[]).map((ing,i)=>(
                    <li key={i} style={{fontSize:13,color:"#555",padding:"5px 0",borderBottom:"0.5px solid #f0f0f0",lineHeight:1.5}}>{ing}</li>
                  ))}
                </ul>
              </>
            )}

            {recData.steps && (
              <>
                <div style={{fontSize:11,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.05em",color:"#999",marginBottom:8}}>Steps</div>
                <ol style={{listStyle:"none",padding:0,marginBottom:16}}>
                  {(recData.steps||[]).map((s,i)=>(
                    <li key={i} style={{display:"flex",gap:10,padding:"6px 0",borderBottom:"0.5px solid #f0f0f0",fontSize:13,color:"#555",lineHeight:1.6}}>
                      <span style={{minWidth:22,height:22,background:"#f0f0f0",borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",fontSize:11,fontWeight:500,flexShrink:0,marginTop:1}}>{i+1}</span>
                      {s}
                    </li>
                  ))}
                </ol>
              </>
            )}

            {(recData.cal_jimmy || recData.cal) && (
              <div style={{background:"#f7f7f7",borderRadius:8,padding:"10px 12px",marginTop:14,fontSize:12,color:"#666"}}>
                {recData.cal_jimmy ? (
                  <>
                    <strong>Jimmy:</strong> {recData.cal_jimmy} cal · {recData.prot_jimmy}<br/>
                    <strong>Shana:</strong> {recData.cal_shana} cal · {recData.prot_shana}
                  </>
                ) : (
                  <>{recData.cal} · {recData.prot}</>
                )}
              </div>
            )}

            {recData.tip && <Tip text={recData.tip} />}
          </div>
        </div>
      )}

      {tab === "shopping" && (
        <div>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
            <span style={{fontSize:12,color:"#888"}}>Scaled for two people. Tap to check off.</span>
            <button onClick={()=>setChecked({})} style={{padding:"5px 12px",fontSize:12,borderRadius:8,border:"0.5px solid #ddd",background:"transparent",cursor:"pointer",color:"#666"}}>Reset all</button>
          </div>
          {SHOPPING.map(cat=>(
            <div key={cat.cat} style={{marginBottom:20}}>
              <div style={{fontSize:13,fontWeight:500,padding:"8px 0",borderBottom:"0.5px solid #e5e5e5",marginBottom:8}}>{cat.cat}</div>
              {cat.items.map((item,i)=>{
                const k=`${cat.cat}-${i}`;
                const done=!!checked[k];
                return (
                  <div key={i} onClick={()=>toggleCheck(k)} style={{display:"flex",alignItems:"center",gap:10,padding:"7px 0",borderBottom:"0.5px solid #f5f5f5",cursor:"pointer"}}>
                    <div style={{width:17,height:17,border:`1px solid ${done?"#5DCAA5":"#ccc"}`,borderRadius:4,background:done?"#E1F5EE":"#fff",flexShrink:0,display:"flex",alignItems:"center",justifyContent:"center"}}>
                      {done&&<div style={{width:9,height:9,borderRadius:2,background:"#1D9E75"}}/>}
                    </div>
                    <span style={{fontSize:13,color:done?"#bbb":"#333",textDecoration:done?"line-through":"none",flex:1}}>{item.n}</span>
                    <span style={{fontSize:11,color:"#bbb",whiteSpace:"nowrap"}}>{item.q}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      )}

      {tab === "cook" && (
        <div>
          <div style={{background:"#f7f7f7",borderRadius:12,padding:"14px 16px",marginBottom:16}}>
            <div style={{fontSize:11,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.05em",color:"#999",marginBottom:4}}>Sunday prep — two people, ~120 min</div>
            <div style={{fontSize:13,color:"#666",lineHeight:1.6}}>No pork. Ground turkey. Chickpeas & beans spread throughout week. Light breakfasts. Bundle everything that can be pre-assembled. Proteins stay raw and cook fresh on weeknights.</div>
          </div>

          <div style={{fontSize:11,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.05em",color:"#999",marginBottom:10}}>What goes in each container</div>
          {BUNDLE_MAP.map((b,i)=>(
            <div key={i} style={{background:"#fff",border:"0.5px solid #e5e5e5",borderRadius:10,padding:"12px 14px",marginBottom:8}}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:6}}>
                <div>
                  <div style={{fontSize:11,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.05em",color:"#999"}}>{b.day}</div>
                  <div style={{fontSize:13,fontWeight:500,marginTop:2}}>{b.meal}</div>
                </div>
                <span style={{fontSize:11,padding:"3px 8px",borderRadius:6,background:b.heatType==="warm assembly"?"#E6F1FB":b.heatType==="fresh cook"?"#EAF3DE":"#EAF3DE",color:b.heatType==="warm assembly"?"#185FA5":"#3B6D11",whiteSpace:"nowrap",marginLeft:8,flexShrink:0}}>
                  {b.heatType}
                </span>
              </div>
              <div style={{fontSize:12,color:"#555",marginBottom:4}}>{b.portion}</div>
              <div style={{fontSize:11,color:"#aaa"}}>{b.heat} · {b.cold}</div>
            </div>
          ))}

          <div style={{fontSize:11,fontWeight:500,textTransform:"uppercase",letterSpacing:"0.05em",color:"#999",margin:"20px 0 10px"}}>Step-by-step timeline</div>
          {COOK_STEPS.map((step,i)=>(
            <div key={i} style={{display:"grid",gridTemplateColumns:"80px 1fr",gap:12,marginBottom:22}}>
              <div style={{textAlign:"right",paddingTop:2}}>
                <div style={{fontSize:13,fontWeight:500,color:"#333"}}>{step.time}</div>
                {step.parallel&&<span style={{fontSize:10,background:"#E6F1FB",color:"#185FA5",borderRadius:6,padding:"2px 5px",display:"inline-block",marginTop:3}}>parallel</span>}
              </div>
              <div style={{borderLeft:"2px solid #e5e5e5",paddingLeft:14}}>
                <div style={{fontSize:13,fontWeight:500,marginBottom:8}}>{step.title}</div>
                <ul style={{listStyle:"none",padding:0}}>
                  {step.tasks.map((task,j)=>(
                    <li key={j} style={{fontSize:12,color:"#666",padding:"4px 0",lineHeight:1.65,borderBottom:"0.5px solid #f5f5f5"}}>
                      <span style={{color:"#ccc",marginRight:6}}>·</span>{task}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
