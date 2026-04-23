import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, ScrollView, TouchableOpacity } from 'react-native';
import { colors, spacing, radius } from '../theme';
import { supabase } from '../services/supabase';

const SPORTS = ['Tennis', 'Basketball', 'Soccer', 'Volleyball', 'Pickleball', 'Badminton'];

export default function LeaderboardScreen() {
  const [selectedSport, setSelectedSport] = useState('Tennis');
  const [rankings, setRankings] = useState<any[]>([]);

  useEffect(() => { fetchRankings(); }, [selectedSport]);

  const fetchRankings = async () => {
    const { data: sport } = await supabase.from('sports').select('id').eq('name', selectedSport).single();
    if (!sport) return;
    const { data } = await supabase.from('elo_ratings').select('elo, wins, losses, profiles(name)').eq('sport_id', sport.id).order('elo', { ascending: false }).limit(20);
    setRankings(data || []);
  };

  const medalColor = (i: number) => i === 0 ? '#FFD700' : i === 1 ? '#C0C0C0' : i === 2 ? '#CD7F32' : colors.muted;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rankings</Text>
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabs}>
        {SPORTS.map(sport => (
          <TouchableOpacity key={sport} style={[styles.tab, selectedSport === sport && styles.tabActive]} onPress={() => setSelectedSport(sport)}>
            <Text style={[styles.tabText, selectedSport === sport && styles.tabTextActive]}>{sport}</Text>
          </TouchableOpacity>
        ))}
      </ScrollView>
      <ScrollView>
        {rankings.length === 0 ? (
          <View style={styles.empty}>
            <Text style={styles.emptyText}>No rankings yet</Text>
            <Text style={styles.emptySub}>Play some ranked matches to appear here!</Text>
          </View>
        ) : (
          rankings.map((r, i) => (
            <View key={i} style={styles.row}>
              <Text style={[styles.rank, { color: medalColor(i) }]}>#{i + 1}</Text>
              <View style={styles.playerInfo}>
                <Text style={styles.playerName}>{r.profiles?.name || 'Unknown'}</Text>
                <Text style={styles.record}>{r.wins}W — {r.losses}L</Text>
              </View>
              <Text style={styles.elo}>{r.elo}</Text>
            </View>
          ))
        )}
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.background, padding: spacing.xl, paddingTop: 80 },
  title: { fontSize: 32, fontWeight: 'bold', color: colors.cream, marginBottom: spacing.lg },
  tabs: { marginBottom: spacing.lg },
  tab: { paddingHorizontal: spacing.md, paddingVertical: spacing.sm, borderRadius: radius.pill, marginRight: spacing.sm, backgroundColor: colors.card },
  tabActive: { backgroundColor: colors.orange },
  tabText: { color: colors.muted, fontSize: 14 },
  tabTextActive: { color: colors.background, fontWeight: 'bold' },
  row: { flexDirection: 'row', alignItems: 'center', backgroundColor: colors.card, borderRadius: radius.md, padding: spacing.md, marginBottom: spacing.sm },
  rank: { fontSize: 16, fontWeight: 'bold', width: 44 },
  playerInfo: { flex: 1 },
  playerName: { color: colors.cream, fontSize: 16, fontWeight: 'bold' },
  record: { color: colors.muted, fontSize: 12 },
  elo: { fontSize: 20, fontWeight: 'bold', color: colors.orange },
  empty: { alignItems: 'center', marginTop: spacing.xl * 2 },
  emptyText: { color: colors.cream, fontSize: 18, marginBottom: spacing.sm },
  emptySub: { color: colors.muted, fontSize: 14 },
});
