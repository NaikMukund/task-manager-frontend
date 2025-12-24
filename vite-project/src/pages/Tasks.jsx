import { useEffect, useState } from "react";
import api from "../services/api";
import "./task.css";

const Tasks = ({ onLogout }) => {
  const [tasks, setTasks] = useState([]);

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("low");
  const [dueDate, setDueDate] = useState("");

  const loadTasks = async () => {
    const res = await api.get("/tasks");
    setTasks(res.data);
  };

  const addTask = async () => {
    if (!title) return alert("Title required");

    await api.post("/tasks", {
      title,
      description,
      priority,
      due_date: dueDate,
    });

    setTitle("");
    setDescription("");
    setPriority("low");
    setDueDate("");
    loadTasks();
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    onLogout();
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <div className="task-container">
      {/* Header */}
      <div className="task-header">
        <h2>My Tasks</h2>
     
      </div>

      {/* Task Form */}
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />

      <select value={priority} onChange={(e) => setPriority(e.target.value)}>
        <option value="low">Low</option>
        <option value="medium">Medium</option>
        <option value="high">High</option>
      </select>

      <input
        type="date"
        value={dueDate}
        onChange={(e) => setDueDate(e.target.value)}
      />

      <button onClick={addTask}>Add Task</button>

      <ul>
        {tasks.map((t) => (
          <li key={t.id} className={t.priority}>
            <strong>{t.title}</strong> — {t.priority}
          </li>
        ))}
      </ul>

         <button className="logout-btn" onClick={handleLogout}>
          Logout
        </button>
    </div>
  );
};

export default Tasks;
