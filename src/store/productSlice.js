import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { getProducts } from "../services/api";

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      return await getProducts();
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to load products"
      );
    }
  }
);

const initialState = {
  items: [],
  loading: false,
  error: null,
  search: "",
  category: "all",
  sortBy: "default",
};

const productSlice = createSlice({
  name: "products",

  initialState,

  reducers: {
    setSearch: (state, action) => {
      state.search = action.payload;
    },

    setCategory: (state, action) => {
      state.category = action.payload;
    },

    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    },
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const {
  setSearch,
  setCategory,
  setSortBy,
} = productSlice.actions;

export default productSlice.reducer;