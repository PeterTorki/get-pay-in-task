// src/components/common/OfflineBanner/OfflineBanner.tsx
import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import NetInfo from "@react-native-community/netinfo";
import { useSafeAreaInsets } from "react-native-safe-area-context"; // To handle notch/status bar

const OfflineBanner: React.FC = () => {
  const [isConnected, setIsConnected] = useState<boolean | null>(true);
  const insets = useSafeAreaInsets(); // Hook to get safe area insets

  useEffect(() => {
    const unsubscribe = NetInfo.addEventListener((state) => {
      setIsConnected(state.isConnected);
    });

    // Initial check
    NetInfo.fetch().then((state) => {
      setIsConnected(state.isConnected);
    });

    return () => {
      unsubscribe();
    };
  }, []);

  if (isConnected === null || isConnected) {
    return null; // Don't render if unknown or connected
  }

  return (
    <View style={[styles.container, { paddingTop: insets.top }]}>
      <Text style={styles.text}>You are currently offline.</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#ffc107", // Warning yellow color
    paddingVertical: 10,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    position: "absolute", // Position at top
    zIndex: 1000, // Ensure it's above other content
    top: 0,
    left: 0,
    right: 0,
  },
  text: {
    color: "#333",
    fontWeight: "bold",
    fontSize: 14,
  },
});

export default OfflineBanner;
