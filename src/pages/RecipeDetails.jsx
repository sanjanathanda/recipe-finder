import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function RecipeDetails() {
  const { id } = useParams();
  const [recipe, setRecipe] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      const res = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`);
      const data = await res.json();
      setRecipe(data.meals[0]);
    };
    fetchRecipe();
  }, [id]);

  if (!recipe) return <p className="loading">Loading recipe...</p>;

  return (
    <div className="details">
      <h2>{recipe.strMeal}</h2>
      <img src={recipe.strMealThumb} alt={recipe.strMeal} />
      <h3>Ingredients</h3>
      <ul>
        {Array.from({ length: 20 }, (_, i) => i + 1)
          .map(i => recipe[`strIngredient${i}`])
          .filter(Boolean)
          .map((ing, idx) => <li key={idx}>{ing}</li>)}
      </ul>
      <h3>Instructions</h3>
      <p>{recipe.strInstructions}</p>
    </div>
  );
}

export default RecipeDetails;
