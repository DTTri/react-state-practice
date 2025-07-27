import { useReducer, useState } from "react";
import "./style.css";

function taskReducer(state, action) {
  switch (action.type) {
    default:
      return state;
  }
}

function TaskManager() {
  const [state, dispatch] = useReducer(taskReducer, {
    tasks: [],
    history: [],
  });
  const [input, setInput] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    if (!input.trim()) return;

    dispatch({
      type: "add",
      text: input,
      id: Date.now(),
    });
    setInput("");
  }

  return (
    <div className="task-manager">
      <form onSubmit={handleSubmit}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add task..."
        />
        <button type="submit">Add</button>
      </form>

      <button
        onClick={() => dispatch({ type: "undo" })}
        disabled={state.history.length === 0}
        className="undo"
      >
        Undo
      </button>

      <ul>
        {state.tasks.map((task) => (
          <li key={task.id}>
            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
              }}
              onClick={() =>
                dispatch({
                  type: "toggle",
                  id: task.id,
                })
              }
            >
              {task.text}
            </span>
            <button
              onClick={() =>
                dispatch({
                  type: "delete",
                  id: task.id,
                  task,
                })
              }
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Ex05() {
  return <TaskManager />;
}
