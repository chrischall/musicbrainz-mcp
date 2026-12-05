import { describe, it, expect, beforeAll } from 'vitest';
import {
  annotationProblems,
  expectMintHintContract,
  listRegisteredTools,
  mintHintReport,
  type ListedTool,
} from '@chrischall/mcp-utils/test';
import { ALL_TOOLS } from './all-tools.js';

/**
 * Context-group hints (`_meta.mint`, the mcp-host context-groups contract) and
 * the fleet annotation rules, read off `tools/list` — what a host actually
 * sees. The shared kit checks the contract; the intent table below is this
 * repo's decision.
 */

/**
 * The intent every tool declares. MusicBrainz is a music encyclopedia: nothing
 * in it is a person's news, due date or schedule, so every read is a lookup
 * and nothing is canonical.
 */
const EXPECTED_BY_INTENT = {
  lookup: ['musicbrainz_browse', 'musicbrainz_cover_art', 'musicbrainz_lookup', 'musicbrainz_resolve', 'musicbrainz_search'],
  change: ['musicbrainz_modify_collection', 'musicbrainz_submit_rating', 'musicbrainz_submit_tags'],
};

let tools: ListedTool[] = [];
beforeAll(async () => {
  tools = await listRegisteredTools(ALL_TOOLS);
});

const mintOf = (name: string) =>
  (tools.find((t) => t.name === name)?._meta as { mint?: { aliases?: string[]; subject?: string } } | undefined)?.mint;

describe('_meta.mint on tools/list', () => {
  it('every hint meets the host contract, in the family domain, on every tool but the healthcheck', () => {
    expectMintHintContract(tools, { prefix: 'musicbrainz', domain: 'family' });
  });

  it('declares the intent table, and nothing canonical', () => {
    const report = mintHintReport(tools, { prefix: 'musicbrainz', domain: 'family' });
    const sorted = Object.fromEntries(Object.entries(report.byIntent).map(([k, v]) => [k, [...v].sort()]));
    expect(sorted).toEqual(EXPECTED_BY_INTENT);
    // No music-metadata read answers a what's-new/due/on question, so no
    // canonical read, no brief view and no subject.
    expect(report.canonical).toEqual([]);
    for (const t of tools) expect(mintOf(t.name)?.subject, t.name).toBeUndefined();
  });

  it('carries the words a person says for the reads and the writes', () => {
    const aliases = (name: string) => mintOf(name)?.aliases;
    for (const name of ['musicbrainz_lookup', 'musicbrainz_search', 'musicbrainz_browse']) {
      expect(aliases(name), name).toEqual(expect.arrayContaining(['album', 'artist', 'song']));
    }
    expect(aliases('musicbrainz_cover_art')).toEqual(expect.arrayContaining(['album art', 'cover']));
    expect(aliases('musicbrainz_submit_rating')).toEqual(expect.arrayContaining(['rate', 'stars']));
    expect(aliases('musicbrainz_submit_tags')).toEqual(expect.arrayContaining(['tag', 'genre']));
    expect(aliases('musicbrainz_modify_collection')).toEqual(expect.arrayContaining(['collection']));
  });

  it('leaves the healthcheck unhinted', () => {
    expect(mintOf('musicbrainz_healthcheck')).toBeUndefined();
  });
});

describe('annotations on tools/list', () => {
  it('every tool meets the fleet annotation rules', () => {
    expect(annotationProblems(tools)).toEqual([]);
  });
});
