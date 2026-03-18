import { useState, useEffect } from "react";
import { motion } from "framer-motion";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [title, setTitle] = useState("");
  const [ingredients, setIngredients] = useState("");
  const [image, setImage] = useState(null);
  const [suggestion, setSuggestion] = useState("");
  const [loading, setLoading] = useState(false);

  const API_KEY = "YOUR_OPENAI_API_KEY";

  useEffect(() => {
    const saved = localStorage.getItem("recipes");
    if (saved) setRecipes(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("recipes", JSON.stringify(recipes));
  }, [recipes]);

  const getAISuggestion = async () => {
    if (!ingredients) return;

    setLoading(true);

    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${API_KEY}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            {
              role: "user",
              content: `Suggest ingredient substitutes for: ${ingredients}`,
            },
          ],
        }),
      });

      const data = await res.json();
      setSuggestion(data.choices[0].message.content);
    } catch (err) {
      setSuggestion("⚠️ AI not working, try again");
    }

    setLoading(false);
  };

  const handleAdd = () => {
    if (!title || !ingredients) return;

    const newRecipe = {
      title,
      ingredients,
      image,
      suggestion,
    };

    setRecipes([newRecipe, ...recipes]);
    setTitle("");
    setIngredients("");
    setImage(null);
    setSuggestion("");
  };

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) setImage(URL.createObjectURL(file));
  };

  return (
    <div style={styles.container}>
      <h1>🍽 Smart Recipe AI</h1>

      <div style={styles.form}>
        <input
          style={styles.input}
          placeholder="Recipe name"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />

        <textarea
          style={styles.textarea}
          placeholder="Enter ingredients"
          value={ingredients}
          onChange={(e) => setIngredients(e.target.value)}
        />

        <input type="file" onChange={handleImage} />

        <button onClick={getAISuggestion} style={styles.aiBtn}>
          🤖 Get AI Suggestion
        </button>

        {loading && <p>Thinking...</p>}

        {suggestion && <p style={styles.suggestion}>{suggestion}</p>}

        <button onClick={handleAdd} style={styles.addBtn}>
          Add Recipe
        </button>
      </div>

      <div style={styles.grid}>
        {recipes.map((r, i) => (
          <motion.div
            key={i}
            style={styles.card}
            whileHover={{ scale: 1.05 }}
          >
            {r.image && <img src={r.image} style={styles.image} />}
            <h3>{r.title}</h3>
            <p>{r.ingredients}</p>
            <p style={styles.suggestion}>{r.suggestion}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "20px",
    background: "#121212",
    color: "#fff",
    minHeight: "100vh",
  },
  form: {
    background: "#1e1e1e",
    padding: "15px",
    borderRadius: "10px",
    marginBottom: "20px",
  },
  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
  },
  textarea: {
    width: "100%",
    padding: "10px",
    marginBottom: "10px",
  },
  aiBtn: {
    background: "#6200ea",
    color: "#fff",
    padding: "10px",
    marginRight: "10px",
  },
  addBtn: {
    background: "#03dac6",
    padding: "10px",
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
    gap: "15px",
  },
  card: {
    background: "#1e1e1e",
    padding: "10px",
    borderRadius: "10px",
  },
  image: {
    width: "100%",
    borderRadius: "10px",
  },
  suggestion: {
    color: "#00ff9f",
  },
};

export default App;