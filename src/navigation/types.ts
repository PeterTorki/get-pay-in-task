import { NavigatorScreenParams } from "@react-navigation/native";

export type MainTabParamList = {
  AllProducts: undefined;
  Category: { categoryName: string } | undefined;
};

export type AuthStackParamList = {
  Login: undefined;
};

export type RootStackParamList = {
  AuthStack: NavigatorScreenParams<AuthStackParamList>;
  MainTabs: NavigatorScreenParams<MainTabParamList>;
};
