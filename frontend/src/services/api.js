import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

export const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("adminToken");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const isAuthenticated = () => Boolean(localStorage.getItem("adminToken"));

export const loginAdmin = (payload) => api.post("/auth/login", payload);
export const getPublicProjects = () => api.get("/projects/public");
export const getProjects = () => api.get("/projects");
export const createProject = (payload) => api.post("/projects", payload);
export const updateProject = (id, payload) => api.put(`/projects/${id}`, payload);
export const deleteProject = (id) => api.delete(`/projects/${id}`);
export const submitContact = (payload) => api.post("/contacts", payload);
export const getContacts = () => api.get("/contacts");
export const getContent = () => api.get("/content");
export const updateContent = (key, payload) => api.put(`/content/${key}`, payload);
