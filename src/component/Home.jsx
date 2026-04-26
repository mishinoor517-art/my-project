import React, { useState } from "react";

export default function Home() {
  const [text, setText] = useState("");
  const [mode, setMode] = useState("light");

  const handleUppercase = () => setText(text.toUpperCase());
  const handleLowercase = () => setText(text.toLowerCase());
  const handleClear = () => setText("");

  // Background themes
  const getBackground = () => {
    if (mode === "dark") return "#121212";
    if (mode === "blue") return "#0f172a";
    if (mode === "purple") return "#2e1065";
    if (mode === "green") return "#022c22";
    return "#ffffff";
  };

  const getTextColor = () => (mode === "light" ? "black" : "white");

  // Button style helper
  const btnStyle = (bg) => ({
    backgroundColor: bg,
    color: "white",
    border: "none",
    padding: "8px 12px",
    borderRadius: "6px",
    cursor: "pointer",
    marginLeft: "8px",
    fontWeight: "bold"
  });

  return (
    <div
      style={{
        padding: "20px",
        backgroundColor: getBackground(),
        color: getTextColor(),
        minHeight: "100vh",
        transition: "0.3s"
      }}
    >
      {/* 🔥 Header */}
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <h2>📝 Text Utility App</h2>

        {/* 🌈 Theme Buttons */}
        <div>
          <button style={btnStyle("#f1f5f9")} onClick={() => setMode("light")}>
            Light
          </button>

          <button style={btnStyle("#111827")} onClick={() => setMode("dark")}>
            Dark
          </button>

          <button style={btnStyle("#2563eb")} onClick={() => setMode("blue")}>
            Blue
          </button>

          <button style={btnStyle("#7c3aed")} onClick={() => setMode("purple")}>
            Purple
          </button>

          <button style={btnStyle("#16a34a")} onClick={() => setMode("green")}>
            Green
          </button>
        </div>
      </div>

      {/* ✏️ Textarea */}
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows="7"
        placeholder="Enter your text here..."
        style={{
          width: "100%",
          padding: "12px",
          marginTop: "15px",
          borderRadius: "8px",
          border: "1px solid gray",
          fontSize: "16px"
        }}
      />

      {/* 🔘 Action Buttons */}
      <div style={{ marginTop: "12px" }}>
        <button style={btnStyle("#f59e0b")} onClick={handleUppercase}>
          UPPERCASE
        </button>

        <button style={btnStyle("#3b82f6")} onClick={handleLowercase}>
          lowercase
        </button>

        <button style={btnStyle("#ef4444")} onClick={handleClear}>
          Clear
        </button>
      </div>

      {/* 📊 Info */}
      <div style={{ marginTop: "20px" }}>
        <p>📌 Words: {text.split(" ").filter((w) => w !== "").length}</p>
        <p>📌 Characters: {text.length}</p>
      </div>

      {/* 👀 Preview */}
      <div style={{ marginTop: "15px" }}>
        <h3>Preview</h3>
        <p>{text || "Nothing to preview"}</p>
      </div>
    </div>
  );
}