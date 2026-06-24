import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { Supplier } from '../../types';
import suppliersService from '../../services/suppliersService';

interface SuppliersState {
  items: Supplier[];
  currentItem: Supplier | null;
  isLoading: boolean;
  error: string | null;
  searchQuery: string;
}

const initialState: SuppliersState = {
  items: [],
  currentItem: null,
  isLoading: false,
  error: null,
  searchQuery: '',
};

export const fetchSuppliers = createAsyncThunk(
  'suppliers/fetchAll',
  async (_, { rejectWithValue }) => {
    try {
      return await suppliersService.getAll();
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

export const searchSuppliers = createAsyncThunk(
  'suppliers/search',
  async (query: string, { rejectWithValue }) => {
    try {
      return await suppliersService.search(query);
    } catch (error: any) {
      return rejectWithValue(error.message);
    }
  }
);

const suppliersSlice = createSlice({
  name: 'suppliers',
  initialState,
  reducers: {
    setCurrentItem: (state, action) => {
      state.currentItem = action.payload;
    },
    setSearchQuery: (state, action) => {
      state.searchQuery = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchSuppliers.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchSuppliers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchSuppliers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(searchSuppliers.fulfilled, (state, action) => {
        state.items = action.payload;
      });
  },
});

export const { setCurrentItem, setSearchQuery, clearError } = suppliersSlice.actions;
export default suppliersSlice.reducer;
