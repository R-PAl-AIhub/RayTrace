// Prints `raytrace export` Markdown for a small trace, using the repo given as argv[2].
const repo = process.argv[2];
const { formatTraceMarkdown } = await import(`${repo}/src/export.mjs`);
process.stdout.write(formatTraceMarkdown({ id: 'trace-demo', model: 'claude-sonnet-4-5', events: [], callVerifications: [
  { name: 'Bash', call_id: 'toolu_01', status: 'completed', proposed: 'npm test 2>&1 && npm run build > build.log' },
  { name: 'Bash', call_id: 'toolu_02', status: 'completed', proposed: 'tee `date +%F`.log < notes.txt' },
  { name: 'Bash', call_id: 'toolu_03', status: 'failed', proposed: 'cat <<EOF > a.txt\nhello\nEOF', error: 'bash: line 2: warning: here-document\n<stdin> ended early' },
  { name: 'Read', call_id: 'toolu_04', status: 'completed', proposed: 'README.md' },
] }));
