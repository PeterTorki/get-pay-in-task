// src/navigation/AppNavigator.tsx
import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import AuthNavigator from "./AuthStack";
import MainTabsNavigator from "./MainTabs";
import { AppStackParamList } from "./types";
import { useSelector } from "react-redux";
import { RootState } from "../store";
import { ActivityIndicator, View, StyleSheet } from "react-native";

const RootStack = createNativeStackNavigator<AppStackParamList>();

const AppNavigator: React.FC = () => {
  const { token, isLoading } = useSelector((state: RootState) => state.auth);

  if (isLoading && !token) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#0000ff" />
      </View>
    );
  }

  return (
    <RootStack.Navigator screenOptions={{ headerShown: false }}>
      {token ? (
        <RootStack.Screen name="Main" component={MainTabsNavigator} />
      ) : (
        <RootStack.Screen name="Auth" component={AuthNavigator} />
      )}
    </RootStack.Navigator>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

export default AppNavigator;
