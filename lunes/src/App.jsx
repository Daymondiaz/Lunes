import { useState } from "react";
import "./App.css";

function App() {
  const [meta, setMeta] = useState(0);
  const [ahorro, setAhorro] = useState(0);
  const [input, setInput] = useState("");

  const agregarAhorro = () => {
    setAhorro(ahorro + Number(input));
    setInput("");
  };

  const progreso = meta > 0 ? (ahorro / meta) * 100 : 0;

  return (
    <div style={{ textAlign: "center", padding: "20px" }}>
      <h1>💰 Mi Meta de Ahorro</h1>

      <input
        type="number"
        placeholder="Define tu meta"
        onChange={(e) => setMeta(Number(e.target.value))}
      />

      <h2>Meta: ${meta}</h2>
      <h3>Ahorrado: ${ahorro}</h3>

      <input
        type="number"
        placeholder="¿Cuánto ahorras hoy?"
        value={input}
        onChange={(e) => setInput(e.target.value)}
      />

      <br /><br />

      <button onClick={agregarAhorro}>Agregar</button>

      <div style={{ marginTop: "20px" }}>
        <p>Progreso: {progreso.toFixed(1)}%</p>
        <div
          style={{
            width: "100%",
            height: "20px",
            background: "#ccc",
          }}
        >
          <div
            style={{
              width: `${progreso}%`,
              height: "100%",
              background: "green",
            }}
          ></div>
        </div>
      </div>
    </div>
  );
}

export default App;