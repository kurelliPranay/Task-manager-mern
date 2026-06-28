import { useEffect, useState } from "react";
import axios from "axios";

function Dashboard() {
  const [tasks, setTasks] = useState([]);

  const [form, setForm] = useState({
  title: "",
  description: "",
  priority: "Medium",
  dueDate: "",
});

  const token = localStorage.getItem("token");

  // Fetch Tasks
  const fetchTasks = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/tasks",
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setTasks(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Handle Input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // Add Task
  const addTask = async (e) => {
    e.preventDefault();

    try {
      await axios.post(
        "http://localhost:5000/api/tasks",
        form,
        {
          headers: {
            Authorization: token,
          },
        }
      );

     setForm({
  title: "",
  description: "",
  priority: "Medium",
  dueDate: "",
});

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // Delete Task
  const deleteTask = async (id) => {
    try {
      await axios.delete(
        `http://localhost:5000/api/tasks/${id}`,
        {
          headers: {
            Authorization: token,
          },
        }
      );

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // Toggle Complete
  const toggleComplete = async (task) => {
    try {
      await axios.put(
        `http://localhost:5000/api/tasks/${task._id}`,
        {
          completed: !task.completed,
        },
        {
          headers: {
            Authorization: token,
          },
        }
      );

      fetchTasks();
    } catch (error) {
      console.log(error);
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");

    window.location.href = "/";
  };

  return (
  <div className="container">

    <div className="header">
      <h1>🚀 Task Manager</h1>

      <button
        className="logout-btn"
        onClick={logout}
      >
        Logout
      </button>
    </div>

    <div className="stats">
      <div className="stat-card">
        <h3>{tasks.length}</h3>
        <p>Total Tasks</p>
      </div>

      <div className="stat-card">
        <h3>
          {tasks.filter(task => task.completed).length}
        </h3>
        <p>Completed</p>
      </div>

      <div className="stat-card">
        <h3>
          {tasks.filter(task => !task.completed).length}
        </h3>
        <p>Pending</p>
      </div>
    </div>

    <form onSubmit={addTask}>
      <input
        type="text"
        name="title"
        placeholder="Enter Task Title"
        value={form.title}
        onChange={handleChange}
      />

      <input
        type="text"
        name="description"
        placeholder="Enter Task Description"
        value={form.description}
        onChange={handleChange}
      />

      <select
        name="priority"
        value={form.priority}
        onChange={handleChange}
      >
        <option value="Low">🟢 Low</option>
        <option value="Medium">🟡 Medium</option>
        <option value="High">🔴 High</option>
      </select>

      <input
        type="date"
        name="dueDate"
        value={form.dueDate}
        onChange={handleChange}
      />

      <button type="submit">
        ➕ Add Task
      </button>
    </form>

    <h2>Your Tasks</h2>

    {tasks.length === 0 ? (
      <p>No tasks yet. Add your first task!</p>
    ) : (
      tasks.map((task) => (
        <div
          key={task._id}
          className="task-card"
        >
          <h3>{task.title}</h3>

          <p>{task.description}</p>

          <p
            className={
              task.priority === "High"
                ? "priority-high"
                : task.priority === "Medium"
                ? "priority-medium"
                : "priority-low"
            }
          >
            Priority: {task.priority}
          </p>

          <p>
            Due Date:{" "}
            {task.dueDate
              ? new Date(task.dueDate).toLocaleDateString()
              : "Not Set"}
          </p>

          <p
            className={
              task.completed
                ? "completed"
                : "pending"
            }
          >
            {task.completed
              ? "🟢 Completed"
              : "🟡 Pending"}
          </p>

          <div className="task-buttons">
            <button
              onClick={() =>
                toggleComplete(task)
              }
            >
              {task.completed
                ? "Mark Pending"
                : "Mark Complete"}
            </button>

            <button
              onClick={() =>
                deleteTask(task._id)
              }
            >
              🗑 Delete
            </button>
          </div>
        </div>
      ))
    )}
  </div>
);
  
}

export default Dashboard;