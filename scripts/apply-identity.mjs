// Copies the app name and app ID from capacitor.config.json into the Android
// project (Capacitor's `cap sync` does not update these by itself).
// Run automatically by `npm run sync`.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const p = (...x) => join(root, ...x);
const { appId, appName } = JSON.parse(readFileSync(p('capacitor.config.json'), 'utf8'));

if (!/^[a-zA-Z][a-zA-Z0-9_]*(\.[a-zA-Z][a-zA-Z0-9_]*)+$/.test(appId || '')) {
  console.error(`Invalid appId "${appId}". Use reverse-domain style, e.g. com.yourname.giftapp`);
  process.exit(1);
}
if (!appName) { console.error('appName is empty in capacitor.config.json'); process.exit(1); }

const xml = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/'/g, "\'").replace(/"/g, '\\"');
const html = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

function edit(file, pairs) {
  const f = p(...file.split('/'));
  let text = readFileSync(f, 'utf8');
  for (const [re, val] of pairs) {
    if (!re.test(text)) { console.error(`Pattern ${re} not found in ${file}`); process.exit(1); }
    text = text.replace(re, val);
  }
  writeFileSync(f, text);
  console.log(`updated ${file}`);
}

edit('android/app/src/main/res/values/strings.xml', [
  [/(<string name="app_name">)[^<]*(<\/string>)/, `$1${xml(appName)}$2`],
  [/(<string name="title_activity_main">)[^<]*(<\/string>)/, `$1${xml(appName)}$2`],
  [/(<string name="package_name">)[^<]*(<\/string>)/, `$1${appId}$2`],
  [/(<string name="custom_url_scheme">)[^<]*(<\/string>)/, `$1${appId}$2`],
]);
edit('android/app/build.gradle', [[/applicationId "[^"]*"/, `applicationId "${appId}"`]]);
edit('www/index.html', [[/<title>[^<]*<\/title>/, `<title>${html(appName)}</title>`]]);
console.log(`App name: ${appName} | App ID: ${appId}`);
