import axios from "axios";

// Base URL from environment variable
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

export const getTasks    = ()         => API.get("/tasks");
export const createTask  = (title)    => API.post("/tasks", { title });
export const updateTask  = (id, data) => API.put(`/tasks/${id}`, data);
export const deleteTask  = (id)       => API.delete(`/tasks/${id}`);