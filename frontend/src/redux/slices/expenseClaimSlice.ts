import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { ExpenseClaim } from '../../types';
import expenseClaimService from '../../services/expenseClaimService';

interface ExpenseClaimState {
  items: ExpenseClaim[];
  currentItem: ExpenseClaim | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: ExpenseClaimState = {
  items: [],
  currentItem: null,
  isLoading: false,
  error: null,
};

export const fetchExpenseClaims = createAsyncThunk(
  'expenseClaim/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await expenseClaimService.getAll();
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const createExpenseClaim = createAsyncThunk(
  'expenseClaim/create',
  async (data: Omit<ExpenseClaim, 'id' | 'createdDate'>, { rejectWithValue }) => {
    try {
      return await expenseClaimService.create(data);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const expenseClaimSlice = createSlice({
  name: 'expenseClaim',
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
      .addCase(fetchExpenseClaims.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchExpenseClaims.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchExpenseClaims.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(createExpenseClaim.fulfilled, (state, action) => {
        state.items.push(action.payload);
      });
  },
});

export const { setCurrentItem, clearError } = expenseClaimSlice.actions;
export default expenseClaimSlice.reducer;
