import React, { useState, useEffect } from "react";
import RecipeCard from "../components/RecipeCard";

function Home() {
  const [query, setQuery] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [recommended, setRecommended] = useState([]);

  // Fetch recipes based on search
  const fetchRecipes = async () => {
    if (!query.trim()) return;
    setLoading(true);
    const res = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${query}`);
    const data = await res.json();
    setRecipes(data.meals || []);
    setLoading(false);
  };

  // Fetch random recipe
  const fetchRandomRecipe = async () => {
    setLoading(true);
    const res = await fetch("https://www.themealdb.com/api/json/v1/1/random.php");
    const data = await res.json();
    setRecipes(data.meals || []);
    setLoading(false);
  };

  // Fetch recommended recipes (3 random)
  const fetchRecommended = async () => {
    const recs = [];
    for (let i = 0; i < 3; i++) {
      const res = await fetch("https://www.themealdb.com/api/json/v1/1/random.php");
      const data = await res.json();
      recs.push(data.meals[0]);
    }
    setRecommended(recs);
  };

  useEffect(() => {
    fetchRecommended();
  }, []);

  return (
    <div className="container">
      <h1>Find Delicious Recipes 🍴</h1>
      <div className="search-box">
        <input
          type="text"
          placeholder="Search by recipe name..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <button className="btn" onClick={fetchRecipes}>Search</button>
        <button className="btn random" onClick={fetchRandomRecipe}>🎲 Surprise Me</button>
      </div>

      {loading && <p className="loading">Loading recipes...</p>}

      {recipes.length > 0 && (
        <>
          <h2>Search Results</h2>
          <div className="grid">
            {recipes.map((recipe) => (
              <RecipeCard key={recipe.idMeal} recipe={recipe} />
            ))}
          </div>
        </>
      )}

      <h2>Recommended Recipes</h2>
      <div className="grid">
        {recommended.map((recipe) => (
          <RecipeCard key={recipe.idMeal} recipe={recipe} />
        ))}
      </div>

      
    </div>
  );
}

export default Home;
