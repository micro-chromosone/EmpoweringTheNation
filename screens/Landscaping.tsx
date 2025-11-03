import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

export default function Landscaping() {
  return (
  <View style={styles.container}>
       <Text style={styles.title}>Garden </Text>
       <Text style={styles.body}>
        The lanscaping course introduces participants to the art and science of designing, creating, and maintaining outdoor spaces.
        The course covers essential skills such as plant selection, garden design, soil preparation and basic maintenance techniques.
       </Text>
       <View style={styles.priceRow}>
                     <Text style={styles.priceLabel}>Price</Text>
                     <Text style={styles.priceValue}>R 1500</Text>
                   </View>
                 
           <Text style={styles.sectionTitle}>What You Will Learn</Text>
                   <View style={styles.bulletContainer}>
                     <Text style={styles.bulletPoint}>• Indegenous and exotic plant care taking</Text>
                     <Text style={styles.bulletPoint}>• Fixed Strcutures</Text>
                     <Text style={styles.bulletPoint}>• Balancing of trees and plants in the garden</Text>
                     <Text style={styles.bulletPoint}>• Aesthetics of plants in the garden</Text>
                     <Text style={styles.bulletPoint}>• Garden layout</Text>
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
});