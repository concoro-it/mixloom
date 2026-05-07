import { ScrollView, Text, View } from 'react-native';
import { Link } from 'expo-router';
import { Card, MonoStat, PrimaryButton, Screen, SectionLabel } from '@/components/ui';
import { colors, typography } from '@/theme/tokens';
import { useAppStore } from '@/store/useAppStore';

export default function ProfileScreen() {
  const dna = useAppStore((state) => state.palateDna);

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ gap: 14, paddingBottom: 120 }}>
        <View style={{ marginTop: 14 }}>
          <Text style={[typography.title, { color: colors.textPrimary }]}>Profile</Text>
          <Text style={[typography.body, { color: colors.textSecondary }]}>Your social cocktail identity and palate evolution.</Text>
        </View>

        <Card style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
          <MonoStat label="Check-ins" value="27" />
          <MonoStat label="Unique" value="19" />
          <MonoStat label="WAC" value="5" />
        </Card>

        <Card style={{ gap: 8 }}>
          <SectionLabel>Palate DNA</SectionLabel>
          {Object.entries(dna).map(([axis, score]) => (
            <View key={axis} style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
              <Text style={[typography.body, { color: colors.textSecondary, textTransform: 'capitalize' }]}>{axis}</Text>
              <Text style={[typography.numeric, { color: colors.textPrimary, fontSize: 16 }]}>{score}/10</Text>
            </View>
          ))}
        </Card>

        <Card style={{ gap: 8 }}>
          <SectionLabel>Badges</SectionLabel>
          <Link href="/badge/first-pour" asChild>
            <View>
              <PrimaryButton label="First Pour" onPress={() => {}} active />
            </View>
          </Link>
          <PrimaryButton label="Story Time" onPress={() => {}} />
          <PrimaryButton label="Gin Curious" onPress={() => {}} />
        </Card>

        <Link href="/settings" asChild>
          <View>
            <PrimaryButton label="Open Settings" onPress={() => {}} />
          </View>
        </Link>
      </ScrollView>
    </Screen>
  );
}
