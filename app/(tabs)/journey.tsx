import { ScrollView, Text, View } from 'react-native';
import { colors, typography } from '@/theme/tokens';
import { Card, Screen } from '@/components/ui';

type Track = {
  label: string;
  nodes: Array<'done' | 'active' | 'todo'>;
};

const tracks: Track[] = [
  { label: 'Spirit Explorer', nodes: ['done', 'done', 'active', 'todo'] },
  { label: 'History Buff', nodes: ['done', 'todo', 'todo', 'todo'] },
  { label: 'Home Bartender', nodes: ['done', 'done', 'todo'] },
  { label: 'Social Mixer', nodes: ['done', 'todo', 'todo', 'todo'] },
];

const week = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];

function TrackColumn({ track }: { track: Track }) {
  const spacing = track.nodes.length > 1 ? 160 / (track.nodes.length - 1) : 0;

  return (
    <View style={{ alignItems: 'center', width: 56 }}>
      <View style={{ height: 170, justifyContent: 'center', position: 'relative' }}>
        <View style={{ width: 1, height: 160, backgroundColor: 'rgba(255,255,255,0.1)' }} />
        {track.nodes.map((state, index) => {
          const top = index * spacing;
          const done = state === 'done';
          const active = state === 'active';

          return (
            <View
              key={`${track.label}-${index}`}
              style={{
                position: 'absolute',
                top,
                left: -4,
                width: 9,
                height: 9,
                borderRadius: 99,
                backgroundColor: done ? colors.textPrimary : colors.base,
                borderWidth: 2,
                borderColor: done || active ? colors.textPrimary : colors.textTertiary,
                shadowColor: colors.textPrimary,
                shadowOpacity: active ? 0.7 : done ? 0.25 : 0,
                shadowRadius: active ? 8 : 3,
              }}
            />
          );
        })}
      </View>

      <Text
        style={{
          color: track.label === 'Spirit Explorer' ? colors.textPrimary : colors.textSecondary,
          fontSize: 9,
          textTransform: 'uppercase',
          letterSpacing: 1,
          writingDirection: 'ltr',
          textAlign: 'center',
          marginTop: 10,
          width: 58,
        }}
      >
        {track.label}
      </Text>
    </View>
  );
}

function BadgeTile({ locked = false }: { locked?: boolean }) {
  return (
    <View
      style={{
        width: '23%',
        aspectRatio: 1,
        borderRadius: 8,
        borderWidth: 1,
        borderStyle: locked ? 'dashed' : 'solid',
        borderColor: locked ? colors.textTertiary : colors.border,
        backgroundColor: locked ? 'transparent' : colors.elevated,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: locked ? 0.35 : 1,
      }}
    >
      <View
        style={{
          width: 18,
          height: 18,
          borderRadius: 99,
          borderWidth: 1,
          borderColor: locked ? colors.textTertiary : colors.textPrimary,
        }}
      />
    </View>
  );
}

export default function JourneyScreen() {
  return (
    <Screen>
      <ScrollView contentContainerStyle={{ paddingTop: 24, paddingBottom: 110 }} showsVerticalScrollIndicator={false}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 24 }}>
          <Text style={[typography.section, { color: colors.textSecondary }]}>Journey</Text>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8 }}>
            <View style={{ width: 6, height: 10, borderRadius: 6, backgroundColor: colors.gold }} />
            <Text style={[typography.numeric, { color: colors.textPrimary, fontSize: 12 }]}>12 Day Streak</Text>
          </View>
        </View>

        <Card style={{ alignItems: 'center', paddingVertical: 22, marginBottom: 24 }}>
          <View
            style={{
              width: 66,
              height: 66,
              borderRadius: 99,
              borderWidth: 1,
              borderColor: colors.gold,
              alignItems: 'center',
              justifyContent: 'center',
              marginBottom: 12,
              backgroundColor: colors.base,
            }}
          >
            <Text style={[typography.numeric, { color: colors.gold, fontSize: 18 }]}>12</Text>
          </View>
          <Text style={[typography.section, { color: colors.textTertiary, marginBottom: 4 }]}>Dominant Path</Text>
          <Text style={[typography.body, { color: colors.textPrimary, fontSize: 16, marginBottom: 14 }]}>Spirit Explorer</Text>

          <View style={{ width: '100%' }}>
            <View style={{ height: 4, backgroundColor: colors.chip, borderRadius: 999 }}>
              <View
                style={{
                  width: '45%',
                  height: 4,
                  borderRadius: 999,
                  backgroundColor: colors.gold,
                }}
              />
            </View>
            <Text style={[typography.numeric, { color: colors.textSecondary, fontSize: 10, marginTop: 8, textAlign: 'right' }]}>450 / 1000 XP</Text>
          </View>
        </Card>

        <View style={{ marginBottom: 26 }}>
          <Text style={[typography.section, { color: colors.textTertiary, marginBottom: 10 }]}>This Week</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 6 }}>
            {week.map((d, i) => {
              const done = i < 5;
              const active = i === 4;
              return (
                <View key={`${d}-${i}`} style={{ alignItems: 'center', gap: 8 }}>
                  <View
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 99,
                      borderWidth: 1,
                      borderColor: done ? colors.textPrimary : colors.textTertiary,
                      backgroundColor: done ? colors.textPrimary : colors.base,
                      alignItems: 'center',
                      justifyContent: 'center',
                    }}
                  >
                    {done ? (
                      <View style={{ width: 10, height: 10, borderRadius: 99, backgroundColor: colors.base }} />
                    ) : (
                      <View style={{ width: 6, height: 6, borderRadius: 99, backgroundColor: colors.textTertiary }} />
                    )}
                    {active && (
                      <View
                        style={{
                          position: 'absolute',
                          top: -2,
                          right: -2,
                          width: 7,
                          height: 7,
                          borderRadius: 99,
                          backgroundColor: '#ff7a00',
                          borderWidth: 1,
                          borderColor: colors.base,
                        }}
                      />
                    )}
                  </View>
                  <Text style={[typography.numeric, { color: done ? colors.textPrimary : colors.textTertiary, fontSize: 10 }]}>{d}</Text>
                </View>
              );
            })}
          </View>
        </View>

        <View style={{ marginBottom: 28 }}>
          <Text style={[typography.section, { color: colors.textTertiary, marginBottom: 16 }]}>Evolution Paths</Text>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', paddingHorizontal: 2 }}>
            {tracks.map((track) => (
              <TrackColumn key={track.label} track={track} />
            ))}
          </View>
        </View>

        <View style={{ marginBottom: 20 }}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginBottom: 12 }}>
            <Text style={[typography.section, { color: colors.textTertiary }]}>Rozet Koleksiyonu</Text>
            <Text style={[typography.numeric, { color: colors.textSecondary, fontSize: 11 }]}>8 / 24</Text>
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', justifyContent: 'space-between', rowGap: 10 }}>
            <BadgeTile />
            <BadgeTile />
            <BadgeTile />
            <BadgeTile locked />
          </View>
        </View>
      </ScrollView>
    </Screen>
  );
}
