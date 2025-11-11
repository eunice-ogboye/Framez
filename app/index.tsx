// app/index.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  Platform,
  KeyboardAvoidingView,
  Alert,
} from "react-native";

/**
 * Framez - Auth Screen (Login / Sign up)
 * - Minimal black & white theme
 * - 8px spacing grid
 * - Rounded corners
 *
 * Hook real auth logic into handleLogin / handleSignup
 */

export default function Index() {
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState(""); // for sign up
  const [loading, setLoading] = useState(false);

  const grid = 8;

  const reset = () => {
    setEmail("");
    setPassword("");
    setName("");
  };

  const handleLogin = async () => {
    if (!email || !password) {
      return Alert.alert("Missing fields", "Please enter both email and password.");
    }
    setLoading(true);
    try {
      // TODO: Replace with real auth call (Supabase / Firebase / Clerk / Convex)
      // Example: await authService.signInWithEmail(email, password);
      console.log("LOGIN", { email, password });
      Alert.alert("Success", "Login simulated — hook your auth logic here.");
      reset();
    } catch (err) {
      console.error(err);
      Alert.alert("Login failed", String(err));
    } finally {
      setLoading(false);
    }
  };

  const handleSignup = async () => {
    if (!name || !email || !password) {
      return Alert.alert("Missing fields", "Please fill name, email and password.");
    }
    setLoading(true);
    try {
      // TODO: Replace with real signup call
      // Example: await authService.signUp({ name, email, password });
      console.log("SIGNUP", { name, email, password });
      Alert.alert("Success", "Sign up simulated — hook your auth logic here.");
      reset();
      setMode("login");
    } catch (err) {
      console.error(err);
      Alert.alert("Sign up failed", String(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe}>
      <KeyboardAvoidingView
        style={styles.container}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.card}>
          <Text style={styles.brand}>Framez</Text>
          <Text style={styles.lead}>
            {mode === "login" ? "Welcome back — sign in to continue" : "Create your Framez account"}
          </Text>

          {mode === "signup" && (
            <TextInput
              placeholder="Full name"
              placeholderTextColor="#8b8b8b"
              value={name}
              onChangeText={setName}
              style={styles.input}
              autoCapitalize="words"
              returnKeyType="next"
            />
          )}

          <TextInput
            placeholder="Email"
            placeholderTextColor="#8b8b8b"
            value={email}
            onChangeText={setEmail}
            style={styles.input}
            keyboardType="email-address"
            autoCapitalize="none"
            returnKeyType="next"
          />

          <TextInput
            placeholder="Password"
            placeholderTextColor="#8b8b8b"
            value={password}
            onChangeText={setPassword}
            style={styles.input}
            secureTextEntry
            returnKeyType="done"
          />

          <TouchableOpacity
            style={[styles.primaryButton, loading && { opacity: 0.7 }]}
            onPress={mode === "login" ? handleLogin : handleSignup}
            activeOpacity={0.85}
            disabled={loading}
          >
            <Text style={styles.primaryButtonText}>
              {mode === "login" ? (loading ? "Signing in..." : "Log in") : loading ? "Creating..." : "Sign up"}
            </Text>
          </TouchableOpacity>

          {mode === "login" ? (
            <>
              <TouchableOpacity style={styles.linkRow}>
                <Text style={styles.linkText}>Forgot password?</Text>
              </TouchableOpacity>

              <View style={styles.footerRow}>
                <Text style={styles.muted}>Do not have an account?</Text>
                <TouchableOpacity
                  onPress={() => {
                    setMode("signup");
                  }}
                >
                  <Text style={styles.switchText}> Sign up</Text>
                </TouchableOpacity>
              </View>
            </>
          ) : (
            <View style={styles.footerRow}>
              <Text style={styles.muted}>Already have an account?</Text>
              <TouchableOpacity
                onPress={() => {
                  setMode("login");
                }}
              >
                <Text style={styles.switchText}> Log in</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>

        <View style={styles.footerNote}>
          <Text style={styles.smallMuted}>By continuing, you agree to Framez Terms & Privacy.</Text>
        </View>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const G = 8; // 8px spacing grid
const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: "#fff",
  },
  container: {
    flex: 1,
    padding: G * 3,
    justifyContent: "center",
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: G * 2,
    padding: G * 3,
    // soft shadow (iOS) / elevation (Android)
    shadowColor: "#000",
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 6 },
    elevation: 4,
  },
  brand: {
    fontSize: 34,
    fontWeight: "800",
    letterSpacing: 0.3,
    marginBottom: G / 1.2,
    color: "#000",
  },
  lead: {
    color: "#6b6b6b",
    marginBottom: G * 2,
    fontSize: 14,
  },
  input: {
    borderWidth: 1,
    borderColor: "#e6e6e6",
    borderRadius: G,
    paddingVertical: G * 1.25,
    paddingHorizontal: G * 1.25,
    marginBottom: G,
    fontSize: 16,
    color: "#000",
  },
  primaryButton: {
    backgroundColor: "#000",
    paddingVertical: G * 1.25,
    borderRadius: G * 1.5,
    alignItems: "center",
    marginTop: G,
  },
  primaryButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },
  footerRow: {
    marginTop: G * 1.25,
    flexDirection: "row",
    justifyContent: "center",
  },
  muted: {
    color: "#8b8b8b",
    fontSize: 13,
  },
  switchText: {
    color: "#000",
    fontWeight: "700",
    marginLeft: G / 2,
  },
  linkRow: {
    marginTop: G,
    alignItems: "flex-end",
  },
  linkText: {
    color: "#000",
    fontWeight: "600",
  },
  smallMuted: {
    color: "#9b9b9b",
    fontSize: 12,
    textAlign: "center",
  },
  footerNote: {
    marginTop: G * 2,
  },
});
