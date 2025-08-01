import { useState } from "react";
import "./style.css";

function TextEditor() {
  const [styles, setStyles] = useState({
    fontSize: 16,
    isBold: false,
    textColor: "black",
  });

  function handleFontSizeChange(e: React.ChangeEvent<HTMLInputElement>) {
    setStyles((prev) => ({
      ...prev,
      fontSize: parseInt(e.target.value),
    }));
  }

  function handleBoldToggle() {
    setStyles((prev) => ({
      ...prev,
      isBold: !prev.isBold,
    }));
  }

  function handleColorChange(e: React.ChangeEvent<HTMLSelectElement>) {
    setStyles((prev) => ({
      ...prev,
      textColor: e.target.value,
    }));
  }

  function handleReset() {
    setStyles({
      fontSize: 16,
      isBold: false,
      textColor: "black",
    });
  }

  return (
    <div className="text-editor">
      <div className="controls">
        <div className="control-group">
          <label>Font Size</label>
          <input
            type="number"
            min="12"
            max="48"
            value={styles.fontSize}
            onChange={handleFontSizeChange}
          />
        </div>

        <div className="control-group">
          <label>Bold</label>
          <button
            onClick={handleBoldToggle}
            style={{ fontWeight: styles.isBold ? "bold" : "normal" }}
          >
            B
          </button>
        </div>

        <div className="control-group">
          <label>Color</label>
          <select value={styles.textColor} onChange={handleColorChange}>
            <option value="black">Black</option>
            <option value="red">Red</option>
            <option value="blue">Blue</option>
          </select>
        </div>
      </div>

      <div className="preview">
        <p
          style={{
            fontSize: `${styles.fontSize}px`,
            fontWeight: styles.isBold ? "bold" : "normal",
            color: styles.textColor,
          }}
        >
          Preview your text styles here
        </p>
      </div>

      <button className="reset" onClick={handleReset}>
        Reset All
      </button>
    </div>
  );
}

export default function Ex01() {
  return (
    <div className="container">
      <h2>Simple Text Editor</h2>
      <TextEditor />
    </div>
  );
}
