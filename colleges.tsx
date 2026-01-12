import React from "react";
import { View, Text, StyleSheet, FlatList, TouchableOpacity } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useLocalSearchParams, useRouter } from "expo-router";

// 🎯 Dummy college data (later backend DB/API connect panna mudiyum)
const collegeData: any = {
  Engineering: [
    { name: "Anna University", location: "Chennai", fees: "₹55,000 / year" },
    { name: "Indian Institute of Technology - Madras", location: "Chennai", fees: "₹2L / year" },
    { name: "Er. Perumal Manimekalai College of Engineering", location: "Hosur", fees: "₹85,000 / year" },
    { name: "Indian Institute of Technology - Madras", location: "Chennai", fees: "₹2L / year" },
  { name: "Anna University", location: "Chennai", fees: "₹55,000 / year" },
  { name: "SRM Institute of Science and Technology", location: "Chennai", fees: "₹1.75L / year" },
  { name: "VIT Vellore", location: "Vellore", fees: "₹1.73L / year" },
  { name: "Amrita Vishwa Vidyapeetham", location: "Coimbatore", fees: "₹1.5L / year" },
  { name: "PSG College of Technology", location: "Coimbatore", fees: "₹2.5L / year" },
  { name: "Sathyabama Institute of Science and Technology", location: "Chennai", fees: "₹2.5L / year" },
  { name: "National Institute of Technology - Tiruchirappalli", location: "Tiruchirappalli", fees: "₹1.2L / year" },
  { name: "Coimbatore Institute of Technology", location: "Coimbatore", fees: "₹68,000 / year" },
  { name: "Sri Sivasubramaniya Nadar College of Engineering", location: "Kalavakkam", fees: "₹1.8L / year" },
  { name: "Government College of Technology", location: "Coimbatore", fees: "₹45,000 / year" },
  { name: "Kumaraguru College of Technology", location: "Coimbatore", fees: "₹75,000 / year" },
  { name: "Thiagarajar College of Engineering", location: "Madurai", fees: "₹92,000 / year" },
  { name: "Sri Venkateswara College of Engineering", location: "Sriperumbudur", fees: "₹1.2L / year" },
  { name: "St. Joseph's College of Engineering", location: "Chennai", fees: "₹1.8L / year" },
  { name: "Sri Krishna College of Engineering and Technology", location: "Coimbatore", fees: "₹1.2L / year" },
  { name: "Kongu Engineering College", location: "Erode", fees: "₹85,000 / year" },
  { name: "Mepco Schlenk Engineering College", location: "Virudhunagar", fees: "₹80,000 / year" },
  { name: "Meenakshi Sundararajan Engineering College", location: "Chennai", fees: "₹1.5L / year" },
  { name: "Er. Perumal Manimekalai College of Engineering", location: "Hosur", fees: "₹85,000 / year" }
  ],
  Arts: [
    { name: "Stella Maris College", location: "Chennai", fees: "₹25,000 - ₹50,000 / year" },
    { name: "Madras Christian College (MCC)", location: "Chennai", fees: "₹56,157 / year" },
  { name: "Loyola College", location: "Chennai", fees: "₹42,570 / year" },
  { name: "Stella Maris College", location: "Chennai", fees: "₹75,000 / year" },
  { name: "Women's Christian College", location: "Chennai", fees: "₹1.35L / year" },
  { name: "PSG College of Arts and Science", location: "Coimbatore", fees: "₹30,000 / year" },
  { name: "Ethiraj College for Women", location: "Chennai", fees: "₹60,000 / year" },
  { name: "Dr. N.G.P. Arts and Science College", location: "Coimbatore", fees: "₹65,000 / year" },
  { name: "St. Joseph's College", location: "Tiruchirappalli", fees: "₹1.2L / year" },
  { name: "Bishop Heber College", location: "Tiruchirappalli", fees: "₹75,000 / year" },
  { name: "PSGR Krishnammal College for Women", location: "Coimbatore", fees: "₹45,000 / year" },
  { name: "Sri Krishna Arts and Science College", location: "Coimbatore", fees: "₹80,000 / year" },
  { name: "Hindustan College of Arts and Science", location: "Chennai", fees: "₹90,000 / year" },
  { name: "Queen Mary's College", location: "Chennai", fees: "₹50,000 / year" },
  { name: "Ethiraj College for Women", location: "Chennai", fees: "₹60,000 / year" },
  { name: "Guru Nanak College", location: "Chennai", fees: "₹70,000 / year" },
  { name: "SDNB Vaishnav College for Women", location: "Chennai", fees: "₹55,000 / year" },
  { name: "Sri Subramaniya Swamy Government Arts College", location: "Tiruttani", fees: "₹20,000 / year" },
  { name: "Soka Ikeda College of Arts & Science for Women", location: "Chennai", fees: "₹25,000 / year" },
  { name: "Bridge Academy for Music and Fine Arts", location: "Chennai", fees: "₹40,000 / year" },
  { name: "Kalai Kaviri College of Fine Arts", location: "Tiruchirappalli", fees: "₹35,000 / year" }
  ],
  Commerce: [
    { name: "Madras Christian College (MCC)", location: "Chennai", fees: "₹35,000 - ₹55,000 / year" },
     { name: "Loyola College", location: "Chennai", fees: "₹42,570 / year" },
  { name: "Madras Christian College (MCC)", location: "Chennai", fees: "₹56,157 / year" },
  { name: "Ethiraj College for Women", location: "Chennai", fees: "₹60,000 / year" },
  { name: "Stella Maris College", location: "Chennai", fees: "₹75,000 / year" },
  { name: "PSG College of Arts and Science", location: "Coimbatore", fees: "₹30,000 / year" },
  { name: "Queen Mary's College", location: "Chennai", fees: "₹50,000 / year" },
  { name: "Women's Christian College", location: "Chennai", fees: "₹1.35L / year" },
  { name: "Guru Nanak College", location: "Chennai", fees: "₹70,000 / year" },
  { name: "SDNB Vaishnav College for Women", location: "Chennai", fees: "₹55,000 / year" },
  { name: "Vivekananda College", location: "Chennai", fees: "₹35,000 / year" },
  { name: "Sri Krishna Arts and Science College", location: "Coimbatore", fees: "₹80,000 / year" },
  { name: "Dr. N.G.P. Arts and Science College", location: "Coimbatore", fees: "₹65,000 / year" },
  { name: "PSGR Krishnammal College for Women", location: "Coimbatore", fees: "₹45,000 / year" },
  { name: "Hindustan College of Arts and Science", location: "Chennai", fees: "₹90,000 / year" },
  { name: "Bishop Heber College", location: "Tiruchirappalli", fees: "₹75,000 / year" },
  { name: "St. Joseph's College", location: "Tiruchirappalli", fees: "₹1.2L / year" },
  { name: "Soka Ikeda College of Arts & Science for Women", location: "Chennai", fees: "₹25,000 / year" },
  { name: "Sri Subramaniya Swamy Government Arts College", location: "Tiruttani", fees: "₹20,000 / year" },
  { name: "Hindusthan College of Arts & Science", location: "Coimbatore", fees: "₹50,000 / year" },
  { name: "Kalai Kaviri College of Commerce", location: "Tiruchirappalli", fees: "₹35,000 / year" }
  ],
  Law: [
    { name: "Dr. Ambedkar Government Law College", location: "Chennai", fees: "₹10,000 - ₹25,000 / year" },
    { name: "Dr. Ambedkar Government Law College", location: "Chennai", fees: "₹25,000 / year" },
  { name: "Tamil Nadu Dr. Ambedkar Law University", location: "Chennai", fees: "₹30,000 / year" },
  { name: "School of Excellence in Law, Chennai", location: "Chennai", fees: "₹1,50,000 / year" },
  { name: "Dr. Ambedkar Government Law College", location: "Madurai", fees: "₹25,000 / year" },
  { name: "Dr. Ambedkar Government Law College", location: "Coimbatore", fees: "₹25,000 / year" },
  { name: "Dr. Ambedkar Government Law College", location: "Trichy", fees: "₹25,000 / year" },
  { name: "Dr. Ambedkar Government Law College", location: "Tuticorin", fees: "₹25,000 / year" },
  { name: "School of Excellence in Law, Coimbatore", location: "Coimbatore", fees: "₹1,50,000 / year" },
  { name: "Vivekananda College of Law", location: "Chennai", fees: "₹1,20,000 / year" },
  { name: "Saveetha School of Law", location: "Chennai", fees: "₹1,50,000 / year" },
  { name: "SRM School of Law", location: "Chennai", fees: "₹2,00,000 / year" },
  { name: "Madras Law College (Private)", location: "Chennai", fees: "₹1,00,000 / year" },
  { name: "Hindustan Institute of Technology & Science - School of Law", location: "Chennai", fees: "₹1,50,000 / year" },
  { name: "Sri Venkateswara College of Law", location: "Chennai", fees: "₹1,20,000 / year" },
  { name: "KCG Law College", location: "Chennai", fees: "₹1,00,000 / year" },
  { name: "Seethalakshmi Ramaswami College - Law Department", location: "Tiruchirappalli", fees: "₹80,000 / year" },
  { name: "Alagappa University School of Law", location: "Karaikudi", fees: "₹60,000 / year" },
  { name: "Tamil Nadu National Law School (Proposed/Private)", location: "Chennai", fees: "₹2,00,000 / year" },
  { name: "Dr. Ambedkar Government Law College", location: "Vellore", fees: "₹25,000 / year" },
  { name: "RVS School of Legal Studies", location: "Coimbatore", fees: "₹1,20,000 / year" }
  ],
  Medical: [
    { name: "Tirunelveli Medical College & Hospital", location: "Tirunelveli", fees: "₹80,000 - ₹1L / year" },
     { name: "Madras Medical College", location: "Chennai", fees: "₹1,00,000 / year" },
  { name: "Stanley Medical College", location: "Chennai", fees: "₹90,000 / year" },
  { name: "Christian Medical College (CMC)", location: "Vellore", fees: "₹2,00,000 / year" },
  { name: "Sri Ramachandra Medical College and Research Institute", location: "Chennai", fees: "₹1,50,000 / year" },
  { name: "Meenakshi Medical College and Hospital", location: "Kanchipuram", fees: "₹1,25,000 / year" },
  { name: "SRM Medical College Hospital & Research Centre", location: "Chennai", fees: "₹2,00,000 / year" },
  { name: "Kilpauk Medical College", location: "Chennai", fees: "₹1,00,000 / year" },
  { name: "Government Stanley Medical College", location: "Chennai", fees: "₹90,000 / year" },
  { name: "Vinayaka Mission’s Kirupananda Variyar Medical College", location: "Salem", fees: "₹1,50,000 / year" },
  { name: "Karpagam Faculty of Medical Sciences & Research", location: "Coimbatore", fees: "₹1,50,000 / year" },
  { name: "Tagore Medical College and Hospital", location: "Chennai", fees: "₹1,50,000 / year" },
  { name: "Chettinad Hospital and Research Institute", location: "Chengalpattu", fees: "₹1,80,000 / year" },
  { name: "Rajah Muthiah Medical College", location: "Chidambaram", fees: "₹1,00,000 / year" },
  { name: "Government Thanjavur Medical College", location: "Thanjavur", fees: "₹90,000 / year" },
  { name: "Government Tirunelveli Medical College", location: "Tirunelveli", fees: "₹90,000 / year" },
  { name: "K.A.P. Viswanatham Government Medical College", location: "Trichy", fees: "₹90,000 / year" },
  { name: "Meenakshi Ammal Dental College and Hospital", location: "Chennai", fees: "₹1,20,000 / year" },
  { name: "Saveetha Medical College & Hospital", location: "Chennai", fees: "₹2,00,000 / year" },
  { name: "Velammal Medical College Hospital & Research Institute", location: "Madurai", fees: "₹1,50,000 / year" },
  { name: "MGR Medical University Colleges (various affiliated)", location: "Chennai", fees: "₹1,20,000 / year" }
  ],

  Airways: [
 { name: "AMET University (Academy of Maritime Education and Training)", location: "Chennai", fees: "₹1,50,000 / year" },
  { name: "Indira Gandhi Institute of Aeronautics", location: "Chennai", fees: "₹1,20,000 / year" },
  { name: "Rajiv Gandhi Institute of Aviation Technology", location: "Chennai", fees: "₹1,30,000 / year" },
  { name: "Apollo Aviation Academy", location: "Coimbatore", fees: "₹1,00,000 / year" },
  { name: "Indira Gandhi Institute of Aeronautics – Pilot Training", location: "Coimbatore", fees: "₹1,50,000 / year" },
  { name: "Orient Flight Academy", location: "Chennai", fees: "₹1,80,000 / year" },
  { name: "Indian Aviation Academy", location: "Chennai", fees: "₹1,50,000 / year" },
  { name: "Airline Academy of India", location: "Chennai", fees: "₹1,40,000 / year" },
  { name: "Flight Training Academy – India", location: "Chennai", fees: "₹1,70,000 / year" },
  { name: "Cochin International Aviation College (branch in TN)", location: "Chennai", fees: "₹1,60,000 / year" }
  ],

  Navy: [
 { name: "Indian Naval Academy (INAC) – Chennai Centre", location: "Chennai", fees: "₹1,00,000 / year" },
  { name: "Naval Physical & Sports Training Centre", location: "Chennai", fees: "₹50,000 / year" },
  { name: "Naval Engineering College – Chennai", location: "Chennai", fees: "₹1,20,000 / year" },
  { name: "Naval Armament School", location: "Chennai", fees: "₹1,00,000 / year" },
  { name: "Naval Electrical Engineering School", location: "Chennai", fees: "₹1,00,000 / year" },
  { name: "Naval Fire School", location: "Chennai", fees: "₹90,000 / year" },
  { name: "Naval Science & Technology College", location: "Chennai", fees: "₹1,20,000 / year" },
  { name: "Naval Architecture & Marine Engineering College", location: "Chennai", fees: "₹1,50,000 / year" },
  { name: "INS Venduruthy – Training Wing", location: "Chennai", fees: "₹1,00,000 / year" },
  { name: "Naval Institute of Defence Technology", location: "Chennai", fees: "₹1,50,000 / year" }
  ],

  
};

