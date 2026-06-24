import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Invoice } from '../../types';
import invoiceService from '../../services/invoiceService';

interface InvoiceState {
  items: Invoice[];
  currentItem: Invoice | null;
  isLoading: boolean;
  error: string | null;
}

const initialState: InvoiceState = {
  items: [],
  currentItem: null,
  isLoading: false,
  error: null,
};

export const fetchInvoices = createAsyncThunk(
  'invoice/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await invoiceService.getAll();
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const createInvoice = createAsyncThunk(
  'invoice/create',
  async (data: Omit<Invoice, 'id'>, { rejectWithValue }) => {
    try {
      return await invoiceService.create(data);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const approveInvoice = createAsyncThunk(
  'invoice/approve',
  async (id: string, { rejectWithValue }) => {
    try {
      return await invoiceService.approve(id);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const invoiceSlice = createSlice({
  name: 'invoice',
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
      .addCase(fetchInvoices.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchInvoices.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchInvoices.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(createInvoice.fulfilled, (state, action) => {
        state.items.push(action.payload);
      })
      .addCase(approveInvoice.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index > -1) {
          state.items[index] = action.payload;
        }
      });
  },
});

export const { setCurrentItem, clearError } = invoiceSlice.actions;
export default invoiceSlice.reducer;
