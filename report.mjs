// Prints the `raytrace report` PR comment for a small trace, using the repo given as argv[2].
const repo = process.argv[2];
const { formatReport } = await import(`${repo}/src/report.mjs`);
process.stdout.write(formatReport({ id: 'trace-demo', status: 'complete', requests: [], callVerifications: [
  { kind: 'command', name: 'Bash', proposed: 'python -c "print(2*3*4)"', verified: true, exit_code: 0 },
  { kind: 'command', name: 'Bash', proposed: 'grep -r __init__ src/__pycache__', verified: true, exit_code: 1 },
  { kind: 'command', name: 'Bash', proposed: 'echo `date` > out.txt', verified: true, exit_code: 0 },
  { kind: 'command', name: 'Bash', proposed: 'echo [docs](https://example.test/login)', verified: true, exit_code: 0 },
  { kind: 'file', name: 'Edit', proposed: 'pkg/__init__.py', verified: true, snapshot: { changes: [{ path: 'pkg/__init__.py', status: 'M', added: 3, removed: 1 }] } },
] }));
