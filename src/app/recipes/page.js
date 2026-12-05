
"use client";

import { useState } from "react";

const recipes = [
  {
    name: "Vegetable Salad",
    category: "Healthy",
    time: "15 minutes",
    emoji: "🥗",
    type: "Vegetarian",
    ingredients: [
      "1 cucumber",
      "1 tomato",
      "1 carrot",
      "1 onion",
      "Lemon juice",
      "Salt and pepper",
    ],
    instructions: [
      "Wash and chop all the vegetables.",
      "Add them to a mixing bowl.",
      "Add lemon juice, salt and pepper.",
      "Mix well and serve fresh.",
    ],
  },
  {
    name: "Paneer Rice Bowl",
    category: "Lunch",
    time: "25 minutes",
    emoji: "🍚",
    type: "Vegetarian",
    ingredients: [
      "1 cup cooked rice",
      "100g paneer",
      "1 onion",
      "1 capsicum",
      "1 tablespoon oil",
      "Salt and spices",
    ],
    instructions: [
      "Cut paneer and vegetables into small pieces.",
      "Heat oil in a pan.",
      "Add onion and capsicum and sauté.",
      "Add paneer and spices.",
      "Serve the mixture with cooked rice.",
    ],
  },
  {
    name: "Fruit Smoothie",
    category: "Breakfast",
    time: "10 minutes",
    emoji: "🥤",
    type: "Vegetarian",
    ingredients: [
      "1 banana",
      "1 apple",
      "1 cup milk",
      "1 teaspoon honey",
    ],
    instructions: [
      "Wash and chop the fruits.",
      "Add fruits and milk to a blender.",
      "Add honey.",
      "Blend until smooth and serve.",
    ],
  },
  {
    name: "Pasta",
    category: "Dinner",
    time: "30 minutes",
    emoji: "🍝",
    type: "Vegetarian",
    ingredients: [
      "1 cup pasta",
      "1 tomato",
      "1 onion",
      "2 garlic cloves",
      "2 tablespoons pasta sauce",
      "Salt and pepper",
    ],
    instructions: [
      "Boil pasta until soft and drain.",
      "Heat oil in a pan.",
      "Add garlic, onion and tomato.",
      "Add pasta sauce and seasoning.",
      "Mix in the cooked pasta and serve.",
    ],
  },
  {
    name: "Grilled Sandwich",
    category: "Snacks",
    time: "15 minutes",
    emoji: "🥪",
    type: "Vegetarian",
    ingredients: [
      "4 bread slices",
      "1 potato",
      "1 onion",
      "1 tomato",
      "Butter",
      "Salt and pepper",
    ],
    instructions: [
      "Boil and mash the potato.",
      "Add chopped vegetables and seasoning.",
      "Spread the mixture on bread slices.",
      "Apply butter and grill until golden.",
      "Cut and serve.",
    ],
  },
  {
    name: "Oats Bowl",
    category: "Breakfast",
    time: "10 minutes",
    emoji: "🥣",
    type: "Vegetarian",
    ingredients: [
      "1/2 cup oats",
      "1 cup milk",
      "1 banana",
      "A few nuts",
      "1 teaspoon honey",
    ],
    instructions: [
      "Add oats and milk to a saucepan.",
      "Cook until the oats become soft.",
      "Transfer to a serving bowl.",
      "Add banana, nuts and honey.",
      "Serve warm.",
    ],
  },
];

export default function Recipes() {
  const [search, setSearch] = useState("");
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const filteredRecipes = recipes.filter((recipe) =>
    recipe.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <nav className="navbar">
        <h2>🥗 MealMate</h2>
        <div>
          <a href="/">Home</a>
          <a href="/recipes">Recipes</a>
          <a href="/planner">Meal Planner</a>
          <a href="/assistant">AI Assistant</a>
        </div>
      </nav>

      <section className="recipes-page">
        {selectedRecipe ? (
          <>
            <button
              onClick={() => setSelectedRecipe(null)}
              className="recipe-search"
            >
              ← Back to Recipes
            </button>

            <h1>
              {selectedRecipe.emoji} {selectedRecipe.name}
            </h1>

            <p>
              {selectedRecipe.category} | {selectedRecipe.time}
            </p>

            <h2>🥕 Ingredients</h2>
            <ul>
              {selectedRecipe.ingredients.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h2>👩‍🍳 Preparation Steps</h2>
            <ol>
              {selectedRecipe.instructions.map((step, index) => (
                <li key={index}>{step}</li>
              ))}
            </ol>
          </>
        ) : (
          <>
            <h1>Explore Recipes 🍽️</h1>
            <p>Find delicious meals for every part of your day.</p>

            <input
              type="text"
              placeholder="Search for a recipe..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="recipe-search"
            />

            <div className="recipe-container">
              {filteredRecipes.length > 0 ? (
                filteredRecipes.map((recipe) => (
                  <div
                    className="recipe-card"
                    key={recipe.name}
                    onClick={() => setSelectedRecipe(recipe)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setSelectedRecipe(recipe);
                      }
                    }}
                  >
                    <span>{recipe.emoji}</span>
                    <h3>{recipe.name}</h3>
                    <p>{recipe.category}</p>
                    <p>⏰ {recipe.time}</p>
                    <p>{recipe.type}</p>
                    <p>View Recipe →</p>
                  </div>
                ))
              ) : (
                <p>No recipes found. Try another search!</p>
              )}
            </div>
          </>
        )}
      </section>
    </main>
  );
}
