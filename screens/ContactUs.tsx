import React from 'react';
import { View, Text, StyleSheet, ScrollView } from 'react-native';

export default function ContactUs() {
  const locations = [
    {
      name: "Sandton Branch",
      address: "123 Rivonia Road, Sandton, Johannesburg",
      email: "sandton@empoweringthenation.co.za",
      phone: "+27 11 456 7890",
    },
    {
      name: "Soweto Branch",
      address: "45 Vilakazi Street, Orlando West, Soweto, Johannesburg",
      email: "soweto@empoweringthenation.co.za",
      phone: "+27 11 234 5678",
    },
    {
      name: "Rosebank Branch",
      address: "18 Tyrwhitt Avenue, Rosebank, Johannesburg",
      email: "rosebank@empoweringthenation.co.za",
      phone: "+27 11 678 9123",
    },
  ];
  return (
     <ScrollView style={styles.container}>
      <Text style={styles.title}>Contact Us</Text>
      <Text style={styles.subtitle}>
        We’re here to help! Get in touch with any of our Johannesburg branches below.
      </Text>

      {locations.map((loc, index) => (
        <View key={index} style={styles.card}>
          <Text style={styles.branchName}>{loc.name}</Text>
          <Text style={styles.label}>📍 Address:</Text>
          <Text style={styles.text}>{loc.address}</Text>

          <Text style={styles.label}>📧 Email:</Text>
          <Text style={styles.text}>{loc.email}</Text>

          <Text style={styles.label}>📞 Phone:</Text>
          <Text style={styles.text}>{loc.phone}</Text>
        </View>
      ))}
    </ScrollView>
  );
}
  

const styles = StyleSheet.create({
  container: {
    flexGrow: 1,
    backgroundColor: '#ccf5cc', // light green background
    padding: 20,
  },
 
  body: {
    fontSize: 16,
    color: '#2e7d32',
    textAlign: 'center',
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 8,
    color: "#004aad",
  },
  subtitle: {
    textAlign: "center",
    fontSize: 14,
    color: "#444",
    marginBottom: 20,
  },
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },
  branchName: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
  },
  label: {
    fontWeight: "600",
    color: "#004aad",
  },
  text: {
    marginBottom: 8,
    color: "#333",
  },
});
