const { execSync } = require('child_process');
const path = require('path');

const projectDir = __dirname;
const nodePath = 'C:\\Program Files\\nodejs\\node.exe';

try {
  const result = execSync(`"${nodePath}" "${path.join(projectDir, 'node_modules', 'typescript', 'bin', 'tsc')}" --noEmit`, {
    cwd: projectDir,
    encoding: 'utf8',
    stdio: 'pipe'
  });
  console.log(result);
} catch (err) {
  console.error(err.stdout || err.message);
  process.exit(1);
}