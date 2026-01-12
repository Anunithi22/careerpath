import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function CourseDetails() {
  const router = useRouter();
  const { name, mobile, group, stream, course } = useLocalSearchParams();

  // Course descriptions and job opportunities
  const courseInfo: Record<string, { description: string; jobs: string[] }> = {
    "Civil Engineering": {
      description: "Civil Engineering deals with construction, design, and maintenance of infrastructure.",
      jobs: ["Site Engineer", "Structural Engineer", "Project Manager", "Urban Planner"]
    },
    "Mechanical Engineering": {
      description: "Mechanical Engineering focuses on machines, manufacturing, and mechanical systems.",
      jobs: ["Mechanical Engineer", "Design Engineer", "Maintenance Engineer"]
    },
    "CSE": {
      description: "Computer Science Engineering focuses on programming, software development, AI, and systems.",
      jobs: ["Software Developer", "Data Scientist", "AI Engineer", "Cybersecurity Specialist"]
    },
    "AI & Data Science": {
      description: "Study of Artificial Intelligence techniques and data analytics.",
      jobs: ["Data Scientist", "ML Engineer", "AI Researcher"]
    },
    "IT": {
      description: "Information Technology focuses on computer systems, networking, and IT infrastructure.",
      jobs: ["IT Consultant", "Network Engineer", "System Administrator"]
    },
    "ECE": {
      description: "Electronics and Communication Engineering focuses on electronics, communication systems, and embedded systems.",
      jobs: ["Embedded Engineer", "Communication Engineer", "Electronics Designer"]
    },
    "EEE": {
      description: "Electrical and Electronics Engineering covers electrical systems and electronics.",
      jobs: ["Electrical Engineer", "Power Systems Engineer", "Control Engineer"]
    },
    "BA Tamil Literature": {
      description: "Focus on Tamil language, literature, and culture.",
      jobs: ["Teacher", "Content Writer", "Translator"]
    },
    "BA English Literature": {
      description: "Focuses on English language, literature, and communication.",
      jobs: ["Teacher", "Content Writer", "Journalist", "Editor"]
    },
    "BA History": {
      description: "Study of historical events, societies, and cultures.",
      jobs: ["Historian", "Teacher", "Researcher"]
    },
    "B.Com (General)": {
      description: "Provides foundation in commerce, accounting, and finance.",
      jobs: ["Accountant", "Financial Analyst", "Auditor", "Banking Professional"]
    },
    "BBA": {
      description: "Business Administration course for management and leadership skills.",
      jobs: ["Manager", "HR Executive", "Business Analyst"]
    },
    "MBBS": {
      description: "Undergraduate course in medicine and surgery.",
      jobs: ["Doctor", "Surgeon", "Medical Researcher"]
    },
    "B.Sc Nursing": {
      description: "Trains students to serve as healthcare professionals in hospitals and clinics.",
      jobs: ["Nurse", "Healthcare Assistant", "Clinical Instructor"]
    },
    "BA LLB": {
      description: "Integrated law degree combining Bachelor of Arts with Legal Studies.",
      jobs: ["Lawyer", "Legal Advisor", "Corporate Legal Consultant"]
    },
    "Commercial Pilot Training": {
      description: "Training to become a certified commercial pilot.",
      jobs: ["Commercial Pilot", "Flight Instructor", "Airline Pilot"]
    },
    "Navy Officer Training": {
      description: "Training to become a naval officer and lead operations at sea.",
      jobs: ["Naval Officer", "Ship Engineer", "Navigation Specialist"]
    },
    "B.Des (Design)": {
      description: "Undergraduate degree in design, covering multiple creative disciplines.",
      jobs: ["Product Designer", "Graphic Designer", "UI/UX Designer"]
    }
  };

  const details = courseInfo[course as string] || {
    description: "Details not available.",
    jobs: ["N/A"]
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>{course}</Text>

        <Text style={styles.sectionTitle}>📘 Description:</Text>
        <Text style={styles.text}>{details.description}</Text>

        <Text style={styles.sectionTitle}>💼 Future Job Opportunities:</Text>
        {details.jobs.map((job, index) => (
          <Text key={index} style={styles.text}>• {job}</Text>
        ))}

        <TouchableOpacity
          style={styles.button}
          onPress={() =>
            router.push({
              pathname: '/colleges',
              params: { name, mobile, group, stream, course }
            })
          }
        >
          <Text style={styles.buttonText}>Find Colleges</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
    backgroundColor: "#ff9a9e", // 🌸 soft gradient-like coral/pink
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
  },
  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 15,
    textAlign: "center",
    color: "#1a1a2e", // deep text
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 15,
    marginBottom: 5,
    color: "#6a2c70", // deep purple
  },
  text: {
    fontSize: 16,
    marginVertical: 4,
    color: "#333",
    lineHeight: 22,
  },
  button: {
    marginTop: 25,
    backgroundColor: "#6a2c70", // deep purple button
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: "center",
  },
  buttonText: {
    color: "#fffaed", // off-white text
    fontSize: 16,
    fontWeight: "bold",
  },
});
