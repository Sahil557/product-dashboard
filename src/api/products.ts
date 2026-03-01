import axiosInstance from "./axiosInstance";
import type { NewProduct, Product } from "../types/productTypes";

export const fetchAllProducts = async (): Promise<Product[]> => {
  const response = await axiosInstance.get<Product[]>("/products");
  return response.data;
};

export const fetchProductByID = async (
  id: number
): Promise<Product> => {
  const response = await axiosInstance.get<Product>(`/products/${id}`);
  return response.data;
};

export const createProduct = async (product: NewProduct): Promise<Product> => {
  const response = await axiosInstance.post<Product>("/products", product);
  return response.data;
};
