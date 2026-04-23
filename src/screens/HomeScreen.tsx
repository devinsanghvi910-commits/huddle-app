import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, ScrollView } from 'react-native';
import { colors, spacing, radius } from '../theme';

export default function HomeScreen({ navigation }: any) {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.logo}>Huddle</Text>
      <Text style={styles.sub}>What are you playing today?</Text>
      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Play')}>
        <Text style={styles.cardIcon}>⚔️</Text>
        <Text style={styles.cardTitle}>Find a Match</Text>
        <Text style={styles.cardSub}>Ranked play, partners & more</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.card} onPress={() => navigation.navigate('Leaderboard')}>
        <Text style={styles.cardIcon}>🏆</Text>
        <Text style={styles.cardTitle}>Rankings</Text>
        <Text style={styles.cardSub}>See where you stand globally</Text>
      </TouchableOpacity>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.xl, paddingTop: 80 },
  logo: { fontSize: 40, fontWeight: 'bold', color: colors.orange, marginBottom: spacing.xs },
  sub: { fontSize: 16, color: colors.muted, marginBottom: spacing.xl },
  card: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.xl, marginBottom: spacing.md },
  cardIcon: { fontSize: 36, marginBottom: spacing.sm },
  cardTitle: { fontSize: 20, fontWeight: 'bold', color: colors.cream, marginBottom: spacing.xs },
  cardSub: { fontSize: 14, color: colors.muted },
});
