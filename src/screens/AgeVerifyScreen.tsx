import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { colors, spacing, radius } from '../theme';

export default function AgeVerifyScreen({ navigation }: any) {
  const [dob, setDob] = useState('');

  const checkAge = () => {
    if (!dob) { Alert.alert('Missing Info', 'Please enter your birthday.'); return; }
    const today = new Date();
    const birth = new Date(dob);
    const age = today.getFullYear() - birth.getFullYear();
    if (age < 18) {
      Alert.alert('Age Restriction', 'You must be 18 or older to use Huddle.');
    } else {
      navigation.navigate('SportSelect');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>One quick thing</Text>
      <Text style={styles.sub}>Huddle is for players 18 and older.</Text>
      <Text style={styles.label}>Your Date of Birth (YYYY-MM-DD)</Text>
      <TextInput
        style={styles.input}
        placeholder="e.g. 2000-04-15"
        placeholderTextColor={colors.muted}
        value={dob}
        onChangeText={setDob}
      />
      <TouchableOpacity style={styles.btn} onPress={checkAge}>
        <Text style={styles.btnText}>Continue</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.xl, justifyContent: 'center' },
  title: { fontSize: 32, fontWeight: 'bold', color: colors.cream, marginBottom: spacing.sm },
  sub: { fontSize: 15, color: colors.muted, marginBottom: spacing.xl },
  label: { color: colors.creamMuted, marginBottom: spacing.xs, fontSize: 13 },
  input: { backgroundColor: colors.card, color: colors.cream, padding: spacing.md, borderRadius: radius.md, marginBottom: spacing.xl, fontSize: 16 },
  btn: { backgroundColor: colors.orange, padding: spacing.md, borderRadius: radius.md, alignItems: 'center' },
  btnText: { color: colors.background, fontWeight: 'bold', fontSize: 16 },
});
