import { ScrollView, Text, TextInput, View } from 'react-native';
import { colors, typography } from '@/theme/tokens';
import { Card, PrimaryButton, Screen, SectionLabel } from '@/components/ui';

export default function CheckinScreen() {
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ gap: 14, paddingBottom: 120 }}>
        <View style={{ marginTop: 12 }}>
          <SectionLabel>Cancel / Preview</SectionLabel>
          <Text style={[typography.title, { color: colors.textPrimary, fontSize: 38, lineHeight: 38 }]}>Rate Hearst{`\n`}Martini</Text>
          <Text style={[typography.body, { color: colors.textSecondary, marginTop: 8 }]}>Share your tasting experience</Text>
        </View>

        <Card style={{ gap: 10 }}>
          <SectionLabel>Scoring</SectionLabel>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={[typography.body, { color: colors.textPrimary }]}>Overall Rating</Text>
            <Text style={[typography.numeric, { color: colors.gold }]}>* * * * .</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={[typography.body, { color: colors.textPrimary }]}>Taste Balance</Text>
            <Text style={[typography.numeric, { color: colors.gold }]}>* * * . .</Text>
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={[typography.body, { color: colors.textPrimary }]}>Perceived Strength</Text>
            <Text style={[typography.numeric, { color: colors.gold }]}>3 / 5</Text>
          </View>
        </Card>

        <Card>
          <TextInput
            multiline
            placeholder="Write a tasting note..."
            placeholderTextColor={colors.textTertiary}
            style={{ minHeight: 150, color: colors.textPrimary, textAlignVertical: 'top', lineHeight: 20 }}
          />
        </Card>

        <PrimaryButton label="Save tasting note" onPress={() => {}} active />
      </ScrollView>
    </Screen>
  );
}
