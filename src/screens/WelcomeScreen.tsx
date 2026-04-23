import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { colors, spacing, radius } from '../theme';

export default function WelcomeScreen({ navigation }: any) {
  return (
    <View style={styles.container}>
      <View style={styles.top}>
        <Text style={styles.logo}>Huddle</Text>
        <Text style={styles.tagline}>Find your game.{'\n'}Find your people.</Text>
      </View>
      <View style={styles.bottom}>
        <TouchableOpacity style={styles.primaryBtn} onPress={() => navigation.navigate('SignUp')}>
          <Text style={styles.primaryBtnText}>Get Started</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.secondaryBtn} onPress={() => navigation.navigate('Login')}>
          <Text style={styles.secondaryBtnText}>Log In</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.xl, justifyContent: 'space-between' },
  top: { flex: 1, justifyContent: 'center' },
  logo: { fontSize: 64, fontWeight: 'bold', color: colors.orange, marginBottom: spacing.md },
  tagline: { fontSize: 24, color: colors.cream, lineHeight: 34 },
  bottom: { gap: spacing.md, paddingBottom: spacing.xl },
  primaryBtn: { backgroundColor: colors.orange, padding: spacing.md, borderRadius: radius.md, alignItems: 'center' },
  primaryBtnText: { color: colors.background, fontSize: 16, fontWeight: 'bold' },
  secondaryBtn: { padding: spacing.md, borderRadius: radius.md, alignItems: 'center', borderWidth: 1, borderColor: colors.muted },
  secondaryBtnText: { color: colors.creamMuted, fontSize: 16 },
});
