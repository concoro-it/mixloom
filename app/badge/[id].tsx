import { useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { Card, PrimaryButton, Screen, SectionLabel } from '@/components/ui';
import { colors, typography } from '@/theme/tokens';

export default function BadgeDetailScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ gap: 14, paddingBottom: 40 }}>
        <View style={{ marginTop: 14 }}>
          <Text style={[typography.title, { color: colors.textPrimary }]}>Badge</Text>
          <Text style={[typography.body, { color: colors.textSecondary }]}>{id}</Text>
        </View>

        <Card style={{ gap: 8 }}>
          <SectionLabel>Criteria</SectionLabel>
          <Text style={[typography.body, { color: colors.textPrimary }]}>Complete milestone requirement.</Text>
          <View style={{ height: 8, borderRadius: 100, backgroundColor: '#222' }}>
            <View style={{ width: '60%', height: 8, borderRadius: 100, backgroundColor: colors.gold }} />
          </View>
          <Text style={[typography.numeric, { color: colors.textSecondary }]}>3 / 5</Text>
        </Card>

        <PrimaryButton label="Share Badge" onPress={() => {}} />
      </ScrollView>
    </Screen>
  );
}
