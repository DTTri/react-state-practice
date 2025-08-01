import { useReducer, useState } from "react";
import "./style.css";

interface Task {
  id: number;
  text: string;
  completed: boolean;
}

interface TaskState {
  tasks: Task[];
  history: TaskAction[];
}

type TaskAction =
  | { type: "add"; id: number; text: string }
  | { type: "toggle"; id: number }
  | { type: "delete"; id: number; task: Task }
  | { type: "undo" };

function taskReducer(state: TaskState, action: TaskAction): TaskState {
  switch (action.type) {
    case "add": {
      const newTask = {
        id: action.id,
        text: action.text,
        completed: false,
      };
      return {
        tasks: [...state.tasks, newTask],
        history: [...state.history, action],
      };
    }

    case "toggle": {
      const updatedTasks = state.tasks.map((task) =>
        task.id === action.id ? { ...task, completed: !task.completed } : task
      );
      return {
        tasks: updatedTasks,
        history: [...state.history, action],
      };
    }

    case "delete": {
      const filteredTasks = state.tasks.filter((task) => task.id !== action.id);
      return {
        tasks: filteredTasks,
        history: [...state.history, action],
      };
    }

    case "undo": {
      if (state.history.length === 0) return state;

      const lastAction = state.history[state.history.length - 1];
      const newHistory = state.history.slice(0, -1);

      let newTasks = [...state.tasks];

      switch (lastAction.type) {
        case "add":
          newTasks = newTasks.filter((task) => task.id !== lastAction.id);
          break;
        case "toggle":
          newTasks = newTasks.map((task) =>
            task.id === lastAction.id
              ? { ...task, completed: !task.completed }
              : task
          );
          break;
        case "delete":
          newTasks = [...newTasks, lastAction.task];
          break;
      }

      return {
        tasks: newTasks,
        history: newHistory,
      };
    }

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

  function handleSubmit(e: React.FormEvent<HTMLFormElement>): void {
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
