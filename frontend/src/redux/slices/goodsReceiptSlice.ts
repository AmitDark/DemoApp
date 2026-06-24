import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { GoodsReceipt } from '../../types';
import goodsReceiptService from '../../services/goodsReceiptService';

interface GoodsReceiptState {
  items: GoodsReceipt[];
  currentItem: GoodsReceipt | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: GoodsReceiptState = {
  items: [],
  currentItem: null,
  isLoading: false,
  error: null,
};

export const fetchGoodsReceipts = createAsyncThunk(
  'goodsReceipt/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await goodsReceiptService.getAll();
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const createGoodsReceipt = createAsyncThunk(
  'goodsReceipt/create',
  async (data: Omit<GoodsReceipt, 'id'>, { rejectWithValue }) => {
    try {
      return await goodsReceiptService.create(data);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const goodsReceiptSlice = createSlice({
  name: 'goodsReceipt',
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
      .addCase(fetchGoodsReceipts.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchGoodsReceipts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchGoodsReceipts.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(createGoodsReceipt.fulfilled, (state, action) => {
        state.items.push(action.payload);
      });
  },
});

export const { setCurrentItem, clearError } = goodsReceiptSlice.actions;
export default goodsReceiptSlice.reducer;
