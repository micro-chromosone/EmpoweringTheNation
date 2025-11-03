import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ChildMinding() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Child Minding</Text>
      <Text style={styles.body}>
        This Child Minding course is designed to equip participants with the essential skills and knowledge needed to provide quality care for children.
        The course covers topics such as child development, safety and hygiene, nutrition, and effective communication with children and parents.
        Participants will learn how to create a nurturing and stimulating environment that promotes the well-being and growth of children.
      </Text>
      <View style={styles.priceRow}>
              <Text style={styles.priceLabel}>Price</Text>
              <Text style={styles.priceValue}>R 750</Text>
            </View>
    
     <Text style={styles.sectionTitle}>What You Will Learn</Text>
            <View style={styles.bulletContainer}>
              <Text style={styles.bulletPoint}>• Care for children from birth to six months</Text>
              <Text style={styles.bulletPoint}>• Seven month to 1 year old needs</Text>
              <Text style={styles.bulletPoint}>• Toddler Needs</Text>
              <Text style={styles.bulletPoint}>• Educational Toys</Text>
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
  bulletContainer: {
    paddingLeft: 10,
  },
  bulletPoint: {
    fontSize: 16,
    color: '#2e7d32',
    marginVertical: 5,
  },
  sectionTitle: {
    fontSize: 20,
  },
});