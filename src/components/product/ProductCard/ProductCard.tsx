// src/components/product/ProductCard/ProductCard.tsx
import React from "react";
import { View, Text, Image, StyleSheet, TouchableOpacity, Alert } from "react-native";
import { Product } from "../../../api/types";
import { useSelector } from "react-redux";
import { RootState } from "../../../store";
import { useDeleteProduct } from "../../../hooks/useProductQueries"; // Import the mutation hook

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const isSuperadmin = useSelector((state: RootState) => state.auth.isSuperadmin);
  const { mutate, isPending, isError } = useDeleteProduct();

  const handleDelete = () => {
    Alert.alert("Confirm Delete", `Are you sure you want to delete "${product.title}"?`, [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete",
        style: "destructive",
        onPress: () => mutate(product.id),
      },
    ]);
  };

  return (
    <View style={styles.card}>
      <Image source={{ uri: product.thumbnail }} style={styles.thumbnail} />
      <View style={styles.infoContainer}>
        <Text style={styles.title}>{product.title}</Text>
        <Text style={styles.price}>${product.price.toFixed(2)}</Text>
        <Text style={styles.category}>Category: {product.category}</Text>
        {isSuperadmin && (
          <TouchableOpacity style={styles.deleteButton} onPress={handleDelete} disabled={isPending}>
            {isPending ? (
              <Text style={styles.deleteButtonText}>Deleting...</Text>
            ) : (
              <Text style={styles.deleteButtonText}>Delete</Text>
            )}
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    backgroundColor: "#fff",
    borderRadius: 8,
    marginVertical: 8,
    marginHorizontal: 16,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
    overflow: "hidden",
  },
  thumbnail: {
    width: 100,
    height: 100,
    resizeMode: "cover",
  },
  infoContainer: {
    flex: 1,
    padding: 10,
    justifyContent: "center",
  },
  title: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 4,
  },
  price: {
    fontSize: 14,
    color: "#888",
    marginBottom: 4,
  },
  category: {
    fontSize: 12,
    color: "#666",
  },
  deleteButton: {
    backgroundColor: "red",
    paddingVertical: 6,
    paddingHorizontal: 10,
    borderRadius: 5,
    marginTop: 8,
    alignSelf: "flex-start",
  },
  deleteButtonText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 12,
  },
});

export default ProductCard;
