import { useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { Link } from 'expo-router';
import { Image } from 'expo-image';
import { LinearGradient } from 'expo-linear-gradient';
import { CaretDown, CaretUp, FunnelSimple, MagnifyingGlass } from 'phosphor-react-native';
import { Screen } from '@/components/ui';
import { colors } from '@/theme/tokens';
import { useCocktailsQuery } from '@/features/cocktails/queries';
import { Cocktail } from '@/types/domain';

type FilterChipProps = {
  label: string;
  active: boolean;
  onPress: () => void;
};

const spiritFilters = ['all', 'gin', 'whiskey', 'rum', 'vodka', 'tequila', 'mezcal', 'brandy'];
const profileFilters = ['all', 'bitter', 'sour', 'sweet', 'herbal', 'smoky', 'citrus'];
const strengthFilters: Array<'all' | 'light' | 'balanced' | 'strong'> = ['all', 'light', 'balanced', 'strong'];

const displaySerif = 'Georgia';
const bodySans = 'Avenir';
const numericMono = 'Menlo';

function toScore(value: unknown): number | null {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const parsed = Number(value.replace(/[^\d.-]/g, '').trim());
    return Number.isFinite(parsed) ? parsed : null;
  }
  return null;
}

function extractSearchBlob(cocktail: Cocktail) {
  const ingredients = cocktail.ingredients.map((item) => item.name).join(' ');
  return [cocktail.title, cocktail.description ?? '', cocktail.keywords?.join(' ') ?? '', ingredients].join(' ').toLowerCase();
}

function matchesStrengthFilter(strength: number | null, filter: (typeof strengthFilters)[number]) {
  if (filter === 'all') return true;
  if (strength == null) return false;
  if (filter === 'light') return strength <= 4;
  if (filter === 'balanced') return strength > 4 && strength <= 7;
  return strength > 7;
}

function getRating(cocktail: Cocktail) {
  const raw = cocktail.aggregate_rating?.rating_value;
  const parsed = toScore(raw);
  if (parsed == null) return null;
  return Math.max(0, Math.min(5, parsed));
}

function initialsFromTitle(title: string) {
  return title
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('');
}

function FilterChip({ label, active, onPress }: FilterChipProps) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.filterChip,
        active ? styles.filterChipActive : null,
        pressed ? { opacity: 0.8, transform: [{ scale: 0.98 }] } : null,
      ]}
    >
      <Text style={[styles.filterChipText, active ? styles.filterChipTextActive : null]}>{label}</Text>
    </Pressable>
  );
}

