
import { useGetrecipe } from "../hooks/useGetrecipe";
import RecipeCard from "./RecipeCard";



const RecipeList= () => {
    const {recipes} =useGetrecipe()
    // if(status===pending)
    //   return<p>recipe isloading</p>
    //   if(status===loading){
    //     return<p>loading recipes</p>
    //   }
  return (
    
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 p-4">
      {recipes.map((recipe) => (
        <RecipeCard key={recipe.id} recipe={recipe} />
      ))}
    </div>
  );
};

export default RecipeList;
