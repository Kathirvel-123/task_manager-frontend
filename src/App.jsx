import React, { useState, useEffect } from "react";
import { getTasks, createTask, updateTask, deleteTask } from "./api";

export default function App() {
  const [tasks, setTasks]     = useState([]);
  const [title, setTitle]     = useState("");
  const [editId, setEditId]   = useState(null);
  const [editText, setEditText] = useState("");
  const [loading, setLoading] = useState(false);

  // Fetch all tasks on page load
  useEffect(() => {
    fetchTasks();
  }, []);

  async function fetchTasks() {
    const res = await getTasks();
    setTasks(res.data);
  }

  // CREATE
  async function handleCreate(e) {
    e.preventDefault();
    if (!title.trim()) return;
    setLoading(true);
    await createTask(title.trim());
    setTitle("");
    await fetchTasks();
    setLoading(false);
  }

  // UPDATE — toggle completed
  async function handleToggle(task) {
    await updateTask(task._id, { completed: !task.completed });
    await fetchTasks();
  }

  // UPDATE — save edited title
  async function handleEditSave(id) {
    if (!editText.trim()) return;
    await updateTask(id, { title: editText.trim() });
    setEditId(null);
    await fetchTasks();
  }

  // DELETE
  async function handleDelete(id) {
    await deleteTask(id);
    await fetchTasks();
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>📝 Task Manager</h1>

      {/* CREATE FORM */}
      <form onSubmit={handleCreate} style={styles.form}>
        <input
          type="text"
          placeholder="Add a new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={styles.input}
        />
        <button type="submit" disabled={loading} style={styles.btn}>
          {loading ? "Adding..." : "Add"}
        </button>
      </form>

      {/* TASK LIST */}
      <ul style={styles.list}>
        {tasks.map((task) => (
          <li key={task._id} style={styles.item}>

            {editId === task._id ? (
              /* EDIT MODE */
              <>
                <input
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                  style={styles.input}
                  autoFocus
                />
                <button onClick={() => handleEditSave(task._id)} style={styles.btn}>Save</button>
                <button onClick={() => setEditId(null)} style={styles.btnGray}>Cancel</button>
              </>
            ) : (
              /* VIEW MODE */
              <>
                <input
                  type="checkbox"
                  checked={task.completed}
                  onChange={() => handleToggle(task)}
                  style={{ marginRight: 10, cursor: "pointer" }}
                />
                <span style={{
                  flex: 1,
                  textDecoration: task.completed ? "line-through" : "none",
                  color: task.completed ? "#aaa" : "#222",
                }}>
                  {task.title}
                </span>
                <button onClick={() => { setEditId(task._id); setEditText(task.title); }} style={styles.btnGray}>
                  Edit
                </button>
                <button onClick={() => handleDelete(task._id)} style={styles.btnRed}>
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>

      {tasks.length === 0 && (
        <p style={{ textAlign: "center", color: "#aaa" }}>No tasks yet. Add one above!</p>
      )}
    </div>
  );
}

// Simple inline styles — no CSS file needed
const styles = {
  container: { maxWidth: 600, margin: "40px auto", padding: "0 16px", fontFamily: "sans-serif" },
  heading:   { textAlign: "center", marginBottom: 24 },
  form:      { display: "flex", gap: 8, marginBottom: 24 },
  input:     { flex: 1, padding: "8px 12px", fontSize: 15, border: "1px solid #ccc", borderRadius: 6 },
  list:      { listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 8 },
  item:      { display: "flex", alignItems: "center", gap: 8, padding: "10px 14px", border: "1px solid #eee", borderRadius: 8, background: "#fff" },
  btn:       { padding: "8px 16px", background: "#4f46e5", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" },
  btnGray:   { padding: "6px 12px", background: "#f3f4f6", color: "#333", border: "none", borderRadius: 6, cursor: "pointer" },
  btnRed:    { padding: "6px 12px", background: "#fee2e2", color: "#b91c1c", border: "none", borderRadius: 6, cursor: "pointer" },
};