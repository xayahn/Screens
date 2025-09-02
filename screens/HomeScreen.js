import React from 'react';
import { View, Text, Button, StyleSheet, ScrollView, Image } from 'react-native';

const HomeScreen = ({ navigation }) => {
  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.welcomeText}>Welcome to the Home Screen! Please take a look and enjoy yourself. Thank you!</Text>
      <Image
        source={{ uri: 'https://your-logo-url-here.com/logo.png' }} // Use a valid logo URL or local image
        style={styles.logo}
      />
      <Button title="Go Back to Login" onPress={() => navigation.goBack()} />
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 16,
  },
  welcomeText: {
    fontSize: 24,
    marginBottom: 20,
  },
  logo: {
    width: 200,
    height: 200,
    marginBottom: 20,
  },
});

export default HomeScreen;