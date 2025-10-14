// src/providers/QueryClientProvider.tsx
import React from "react";
import { QueryClient } from "@tanstack/react-query";
import { PersistQueryClientProvider } from "@tanstack/react-query-persist-client";
import { createAsyncStoragePersister } from "@tanstack/query-async-storage-persister";
import { storage } from "../services/mmkvStorage";

const mmkvPersister = createAsyncStoragePersister({
  storage: {
    getItem: (key) => storage.getString(key) || null,
    setItem: (key, value) => storage.set(key, value),
    removeItem: (key) => storage.delete(key),
  },
  key: "react-query-mmkv-cache", // مفتاح فريد لذاكرة التخزين المؤقت لـ React Query
});

// إنشاء عميل React Query
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      cacheTime: 1000 * 60 * 60 * 24,
      staleTime: 1000 * 60 * 5,
    } as any,
  },
});

interface QueryClientProviderProps {
  children: React.ReactNode;
}

const QueryClientProvider: React.FC<QueryClientProviderProps> = ({ children }) => {
  return (
    <PersistQueryClientProvider client={queryClient} persistOptions={{ persister: mmkvPersister }}>
      {children}
    </PersistQueryClientProvider>
  );
};

export default QueryClientProvider;
