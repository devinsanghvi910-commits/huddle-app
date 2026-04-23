import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { colors, spacing, radius } from '../theme';

const DUMMY_PARTNERS = [
  { id: '1', name: 'Alex R.', level: 'Intermediate', elo: 1120, distance: '2.3 miles' },
  { id: '2', name: 'Jordan M.', level: 'Advanced', elo: 1340, distance: '4.1 miles' },
  { id: '3', name: 'Casey T.', level: 'Beginner', elo: 890, distance: '1.8 miles' },
  { id: '4', name: 'Riley K.', level: 'Intermediate', elo: 1050, distance: '3.5 miles' },
];

export default function FindPartnerScreen({ route, navigation }: any) {
  const { sport } = route.params;
  const [index, setIndex] = useState(0);
  const [matches, setMatches] = useState<string[]>([]);
  const current = DUMMY_PARTNERS[index];

  const swipe = (liked: boolean) => {
    if (liked) {
      setMatches(prev => [...prev, current.name]);
      Alert.alert(`Matched with ${current.name}! 🎉`, 'Message them to set up a game.');
    }
    setIndex(prev => prev + 1);
  };

  if (index >= DUMMY_PARTNERS.length) {
    return (
      <View style={styles.container}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Text style={styles.back}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.title}>All done!</Text>
        <Text style={styles.sub}>No more {sport} partners right now. Check back later.</Text>
        {matches.length > 0 && (
          <View style={styles.matchBox}>
            <Text style={styles.matchTitle}>Your matches</Text>
            {matches.map(m => <Text key={m} style={styles.matchName}>• {m}</Text>)}
          </View>
        )}
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Find a Partner</Text>
      <Text style={styles.sport}>{sport}</Text>
      <View style={styles.card}>
        <Text style={styles.cardName}>{current.name}</Text>
        <Text style={styles.cardLevel}>{current.level}</Text>
        <View style={styles.statsRow}>
          <View style={styles.stat}>
            <Text style={styles.statVal}>{current.elo}</Text>
            <Text style={styles.statLabel}>ELO</Text>
          </View>
          <View style={styles.divider} />
          <View style={styles.stat}>
            <Text style={styles.statVal}>{current.distance}</Text>
            <Text style={styles.statLabel}>Away</Text>
          </View>
        </View>
      </View>
      <View style={styles.btnRow}>
        <TouchableOpacity style={styles.noBtn} onPress={() => swipe(false)}>
          <Text style={styles.noBtnText}>✕</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.yesBtn} onPress={() => swipe(true)}>
          <Text style={styles.yesBtnText}>♥</Text>
        </TouchableOpacity>
      </View>
      <Text style={styles.hint}>{DUMMY_PARTNERS.length - index} left</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.xl, paddingTop: 60 },
  back: { color: colors.orange, fontSize: 16, marginBottom: spacing.xl },
  title: { fontSize: 32, fontWeight: 'bold', color: colors.cream, marginBottom: spacing.xs },
  sport: { fontSize: 18, color: colors.orange, marginBottom: spacing.xl },
  sub: { color: colors.muted, fontSize: 16, marginBottom: spacing.xl },
  card: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.xl, marginBottom: spacing.xl, alignItems: 'center' },
  cardName: { fontSize: 30, fontWeight: 'bold', color: colors.cream, marginBottom: spacing.xs },
  cardLevel: { fontSize: 16, color: colors.orange, marginBottom: spacing.xl },
  statsRow: { flexDirection: 'row', alignItems: 'center', gap: spacing.xl },
  stat: { alignItems: 'center' },
  statVal: { fontSize: 22, fontWeight: 'bold', color: colors.cream },
  statLabel: { fontSize: 12, color: colors.muted },
  divider: { width: 1, height: 40, backgroundColor: colors.muted },
  btnRow: { flexDirection: 'row', justifyContent: 'center', gap: spacing.xl, marginBottom: spacing.md },
  noBtn: { width: 70, height: 70, borderRadius: 35, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.muted },
  noBtnText: { fontSize: 28, color: colors.muted },
  yesBtn: { width: 70, height: 70, borderRadius: 35, backgroundColor: colors.card, alignItems: 'center', justifyContent: 'center', borderWidth: 1, borderColor: colors.orange },
  yesBtnText: { fontSize: 28, color: colors.orange },
  hint: { color: colors.muted, textAlign: 'center', fontSize: 13 },
  matchBox: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.lg, marginTop: spacing.xl },
  matchTitle: { color: colors.orange, fontWeight: 'bold', fontSize: 16, marginBottom: spacing.md },
  matchName: { color: colors.cream, fontSize: 15, marginBottom: spacing.xs },
});
