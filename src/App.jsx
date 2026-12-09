import { useState } from "react";
import "./App.css";

function App() {
  const [text, setText] = useState("");
  const [textCase, settextCase] = useState("");

  function handelText(event) {
    const inputValue = event.target.value;

    setText(inputValue);
  }

  return (
    <>
      <div className="main-box">
        <h1>Text Cased Converter</h1>

        <input
          type="text"
          placeholder="Enter Your Text"
          onChange={handelText}
        />

        <button
          className="uppercase-btn"
          onClick={() => {
            settextCase("uppercase");
          }}
        >
          Uppercase
        </button>
        <button
          className="lowercase-btn"
          onClick={() => {
            settextCase("lowercase");
          }}
        >
          Lowercase
        </button>
        <button
          className="capitalize-btn"
          onClick={() => {
            settextCase("capitalize");
          }}
        >
          Capitalize
        </button>

        <h2>Result:</h2>
        <p className="result" style={{ textTransform: textCase }}>
          {text}
        </p>
      </div>
    </>
  );
}

export default App;
