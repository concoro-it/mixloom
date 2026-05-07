import { useLocalSearchParams } from 'expo-router';
import { ScrollView, Text, View } from 'react-native';
import { Card, Screen, SectionLabel } from '@/components/ui';
import { colors, typography } from '@/theme/tokens';

export default function StoryScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ gap: 14, paddingBottom: 40 }}>
        <View style={{ marginTop: 14 }}>
          <SectionLabel>Story</SectionLabel>
          <Text style={[typography.title, { color: colors.textPrimary }]}>The Birth of the Negroni</Text>
          <Text style={[typography.body, { color: colors.textSecondary }]}>Story ID: {id}</Text>
        </View>

        <Card style={{ gap: 8 }}>
          <Text style={[typography.body, { color: colors.textPrimary, lineHeight: 22 }]}>Around 1919 in Florence, Count Camillo Negroni asked for his Americano with gin instead of soda. The resulting cocktail became a blueprint for bitter balance and a ritual drink for connoisseurs.</Text>
        </Card>
      </ScrollView>
    </Screen>
  );
}