export default function CollegesScreen() {
  const { stream, course } = useLocalSearchParams();
  const router = useRouter();

  const colleges = collegeData[stream as string] || [];

  return (
    <LinearGradient colors={["#cba011ff", "#2575fc"]} style={styles.container}>
      <Text style={styles.title}>🏫 Colleges for {course}</Text>
      <Text style={styles.subtitle}>Stream: {stream}</Text>

      {colleges.length === 0 ? (
        <Text style={styles.noData}>No colleges found for this stream.</Text>
      ) : (
        <FlatList
          data={colleges}
          keyExtractor={(item, index) => index.toString()}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.collegeName}>{item.name}</Text>
              <Text style={styles.details}>📍 {item.location}</Text>
              <Text style={styles.details}>💰 {item.fees}</Text>
            </View>
          )}
        />
      )}

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          router.push({
            pathname: "/govtExams",
            params: { stream, course },
          })
        }
      >
        <Text style={styles.buttonText}>📚 View Govt Exams</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#fff",
  },
  subtitle: {
    fontSize: 16,
    color: "#fff",
    marginBottom: 20,
  },
  noData: {
    fontSize: 16,
    color: "#fff",
    marginTop: 20,
    textAlign: "center",
  },
  card: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
    elevation: 2,
  },
  collegeName: {
    fontSize: 18,
    color: "#6a11cb",
    fontWeight: "bold",
  },
  details: {
    fontSize: 14,
    marginTop: 4,
    color: "#444",
  },
  button: {
    backgroundColor: "#ff6b6b",
    padding: 12,
    borderRadius: 8,
    marginTop: 20,
    alignItems: "center",
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "bold",
  },
});
