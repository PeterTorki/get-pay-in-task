// App.tsx
import React, { useEffect } from "react";
import { Provider } from "react-redux";
import { store, AppDispatch } from "./src/store"; // Import your Redux store
import AppNavigator from "./src/navigation/AppNavigator"; // Your main navigator
import { NavigationContainer } from "@react-navigation/native";
import { useDispatch } from "react-redux"; // Import useDispatch to use thunks
import { loadUserFromToken } from "./src/store/authSlice";
import { StatusBar } from "expo-status-bar";

// Component to handle initial app load logic (like token validation)
const AppInitializer = () => {
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
    // Attempt to load user from stored token on app start
    dispatch(loadUserFromToken());
  }, [dispatch]);

  return <AppNavigator />;
};

export default function App() {
  return (
    <Provider store={store}>
      <NavigationContainer>
        <AppInitializer />
        <StatusBar style="auto" />
      </NavigationContainer>
    </Provider>
  );
}
