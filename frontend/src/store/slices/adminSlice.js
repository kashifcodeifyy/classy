import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

const API_BASE = '/api';
const ADMIN_SECRET = localStorage.getItem('adminSecret') || '';

export const fetchAllQueries = createAsyncThunk(
  'admin/fetchQueries',
  async ({ secret, status = '' }, { rejectWithValue }) => {
    try {
      const url = status ? `${API_BASE}/queries?status=${status}` : `${API_BASE}/queries`;
      const response = await fetch(url, {
        headers: { 'x-admin-secret': secret },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Failed to fetch');
      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const updateQueryStatus = createAsyncThunk(
  'admin/updateStatus',
  async ({ id, status, secret }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_BASE}/queries/${id}/status`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'x-admin-secret': secret,
        },
        body: JSON.stringify({ status }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Update failed');
      return data.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const deleteQuery = createAsyncThunk(
  'admin/deleteQuery',
  async ({ id, secret }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_BASE}/queries/${id}`, {
        method: 'DELETE',
        headers: { 'x-admin-secret': secret },
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.message || 'Delete failed');
      return id;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const adminSlice = createSlice({
  name: 'admin',
  initialState: {
    queries: [],
    pagination: null,
    loading: false,
    error: null,
    authenticated: false,
    secret: '',
  },
  reducers: {
    setAdminAuth: (state, action) => {
      state.authenticated = true;
      state.secret = action.payload;
      localStorage.setItem('adminSecret', action.payload);
    },
    logoutAdmin: (state) => {
      state.authenticated = false;
      state.secret = '';
      state.queries = [];
      localStorage.removeItem('adminSecret');
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAllQueries.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAllQueries.fulfilled, (state, action) => {
        state.loading = false;
        state.queries = action.payload.data;
        state.pagination = action.payload.pagination;
        state.authenticated = true;
      })
      .addCase(fetchAllQueries.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        if (action.payload?.includes('Unauthorized')) {
          state.authenticated = false;
        }
      })
      .addCase(updateQueryStatus.fulfilled, (state, action) => {
        const idx = state.queries.findIndex((q) => q._id === action.payload._id);
        if (idx !== -1) state.queries[idx] = action.payload;
      })
      .addCase(deleteQuery.fulfilled, (state, action) => {
        state.queries = state.queries.filter((q) => q._id !== action.payload);
      });
  },
});

export const { setAdminAuth, logoutAdmin } = adminSlice.actions;
export default adminSlice.reducer;
