// Page navigation
const menuButtons = document.querySelectorAll(".sidebar button");
const pages = document.querySelectorAll(".page");
const searchBox = document.getElementById("search");

function openPage(name) {
  pages.forEach(page => page.classList.toggle("show", page.id === name));
  menuButtons.forEach(btn => btn.classList.toggle("active", btn.dataset.page === name));
  if (name === "profile") showFavourites();
  if (name === "nutrition") showNutrition();
  if (name === "home") updateDashboard();
  window.scrollTo(0, 0);
}
menuButtons.forEach(btn => btn.addEventListener("click", () => openPage(btn.dataset.page)));
document.getElementById("explore").addEventListener("click", () => openPage("plans"));

// Daily tip
const tips = ["Drink water through the day.", "Add vegetables to your meals.", "Get enough sleep.", "Stay active every day."];
document.getElementById("tip").textContent = "💡 Today's tip: " + tips[new Date().getDay() % tips.length];

// Diet plans: name, icon, description, colour, then 5 meals
const plans = [
  ["Balanced", "🥗", "A mix of all food groups.", "#fbdce4", "Oats with fruit", "Banana and nuts", "Rice, dal, vegetables and curd", "Roasted chana", "Roti with mixed vegetables"],
  ["Vegetarian", "🥦", "Vegetables, pulses and dairy.", "#e8f0c8", "Vegetable upma", "Seasonal fruit", "Roti, paneer curry and salad", "Sprouts chaat", "Vegetable khichdi with curd"],
  ["High-Protein", "🍳", "Meals with more protein.", "#fde3c4", "Paneer sandwich", "Curd with nuts", "Rice, rajma and salad", "Boiled chana", "Roti with tofu curry"],
  ["Vegan", "🌱", "Only plant-based foods.", "#fcefb4", "Oats with soy milk and banana", "Fruit and peanuts", "Rice, chickpea curry and vegetables", "Sprouts salad", "Roti with tofu curry"],
  ["Low-Carbohydrate", "🥒", "Meal ideas with fewer refined carbs.", "#e6dbf8", "Besan chilla with vegetables", "Nuts and buttermilk", "Small portion of rice, dal and extra vegetables", "Paneer salad", "Vegetable soup, roti and tofu"],
  ["Vegan South Indian", "🥥", "Plant-based South Indian food.", "#d9efd3", "Idli with sambar", "Fruit or coconut water", "Rice, sambar and palya", "Sundal", "Ragi dosa with chutney"],
  ["Vegan High-Protein", "🫘", "Plant foods with more protein.", "#e4f1d0", "Tofu scramble with toast", "Soy milk and peanuts", "Rice, rajma and salad", "Boiled chana", "Roti with soya chunk curry"],
  ["Non-Veg Balanced", "🍗", "Chicken, egg and fish with vegetables.", "#ffe1d6", "Egg omelette with toast", "Seasonal fruit", "Rice, chicken curry and salad", "Boiled egg", "Roti with fish curry"],
  ["Non-Veg High-Protein", "🥚", "Protein-rich non-veg meals.", "#fff0c9", "Boiled eggs with oats", "Curd with nuts", "Rice, fish curry and vegetables", "Chicken soup", "Roti with chicken curry"],
  ["Non-Veg South Indian", "🐟", "South Indian non-veg meals.", "#d8ecfb", "Dosa with egg curry", "Fruit or coconut water", "Rice, fish saaru and palya", "Sundal", "Ragi mudde with chicken saaru"],
  ["South Indian", "🍛", "Healthy home-style food.", "#cdf1f0", "Idli with sambar", "Fruit or coconut water", "Rice, sambar, palya and curd", "Sundal", "Ragi dosa with chutney"]
];
const times = ["Breakfast", "Morning snack", "Lunch", "Evening snack", "Dinner"];

