// app/register.tsx
import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

export default function Register() {
  const [name, setName] = useState("");
  const [emailOrMobile, setEmailOrMobile] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const handleRegister = () => {
    if (!name || !emailOrMobile || !password) {
      Alert.alert("⚠️ Error", "Please fill all fields!");
      return;
    }

    console.log("📝 Register Attempt:", { name, emailOrMobile, password });
    router.replace("/login"); // Login page redirect
  };

  return (
    <LinearGradient colors={["#ff9a9e", "#fad0c4"]} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>📝 Create Your Account</Text>

        {/* Name Field */}
        <TextInput
          style={styles.input}
          placeholder="Enter Name"
          placeholderTextColor="#888"
          value={name}
          onChangeText={setName}
        />

        {/* Email or Mobile Field */}
        <TextInput
          style={styles.input}
          placeholder="Enter Email or Mobile Number"
          placeholderTextColor="#888"
          value={emailOrMobile}
          onChangeText={setEmailOrMobile}
          keyboardType="email-address"
        />

        {/* Password Field */}
        <TextInput
          style={styles.input}
          placeholder="Enter Password"
          placeholderTextColor="#888"
          secureTextEntry
          value={password}
          onChangeText={setPassword}
        />

        {/* Register Button */}
        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <LinearGradient
            colors={["#6a2c70", "#b83b5e"]}
            style={styles.buttonGradient}
          >
            <Text style={styles.buttonText}>Register</Text>
          </LinearGradient>
        </TouchableOpacity>

        {/* Login Redirect */}
        <Text style={styles.loginText}>
          Already have an account?{" "}
          <Text
            style={styles.loginLink}
            onPress={() => router.replace("/login")}
          >
            Login
          </Text>
        </Text>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  card: {
    width: "100%",
    backgroundColor: "#ffffff",
    borderRadius: 18,
    padding: 28,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1a1a2e",
    textAlign: "center",
    marginBottom: 25,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ff8787",
    borderRadius: 12,
    padding: 14,
    marginBottom: 15,
    backgroundColor: "#fff0f0",
  },
  button: {
    marginTop: 10,
    borderRadius: 12,
    overflow: "hidden",
  },
  buttonGradient: {
    paddingVertical: 14,
    alignItems: "center",
    borderRadius: 12,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
  loginText: {
    textAlign: "center",
    marginTop: 15,
    color: "#333333",
  },
  loginLink: {
    color: "#ff9f1c",
    fontWeight: "bold",
  },
});
