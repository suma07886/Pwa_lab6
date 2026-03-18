import { useState } from "react";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [suggestions, setSuggestions] = useState("");

  // Simple AI suggestion logic
  const getSuggestion = (ingredients) => {
    let text = ingredients.toLowerCase();

    if (text.includes("tomato")) {
      return "🍅 No tomatoes? Try using tamarind or ketchup.";
    } else if (text.includes("milk")) {
      return "🥛 No milk? Use water + butter or plant milk.";
    } else if (text.includes("egg")) {
      return "🥚 No eggs? Try banana or curd as a substitute.";
    } else if (text.includes("butter")) {
      return "🧈 No butter? Use oil or ghee.";
    } else {
      return "✨ Try experimenting with similar spices or vegetables!";
    }
  };

  const addRecipe = () => {
    if (!title || !ingredients) return;

    const newRecipe = {
      title,
      ingredients,
      suggestion: getSuggestion(ingredients),
    };

    setRecipes([...recipes, newRecipe]);
    setTitle("");
    setIngredients("");
    setSuggestions("");
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🍽 Digital Recipe Swap</h1>

      <input
        type="text"
        placeholder="Recipe Name"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={{ display: "block", marginBottom: "10px", padding: "8px" }}
      />

      <textarea
        placeholder="Enter ingredients..."
        value={ingredients}
        onChange={(e) => {
          setIngredients(e.target.value);
          setSuggestions(getSuggestion(e.target.value));
        }}
        style={{ display: "block", marginBottom: "10px", padding: "8px" }}
      />

      <button onClick={addRecipe} style={{ padding: "10px" }}>
        Add Recipe
      </button>

      {suggestions && (
        <p style={{ marginTop: "10px", color: "green" }}>
          💡 Suggestion: {suggestions}
        </p>
      )}

      <hr />

      <h2>📖 Recipes</h2>

      {recipes.map((recipe, index) => (
        <div
          key={index}
          style={{
            border: "1px solid gray",
            padding: "10px",
            marginTop: "10px",
            borderRadius: "10px",
          }}
        >
          <h3>{recipe.title}</h3>
          <p><strong>Ingredients:</strong> {recipe.ingredients}</p>
          <p style={{ color: "green" }}>
            💡 {recipe.suggestion}
          </p>
        </div>
      ))}
    </div>
  );
}

export default App;