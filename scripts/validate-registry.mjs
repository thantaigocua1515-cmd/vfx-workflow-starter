/** Manifest gate; never executes an exported module. */
import { readFileSync, realpathSync, lstatSync } from 'node:fs';
import { resolve, relative, sep, isAbsolute, extname, dirname } from 'node:path';
import { createHash } from 'node:crypto';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const REQUIRED = ['project-json','module-mjs','license-notice','qa-report'];
const CHECKS = ['adapter','browserGpu','offlineAssets','combatUnchanged','mobileDevice','licenses'];
const STATUS = ['demo','draft','verified'];
const MIME = {'project-json':'.json','module-mjs':'.mjs','license-notice':'.txt','qa-report':'.md'};
const VERSION = /^\d+\.\d+\.\d+(?:-[\w.-]+)?$/;
const ID = /^[a-z0-9]+(?:[.-][a-z0-9]+)*\.v\d{3,}$/;
const SHA = /^[a-f0-9]{64}$/;
const present = (x) => typeof x === 'string' && x.trim().length > 0;
const isRecord = (x) => !!x && typeof x === 'object' && !Array.isArray(x);
const within = (root, path) => {
  const rel = relative(root, path);
  return rel !== '' && !isAbsolute(rel) && rel !== '..' && !rel.startsWith('..' + sep);
};

function artifactPath(root, path) {
  if (!present(path) || path.includes('\\') || isAbsolute(path) || !path.startsWith('assets/exports/') ||
      path.split('/').some(p => !p || p === '.' || p === '..')) throw new Error('invalid artifact path');
  const dest = resolve(root, path);
  if (!within(resolve(root, 'assets', 'exports'), dest)) throw new Error('artifact outside exports');
  // Reject any symlink in the resolved relative path, including parent folders.
  let curr = root;
  for (const piece of path.split('/')) {
    curr = resolve(curr,piece);
    if (lstatSync(curr).isSymbolicLink()) throw new Error('artifact path is a symlink');
  }
  if (!lstatSync(dest).isFile() || !within(realpathSync(root),realpathSync(dest))) {
    throw new Error('artifact is not a file within the repository');
  }
  return dest;
}

