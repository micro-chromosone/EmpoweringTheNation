import React from 'react';
import { View, Text, StyleSheet, Image,ScrollView } from 'react-native';

export default function Sewing() {
  return (
    
    <View style={styles.container}>
      
          <Text style={styles.title}>Sewing</Text>
          <Text style={styles.body}>
            The Sewing course is designed for beginner and enthusiasts who want to learn the fundamentals of Sewing
            and garment making. Participants will gain hands-on experience with essential sewing techniques, fabric selection,
            and basic pattern making.
          </Text>

          <View style={styles.priceRow}>
                  <Text style={styles.priceLabel}>Price</Text>
                  <Text style={styles.priceValue}>R 1500</Text>
                </View>
       
         <Text style={styles.sectionTitle}>What You Will Learn</Text>
                <View style={styles.bulletContainer}>
                  <Text style={styles.bulletPoint}>• Types of stitches</Text>
                  <Text style={styles.bulletPoint}>• Threading a sewing machine</Text>
                  <Text style={styles.bulletPoint}>• Sewing buttons, zips, hems and seams</Text>
                  <Text style={styles.bulletPoint}>• alterationss</Text>
                  <Text style={styles.bulletPoint}>• Designing And Sewing a new Garment</Text>
                </View>
            </View>
      );
  
}
  

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#ccf5cc', // light green background
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginBottom: 10,
  },
  body: {
    fontSize: 16,
    color: '#2e7d32',
    textAlign: 'center',
  },
  companyLogo: {
    width: 120,
    height: 60,
    resizeMode: 'contain',
    alignSelf: 'center',
    marginBottom: 20,
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 10,
  },
  icon: {
    width: 35,
    height: 35,
    resizeMode: 'contain',
    marginRight: 10,
  },
  description: {
    fontSize: 16,
    lineHeight: 24,
    color: '#333',
    textAlign: 'center',
    marginBottom: 25,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#1b5e20',
    marginBottom: 10,
  },
  bulletContainer: {
    paddingLeft: 10,
  },
  bulletPoint: {
    fontSize: 16,
    lineHeight: 24,
    color: '#444',
    marginBottom: 6,
  },
  priceRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 16,
  },
  priceLabel: {
    fontSize: 16,
    color: '#2e7d32',
    marginRight: 8,
  },
  priceValue: {
    fontSize: 18,
    fontWeight: '700',
    color: '#2e7d32',
  },
  headerImage: {
    width: 140,
    height: 140,
    marginBottom: 12,
  },
  
});