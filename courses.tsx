import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';
import { LinearGradient } from "expo-linear-gradient";

export default function Courses() {
  const router = useRouter();
  const { name, mobile, group, stream } = useLocalSearchParams();

  // Courses for all streams
  const courseOptions: Record<string, string[]> = {
    Engineering: [
      "Civil Engineering",
      "Mechanical Engineering",
      "CSE",
      "AI & Data Science",
      "IT",
      "ECE",
      "EEE",
      "Biotech",
      "Biomedical",
      "Agricultural",
      "Food Tech",
      "Chemical Engineering"
    ],
    Arts: [
      "BA Tamil Literature",
      "BA English Literature",
      "BA History",
      "BA Economics",
      "BA Political Science",
      "BA Sociology",
      "BA Journalism & Mass Comm",
      "BFA – Fine Arts",
      "B.Sc Fashion Technology"
    ],
    Commerce: [
      "B.Com (General)",
      "B.Com (Accounting & Finance)",
      "BBA",
      "BBM",
      "B.Com (Computer Applications)"
    ],
    Medical: [
      "MBBS",
      "BDS",
      "BAMS – Ayurveda",
      "BHMS – Homeopathy",
      "B.Sc Nursing",
      "BPT – Physiotherapy",
      "B.Pharm – Pharmacy",
      "Allied Health Sciences"
    ],
    Law: [
      "BA LLB",
      "BBA LLB",
      "B.Com LLB",
      "3 Year LLB"
    ],
    Airways: [
      "Commercial Pilot Training",
      "Aeronautical Engineering",
      "Air Traffic Control",
      "Aircraft Maintenance Engineering",
      "Aviation Management"
    ],
    Navy: [
      "Navy Officer Training",
      "Naval Architecture",
      "Maritime Engineering",
      "Navigation & Seamanship",
      "Marine Engineering"
    ],
    "Design & Technology": [
      "B.Des (Design)",
      "B.Sc Visual Communication",
      "Fashion Design",
      "Interior Design",
      "Animation & Multimedia"
    ]
  };

  const availableCourses = courseOptions[stream as string] || [];

  const handleSelect = (course: string) => {
    router.push({
      pathname: '/courseDetails',
      params: { name, mobile, group, stream, course }
    });
  };

  return (
    <LinearGradient colors={["#ff9a9e", "#fad0c4"]} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>{stream} Courses</Text>

        {availableCourses.map((course, index) => (
          <TouchableOpacity key={index} style={styles.button} onPress={() => handleSelect(course)}>
            <LinearGradient colors={["#6a2c70", "#b83b5e"]} style={styles.buttonGradient}>
              <Text style={styles.buttonText}>{course}</Text>
            </LinearGradient>
          </TouchableOpacity>
        ))}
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
    padding: 25,
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 6,
    alignItems: "center",
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#1a1a2e",
    textAlign: "center",
  },
  button: {
    width: "85%",
    borderRadius: 12,
    overflow: "hidden",
    marginVertical: 8,
  },
  buttonGradient: {
    paddingVertical: 14,
    alignItems: "center",
    borderRadius: 12,
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
