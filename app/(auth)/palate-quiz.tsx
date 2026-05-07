import { ScrollView, Text, View } from 'react-native';
import { colors, typography } from '@/theme/tokens';
import { Card, PrimaryButton, Screen, SectionLabel } from '@/components/ui';

export default function PalateQuizScreen() {
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ gap: 14, paddingBottom: 40 }}>
        <View style={{ marginTop: 12 }}>
          <SectionLabel>Step 3 / 5</SectionLabel>
          <Text style={[typography.title, { color: colors.textPrimary, fontSize: 40, lineHeight: 40 }]}>Choose your{`\n`}flavor lane.</Text>
          <Text style={[typography.body, { color: colors.textSecondary, marginTop: 8 }]}>Select a dominant profile to calibrate recommendations. You can blend these later in preferences.</Text>
        </View>

        <Card style={{ gap: 10 }}>
          <Text style={[typography.title, { color: colors.textPrimary, fontSize: 26 }]}>Citrus</Text>
          <Text style={[typography.body, { color: colors.textSecondary }]}>Bright / dry</Text>
        </Card>
        <Card style={{ gap: 10 }}>
          <Text style={[typography.title, { color: colors.textPrimary, fontSize: 26 }]}>Smoky</Text>
          <Text style={[typography.body, { color: colors.textSecondary }]}>Roasted / deep</Text>
        </Card>
        <Card style={{ gap: 10 }}>
          <Text style={[typography.title, { color: colors.textPrimary, fontSize: 26 }]}>Bitter</Text>
          <Text style={[typography.body, { color: colors.textSecondary }]}>Herbal / layered</Text>
        </Card>
        <Card style={{ gap: 10 }}>
          <Text style={[typography.title, { color: colors.textPrimary, fontSize: 26 }]}>Spiced</Text>
          <Text style={[typography.body, { color: colors.textSecondary }]}>Warm / sweet</Text>
        </Card>

        <PrimaryButton label="Continue calibration" onPress={() => {}} active />
      </ScrollView>
    </Screen>
  );
}
