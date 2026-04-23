import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { supabase } from '../services/supabase';
import { colors, spacing, radius } from '../theme';

export default function LoginScreen({ navigation }: any) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email || !password) { Alert.alert('Missing Info', 'Please enter your email and password.'); return; }
    setLoading(true);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setLoading(false);
    if (error) { Alert.alert('Login Failed', error.message); }
    else { navigation.navigate('Main'); }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Welcome back</Text>

      <Text style={styles.label}>Email</Text>
      <TextInput style={styles.input} placeholder="john@email.com" placeholderTextColor={colors.muted} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

      <Text style={styles.label}>Password</Text>
      <TextInput style={styles.input} placeholder="Your password" placeholderTextColor={colors.muted} value={password} onChangeText={setPassword} secureTextEntry />

      <TouchableOpacity style={[styles.btn, loading && styles.btnDisabled]} onPress={handleLogin} disabled={loading}>
        <Text style={styles.btnText}>{loading ? 'Logging in...' : 'Log In'}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('SignUp')}>
        <Text style={styles.link}>Don't have an account? Sign up</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.xl, paddingTop: 60 },
  back: { color: colors.orange, fontSize: 16, marginBottom: spacing.xl },
  title: { fontSize: 32, fontWeight: 'bold', color: colors.cream, marginBottom: spacing.xl },
  label: { color: colors.creamMuted, marginBottom: spacing.xs, fontSize: 13 },
  input: { backgroundColor: colors.card, color: colors.cream, padding: spacing.md, borderRadius: radius.md, marginBottom: spacing.md, fontSize: 16 },
  btn: { backgroundColor: colors.orange, padding: spacing.md, borderRadius: radius.md, alignItems: 'center', marginBottom: spacing.md, marginTop: spacing.sm },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: colors.background, fontWeight: 'bold', fontSize: 16 },
  link: { color: colors.muted, textAlign: 'center', marginTop: spacing.sm },
});
