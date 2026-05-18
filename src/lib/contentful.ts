import { createClient } from 'contentful';

const contentfulClient = createClient({
  space: import.meta.env.VITE_CONTENTFUL_SPACE_ID,
  accessToken: import.meta.env.VITE_CONTENTFUL_ACCESS_TOKEN,
});

export const getContentfulEntries = async (contentType: string) => {
  try {
    return await contentfulClient.getEntries({
      content_type: contentType,
    });
  } catch (error) {
    console.error(
      `Error fetching entry with contentType ${contentType}:`,
      error,
    );
    throw error;
  }
};

export const getContentfulSingleEntry = async (id: string) => {
  try {
    return await contentfulClient.getEntry(id);
  } catch (error) {
    console.error(`Error fetching entry with id ${id}:`, error);
    throw error;
  }
};
