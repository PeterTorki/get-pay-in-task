import React from "react";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import AllProductsScreen from "../screens/Products/AllProductsScreen";
import CategoryScreen from "../screens/Category/CategoryScreen";
import { MainTabParamList } from "./types";
import { Ionicons } from "@expo/vector-icons"; // Example for tab icons

const Tab = createBottomTabNavigator<MainTabParamList>();

const MainTabNavigator: React.FC = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: true, // Show header for main tabs
        tabBarIcon: ({ focused, color, size }) => {
          let iconName: keyof typeof Ionicons.glyphMap = "home";

          if (route.name === "AllProducts") {
            iconName = focused ? "home" : "home-outline";
          } else if (route.name === "Category") {
            iconName = focused ? "list-circle" : "list-circle-outline";
          }
          // You can add more icons if you have more tabs

          return <Ionicons name={iconName} size={size} color={color} />;
        },
        tabBarActiveTintColor: "tomato", // Example active color
        tabBarInactiveTintColor: "gray", // Example inactive color
      })}>
      <Tab.Screen name="AllProducts" component={AllProductsScreen} options={{ title: "All Products" }} />
      <Tab.Screen name="Category" component={CategoryScreen} options={{ title: "Specific Category" }} />
    </Tab.Navigator>
  );
};

export default MainTabNavigator;
