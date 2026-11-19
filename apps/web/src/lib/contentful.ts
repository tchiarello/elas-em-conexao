import type { EntryCollection, EntrySkeletonType } from 'contentful';

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL ?? 'http://127.0.0.1:8787';

export const getContentfulEntries = async (
  contentType: string,
): Promise<EntryCollection<EntrySkeletonType, undefined, string>> => {
  const url = new URL('/api/contentful/entries', apiBaseUrl);
  url.searchParams.set('content_type', contentType);

  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(`Unable to fetch Contentful entries: ${response.status}`);
  }

  return (await response.json()) as EntryCollection<
    EntrySkeletonType,
    undefined,
    string
  >;
};
