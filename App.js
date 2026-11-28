import React, { useState } from 'react';
import { SafeAreaView, StatusBar, StyleSheet } from 'react-native';
import SignUpScreen from './screens/SignUpScreen';
import LoginScreen from './screens/LoginScreen';

export default function App() {
  const [screen, setScreen] = useState('signup');

  const [users, setUsers] = useState([]);

  const handleRegister = (newUser) => {
    setUsers([...users, newUser]); 
    setScreen('login');    
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />
      {screen === 'signup' ? (
        <SignUpScreen
          onRegister={handleRegister}
          goToLogin={() => setScreen('login')}
        />
      ) : (
        <LoginScreen
          users={users}
          goToSignUp={() => setScreen('signup')}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: '#FFFFFF' },
});