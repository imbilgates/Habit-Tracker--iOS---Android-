import { useAuth } from "@/src/lib/auth-contex";
import { router } from "expo-router";
import React, { useState } from "react";
import { KeyboardAvoidingView, Platform, StyleSheet, View } from "react-native";
import { Button, Text, TextInput, useTheme } from "react-native-paper";

const Auth = () => {
  const [isSignIn, setIsSignIn] = useState<boolean>(true);
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const [error, setError] = useState<string | null>("");

  const theme = useTheme();
  const { signIn, signUp } = useAuth();

  const handleSwitch = () => {
    setIsSignIn((prev) => !prev);
  };

  const handleAuth = async () => {
    if (!email || !password) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Passwords must be at least 6 characters long.");
      return;
    }

    setError(null);

    if (isSignIn) {
      const error = await signIn(email, password);
      if (error) {
        setError(error);
        return;
      }
      router.replace("/(tabs)");
    } else {
      const error = await signUp(email, password);
      if (error) {
        setError(error);
        return;
      }
      router.replace("/");
    }
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <View style={styles.innerContainer}>
        <Text style={styles.title}>
          {isSignIn ? "Welcome back!" : "Create An Account"}
        </Text>

        <TextInput
          keyboardType="email-address"
          label="Email"
          placeholder="john@gmail.com"
          mode="outlined"
          autoCapitalize="none"
          style={styles.input}
          onChangeText={setEmail}
        />
        <TextInput
          keyboardType="visible-password"
          label="Password"
          mode="outlined"
          autoCapitalize="none"
          secureTextEntry={!showPassword}
          style={styles.input}
          onChangeText={setPassword}
          right={
            <TextInput.Icon
              icon={showPassword ? "eye-off" : "eye"}
              onPress={() => setShowPassword((prev) => !prev)}
            />
          }
        />

        {error && <Text style={{ color: theme.colors.error }}> {error}</Text>}

        <Button mode="contained" onPress={handleAuth} style={styles.button}>
          {isSignIn ? "Sign In" : "Sign Up"}
        </Button>

        <Button mode="text" onPress={handleSwitch}>
          {isSignIn
            ? "Don't have an account? Sign Up"
            : "Already have an account? Sign In"}
        </Button>
      </View>
    </KeyboardAvoidingView>
  );
};

export default Auth;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
  },
  innerContainer: {
    padding: 24,
    gap: 16,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
  },
  input: {
    backgroundColor: "white",
  },
  button: {
    marginTop: 8,
  },
});
