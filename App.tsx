import React from "react";
import { View, Text, Image, TouchableOpacity, StyleSheet, ScrollView } from "react-native";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SixMonthCourses from "./screens/SixMonthCourses";
import SixWeekCourses from "./screens/SixWeekCourses";
import ContactUs from "./screens/ContactUs";
import Enroll from "./screens/Enroll";

type HomePageProps = {
  navigation: any;
};

const HomePage = ({ navigation }: HomePageProps) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      
      {/* Text block split into paragraphs for spacing; use nested <Text> to bold a sentence */}
      <View style={styles.textBlock}>
        <Text style={styles.title}>Welcome to Empowering The Nation</Text>

        <Text style={styles.paragraph}>
          Empowering The Nation is an organization created by Precious Radebe who saw how her parents
          and relatives never received the chance to up-skill themselves.
        </Text>

        <Text style={styles.paragraph}>
          Empowering The Nation offers training that up-skills domestic workers and gardeners.
          <Text style={styles.bold}> Giving those in her community the aid her family could never have.</Text>
        </Text>
      </View>

      
     
      <Image
        source={require("./assets/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

   
      <View style={styles.buttonContainer}>
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("SixMonthCourses")}
        >
          <Text style={styles.buttonText}>6 Month Courses</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("SixWeekCourses")}
        >
          <Text style={styles.buttonText}>6 Week Courses</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("ContactUs")}
        >
          <Text style={styles.buttonText}>Contact Us</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Enroll")}
        >
          <Text style={styles.buttonText}>Enroll</Text>
        </TouchableOpacity>
      </View>
      

      {/* Bottom text (you’ll add your own later) */}
      <Text style={styles.bottomText}>
        {/* Example placeholder text */}
        Empowering The Nation offers affordable, quality education to uplift communities.
      </Text>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
 container: {
    flexGrow: 1,
    backgroundColor: "#f6fff7", // soft white with a hint of green tint
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },

  logo: {
    width: 200,
    height: 200,
    marginBottom: 25,
  },

  headerText: {
    fontSize: 26,
    fontWeight: "bold",
    textAlign: "center",
    marginVertical: 20,
    color: "#1b5e20", // deep green (matches the logo’s green accent)
    letterSpacing: 1,
  },

  textBlock: {
    width: "100%",
    alignItems: "center",
    marginVertical: 12,
    paddingHorizontal: 8,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    textAlign: "center",
    color: "#1b5e20", // strong natural green
    marginBottom: 6,
  },

  paragraph: {
    fontSize: 16,
    textAlign: "center",
    color: "#212121", // near black for readability
    lineHeight: 22,
    marginBottom: 10,
    paddingHorizontal: 8,
  },

  bold: {
    fontWeight: "700",
    color: "#2e7d32", // medium green for emphasis
  },

  buttonContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    width: "80%",
    marginTop: 25,
    marginBottom: 35,
  },

  button: {
    backgroundColor: "#2e7d32", // rich green
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 12,
    flex: 1,
    marginHorizontal: 10,
    shadowColor: "#000",
    shadowOpacity: 0.2,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 3,
    elevation: 3,
  },

  buttonText: {
    color: "#ffffff", // white text
    fontSize: 16,
    textAlign: "center",
    fontWeight: "700",
    textTransform: "uppercase",
  },

  bottomText: {
    fontSize: 15,
    textAlign: "center",
    marginBottom: 40,
    color: "#000000", // black for footer info
    opacity: 0.8,
  },
});

const Stack = createNativeStackNavigator();

export default function App() {
  return (
    <NavigationContainer>
    <Stack.Navigator initialRouteName="Home">
      <Stack.Screen name="Home" component={HomePage} options={{ title: 'Home' }} />
      <Stack.Screen name="SixMonthCourses" component={SixMonthCourses} options={{ title: '6 Month Courses' }} />
      <Stack.Screen name="SixWeekCourses" component={SixWeekCourses} options={{ title: '6 Week Courses' }} />
      <Stack.Screen name="ContactUs" component={ContactUs} options={{ title: 'Contact Us' }} />
      <Stack.Screen name="Enroll" component={Enroll} options={{ title: 'Enroll' }} />
    </Stack.Navigator>
    </NavigationContainer> 
  
  );
}
