import { PalateAxis, PalateDNA } from '@/types/domain';

export type QuizOption = { id: string; label: string; delta: Partial<Record<PalateAxis, number>> };
export type QuizQuestion = { id: string; prompt: string; options: QuizOption[] };

const zero = (): Record<PalateAxis, number> => ({ sweet: 0, bitter: 0, sour: 0, strong: 0, herbal: 0 });

export const quizQuestions: QuizQuestion[] = [
  {
    id: 'q1',
    prompt: "Pick a dessert you'd crave right now",
    options: [
      { id: 'a', label: 'Dark chocolate torte', delta: { bitter: 2, strong: 1 } },
      { id: 'b', label: 'Lemon tart', delta: { sour: 2, sweet: 1 } },
      { id: 'c', label: 'Creme brulee', delta: { sweet: 2 } },
      { id: 'd', label: 'Fresh fruit salad', delta: { sour: 1, sweet: 1, herbal: 1 } },
    ],
  },
  {
    id: 'q2',
    prompt: 'Your ideal morning drink?',
    options: [
      { id: 'a', label: 'Black espresso', delta: { bitter: 2, strong: 2 } },
      { id: 'b', label: 'Fresh orange juice', delta: { sour: 1, sweet: 1 } },
      { id: 'c', label: 'Chai latte', delta: { sweet: 1, herbal: 2 } },
      { id: 'd', label: 'Green smoothie', delta: { herbal: 2, sour: 1 } },
    ],
  },
  {
    id: 'q3',
    prompt: 'At a bar, you naturally gravitate toward...',
    options: [
      { id: 'a', label: 'Refreshing with citrus', delta: { sour: 2, sweet: 1 } },
      { id: 'b', label: 'Strong and spirit-forward', delta: { strong: 2, bitter: 1 } },
      { id: 'c', label: 'Herbaceous and complex', delta: { herbal: 2, bitter: 1 } },
      { id: 'd', label: 'Sweet and easy-drinking', delta: { sweet: 2, strong: -1 } },
    ],
  },
  {
    id: 'q4',
    prompt: 'How do you feel about bitter flavors?',
    options: [
      { id: 'a', label: 'Love them', delta: { bitter: 3 } },
      { id: 'b', label: 'Balanced bitterness', delta: { bitter: 1 } },
      { id: 'c', label: 'Just a hint', delta: { bitter: 0 } },
      { id: 'd', label: 'Not for me', delta: { bitter: -2, sweet: 1 } },
    ],
  },
  {
    id: 'q5',
    prompt: 'Your spice tolerance?',
    options: [
      { id: 'a', label: 'Bring the heat', delta: { strong: 2, herbal: 1 } },
      { id: 'b', label: 'Medium', delta: { strong: 1 } },
      { id: 'c', label: 'Mild', delta: { strong: -1, sweet: 1 } },
      { id: 'd', label: 'No spice', delta: { strong: -2, sweet: 2 } },
    ],
  },
  {
    id: 'q6',
    prompt: 'Pick a scent that appeals to you',
    options: [
      { id: 'a', label: 'Fresh herbs', delta: { herbal: 3 } },
      { id: 'b', label: 'Citrus peel', delta: { sour: 2, herbal: 1 } },
      { id: 'c', label: 'Vanilla and caramel', delta: { sweet: 2 } },
      { id: 'd', label: 'Smoky wood fire', delta: { strong: 2, bitter: 1 } },
    ],
  },
  {
    id: 'q7',
    prompt: 'Your ideal cocktail strength?',
    options: [
      { id: 'a', label: 'Light and sessionable', delta: { strong: -2, sweet: 1 } },
      { id: 'b', label: 'Medium balance', delta: { strong: 0 } },
      { id: 'c', label: 'Strong', delta: { strong: 2 } },
      { id: 'd', label: 'As strong as possible', delta: { strong: 3, bitter: 1 } },
    ],
  },
  {
    id: 'q8',
    prompt: 'If your palate were a season, it would be...',
    options: [
      { id: 'a', label: 'Spring', delta: { herbal: 1, sour: 1, sweet: 1 } },
      { id: 'b', label: 'Summer', delta: { sour: 2, sweet: 1 } },
      { id: 'c', label: 'Autumn', delta: { strong: 1, herbal: 1, bitter: 1 } },
      { id: 'd', label: 'Winter', delta: { strong: 2, bitter: 2 } },
    ],
  },
];

export function calculatePalateDNA(answerIds: string[]): PalateDNA {
  const totals = zero();

  quizQuestions.forEach((question, idx) => {
    const chosen = question.options.find((option) => option.id === answerIds[idx]);
    if (!chosen) return;
    (Object.keys(totals) as PalateAxis[]).forEach((axis) => {
      totals[axis] += chosen.delta[axis] ?? 0;
    });
  });

  return normalizeToOneToTen(totals);
}

function normalizeToOneToTen(raw: Record<PalateAxis, number>): PalateDNA {
  const values = Object.values(raw);
  const min = Math.min(...values);
  const max = Math.max(...values);

  if (max === min) {
    return { sweet: 5, bitter: 5, sour: 5, strong: 5, herbal: 5 };
  }

  const normalized = Object.fromEntries(
    (Object.keys(raw) as PalateAxis[]).map((axis) => {
      const scaled = ((raw[axis] - min) / (max - min)) * 9 + 1;
      return [axis, Math.round(scaled)];
    }),
  ) as PalateDNA;

  return normalized;
}
