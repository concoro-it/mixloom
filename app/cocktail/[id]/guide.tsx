import { useEffect, useMemo, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Image } from 'expo-image';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Circle } from 'react-native-svg';
import { ArrowLeft, CaretLeft, CaretRight, Check, Pause, Play, X } from 'phosphor-react-native';
import { useCocktailByIdQuery } from '@/features/cocktails/queries';

type GuideStep = {
  order: number;
  text: string;
};

const displaySerif = 'Georgia';
const bodySans = 'Avenir';
const numericMono = 'Menlo';

function toSteps(cocktail?: ReturnType<typeof useCocktailByIdQuery>['data'] | null): GuideStep[] {
  if (!cocktail) return [];

  if (cocktail.instructions_jsonld?.length) {
    return cocktail.instructions_jsonld
      .map((step, index) => ({
        order: step.order ?? index + 1,
        text: step.name ? `${step.name}: ${step.text}` : step.text,
      }))
      .filter((item) => item.text.trim().length > 0);
  }

  const fallback = [...(cocktail.prepare_steps ?? []), ...(cocktail.how_to_make_steps ?? []), ...(cocktail.garnish_steps ?? [])];

  return fallback
    .map((step, index) => ({ order: step.order ?? index + 1, text: step.text }))
    .filter((item) => item.text.trim().length > 0);
}

function formatTimer(sec: number) {
  const safe = Math.max(0, sec);
  const mm = String(Math.floor(safe / 60)).padStart(2, '0');
  const ss = String(safe % 60).padStart(2, '0');
  return `${mm}:${ss}`;
}

function detectStepDuration(stepText: string) {
  const text = stepText.toLowerCase();
  if (text.includes('stir')) return 30;
  if (text.includes('shake')) return 15;
  if (text.includes('rest')) return 20;
  return 0;
}

function TimerRing({ remaining, total }: { remaining: number; total: number }) {
  const size = 132;
  const stroke = 8;
  const radius = (size - stroke) / 2;
  const circumference = 2 * Math.PI * radius;
  const ratio = total <= 0 ? 0 : Math.max(0, Math.min(1, remaining / total));
  const dashOffset = circumference * (1 - ratio);

  return (
    <View style={styles.timerRingWrap}>
      <Svg width={size} height={size}>
        <Circle cx={size / 2} cy={size / 2} r={radius} stroke="rgba(255,255,255,0.14)" strokeWidth={stroke} fill="none" />
        <Circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="#e6be84"
          strokeWidth={stroke}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          rotation={-90}
          originX={size / 2}
          originY={size / 2}
        />
      </Svg>
      <View style={styles.timerRingCenter}>
        <Text style={styles.timerTime}>{formatTimer(remaining)}</Text>
        <Text style={styles.timerMeta}>Live Countdown</Text>
      </View>
    </View>
  );
}

