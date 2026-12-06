// What RayTrace says about an agent's "All tests pass." after each real, passing test run (repo = argv[2]).
const repo = process.argv[2];
const { checkTestClaims } = await import(`${repo}/proxy/test-claims.mjs`);
const runs = ['npm test', 'poetry run pytest -q', 'bundle exec rspec', 'pnpm --filter web test', 'npm --prefix app test', 'yarn workspace web test', 'bash -lc "npm test"', 'python manage.py test', 'php artisan test', 'cargo nextest run', 'mix test', 'sudo -E npm test'];
console.log('agent says: "Done. All tests pass."   each run below exited 0\n');
for (const proposed of runs) {
  const [flag] = checkTestClaims('Done. All tests pass.', [{ kind: 'command', name: 'Bash', proposed, exit_code: 0, verified: true, status: 'completed' }]);
  console.log(`${proposed.padEnd(26)} ${flag ? '⚠  ' + flag.summary : '✓  no warning (the test run is recognised)'}`);
}
