import React, { useState, useEffect } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  RefreshControl,
  Alert,
  Button,
} from "react-native";
import { useAllCategories, useProductsByCategory } from "../../hooks/useProductQueries";
import ProductCard from "../../components/product/ProductCard/ProductCard";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { MainTabParamList } from "../../navigation/types";
import { useNavigation } from "@react-navigation/native";

type CategoryScreenProps = NativeStackScreenProps<MainTabParamList, "Category">;

const CategoryScreen: React.FC<CategoryScreenProps> = () => {
  const navigation = useNavigation<CategoryScreenProps["navigation"]>(); // Get navigation object for type safety
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  // Fetch all categories
  const {
    data: categories,
    isLoading: isLoadingCategories,
    isError: isErrorCategories,
    error: categoriesError,
    refetch: refetchCategories,
    isRefetching: isRefetchingCategories,
  } = useAllCategories();

  // Fetch products for the selected category
  const {
    data: products,
    isLoading: isLoadingProducts,
    isError: isErrorProducts,
    error: productsError,
    refetch: refetchProducts,
    isRefetching: isRefetchingProducts,
  } = useProductsByCategory(selectedCategory || ""); // Pass empty string if no category selected

  // Handle errors for categories or products
  useEffect(() => {
    if (isErrorCategories) {
      Alert.alert("Category Error", (categoriesError as any).message);
    }
    if (isErrorProducts) {
      Alert.alert("Product Error", (productsError as any).message);
    }
  }, [isErrorCategories, categoriesError, isErrorProducts, productsError]);

  const handleCategoryPress = (category: string) => {
    setSelectedCategory(category);
    // You could also navigate to a new screen or pass it as a param to this screen
    // For this example, we'll filter on the same screen.
  };

  const handleClearCategory = () => {
    setSelectedCategory(null);
  };

  const currentLoading = isLoadingCategories || isLoadingProducts;
  const currentRefetching = isRefetchingCategories || isRefetchingProducts;

  if (currentLoading && !currentRefetching && !selectedCategory) {
    // Show initial loading for categories
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" color="#0000ff" />
        <Text style={styles.loadingText}>Loading categories...</Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Categories</Text>

      {/* Category List */}
      {!selectedCategory && (
        <>
          {isErrorCategories && (
            <Text style={styles.errorText}>Error loading categories: {(categoriesError as any).message}</Text>
          )}
          <FlatList
            horizontal
            data={categories}
            keyExtractor={(item) => item}
            renderItem={({ item }) => (
              <TouchableOpacity style={styles.categoryButton} onPress={() => handleCategoryPress(item)}>
                <Text style={styles.categoryButtonText}>{item}</Text>
              </TouchableOpacity>
            )}
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.categoryList}
            refreshControl={
              <RefreshControl
                refreshing={isRefetchingCategories}
                onRefresh={refetchCategories}
                colors={["#0000ff"]}
                tintColor={"#0000ff"}
              />
            }
            ListEmptyComponent={
              <View style={styles.centeredCategories}>
                <Text>No categories found.</Text>
                <Button title="Refresh" onPress={() => refetchCategories()} />
              </View>
            }
          />
        </>
      )}

      {/* Products by Category / All Products (when category is cleared) */}
      {selectedCategory && (
        <View style={styles.selectedCategoryContainer}>
          <View style={styles.selectedCategoryHeader}>
            <Text style={styles.selectedCategoryText}>Products in: {selectedCategory}</Text>
            <TouchableOpacity onPress={handleClearCategory} style={styles.clearCategoryButton}>
              <Text style={styles.clearCategoryButtonText}>Clear</Text>
            </TouchableOpacity>
          </View>
          {isLoadingProducts && !isRefetchingProducts ? (
            <View style={styles.centered}>
              <ActivityIndicator size="large" color="#0000ff" />
              <Text style={styles.loadingText}>Loading products for {selectedCategory}...</Text>
            </View>
          ) : (
            <FlatList
              data={products}
              keyExtractor={(item) => item.id.toString()}
              renderItem={({ item }) => <ProductCard product={item} />}
              contentContainerStyle={styles.productListContent}
              refreshControl={
                <RefreshControl
                  refreshing={isRefetchingProducts}
                  onRefresh={refetchProducts}
                  colors={["#0000ff"]}
                  tintColor={"#0000ff"}
                />
              }
              ListEmptyComponent={
                <View style={styles.centered}>
                  <Text>No products found for {selectedCategory}.</Text>
                  <Button title="Refresh" onPress={() => refetchProducts()} />
                </View>
              }
            />
          )}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 40,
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
  centeredCategories: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    width: "100%",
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
    marginHorizontal: 20,
  },
  categoryList: {
    paddingHorizontal: 10,
    marginBottom: 20,
    height: 50, // Give it a fixed height for horizontal scrolling
    alignItems: "center", // Vertically center items in the scroll view
  },
  categoryButton: {
    backgroundColor: "#ddd",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 20,
    marginHorizontal: 5,
  },
  categoryButtonText: {
    fontSize: 14,
    fontWeight: "bold",
    color: "#333",
  },
  selectedCategoryContainer: {
    flex: 1,
    marginTop: 10,
  },
  selectedCategoryHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 16,
    marginBottom: 10,
  },
  selectedCategoryText: {
    fontSize: 18,
    fontWeight: "bold",
  },
  clearCategoryButton: {
    backgroundColor: "#007bff",
    paddingVertical: 5,
    paddingHorizontal: 10,
    borderRadius: 5,
  },
  clearCategoryButtonText: {
    color: "#fff",
    fontSize: 12,
  },
  productListContent: {
    paddingBottom: 20,
  },
});

export default CategoryScreen;
