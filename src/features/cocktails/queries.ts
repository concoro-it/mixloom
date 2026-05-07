import { useQuery } from '@tanstack/react-query';
import { supabase } from '@/lib/supabase';
import { Cocktail } from '@/types/domain';

type CocktailRow = Record<string, unknown> & {
  id: number | string;
  title: string;
};

function parseJSONMaybe<T>(value: unknown, fallback: T): T {
  if (value == null) return fallback;
  if (typeof value === 'string') {
    try {
      return JSON.parse(value) as T;
    } catch {
      return fallback;
    }
  }
  return value as T;
}

function toNumber(value: unknown): number | undefined {
  if (typeof value === 'number' && Number.isFinite(value)) return value;
  if (typeof value === 'string') {
    const parsed = Number(String(value).replace(/[^\d.-]/g, ''));
    return Number.isFinite(parsed) ? parsed : undefined;
  }
  return undefined;
}

function toTextSteps(value: unknown): Array<{ order?: number; text: string }> {
  const raw = parseJSONMaybe<unknown[]>(value, []);
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is Record<string, unknown> => Boolean(item) && typeof item === 'object')
    .map((item) => ({
      order: toNumber(item.order),
      text: typeof item.text === 'string' ? item.text : '',
    }))
    .filter((item) => item.text.length > 0);
}

function toIngredients(value: unknown): Array<{ name: string; amount?: string }> {
  const raw = parseJSONMaybe<Array<{ amount?: unknown; ingredient?: unknown; name?: unknown }>>(value, []);
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((item): item is { amount?: unknown; ingredient?: unknown; name?: unknown } => Boolean(item) && typeof item === 'object')
    .map((item) => {
      const baseName = typeof item.ingredient === 'string' ? item.ingredient : typeof item.name === 'string' ? item.name : 'Ingredient';
      const cleanedName = baseName.split('\n')[0]?.trim() || 'Ingredient';
      return {
        name: cleanedName,
        amount: typeof item.amount === 'string' ? item.amount : undefined,
      };
    });
}

function toTextList(value: unknown): Array<{ order?: number; text: string }> {
  return toTextSteps(value);
}

