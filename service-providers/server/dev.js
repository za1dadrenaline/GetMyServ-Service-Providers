import { spawn } from 'node:child_process';

// One command starts both processes, including on Windows.
const api = spawn(process.execPath, ['--watch', 'server/index.js'], { stdio: 'inherit' });
const web = spawn(process.execPath, ['node_modules/vite/bin/vite.js'], { stdio: 'inherit' });
const children = [api, web];
let stopping = false;
function stop(code = 0) {
  if (stopping) return;
  stopping = true;
  for (const child of children) child.kill();
  process.exitCode = code;
}
for (const signal of ['SIGINT', 'SIGTERM']) process.on(signal, () => stop());
for (const child of children) {
  child.on('exit', (code) => stop(code ?? 0));
  child.on('error', (error) => { console.error(error); stop(1); });
}
