import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert, ScrollView } from 'react-native';
import { supabase } from '../services/supabase';
import { colors, spacing, radius } from '../theme';

export default function SignUpScreen({ navigation }: any) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [isCoach, setIsCoach] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSignUp = async () => {
    if (!name || !email || !password) { Alert.alert('Missing Info', 'Please fill in all required fields.'); return; }
    setLoading(true);
    const { error } = await supabase.auth.signUp({ email, password, options: { data: { name, phone, is_coach: isCoach } } });
    setLoading(false);
    if (error) { Alert.alert('Error', error.message); }
    else { Alert.alert('Welcome to Huddle!', 'Your account has been created.', [{ text: 'Continue', onPress: () => navigation.navigate('AgeVerify') }]); }
  };

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Create Account</Text>

      <Text style={styles.label}>Full Name</Text>
      <TextInput style={styles.input} placeholder="John Smith" placeholderTextColor={colors.muted} value={name} onChangeText={setName} />

      <Text style={styles.label}>Email</Text>
      <TextInput style={styles.input} placeholder="john@email.com" placeholderTextColor={colors.muted} value={email} onChangeText={setEmail} keyboardType="email-address" autoCapitalize="none" />

      <Text style={styles.label}>Password</Text>
      <TextInput style={styles.input} placeholder="Min. 6 characters" placeholderTextColor={colors.muted} value={password} onChangeText={setPassword} secureTextEntry />

      <Text style={styles.label}>Phone (optional)</Text>
      <TextInput style={styles.input} placeholder="555-555-5555" placeholderTextColor={colors.muted} value={phone} onChangeText={setPhone} keyboardType="phone-pad" />

      <Text style={styles.label}>I am a:</Text>
      <View style={styles.toggleRow}>
        <TouchableOpacity style={[styles.toggleBtn, !isCoach && styles.toggleActive]} onPress={() => setIsCoach(false)}>
          <Text style={[styles.toggleText, !isCoach && styles.toggleTextActive]}>Player</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.toggleBtn, isCoach && styles.toggleActive]} onPress={() => setIsCoach(true)}>
          <Text style={[styles.toggleText, isCoach && styles.toggleTextActive]}>Coach</Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={[styles.btn, loading && styles.btnDisabled]} onPress={handleSignUp} disabled={loading}>
        <Text style={styles.btnText}>{loading ? 'Creating account...' : 'Create Account'}</Text>
      </TouchableOpacity>

      <TouchableOpacity onPress={() => navigation.navigate('Login')}>
        <Text style={styles.link}>Already have an account? Log in</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flexGrow: 1, backgroundColor: colors.background, padding: spacing.xl, paddingTop: 60 },
  back: { color: colors.orange, fontSize: 16, marginBottom: spacing.xl },
  title: { fontSize: 32, fontWeight: 'bold', color: colors.cream, marginBottom: spacing.xl },
  label: { color: colors.creamMuted, marginBottom: spacing.xs, fontSize: 13 },
  input: { backgroundColor: colors.card, color: colors.cream, padding: spacing.md, borderRadius: radius.md, marginBottom: spacing.md, fontSize: 16 },
  toggleRow: { flexDirection: 'row', gap: spacing.md, marginBottom: spacing.xl },
  toggleBtn: { flex: 1, padding: spacing.md, borderRadius: radius.md, alignItems: 'center', borderWidth: 1, borderColor: colors.muted },
  toggleActive: { backgroundColor: colors.orange, borderColor: colors.orange },
  toggleText: { color: colors.muted, fontSize: 16 },
  toggleTextActive: { color: colors.background, fontWeight: 'bold' },
  btn: { backgroundColor: colors.orange, padding: spacing.md, borderRadius: radius.md, alignItems: 'center', marginBottom: spacing.md },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: colors.background, fontWeight: 'bold', fontSize: 16 },
  link: { color: colors.muted, textAlign: 'center', marginTop: spacing.sm },
});
