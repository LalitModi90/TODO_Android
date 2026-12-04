import { Platform } from "react-native";

// [STEP 1] Backend API URL:
// - Production: set EXPO_PUBLIC_API_URL in .env / hosting dashboard (e.g. https://your-app.onrender.com/api/tasks)
// - Local dev: Web uses localhost, Expo Go on phone uses your PC's Wi-Fi IPv4 address
const LOCAL_URL =
  Platform.OS === "web"
    ? "http://localhost:5000/api/tasks"
    : "http://10.221.207.167:5000/api/tasks";

const BASE_URL = process.env.EXPO_PUBLIC_API_URL || LOCAL_URL;

// Helper to handle JSON responses and throw readable errors
const handleResponse = async (res) => {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Something went wrong");
  }
  return data;
};

// [GET] Fetch all tasks from MongoDB
export const getTasksApi = async () => {
  const res = await fetch(BASE_URL);
  return handleResponse(res);
};

// [POST] Create a new task in MongoDB
export const createTaskApi = async ({ title, description }) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description }),
  });
  return handleResponse(res);
};

// [PATCH] Toggle completed status in MongoDB
export const toggleTaskApi = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}/toggle`, {
    method: "PATCH",
  });
  return handleResponse(res);
};

// [DELETE] Delete a task from MongoDB
export const deleteTaskApi = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
  return handleResponse(res);
};
