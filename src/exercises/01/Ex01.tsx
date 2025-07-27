import "./style.css";

function TextEditor() {
  return (
    <div className="text-editor">
      <div className="controls">
        <div className="control-group">
          <label>Font Size</label>
          <input type="number" min="12" max="48" value="16" />
        </div>

        <div className="control-group">
          <label>Bold</label>
          <button>B</button>
        </div>

        <div className="control-group">
          <label>Color</label>
          <select>
            <option value="black">Black</option>
            <option value="red">Red</option>
            <option value="blue">Blue</option>
          </select>
        </div>
      </div>

      <div className="preview">
        <p>Preview your text styles here</p>
      </div>

      <button className="reset">Reset All</button>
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
