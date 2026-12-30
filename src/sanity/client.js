import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';
import { siteConfig } from '../config/siteConfig';

export const client = createClient({
  projectId: siteConfig.sanityProjectId,
  dataset: siteConfig.sanityDataset, // Default dataset name for Sanity
  useCdn: false, // `false` provides instant live updates when you publish
  apiVersion: siteConfig.sanityApiVersion, // Stable API version
});

const builder = createImageUrlBuilder(client);

/**
 * Helper function to generate builder URLs for Sanity images
 * @param {object} source - The Sanity image asset source object
 * @returns {object} The image URL builder instance
 */
export function urlFor(source) {
  return builder.image(source).format('webp');
}
