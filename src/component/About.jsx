import React, { useState } from "react";

export default function About() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div>
      {/* Dark Mode Toggle */}
      <div className="text-end mb-3">
        <div className="form-check form-switch d-inline-block">
          <input
            className="form-check-input"
            type="checkbox"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
            style={{ cursor: "pointer" }}
          />
          <label className="form-check-label">
            {darkMode ? "🌙 Dark" : "☀️ Light"}
          </label>
        </div>
      </div>

      {/* CONTENT */}
      <div className="container mt-2">
        <h2 className="text-center mb-3">About Accordion</h2>

        {/* ACCORDION */}
        <div
          className="accordion w-75 mx-auto"
          id="accordionExample"
          style={{
            backgroundColor: darkMode ? "#333" : "transparent",
            padding: "15px",
            borderRadius: "10px",
            border: darkMode ? "2px solid #555" : "2px solid #000",
          }}
        >

          {/* ITEM 1 */}
          <div className="accordion-item" style={{ backgroundColor: "transparent", border: "none" }}>
            <h2 className="accordion-header">
              <button
                className="accordion-button"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseOne"
                style={{
                  backgroundColor: darkMode ? "#444" : "#f8f9fa",
                  color: darkMode ? "#fff" : "#000",
                }}
              >
                Accordion Item #1
              </button>
            </h2>

            <div id="collapseOne" className="accordion-collapse collapse show">
              <div
                className="accordion-body"
                style={{
                  backgroundColor: darkMode ? "#444" : "#fff",
                  color: darkMode ? "#fff" : "#000",
                }}
              >
                First item content
              </div>
            </div>
          </div>

          {/* ITEM 2 */}
          <div className="accordion-item" style={{ backgroundColor: "transparent", border: "none" }}>
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseTwo"
                style={{
                  backgroundColor: darkMode ? "#444" : "#f8f9fa",
                  color: darkMode ? "#fff" : "#000",
                }}
              >
                Accordion Item #2
              </button>
            </h2>

            <div id="collapseTwo" className="accordion-collapse collapse">
              <div
                className="accordion-body"
                style={{
                  backgroundColor: darkMode ? "#444" : "#fff",
                  color: darkMode ? "#fff" : "#000",
                }}
              >
                Second item content
              </div>
            </div>
          </div>

          {/* ITEM 3 */}
          <div className="accordion-item" style={{ backgroundColor: "transparent", border: "none" }}>
            <h2 className="accordion-header">
              <button
                className="accordion-button collapsed"
                type="button"
                data-bs-toggle="collapse"
                data-bs-target="#collapseThree"
                style={{
                  backgroundColor: darkMode ? "#444" : "#f8f9fa",
                  color: darkMode ? "#fff" : "#000",
                }}
              >
                Accordion Item #3
              </button>
            </h2>

            <div id="collapseThree" className="accordion-collapse collapse">
              <div
                className="accordion-body"
                style={{
                  backgroundColor: darkMode ? "#444" : "#fff",
                  color: darkMode ? "#fff" : "#000",
                }}
              >
                Third item content
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}