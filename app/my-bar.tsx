import { ScrollView, Text, View } from 'react-native';
import { colors, typography } from '@/theme/tokens';
import { Card, PrimaryButton, Screen } from '@/components/ui';

const inventory = ['London Dry Gin', 'Rosso Vermouth', 'Campari', 'Angostura Bitters', 'Tequila', 'Bourbon'];

const makeNow = ['Negroni', 'Gin Martini', 'Old Fashioned', 'Hanky Panky'];

const oneBottleAway = [
  { name: 'Margarita', missing: 'Triple Sec', score: '9/10' },
  { name: 'Aviation', missing: 'Maraschino Likoru', score: '8/10' },
  { name: 'Whiskey Sour', missing: 'Taze Limon', score: '9/10' },
];

function Header() {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 18 }}>
      <Text style={[typography.section, { color: colors.textPrimary, fontWeight: '500' as const }]}>Benim Barim</Text>
      <View
        style={{
          width: 32,
          height: 32,
          borderRadius: 99,
          backgroundColor: '#262626',
          alignItems: 'center',
          justifyContent: 'center',
          borderWidth: 1,
          borderColor: '#3a3a3a',
        }}
      >
        <Text style={[typography.numeric, { color: colors.textSecondary, fontSize: 10 }]}>M</Text>
      </View>
    </View>
  );
}

