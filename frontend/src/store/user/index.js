import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';

const API_URL =  'http://localhost:5000/api/subscriptions';

// Thunk to subscribe to a plan
export const subscribePlan = createAsyncThunk(
  'subscription/subscribePlan',
  async ({ userId, planId, autoRenew }, { rejectWithValue }) => {
    try {
      const response = await axios.post(`${API_URL}/subscribe`, { userId, planId, autoRenew });
      return response.data.subscription;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

// Thunk to get all subscriptions of a user
export const getUserSubscriptions = createAsyncThunk(
  'subscription/getUserSubscriptions',
  async (userId, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/user/${userId}`);
      return response.data.subscriptions;
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || error.message);
    }
  }
);

const subscriptionSlice = createSlice({
  name: 'subscription',
  initialState: {
    subscriptions: [],
    loading: false,
    error: null,
  },
  reducers: {
    clearSubscriptionError: (state) => {
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      // Subscribe Plan
      .addCase(subscribePlan.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(subscribePlan.fulfilled, (state, action) => {
        state.loading = false;
        state.subscriptions.push(action.payload);
      })
      .addCase(subscribePlan.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

      // Get User Subscriptions
      .addCase(getUserSubscriptions.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getUserSubscriptions.fulfilled, (state, action) => {
        state.loading = false;
        state.subscriptions = action.payload;
      })
      .addCase(getUserSubscriptions.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const { clearSubscriptionError } = subscriptionSlice.actions;
export default subscriptionSlice.reducer;