export default function ExploreScreen() {
  const cocktailsQuery = useCocktailsQuery(120);

  const [query, setQuery] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [activeSpirit, setActiveSpirit] = useState<(typeof spiritFilters)[number]>('all');
  const [activeProfile, setActiveProfile] = useState<(typeof profileFilters)[number]>('all');
  const [activeStrength, setActiveStrength] = useState<(typeof strengthFilters)[number]>('all');

  const cocktails = useMemo(() => {
    const source = cocktailsQuery.data ?? [];
    const q = query.trim().toLowerCase();

    return source
      .filter((cocktail) => {
        const blob = extractSearchBlob(cocktail);
        const spiritMatch = activeSpirit === 'all' ? true : blob.includes(activeSpirit);
        const profileMatch = activeProfile === 'all' ? true : blob.includes(activeProfile);
        const strength = toScore(cocktail.strength);
        const strengthMatch = matchesStrengthFilter(strength, activeStrength);
        const queryMatch = q.length === 0 ? true : blob.includes(q);

        return spiritMatch && profileMatch && strengthMatch && queryMatch;
      })
      .sort((a, b) => {
        const ratingA = getRating(a) ?? 0;
        const ratingB = getRating(b) ?? 0;
        const strengthA = toScore(a.strength) ?? 0;
        const strengthB = toScore(b.strength) ?? 0;
        if (ratingA !== ratingB) return ratingB - ratingA;
        return strengthB - strengthA;
      });
  }, [activeProfile, activeSpirit, activeStrength, cocktailsQuery.data, query]);

  return (
    <Screen style={{ backgroundColor: '#090a0d' }}>
      <LinearGradient colors={['rgba(163,124,62,0.20)', 'rgba(9,10,13,0)']} start={{ x: 0.1, y: 0 }} end={{ x: 1, y: 0.5 }} style={styles.heroGlow} />

      <ScrollView contentContainerStyle={styles.container} showsVerticalScrollIndicator={false}>
        <View style={styles.heroHeader}>
          <Text style={styles.eyebrow}>Mixloom Archive</Text>
          <Text style={styles.title}>Explore</Text>
          <Text style={styles.subtitle}>Classic and modern cocktails filtered by spirit, profile, and strength.</Text>
        </View>

        <View style={styles.searchWrap}>
          <MagnifyingGlass size={16} color={colors.textSecondary} weight="bold" />
          <TextInput
            value={query}
            onChangeText={setQuery}
            placeholder="Search cocktails or ingredients"
            placeholderTextColor={colors.textTertiary}
            style={styles.searchInput}
          />
        </View>

        <View style={styles.resultsRow}>
          <View style={styles.resultsPill}>
            <FunnelSimple size={12} color={colors.gold} weight="fill" />
            <Text style={styles.resultsPillText}>{cocktails.length} results</Text>
          </View>
          <Text style={styles.resultsMeta}>Sorted by rating + strength</Text>
        </View>

        <View style={styles.filterSection}>
          <Pressable onPress={() => setFiltersOpen((prev) => !prev)} style={styles.filterHeader}>
            <View style={styles.filterHeaderLeft}>
              <FunnelSimple size={14} color={colors.gold} weight="fill" />
              <Text style={styles.filterHeaderTitle}>Filters</Text>
            </View>
            {filtersOpen ? <CaretUp size={14} color="#efcc9b" weight="bold" /> : <CaretDown size={14} color="#efcc9b" weight="bold" />}
          </Pressable>

          {filtersOpen ? (
            <View style={styles.filterDropdown}>
              <Text style={styles.filterLabel}>Spirit</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
                {spiritFilters.map((filter) => (
                  <FilterChip key={filter} label={filter} active={activeSpirit === filter} onPress={() => setActiveSpirit(filter)} />
                ))}
              </ScrollView>

              <Text style={styles.filterLabel}>Profile</Text>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.filterRow}>
                {profileFilters.map((filter) => (
                  <FilterChip key={filter} label={filter} active={activeProfile === filter} onPress={() => setActiveProfile(filter)} />
                ))}
              </ScrollView>

              <Text style={styles.filterLabel}>Strength</Text>
              <View style={[styles.filterRow, { flexDirection: 'row', flexWrap: 'wrap' }]}>
                {strengthFilters.map((filter) => (
                  <FilterChip key={filter} label={filter} active={activeStrength === filter} onPress={() => setActiveStrength(filter)} />
                ))}
              </View>
            </View>
          ) : null}
        </View>

        {cocktailsQuery.isLoading ? (
          <View style={styles.statusBox}>
            <Text style={styles.statusText}>Loading cocktails…</Text>
          </View>
        ) : null}

        {cocktailsQuery.isError ? (
          <View style={styles.statusBox}>
            <Text style={styles.statusText}>Could not load cocktails.</Text>
          </View>
        ) : null}

        {!cocktailsQuery.isLoading && !cocktailsQuery.isError ? (
          <View style={styles.grid}>
            {cocktails.map((cocktail, index) => {
              const rating = getRating(cocktail);
              const strength = toScore(cocktail.strength);

              return (
                <View key={String(cocktail.id)} style={styles.cardColumn}>
                  <Link href={`/cocktail/${cocktail.id}`} asChild>
                    <Pressable
                      style={({ pressed }) => [
                        styles.card,
                        {
                          transform: [{ scale: pressed ? 0.985 : 1 }],
                          opacity: pressed ? 0.93 : 1,
                        },
                      ]}
                    >
                      {cocktail.image_url ? (
                        <Image source={{ uri: cocktail.image_url }} contentFit="cover" style={styles.cardImage} transition={180} />
                      ) : (
                        <LinearGradient colors={['#1f232a', '#111217']} style={styles.cardImageFallback}>
                          <Text style={styles.fallbackInitials}>{initialsFromTitle(cocktail.title)}</Text>
                        </LinearGradient>
                      )}

                      <LinearGradient
                        colors={['rgba(9,10,13,0)', 'rgba(9,10,13,0.86)']}
                        start={{ x: 0.5, y: 0 }}
                        end={{ x: 0.5, y: 1 }}
                        style={styles.imageOverlay}
                      />

                      <View style={styles.cardBody}>
                        <Text style={styles.cardTitle} numberOfLines={2}>
                          {cocktail.title}
                        </Text>

                        <View style={styles.metricsRow}>
                          <View style={styles.metricBox}>
                            <Text style={styles.metricLabel}>Rating</Text>
                            <Text style={styles.metricValue}>{rating == null ? '-' : rating.toFixed(1)}</Text>
                          </View>
                          <View style={styles.metricBox}>
                            <Text style={styles.metricLabel}>Strength</Text>
                            <Text style={styles.metricValue}>{strength == null ? '-' : `${Math.round(strength)}/10`}</Text>
                          </View>
                        </View>

                        <Text style={styles.cardMeta} numberOfLines={1}>
                          {cocktail.ingredients.length} ingredients · #{index + 1}
                        </Text>
                      </View>
                    </Pressable>
                  </Link>
                </View>
              );
            })}
          </View>
        ) : null}
      </ScrollView>
    </Screen>
  );
}

