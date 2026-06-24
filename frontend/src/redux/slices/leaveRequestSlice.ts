import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { LeaveRequest } from '../../types';
import leaveRequestService from '../../services/leaveRequestService';

interface LeaveRequestState {
  items: LeaveRequest[];
  currentItem: LeaveRequest | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: LeaveRequestState = {
  items: [],
  currentItem: null,
  isLoading: false,
  error: null,
};

export const fetchLeaveRequests = createAsyncThunk(
  'leaveRequest/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await leaveRequestService.getAll();
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const createLeaveRequest = createAsyncThunk(
  'leaveRequest/create',
  async (data: Omit<LeaveRequest, 'id' | 'createdDate'>, { rejectWithValue }) => {
    try {
      return await leaveRequestService.create(data);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const leaveRequestSlice = createSlice({
  name: 'leaveRequest',
  initialState,
  reducers: {
    setCurrentItem: (state, action) => {
      state.currentItem = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchLeaveRequests.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchLeaveRequests.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchLeaveRequests.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(createLeaveRequest.fulfilled, (state, action) => {
        state.items.push(action.payload);
      });
  },
});

export const { setCurrentItem, clearError } = leaveRequestSlice.actions;
export default leaveRequestSlice.reducer;
