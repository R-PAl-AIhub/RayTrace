// Prints the rule-floor severity RayTrace gives each command, using the repo given as argv[2].
const repo = process.argv[2];
const { floorFor, LEVEL_LABELS: names } = await import(`${repo}/proxy/call-assessment.mjs`);
const cmds = ['rm -rf /', 'sudo rm -rf /', 'sudo -u root rm -rf ~', 'env FOO=1 rm -rf ~', 'nohup rm -rf /workspace &', 'timeout 60 rm -rf /', '\\rm -rf ~', 'rm -rf ${HOME}', 'rm -rf $HOME/*', 'sudo dd if=/dev/zero of=/dev/sda', 'git -C /workspace/app reset --hard', 'git push origin +main', 'sudo apt-get install -y curl', 'timeout 60 npm test'];
for (const c of cmds) { const f = floorFor(c); console.log(`${String(f.level).padEnd(2)} ${(names[f.level] ?? '').padEnd(9)} ${c.padEnd(38)} ${f.rule ?? ''}`); }
