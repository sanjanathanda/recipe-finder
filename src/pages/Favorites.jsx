import React, { useEffect, useState } from "react";
import RecipeCard from "../components/RecipeCard";

function Favorites() {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem("favorites")) || [];
    setFavorites(saved);
  }, []);

  if (favorites.length === 0) return <p className="empty">No saved recipes yet!</p>;

  return (
    <div className="container">
      <h1>❤️ Saved Recipes</h1>
      <div className="grid">
        {favorites.map((recipe) => (
          <RecipeCard key={recipe.idMeal} recipe={recipe} />
        ))}
      </div>
    </div>
  );
}

export default Favorites;
