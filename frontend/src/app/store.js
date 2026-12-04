import { configureStore } from "@reduxjs/toolkit";
import tasksReducer from "../features/tasks/tasksSlice";

const Todostore = configureStore({
  reducer: {
    tasks: tasksReducer,
  },
});

export default Todostore;
