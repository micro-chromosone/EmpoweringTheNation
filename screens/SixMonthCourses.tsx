import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView, Image } from 'react-native';
import { NavigationContainer, NavigationProp } from '@react-navigation/native';
import FirstAid from "./FirstAid";
import Sewing from "./Sewing";
import Landscaping from "./Landscaping";
import LifeSkills from "./LifeSkills"; 
import { createNativeStackNavigator } from '@react-navigation/native-stack';


function SixMonthCoursesScreen({ navigation }: { navigation: NavigationProp<any> }) {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Six Month Courses</Text>
      <Text style={styles.body}>
        Explore our  Long-term skills development courses below.
      </Text>

     
      <View style={styles.courseBlock}>
        <Text style={styles.courseTitle}>First Aid</Text>
               <Image
          source={require('../assets/FirstAid.jpg')} // correct relative path
          style={styles.image}
          resizeMode="cover"
        />
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('FirstAid')}
        >
          <Text style={styles.buttonText}>See More</Text>
        </TouchableOpacity>
      </View>

    
      <View style={styles.courseBlock}>
        <Text style={styles.courseTitle}>Sewing</Text>
               <Image
          source={require('../assets/SewingLogo.png')} // correct relative path
          style={styles.image}
          resizeMode="cover"
        />
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Sewing')}
        >
          <Text style={styles.buttonText}>See More</Text>
        </TouchableOpacity>
      </View>

     
      <View style={styles.courseBlock}>
        <Text style={styles.courseTitle}>Landscaping</Text>
        <Image
          source={require('../assets/landscaping.png')} // correct relative path
          style={styles.image}
          resizeMode="cover"
        />
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('Landscaping')}
        >
          <Text style={styles.buttonText}>See More</Text>
        </TouchableOpacity>
      </View>

      
      <View style={styles.courseBlock}>
        <Text style={styles.courseTitle}>Life Skills</Text>
               <Image
          source={require('../assets/LifeSkills.png')} // correct relative path
          style={styles.image}
          resizeMode="cover"
        />
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate('LifeSkills')}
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
  width: 120,           
  height: 120,         
  borderRadius: 60,     
  marginBottom: 25,
  alignSelf: 'center',  
  resizeMode: 'contain' 
},
});
const Stack = createNativeStackNavigator();

export default function SixMonthCourses() {
  return (
    
      <Stack.Navigator initialRouteName="SixMonthCourses">
        <Stack.Screen name="SixMonthCourses" component={SixMonthCoursesScreen} options={{ title: 'Six Month Courses' }} />
        <Stack.Screen name="FirstAid" component={FirstAid} options={{ title: 'FirstAid' }} />
        <Stack.Screen name="Sewing" component={Sewing} options={{ title: 'Sewing' }} />
        <Stack.Screen name="Landscaping" component={Landscaping} options={{ title: 'LandScaping' }} />
        <Stack.Screen name="LifeSkills" component={LifeSkills} options={{ title: 'LifeSkills' }} />
      </Stack.Navigator>
  
  );
}
