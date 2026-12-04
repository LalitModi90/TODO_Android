import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  getTasksApi,
  createTaskApi,
  toggleTaskApi,
  deleteTaskApi,
} from "../../services/taskApi";

// [STEP 2] Async Thunks: connect Redux actions to the Node.js backend API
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
  return id; // Return deleted task id so we can remove it from Redux state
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

  // [STEP 3] Handle API results (pending / fulfilled / rejected)
  extraReducers: (builder) => {
    builder
      // Fetch all tasks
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

      // Add new task (add to top of list)
      .addCase(addTask.fulfilled, (state, action) => {
        state.tasks.unshift(action.payload);
      })

      // Toggle task completed status
      .addCase(toggleTask.fulfilled, (state, action) => {
        const index = state.tasks.findIndex((t) => t.id === action.payload.id);
        if (index !== -1) {
          state.tasks[index] = action.payload;
        }
      })

      // Delete task
      .addCase(deleteTask.fulfilled, (state, action) => {
        state.tasks = state.tasks.filter((t) => t.id !== action.payload);
      });
  },
});

export default tasksSlice.reducer;
