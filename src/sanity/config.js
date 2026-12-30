import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { visionTool } from '@sanity/vision';
import { colorInput } from '@sanity/color-input';
import { schemaTypes } from './schema';
import { siteConfig } from '../config/siteConfig';

export default defineConfig({
  name: 'default',
  title: 'LandsnDeeds Studio',

  projectId: siteConfig.sanityProjectId,
  dataset: siteConfig.sanityDataset,

  basePath: '/studio',

  plugins: [
    structureTool(),
    visionTool(),
    colorInput(),
  ],

  schema: {
    types: schemaTypes,
  },
});
