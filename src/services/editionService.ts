import { getContentfulEntries } from '../lib/contentful';
import {
  transformEntry,
  transformToHeroContent,
} from '../utils/contentfulHelpers';
import { Edition, HeroContent } from '../types';
import { EntryCollection, EntrySkeletonType } from 'contentful';

export const fetchAllEditions = async (): Promise<Edition[]> => {
  try {
    const response: EntryCollection<EntrySkeletonType, undefined, string> =
      await getContentfulEntries('magazine');

    const assetMap = new Map();
    const assets = response?.includes?.Asset ?? [];

    assets.forEach((asset) => {
      assetMap.set(asset.sys.id, asset);
    });

    const editions = response.items
      .map((entry) => transformEntry(entry, assetMap))
      .sort((a, b) => b.number - a.number);

    return editions;
  } catch (error) {
    console.error('Error fetching editions:', error);
    return [];
  }
};

export const getLatestEdition = async (): Promise<HeroContent | null> => {
  const editions = await fetchAllEditions();

  if (editions.length === 0) return null;

  const latestEdition = editions[0];
  return transformToHeroContent(latestEdition);
};

export const getPreviousEditions = async (
  limit: number = 3,
): Promise<Edition[]> => {
  const editions = await fetchAllEditions();
  return editions.slice(1, limit + 1);
};

export const getEditionsByYear = async (
  year: number | 'all' | null,
): Promise<Edition[]> => {
  const editions = await fetchAllEditions();

  if (year === 'all') {
    return editions;
  }

  return editions.filter((edition) => edition.year === year);
};

export const getTotalEditionsForYear = async (
  year: number | 'all' | null,
): Promise<number> => {
  const editions = await getEditionsByYear(year);
  return editions.length;
};

export const getAvailableYears = async (): Promise<(number | 'all')[]> => {
  const editions = await fetchAllEditions();

  const years = Array.from(
    new Set(editions.map((edition) => edition.year)),
  ).sort((a, b) => b - a);

  // Only return years that have editions (already guaranteed by using Set from existing editions)
  return [...years, 'all'] as (number | 'all')[];
};
