import { useState } from "react";
import "./App.css";

const COLORS = {
  black: {
    value: 0,
    multiplier: 1,
    tolerance: null,
    color: "#000000",
    name: "Negro",
  },
  brown: {
    value: 1,
    multiplier: 10,
    tolerance: 1,
    color: "#8B4513",
    name: "Café",
  },
  red: {
    value: 2,
    multiplier: 100,
    tolerance: 2,
    color: "#FF0000",
    name: "Rojo",
  },
  orange: {
    value: 3,
    multiplier: 1000,
    tolerance: null,
    color: "#FFA500",
    name: "Naranja",
  },
  yellow: {
    value: 4,
    multiplier: 10000,
    tolerance: null,
    color: "#FFFF00",
    name: "Amarillo",
  },
  green: {
    value: 5,
    multiplier: 100000,
    tolerance: 0.5,
    color: "#00FF00",
    name: "Verde",
  },
  blue: {
    value: 6,
    multiplier: 1000000,
    tolerance: 0.25,
    color: "#0000FF",
    name: "Azul",
  },
  violet: {
    value: 7,
    multiplier: 10000000,
    tolerance: 0.1,
    color: "#8B00FF",
    name: "Violeta",
  },
  gray: {
    value: 8,
    multiplier: 100000000,
    tolerance: 0.05,
    color: "#808080",
    name: "Gris",
  },
  white: {
    value: 9,
    multiplier: 1000000000,
    tolerance: null,
    color: "#FFFFFF",
    name: "Blanco",
  },
  gold: {
    value: null,
    multiplier: 0.1,
    tolerance: 5,
    color: "#FFD700",
    name: "Dorado",
  },
  silver: {
    value: null,
    multiplier: 0.01,
    tolerance: 10,
    color: "#C0C0C0",
    name: "Plateado",
  },
};

const isDarkColor = (colorKey) =>
  ["black", "blue", "brown", "gray", "violet"].includes(colorKey);

const calculateResistance = (band1, band2, band3, multiplier, numBands) => {
  if (!band1 || !band2 || !multiplier) return null;
  let baseValue = 0;
  if (numBands === 4) {
    baseValue = COLORS[band1].value * 10 + COLORS[band2].value;
  } else {
    if (!band3) return null;
    baseValue =
      COLORS[band1].value * 100 +
      COLORS[band2].value * 10 +
      COLORS[band3].value;
  }
  return baseValue * COLORS[multiplier].multiplier;
};

const formatResistance = (value) => {
  if (!value && value !== 0) return "Selecciona colores";
  if (value >= 1000000) return `${(value / 1000000).toFixed(2)} MΩ`;
  if (value >= 1000) return `${(value / 1000).toFixed(2)} kΩ`;
  return `${value.toFixed(2)} Ω`;
};

const BandSelector = ({ numBands, onSelect }) => (
  <div className="band-selector">
    <button
      onClick={() => onSelect(4)}
      className={numBands === 4 ? "active" : ""}
    >
      4 Bandas
    </button>
    <button
      onClick={() => onSelect(5)}
      className={numBands === 5 ? "active" : ""}
    >
      5 Bandas
    </button>
  </div>
);

const ResistorVisual = ({ bands }) => {
  const totalBands = bands.filter(Boolean).length;
  const spacing = totalBands <= 4 ? 35 : 28;
  const startX = totalBands <= 4 ? 75 : 70;

  return (
    <div className="resistor-visual">
      <svg viewBox="0 0 300 100" className="resistor-svg">
        <rect
          x="50"
          y="30"
          width="200"
          height="40"
          fill="#e8dcc4"
          stroke="#333"
          strokeWidth="1.5"
          rx="3"
        />
        <line x1="0" y1="50" x2="50" y2="50" stroke="#888" strokeWidth="2" />
        <line x1="250" y1="50" x2="300" y2="50" stroke="#888" strokeWidth="2" />
        {bands.map(
          (band, i) =>
            band && (
              <rect
                key={i}
                x={startX + i * spacing}
                y="30"
                width="12"
                height="40"
                fill={COLORS[band].color}
                stroke="#000"
                strokeWidth="0.5"
              />
            )
        )}
      </svg>
    </div>
  );
};

