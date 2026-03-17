import { configureStore } from '@reduxjs/toolkit';
import queryReducer from './slices/querySlice';
import adminReducer from './slices/adminSlice';

export const store = configureStore({
  reducer: {
    queries: queryReducer,
    admin: adminReducer,
  },
});

export default store;