export default function CocktailGuideScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { id } = useLocalSearchParams<{ id?: string }>();

  const cocktail = useCocktailByIdQuery(id).data;
  const steps = useMemo(() => toSteps(cocktail), [cocktail]);
  const ingredients = cocktail?.ingredients ?? [];

  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const [showChecklist, setShowChecklist] = useState(true);
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  const [isRunning, setIsRunning] = useState(false);

  const currentStep = steps[activeStepIndex];
  const timerDuration = detectStepDuration(currentStep?.text ?? '');
  const [remainingSec, setRemainingSec] = useState(timerDuration);

  useEffect(() => {
    setRemainingSec(timerDuration);
    setIsRunning(false);
  }, [timerDuration, activeStepIndex]);

  useEffect(() => {
    if (!isRunning || timerDuration <= 0) return;
    const handle = setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(handle);
  }, [isRunning, timerDuration]);

  useEffect(() => {
    setCheckedIngredients({});
    setActiveStepIndex(0);
  }, [cocktail?.id]);

  const progressBars = steps.length > 0 ? steps : [{ order: 1, text: '' }];
  const isLastStep = activeStepIndex >= steps.length - 1;

  const checkedCount = Object.values(checkedIngredients).filter(Boolean).length;

  return (
    <View style={styles.screen}>
      {cocktail?.image_url ? (
        <Image source={{ uri: cocktail.image_url }} contentFit="cover" style={StyleSheet.absoluteFillObject} />
      ) : (
        <LinearGradient colors={['#17191f', '#0a0b0d']} style={StyleSheet.absoluteFillObject} />
      )}

      <LinearGradient colors={['rgba(5,7,10,0.55)', 'rgba(6,7,9,0.92)', '#08090c']} style={StyleSheet.absoluteFillObject} />

      <View style={[styles.topArea, { paddingTop: Math.max(insets.top + 6, 18) }]}>
        <View style={styles.progressRow}>
          {progressBars.map((_, index) => (
            <View key={`bar-${index}`} style={styles.progressTrack}>
              <View
                style={[
                  styles.progressFill,
                  index < activeStepIndex ? { width: '100%' } : null,
                  index === activeStepIndex ? { width: `${steps.length ? ((activeStepIndex + 1) / steps.length) * 100 : 100}%` as `${number}%` } : null,
                ]}
              />
            </View>
          ))}
        </View>

        <View style={styles.headerRow}>
          <Pressable onPress={() => router.back()} style={styles.headerAction}>
            <X size={14} color="#b7b9be" weight="bold" />
            <Text style={styles.headerActionText}>Cancel</Text>
          </Pressable>
          <Text style={styles.headerTitle}>Guide Mode</Text>
          <Pressable onPress={() => router.push(`/cocktail/${id}`)} style={styles.headerAction}>
            <ArrowLeft size={14} color="#b7b9be" weight="bold" />
            <Text style={styles.headerActionText}>Recipe</Text>
          </Pressable>
        </View>
      </View>

      <ScrollView contentContainerStyle={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.storyCard}>
          <Text style={styles.storyEyebrow}>Step {String((currentStep?.order ?? activeStepIndex + 1)).padStart(2, '0')}</Text>
          <Text style={styles.storyText}>{currentStep?.text ?? 'No preparation step available.'}</Text>
          <Text style={styles.storySub}>{cocktail?.title ?? 'Cocktail'}</Text>
        </View>

        <View style={styles.timerCard}>
          {timerDuration > 0 ? (
            <>
              <Text style={styles.timerHeading}>Action Timer</Text>
              <TimerRing remaining={remainingSec} total={timerDuration} />

              <View style={styles.timerActionsRow}>
                <Pressable
                  style={styles.timerBtn}
                  onPress={() => {
                    if (remainingSec === 0) setRemainingSec(timerDuration);
                    setIsRunning((prev) => !prev);
                  }}
                >
                  {isRunning ? <Pause size={14} color="#0d1015" weight="fill" /> : <Play size={14} color="#0d1015" weight="fill" />}
                  <Text style={styles.timerBtnText}>{isRunning ? 'Pause' : remainingSec === 0 ? 'Restart' : 'Start Stir'}</Text>
                </Pressable>

                <Pressable
                  style={styles.timerGhostBtn}
                  onPress={() => {
                    setIsRunning(false);
                    setRemainingSec(timerDuration);
                  }}
                >
                  <Text style={styles.timerGhostBtnText}>Reset</Text>
                </Pressable>
              </View>
            </>
          ) : (
            <View style={styles.noTimerWrap}>
              <Text style={styles.noTimerTitle}>No timer for this step</Text>
              <Text style={styles.noTimerBody}>Continue when your prep feels right. Next step is one tap away.</Text>
            </View>
          )}
        </View>

        <View style={styles.checklistBlock}>
          <Pressable style={styles.checklistHeader} onPress={() => setShowChecklist((prev) => !prev)}>
            <Text style={styles.checklistTitle}>Mise en Place</Text>
            <Text style={styles.checklistMeta}>
              {checkedCount}/{ingredients.length} ready
            </Text>
          </Pressable>

          {showChecklist ? (
            <View style={styles.checklistBody}>
              {ingredients.map((ingredient, index) => (
                <Pressable
                  key={`${ingredient.name}-${index}`}
                  style={styles.checkRow}
                  onPress={() => {
                    setCheckedIngredients((prev) => ({ ...prev, [index]: !prev[index] }));
                  }}
                >
                  <View style={[styles.checkbox, checkedIngredients[index] ? styles.checkboxActive : null]}>
                    {checkedIngredients[index] ? <Check size={12} color="#080a0f" weight="bold" /> : null}
                  </View>
                  <Text numberOfLines={1} style={[styles.checkName, checkedIngredients[index] ? styles.checkDone : null]}>
                    {ingredient.name}
                  </Text>
                  <Text style={styles.checkAmount}>{ingredient.amount ?? '-'}</Text>
                </Pressable>
              ))}
            </View>
          ) : null}
        </View>
      </ScrollView>

      <View style={[styles.footer, { paddingBottom: Math.max(insets.bottom + 8, 16) }]}>
        <View style={styles.navRow}>
          <Pressable
            style={[styles.navBtn, activeStepIndex === 0 ? styles.navBtnDisabled : null]}
            disabled={activeStepIndex === 0}
            onPress={() => setActiveStepIndex((prev) => Math.max(0, prev - 1))}
          >
            <CaretLeft size={16} color="#b3b5bb" weight="bold" />
            <Text style={styles.navBtnText}>Prev</Text>
          </Pressable>

          {!isLastStep ? (
            <Pressable
              style={styles.nextBtn}
              onPress={() => {
                setIsRunning(false);
                setActiveStepIndex((prev) => Math.min(steps.length - 1, prev + 1));
              }}
            >
              <Text style={styles.nextBtnText}>Next Step</Text>
              <CaretRight size={16} color="#0b0d12" weight="bold" />
            </Pressable>
          ) : (
            <Pressable style={styles.finishBtn} onPress={() => router.back()}>
              <Text style={styles.finishBtnText}>Finish Preparation</Text>
            </Pressable>
          )}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: '#07080b',
  },
  topArea: {
    paddingHorizontal: 14,
    gap: 12,
  },
  progressRow: {
    flexDirection: 'row',
    gap: 4,
  },
  progressTrack: {
    flex: 1,
    height: 3,
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.18)',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    width: '0%',
    backgroundColor: '#f0c78b',
  },
  headerRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  headerAction: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  headerActionText: {
    color: '#babcc2',
    fontFamily: numericMono,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  headerTitle: {
    color: '#ece7df',
    fontFamily: numericMono,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1.4,
  },
  content: {
    paddingHorizontal: 16,
    paddingTop: 18,
    paddingBottom: 180,
    gap: 14,
  },
  storyCard: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    borderRadius: 20,
    backgroundColor: 'rgba(9,10,14,0.72)',
    paddingHorizontal: 16,
    paddingVertical: 18,
    minHeight: 170,
    justifyContent: 'space-between',
  },
  storyEyebrow: {
    color: '#e5bf85',
    fontFamily: numericMono,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1.3,
    marginBottom: 10,
  },
  storyText: {
    color: '#f0ece5',
    fontFamily: displaySerif,
    fontSize: 31,
    lineHeight: 36,
    letterSpacing: -0.4,
  },
  storySub: {
    color: '#a9acb3',
    fontFamily: bodySans,
    fontSize: 12,
    marginTop: 10,
  },
  timerCard: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    borderRadius: 20,
    backgroundColor: 'rgba(8,9,13,0.78)',
    paddingVertical: 16,
    paddingHorizontal: 14,
    alignItems: 'center',
    gap: 10,
  },
  timerHeading: {
    color: '#d5d8de',
    fontFamily: numericMono,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  timerRingWrap: {
    width: 132,
    height: 132,
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerRingCenter: {
    position: 'absolute',
    alignItems: 'center',
    justifyContent: 'center',
  },
  timerTime: {
    color: '#f4eee3',
    fontFamily: numericMono,
    fontSize: 28,
    letterSpacing: 1,
  },
  timerMeta: {
    color: '#9ea1a8',
    fontFamily: bodySans,
    fontSize: 10,
  },
  timerActionsRow: {
    flexDirection: 'row',
    gap: 8,
    width: '100%',
  },
  timerBtn: {
    flex: 1,
    borderRadius: 12,
    backgroundColor: '#e7bf84',
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  timerBtnText: {
    color: '#0d1015',
    fontFamily: numericMono,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  timerGhostBtn: {
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
    minWidth: 92,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  timerGhostBtnText: {
    color: '#b8bbc2',
    fontFamily: numericMono,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1.1,
  },
  noTimerWrap: {
    alignItems: 'center',
    gap: 6,
    paddingVertical: 8,
  },
  noTimerTitle: {
    color: '#f0ece5',
    fontFamily: displaySerif,
    fontSize: 22,
  },
  noTimerBody: {
    color: '#a5a8af',
    fontFamily: bodySans,
    fontSize: 12,
    textAlign: 'center',
    maxWidth: 260,
  },
  checklistBlock: {
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.12)',
    borderRadius: 20,
    backgroundColor: 'rgba(9,10,13,0.76)',
    overflow: 'hidden',
  },
  checklistHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 14,
    paddingVertical: 13,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(255,255,255,0.08)',
  },
  checklistTitle: {
    color: '#e5e0d6',
    fontFamily: numericMono,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1.2,
  },
  checklistMeta: {
    color: '#ddb77f',
    fontFamily: numericMono,
    fontSize: 10,
  },
  checklistBody: {
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 8,
  },
  checkRow: {
    minHeight: 42,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.09)',
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.02)',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingHorizontal: 10,
  },
  checkbox: {
    width: 18,
    height: 18,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.35)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  checkboxActive: {
    backgroundColor: '#e4bc83',
    borderColor: '#e4bc83',
  },
  checkName: {
    flex: 1,
    color: '#ece7df',
    fontFamily: bodySans,
    fontSize: 14,
  },
  checkDone: {
    color: '#9699a2',
    textDecorationLine: 'line-through',
  },
  checkAmount: {
    color: '#a5a8af',
    fontFamily: numericMono,
    fontSize: 11,
  },
  footer: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    paddingHorizontal: 16,
    paddingTop: 10,
    backgroundColor: 'rgba(7,8,11,0.88)',
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.08)',
  },
  navRow: {
    flexDirection: 'row',
    gap: 8,
  },
  navBtn: {
    width: 96,
    minHeight: 46,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.14)',
    borderRadius: 14,
    backgroundColor: 'rgba(255,255,255,0.02)',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 6,
  },
  navBtnDisabled: {
    opacity: 0.4,
  },
  navBtnText: {
    color: '#b3b5bb',
    fontFamily: numericMono,
    fontSize: 10,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  nextBtn: {
    flex: 1,
    minHeight: 46,
    borderRadius: 14,
    backgroundColor: '#e7bf84',
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
  nextBtnText: {
    color: '#090c12',
    fontFamily: numericMono,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  finishBtn: {
    flex: 1,
    minHeight: 46,
    borderRadius: 14,
    backgroundColor: '#f3f2ef',
    alignItems: 'center',
    justifyContent: 'center',
  },
  finishBtnText: {
    color: '#090c12',
    fontFamily: numericMono,
    fontSize: 11,
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
});