// Food preference from the profile decides what is shown
const getPref = () => (JSON.parse(localStorage.getItem("profile") || "null") || [])[2] || "Non-vegetarian";
const planType = p => p[0].startsWith("Non-Veg") ? "nonveg" : p[0].startsWith("Vegan") ? "vegan" : "veg";
const allowed = type => getPref() === "Vegan" ? type === "vegan" : getPref() === "Vegetarian" ? type !== "nonveg" : type === "nonveg";
function shownPlans() {
  const list = plans.filter(p => allowed(planType(p)));
  return list;
}

function showPlans() {
  document.getElementById("planDetail").innerHTML = "";
  document.getElementById("planCards").innerHTML = shownPlans().map(p => `
  <div class="card" style="background:${p[3]}">
    <span>${p[1]}</span><h3>${p[0]}</h3><p>${p[2]}</p>
    <button data-plan="${plans.indexOf(p)}">View Plan</button>
  </div>`).join("");
}
showPlans();

document.getElementById("planCards").addEventListener("click", event => {
  const index = event.target.dataset.plan;
  if (index === undefined) return;
  const p = plans[index];
  const detail = document.getElementById("planDetail");
  detail.innerHTML = `<div class="box"><h2>${p[0]} Plan</h2>` +
    times.map((time, i) => `<p><b>${time}:</b> ${p[i + 4]}</p>`).join("") + "</div>";
  detail.scrollIntoView({ behavior: "smooth" });
});

// Weekly meal planner
const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const week = document.getElementById("week");
const myMeals = JSON.parse(localStorage.getItem("myMeals") || "{}");

const mealKey = (day, i) => getPref() + "-" + day + "-" + i;
const mealFor = (day, i) => myMeals[mealKey(day, i)] || shownPlans()[0][i + 4];
function renderWeek() {
  week.innerHTML = days.map(day => `
  <div class="day"><h3>${day}</h3>
    ${times.map((time, i) => `<label>${time}
      <select data-key="${mealKey(day, i)}">${[...new Set(shownPlans().map(p => p[i + 4]))]
        .map(m => `<option ${m === mealFor(day, i) ? "selected" : ""}>${m}</option>`).join("")}</select>
    </label>`).join("")}
  </div>`).join("");
}
renderWeek();
week.addEventListener("change", event => {
  myMeals[event.target.dataset.key] = event.target.value;
  localStorage.setItem("myMeals", JSON.stringify(myMeals));
});

