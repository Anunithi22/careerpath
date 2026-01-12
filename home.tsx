import React from "react";
import { View, Text, Button, StyleSheet } from "react-native";
import { useRouter } from "expo-router";

export default function HomeScreen() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>🎉 Welcome to FuturePath!</Text>
      <Text style={styles.subtitle}>Your career guidance starts here 🚀</Text>

      <View style={{ marginTop: 20, width: "80%" }}>
        <Button title="Go to Streams" onPress={() => router.push("/streams")} />
      </View>

      <View style={{ marginTop: 15, width: "80%" }}>
        <Button title="Logout" color="red" onPress={() => router.replace("/login")} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#333",
  },
  subtitle: {
    fontSize: 16,
    color: "#555",
    textAlign: "center",
  },
});
