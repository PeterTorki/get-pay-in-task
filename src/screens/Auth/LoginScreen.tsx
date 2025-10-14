// src/screens/Auth/LoginScreen.tsx
import React, { useState, useEffect } from "react";
import { View, Text, TextInput, Button, StyleSheet, ActivityIndicator, Alert } from "react-native";
import { useDispatch, useSelector } from "react-redux";
import { AppDispatch, RootState } from "../../store"; // Import your Redux types
import { loginUser, clearAuthError } from "../../store/authSlice";
import { NativeStackScreenProps } from "@react-navigation/native-stack";
import { AuthStackParamList } from "../../navigation/types"; // Assuming you have navigation types

type LoginScreenProps = NativeStackScreenProps<AuthStackParamList, "Login">;

const LoginScreen: React.FC<LoginScreenProps> = ({ navigation }) => {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const dispatch = useDispatch<AppDispatch>();
  const { isLoading, error, token } = useSelector((state: RootState) => state.auth);

  useEffect(() => {
    if (token) {
      // If token becomes available (e.g., after successful login),
      // navigate away from the login screen.
      // This will be handled by AppNavigator's logic when token changes,
      // but a direct navigation might be needed for immediate UI update.
      // For now, AppNavigator handles the primary navigation flow.
    }
    // Clear error when component mounts or unmounts, or when user tries again
    return () => {
      dispatch(clearAuthError());
    };
  }, [token, dispatch]);

  useEffect(() => {
    if (error) {
      Alert.alert("Login Error", error);
      dispatch(clearAuthError());
    }
  }, [error, dispatch]);

  const handleLogin = () => {
    if (!username || !password) {
      Alert.alert("Input Required", "Please enter both username and password.");
      return;
    }
    dispatch(loginUser({ username, password }));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login to GetPayIn Store</Text>
      <TextInput
        style={styles.input}
        placeholder="Username"
        value={username}
        onChangeText={setUsername}
        autoCapitalize="none"
      />
      <TextInput
        style={styles.input}
        placeholder="Password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />
      {isLoading ? (
        <ActivityIndicator size="large" color="#0000ff" style={styles.spinner} />
      ) : (
        <Button title="Login" onPress={handleLogin} />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
    color: "#333",
  },
  input: {
    width: "100%",
    padding: 15,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 8,
    marginBottom: 15,
    backgroundColor: "#fff",
    fontSize: 16,
  },
  spinner: {
    marginTop: 10,
  },
});

export default LoginScreen;
