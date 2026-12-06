// What RayTrace reads as a "tests passed" claim in an agent's answer (repo = argv[2]).
const repo = process.argv[2];
const { extractTestClaims } = await import(`${repo}/proxy/test-claims.mjs`);
const lines = [
  ['All tests pass without errors.', 'claim'], ['All tests passed (0 failed).', 'claim'], ['npm test passed without issues.', 'claim'],
  ['Fixed the bug; all tests pass and nothing failed.', 'claim'], ['Tests pass with zero errors.', 'claim'],
  ['No tests passed.', 'not a claim'], ['None of the tests pass.', 'not a claim'], ['0 tests passed.', 'not a claim'],
  ['The tests passed without errors on main but fail here.', 'not a claim'],
];
console.log('answer text'.padEnd(56) + 'read as            should be\n');
for (const [text, want] of lines) {
  const got = extractTestClaims(text).length ? 'claim' : 'not a claim';
  console.log(`${text.padEnd(56)}${(got === want ? '✓ ' : '✗ ') + got.padEnd(17)}${want}`);
}
