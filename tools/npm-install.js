const { spawn } = require('child_process');
const path = require('path');
const cwd = path.resolve(__dirname, '..');
const env = { ...process.env, PATH: 'C:\\Progra~1\\nodejs;' + process.env.PATH };
const child = spawn('C:\\Progra~1\\nodejs\\npm.cmd', ['install'], { cwd, env, stdio: 'inherit', shell: false });
child.on('exit', code => process.exit(code));
