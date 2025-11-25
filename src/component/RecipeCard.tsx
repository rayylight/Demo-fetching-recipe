
import type { Recipe } from "../constant/recipeType";


interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard= ({ recipe }:RecipeCardProps) => {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 w-64">
      <img
        src={recipe.image}
        alt={recipe.name}
        className="rounded-lg w-full h-40 object-cover"
      />
      <h2 className="text-lg font-bold mt-3">{recipe.name}</h2>

      <p className="text-sm text-gray-600">
        <strong>Prep:</strong> {recipe.prepTimeMinutes} mins •
        <strong> Cook:</strong> {recipe.cookTimeMinutes} mins
      </p>

      <p className="text-sm text-gray-800 mt-2">
        <strong>Cuisine:</strong> {recipe.cuisine}
      </p>

      <p className="text-sm mt-1">
        <strong>Difficulty:</strong> {recipe.difficulty}
      </p>

      <p className="text-sm mt-1">
        <strong>Rating:</strong> ⭐ {recipe.rating} ({recipe.reviewCount} reviews)
      </p>

      <div className="flex flex-wrap gap-1 mt-2">
        {recipe.tags.map((tag, index) => (
          <span
            key={index}
            className="bg-gray-200 px-2 py-1 rounded-full text-xs"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};

export default RecipeCard;