export function validateRegistry(doc, { root = ROOT, release = false, id = null } = {}) {
  const errors = [];
  const problem = (where, msg) => errors.push(where + ': ' + msg);
  if (!isRecord(doc) || doc.schemaVersion !== 1 || !Array.isArray(doc.effects) || !doc.effects.length) {
    return ['registry: schemaVersion 1 and non-empty effects required'];
  }
  const allIDs = new Set();
  let selected = false;
  for (const e of doc.effects) {
    if (!isRecord(e)) { problem('entry','expected object'); continue; }
    const where = String(e.id);
    if (!present(e.id) || !ID.test(e.id)) problem(where,'invalid effect ID');
    if (allIDs.has(e.id)) problem(where,'duplicate ID');
    allIDs.add(e.id);
    const isSelected = id == null || e.id === id;
    if (isSelected) selected = true;
    if (!STATUS.includes(e.status)) problem(where,'invalid status');
    if (!present(e.description)) problem(where,'missing description');
    const up = e.upstream, it = e.integration, ver = e.verification;
    if (!isRecord(up) || !present(up.tag) || !VERSION.test(String(up.threeVersion)) ||
      !Number.isSafeInteger(up.presetId) || up.presetId < 1 || !present(up.catalogUrl)) {
      problem(where,'missing upstream provenance');
    } else {
      try {
        if (new URL(up.catalogUrl).protocol !== 'https:') problem(where,'catalog URL must be https');
      } catch { problem(where,'invalid catalog URL'); }
    }
    if (!isRecord(it) || it.engine !== 'three' || !present(it.trigger) ||
        !['world','bone','local'].includes(it.attachment) ||
        !['decoration','main-visual','gameplay-cue'].includes(it.role) ||
        !Number.isFinite(it.durationSeconds) || it.durationSeconds <= 0 || it.durationSeconds > 120) {
      problem(where,'invalid integration or duration');
    } else {
      if (!isRecord(it.lod) || ['high','medium','low'].some(k => !Number.isInteger(it.lod[k]) || it.lod[k]<0 || it.lod[k]>3)
        || it.lod.high > it.lod.medium || it.lod.medium > it.lod.low) problem(where,'invalid LOD tiers');
      if (!Array.isArray(it.cues) || !it.cues.length) problem(where,'cue list required');
      else {
        const names = new Set();
        let age = 0;
        for (const cue of it.cues) {
          if (!isRecord(cue) || !present(cue.name) || names.has(cue.name) ||
            !Number.isFinite(cue.atSeconds) || cue.atSeconds < age || cue.atSeconds > it.durationSeconds) {
            problem(where,'invalid, duplicate or unsorted cue'); break;
          }
          names.add(cue.name);
          age = cue.atSeconds;
        }
      }
    }
    if (!isRecord(ver) || !(ver.hostThreeVersion === null || VERSION.test(String(ver.hostThreeVersion))) ||
      !isRecord(ver.checks) || CHECKS.some(k => typeof ver.checks[k] !== 'boolean')) {
      problem(where,'invalid verification checks/version');
    }
    const parsed = new Set(), paths = new Set();
    if (!Array.isArray(e.artifacts)) problem(where,'artifacts must be array');
    else for (const a of e.artifacts) {
      if (!isRecord(a) || !REQUIRED.includes(a.kind) || parsed.has(a.kind) || paths.has(a.path) ||
          !present(a.path) || !a.path.startsWith('assets/exports/'+e.id+'/') ||
          !SHA.test(String(a.sha256)) || extname(a.path) !== MIME[a.kind]) {
        problem(where,'invalid or duplicate artifact kind/path/hash'); continue;
      }
      parsed.add(a.kind); paths.add(a.path);
      try {
        const file = artifactPath(root,a.path);
        const bytes = readFileSync(file);
        if (!bytes.length) throw new Error('artifact is empty');
        if (createHash('sha256').update(bytes).digest('hex') !== a.sha256) throw new Error('SHA256 mismatch');
        if (a.kind === 'project-json') {
          const project = JSON.parse(bytes.toString('utf8'));
          if (!isRecord(project) || !Object.keys(project).length) throw new Error('empty/invalid project JSON');
        }
        if (a.kind === 'module-mjs') {
          const source = bytes.toString('utf8');
          // Static clues only, not proof that this is a genuine or safe export.
          if (!/\bcreateEffect\b/.test(source)) throw new Error('module has no createEffect marker');
          if (/(?:\bfrom\s*|\bimport\s*\(\s*|\bimport\s*)["']https?:\/\//.test(source)) {
            throw new Error('remote runtime import is not allowed');
          }
          const result = spawnSync(process.execPath,['--check',file],{encoding:'utf8',timeout:10000});
          if (result.status !== 0) throw new Error('module syntax check failed');
        }
      } catch (err) { problem(where, a.kind + ': ' + err.message); }
    }
    if (e.status === 'demo' && ((Array.isArray(e.artifacts) && e.artifacts.length) ||
      ver?.hostThreeVersion !== null || CHECKS.some(k => ver?.checks?.[k] !== false))) {
      problem(where,'demo may not contain artifacts or successful verification claims');
    }
    if (e.status === 'verified') {
      if (REQUIRED.some(k => !parsed.has(k))) problem(where,'verified requires all four artifacts');
      if (!present(ver?.hostThreeVersion) || CHECKS.some(k => ver?.checks?.[k] !== true)) {
        problem(where,'verified requires tested host version and all six QA confirmations');
      }
    }
    if (release && isSelected && e.status !== 'verified') problem(where,'release requires verified status');
  }
  if (id != null && !selected) problem(String(id),'unknown effect ID');
  return errors;
}

function cli(argv) {
  let release = false, id = null;
  for (let i=0;i<argv.length;i++) {
    if (argv[i] === '--release' && !release) release = true;
    else if (argv[i] === '--id' && id === null && present(argv[i+1]) && !argv[i+1].startsWith('--')) id = argv[++i];
    else throw new Error('Usage: node scripts/validate-registry.mjs [--release --id EFFECT_ID]');
  }
  const doc = JSON.parse(readFileSync(resolve(ROOT,'assets','registry.json'),'utf8'));
  const errors = validateRegistry(doc,{release,id});
  if (errors.length) { console.error(errors.join('\n')); process.exitCode=1; }
  else console.log(release ? 'Manifest release metadata gate passed (human QA still required).' :
    'Registry validation passed; demo/draft entries are not release eligible.');
}
if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  try { cli(process.argv.slice(2)); } catch (error) { console.error(error.message); process.exitCode=1; }
}
