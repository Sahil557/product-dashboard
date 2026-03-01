import { configureStore } from "@reduxjs/toolkit";
import appReducer from "../slices/appSlice";
import productsReducer from "../slices/productSlice";
import productById from "../slices/productsByIdSlice";
import createProduct from "../slices/createProductSlice";

import {
  persistStore,
  persistReducer,
} from "redux-persist";
import storage from "redux-persist/lib/storage";

const appPersistConfig = {
  key: "app",
  storage,
  whitelist: ["cardLayout"], 
};

const persistedAppReducer = persistReducer(appPersistConfig, appReducer);

export const store = configureStore({
  reducer: {
    app: persistedAppReducer,
    products: productsReducer,
    productById: productById,
    createProduct: createProduct,
  },
});

export const persistor = persistStore(store);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;