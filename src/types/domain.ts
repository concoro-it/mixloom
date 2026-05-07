export type PalateAxis = 'sweet' | 'bitter' | 'sour' | 'strong' | 'herbal';

export type PalateDNA = Record<PalateAxis, number>;

export interface Cocktail {
  id: string | number;
  recipe_id?: string;
  title: string;
  url?: string;
  description?: string;
  review?: string;
  history?: string;
  published_at?: string;
  total_time?: string;
  image_url?: string;
  gallery?: Array<{ order?: number; image_url?: string; thumb_url?: string }>;
  taste_profile?: number | string;
  strength?: number | string;
  calories?: number;
  glass?: string;
  keywords?: string[];
  aggregate_rating?: {
    best_rating?: string | number;
    worst_rating?: string | number;
    rating_value?: string | number;
    rating_count?: number;
  };
  created_at?: string;
  updated_at?: string;
  ingredients: Array<{ name: string; amount?: string }>;
  prepare_steps?: Array<{ order?: number; text: string }>;
  how_to_make_steps?: Array<{ order?: number; text: string }>;
  garnish_steps?: Array<{ order?: number; text: string }>;
  instructions_jsonld?: Array<{ order?: number; name?: string; text: string }>;
  allergens?: Array<{ order?: number; text: string }>;
  alcohol_content?: Array<{ order?: number; text: string }>;
  previous_cocktail?: { path?: string; title?: string };
  next_cocktail?: { path?: string; title?: string };
  related?: Array<{ order?: number; path?: string; title?: string; summary?: string | null }>;
  comments?: string | null;
  source?: string | null;
  raw_data?: unknown;
}

export interface Challenge {
  id: string;
  title: string;
  description?: string;
  xp_reward: number;
  type: 'daily' | 'weekly' | 'monthly' | 'seasonal' | 'community';
}

export interface CheckinDraft {
  cocktailId?: string;
  rating?: number;
  photoUrl?: string;
  note?: string;
  madeAtHome?: boolean;
  flavorTags: string[];
}
