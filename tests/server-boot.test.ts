// End-to-end boot guard: spawns the REAL built artifacts (the npm bin with
// node_modules, and dist/bundle.js alone in a temp dir WITHOUT them) and
// confirms both answer tools/list — exactly what an MCP host does at install
// time. No OAuth creds: reads need no auth, and the write-config error is
// deferred to the first write, so the server must still boot.
import { join } from 'node:path';
import { defineServerBootSuite } from '@chrischall/mcp-utils/test';

defineServerBootSuite({
  root: join(import.meta.dirname, '..'),
  // A floor, not an exact count: the PR is CI-tested merged with main.
  minTools: 9,
  mustInclude: ['musicbrainz_healthcheck'],
  blankEnv: ['MUSICBRAINZ_OAUTH_CLIENT_ID', 'MUSICBRAINZ_OAUTH_CLIENT_SECRET', 'MUSICBRAINZ_OAUTH_REFRESH_TOKEN'],
});
