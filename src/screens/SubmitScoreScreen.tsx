import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { colors, spacing, radius } from '../theme';
import { supabase } from '../services/supabase';

export default function SubmitScoreScreen({ route, navigation }: any) {
  const { matchId, sport } = route.params;
  const [myScore, setMyScore] = useState('');
  const [oppScore, setOppScore] = useState('');
  const [loading, setLoading] = useState(false);

  const submitScore = async () => {
    if (!myScore || !oppScore) { Alert.alert('Missing Info', 'Please enter both scores.'); return; }
    setLoading(true);
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return;
    const iWon = parseInt(myScore) > parseInt(oppScore);
    const { error } = await supabase.from('matches').update({
      player1_score: parseInt(myScore),
      player2_score: parseInt(oppScore),
      winner_id: iWon ? user.id : null,
      status: 'confirmed',
      played_at: new Date().toISOString(),
    }).eq('id', matchId);
    setLoading(false);
    if (error) { Alert.alert('Error', error.message); return; }
    Alert.alert(iWon ? '🎉 You Won!' : '💪 Good Game!', 'Score submitted!', [{ text: 'Home', onPress: () => navigation.navigate('Main') }]);
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity onPress={() => navigation.goBack()}>
        <Text style={styles.back}>← Back</Text>
      </TouchableOpacity>
      <Text style={styles.title}>Submit Score</Text>
      <Text style={styles.sport}>{sport}</Text>
      <Text style={styles.label}>Your Score</Text>
      <TextInput style={styles.input} placeholder="0" placeholderTextColor={colors.muted} value={myScore} onChangeText={setMyScore} keyboardType="number-pad" />
      <Text style={styles.label}>Opponent's Score</Text>
      <TextInput style={styles.input} placeholder="0" placeholderTextColor={colors.muted} value={oppScore} onChangeText={setOppScore} keyboardType="number-pad" />
      <TouchableOpacity style={[styles.btn, loading && styles.btnDisabled]} onPress={submitScore} disabled={loading}>
        <Text style={styles.btnText}>{loading ? 'Submitting...' : 'Submit Score'}</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.xl, paddingTop: 60 },
  back: { color: colors.orange, fontSize: 16, marginBottom: spacing.xl },
  title: { fontSize: 32, fontWeight: 'bold', color: colors.cream, marginBottom: spacing.xs },
  sport: { fontSize: 18, color: colors.orange, marginBottom: spacing.xl },
  label: { color: colors.creamMuted, marginBottom: spacing.xs, fontSize: 13 },
  input: { backgroundColor: colors.card, color: colors.cream, padding: spacing.md, borderRadius: radius.md, marginBottom: spacing.lg, fontSize: 32, textAlign: 'center' },
  btn: { backgroundColor: colors.orange, padding: spacing.md, borderRadius: radius.md, alignItems: 'center', marginTop: spacing.sm },
  btnDisabled: { opacity: 0.5 },
  btnText: { color: colors.background, fontWeight: 'bold', fontSize: 16 },
});
