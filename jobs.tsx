import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet } from 'react-native';
import { useRouter, useLocalSearchParams } from 'expo-router';

export default function CourseDetails() {
  const router = useRouter();
  const { name, mobile, group, stream, course } = useLocalSearchParams();

  // Full course info with description + jobs
  const courseInfo: Record<string, { description: string; jobs: string[] }> = {
    // Engineering
    "Civil Engineering": {
      description: "Civil Engineering deals with construction, design, and maintenance of infrastructure.",
      jobs: ["Structural Engineer", "Site Engineer", "Project Manager", "Urban Planner"]
    },
    "Mechanical Engineering": {
      description: "Mechanical Engineering focuses on machines, manufacturing, and mechanical systems.",
      jobs: ["Mechanical Engineer", "Design Engineer", "Production Engineer", "Maintenance Engineer"]
    },
    "CSE": {
      description: "Computer Science Engineering focuses on programming, software development, AI, and systems.",
      jobs: ["Software Engineer", "Data Analyst", "App Developer", "AI Specialist"]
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

    // Arts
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

    // Commerce
    "B.Com (General)": {
      description: "Provides foundation in commerce, accounting, and finance.",
      jobs: ["Accountant", "Financial Analyst", "Auditor", "Banking Professional"]
    },
    "BBA": {
      description: "Business Administration course for management and leadership skills.",
      jobs: ["Manager", "HR Executive", "Business Analyst"]
    },
    "BBM": {
      description: "Business Management focused on operational and leadership roles.",
      jobs: ["Business Manager", "Marketing Executive", "Operations Manager"]
    },

    // Medical
    "MBBS": {
      description: "Undergraduate course in medicine and surgery.",
      jobs: ["Doctor", "Surgeon", "Medical Researcher", "Public Health Officer"]
    },
    "BDS": {
      description: "Bachelor of Dental Surgery focuses on dentistry and oral healthcare.",
      jobs: ["Dentist", "Dental Surgeon", "Oral Health Specialist"]
    },
    "BAMS – Ayurveda": {
      description: "Ayurvedic medicine course focusing on traditional healing methods.",
      jobs: ["Ayurvedic Doctor", "Wellness Consultant", "Herbal Product Specialist"]
    },
    "BHMS – Homeopathy": {
      description: "Homeopathy course for alternative medicine and treatment.",
      jobs: ["Homeopathic Doctor", "Researcher", "Healthcare Consultant"]
    },
    "B.Sc Nursing": {
      description: "Trains students to serve as healthcare professionals in hospitals and clinics.",
      jobs: ["Nurse", "Healthcare Assistant", "Clinical Instructor", "Public Health Worker"]
    },
    "BPT – Physiotherapy": {
      description: "Focus on physical therapy and rehabilitation techniques.",
      jobs: ["Physiotherapist", "Rehabilitation Specialist", "Sports Therapist"]
    },
    "B.Pharm – Pharmacy": {
      description: "Pharmacy course focusing on drug formulation and healthcare.",
      jobs: ["Pharmacist", "Drug Safety Officer", "Clinical Researcher"]
    },

    // Law
    "BA LLB": {
      description: "Integrated law degree combining Bachelor of Arts with Legal Studies.",
      jobs: ["Lawyer", "Legal Advisor", "Judge (after exam)", "Corporate Legal Consultant"]
    },
    "BBA LLB": {
      description: "Law and Business Administration combined course.",
      jobs: ["Corporate Lawyer", "Legal Consultant", "Policy Analyst"]
    },
    "B.Com LLB": {
      description: "Law degree focusing on commerce and corporate law.",
      jobs: ["Corporate Lawyer", "Tax Consultant", "Legal Analyst"]
    },
    "3 Year LLB": {
      description: "Law course for graduates leading to legal practice.",
      jobs: ["Lawyer", "Litigation Specialist", "Legal Researcher"]
    },

    // Airways
    "Commercial Pilot Training": {
      description: "Training to become a certified commercial pilot.",
      jobs: ["Commercial Pilot", "Flight Instructor", "Airline Pilot"]
    },
    "Aeronautical Engineering": {
      description: "Engineering course focusing on aircraft design and maintenance.",
      jobs: ["Aerospace Engineer", "Aircraft Designer", "Maintenance Engineer"]
    },
    "Air Traffic Control": {
      description: "Training to manage aircraft movement safely and efficiently.",
      jobs: ["Air Traffic Controller", "Flight Operations Manager"]
    },
    "Aircraft Maintenance Engineering": {
      description: "Aircraft systems maintenance and repair course.",
      jobs: ["Aircraft Maintenance Engineer", "Technical Inspector"]
    },
    "Aviation Management": {
      description: "Management of airlines, airports, and aviation operations.",
      jobs: ["Airport Manager", "Airline Operations Executive"]
    },

    // Navy
    "Navy Officer Training": {
      description: "Training to become a naval officer and lead operations at sea.",
      jobs: ["Naval Officer", "Ship Engineer", "Navigation Specialist"]
    },
    "Naval Architecture": {
      description: "Design and construction of ships and marine vessels.",
      jobs: ["Naval Architect", "Marine Engineer", "Ship Designer"]
    },
    "Maritime Engineering": {
      description: "Engineering of ship systems and maritime equipment.",
      jobs: ["Marine Engineer", "Ship Maintenance Specialist"]
    },
    "Navigation & Seamanship": {
      description: "Course on ship navigation and marine operations.",
      jobs: ["Navigator", "Deck Officer", "Maritime Operations Specialist"]
    },
    "Marine Engineering": {
      description: "Engineering and maintenance of ships and submarines.",
      jobs: ["Marine Engineer", "Mechanical Engineer (Ships)", "Technical Officer"]
    },

    // Design & Technology
    "B.Des (Design)": {
      description: "Undergraduate degree in design covering multiple creative disciplines.",
      jobs: ["Product Designer", "Graphic Designer", "UI/UX Designer"]
    },
    "B.Sc Visual Communication": {
      description: "Study of visual communication and media design.",
      jobs: ["Visual Designer", "Graphic Artist", "Animator"]
    },
    "Fashion Design": {
      description: "Designing clothing and fashion products.",
      jobs: ["Fashion Designer", "Costume Designer", "Textile Designer"]
    },
    "Interior Design": {
      description: "Planning and designing interior spaces.",
      jobs: ["Interior Designer", "Architectural Consultant", "Space Planner"]
    },
    "Animation & Multimedia": {
      description: "Creating animated visuals, films, and multimedia content.",
      jobs: ["Animator", "Multimedia Artist", "Game Designer"]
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

        <Text style={styles.sectionTitle}>Description:</Text>
        <Text style={styles.text}>{details.description}</Text>

        <Text style={styles.sectionTitle}>Future Job Opportunities:</Text>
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
    backgroundColor: "#ff6b6b", // coral background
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
  heading: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 15,
    textAlign: 'center',
    color: "#1a1a2e",
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    marginTop: 15,
    color: "#333"
  },
  text: {
    fontSize: 16,
    marginVertical: 5,
    textAlign: 'left',
    width: "100%"
  },
  button: {
    marginTop: 30,
    backgroundColor: "#6a11cb",
    paddingVertical: 14,
    paddingHorizontal: 40,
    borderRadius: 12,
  },
  buttonText: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  }
});
