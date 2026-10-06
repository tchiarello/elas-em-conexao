import { Entry, EntrySkeletonType } from 'contentful';
import { Edition, HeroContent, TeamMember } from '../types';

interface ContentfulAsset {
  sys: { id: string };
  fields: {
    file: {
      url: string;
    };
    title: string;
  };
}

// export const extractTextFromRichText = (richText: any): string => {
//   if (!richText || !richText.content) return '';

//   const extract = (nodes: any[]): string => {
//     return nodes
//       .map((node: any) => {
//         if (node.nodeType === 'paragraph' && node.content) {
//           return extract(node.content);
//         }
//         if (node.value) return node.value;
//         return '';
//       })
//       .join(' ')
//       .trim();
//   };

//   return extract(richText.content);
// };

export const getAssetUrl = (asset: ContentfulAsset): string => {
  const url = asset.fields.file.url;
  return url.startsWith('//') ? `https:${url}` : url;
};

export const transformEntry = (
  entry: Entry<EntrySkeletonType, undefined, string>,
  assetMap: Map<string, ContentfulAsset>,
): Edition => {
  const coverImage = entry.fields.coverImage;
  const coverImageId =
    typeof coverImage === 'object' && coverImage !== null && 'sys' in coverImage
      ? (coverImage as ContentfulAsset).sys.id
      : undefined;
  const coverAsset = coverImageId ? assetMap.get(coverImageId) : undefined;
  const coverImageUrl = coverAsset ? getAssetUrl(coverAsset) : '';

  const contentEntry = entry.fields.content;
  const contentId =
    typeof contentEntry === 'object' &&
    contentEntry !== null &&
    'sys' in contentEntry
      ? (contentEntry as ContentfulAsset).sys.id
      : undefined;

  const contentAsset = contentId ? assetMap.get(contentId) : undefined;
  const contentUrl = contentAsset ? getAssetUrl(contentAsset) : '';

  return {
    id: entry.sys.id,
    number: entry.fields.id as number,
    title: entry.fields.title as string,
    description: entry.fields.description as string,
    image: coverImageUrl,
    period: entry.fields.period as string,
    year: entry.fields.year as number,
    url: contentUrl as string,
  };
};

export const transformToHeroContent = (edition: Edition): HeroContent => {
  return {
    edition: `EDIÇÃO ${edition.period} ${edition.year}`.toUpperCase(),
    editionNumber: `Edição #${edition.number}`,
    title: edition.title,
    description: edition.description,
    year: edition.year,
    primaryButtonText: 'Ler agora',
    secondaryButtonText: 'Baixar PDF',
    coverImage: edition.image,
    url: edition.url,
  };
};

export const transformTeamMemberEntry = (
  entry: Entry<EntrySkeletonType, undefined, string>,
  assetMap: Map<string, ContentfulAsset>,
): TeamMember => {
  const imageField = entry.fields.image;
  const imageId =
    typeof imageField === 'object' && imageField !== null && 'sys' in imageField
      ? (imageField as ContentfulAsset).sys.id
      : undefined;
  const imageAsset = imageId ? assetMap.get(imageId) : undefined;
  const imageUrl = imageAsset ? getAssetUrl(imageAsset) : '';

  return {
    id: Number(entry.fields.id),
    name: (entry.fields.name as string) ?? '',
    role: (entry.fields.role as string) ?? '',
    image: imageUrl,
  };
};
