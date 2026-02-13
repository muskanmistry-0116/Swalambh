import { useState } from "react";

function App() {
  const [input, setInput] = useState("");
  const [result, setResult] = useState(null);

  const handleScan = async () => {
    try {
      const response = await fetch("http://localhost:5000/scan", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ item: input }),
      });

      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>E-Waste Scanner</h1>

      <input
        type="text"
        placeholder="Enter e-waste item"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <button onClick={handleScan} style={{ marginLeft: "10px" }}>
        Scan
      </button>

      {result && (
        <div style={{ marginTop: "20px" }}>
          <p><strong>Item:</strong> {result.item}</p>
          <p><strong>Harmful Material:</strong> {result.harmful_material}</p>
          <p><strong>Recycle Method:</strong> {result.recycle_method}</p>
        </div>
      )}
    </div>
  );
}

export default App;