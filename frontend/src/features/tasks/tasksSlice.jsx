import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getTasksApi,
  createTaskApi,
  toggleTaskApi,
  deleteTaskApi,
} from "../../services/taskApi";

export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  return await getTasksApi();
});

export const addTask = createAsyncThunk("tasks/addTask", async (taskData) => {
  return await createTaskApi(taskData);
});

export const toggleTask = createAsyncThunk("tasks/toggleTask", async (id) => {
  return await toggleTaskApi(id);
});

export const deleteTask = createAsyncThunk("tasks/deleteTask", async (id) => {
  await deleteTaskApi(id);
  return id;
});

const initialState = {
  tasks: [],
  loading: false,
  error: null,
};

const tasksSlice = createSlice({
  name: "task",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchTasks.fulfilled, (state, action) => {
        state.loading = false;
        state.tasks = action.payload;
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })
      .addCase(addTask.fulfilled, (state, action) => {
        state.tasks.unshift(action.payload);
      })
      .addCase(toggleTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      })
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter((t) => t.id !== action.payload);
      });
  },
});

export default tasksSlice.reducer;
