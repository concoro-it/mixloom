import { ScrollView, Text, View } from 'react-native';
import { Card, Screen, SectionLabel } from '@/components/ui';
import { colors, typography } from '@/theme/tokens';

const rows = [
  { rank: 1, name: 'marta', score: 42 },
  { rank: 2, name: 'you', score: 38 },
  { rank: 3, name: 'leo', score: 35 },
];

export default function LeaderboardScreen() {
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ gap: 14, paddingBottom: 40 }}>
        <View style={{ marginTop: 14 }}>
          <Text style={[typography.title, { color: colors.textPrimary }]}>Leaderboard</Text>
          <Text style={[typography.body, { color: colors.textSecondary }]}>Weekly reset. Friends first.</Text>
        </View>

        <Card style={{ gap: 8 }}>
          <SectionLabel>Friends</SectionLabel>
          {rows.map((row) => (
            <View key={row.rank} style={{ flexDirection: 'row', justifyContent: 'space-between', borderBottomWidth: 1, borderBottomColor: colors.divider, paddingBottom: 8 }}>
              <Text style={[typography.numeric, { color: colors.textPrimary }]}>{row.rank}</Text>
              <Text style={[typography.body, { color: colors.textPrimary }]}>{row.name}</Text>
              <Text style={[typography.numeric, { color: colors.gold }]}>{row.score}</Text>
            </View>
          ))}
        </Card>
      </ScrollView>
    </Screen>
  );
}