// Recipes: name, photo, time, ingredients, steps
const recipes = [
  ["Vegetable Salad", "salad", "10 min", "Cucumber, tomato, carrot, lemon, salt", "Wash and chop the vegetables. Add lemon and salt, then mix.", "vegan"],
  ["Fruit Smoothie", "smoothie", "5 min", "Banana, apple, curd", "Chop the fruit. Blend with curd until smooth.", "veg"],
  ["Vegetable Upma", "upma", "25 min", "Rava, onion, carrot, peas, mustard seeds, oil, water, salt", "Roast rava. Fry mustard seeds and vegetables. Add water and salt, boil, stir in rava and cook.", "vegan"],
  ["Idli and Sambar", "idli", "40 min", "Fermented idli batter, toor dal, vegetables, sambar powder, tamarind, salt", "Steam the idlis. Cook dal, then boil it with vegetables, tamarind, powder and salt.", "vegan"],
  ["Moong Dal Khichdi", "khichdi", "30 min", "Rice, moong dal, turmeric, cumin, ghee, water, salt", "Wash rice and dal. Fry cumin in ghee, add everything and pressure cook.", "veg"],
  ["Sprouts Salad", "sprouts", "15 min", "Moong sprouts, onion, tomato, lemon, salt", "Steam the sprouts and cool. Mix with the other ingredients.", "vegan"],
  ["Vegetable Soup", "soup", "25 min", "Carrot, beans, peas, pepper, water, salt", "Chop the vegetables. Boil until soft, then add salt and pepper.", "vegan"],
  ["Ragi Dosa", "dosa", "20 min", "Ragi flour, rice flour, curd, onion, water, salt, oil", "Mix into a thin batter. Pour on a hot pan, add oil and cook until crisp.", "veg"],
  ["Egg Omelette", "omelette", "10 min", "Eggs, onion, tomato, chilli, oil, salt", "Beat the eggs with the vegetables. Cook on an oiled pan on both sides.", "nonveg"],
  ["Chicken Curry", "chicken", "45 min", "Chicken, onion, tomato, ginger garlic paste, spices, oil, salt", "Fry onion and paste, add tomato and spices, then chicken and water. Cook until fully done.", "nonveg"],
  ["Fish Curry", "fish", "35 min", "Fish, onion, tomato, tamarind, spices, oil, salt", "Make the masala, add tamarind water, then fish. Simmer until the fish is cooked.", "nonveg"],
  ["Chicken Soup", "chickensoup", "40 min", "Chicken, carrot, pepper, garlic, water, salt", "Boil everything until the chicken is fully cooked. Season and serve.", "nonveg"],
  ["Egg Curry", "eggcurry", "30 min", "Boiled eggs, onion, tomato, spices, oil, salt", "Make the onion and tomato masala, add water, then the eggs and simmer.", "nonveg"],
  ["Chicken Salad", "chickensalad", "25 min", "Chicken, cucumber, tomato, lemon, pepper, salt", "Cook the chicken fully, chop it and mix with the other ingredients.", "nonveg"],
  ["Chickpea Salad", "chickpea", "10 min", "Boiled chickpeas, onion, tomato, lemon, salt", "Mix everything in a bowl.", "vegan"],
  ["Vegetable Poha", "poha", "20 min", "Poha, onion, peas, peanuts, turmeric, oil, salt", "Rinse the poha. Fry the vegetables and peanuts, add poha and turmeric, then cook.", "vegan"]
];
const recipeCards = document.getElementById("recipeCards");
let favourites = JSON.parse(localStorage.getItem("favourites") || "[]");

