import { ScrollView, Text, View } from 'react-native';
import { colors, typography } from '@/theme/tokens';
import { Card, Screen } from '@/components/ui';

const recommendations = [
  { name: 'Boulevardier', note: 'Bitter & Sweet', match: '98%', strength: '7/10' },
  { name: 'Sazerac', note: 'Strong & Herbal', match: '88%', strength: '8/10' },
  { name: 'Old Fashioned', note: 'Sweet & Strong', match: '82%', strength: '6/10' },
];

export default function HomeScreen() {
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingTop: 28, paddingBottom: 120, gap: 24 }} showsVerticalScrollIndicator={false}>
        <Text style={[typography.section, { color: colors.textSecondary }]}>Discover</Text>

        <View
          style={{
            height: 260,
            backgroundColor: colors.elevated,
            borderRadius: 2,
            borderWidth: 1,
            borderColor: colors.border,
            overflow: 'hidden',
            position: 'relative',
          }}
        >
          <View
            style={{
              position: 'absolute',
              top: 50,
              right: 80,
              width: 120,
              height: 120,
              borderRadius: 120,
              borderColor: '#333',
              borderWidth: 1,
            }}
          />
          <View
            style={{
              position: 'absolute',
              top: 40,
              right: 50,
              width: 180,
              height: 180,
              borderRadius: 180,
              borderColor: '#444',
              borderWidth: 1,
              opacity: 0.4,
            }}
          />
          <View style={{ position: 'absolute', left: 16, right: 16, bottom: 16 }}>
            <Text style={[typography.section, { color: colors.gold, marginBottom: 8 }]}>Today&apos;s Story</Text>
            <Text style={[typography.title, { color: colors.textPrimary, fontSize: 28 }]}>The Negroni</Text>
            <Text style={[typography.body, { color: colors.textSecondary, marginTop: 6, lineHeight: 19 }]}>Florence, 1919. Count Camillo Negroni asked his bartender to stiffen his Americano by replacing soda water with gin.</Text>
          </View>
        </View>

        <View>
          <Text style={[typography.section, { color: colors.textTertiary, marginBottom: 12 }]}>Senin İçin</Text>
          <View style={{ gap: 10 }}>
            {recommendations.map((item) => (
              <Card key={item.name} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
                <View>
                  <Text style={[typography.body, { color: colors.textPrimary, fontSize: 14 }]}>{item.name}</Text>
                  <Text style={[typography.body, { color: colors.textSecondary, fontSize: 11, marginTop: 2 }]}>{item.note}</Text>
                </View>
                <View style={{ flexDirection: 'row', gap: 20 }}>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={[typography.section, { color: colors.textTertiary, fontSize: 8, letterSpacing: 1.2 }]}>Match</Text>
                    <Text style={[typography.numeric, { color: colors.gold, fontSize: 12 }]}>{item.match}</Text>
                  </View>
                  <View style={{ alignItems: 'flex-end' }}>
                    <Text style={[typography.section, { color: colors.textTertiary, fontSize: 8, letterSpacing: 1.2 }]}>STR</Text>
                    <Text style={[typography.numeric, { color: colors.textSecondary, fontSize: 12 }]}>{item.strength}</Text>
                  </View>
                </View>
              </Card>
            ))}
          </View>
        </View>

        <View>
          <Text style={[typography.section, { color: colors.textTertiary, marginBottom: 12 }]}>Active Challenge</Text>
          <Card style={{ padding: 16 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 8 }}>
              <View>
                <Text style={[typography.body, { color: colors.textPrimary, fontSize: 14 }]}>Aperitivo Week</Text>
                <Text style={[typography.body, { color: colors.textSecondary, fontSize: 12, marginTop: 2 }]}>Explore 3 classic Italian starters.</Text>
              </View>
              <Text style={[typography.numeric, { color: colors.textPrimary, fontSize: 12 }]}>2/3</Text>
            </View>
            <View style={{ height: 4, backgroundColor: colors.chip, borderRadius: 100, marginTop: 4, marginBottom: 14 }}>
              <View style={{ width: '66%', height: 4, borderRadius: 100, backgroundColor: colors.textPrimary }} />
            </View>
            <View
              style={{
                borderWidth: 1,
                borderColor: colors.textTertiary,
                borderRadius: 2,
                paddingVertical: 10,
                alignItems: 'center',
              }}
            >
              <Text style={[typography.button, { color: colors.textPrimary }]}>Continue Challenge</Text>
            </View>
          </Card>
        </View>
      </ScrollView>
    </Screen>
  );
}
