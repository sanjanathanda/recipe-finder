import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

function RecipeCard({ recipe }) {
  const [isSaved, setIsSaved] = useState(false);

  // Check if recipe is already saved
  useEffect(() => {
    const savedRecipes = JSON.parse(localStorage.getItem("favorites")) || [];
    setIsSaved(savedRecipes.some(r => r.idMeal === recipe.idMeal));
  }, [recipe.idMeal]);

  // Toggle save recipe
  const toggleSave = () => {
    const savedRecipes = JSON.parse(localStorage.getItem("favorites")) || [];
    let updated;

    if (isSaved) {
      // Remove from favorites
      updated = savedRecipes.filter(r => r.idMeal !== recipe.idMeal);
    } else {
      // Add to favorites
      updated = [...savedRecipes, recipe];
    }

    localStorage.setItem("favorites", JSON.stringify(updated));
    setIsSaved(!isSaved);
  };

  return (
    <div className="card">
      <img src={recipe.strMealThumb} alt={recipe.strMeal} />
      <div className="card-content">
        <h3>{recipe.strMeal}</h3>
        <Link to={`/recipe/${recipe.idMeal}`}>
          <button className="btn">View Recipe</button>
        </Link>
        <button
          className={`btn save ${isSaved ? "active" : ""}`}
          onClick={toggleSave}
        >
          {isSaved ? "💖 Saved" : "🤍 Save"}
        </button>
      </div>
    </div>
  );
}

export default RecipeCard;
