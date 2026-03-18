import { useState, useEffect } from "react";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [image, setImage] = useState(null);
  const [suggestion, setSuggestion] = useState("");

  // Load saved recipes
  useEffect(() => {
    const saved = localStorage.getItem("recipes");
    if (saved) setRecipes(JSON.parse(saved));
  }, []);

  // Save recipes
  useEffect(() => {
    localStorage.setItem("recipes", JSON.stringify(recipes));
  }, [recipes]);

  // AI-like suggestion logic
  const getSuggestion = (text) => {
    text = text.toLowerCase();

    if (text.includes("tomato"))
      return "🍅 No tomatoes? Try tamarind or curd.";
    if (text.includes("milk"))
      return "🥛 No milk? Use plant milk or water + butter.";
    if (text.includes("egg"))
      return "🥚 No eggs? Use banana or yogurt.";
    if (text.includes("butter"))
      return "🧈 No butter? Use oil or ghee.";

    return "✨ Try similar spices or seasonal veggies!";
  };

  const handleAdd = () => {
    if (!title || !ingredients) return;

    const newRecipe = {
      title,
      ingredients,
      image,
      suggestion: getSuggestion(ingredients),
    };

    setRecipes([newRecipe, ...recipes]);
    setTitle("");
    setIngredients("");
    setImage(null);
    setSuggestion("");
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>🍽 Recipe Swap</h1>

      <div style={styles.form}>
        <input
          style={styles.input}
          placeholder="Recipe Name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          style={styles.textarea}
          placeholder="Enter ingredients..."
          value={ingredients}
          onChange={(e) => {
            setIngredients(e.target.value);
            setSuggestion(getSuggestion(e.target.value));
          }}
        />

        <input type="file" onChange={handleImage} />

        {suggestion && (
          <p style={styles.suggestion}>💡 {suggestion}</p>
        )}

        <button style={styles.button} onClick={handleAdd}>
          Add Recipe
        </button>
      </div>

      <div style={styles.grid}>
        {recipes.map((r, i) => (
          <div key={i} style={styles.card}>
            {r.image && (
              <img src={r.image} alt="" style={styles.image} />
            )}
            <h3>{r.title}</h3>
            <p><b>Ingredients:</b> {r.ingredients}</p>
            <p style={styles.suggestion}>💡 {r.suggestion}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    fontFamily: "Arial",
    background: "#f5f5f5",
    minHeight: "100vh",
  },
  heading: {
    textAlign: "center",
    color: "#333",
  },
  form: {
    background: "#fff",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "20px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  input: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
  },
  textarea: {
    width: "100%",
    padding: "8px",
    marginBottom: "10px",
  },
  button: {
    padding: "10px",
    background: "#4CAF50",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "15px",
  },
  card: {
    background: "#fff",
    padding: "10px",
    borderRadius: "10px",
    boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
  },
  image: {
    width: "100%",
    borderRadius: "10px",
    marginBottom: "10px",
  },
  suggestion: {
    color: "green",
  },
};

export default App;