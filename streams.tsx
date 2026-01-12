import React from "react";
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  FlatList,
  Dimensions,
} from "react-native";
import { useRouter, useLocalSearchParams } from "expo-router";
import { FontAwesome5 } from "@expo/vector-icons";
import { LinearGradient } from "expo-linear-gradient";

export default function Streams() {
  const router = useRouter();
  const { name, group } = useLocalSearchParams();

  const availableStreams: Record<string, string[]> = {
    Biology: [
      "Engineering",
      "Medical",
      "Arts",
      "Law",
      "Airways",
      "Navy",
      "Design & Technology",
    ],
    CS: ["Engineering", "Arts", "Law", "Airways", "Navy", "Design & Technology"],
    Commerce: ["Commerce", "Arts", "Law"],
    Arts: ["Arts", "Law"],
    Vocational: ["Engineering", "Arts", "Commerce"],
    Default: [
      "Engineering",
      "Arts",
      "Commerce",
      "Medical",
      "Law",
      "Airways",
      "Navy",
      "Design & Technology",
    ],
  };

  const iconMap: Record<string, string> = {
    Engineering: "cogs",
    Medical: "user-md",
    Arts: "paint-brush",
    Commerce: "briefcase",
    Law: "balance-scale",
    Airways: "plane",
    Navy: "ship",
    "Design & Technology": "lightbulb",
  };

  const streams =
    group && availableStreams[group as string]
      ? availableStreams[group as string]
      : availableStreams["Default"];

  const displayName = name ? name : "Student";

  // screen width → card size (2 per row)
  const screenWidth = Dimensions.get("window").width;
  const cardSize = (screenWidth - 100) / 2;

  return (
    <LinearGradient colors={["#ff9a9e", "#fad0c4"]} style={styles.container}>
      <Text style={styles.title}>Hi {displayName}, Choose Your Stream</Text>

      <FlatList
        data={streams}
        numColumns={2}
        keyExtractor={(item) => item}
        renderItem={({ item }) => (
          <TouchableOpacity
            style={{ margin: 10 }}
            onPress={() =>
              router.push(`/courses?stream=${encodeURIComponent(item)}`)
            }
          >
            <LinearGradient
              colors={["#6a2c70", "#b83b5e"]}
              style={[styles.card, { width: cardSize }]}
            >
              <FontAwesome5
                name={iconMap[item] || "star"}
                size={28}
                color="#fff"
              />
              <Text style={styles.cardText}>{item}</Text>
            </LinearGradient>
          </TouchableOpacity>
        )}
        columnWrapperStyle={{ justifyContent: "center" }}
        contentContainerStyle={{ paddingBottom: 20 }}
      />
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    paddingTop: 40,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
    textAlign: "center",
  },
  card: {
    borderRadius: 16,
    paddingVertical: 25,
    alignItems: "center",
    justifyContent: "center",
    elevation: 5,
  },
  cardText: {
    marginTop: 8,
    color: "#fff",
    fontWeight: "600",
    textAlign: "center",
  },
});
