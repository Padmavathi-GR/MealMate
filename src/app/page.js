
const meals = [
  {
    name: "Breakfast",
    food: "Avocado Toast",
    time: "8:00 AM",
    emoji: "🥑",
  },
  {
    name: "Lunch",
    food: "Healthy Veggie Bowl",
    time: "1:00 PM",
    emoji: "🥗",
  },
  {
    name: "Evening Snack",
    food: "Fresh Fruit Salad",
    time: "4:30 PM",
    emoji: "🍓",
  },
  {
    name: "Dinner",
    food: "Paneer Rice Bowl",
    time: "8:00 PM",
    emoji: "🍚",
  },
];

export default function Home() {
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

      <section className="dashboard">
        <div className="welcome">
          <h1>Your Daily Meal Dashboard</h1>
          <p>Eat healthy, stay happy and make every meal count!</p>
        </div>

        <h2>Today's Meals</h2>

        <div className="meal-container">
          {meals.map((meal) => (
            <div className="meal-card" key={meal.name}>
              <span className="meal-emoji">{meal.emoji}</span>
              <h3>{meal.name}</h3>
              <p>{meal.food}</p>
              <small>{meal.time}</small>
            </div>
          ))}
        </div>

        <section className="nutrition">
          <h2>Daily Nutrition Overview</h2>

          <div className="nutrition-container">
            <div>
              <h3>1,850</h3>
              <p>Calories (kcal)</p>
            </div>

            <div>
              <h3>65g</h3>
              <p>Protein</p>
            </div>

            <div>
              <h3>220g</h3>
              <p>Carbohydrates</p>
            </div>

            <div>
              <h3>55g</h3>
              <p>Fat</p>
            </div>
          </div>
        </section>

        <section className="ai-section">
          <h2>✨ Meet Your MealMate AI</h2>
          <p>
            Need help deciding what to eat?
            Let AI suggest meals based on your preferences!
          </p>
          <button>Get AI Recommendations</button>
        </section>
      </section>
    </main>
  );
}
