import { spawn } from 'node:child_process';

const server = spawn(process.execPath, ['server/index.js'], {
  stdio: 'inherit',
  env: process.env,
});

const vite = spawn(process.execPath, ['node_modules/vite/bin/vite.js'], {
  stdio: 'inherit',
  env: process.env,
});

function shutdown(signal) {
  server.kill(signal);
  vite.kill(signal);
  process.exit(0);
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));

server.on('exit', (code) => {
  if (code && code !== 0) {
    vite.kill();
    process.exit(code);
  }
});

vite.on('exit', (code) => {
  server.kill();
  process.exit(code || 0);
});
