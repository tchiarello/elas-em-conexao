import { EntryCollection, EntrySkeletonType } from 'contentful';
import { getContentfulEntries } from '../lib/contentful';
import { transformTeamMemberEntry } from '../utils/contentfulHelpers';
import { TeamMember } from '../types';

export const fetchTeamMembers = async (): Promise<TeamMember[]> => {
  const contentTypes = ['teamMember', 'teamMembers'];

  for (const contentType of contentTypes) {
    try {
      const response: EntryCollection<EntrySkeletonType, undefined, string> =
        await getContentfulEntries(contentType);

      if (!response.items?.length) {
        continue;
      }

      const assetMap = new Map();
      const assets = response?.includes?.Asset ?? [];

      assets.forEach((asset) => {
        assetMap.set(asset.sys.id, asset);
      });

      return response.items
        .map((entry) => transformTeamMemberEntry(entry, assetMap))
        .filter((member) => member.name || member.role);
    } catch (error) {
      console.error(`Error fetching team members from ${contentType}:`, error);
    }
  }

  return [];
};
