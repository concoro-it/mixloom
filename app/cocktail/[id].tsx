import { useCallback, useMemo, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { ArrowLeft, CaretRight, X } from 'phosphor-react-native';
import { colors, typography } from '@/theme/tokens';
import { useCocktailByIdQuery } from '@/features/cocktails/queries';
import { supabase } from '@/lib/supabase';

type CardLink = {
  title: string;
  summary?: string | null;
  path?: string;
};

function toScore(value: unknown): number {
  const raw = String(value ?? '').trim();
  const firstNumber = raw.match(/-?\d+(?:\.\d+)?/);
  if (!firstNumber) return 0;
  const parsed = Number(firstNumber[0]);
  return Number.isFinite(parsed) ? parsed : 0;
}

function clampScore(value: number): number {
  if (!Number.isFinite(value)) return 0;
  return Math.max(0, Math.min(10, value));
}

function formatTotalTime(value?: string): string {
  if (!value) return '-';
  if (!value.startsWith('P')) return value;

  const match = value.match(/^(?:P)(?:(\d+)D)?(?:T(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?)?$/);
  if (!match) return value;

  const days = Number(match[1] ?? 0);
  const hours = Number(match[2] ?? 0);
  const minutes = Number(match[3] ?? 0);
  const seconds = Number(match[4] ?? 0);

  const totalMinutes = days * 24 * 60 + hours * 60 + minutes + (seconds > 0 ? Math.ceil(seconds / 60) : 0);
  if (totalMinutes <= 0) return '<1 min';
  return `${totalMinutes} min${totalMinutes > 1 ? 's' : ''}`;
}

function toInlineValue(list?: Array<{ text: string }>): string {
  if (!list?.length) return '-';
  const cleaned = list.map((item) => item.text.trim()).filter((item) => item.length > 0);
  return cleaned.length ? cleaned.join(' • ') : '-';
}

function recipeIdFromPath(path?: string) {
  if (!path) return null;
  const match = path.match(/\/cocktails\/recipe\/(\d+)\//);
  return match?.[1] ?? null;
}

function ScalePressable({
  onPress,
  style,
  disabled,
  children,
}: {
  onPress: () => void;
  style?: object;
  disabled?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      style={({ pressed }) => [
        style,
        pressed && !disabled ? { transform: [{ scale: 0.97 }], opacity: 0.92 } : null,
        disabled ? { opacity: 0.45 } : null,
      ]}
    >
      {children}
    </Pressable>
  );
}

function SectionTitle({ children }: { children: string }) {
  return <Text style={styles.sectionLabel}>{children}</Text>;
}

function MetricSlider({
  label,
  value,
  leftLabel,
  rightLabel,
}: {
  label: string;
  value: number;
  leftLabel: string;
  rightLabel: string;
}) {
  const score = clampScore(value);
  const progressPercent = (score / 10) * 100;
  const progress = `${progressPercent}%` as `${number}%`;

  return (
    <View style={styles.metricWrap}>
      <View style={styles.metricHeader}>
        <Text style={styles.metricLabel}>{label}</Text>
        <Text style={styles.metricValue}>
          {Math.round(score)}
          <Text style={styles.metricUnit}>/10</Text>
        </Text>
      </View>
      <View style={styles.metricTrack}>
        <View style={[styles.metricFill, { width: progress }]} />
        <View style={[styles.metricThumb, { left: progress }]} />
      </View>
      <View style={styles.metricLegend}>
        <Text style={[styles.metricLegendText, styles.metricLegendLeft]}>{leftLabel}</Text>
        <Text style={[styles.metricLegendText, styles.metricLegendCenter]}>Medium</Text>
        <Text style={[styles.metricLegendText, styles.metricLegendRight]}>{rightLabel}</Text>
      </View>
    </View>
  );
}

function RelatedCard({ item, onPress }: { item: CardLink; onPress: () => void }) {
  return (
    <ScalePressable onPress={onPress} style={styles.relatedCard}>
      <View style={styles.relatedTopRow}>
        <Text style={styles.relatedTitle}>{item.title}</Text>
        <CaretRight size={14} color="#8d8d8d" />
      </View>
      {item.summary ? <Text style={styles.relatedSummary}>{item.summary}</Text> : null}
    </ScalePressable>
  );
}

function NavButton({
  label,
  title,
  disabled,
  onPress,
}: {
  label: string;
  title?: string;
  disabled?: boolean;
  onPress: () => void;
}) {
  return (
    <ScalePressable onPress={onPress} disabled={disabled} style={styles.navButton}>
      <Text style={styles.navButtonLabel}>{label}</Text>
      <Text numberOfLines={1} style={styles.navButtonTitle}>
        {title ?? '-'}
      </Text>
    </ScalePressable>
  );
}

export default function CocktailDetailScreen() {
  const router = useRouter();
  const { id } = useLocalSearchParams<{ id?: string }>();
  const cocktail = useCocktailByIdQuery(id).data;

  const [resolvingPath, setResolvingPath] = useState<string | null>(null);

  const ingredients = cocktail?.ingredients ?? [];
  const strength = clampScore(toScore(cocktail?.strength));
  const taste = clampScore(toScore(cocktail?.taste_profile));
  const reviewText = cocktail?.review ?? cocktail?.description ?? 'No review available yet.';
  const subtitleBadges = cocktail?.keywords?.filter((item) => item.trim().length > 0) ?? [];

  const preparationSteps = useMemo(() => {
    if (cocktail?.instructions_jsonld?.length) {
      return cocktail.instructions_jsonld.map((step, index) => ({
        order: step.order ?? index + 1,
        text: step.name ? `${step.name}: ${step.text}` : step.text,
      }));
    }

    const all = [
      ...(cocktail?.prepare_steps ?? []),
      ...(cocktail?.how_to_make_steps ?? []),
      ...(cocktail?.garnish_steps ?? []),
    ];

    return all.map((step, index) => ({ order: step.order ?? index + 1, text: step.text }));
  }, [cocktail]);

  const relatedCards = useMemo(() => {
    const seen = new Set<string>();
    return (cocktail?.related ?? [])
      .filter((item) => item.path && item.title && item.path.includes('/cocktails/recipe/'))
      .filter((item) => {
        if (!item.path || seen.has(item.path)) return false;
        seen.add(item.path);
        return true;
      })
      .slice(0, 8)
      .map((item) => ({
        title: item.title ?? 'Untitled',
        summary: item.summary,
        path: item.path,
      }));
  }, [cocktail?.related]);

  const goToRecipeByPath = useCallback(
    async (path?: string) => {
      const recipeId = recipeIdFromPath(path);
      if (!recipeId) return;

      try {
        setResolvingPath(path ?? null);
        const { data, error } = await supabase.from('cocktails').select('id').eq('recipe_id', recipeId).maybeSingle();
        if (error || !data?.id) {
          Alert.alert('Unavailable', 'This cocktail is not in your local database yet.');
          return;
        }

        router.push(`/cocktail/${data.id}`);
      } finally {
        setResolvingPath(null);
      }
    },
    [router]
  );

  const title = cocktail?.title ?? 'Cocktail';
  const preparationTime = formatTotalTime(cocktail?.total_time);

  return (
    <View style={styles.screen}>
      <ScrollView contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>
        <View style={styles.hero}>
          {cocktail?.image_url ? (
            <Image source={{ uri: cocktail.image_url }} style={styles.heroImage} contentFit="cover" />
          ) : (
            <View style={styles.heroFallback} />
          )}

          <LinearGradient colors={['rgba(15,15,15,0.12)', 'rgba(15,15,15,1)']} style={styles.heroBottomOverlay} />

          <View style={styles.headerWrap}>
            <LinearGradient colors={['rgba(15,15,15,0.95)', 'rgba(15,15,15,0)']} style={styles.headerGradient} />
            <View style={styles.headerRow}>
              <ScalePressable onPress={() => router.back()} style={styles.iconAction}>
                <ArrowLeft size={16} color="#a0a0a0" />
                <Text style={styles.navText}>Back</Text>
              </ScalePressable>

              <ScalePressable onPress={() => router.back()} style={styles.iconAction}>
                <X size={16} color="#a0a0a0" />
                <Text style={styles.navText}>Close</Text>
              </ScalePressable>
            </View>
          </View>
        </View>

        <View style={styles.content}>
          <Text style={styles.title}>{title}</Text>
          <View style={styles.badgesWrap}>
            {subtitleBadges.length > 0 ? (
              subtitleBadges.map((keyword, index) => (
                <View key={`${keyword}-${index}`} style={styles.badge}>
                  <Text style={styles.badgeText}>{keyword}</Text>
                </View>
              ))
            ) : (
              <Text style={styles.subtitle}>No keywords</Text>
            )}
          </View>

          <Text style={styles.textBlock}>{reviewText}</Text>

          <View style={styles.blockSection}>
            <MetricSlider label="Strength" value={strength} leftLabel="No alcohol" rightLabel="Boozy" />
            <MetricSlider label="Taste" value={taste} leftLabel="Sweet" rightLabel="Dry/Sour" />
          </View>

          {ingredients.length > 0 ? (
            <View style={styles.blockSection}>
              <SectionTitle>Ingredients</SectionTitle>
              {ingredients.map((ingredient, index) => (
                <View
                  key={`${ingredient.name}-${index}`}
                  style={[styles.ingredientItem, index === ingredients.length - 1 ? styles.lastIngredientItem : null]}
                >
                  <Text style={styles.ingredientName}>{ingredient.name}</Text>
                  <Text style={styles.ingredientAmount}>{ingredient.amount ?? '-'}</Text>
                </View>
              ))}
            </View>
          ) : null}

          {preparationSteps.length > 0 ? (
            <View style={styles.blockSection}>
              <View style={styles.preparationHeader}>
                <SectionTitle>Preparation</SectionTitle>
                <Text style={styles.preparationTime}>{preparationTime}</Text>
              </View>
              {preparationSteps.map((step, index) => (
                <View key={`${step.text}-${index}`} style={styles.prepStep}>
                  <Text style={styles.stepNum}>{String(step.order ?? index + 1).padStart(2, '0')}</Text>
                  <Text style={styles.stepDesc}>{step.text}</Text>
                </View>
              ))}
              <ScalePressable
                onPress={() => router.push(`/cocktail/${id}/guide`)}
                style={styles.guideButton}
              >
                <Text style={styles.guideButtonText}>Guide me</Text>
              </ScalePressable>
            </View>
          ) : null}

          {cocktail?.history ? (
            <View style={styles.blockSection}>
              <SectionTitle>History</SectionTitle>
              <Text style={styles.longText}>{cocktail.history}</Text>
            </View>
          ) : null}

          <View style={styles.blockSection}>
            <View style={styles.metaGrid}>
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>Glassware</Text>
                <Text style={styles.metaValue}>{cocktail?.glass ?? '-'}</Text>
              </View>
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>Alcohol Content</Text>
                <Text style={styles.metaValue}>{toInlineValue(cocktail?.alcohol_content)}</Text>
              </View>
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>Energy</Text>
                <Text style={styles.metaValue}>{cocktail?.calories ? `${cocktail.calories} kcal` : '-'}</Text>
              </View>
              <View style={styles.metaItem}>
                <Text style={styles.metaLabel}>Allergens</Text>
                <Text style={styles.metaValue}>{toInlineValue(cocktail?.allergens)}</Text>
              </View>
            </View>
          </View>

          {relatedCards.length > 0 ? (
            <View style={styles.blockSection}>
              <SectionTitle>Related</SectionTitle>
              <View style={styles.relatedGrid}>
                {relatedCards.map((item) => (
                  <RelatedCard
                    key={item.path ?? item.title}
                    item={item}
                    onPress={() => {
                      void goToRecipeByPath(item.path);
                    }}
                  />
                ))}
              </View>
            </View>
          ) : null}

          <View style={styles.navButtonsRow}>
            <NavButton
              label="Previous"
              title={cocktail?.previous_cocktail?.title}
              disabled={!cocktail?.previous_cocktail?.path || resolvingPath === cocktail?.previous_cocktail?.path}
              onPress={() => {
                void goToRecipeByPath(cocktail?.previous_cocktail?.path);
              }}
            />
            <NavButton
              label="Next"
              title={cocktail?.next_cocktail?.title}
              disabled={!cocktail?.next_cocktail?.path || resolvingPath === cocktail?.next_cocktail?.path}
              onPress={() => {
                void goToRecipeByPath(cocktail?.next_cocktail?.path);
              }}
            />
          </View>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#050505',
  },
  scrollContent: {
    paddingBottom: 84,
  },
  hero: {
    position: 'relative',
    height: 430,
    width: '100%',
    overflow: 'hidden',
    backgroundColor: '#161616',
  },
  heroImage: {
    width: '100%',
    height: '100%',
  },
  heroFallback: {
    flex: 1,
    backgroundColor: '#1c1c1c',
  },
  heroBottomOverlay: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '62%',
  },
  headerWrap: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: 112,
    paddingTop: 54,
    paddingHorizontal: 22,
    zIndex: 10,
  },
  headerGradient: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  iconAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  navText: {
    color: '#8a8a8a',
    fontSize: 10,
    letterSpacing: 1.6,
    textTransform: 'uppercase',
    fontFamily: typography.body.fontFamily,
  },
  content: {
    marginTop: -44,
    paddingHorizontal: 24,
    zIndex: 2,
  },
  title: {
    color: colors.textPrimary,
    fontSize: 30,
    letterSpacing: -0.55,
    fontWeight: '400',
    marginBottom: 6,
    fontFamily: typography.body.fontFamily,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 12,
    marginBottom: 18,
    letterSpacing: 0.2,
    fontFamily: typography.body.fontFamily,
  },
  badgesWrap: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 18,
  },
  badge: {
    borderRadius: 999,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.16)',
    backgroundColor: '#141414',
    paddingHorizontal: 10,
    paddingVertical: 5,
  },
  badgeText: {
    color: colors.textSecondary,
    fontSize: 11,
    fontFamily: typography.section.fontFamily,
    textTransform: 'lowercase',
    letterSpacing: 0.5,
  },
  sectionLabel: {
    color: colors.textTertiary,
    fontSize: 10,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 16,
    fontFamily: typography.section.fontFamily,
  },
  textBlock: {
    marginBottom: 30,
    fontSize: 15,
    lineHeight: 24,
    color: '#d0d0d0',
    fontFamily: typography.body.fontFamily,
  },
  blockSection: {
    marginBottom: 40,
  },
  metricWrap: {
    marginBottom: 18,
  },
  metricHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: 8,
  },
  metricLabel: {
    color: colors.textSecondary,
    fontSize: 10,
    letterSpacing: 1.1,
    textTransform: 'uppercase',
    fontFamily: typography.section.fontFamily,
  },
  metricValue: {
    color: colors.textPrimary,
    fontSize: 16,
    fontFamily: typography.numeric.fontFamily,
  },
  metricUnit: {
    color: colors.textSecondary,
    fontSize: 12,
    fontFamily: typography.body.fontFamily,
  },
  metricTrack: {
    position: 'relative',
    height: 2,
    backgroundColor: 'rgba(255,255,255,0.17)',
    borderRadius: 999,
    marginBottom: 6,
  },
  metricFill: {
    height: 2,
    backgroundColor: '#ffffff',
    borderRadius: 999,
  },
  metricThumb: {
    position: 'absolute',
    top: -4,
    width: 10,
    height: 10,
    marginLeft: -5,
    borderRadius: 999,
    backgroundColor: '#ffffff',
    shadowColor: '#ffffff',
    shadowOpacity: 0.25,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 0 },
  },
  metricLegend: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  metricLegendText: {
    color: colors.textSecondary,
    fontSize: 8,
    textTransform: 'uppercase',
    letterSpacing: 1,
    fontFamily: typography.section.fontFamily,
  },
  metricLegendLeft: {
    flex: 1,
    textAlign: 'left',
  },
  metricLegendCenter: {
    flex: 1,
    textAlign: 'center',
  },
  metricLegendRight: {
    flex: 1,
    textAlign: 'right',
  },
  longText: {
    color: '#d0d0d0',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 10,
    fontFamily: typography.body.fontFamily,
  },
  ingredientItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 9,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.06)',
    gap: 12,
  },
  lastIngredientItem: {
    borderBottomWidth: 0,
  },
  ingredientName: {
    color: colors.textPrimary,
    fontSize: 14,
    flex: 1,
    fontFamily: typography.body.fontFamily,
  },
  ingredientAmount: {
    color: colors.textSecondary,
    fontSize: 12,
    fontFamily: typography.numeric.fontFamily,
  },
  prepStep: {
    flexDirection: 'row',
    gap: 14,
    marginBottom: 18,
  },
  preparationHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 2,
  },
  preparationTime: {
    color: colors.textTertiary,
    fontSize: 10,
    letterSpacing: 2,
    textTransform: 'uppercase',
    marginBottom: 16,
    fontFamily: typography.section.fontFamily,
  },
  stepNum: {
    color: colors.textTertiary,
    fontSize: 10,
    letterSpacing: 1,
    paddingTop: 3,
    fontFamily: typography.numeric.fontFamily,
  },
  stepDesc: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 14,
    lineHeight: 22,
    fontFamily: typography.body.fontFamily,
  },
  guideButton: {
    marginTop: 6,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.22)',
    backgroundColor: '#181818',
    paddingVertical: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  guideButtonText: {
    color: '#ffffff',
    fontSize: 13,
    letterSpacing: 0.4,
    fontFamily: typography.body.fontFamily,
  },
  navButtonsRow: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 4,
    marginBottom: 16,
  },
  navButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    backgroundColor: '#141414',
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 12,
  },
  navButtonLabel: {
    color: '#8d8d8d',
    textTransform: 'uppercase',
    letterSpacing: 1.2,
    fontSize: 10,
    marginBottom: 5,
    fontFamily: typography.section.fontFamily,
  },
  navButtonTitle: {
    color: colors.textPrimary,
    fontSize: 13,
    fontFamily: typography.body.fontFamily,
  },
  relatedGrid: {
    gap: 10,
  },
  relatedCard: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.10)',
    borderRadius: 12,
    backgroundColor: '#131313',
    padding: 12,
  },
  relatedTopRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 4,
    gap: 8,
  },
  relatedTitle: {
    flex: 1,
    color: colors.textPrimary,
    fontSize: 14,
    fontFamily: typography.body.fontFamily,
  },
  relatedSummary: {
    color: colors.textSecondary,
    fontSize: 12,
    lineHeight: 18,
    fontFamily: typography.body.fontFamily,
  },
  metaGrid: {
    gap: 16,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.06)',
    paddingTop: 16,
  },
  metaItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    gap: 12,
  },
  metaLabel: {
    color: colors.textSecondary,
    fontSize: 12,
    fontFamily: typography.body.fontFamily,
  },
  metaValue: {
    color: colors.textPrimary,
    fontSize: 12,
    maxWidth: '62%',
    textAlign: 'right',
    fontFamily: typography.numeric.fontFamily,
  },
});
