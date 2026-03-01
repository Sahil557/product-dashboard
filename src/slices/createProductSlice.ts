import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit";
import { createProduct } from "../api/products";
import type { NewProduct, Product } from "../types/productTypes";

export const addProduct = createAsyncThunk<
  Product,
  NewProduct,
  { rejectValue: string }
>("products/addProduct", async (productData, { rejectWithValue }) => {
  try {
    const product = await createProduct(productData);
    return product;
  } catch (error: unknown) {
    if (error instanceof Error) {
      return rejectWithValue(error.message);
    }
    return rejectWithValue("Failed to create product");
  }
});

interface CreateProductState {
  product: Product | null;
  loading: boolean;
  error: string | null;
}

const initialState: CreateProductState = {
  product: null,
  loading: false,
  error: null,
};

const createProductSlice = createSlice({
  name: "createProduct",
  initialState,
  reducers: {
    resetCreateProductState: (state) => {
      state.product = null;
      state.loading = false;
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(addProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(addProduct.fulfilled, (state, action: PayloadAction<Product>) => {
        state.loading = false;
        state.product = action.payload;
      })
      .addCase(addProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to create product";
      });
  },
});

export const { resetCreateProductState } = createProductSlice.actions;
export default createProductSlice.reducer;