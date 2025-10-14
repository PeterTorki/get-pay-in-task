// src/navigation/types.ts
import { NavigatorScreenParams } from "@react-navigation/native";

export type MainTabParamList = {
  AllProducts: undefined;
  Category: { categoryName?: string };
};

export type AuthStackParamList = {
  Login: undefined;
};

export type AppStackParamList = {
  Auth: NavigatorScreenParams<AuthStackParamList>;
  Main: NavigatorScreenParams<MainTabParamList>;
};
