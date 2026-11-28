import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, StyleSheet } from 'react-native';
import InputField from '../components/InputField';
import AppButton from '../components/AppButton';

export default function SignUpScreen({ onRegister, goToLogin }) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [dob, setDob] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleRegister = () => {

    if (!fullName.trim() || !email.trim() || !password) {
      Alert.alert('Missing details', 'Please fill in name, email and password.');
      return;
    }

    onRegister({
      fullName: fullName.trim(),
      email: email.trim().toLowerCase(),
      password,
      dob,
      phone,
    });
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.back}>←</Text>
      <Text style={styles.title}>Sign up</Text>
      <Text style={styles.subtitle}>Create an account to continue!</Text>

      <InputField
        label="Full Name"
        placeholder="Lois Becket"
        value={fullName}
        onChangeText={setFullName}
        autoCapitalize="words"
      />
      <InputField
        label="Email"
        placeholder="Loisbecket@gmail.com"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />
      <InputField
        label="Birth of date"
        placeholder="18/03/2024"
        value={dob}
        onChangeText={setDob}
      />
      <InputField
        label="Phone Number"
        placeholder="(454) 726-0592"
        value={phone}
        onChangeText={setPhone}
        keyboardType="phone-pad"
      />
      <InputField
        label="Set Password"
        placeholder="Enter password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <AppButton title="Register" onPress={handleRegister} />

      <View style={styles.footer}>
        <Text style={styles.footerText}>Already have an account? </Text>
        <TouchableOpacity onPress={goToLogin}>
          <Text style={styles.link}>Login</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { padding: 24, paddingTop: 56, backgroundColor: '#FFFFFF', flexGrow: 1 },
  back: { fontSize: 22, marginBottom: 24 },
  title: { fontSize: 26, fontWeight: '700', color: '#111' },
  subtitle: { fontSize: 12, color: '#5F6368', marginTop: 4, marginBottom: 24 },
  footer: { flexDirection: 'row', justifyContent: 'center', marginTop: 24 },
  footerText: { fontSize: 12, color: '#5F6368' },
  link: { fontSize: 12, color: '#2F6BF0', fontWeight: '600' },
});