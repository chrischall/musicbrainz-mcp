// Every registrar `src/index.ts` passes to `runMcp`, for the in-process
// contract tests (tools/list with annotations and `_meta`).
import { registerLookupTools } from '../../src/tools/lookup.js';
import { registerSearchTools } from '../../src/tools/search.js';
import { registerBrowseTools } from '../../src/tools/browse.js';
import { registerCoverArtTools } from '../../src/tools/coverart.js';
import { registerResolveTools } from '../../src/tools/resolve.js';
import { registerUtilityTools } from '../../src/tools/utilities.js';
import { registerTagTools } from '../../src/tools/tags.js';
import { registerRatingTools } from '../../src/tools/ratings.js';
import { registerCollectionTools } from '../../src/tools/collections.js';

export const ALL_TOOLS = [
  registerLookupTools,
  registerSearchTools,
  registerBrowseTools,
  registerCoverArtTools,
  registerResolveTools,
  registerUtilityTools,
  registerTagTools,
  registerRatingTools,
  registerCollectionTools,
];
