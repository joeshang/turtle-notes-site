import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { readdir, rm } from 'node:fs/promises';
import { join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { repository, syncRelease, parseReleaseTag } from './sync-release.mjs';

const execute = promisify(execFile);
const root = fileURLToPath(new URL('..', import.meta.url));

// Use gh's existing login for API reads. Never extract an OAuth token or
// attach credentials to release-download/CDN requests.
export async function readGitHubApi(endpoint, token = process.env.GITHUB_TOKEN, fetcher = fetch) {
  if (token) {
    const response = await fetcher(`https://api.github.com/${endpoint}`, {
      headers: { Accept: 'application/vnd.github+json', Authorization: `Bearer ${token}` },
      signal: AbortSignal.timeout(120_000),
    });
    if (!response.ok) throw new Error(`GitHub API request failed (${response.status})`);
    return response.text();
  }
  const { stdout } = await execute('gh', ['api', '--hostname', 'github.com', endpoint], { cwd: root, maxBuffer: 8 * 1024 * 1024, timeout: 120_000 });
  return stdout;
}
export async function releaseFetch(url, options, api = readGitHubApi, anonymousFetch = fetch) {
  const parsed = new URL(url);
  if (parsed.origin === 'https://api.github.com') {
    const body = await api(parsed.pathname.slice(1) + parsed.search);
    return new Response(body, { headers: { 'Content-Type': 'application/json' } });
  }
  return anonymousFetch(url, options);
}

export function validateRequestedRelease(result, { releaseTag, releaseBuild } = {}) {
  if (!result) throw new Error('No verified release available; nothing published');
  for (const id of ['notes', 'editor']) {
    if (releaseTag && (result[id]?.tag ?? `v${result[id]?.version}`) !== releaseTag) throw new Error(`Latest verified ${id} release differs from requested ${releaseTag}; nothing published`);
    if (releaseBuild && result[id]?.build !== releaseBuild) throw new Error(`Verified ${id} build differs from requested ${releaseBuild}; nothing published`);
  }
}

export async function prepareRelease() {
  const { RELEASE_TAG: releaseTag, RELEASE_BUILD: releaseBuild, RELEASE_REPOSITORY: expectedRepository,
    RELEASE_SOURCE_SHA: expectedSource, RELEASE_REQUEST_ID: requestId = '', GITHUB_RUN_ID: runId } = process.env;
  if (requestId && !/^[a-f0-9]{32}$/.test(requestId)) throw new Error('Invalid release request identifier');
  if (runId && !/^[1-9]\d*$/.test(runId)) throw new Error('Invalid workflow run identifier');
  if (expectedRepository && expectedRepository !== repository) throw new Error('Publisher repository differs from the requested target');
  if (releaseTag && !parseReleaseTag(releaseTag)) throw new Error('Invalid requested release tag');
  if (releaseBuild && !/^[1-9]\d*$/.test(releaseBuild)) throw new Error('Invalid requested build number');
  const sourceCommit = (await execute('git', ['rev-parse', 'HEAD'], { cwd: root })).stdout.trim();
  if (expectedSource && sourceCommit !== expectedSource) throw new Error('Website source changed before dispatch');
  const feeds = join(root, 'dist-sites', 'feeds');
  await rm(feeds, { recursive: true, force: true });
  const result = await syncRelease(join(root, 'src/data/releases.json'), releaseFetch, join(feeds, 'updates'));
  validateRequestedRelease(result, { releaseTag, releaseBuild });
  await verifyFeedDirectory(feeds, result);
  const receipt = { schema: 3, repository, tag: result.notes.tag, version: result.notes.version,
    build: result.notes.build, sourceCommit, requestId, workflowRunId: runId ?? null };
  return receipt;
}

// Pages must never receive a website, a receipt or an unverified local file.
export async function verifyFeedDirectory(root, releases) {
  const files = new Set();
  for (const entry of await readdir(root, { recursive: true, withFileTypes: true })) {
    if (entry.isDirectory()) continue;
    const file = relative(root, join(entry.parentPath, entry.name));
    if (!entry.isFile() || !/^updates\/(notes|editor)\/(arm64|x86_64)\/appcast\.xml$/.test(file)) {
      throw new Error(`Unexpected Pages file: ${file}`);
    }
    files.add(file);
  }
  for (const id of ['notes', 'editor']) {
    const arch = releases[id].architecture === 'Intel' ? 'x86_64' : 'arm64';
    if (!files.has(`updates/${id}/${arch}/appcast.xml`)) throw new Error(`Missing ${id} update feed for ${arch}`);
  }
}
