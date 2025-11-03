import React from 'react';
import { View, Text, StyleSheet, Image, ScrollView } from 'react-native';

export default function FirstAid() {
  return (
  <View style={styles.container}>
            <Text style={styles.title}>Life Skills </Text>
            <Text style={styles.body}>
             The first aid course is designed to equip participants with essential knowledge and skills to provide immediate care in emergency situations.
              The trainig covers basic first aid principles, injury and illness management, and life-saving techniques such as CPR. whether for 
              the workplace, home or community, this course empowers individuals to provide immediate assistance until prfessional medical help is available.
            </Text>
            <View style={styles.priceRow}>
                          <Text style={styles.priceLabel}>Price</Text>
                          <Text style={styles.priceValue}>R 1500</Text>
                        </View>
          <Text style={styles.sectionTitle}>What You Will Learn</Text>
                     <View style={styles.bulletContainer}>
                       <Text style={styles.bulletPoint}>• How to treat wounds and bleeding</Text>
                       <Text style={styles.bulletPoint}>• How to take care of burns and fractures</Text>
                       <Text style={styles.bulletPoint}>• how to handle emergency scenes</Text>
                       <Text style={styles.bulletPoint}>• cardio-pulmonary resuscitation</Text>
                       <Text style={styles.bulletPoint}>• How to handle respiratory distress</Text>
                     </View>
                 </View>
  );
}

const styles = StyleSheet.create({
  container: {
  flex: 1,
  backgroundColor: '#e6f4ea', // softer, pastel green background
  alignItems: 'center',
  justifyContent: 'center',
  padding: 20,
},
title: {
  fontSize: 24,
  fontWeight: 'bold',
  color: '#1b5e20', // slightly darker green for better contrast
  marginBottom: 10,
},
body: {
  fontSize: 16,
  color: '#2e7d32', // mid-tone green for body text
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
  color: '#4a4a4a', // softer dark gray instead of harsh black
  textAlign: 'center',
  marginBottom: 25,
},
sectionTitle: {
  fontSize: 20,
  fontWeight: 'bold',
  color: '#2e7d32', // consistent with body color for harmony
  marginBottom: 10,
},
bulletContainer: {
  paddingLeft: 10,
},
bulletPoint: {
  fontSize: 16,
  lineHeight: 24,
  color: '#555', // soft gray for subtle bullets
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
  color: '#1b5e20', // slightly darker green for emphasis
},
});