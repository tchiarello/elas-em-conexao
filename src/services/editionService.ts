import { getContentfulEntries } from '../lib/contentful';
import {
  transformEntry,
  transformToHeroContent,
} from '../utils/contentfulHelpers';
import { Edition, HeroContent } from '../types';
import { EntryCollection, EntrySkeletonType } from 'contentful';

// interface ContentfulResponse {
//   items: any[];
//   includes: {
//     Asset: Asset[];
//   };
// }

export const fetchAllEditions = async (): Promise<Edition[]> => {
  try {
    const response: EntryCollection<EntrySkeletonType, undefined, string> =
      await getContentfulEntries('magazine');

    console.log(response);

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