const ColorSelector = ({ label, value, options, onChange }) => (
  <div className="color-selector">
    <label>{label}</label>
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{
        backgroundColor: value ? COLORS[value].color : "#fff",
        color: isDarkColor(value) ? "#fff" : "#000",
        border: value === "white" ? "2px solid #ddd" : "1px solid #ddd",
      }}
    >
      <option value="">-</option>
      {options.map((key) => (
        <option key={key} value={key}>
          {COLORS[key].name}
        </option>
      ))}
    </select>
  </div>
);

const ResultCard = ({ resistance, tolerance }) => (
  <div className="result-card">
    <div className="result-value">{formatResistance(resistance)}</div>
    {tolerance && <div className="result-tolerance">±{tolerance}%</div>}
  </div>
);

const ColorTable = () => (
  <details className="color-table">
    <summary>▼ Tabla de Colores</summary>
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>Color</th>
            <th>Valor</th>
            <th>Mult.</th>
            <th>Tol.</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(COLORS).map(([key, data]) => (
            <tr key={key}>
              <td>
                <div className="color-cell">
                  <div
                    className="color-box"
                    style={{
                      backgroundColor: data.color,
                      border:
                        key === "white" ? "1px solid #ddd" : "1px solid #333",
                    }}
                  />
                  <span>{data.name}</span>
                </div>
              </td>
              <td>{data.value ?? "-"}</td>
              <td>×{data.multiplier}</td>
              <td>{data.tolerance ? `±${data.tolerance}%` : "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </details>
);

const App = () => {
  const [numBands, setNumBands] = useState(4);
  const [band1, setBand1] = useState("brown");
  const [band2, setBand2] = useState("black");
  const [band3, setBand3] = useState("");
  const [multiplier, setMultiplier] = useState("red");
  const [tolerance, setTolerance] = useState("gold");

  const digitColors = Object.keys(COLORS).filter(
    (k) => COLORS[k].value !== null
  );
  const multiplierColors = Object.keys(COLORS).filter(
    (k) => COLORS[k].multiplier !== null
  );
  const toleranceColors = Object.keys(COLORS).filter(
    (k) => COLORS[k].tolerance !== null
  );

  const resistance = calculateResistance(
    band1,
    band2,
    band3,
    multiplier,
    numBands
  );
  const toleranceValue = tolerance ? COLORS[tolerance].tolerance : null;
  const bands =
    numBands === 4
      ? [band1, band2, multiplier, tolerance]
      : [band1, band2, band3, multiplier, tolerance];

  return (
    <>
      <div className="app-container">
        <div className="content">
          <h1>Calculadora de Resistencias</h1>

          <BandSelector numBands={numBands} onSelect={setNumBands} />

          <ResistorVisual bands={bands} />

          <div
            className={`selectors-grid ${numBands === 5 ? "five-bands" : ""}`}
          >
            <ColorSelector
              label="1ER DÍGITO"
              value={band1}
              options={digitColors}
              onChange={setBand1}
            />
            <ColorSelector
              label="2DO DÍGITO"
              value={band2}
              options={digitColors}
              onChange={setBand2}
            />
            {numBands === 5 && (
              <ColorSelector
                label="3ER DÍGITO"
                value={band3}
                options={digitColors}
                onChange={setBand3}
              />
            )}
          </div>

          <div className="selectors-grid two-cols">
            <ColorSelector
              label="MULTIPLICADOR"
              value={multiplier}
              options={multiplierColors}
              onChange={setMultiplier}
            />
            <ColorSelector
              label="TOLERANCIA"
              value={tolerance}
              options={toleranceColors}
              onChange={setTolerance}
            />
          </div>

          <ResultCard resistance={resistance} tolerance={toleranceValue} />

          <ColorTable />
        </div>
      </div>
    </>
  );
};

export default App;
