import { ScrollView, Text, View } from 'react-native';
import { Card, PrimaryButton, Screen, SectionLabel } from '@/components/ui';
import { colors, typography } from '@/theme/tokens';

export default function PartyModeScreen() {
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ gap: 14, paddingBottom: 40 }}>
        <View style={{ marginTop: 14 }}>
          <Text style={[typography.title, { color: colors.textPrimary }]}>Party Mode</Text>
          <Text style={[typography.body, { color: colors.textSecondary }]}>Create a shareable event menu and guest check-in QR.</Text>
        </View>

        <Card style={{ gap: 8 }}>
          <SectionLabel>Menu Builder</SectionLabel>
          <Text style={[typography.body, { color: colors.textPrimary }]}>Select cocktails for your event flight.</Text>
          <PrimaryButton label="Generate Event QR" onPress={() => {}} />
        </Card>
      </ScrollView>
    </Screen>
  );
}
