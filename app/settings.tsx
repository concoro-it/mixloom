import { ScrollView, Switch, Text, View } from 'react-native';
import { useState } from 'react';
import { Card, Screen, SectionLabel } from '@/components/ui';
import { colors, typography } from '@/theme/tokens';

export default function SettingsScreen() {
  const [notifications, setNotifications] = useState(true);
  const [mocktailMode, setMocktailMode] = useState(false);
  const [takeBreak, setTakeBreak] = useState(false);

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ gap: 14, paddingBottom: 40 }}>
        <View style={{ marginTop: 14 }}>
          <Text style={[typography.title, { color: colors.textPrimary }]}>Settings</Text>
        </View>

        <Card style={{ gap: 10 }}>
          <SectionLabel>Responsible Design</SectionLabel>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={[typography.body, { color: colors.textPrimary }]}>Notifications</Text>
            <Switch
              value={notifications}
              onValueChange={setNotifications}
              trackColor={{ false: colors.chip, true: colors.gold }}
              thumbColor={colors.base}
            />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={[typography.body, { color: colors.textPrimary }]}>Mocktail Mode</Text>
            <Switch
              value={mocktailMode}
              onValueChange={setMocktailMode}
              trackColor={{ false: colors.chip, true: colors.gold }}
              thumbColor={colors.base}
            />
          </View>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={[typography.body, { color: colors.textPrimary }]}>Take a Break</Text>
            <Switch
              value={takeBreak}
              onValueChange={setTakeBreak}
              trackColor={{ false: colors.chip, true: colors.gold }}
              thumbColor={colors.base}
            />
          </View>
        </Card>
      </ScrollView>
    </Screen>
  );
}
