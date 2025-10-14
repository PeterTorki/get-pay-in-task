import axios from "axios";
import { LoginCredentials, AuthResponse, Product, ProductsResponse, User } from "./types";
import { MMKV } from "react-native-mmkv";
import { getAuthToken, storeAuthToken } from "../services/mmkvStorage";

const API_BASE_URL = "https://dummyjson.com";

const dummyJsonApi = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

dummyJsonApi.interceptors.request.use(
  (config) => {
    const token = getAuthToken();

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export const login = async (credentials: LoginCredentials): Promise<AuthResponse> => {
  const response = await dummyJsonApi.post<AuthResponse>("/auth/login", credentials);

  const token = response.data.accessToken;

  if (token) {
    storeAuthToken(token);
  }

  return response.data;
};

export const getMe = async (): Promise<User> => {
  const response = await dummyJsonApi.get<User>("/users/me");
  return response.data;
};

export const getAllProducts = async (): Promise<ProductsResponse> => {
  const response = await dummyJsonApi.get<ProductsResponse>("/products");
  return response.data;
};

export const getAllCategories = async (): Promise<string[]> => {
  const response = await dummyJsonApi.get<string[]>("/products/categories");
  return response.data;
};

export const getProductsByCategory = async (categoryName: string): Promise<ProductsResponse> => {
  const response = await dummyJsonApi.get<ProductsResponse>(`/products/category/${categoryName}`);
  return response.data;
};

export const deleteProduct = async (productId: number): Promise<{ isDeleted: boolean }> => {
  // Although DummyJSON says DELETE, it acts like a POST/PUT for simulation
  const response = await dummyJsonApi.delete<{ isDeleted: boolean }>(`/products/${productId}`);
  return response.data;
};

export default dummyJsonApi;
