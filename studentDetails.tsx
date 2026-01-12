import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from "react-native";
import { useRouter } from "expo-router";
import { LinearGradient } from "expo-linear-gradient";

export default function StudentDetailsScreen() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [group, setGroup] = useState("");
  const [cutoff, setCutoff] = useState("");
  const [location, setLocation] = useState("");

  const handleNext = () => {
    if (!name || !mobile || !group || !cutoff || !location) {
      alert("⚠️ Please fill all fields!");
      return;
    }

    router.push({
      pathname: "/streams",
      params: { name, mobile, group, cutoff, location },
    });
  };

  return (
    <LinearGradient colors={["#ff9a9e", "#fad0c4"]} style={styles.container}>
      <ScrollView contentContainerStyle={styles.scroll}>
        <View style={styles.card}>
          <Text style={styles.title}>📋 Student Details</Text>

          <TextInput
            placeholder="Full Name"
            style={styles.input}
            value={name}
            onChangeText={setName}
            placeholderTextColor="#888"
          />

          <TextInput
            placeholder="Mobile Number"
            style={styles.input}
            keyboardType="phone-pad"
            value={mobile}
            onChangeText={setMobile}
            placeholderTextColor="#888"
          />

          <TextInput
            placeholder="12th Group (Eg: Bio, CS, Commerce)"
            style={styles.input}
            value={group}
            onChangeText={setGroup}
            placeholderTextColor="#888"
          />

          <TextInput
            placeholder="Cutoff Mark"
            style={styles.input}
            keyboardType="numeric"
            value={cutoff}
            onChangeText={setCutoff}
            placeholderTextColor="#888"
          />

          <TextInput
            placeholder="Preferred Location"
            style={styles.input}
            value={location}
            onChangeText={setLocation}
            placeholderTextColor="#888"
          />

          <TouchableOpacity style={styles.button} onPress={handleNext}>
            <LinearGradient
              colors={["#6a2c70", "#b83b5e"]}
              style={styles.buttonGradient}
            >
              <Text style={styles.buttonText}>Next → Choose Stream</Text>
            </LinearGradient>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: "center",
    padding: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 20,
    padding: 25,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowRadius: 8,
    elevation: 6,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 25,
    color: "#333",
    textAlign: "center",
  },
  input: {
    width: "100%",
    height: 50,
    borderWidth: 1,
    borderColor: "#ddd",
    borderRadius: 12,
    paddingHorizontal: 14,
    marginBottom: 15,
    backgroundColor: "#f9f9f9",
  },
  button: {
    marginTop: 10,
    borderRadius: 12,
    overflow: "hidden",
  },
  buttonGradient: {
    paddingVertical: 14,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },
});
