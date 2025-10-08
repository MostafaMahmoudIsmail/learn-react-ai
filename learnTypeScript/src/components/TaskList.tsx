type TaskListprops = {
  tasks: string[];
  onDeleteElement: (index: number) => void;
};

const TaskList = ({ tasks, onDeleteElement }: TaskListprops) => {
  return (
    <div>
      {tasks.length === 0 ? (
        <p style={{ textAlign: "center", color: "#999" }}>
          لا توجد مهام حالياً 😴
        </p>
      ) : (
        <ul style={{ listStyle: "none", padding: 0, color: "#333" }}>
          {tasks.map((t, index) => (
            <li
              key={index}
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
                backgroundColor: "#f4f4f4",
                marginBottom: "8px",
                padding: "10px 15px",
                borderRadius: "5px",
              }}
            >
              {t}
              <button
                onClick={() => onDeleteElement(index)}
                style={{
                  backgroundColor: "transparent",
                  border: "none",
                  fontSize: "16px",
                  cursor: "pointer",
                }}
              >
                ❌
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default TaskList;
