import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Approval } from '../../types';
import approvalsService from '../../services/approvalsService';

interface ApprovalsState {
  items: Approval[];
  currentItem: Approval | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: ApprovalsState = {
  items: [],
  currentItem: null,
  isLoading: false,
  error: null,
};

export const fetchApprovals = createAsyncThunk(
  'approvals/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await approvalsService.getAll();
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const approveApproval = createAsyncThunk(
  'approvals/approve',
  async ({ id, comment }: { id: string; comment?: string }, { rejectWithValue }) => {
    try {
      return await approvalsService.approve(id, comment);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const rejectApproval = createAsyncThunk(
  'approvals/reject',
  async ({ id, comment }: { id: string; comment?: string }, { rejectWithValue }) => {
    try {
      return await approvalsService.reject(id, comment);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const approvalsSlice = createSlice({
  name: 'approvals',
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
      .addCase(fetchApprovals.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchApprovals.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchApprovals.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(approveApproval.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index > -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(rejectApproval.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index > -1) {
          state.items[index] = action.payload;
        }
      });
  },
});

export const { setCurrentItem, clearError } = approvalsSlice.actions;
export default approvalsSlice.reducer;
