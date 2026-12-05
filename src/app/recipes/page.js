
"use client";

import { useState } from "react";

const recipes = [
  {
    name: "Vegetable Salad",
    category: "Healthy",
    time: "15 minutes",
    emoji: "🥗",
    type: "Vegetarian",
  },
  {
    name: "Paneer Rice Bowl",
    category: "Lunch",
    time: "25 minutes",
    emoji: "🍚",
    type: "Vegetarian",
  },
  {
    name: "Fruit Smoothie",
    category: "Breakfast",
    time: "10 minutes",
    emoji: "🥤",
    type: "Vegetarian",
  },
  {
    name: "Pasta",
    category: "Dinner",
    time: "30 minutes",
    emoji: "🍝",
    type: "Vegetarian",
  },
  {
    name: "Grilled Sandwich",
    category: "Snacks",
    time: "15 minutes",
    emoji: "🥪",
    type: "Vegetarian",
  },
  {
    name: "Oats Bowl",
    category: "Breakfast",
    time: "10 minutes",
    emoji: "🥣",
    type: "Vegetarian",
  },
];

export default function Recipes() {
  const [search, setSearch] = useState("");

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
              <div className="recipe-card" key={recipe.name}>
                <span>{recipe.emoji}</span>
                <h3>{recipe.name}</h3>
                <p>{recipe.category}</p>
                <p>⏰ {recipe.time}</p>
                <p>{recipe.type}</p>
              </div>
            ))
          ) : (
            <p>No recipes found. Try another search!</p>
          )}
        </div>
      </section>
    </main>
  );
}
