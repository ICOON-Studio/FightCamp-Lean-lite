// MMCPLAY1 (our code): copy the demo's dist/ out of the INSTALLED app.asar into a scratch folder (never the repo),
// then stub their server (index.js) and the packages it needs, so the rules can run offline: no network, no Steam,
// no save. Usage: node extract.mjs [asar] [outdir]
import fs from 'node:fs';
import path from 'node:path';
import { extract } from './asar.mjs';
const ASAR = process.argv[2] || 'E:/SteamLibrary/steamapps/common/Mixed Martial Cards Demo/resources/app.asar';
const OUT = process.argv[3] || 'E:/FightCamp/wt_tmp/mmc_x';
if (path.resolve(OUT).toLowerCase().startsWith(path.resolve('E:/FightCamp/Lean').toLowerCase())) throw new Error('never into the repo');
fs.mkdirSync(OUT, { recursive: true });
console.log('extracted', extract(ASAR, 'dist/', OUT), 'files to', OUT);
fs.writeFileSync(path.join(OUT, 'package.json'), JSON.stringify({ name: 'mmc-scratch', type: 'module' }));
const src = path.join(OUT, 'dist/src');
// their server: express, Steam, saves -> four empty functions (what logic.js / cards.js import from it)
fs.renameSync(path.join(src, 'index.js'), path.join(src, 'index.server.js.off'));
fs.writeFileSync(path.join(src, 'index.js'), [
  'export const getPlayerData = () => ({});', 'export const getSteamworks = () => null;',
  'export const handleGameOver = () => {};', 'export const savePlayersData = () => {};', ''].join('\n'));
const pkg = (name, body) => { const d = path.join(OUT, 'node_modules', name); fs.mkdirSync(d, { recursive: true });
  fs.writeFileSync(path.join(d, 'package.json'), JSON.stringify({ name, type: 'module', main: 'index.js' })); fs.writeFileSync(path.join(d, 'index.js'), body); };
pkg('uuid', "import c from 'node:crypto'; export const v4 = () => c.randomUUID(); export default { v4 };\n");
pkg('ws', 'export class WebSocket { constructor() { throw new Error("no network in the harness"); } } export class WebSocketServer { constructor() { throw new Error("no network"); } } export default WebSocket;\n');
console.log('stubs written');
