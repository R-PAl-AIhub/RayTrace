// Only recognize explicit, completed claims with a quoted path. A missing
// observation is not proof that a file was unchanged, so callers should label
// these as unverified rather than false.
export function fileEditClaims(text) {
  if (typeof text !== 'string') return [];
  const claims = [];
  // Code samples are not statements about work the agent performed.
  let fence = null;
  text = text.split('\n').map((line) => {
    const marker = line.match(/^\s*(`{3,}|~{3,})/);
    if (fence) {
      if (marker && marker[1][0] === fence[0] && marker[1].length >= fence.length) fence = null;
      return '';
    }
    if (marker) { fence = marker[1]; return ''; }
    return line;
  }).join('\n');
  // A claim starts a sentence, a line or a list item ("- ", "* ", "1. "),
  // optionally in bold, and may name its subject ("I", "I've", "we have")
  // and an adverb ("also", "just"). It can list several files:
  // "Updated `a.js`, `b.js` and `c.js`".
  const pattern = new RegExp(String.raw`(?:^|[.!?:\n])[ \t]*(?:[-*+][ \t]+|\d+[.)][ \t]+)?(?:\*\*|__)?`
    + String.raw`(?:(?:I|we)(?:'ve|\s+have)?\s+)?(?:(?:also|just|then|now|finally|successfully)\s+)?`
    + String.raw`(?:updated|edited|modified|changed|created|wrote|rewrote)(?:\*\*|__)?\s+(?:the\s+)?(?:files?\s+)?`
    + String.raw`(\x60[^\x60\n]+\x60(?:\s*(?:,\s*(?:and\s+)?|and\s+)\x60[^\x60\n]+\x60)*)`, 'gim');
  for (const match of text.matchAll(pattern)) {
    // The rest of this sentence can turn an apparent claim into a question
    // or a conditional; do not present those as completed edits.
    const suffix = text.slice(match.index + match[0].length).split(/[.!\n]/, 1)[0];
    if (/\?|\b(?:if|unless|when|would|could|should|might|may)\b/i.test(suffix)) continue;
    for (const [, path] of match[1].matchAll(/`([^`\n]+)`/g)) {
      if (!/^[\w./-]+$/.test(path) || path.startsWith('/') || path.split('/').includes('..') || !path.includes('.')) continue;
      claims.push(path.replace(/^\.\//, ''));
    }
  }
  return [...new Set(claims)];
}

export function checkFileClaims(text, snapshots) {
  const known = snapshots.filter(Boolean);
  // Without any snapshots we have no evidence to compare against.
  if (!known.length) return [];
  const files = new Set(known.flatMap((snapshot) => (snapshot.changes ?? []).map((change) => String(change.path ?? '').replace(/^\.\//, ''))));
  return fileEditClaims(text).filter((path) => !files.has(path)).map((path) => ({ path, observedSnapshots: known.length }));
}
