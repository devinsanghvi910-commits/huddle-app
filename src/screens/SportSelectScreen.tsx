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

export default function SportSelectScreen({ navigation }: any) {
  const [selected, setSelected] = useState<string[]>([]);

  const toggle = (sport: string) => {
    setSelected(prev => prev.includes(sport) ? prev.filter(s => s !== sport) : [...prev, sport]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>What do you play?</Text>
      <Text style={styles.sub}>Pick everything that applies</Text>
      <ScrollView contentContainerStyle={styles.grid} showsVerticalScrollIndicator={false}>
        {SPORTS.map(({ name, icon }) => (
          <TouchableOpacity
            key={name}
            style={[styles.card, selected.includes(name) && styles.cardSelected]}
            onPress={() => toggle(name)}
          >
            <Text style={styles.icon}>{icon}</Text>
            <Text style={[styles.cardText, selected.includes(name) && styles.cardTextSelected]}>{name}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <TouchableOpacity
        style={[styles.btn, selected.length === 0 && styles.btnDisabled]}
        onPress={() => selected.length > 0 && navigation.navigate('Main')}
      >
        <Text style={styles.btnText}>Let's Play</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.xl, paddingTop: 80 },
  title: { fontSize: 32, fontWeight: 'bold', color: colors.cream, marginBottom: spacing.xs },
  sub: { fontSize: 15, color: colors.muted, marginBottom: spacing.xl },
  grid: { flexDirection: 'row', flexWrap: 'wrap', gap: spacing.md, paddingBottom: spacing.xl },
  card: { backgroundColor: colors.card, borderRadius: radius.lg, width: '45%', padding: spacing.lg, alignItems: 'center', borderWidth: 1, borderColor: 'transparent' },
  cardSelected: { borderColor: colors.orange },
  icon: { fontSize: 32, marginBottom: spacing.sm },
  cardText: { color: colors.muted, fontSize: 15 },
  cardTextSelected: { color: colors.orange, fontWeight: 'bold' },
  btn: { backgroundColor: colors.orange, padding: spacing.md, borderRadius: radius.md, alignItems: 'center' },
  btnDisabled: { opacity: 0.4 },
  btnText: { color: colors.background, fontWeight: 'bold', fontSize: 16 },
});
