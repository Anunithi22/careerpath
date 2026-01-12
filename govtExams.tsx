import React from "react";
import { View, Text, StyleSheet, FlatList } from "react-native";
import { useLocalSearchParams } from "expo-router";

export default function GovtExamsScreen() {
  const { stream, course } = useLocalSearchParams();

  const examsData: Record<string, string[]> = {
    Engineering: [
      "GATE (Graduate Aptitude Test in Engineering)",
      "IES / ESE (Indian Engineering Services)",
      "ISRO Scientist/Engineer Exam",
      "BARC OCES/DGFS Exam",
      "DRDO Scientist Entry Test",
      "SSC JE (Junior Engineer)",
      "RRB JE / SSE (Railway Recruitment Board)",
      "PSU Recruitments via GATE (ONGC, NTPC, BHEL, IOCL, etc.)",
      "TNEA Counselling (Tamil Nadu Engineering Admissions)",
      "CAT (for MBA after Engineering)",
      "XAT / MAT / CMAT (for MBA after Engineering)",
      "UPSC Civil Services (IAS/IPS/IFS)",
      "State Public Service Commission Exams (like TNPSC AE)",
      "Indian Navy / Army / Air Force Technical Entry",
      "SSC CGL (for government jobs after Engineering)"
    ],
    Medical: [
      "NEET-UG (National Eligibility cum Entrance Test - Undergraduate)",
      "NEET-PG (Postgraduate Medical Entrance)",
      "AIIMS INI-CET (for AIIMS MBBS/PG Admissions)",
      "JIPMER Entrance Exam",
      "PGIMER Entrance Exam",
      "NIMHANS Entrance Exam",
      "AFMC Entrance",
      "CMC Vellore Entrance",
      "INI-SS",
      "FMGE"
    ],
    Arts: [
      "UPSC Civil Services Exam",
      "TNPSC Group Exams",
      "SSC CGL",
      "UGC NET / JRF",
      "Banking Exams",
      "RRB NTPC",
      "LIC AAO / ADO",
      "State PSC Exams",
      "SSC CHSL",
      "Defence Services Exams"
    ],
    Commerce: [
      "CA Foundation / Intermediate / Final",
      "CMA",
      "CS",
      "CPA",
      "CFA",
      "Bank PO Exams",
      "SSC CGL",
      "UPSC Civil Services",
      "RRB NTPC",
      "MBA Entrance Exams"
    ],
    Law: [
      "CLAT",
      "AILET",
      "LSAT India",
      "SLAT",
      "DU LLB Entrance",
      "BHU UET Law Entrance",
      "MH CET Law",
      "KIITEE Law Entrance",
      "IPU CET Law",
      "PU LLB Entrance"
    ],
    Aviation: [
      "AMET Entrance Exam",
      "DGCA CPL Exam",
      "AFCAT",
      "IGRUA Entrance Exam",
      "NDA Exam",
      "CDS Exam",
      "AME CET",
      "JEE (Aerospace)",
      "Indian Navy Pilot Exam",
      "HAL / ISRO / DRDO Recruitment"
    ]
  };

  const selectedExams =
    examsData[stream as string] || ["No exams found for this stream"];

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        📚 Govt & Entrance Exams for {course} ({stream})
      </Text>

      <FlatList
        data={selectedExams}
        keyExtractor={(item, index) => index.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.exam}>• {item}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#8b8f52ff", // 🔴 Red background
    padding: 20,
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#370e0eff", // ⚪ White title
  },
  card: {
    padding: 12,
    borderRadius: 8,
    backgroundColor: "#b2b3cbff", // ⚪ White card
    marginBottom: 10,
  },
  exam: {
    fontSize: 16,
    color: "#28284dff", // 🔴 Red exam name
  },
});
