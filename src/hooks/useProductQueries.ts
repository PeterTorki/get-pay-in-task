// src/hooks/useProductQueries.ts
import { useQuery, useMutation, useQueryClient, QueryClient } from "@tanstack/react-query";
import {
  getAllProducts,
  getAllCategories,
  getProductsByCategory,
  deleteProduct as apiDeleteProduct,
} from "../api/dummyJson";
import { Product } from "../api/types";

// Key constants for React Query
export const queryKeys = {
  allProducts: ["products"],
  categories: ["categories"],
  productsByCategory: (category: string) => ["products", category],
};

// --- Queries ---

export const useAllProducts = () => {
  return useQuery({
    queryKey: queryKeys.allProducts,
    queryFn: async () => {
      const response = await getAllProducts();
      return response.products;
    },
  });
};

export const useAllCategories = () => {
  return useQuery({
    queryKey: queryKeys.categories,
    queryFn: getAllCategories,
  });
};

export const useProductsByCategory = (category: string) => {
  return useQuery({
    queryKey: queryKeys.productsByCategory(category),
    queryFn: async () => {
      const response = await getProductsByCategory(category);
      return response.products;
    },
    enabled: !!category, // Only run query if category is provided
  });
};

// --- Mutations ---

export const useDeleteProduct = () => {
  const queryClient = useQueryClient();

  // هنا بنرجع الكائن كله
  return useMutation<
    { isDeleted: boolean }, // type of data returned by mutationFn
    Error, // type of error
    number, // variables (productId)
    { previousProducts?: Product[] } // context
  >({
    mutationFn: apiDeleteProduct,
    onMutate: async (productId: number) => {
      await queryClient.cancelQueries({ queryKey: queryKeys.allProducts });
      const previousProducts = queryClient.getQueryData<Product[]>(queryKeys.allProducts);

      queryClient.setQueryData<Product[]>(queryKeys.allProducts, (old) =>
        old ? old.filter((p) => p.id !== productId) : []
      );

      return { previousProducts };
    },
    onError: (err, productId, context) => {
      if (context?.previousProducts) {
        queryClient.setQueryData<Product[]>(queryKeys.allProducts, context.previousProducts);
      }
      console.error(`Failed to delete product ${productId}:`, err);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: queryKeys.allProducts });
    },
  });
};
