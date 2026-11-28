import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';

export default function AppButton({ title, onPress, variant = 'primary' }) {
  const isPrimary = variant === 'primary';
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      style={[styles.base, isPrimary ? styles.primary : styles.outline]}
    >
      <Text style={[styles.text, isPrimary ? styles.primaryText : styles.outlineText]}>
        {title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    height: 48,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 8,
  },
  primary: { backgroundColor: '#2F6BF0' },
  outline: { backgroundColor: '#FFFFFF', borderWidth: 1, borderColor: '#E3E6EA' },
  text: { fontSize: 14, fontWeight: '600' },
  primaryText: { color: '#FFFFFF' },
  outlineText: { color: '#111111' },
});