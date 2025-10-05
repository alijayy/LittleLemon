import * as React from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  Image, 
  TextInput, 
  TouchableOpacity, 
  Alert,
  KeyboardAvoidingView,
  Platform 
} from 'react-native';
import { validateEmail } from '../utils';

const SubscribeScreen = ({ navigation }) => {
  const [email, setEmail] = React.useState('');

  const handleSubscribe = () => {
    if (email.trim() === '') {
      Alert.alert('Error', 'Please enter your email address');
      return;
    }
    
    // Email validation using utils
    if (!validateEmail(email)) {
      Alert.alert('Error', 'Please enter a valid email address');
      return;
    }

    Alert.alert(
      'Success!', 
      'Thank you for subscribing to our newsletter!',
      [
        {
          text: 'OK',
          onPress: () => navigation.navigate('Welcome')
        }
      ]
    );
  };

  return (
    <KeyboardAvoidingView 
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <View style={styles.content}>
        {/* Logo Section */}
        <View style={styles.logoContainer}>
          <Image 
            source={require('../assets/little-lemon-logo-grey.png')} 
            style={styles.logoImage}
            resizeMode="contain"
          />
        </View>

        {/* Description Text */}
        <Text style={styles.description}>
          Subscribe to our newsletter for the latest delicious recipes and restaurant updates!
        </Text>

        {/* Email Input Section */}
        <View style={styles.inputContainer}>
          <Text style={styles.inputLabel}>Berlangganan</Text>
          <TextInput
            style={styles.emailInput}
            placeholder="Type your email"
            placeholderTextColor="#999"
            value={email}
            onChangeText={setEmail}
            keyboardType="email-address"
            autoCapitalize="none"
            autoCorrect={false}
          />
        </View>

        {/* Subscribe Button */}
        <TouchableOpacity 
          style={styles.subscribeButton}
          onPress={handleSubscribe}
        >
          <Text style={styles.subscribeButtonText}>Subscribe</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  content: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  logoContainer: {
    alignItems: 'center',
    marginBottom: 30,
  },
  logoImage: {
    width: 100,
    height: 100,
  },
  description: {
    fontSize: 16,
    color: '#495E57',
    textAlign: 'center',
    lineHeight: 24,
    marginBottom: 40,
    paddingHorizontal: 10,
  },
  inputContainer: {
    width: '100%',
    marginBottom: 30,
  },
  inputLabel: {
    fontSize: 16,
    color: '#495E57',
    fontWeight: '600',
    marginBottom: 8,
    textAlign: 'center',
  },
  emailInput: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 8,
    paddingHorizontal: 15,
    paddingVertical: 12,
    fontSize: 16,
    backgroundColor: '#f9f9f9',
    textAlign: 'center',
  },
  subscribeButton: {
    backgroundColor: '#495E57',
    paddingHorizontal: 80,
    paddingVertical: 15,
    borderRadius: 8,
    width: '100%',
    maxWidth: 300,
  },
  subscribeButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    textAlign: 'center',
  },
});

export default SubscribeScreen;
