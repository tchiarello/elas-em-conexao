import { Entry, EntryCollection, EntrySkeletonType } from 'contentful';
import { Edition, HeroContent } from '../types';

interface ContentfulAsset {
  sys: { id: string };
  fields: {
    file: {
      url: string;
    };
    title: string;
  };
}

interface ContentfulEntry {
  sys: { id: string };
  fields: {
    id: number;
    title: string;
    description: { content: any[] };
    coverImage: { sys: { id: string } };
    content: { sys: { id: string } };
  };
}

export const extractTextFromRichText = (richText: any): string => {
  if (!richText || !richText.content) return '';

  const extract = (nodes: any[]): string => {
    return nodes
      .map((node: any) => {
        if (node.nodeType === 'paragraph' && node.content) {
          return extract(node.content);
        }
        if (node.value) return node.value;
        return '';
      })
      .join(' ')
      .trim();
  };

  return extract(richText.content);
};

export const getAssetUrl = (asset: ContentfulAsset): string => {
  const url = asset.fields.file.url;
  return url.startsWith('//') ? `https:${url}` : url;
};

export const transformEntry = (
  entry: Entry<EntrySkeletonType, undefined, string>,
  assetMap: Map<string, ContentfulAsset>,
): Edition => {
  const coverImageId = entry.fields.coverImage?.sys?.id;
  const coverAsset = coverImageId ? assetMap.get(coverImageId) : undefined;
  const coverImageUrl = coverAsset ? getAssetUrl(coverAsset) : '';

  const description = extractTextFromRichText(entry.fields.description);

  const title = entry.fields.title ?? '';

  return {
    id: entry.sys.id,
    number: entry.fields.id,
    title,
    description,
    image: coverImageUrl,
    slug: title
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w-]/g, ''),
  };
};

export const transformToHeroContent = (edition: Edition): HeroContent => {
  return {
    edition: `EDIÇÃO ESPECIAL`,
    editionNumber: `Edição #${edition.number}`,
    title: edition.title,
    description: edition.description,
    primaryButtonText: 'Ler agora',
    secondaryButtonText: 'Baixar PDF',
    coverImage: edition.image,
  };
};
