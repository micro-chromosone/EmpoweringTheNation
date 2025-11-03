import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import { NavigationProp } from '@react-navigation/native';
import {NavigationContainer} from '@react-navigation/native';
import {createNativeStackNavigator} from '@react-navigation/native-stack';
import ChildMinding from "./ChildMinding";
import Cooking from "./Cooking";
import Garden from "./Garden";
function SixWeekCoursesScreen({ navigation }: { navigation: NavigationProp<any> }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Six Week Courses</Text>
      <Text style={styles.body}>
        Explore our  short-term skills development courses below.
      </Text>

    
    
      <View style={styles.courseBlock}>
        <Text style={styles.courseTitle}>Child Minding</Text>
         <Image
  source={require('../assets/Childminding.png')} // correct relative path
  style={styles.image}
  resizeMode="cover"
/>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('ChildMinding')}>
          <Text style={styles.buttonText}>See More</Text>
        </TouchableOpacity>
      </View>

    
      <View style={styles.courseBlock}>
        <Text style={styles.courseTitle}>Cooking</Text>
             <Image
  source={require('../assets/Cooking.png')} // correct relative path
  style={styles.image}
  resizeMode="cover"
/>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Cooking')}
        >
          <Text style={styles.buttonText}>See More</Text>
        </TouchableOpacity>
      </View>

     
      <View style={styles.courseBlock}>
        <Text style={styles.courseTitle}>Garden Maintencance</Text>
                   <Image
  source={require('../assets/Garden.png')} // correct relative path
  style={styles.image}
  resizeMode="cover"
/>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Garden')}
        >
          <Text style={styles.buttonText}>See More</Text>
        </TouchableOpacity>
      </View>

    </ScrollView>
  );
}

const styles = StyleSheet.create({
 container: {
    flexGrow: 1,
    backgroundColor: "#f6fff7", // soft white with a green tint — fresh and professional
    alignItems: "center",
    paddingVertical: 40,
    paddingHorizontal: 20,
  },

  title: {
    fontSize: 26,
    fontWeight: "bold",
    color: "#1b5e20", // deep green
    marginBottom: 10,
    textTransform: "uppercase",
    letterSpacing: 1,
  },

  body: {
    color: "#212121", // near-black for readability
    fontSize: 16,
    textAlign: "center",
    marginBottom: 30,
    lineHeight: 22,
  },

  courseBlock: {
    alignItems: "center",
    marginBottom: 30,
    width: "85%",
    backgroundColor: "#ffffff", // white card section
    borderRadius: 14,
    paddingVertical: 20,
    paddingHorizontal: 15,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 4,
    elevation: 3,
  },

  courseTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#2e7d32", // medium green highlight
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#2e7d32", // strong green (matches logo accent)
    paddingVertical: 12,
    paddingHorizontal: 30,
    borderRadius: 12,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 3 },
    shadowRadius: 3,
    elevation: 4,
  },

  buttonText: {
    color: "#ffffff", // white text for contrast
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    textTransform: "uppercase",
  },
  image: {
  width: 120,           // smaller, logo-sized width
  height: 120,          // keep it square for logo feel
  borderRadius: 60,     // makes it nicely rounded if the logo allows
  marginBottom: 25,
  alignSelf: 'center',  // centers it in the screen
  resizeMode: 'contain' // keeps proportions without stretching
},
});
const Stack = createNativeStackNavigator();

export default function SixWeekCourses() {
  return (
    
    <Stack.Navigator initialRouteName="SixWeekCourses">
      <Stack.Screen name="SixWeekCourses" component={SixWeekCoursesScreen} options={{ title: 'Six Week Courses' }} />
      <Stack.Screen name="ChildMinding" component={ChildMinding} options={{ title: 'ChildMinding' }} />
      <Stack.Screen name="Cooking" component={Cooking} options={{ title: 'Cooking' }} />
      <Stack.Screen name="Garden" component={Garden} options={{ title: 'Garden' }} />
    </Stack.Navigator>
    
  );
}
