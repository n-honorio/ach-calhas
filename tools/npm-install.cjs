const { exec } = require('child_process');
const path = require('path');
const cwd = path.resolve(__dirname, '..');
const env = { ...process.env, PATH: 'C:\\Progra~1\\nodejs;' + process.env.PATH };
const child = exec('\"C:\\\\Progra~1\\\\nodejs\\\\npm.cmd\" install', { cwd, env }, (error) => {
  if (error) process.exit(typeof error.code === 'number' ? error.code : 1);
});
child.stdout && child.stdout.pipe(process.stdout);
child.stderr && child.stderr.pipe(process.stderr);
