import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";

export default function CollegeInputScreen() {
  const router = useRouter();
  const { stream } = useLocalSearchParams();

  const [name, setName] = useState("");
  const [cutoff, setCutoff] = useState("");
  const [location, setLocation] = useState("");
  const [group, setGroup] = useState("");

  const handleNext = () => {
    if (!name || !cutoff || !location || !group) {
      alert("⚠️ Please fill all fields!");
      return;
    }

    console.log("✅ Student Details:", { name, location, group, stream });
    router.push("/colleges");
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>📋 Student Details</Text>
        <Text style={styles.subtitle}>Stream Selected: {stream}</Text>

        <TextInput
          placeholder="Full Name"
          style={styles.input}
          value={name}
          onChangeText={setName}
        />

        <TextInput
          placeholder="Cutoff Mark"
          style={styles.input}
          keyboardType="numeric"
          value={cutoff}
          onChangeText={setCutoff}
        />

        <TextInput
          placeholder="Preferred Location"
          style={styles.input}
          value={location}
          onChangeText={setLocation}
        />

        <TextInput
          placeholder="Group (Eg: Bio, CS, Commerce)"
          style={styles.input}
          value={group}
          onChangeText={setGroup}
        />

        <TouchableOpacity style={styles.button} onPress={handleNext}>
          <Text style={styles.buttonText}>Find Colleges</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ff6b6b", // 🔴 Coral background (same everywhere)
    padding: 20,
  },
  card: {
    width: "100%",
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 25,
    shadowColor: "#333",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
    color: "#1a1a2e", // dark purple text
    textAlign: "center",
  },
  subtitle: {
    fontSize: 16,
    color: "#444",
    marginBottom: 20,
    textAlign: "center",
  },
  input: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    paddingHorizontal: 10,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
  },
  button: {
    width: "80%",
    backgroundColor: "#6a2c70", // 🟣 Deep purple button
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "#fffaed", // cream/off-white text
    fontSize: 16,
    fontWeight: "bold",
  },
});
