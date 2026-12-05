
"use client";

import { useState } from "react";

const days = [
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
  "Sunday",
];

export default function Planner() {
  const [selectedDay, setSelectedDay] = useState("Monday");

  const [meals, setMeals] = useState({
    Monday: "",
    Tuesday: "",
    Wednesday: "",
    Thursday: "",
    Friday: "",
    Saturday: "",
    Sunday: "",
  });

  function updateMeal(value) {
    setMeals({
      ...meals,
      [selectedDay]: value,
    });
  }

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

      <section className="planner-page">
        <h1>Weekly Meal Planner 📅</h1>

        <p>Plan your meals for the entire week!</p>

        <div className="planner-box">
          <label>Select a day:</label>

          <select
            value={selectedDay}
            onChange={(e) => setSelectedDay(e.target.value)}
          >
            {days.map((day) => (
              <option key={day} value={day}>
                {day}
              </option>
            ))}
          </select>

          <label>Enter your meal:</label>

          <input
            type="text"
            placeholder="Example: Vegetable Pulao"
            value={meals[selectedDay]}
            onChange={(e) => updateMeal(e.target.value)}
          />
        </div>

        <h2>Your Weekly Plan</h2>

        <div className="weekly-container">
          {days.map((day) => (
            <div className="day-card" key={day}>
              <h3>{day}</h3>
              <p>{meals[day] || "No meal planned yet"}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
