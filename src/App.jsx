import React, { useMemo, useState } from "react";

function TechItem({ tech, onToggleFavorite }) {
  return (
    <li className={`item ${tech.favorite ? "fav" : ""}`}>
      <div className="techName">
        <strong>{tech.name}</strong>
        <span className="small">
          Estado: {tech.favorite ? "⭐ Favorita" : "Normal"}
        </span>
      </div>

      <button
        className="favBtn"
        onClick={() => onToggleFavorite(tech.id)}
        aria-label={tech.favorite ? "Quitar de favoritas" : "Marcar como favorita"}
        title={tech.favorite ? "Quitar de favoritas" : "Marcar como favorita"}
      >
        <span className="star">{tech.favorite ? "★" : "☆"}</span>
        {tech.favorite ? "Quitar" : "Favorita"}
      </button>
    </li>
  );
}

function AddTechForm({ onAdd }) {
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    const cleaned = name.trim();
    if (!cleaned) return;

    onAdd(cleaned);
    setName("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="formRow">
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Ej: Edge AI, WebAssembly, Digital Twins..."
          maxLength={40}
        />
        <button type="submit">Agregar</button>
      </div>
      <div className="badge">
        Tip: escribe una tecnología y presiona “Agregar”.
      </div>
    </form>
  );
}

const INITIAL_TECHS = [
  { id: 1, name: "IA Generativa", favorite: true },
  { id: 2, name: "Computación Cuántica", favorite: false },
  { id: 3, name: "Blockchain (Web3)", favorite: false },
  { id: 4, name: "Internet de las Cosas (IoT)", favorite: true },
];

export default function App() {
  const [techs, setTechs] = useState(INITIAL_TECHS);

  const favoritesCount = useMemo(
    () => techs.filter((t) => t.favorite).length,
    [techs]
  );

  function toggleFavorite(id) {
    setTechs((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, favorite: !t.favorite } : t
      )
    );
  }

  function addTech(name) {
    setTechs((prev) => {
      const exists = prev.some(
        (t) => t.name.toLowerCase() === name.toLowerCase()
      );
      if (exists) return prev;

      const nextId = prev.length
        ? Math.max(...prev.map((t) => t.id)) + 1
        : 1;

      return [{ id: nextId, name, favorite: false }, ...prev];
    });
  }

  return (
    <div className="container">
      <div className="header">
        <div>
          <h1 className="title">Panel de Tecnologías Emergentes</h1>
          <p className="subtitle">
            Visualiza, agrega nuevas tecnologías y marca tus favoritas sin recargar la página.
          </p>
        </div>

        <div className="pill">
          <span>⭐ Favoritas:</span>
          <strong>{favoritesCount}</strong>
        </div>
      </div>

      <div className="grid">
        <div className="card">
          <h3 style={{ margin: 0 }}>Agregar tecnología</h3>
          <p className="subtitle" style={{ marginTop: 8 }}>
            Usa el formulario para añadir una tecnología emergente a la lista.
          </p>
          <AddTechForm onAdd={addTech} />
        </div>

        <div className="card">
          <h3 style={{ margin: 0 }}>Lista de tecnologías</h3>
          <p className="subtitle" style={{ marginTop: 8 }}>
            Pulsa la estrella para marcar o desmarcar como favorita.
          </p>

          <ul className="list" style={{ marginTop: 12 }}>
            {techs.map((tech) => (
              <TechItem
                key={tech.id}
                tech={tech}
                onToggleFavorite={toggleFavorite}
              />
            ))}
          </ul>

          {techs.length === 0 && (
            <div className="badge" style={{ marginTop: 12 }}>
              Aún no hay tecnologías registradas.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