const styles = StyleSheet.create({
  heroGlow: {
    position: 'absolute',
    top: -10,
    left: -36,
    width: 280,
    height: 240,
    borderBottomRightRadius: 180,
    borderBottomLeftRadius: 120,
    borderTopRightRadius: 120,
    zIndex: 0,
  },
  container: {
    paddingBottom: 120,
    gap: 16,
    zIndex: 2,
  },
  heroHeader: {
    marginTop: 8,
    gap: 6,
  },
  eyebrow: {
    color: '#bc9460',
    fontSize: 11,
    letterSpacing: 1.4,
    textTransform: 'uppercase',
    fontFamily: numericMono,
  },
  title: {
    color: '#f3ece0',
    fontSize: 44,
    lineHeight: 44,
    fontFamily: displaySerif,
  },
  subtitle: {
    color: '#a6a29d',
    fontSize: 14,
    lineHeight: 20,
    maxWidth: 320,
    fontFamily: bodySans,
  },
  searchWrap: {
    borderWidth: 1,
    borderColor: 'rgba(193,153,88,0.28)',
    backgroundColor: 'rgba(21,22,26,0.85)',
    borderRadius: 14,
    paddingHorizontal: 12,
    height: 46,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  searchInput: {
    flex: 1,
    color: '#ede7dc',
    fontSize: 14,
    fontFamily: bodySans,
  },
  resultsRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: 10,
  },
  resultsPill: {
    borderWidth: 1,
    borderColor: 'rgba(193,153,88,0.24)',
    backgroundColor: 'rgba(25,22,19,0.9)',
    borderRadius: 999,
    paddingVertical: 6,
    paddingHorizontal: 10,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  resultsPillText: {
    color: '#e1c18d',
    fontSize: 11,
    letterSpacing: 1,
    textTransform: 'uppercase',
    fontFamily: numericMono,
  },
  resultsMeta: {
    color: '#807c75',
    fontSize: 11,
    fontFamily: bodySans,
  },
  filterSection: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    backgroundColor: 'rgba(16,17,20,0.78)',
    borderRadius: 16,
    padding: 12,
    gap: 8,
  },
  filterHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 2,
  },
  filterHeaderLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  filterHeaderTitle: {
    color: '#efcc9b',
    fontSize: 11,
    letterSpacing: 1.2,
    textTransform: 'uppercase',
    fontFamily: numericMono,
  },
  filterDropdown: {
    gap: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
  },
  filterLabel: {
    color: '#b3afa8',
    fontSize: 11,
    letterSpacing: 1.3,
    textTransform: 'uppercase',
    fontFamily: numericMono,
  },
  filterRow: {
    gap: 8,
    paddingBottom: 4,
  },
  filterChip: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: 'rgba(255,255,255,0.03)',
  },
  filterChipActive: {
    borderColor: '#bf955f',
    backgroundColor: 'rgba(191,149,95,0.18)',
  },
  filterChipText: {
    color: '#b9b5af',
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontFamily: numericMono,
  },
  filterChipTextActive: {
    color: '#efcc9b',
  },
  statusBox: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.1)',
    borderRadius: 12,
    paddingVertical: 18,
    paddingHorizontal: 14,
    backgroundColor: 'rgba(255,255,255,0.02)',
  },
  statusText: {
    color: '#aaa69f',
    fontSize: 14,
    fontFamily: bodySans,
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'flex-start',
    rowGap: 12,
    marginHorizontal: -4,
  },
  cardColumn: {
    width: '50%',
    paddingHorizontal: 4,
  },
  card: {
    width: '100%',
    borderRadius: 14,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    backgroundColor: '#111216',
  },
  cardImage: {
    width: '100%',
    height: 148,
  },
  cardImageFallback: {
    width: '100%',
    height: 148,
    alignItems: 'center',
    justifyContent: 'center',
  },
  fallbackInitials: {
    color: '#d8b789',
    fontFamily: displaySerif,
    fontSize: 34,
    letterSpacing: 0.8,
  },
  imageOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    height: 86,
  },
  cardBody: {
    paddingHorizontal: 10,
    paddingVertical: 10,
    gap: 8,
    minHeight: 116,
  },
  cardTitle: {
    color: '#f2ece0',
    fontFamily: displaySerif,
    fontSize: 20,
    lineHeight: 22,
    minHeight: 44,
  },
  metricsRow: {
    flexDirection: 'row',
    gap: 8,
  },
  metricBox: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.08)',
    borderRadius: 10,
    paddingVertical: 6,
    paddingHorizontal: 8,
    backgroundColor: 'rgba(0,0,0,0.22)',
  },
  metricLabel: {
    color: '#9a968f',
    fontSize: 9,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontFamily: numericMono,
  },
  metricValue: {
    color: '#f2e9d9',
    fontSize: 14,
    fontFamily: numericMono,
    marginTop: 2,
  },
  cardMeta: {
    color: '#9f9a93',
    fontSize: 11,
    fontFamily: bodySans,
  },
});
