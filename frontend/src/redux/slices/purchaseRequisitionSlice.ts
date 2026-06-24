import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { PurchaseRequisition } from '../../types';
import purchaseRequisitionService from '../../services/purchaseRequisitionService';

interface PurchaseRequisitionState {
  items: PurchaseRequisition[];
  currentItem: PurchaseRequisition | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: PurchaseRequisitionState = {
  items: [],
  currentItem: null,
  isLoading: false,
  error: null,
};

export const fetchPurchaseRequisitions = createAsyncThunk(
  'purchaseRequisition/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await purchaseRequisitionService.getAll();
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const createPurchaseRequisition = createAsyncThunk(
  'purchaseRequisition/create',
  async (data: Omit<PurchaseRequisition, 'id' | 'createdDate' | 'updatedDate'>, { rejectWithValue }) => {
    try {
      return await purchaseRequisitionService.create(data);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const updatePurchaseRequisition = createAsyncThunk(
  'purchaseRequisition/update',
  async ({ id, data }: { id: string; data: Partial<PurchaseRequisition> }, { rejectWithValue }) => {
    try {
      return await purchaseRequisitionService.update(id, data);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const purchaseRequisitionSlice = createSlice({
  name: 'purchaseRequisition',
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
      .addCase(fetchPurchaseRequisitions.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPurchaseRequisitions.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchPurchaseRequisitions.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(createPurchaseRequisition.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(updatePurchaseRequisition.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index > -1) {
          state.items[index] = action.payload;
        }
      });
  },
});

export const { setCurrentItem, clearError } = purchaseRequisitionSlice.actions;
export default purchaseRequisitionSlice.reducer;
