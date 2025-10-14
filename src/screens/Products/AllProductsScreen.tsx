// src/screens/Products/AllProductsScreen.tsx
import React from "react";
import { View, Text, StyleSheet, Button, FlatList, ActivityIndicator, RefreshControl, Alert } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store";
import { logout } from "../../store/authSlice";
import { useAllProducts } from "../../hooks/useProductQueries"; // Import your product query hook
import ProductCard from "../../components/product/ProductCard/ProductCard"; // Import ProductCard

const AllProductsScreen: React.FC = () => {
  const dispatch = useDispatch<AppDispatch>();
  const { data: products, isLoading, isError, error, refetch, isRefetching } = useAllProducts();
  const isSuperadmin = useSelector((state: RootState) => state.auth.isSuperadmin);

  const handleLogout = () => {
    Alert.alert("Sign Out", "Are you sure you want to sign out?", [
      { text: "Cancel", style: "cancel" },
      { text: "Sign Out", style: "destructive", onPress: () => dispatch(logout()) },
    ]);
  };

  if (isLoading && !isRefetching) {
    // Show initial loading spinner
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Loading products...</Text>
      </View>
    );
  }

  if (isError) {
    return (
      <View style={styles.centered}>
        <Text style={styles.errorText}>Error loading products: {(error as any).message}</Text>
        <Button title="Retry" onPress={() => refetch()} />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>All Products</Text>

      <FlatList
        data={products}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => <ProductCard product={item} />}
        contentContainerStyle={styles.listContent}
        refreshControl={
          <RefreshControl refreshing={isRefetching} onRefresh={refetch} colors={["#0000ff"]} tintColor={"#0000ff"} />
        }
        ListEmptyComponent={
          <View style={styles.centered}>
            <Text>No products found.</Text>
            <Button title="Refresh" onPress={() => refetch()} />
          </View>
        }
      />

      <View style={styles.logoutButtonContainer}>
        <Button title="Sign Out" onPress={handleLogout} color="red" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40, // Adjust for status bar/notch
    backgroundColor: "#f0f0f0",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },
  centered: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  loadingText: {
    marginTop: 10,
    fontSize: 16,
    color: "#555",
  },
  errorText: {
    color: "red",
    fontSize: 16,
    marginBottom: 10,
    textAlign: "center",
  },
  listContent: {
    paddingBottom: 20, // Add some padding to the bottom of the list
  },
  logoutButtonContainer: {
    marginTop: 10,
    marginBottom: 20,
    marginHorizontal: 16,
  },
});

export default AllProductsScreen;
