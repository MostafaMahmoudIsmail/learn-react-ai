import { useReducer, useState } from "react";

type Task = {
  id: number;
  text: string;
  done: boolean;
};

const initialTasks: Task[] = [];

// eslint-disable-next-line @typescript-eslint/no-explicit-any
function todoReducer(state: Task[], action: { type: string; payload?: any }) {
  switch (action.type) {
    case "ADD_TASK":
      return [...state, { id: Date.now(), text: action.payload, done: false }];
    case "TOGGLE_TASK":
      return state.map((task) =>
        task.id === action.payload ? { ...task, done: !task.done } : task
      );
    case "DELETE_TASK":
      return state.filter((task) => task.id !== action.payload);
    case "CLEAR_ALL":
      return [];
    default:
      throw new Error("Unknown action type");
  }
}

const TodoReducer = () => {
  const [tasks, dispatch] = useReducer(todoReducer, initialTasks);
  const [task, setTask] = useState("");

  const handleAddTask = () => {
    if (task.trim() !== "") {
      dispatch({ type: "ADD_TASK", payload: task });
      setTask("");
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "auto" }}>
      <h1 style={{ textAlign: "center" }}>🧩 To-Do باستخدام useReducer</h1>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          placeholder="أضف مهمة جديدة..."
          style={{ flex: 1, padding: "10px", fontSize: "16px" }}
        />
        <button
          onClick={handleAddTask}
          style={{ padding: "10px 20px", fontSize: "16px" }}
        >
          إضافة
        </button>
      </div>

      <ul style={{ listStyle: "none", padding: 0 }}>
        {tasks.map((task) => (
          <li
            key={task.id}
            style={{
              display: "flex",
              alignItems: "center",
              marginBottom: "10px",
            }}
          >
            <input
              type="checkbox"
              checked={task.done}
              onChange={() =>
                dispatch({ type: "TOGGLE_TASK", payload: task.id })
              }
              style={{ marginRight: "10px" }}
            />
            <span
              style={{
                textDecoration: task.done ? "line-through" : "none",
                flex: 1,
              }}
            >
              {task.text}
            </span>
            <button
              onClick={() =>
                dispatch({ type: "DELETE_TASK", payload: task.id })
              }
              style={{ marginLeft: "10px", padding: "5px 10px" }}
            >
              حذف
            </button>
          </li>
        ))}
      </ul>

      {tasks.length > 0 && (
        <button
          onClick={() => dispatch({ type: "CLEAR_ALL" })}
          style={{ marginTop: "20px", padding: "10px 20px", fontSize: "16px" }}
        >
          مسح الكل
        </button>
      )}
    </div>
  );
};

export default TodoReducer;
