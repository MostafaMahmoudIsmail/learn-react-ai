type AddTaskFormProps = {
    task: string,
    onTaskChange: (event: React.ChangeEvent<HTMLInputElement>) => void,
    onAddTask: () => void,
};

const AddTaskForm = ({task, onTaskChange, onAddTask} : AddTaskFormProps) => {
  return (
       <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="أدخل مهمة جديدة"
          value={task}
          onChange={onTaskChange}
          onKeyDown={(e) => {
            if (e.key === "Enter") onAddTask();
          }}
          style={{ flex: 1, padding: "8px", fontSize: "16px" }}
        />
        <button onClick={onAddTask} style={{ padding: "8px 12px" }}>
          أضف المهمة
        </button>
      </div>
  );
};

export default AddTaskForm;
