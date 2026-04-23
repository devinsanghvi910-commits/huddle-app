import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { colors, spacing, radius } from '../theme';
import { supabase } from '../services/supabase';

export default function RankedPlayScreen({ route, navigation }: any) {
  const { sport } = route.params;
  const [loading, setLoading] = useState(false);

  const findMatch = async () => {
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) { Alert.alert('Error', 'Not logged in'); return; }
    const { data: sportData } = await supabase.from('sports').select('id').eq('name', sport).single();
    if (!sportData) { Alert.alert('Error', 'Sport not found'); setLoading(false); return; }
    const { data: match, error } = await supabase.from('matches').insert({ sport_id: sportData.id, player1_id: user.id, status: 'pending' }).select().single();
    setLoading(false);
    if (error) { Alert.alert('Error', error.message); return; }
    navigation.navigate('SubmitScore', { matchId: match.id, sport });
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Ranked Play</Text>
      <Text style={styles.sport}>{sport}</Text>
      <View style={styles.steps}>
        <Text style={styles.step}>1️⃣  Tap Find Match</Text>
        <Text style={styles.step}>2️⃣  Meet your opponent and play</Text>
        <Text style={styles.step}>3️⃣  Both players submit scores</Text>
        <Text style={styles.step}>4️⃣  ELO updates automatically</Text>
      </View>
      <TouchableOpacity style={[styles.btn, loading && styles.btnDisabled]} onPress={findMatch} disabled={loading}>
        <Text style={styles.btnText}>{loading ? 'Setting up...' : 'Find Match'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.xl, paddingTop: 60 },
  back: { color: colors.orange, fontSize: 16, marginBottom: spacing.xl },
  title: { fontSize: 32, fontWeight: 'bold', color: colors.cream, marginBottom: spacing.xs },
  sport: { fontSize: 18, color: colors.orange, marginBottom: spacing.xl },
  steps: { backgroundColor: colors.card, borderRadius: radius.lg, padding: spacing.lg, marginBottom: spacing.xl, gap: spacing.md },
  step: { color: colors.creamMuted, fontSize: 15 },
  btn: { backgroundColor: colors.orange, padding: spacing.md, borderRadius: radius.md, alignItems: 'center' },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: colors.background, fontWeight: 'bold', fontSize: 16 },
});
