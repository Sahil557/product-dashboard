import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { fetchProductByID } from "../api/products";
import type { Product } from "../types/productTypes";
import type { RootState } from "../app/store";

export const fetchProduct = createAsyncThunk<
  Product,
  number,
  { state: RootState }
>(
  "productsById/fetchProduct",
  async (id, { getState }) => {
    const { product } = getState().productById;

    if (product[id]) {
      return product[id];
    }

    const data = await fetchProductByID(id);
    return data;
  }
);

interface ProductsByIdState {
  product: Record<number, Product>;
  loading: boolean;
  error: string | null;
}

const initialState: ProductsByIdState = {
  product: {},
  loading: false,
  error: null,
};

const productsByIdSlice = createSlice({
  name: "productsById",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        fetchProduct.fulfilled,
        (state, action: PayloadAction<Product>) => {
          state.loading = false;
          state.product[action.payload.id] = action.payload;
        }
      )
      .addCase(fetchProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message || "Failed to fetch product";
      });
  },
});

export default productsByIdSlice.reducer;