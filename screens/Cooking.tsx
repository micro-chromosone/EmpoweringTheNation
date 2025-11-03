import React from 'react';
import { View, Text, StyleSheet,Image, ScrollView } from 'react-native';

export default function Cooking() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Cooking</Text>
      <Text style={styles.body}>
        This cooking course is designed to teach participants the essentials of preparing delicious and nutritious meals.
        From Learning basic kitchen safety and knife skills to exploring different cooking methods and recipes. 
        The course provides a strong foundation for both beginners and food enthusiasts. 
      </Text>
      
      <View style={styles.priceRow}>
        <Text style={styles.priceLabel}>Price</Text>
        <Text style={styles.priceValue}>R 750</Text>
      </View>
    
    <Text style={styles.sectionTitle}>What You Will Learn</Text>
        <View style={styles.bulletContainer}>
          <Text style={styles.bulletPoint}>• Nutritional Requirements for a healthy body</Text>
          <Text style={styles.bulletPoint}>• Types of protein, carbohydrates and vegetables</Text>
          <Text style={styles.bulletPoint}>• Planning meals</Text>
          <Text style={styles.bulletPoint}>• Tasty And Nutricious Recipes</Text>
          <Text style={styles.bulletPoint}>• Preparations and cooking of meals</Text>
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
  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#2e7d32',
    marginVertical: 10,
  },
  body: {
    fontSize: 16,
    color: '#2e7d32',
    textAlign: 'center',
  },
  bulletContainer: {
    paddingLeft: 10,
  },
  bulletPoint: {
    fontSize: 16,
    color: '#2e7d32',
    marginVertical: 5,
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
});