import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

// --- Async Thunks ---

// Fetch all plans
export const fetchPlans = createAsyncThunk(
  'plans/fetchAll',
  async (_, thunkAPI) => {
    try {
      const res = await axios.get('http://localhost:5000/api/plans/getplans');
      return res.data.data; // array of plans
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// Create a new plan (Admin)
export const createPlan = createAsyncThunk(
  'plans/create',
  async (planData, thunkAPI) => {
    try {
      const res = await axios.post('http://localhost:5000/api/plans/newplan', planData);
      return res.data.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);


// Update a plan (Admin)
export const updatePlan = createAsyncThunk(
  'plans/update',
  async ({ id, updates }, thunkAPI) => {
    try {
      const res = await axios.put(`/api/plans/${id}`, updates);
      return res.data.data;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// Delete a plan (Admin)
export const deletePlan = createAsyncThunk(
  'plans/delete',
  async (id, thunkAPI) => {
    try {
      await axios.delete(`/api/plans/${id}`);
      return id; // return id to remove from state
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || err.message);
    }
  }
);

// --- Slice ---

const planSlice = createSlice({
  name: 'plans',
  initialState: {
    plans: [],
    loading: false,
    error: null
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch
      .addCase(fetchPlans.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPlans.fulfilled, (state, action) => {
        state.loading = false;
        state.plans = action.payload;
      })
      .addCase(fetchPlans.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      // Create
      .addCase(createPlan.fulfilled, (state, action) => {
        state.plans.push(action.payload);
      })
      .addCase(createPlan.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Update
      .addCase(updatePlan.fulfilled, (state, action) => {
        const index = state.plans.findIndex((p) => p._id === action.payload._id);
        if (index !== -1) state.plans[index] = action.payload;
      })
      .addCase(updatePlan.rejected, (state, action) => {
        state.error = action.payload;
      })
      // Delete
      .addCase(deletePlan.fulfilled, (state, action) => {
        state.plans = state.plans.filter((p) => p._id !== action.payload);
      })
      .addCase(deletePlan.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export default planSlice.reducer;
