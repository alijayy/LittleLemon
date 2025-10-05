import * as React from 'react';
import { View, Text, StyleSheet, Image, TouchableOpacity } from 'react-native';

const WelcomeScreen = ({ navigation }) => {
  console.log("WelcomeScreen loaded");
  
  return (
    <View style={styles.container}>
      
      <View style={styles.logoContainer}>
        <Text style={styles.brandText}>LITTLE</Text>
        <View style={styles.logoImageContainer}>
          <Image 
            source={require('../assets/little-lemon-logo.png')} 
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>
        <Text style={styles.brandText}>LEMON</Text>
      </View>
      
      
      <Text style={styles.description}>
        Little Lemon, your local{'\n'}Mediterranean Bistro
      </Text>
      
      
      <TouchableOpacity 
        style={styles.newsletterButton}
        onPress={() => navigation.navigate('Subscribe')}
      >
        <Text style={styles.newsletterButtonText}>Newsletter</Text>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 40,
  },
  brandText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
    letterSpacing: 2,
    marginVertical: 5,
  },
  logoImageContainer: {
    width: 80,
    height: 80,
    backgroundColor: '#f4f4f4',
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: 10,
    borderWidth: 1,
    borderColor: '#ddd',
  },
  logoImage: {
    width: 60,
    height: 60,
  },
  description: {
    fontSize: 16,
    color: '#00000',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 60,
  },
  newsletterButton: {
    backgroundColor: '#495E57',
    paddingHorizontal: 80,
    paddingVertical: 15,
    borderRadius: 8,
    width: '100%',
    maxWidth: 300,
  },
  newsletterButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default WelcomeScreen;