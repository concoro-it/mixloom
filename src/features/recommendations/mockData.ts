import { Cocktail, Challenge } from '@/types/domain';

export const mockChallenges: Challenge[] = [
  {
    id: 'daily-negroni',
    title: 'Bitter Explorer Daily',
    description: 'Check in one bitter-forward cocktail today',
    xp_reward: 75,
    type: 'daily',
  },
];

export const mockCocktails: Cocktail[] = [
  {
    id: '1',
    title: 'Negroni',
    description: 'Bitter, aromatic, spirit-forward classic.',
    taste_profile: 3,
    strength: 8,
    calories: 190,
    ingredients: [{ name: 'Gin' }, { name: 'Campari' }, { name: 'Sweet Vermouth' }],
  },
  {
    id: '2',
    title: 'Daiquiri',
    description: 'Citrus bright, crisp rum sour.',
    taste_profile: 5,
    strength: 6,
    calories: 160,
    ingredients: [{ name: 'White Rum' }, { name: 'Lime Juice' }, { name: 'Sugar' }],
  },
  {
    id: '3',
    title: 'Whiskey Sour',
    description: 'Balanced sweet-sour with oak warmth.',
    taste_profile: 6,
    strength: 7,
    calories: 180,
    ingredients: [{ name: 'Bourbon' }, { name: 'Lemon Juice' }, { name: 'Simple Syrup' }],
  },
];
