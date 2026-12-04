// [STEP 1] Backend API URL:
// Uses EXPO_PUBLIC_API_URL if set, otherwise defaults to the live Render backend
const BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ||
  "https://todo-android.onrender.com/api/tasks";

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