function EmptyState() {
  return (
    <>
      <View style={{ alignItems: 'center', marginTop: 18, marginBottom: 26 }}>
        <View
          style={{
            width: 180,
            height: 180,
            borderRadius: 180,
            backgroundColor: '#1a1a1a',
            opacity: 0.5,
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 24,
          }}
        >
          <View
            style={{
              width: 40,
              height: 40,
              borderRadius: 40,
              borderWidth: 1,
              borderColor: colors.textTertiary,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={[typography.numeric, { color: colors.textTertiary, fontSize: 18 }]}>+</Text>
          </View>
        </View>

        <Text style={[typography.title, { color: colors.textPrimary, fontSize: 32, lineHeight: 35, textAlign: 'left', width: '100%' }]}>Your bar is{`\n`}currently empty.</Text>
        <Text style={[typography.body, { color: colors.textSecondary, marginTop: 10, lineHeight: 22, width: '100%' }]}>Start your collection by discovering new recipes or adding your own signature blends.</Text>
      </View>

      <View style={{ gap: 10 }}>
        {[
          ['Discover', 'Explore the Catalog'],
          ['Search', 'Find a Specific Drink'],
          ['Create', 'Add Personal Recipe'],
        ].map(([label, title]) => (
          <Card key={title} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', paddingVertical: 18 }}>
            <View>
              <Text style={[typography.section, { color: colors.textTertiary, marginBottom: 4 }]}>{label}</Text>
              <Text style={[typography.body, { color: colors.textPrimary }]}>{title}</Text>
            </View>
            <Text style={[typography.numeric, { color: colors.textTertiary, fontSize: 12 }]}>→</Text>
          </Card>
        ))}
      </View>

      <Text style={[typography.section, { color: colors.textTertiary, marginTop: 16, textAlign: 'center' }]}>V.1.0.4 - Spirits Archive</Text>
    </>
  );
}

function FilledState() {
  return (
    <>
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 18, marginBottom: 24 }}>
        <View style={{ width: 112, height: 112, borderRadius: 112, borderWidth: 2, borderColor: colors.textPrimary, alignItems: 'center', justifyContent: 'center' }}>
          <Text style={[typography.numeric, { color: colors.textPrimary, fontSize: 36 }]}>78</Text>
          <Text style={[typography.section, { color: colors.textTertiary, fontSize: 8 }]}>/100</Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={[typography.section, { color: colors.textTertiary, marginBottom: 6 }]}>Bar Puani</Text>
          <Text style={[typography.body, { color: colors.textSecondary, fontSize: 12, lineHeight: 18 }]}>Envanterin dunya klasiklerinin %78&apos;ini yapmaya elverisli.</Text>
        </View>
      </View>

      <View style={{ marginBottom: 18 }}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={{ gap: 8 }}>
          {inventory.map((item) => (
            <View key={item} style={{ paddingHorizontal: 12, paddingVertical: 4, borderRadius: 999, backgroundColor: '#222', borderWidth: 1, borderColor: colors.divider }}>
              <Text style={[typography.body, { color: '#cfcfcf', fontSize: 11 }]}>{item}</Text>
            </View>
          ))}
          <View style={{ paddingHorizontal: 12, paddingVertical: 4, borderRadius: 999, backgroundColor: '#191919', borderWidth: 1, borderColor: '#3a3a3a', borderStyle: 'dashed' }}>
            <Text style={[typography.body, { color: colors.textSecondary, fontSize: 11 }]}>+12 Daha</Text>
          </View>
        </ScrollView>
      </View>

      <View style={{ marginBottom: 24 }}>
        <PrimaryButton label="Sise veya Malzeme Ekle" onPress={() => {}} active />
      </View>

      <View style={{ marginBottom: 26 }}>
        <Text style={[typography.section, { color: colors.textTertiary, marginBottom: 12 }]}>Simdi Yapabileceklerin</Text>
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 }}>
          {makeNow.map((name) => (
            <Card key={name} style={{ width: '48%' }}>
              <View style={{ height: 88, backgroundColor: '#1f1f1f', marginBottom: 10 }} />
              <Text style={[typography.body, { color: colors.textPrimary, fontSize: 12, marginBottom: 4 }]}>{name}</Text>
              <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
                <Text style={[typography.section, { color: '#4ade80' }]}>%100</Text>
                <Text style={[typography.numeric, { color: '#666', fontSize: 10 }]}>IKON</Text>
              </View>
            </Card>
          ))}
        </View>
      </View>

      <View style={{ marginBottom: 24 }}>
        <Text style={[typography.section, { color: colors.textTertiary, marginBottom: 12 }]}>Bir Sise Uzagindakiler</Text>
        {oneBottleAway.map((item) => (
          <View key={item.name} style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', borderBottomWidth: 1, borderBottomColor: '#1f1f1f', paddingBottom: 12, marginBottom: 12 }}>
            <View>
              <Text style={[typography.body, { color: colors.textPrimary }]}>{item.name}</Text>
              <Text style={[typography.section, { color: '#666', marginTop: 4 }]}>Eksik: {item.missing}</Text>
            </View>
            <Text style={[typography.numeric, { color: '#666', fontSize: 10 }]}>{item.score}</Text>
          </View>
        ))}
      </View>

      <View style={{ marginBottom: 20 }}>
        <Text style={[typography.section, { color: colors.textTertiary, marginBottom: 12 }]}>Siradaki En Iyi Alim</Text>
        <Card style={{ borderColor: '#303030' }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
            <View>
              <Text style={[typography.title, { color: colors.textPrimary, fontSize: 28 }]}>Triple Sec</Text>
              <Text style={[typography.section, { color: colors.info }]}>Onerilen Satin Alim</Text>
            </View>
            <Text style={[typography.numeric, { color: '#777', fontSize: 28 }]}>+12</Text>
          </View>
          <Text style={[typography.body, { color: colors.textSecondary, fontSize: 12, lineHeight: 18, marginBottom: 14 }]}>Bu siseyi barina eklediginde Margarita, Sidecar ve White Lady dahil 12 yeni receteyi kilidini acabileceksin.</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Text style={[typography.section, { color: colors.textSecondary, fontSize: 8 }]}>Tahmini Artis: %12 Puan</Text>
            <Text style={[typography.numeric, { color: colors.textPrimary, fontSize: 10, textDecorationLine: 'underline' }]}>Incele</Text>
          </View>
        </Card>
      </View>
    </>
  );
}

export default function MyBarScreen() {
  const isEmpty = inventory.length === 0;

  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingTop: 10, paddingBottom: 120 }} showsVerticalScrollIndicator={false}>
        <Header />
        {isEmpty ? <EmptyState /> : <FilledState />}
      </ScrollView>
    </Screen>
  );
}
