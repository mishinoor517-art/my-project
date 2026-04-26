import React, { useState } from "react";

export default function Textform(props) {
  // ✅ State
  const [text, setText] = useState("");

  // ✅ Uppercase function
  const handleUppercase = () => {
    let newText = text.toUpperCase();
    setText(newText);
  };

  // ✅ Lowercase function
  const handleLowercase = () => {
    let newText = text.toLowerCase();
    setText(newText);
  };

  // ✅ Text change handler
  const handleChange = (event) => {
    setText(event.target.value);
  };

  return (
    <>
      <div>
        <h1>{props.heading}</h1>

        <div className="mb-3">
          <textarea
            className="form-control"
            id="myBox"
            rows="10"
            value={text}
            onChange={handleChange}
          ></textarea>

          {/* Buttons */}
          <button
            className="btn btn-primary my-3"
            onClick={handleUppercase}
          >
            Convert to Uppercase
          </button>

          <button
            className="btn btn-secondary my-3 mx-2"
            onClick={handleLowercase}
          >
            Convert to Lowercase
          </button>
        </div>
      </div>

      {/* Text Summary */}
      <div className="container2">
        <h2>YOUR TEXT SUMMARY</h2>

        <p>
          {text.split(" ").filter((word) => word.length !== 0).length} words and{" "}
          {text.length} characters
        </p>

        <p>
          {0.008 * text.split(" ").filter((word) => word.length !== 0).length} Minutes read
        </p>

        <h2>PREVIEW</h2>
        <p>{text.length > 0 ? text : "Nothing to preview!"}</p>
      </div>
    </>
  );
}