import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_BASE = '/api';

export const submitQuery = createAsyncThunk(
  'queries/submit',
  async (formData, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_BASE}/queries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Submission failed');
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const querySlice = createSlice({
  name: 'queries',
  initialState: {
    loading: false,
    success: false,
    error: null,
    message: '',
  },
  reducers: {
    resetQueryState: (state) => {
      state.loading = false;
      state.success = false;
      state.error = null;
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(submitQuery.pending, (state) => {
        state.loading = true;
        state.success = false;
        state.error = null;
      })
      .addCase(submitQuery.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
        state.message = action.payload.message;
      })
      .addCase(submitQuery.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { resetQueryState } = querySlice.actions;
export default querySlice.reducer;
