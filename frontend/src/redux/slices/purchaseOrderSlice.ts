import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { PurchaseOrder } from '../../types';
import purchaseOrderService from '../../services/purchaseOrderService';

interface PurchaseOrderState {
  items: PurchaseOrder[];
  currentItem: PurchaseOrder | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: PurchaseOrderState = {
  items: [],
  currentItem: null,
  isLoading: false,
  error: null,
};

export const fetchPurchaseOrders = createAsyncThunk(
  'purchaseOrder/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await purchaseOrderService.getAll();
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const createPurchaseOrder = createAsyncThunk(
  'purchaseOrder/create',
  async (data: Omit<PurchaseOrder, 'id' | 'createdDate'>, { rejectWithValue }) => {
    try {
      return await purchaseOrderService.create(data);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const purchaseOrderSlice = createSlice({
  name: 'purchaseOrder',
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
      .addCase(fetchPurchaseOrders.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchPurchaseOrders.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchPurchaseOrders.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(createPurchaseOrder.fulfilled, (state, action) => {
        state.items.push(action.payload);
      });
  },
});

export const { setCurrentItem, clearError } = purchaseOrderSlice.actions;
export default purchaseOrderSlice.reducer;