const safe = text => String(text).replace(/[&<>"]/g, c => "&#" + c.charCodeAt(0) + ";");
function showRecipes() {
  recipeCards.innerHTML = recipes.filter(r => allowed(r[5])).map(r => `
    <div class="card">
      <img src="${safe(r[6] || "images/" + r[1] + ".jpg")}" alt="${safe(r[0])}" onerror="this.outerHTML='<span>🍽️</span>'">
      <h3>${safe(r[0])}</h3><p>⏱ ${safe(r[2])}</p>
      <details><summary>View recipe</summary>
        <p><b>Ingredients:</b> ${safe(r[3])}</p><p><b>Steps:</b> ${safe(r[4])}</p>
      </details>
      <button data-fav="${safe(r[1])}">${favourites.includes(r[1]) ? "❤️ Saved" : "🤍 Save"}</button>
    </div>`).join("");
}

// Shared recipes are stored on the server by recipes.php
function addShared(list) {
  list.forEach(s => {
    if (!recipes.some(r => r[1] === s.id)) recipes.push([s.name, s.id, s.time, s.ingredients, s.steps, s.type, s.image]);
  });
  showRecipes();
  filterCards();
}
async function loadShared() {
  try { addShared(await (await fetch("recipes.php", { cache: "no-store" })).json()); }
  catch (error) { console.log("Shared recipes need Apache running:", error); }
}
document.getElementById("recipeForm").addEventListener("submit", async event => {
  event.preventDefault();
  const form = event.target;
  try {
    const reply = await fetch("recipes.php", { method: "POST", body: new FormData(form) });
    const data = await reply.json();
    if (!reply.ok) return toast(data.error);
    addShared(data);
    form.reset();
    toast("Recipe added ✅");
  } catch (error) {
    toast("Could not save. Is Apache running?");
  }
});
recipeCards.addEventListener("click", event => {
  const id = event.target.dataset.fav;
  if (!id) return;
  favourites = favourites.includes(id) ? favourites.filter(f => f !== id) : [...favourites, id];
  localStorage.setItem("favourites", JSON.stringify(favourites));
  showRecipes();
  filterCards();
});
showRecipes();
loadShared();

// Search plans and recipes
function filterCards() {
  const text = searchBox.value.toLowerCase();
  document.querySelectorAll(".card").forEach(card => {
    card.style.display = card.textContent.toLowerCase().includes(text) ? "" : "none";
  });
}
searchBox.addEventListener("input", () => {
  const text = searchBox.value.toLowerCase();
  const inPlans = shownPlans().some(p => (p[0] + p[2]).toLowerCase().includes(text));
  if (text) openPage(inPlans ? "plans" : "recipes");
  filterCards();
});

// Water tracker
const today = new Date().toDateString();
let water = JSON.parse(localStorage.getItem("water") || "{}");
if (water.date !== today) water = { date: today, glasses: 0 };

function showWater() {
  document.getElementById("count").textContent = `💧 ${water.glasses} of 8 glasses`;
  document.getElementById("bar").value = water.glasses;
  localStorage.setItem("water", JSON.stringify(water));
}
document.getElementById("addWater").addEventListener("click", () => { water.glasses++; showWater(); });
document.getElementById("resetWater").addEventListener("click", () => { water.glasses = 0; showWater(); });
showWater();

// Profile
const fields = ["pName", "pAge", "pFood", "pDiet"].map(id => document.getElementById(id));
const saved = JSON.parse(localStorage.getItem("profile") || "null");
if (saved) fields.forEach((field, i) => field.value = saved[i]);

document.getElementById("profileForm").addEventListener("submit", event => {
  event.preventDefault();
  localStorage.setItem("profile", JSON.stringify(fields.map(field => field.value)));
  showPlans();
  renderWeek();
  showRecipes();
  filterCards();
  toast("Profile saved ✅");
  updateDashboard();
});
function showFavourites() {
  const names = recipes.filter(r => favourites.includes(r[1])).map(r => r[0]);
  document.getElementById("favList").textContent = "Favourite recipes: " + (names.join(", ") || "none yet");
}

// Demo login (not real security)
document.getElementById("loginForm").addEventListener("submit", async event => {
  event.preventDefault();
  const action = event.submitter.value;
  const email = document.getElementById("email").value;
  const data = new TextEncoder().encode(document.getElementById("password").value);
  const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", data)).join("-");
  const message = document.getElementById("message");

  if (action === "register") {
    localStorage.setItem("user", JSON.stringify({ email, hash }));
    message.textContent = "Registered! Now click Login.";
  } else {
    const user = JSON.parse(localStorage.getItem("user") || "null");
    const ok = user && user.email === email && user.hash === hash;
    if (ok) {
      sessionStorage.setItem("loggedIn", "yes");
      showApp(true);
      event.target.reset();
      message.textContent = "";
    } else {
      message.textContent = "Wrong email or password. New users must register first.";
    }
  }
});

// Dashboard numbers, greeting and messages
function updateDashboard() {
  const hour = new Date().getHours();
  const part = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
  const name = fields[0].value;
  document.getElementById("greet").textContent = part + (name ? ", " + name : "") + "!";
  document.getElementById("sWater").textContent = water.glasses + " / 8 glasses";
  document.getElementById("sFav").textContent = favourites.length;
  const day = (new Date().getDay() + 6) % 7; // Monday = 0
  document.getElementById("sMeal").textContent = mealFor(days[day], 0);
}
let toastTimer;
function toast(text) {
  const box = document.getElementById("toast");
  box.textContent = text;
  box.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => box.classList.remove("show"), 2000);
}
document.querySelectorAll("[data-go]").forEach(card => card.addEventListener("click", () => openPage(card.dataset.go)));
week.addEventListener("change", () => toast("Meal saved ✅"));
document.getElementById("addWater").addEventListener("click", () => toast(water.glasses >= 8 ? "Daily goal reached 🎉" : "Glass added 💧"));

// Estimated values for one serving of each meal:
// protein g, carbs g, fibre g, fat g, main vitamins, main minerals
const nutrients = {
  "Oats with fruit": [8, 45, 6, 5, "B1, C", "Iron, Magnesium"],
  "Banana and nuts": [6, 32, 4, 9, "B6, E", "Potassium, Magnesium"],
  "Rice, dal, vegetables and curd": [16, 80, 8, 8, "A, B9, C", "Iron, Calcium"],
  "Roasted chana": [8, 22, 6, 3, "B9", "Iron, Zinc"],
  "Roti with mixed vegetables": [10, 50, 8, 8, "A, C", "Iron, Potassium"],
  "Vegetable upma": [7, 45, 4, 8, "A, B1", "Iron"],
  "Seasonal fruit": [1, 22, 3, 0, "A, C", "Potassium"],
  "Roti, paneer curry and salad": [22, 50, 7, 20, "A, B12, C", "Calcium, Phosphorus"],
  "Sprouts chaat": [10, 25, 6, 2, "B9, C", "Iron, Magnesium"],
  "Vegetable khichdi with curd": [13, 60, 6, 8, "A, B2", "Calcium, Iron"],
  "Eggs or paneer sandwich": [18, 32, 4, 14, "B2, B12", "Calcium, Selenium"],
  "Curd with nuts": [9, 12, 2, 12, "B2, E", "Calcium, Magnesium"],
  "Rice, rajma and salad": [17, 82, 13, 6, "B9, C", "Iron, Potassium"],
  "Boiled chana": [10, 30, 8, 3, "B9", "Iron, Zinc"],
  "Roti with chicken or tofu": [30, 42, 6, 12, "B6, B12", "Iron, Zinc"],
  "Oats with soy milk and banana": [12, 55, 7, 7, "B1, B6", "Calcium, Potassium"],
  "Fruit and peanuts": [8, 28, 5, 14, "B3, C, E", "Magnesium"],
  "Rice, chickpea curry and vegetables": [17, 85, 12, 9, "A, B9, C", "Iron, Zinc"],
  "Sprouts salad": [9, 20, 5, 1, "B9, C", "Iron"],
  "Roti with tofu curry": [20, 45, 7, 12, "A, B9", "Calcium, Iron"],
  "Besan chilla with vegetables": [13, 30, 6, 9, "A, B9", "Iron, Magnesium"],
  "Nuts and buttermilk": [8, 10, 2, 12, "B2, E", "Calcium, Magnesium"],
  "Small portion of rice, dal and extra vegetables": [13, 50, 8, 5, "A, B9, C", "Iron, Potassium"],
  "Paneer salad": [18, 12, 3, 18, "A, B12, C", "Calcium"],
  "Vegetable soup, roti and egg or tofu": [17, 35, 6, 9, "A, C", "Iron, Calcium"],
  "Idli with sambar": [10, 55, 6, 4, "B1, B9", "Iron"],
  "Fruit or coconut water": [1, 18, 2, 0, "C", "Potassium"],
  "Rice, sambar, palya and curd": [15, 85, 9, 9, "A, C", "Calcium, Iron"],
  "Sundal": [9, 28, 7, 5, "B9", "Iron, Zinc"],
  "Ragi dosa with chutney": [8, 45, 6, 9, "B1", "Calcium, Iron"],
  "Paneer sandwich": [16, 32, 4, 14, "A, B12", "Calcium"],
  "Vegetable soup, roti and tofu": [16, 35, 7, 8, "A, C", "Iron, Calcium"],
  "Rice, sambar and palya": [12, 82, 9, 7, "A, C", "Iron, Potassium"],
  "Egg omelette with toast": [16, 30, 3, 15, "A, B12", "Iron, Selenium"],
  "Rice, chicken curry and salad": [32, 70, 5, 14, "B3, B6, C", "Iron, Zinc"],
  "Boiled egg": [6, 1, 0, 5, "B2, B12", "Selenium"],
  "Roti with fish curry": [28, 45, 6, 12, "B12, D", "Iodine, Selenium"],
  "Boiled eggs with oats": [20, 42, 6, 15, "B1, B12", "Iron, Selenium"],
  "Rice, fish curry and vegetables": [30, 75, 6, 12, "B12, D", "Iodine, Zinc"],
  "Chicken soup": [18, 8, 2, 5, "B3, B6", "Phosphorus, Zinc"],
  "Roti with chicken curry": [32, 45, 6, 14, "B3, B6", "Iron, Zinc"],
  "Dosa with egg curry": [17, 50, 4, 14, "B2, B12", "Iron"],
  "Rice, fish saaru and palya": [29, 75, 7, 11, "B12, D", "Calcium, Iodine"],
  "Ragi mudde with chicken saaru": [32, 68, 10, 13, "B3, B6", "Calcium, Iron"],
  "Tofu scramble with toast": [18, 30, 5, 11, "B1, B9", "Calcium, Iron"],
  "Soy milk and peanuts": [14, 14, 4, 17, "B3, E", "Calcium, Magnesium"],
  "Roti with soya chunk curry": [28, 52, 11, 9, "B1, B9", "Iron, Zinc"]
};

function showNutrition() {
  const day = days[(new Date().getDay() + 6) % 7];
  const meals = times.map((time, i) => mealFor(day, i));
  const items = meals.map(meal => nutrients[meal]).filter(Boolean);
  const total = i => items.reduce((sum, n) => sum + n[i], 0);
  const list = i => [...new Set(items.flatMap(n => n[i].split(", ")))].sort().join(", ");
  const rows = [
    ["💪 Proteins", total(0) + " g"],
    ["🍚 Carbohydrates", total(1) + " g"],
    ["🌾 Fibre", total(2) + " g"],
    ["🥜 Healthy fats", total(3) + " g (total fat)"],
    ["🍊 Vitamins", list(4)],
    ["🦴 Minerals", list(5)],
    ["💧 Water", water.glasses + " glasses (about " + water.glasses * 250 + " ml)"]
  ];
  document.getElementById("todayNutrition").innerHTML =
    `<h2>Today: ${day}</h2><div class="stats">` +
    rows.map(r => `<div class="box">${r[0]}<b>${r[1]}</b></div>`).join("") +
    `</div><div class="box">${times.map((t, i) => `<p><b>${t}:</b> ${meals[i]}</p>`).join("")}</div>
     <p><small>These are rough estimates for one serving of each meal.</small></p>`;
}

// Show the login page first, then the dashboard
function showApp(loggedIn) {
  document.body.classList.toggle("logged-in", loggedIn);
  if (loggedIn) openPage("home");
}
document.getElementById("logout").addEventListener("click", () => {
  if (!confirm("Are you sure you want to log out?")) return;
  sessionStorage.removeItem("loggedIn");
  showApp(false);
});
showApp(sessionStorage.getItem("loggedIn") === "yes");

// Apply the food preference as soon as it is chosen
function applyPreference() {
  showPlans();
  renderWeek();
  showRecipes();
  filterCards();
  updateDashboard();
  document.querySelector("#home .banner h1").textContent = getPref() + " Diet Planner";
}
fields[2].value = getPref();
fields[2].addEventListener("change", () => {
  const profile = JSON.parse(localStorage.getItem("profile") || "null") || ["", "", "", ""];
  profile[2] = fields[2].value;
  localStorage.setItem("profile", JSON.stringify(profile));
  applyPreference();
  toast("Showing " + getPref() + " food ✅");
});
document.getElementById("profileForm").addEventListener("submit", applyPreference);
applyPreference();