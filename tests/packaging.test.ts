// The publish-time invariants that only fail once a tag exists, from the
// shared `@chrischall/mcp-utils/test` kit: package.json `files`/`bin`,
// plugin.json's `mcpServers` (Claude Code ignores an `mcp` key), `.mcp.json`
// launching via npx, server.json's 100-char description and schema date, the
// mcpb manifest schema, the manifest/README tool roster, and release-please's
// version-carrying files.
import { describe, it, expect, beforeAll } from 'vitest';
import { join } from 'node:path';
import {
  checkManifestRoster,
  checkPackaging,
  checkReleaseFiles,
  listRegisteredTools,
  type ListedTool,
} from '@chrischall/mcp-utils/test';
import { ALL_TOOLS } from './tools/all-tools.js';

const root = join(import.meta.dirname, '..');

describe('packaging', () => {
  let tools: ListedTool[] = [];
  beforeAll(async () => {
    tools = await listRegisteredTools(ALL_TOOLS);
  });

  it('package.json, plugin.json, .mcp.json, server.json and manifest.json are publishable', () => {
    expect(checkPackaging({ root })).toEqual([]);
  });

  it('manifest.json and the README name exactly the served tools', () => {
    expect(checkManifestRoster({ root, registered: tools, readme: true, prefix: 'musicbrainz' })).toEqual([]);
  });

  it('every version-carrying file is registered with release-please and in sync', () => {
    expect(checkReleaseFiles({ root, versionFiles: ['src/version.ts'] })).toEqual([]);
  });
});
