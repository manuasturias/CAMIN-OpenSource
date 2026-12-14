const fs = require('node:fs');
const {execFileSync} = require('node:child_process');
for (const test of fs.readdirSync(__dirname).filter(s => /^test-.*\.cjs$/.test(s)).sort()) {
  execFileSync(process.execPath, [test], {cwd: __dirname, stdio: 'inherit'});
}
