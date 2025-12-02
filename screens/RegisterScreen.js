import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Dimensions,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ExamsBroSvg from '../assets/Exams-bro.svg';

const { width, height } = Dimensions.get('window');

export default function RegisterScreen({ navigation }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  return (
    <ScrollView style={styles.scrollView} contentContainerStyle={styles.scrollContent}>
      <View style={styles.container}>
        <View style={styles.leftSection}>
          <View style={styles.formContainer}>
            <Text style={styles.title}>Create Account!</Text>
            <Text style={styles.subtitle}>
              Simplify your workflow and boost your productivity{'\n'}
              with <Text style={styles.appName}>Aminuteman's App</Text>. Get started for free.
            </Text>

            <TextInput
              style={styles.input}
              placeholder="Full Name"
              placeholderTextColor="#9CA3AF"
              value={fullName}
              onChangeText={setFullName}
            />

            <TextInput
              style={styles.input}
              placeholder="Email"
              placeholderTextColor="#9CA3AF"
              value={email}
              onChangeText={setEmail}
              keyboardType="email-address"
              autoCapitalize="none"
            />

            <TextInput
              style={styles.input}
              placeholder="Username"
              placeholderTextColor="#9CA3AF"
              value={username}
              onChangeText={setUsername}
              autoCapitalize="none"
            />

            <View style={styles.passwordContainer}>
              <TextInput
                style={styles.passwordInput}
                placeholder="Password"
                placeholderTextColor="#9CA3AF"
                secureTextEntry={!showPassword}
                value={password}
                onChangeText={setPassword}
              />
              <TouchableOpacity
                onPress={() => setShowPassword(!showPassword)}
                style={styles.eyeIcon}
              >
                <Ionicons
                  name={showPassword ? 'eye-off-outline' : 'eye-outline'}
                  size={20}
                  color="#9CA3AF"
                />
              </TouchableOpacity>
            </View>

            <TouchableOpacity style={styles.registerButton}>
              <Text style={styles.registerButtonText}>Register</Text>
            </TouchableOpacity>

            <View style={styles.dividerContainer}>
              <View style={styles.dividerLine} />
              <Text style={styles.continueText}>or continue with</Text>
              <View style={styles.dividerLine} />
            </View>

            <View style={styles.socialButtons}>
              <TouchableOpacity style={styles.socialButton}>
                <Ionicons name="logo-google" size={24} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialButton}>
                <Ionicons name="logo-apple" size={24} color="#fff" />
              </TouchableOpacity>
              <TouchableOpacity style={styles.socialButton}>
                <Ionicons name="logo-facebook" size={24} color="#fff" />
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.loginContainer}>
            <Text style={styles.loginText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => navigation.navigate('Login')}>
              <Text style={styles.loginLink}>Login</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.rightSection}>
          <View style={styles.illustrationContainer}>
            <ExamsBroSvg
              width={width > 768 ? 400 : Math.min(width * 0.8, 300)}
              height={width > 768 ? 400 : Math.min(width * 0.8, 300)}
            />
          </View>
          <Text style={styles.rightTitle}>
            Make your work easier and organized{'\n'}with <Text style={styles.appName}>Aminuteman's App</Text>
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  scrollView: {
    flex: 1,
    backgroundColor: '#fff',
  },
  scrollContent: {
    flexGrow: 1,
  },
  container: {
    flex: 1,
    flexDirection: width > 768 ? 'row' : 'column',
    backgroundColor: '#fff',
    minHeight: height,
  },
  leftSection: {
    flex: 1,
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: width > 768 ? 40 : 20,
    paddingTop: width > 768 ? 40 : 80,
    paddingBottom: 40,
  },
  formContainer: {
    width: '100%',
    maxWidth: 450,
  },
  title: {
    fontSize: width > 768 ? 42 : 32,
    fontWeight: 'bold',
    color: '#1F2937',
    marginBottom: 12,
  },
  subtitle: {
    fontSize: 14,
    color: '#6B7280',
    marginBottom: 32,
    lineHeight: 22,
  },
  appName: {
    fontWeight: '600',
    color: '#1F2937',
  },
  input: {
    backgroundColor: '#F9FAFB',
    borderRadius: 50,
    paddingHorizontal: 24,
    paddingVertical: 16,
    fontSize: 15,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  passwordContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#F9FAFB',
    borderRadius: 50,
    marginBottom: 24,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  passwordInput: {
    flex: 1,
    paddingHorizontal: 24,
    paddingVertical: 16,
    fontSize: 15,
  },
  eyeIcon: {
    paddingRight: 20,
  },
  registerButton: {
    backgroundColor: '#1F2937',
    borderRadius: 50,
    paddingVertical: 18,
    alignItems: 'center',
    marginBottom: 24,
  },
  registerButtonText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
  dividerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 24,
    width: '100%',
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: '#E5E7EB',
  },
  continueText: {
    textAlign: 'center',
    color: '#9CA3AF',
    fontSize: 13,
    paddingHorizontal: 16,
  },
  socialButtons: {
    flexDirection: 'row',
    justifyContent: 'center',
    marginBottom: 32,
  },
  socialButton: {
    backgroundColor: '#1F2937',
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginHorizontal: 8,
  },
  loginContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 20,
  },
  loginText: {
    color: '#6B7280',
    fontSize: 14,
  },
  loginLink: {
    color: '#1F2937',
    fontSize: 14,
    fontWeight: '600',
  },
  rightSection: {
    flex: 1,
    backgroundColor: '#D5F4E1',
    justifyContent: 'center',
    alignItems: 'center',
    padding: width > 768 ? 60 : 30,
    paddingVertical: 60,
    display: width > 768 ? 'flex' : 'none',
  },
  illustrationContainer: {
    marginBottom: 40,
    justifyContent: 'center',
    alignItems: 'center',
  },
  rightTitle: {
    fontSize: width > 768 ? 28 : 20,
    fontWeight: '600',
    color: '#1F2937',
    textAlign: 'center',
    lineHeight: 38,
  },
});
