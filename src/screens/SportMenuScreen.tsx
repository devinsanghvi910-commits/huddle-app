import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, ScrollView } from 'react-native';
import { colors, spacing, radius } from '../theme';

const SPORTS = [
  { name: 'Tennis', icon: '🎾' },
  { name: 'Basketball', icon: '🏀' },
  { name: 'Soccer', icon: '⚽' },
  { name: 'Volleyball', icon: '🏐' },
  { name: 'Pickleball', icon: '🏓' },
  { name: 'Badminton', icon: '🏸' },
];

export default function SportMenuScreen({ navigation }: any) {
  const [selectedSport, setSelectedSport] = useState<string | null>(null);

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <Text style={styles.title}>Play</Text>
      <Text style={styles.sub}>Choose a sport to get started</Text>
      {SPORTS.map(({ name, icon }) => (
        <TouchableOpacity
          key={name}
          style={[styles.sportCard, selectedSport === name && styles.sportCardSelected]}
          onPress={() => setSelectedSport(name)}
        >
          <Text style={styles.sportIcon}>{icon}</Text>
          <Text style={[styles.sportText, selectedSport === name && styles.sportTextSelected]}>{name}</Text>
        </TouchableOpacity>
      ))}

      {selectedSport && (
        <View style={styles.modeSection}>
          <Text style={styles.modeTitle}>What do you want to do?</Text>
          <TouchableOpacity style={styles.modeCard} onPress={() => navigation.navigate('RankedPlay', { sport: selectedSport })}>
            <Text style={styles.modeIcon}>⚔️</Text>
            <View style={styles.modeText}>
              <Text style={styles.modeName}>1v1 Ranked Play</Text>
              <Text style={styles.modeSub}>Play, submit scores, update your ELO</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
          <TouchableOpacity style={styles.modeCard} onPress={() => navigation.navigate('FindPartner', { sport: selectedSport })}>
            <Text style={styles.modeIcon}>🤝</Text>
            <View style={styles.modeText}>
              <Text style={styles.modeName}>Find a Partner</Text>
              <Text style={styles.modeSub}>Swipe to find hitting or training partners</Text>
            </View>
            <Text style={styles.arrow}>›</Text>
          </TouchableOpacity>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background },
  content: { padding: spacing.xl, paddingTop: 80 },
  title: { fontSize: 32, fontWeight: 'bold', color: colors.cream, marginBottom: spacing.xs },
  sub: { fontSize: 15, color: colors.muted, marginBottom: spacing.xl },
  sportCard: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, padding: spacing.md, borderRadius: radius.md, marginBottom: spacing.sm, borderWidth: 1, borderColor: 'transparent', gap: spacing.md },
  sportCardSelected: { borderColor: colors.orange },
  sportIcon: { fontSize: 24 },
  sportText: { color: colors.muted, fontSize: 16 },
  sportTextSelected: { color: colors.orange, fontWeight: 'bold' },
  modeSection: { marginTop: spacing.xl },
  modeTitle: { fontSize: 18, fontWeight: 'bold', color: colors.cream, marginBottom: spacing.md },
  modeCard: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.md, flexDirection: 'row', alignItems: 'center', gap: spacing.md },
  modeIcon: { fontSize: 24 },
  modeText: { flex: 1 },
  modeName: { fontSize: 16, fontWeight: 'bold', color: colors.cream, marginBottom: 4 },
  modeSub: { fontSize: 13, color: colors.muted },
  arrow: { fontSize: 24, color: colors.muted },
});
