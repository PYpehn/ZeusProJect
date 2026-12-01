// node scripts/prep.js player|dev  -> builds ./build/renderer for that flavor.
// The player flavor has the developer code removed entirely, not just hidden.
const fs = require('fs'), path = require('path');
const flavor = process.argv[2];
if (!['player', 'dev'].includes(flavor)) { console.error('Use: node scripts/prep.js player|dev'); process.exit(1); }
const src = path.join(__dirname, '..', 'src'), out = path.join(__dirname, '..', 'build', 'renderer');
fs.rmSync(out, { recursive: true, force: true }); fs.mkdirSync(out, { recursive: true });
const strip = s => s.replace(/<!--DEV-->[\s\S]*?<!--\/DEV-->/g, '').replace(/\/\*DEV\*\/[\s\S]*?\/\*\/DEV\*\//g, '');
for (const f of fs.readdirSync(src)) {
  let t = fs.readFileSync(path.join(src, f), 'utf8');
  if (flavor === 'player' && /\.(html|js)$/.test(f)) t = strip(t);
  if (flavor === 'dev' && f === 'index.html') t = t.replace('<title>VI Launcher</title>', '<title>VI Launcher Developer</title>').replace('id="ver">Launcher preview', 'id="ver">Developer build');
  fs.writeFileSync(path.join(out, f), t);
}
if (flavor === 'player' && /compose|Post to all|DELETE|title:t/.test(fs.readFileSync(path.join(out, 'app.js'), 'utf8') + fs.readFileSync(path.join(out, 'index.html'), 'utf8'))) { console.error('Developer code leaked into the player build'); process.exit(1); }
console.log('Prepared', flavor, 'build in', out);
