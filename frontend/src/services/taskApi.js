const BASE_URL =
  process.env.EXPO_PUBLIC_API_URL ||
  "https://todo-android.onrender.com/api/tasks";

const handleResponse = async (res) => {
  const data = await res.json();
  if (!res.ok) {
    throw new Error(data.error || "Something went wrong");
  }
  return data;
};

export const getTasksApi = async () => {
  const res = await fetch(BASE_URL);
  return handleResponse(res);
};

export const createTaskApi = async ({ title, description }) => {
  const res = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, description }),
  });
  return handleResponse(res);
};

export const toggleTaskApi = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}/toggle`, {
    method: "PATCH",
  });
  return handleResponse(res);
};

export const deleteTaskApi = async (id) => {
  const res = await fetch(`${BASE_URL}/${id}`, {
    method: "DELETE",
  });
  return handleResponse(res);
};
