import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import InputField from '../components/InputField';
import AppButton from '../components/AppButton';

export default function LoginScreen({ users, goToSignUp }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = () => {
    const found = users.find(
      (u) => u.email === email.trim().toLowerCase() && u.password === password
    );
    if (found) {
      Alert.alert('Success', 'User login successfully');
    } else {
      Alert.alert('Error', 'User not found');
    }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.logo}>Logoipsum</Text>
      <Text style={styles.title}>Sign in to your{'\n'}Account</Text>
      <Text style={styles.subtitle}>Enter your email and password to log in</Text>

      <InputField
        label="Email"
        placeholder="Loisbecket@gmail.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <InputField
        label="Password"
        placeholder="Enter password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Text style={styles.forgot}>Forgot Password ?</Text>

      <AppButton title="Log In" onPress={handleLogin} />

      <Text style={styles.or}>Or</Text>

      <AppButton
        title="Continue with Google"
        variant="outline"
        onPress={() => Alert.alert('Google login is not implemented')}
      />
      <AppButton
        title="Continue with Facebook"
        variant="outline"
        onPress={() => Alert.alert('Facebook login is not implemented')}
      />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Don't have an account? </Text>
        <TouchableOpacity onPress={goToSignUp}>
          <Text style={styles.link}>Sign Up</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 56, backgroundColor: '#FFFFFF', flexGrow: 1 },
  logo: { fontSize: 14, fontWeight: '700', marginBottom: 28 },
  title: { fontSize: 26, fontWeight: '700', color: '#111' },
  subtitle: { fontSize: 12, color: '#5F6368', marginTop: 6, marginBottom: 24 },
  forgot: { alignSelf: 'flex-end', fontSize: 12, color: '#2F6BF0', marginBottom: 8 },
  or: { textAlign: 'center', color: '#9AA0A6', fontSize: 12, marginVertical: 12 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 28 },
  footerText: { fontSize: 12, color: '#5F6368' },
  link: { fontSize: 12, color: '#2F6BF0', fontWeight: '600' },
});