function toCocktail(row: CocktailRow): Cocktail {
  const instructionsRaw = parseJSONMaybe<Array<{ order?: unknown; text?: unknown; name?: unknown }>>(row.instructions_jsonld, []);
  const galleryRaw = parseJSONMaybe<Array<{ order?: unknown; image_url?: unknown; thumb_url?: unknown }>>(row.gallery, []);
  const relatedRaw = parseJSONMaybe<Array<{ order?: unknown; path?: unknown; title?: unknown; summary?: unknown }>>(row.related, []);
  const ratingRaw = parseJSONMaybe<Record<string, unknown> | null>(row.aggregate_rating, null);
  const previousRaw = parseJSONMaybe<Record<string, unknown> | null>(row.previous_cocktail, null);
  const nextRaw = parseJSONMaybe<Record<string, unknown> | null>(row.next_cocktail, null);
  const keywordsRaw = parseJSONMaybe<unknown[]>(row.keywords, []);

  return {
    id: row.id,
    recipe_id: typeof row.recipe_id === 'string' ? row.recipe_id : undefined,
    title: row.title,
    url: typeof row.url === 'string' ? row.url : undefined,
    description: typeof row.description === 'string' ? row.description : undefined,
    review: typeof row.review === 'string' ? row.review : undefined,
    history: typeof row.history === 'string' ? row.history : undefined,
    published_at: typeof row.published_at === 'string' ? row.published_at : undefined,
    total_time: typeof row.total_time === 'string' ? row.total_time : undefined,
    image_url: typeof row.image_url === 'string' ? row.image_url : undefined,
    gallery: Array.isArray(galleryRaw)
      ? galleryRaw
          .filter((item) => Boolean(item) && typeof item === 'object')
          .map((item) => ({
            order: toNumber(item.order),
            image_url: typeof item.image_url === 'string' ? item.image_url : undefined,
            thumb_url: typeof item.thumb_url === 'string' ? item.thumb_url : undefined,
          }))
      : [],
    taste_profile: (typeof row.taste_profile === 'string' || typeof row.taste_profile === 'number') ? row.taste_profile : undefined,
    strength: (typeof row.strength === 'string' || typeof row.strength === 'number') ? row.strength : undefined,
    calories: toNumber(row.calories),
    glass: typeof row.glass === 'string' ? row.glass : undefined,
    keywords: Array.isArray(keywordsRaw) ? keywordsRaw.filter((item): item is string => typeof item === 'string') : [],
    aggregate_rating: ratingRaw
      ? {
          best_rating: ratingRaw.best_rating as string | number | undefined,
          worst_rating: ratingRaw.worst_rating as string | number | undefined,
          rating_value: ratingRaw.rating_value as string | number | undefined,
          rating_count: toNumber(ratingRaw.rating_count),
        }
      : undefined,
    created_at: typeof row.created_at === 'string' ? row.created_at : undefined,
    updated_at: typeof row.updated_at === 'string' ? row.updated_at : undefined,
    ingredients: toIngredients(row.ingredients),
    prepare_steps: toTextSteps(row.prepare_steps),
    how_to_make_steps: toTextSteps(row.how_to_make_steps),
    garnish_steps: toTextSteps(row.garnish_steps),
    instructions_jsonld: Array.isArray(instructionsRaw)
      ? instructionsRaw
          .filter((item) => Boolean(item) && typeof item === 'object')
          .map((item) => ({
            order: toNumber(item.order),
            name: typeof item.name === 'string' ? item.name : undefined,
            text: typeof item.text === 'string' ? item.text : '',
          }))
          .filter((item) => item.text.length > 0)
      : [],
    allergens: toTextList(row.allergens),
    alcohol_content: toTextList(row.alcohol_content),
    previous_cocktail: previousRaw
      ? {
          path: typeof previousRaw.path === 'string' ? previousRaw.path : undefined,
          title: typeof previousRaw.title === 'string' ? previousRaw.title : undefined,
        }
      : undefined,
    next_cocktail: nextRaw
      ? {
          path: typeof nextRaw.path === 'string' ? nextRaw.path : undefined,
          title: typeof nextRaw.title === 'string' ? nextRaw.title : undefined,
        }
      : undefined,
    related: Array.isArray(relatedRaw)
      ? relatedRaw
          .filter((item) => Boolean(item) && typeof item === 'object')
          .map((item) => ({
            order: toNumber(item.order),
            path: typeof item.path === 'string' ? item.path : undefined,
            title: typeof item.title === 'string' ? item.title : undefined,
            summary: typeof item.summary === 'string' || item.summary === null ? item.summary : undefined,
          }))
      : [],
    comments: typeof row.comments === 'string' || row.comments === null ? row.comments : undefined,
    source: typeof row.source === 'string' || row.source === null ? row.source : undefined,
    raw_data: row.raw_data,
  };
}

export function useCocktailsQuery(limit = 50) {
  return useQuery({
    queryKey: ['cocktails', limit],
    queryFn: async () => {
      const { data, error } = await supabase.from('cocktails').select('*').order('id', { ascending: true }).limit(limit);
      if (error) throw error;
      return (data ?? []).map((row) => toCocktail(row as CocktailRow));
    },
  });
}

export function useCocktailByIdQuery(id?: string) {
  return useQuery({
    queryKey: ['cocktail', id],
    enabled: Boolean(id),
    queryFn: async () => {
      const parsedId = id && /^\d+$/.test(id) ? Number(id) : id;
      const { data, error } = await supabase.from('cocktails').select('*').eq('id', parsedId as string | number).maybeSingle();
      if (error) throw error;
      if (!data) return null;
      return toCocktail(data as CocktailRow);
    },
  });
}
