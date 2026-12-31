// node build.mjs       makes the finished site in dist/
// node build.mjs dev   shows the site at http://localhost:3000 while you edit
// Needs Node.js 18 or later. Installs nothing.
import {cp, mkdir, readFile, readdir, rm, writeFile} from 'node:fs/promises';
import {createServer} from 'node:http';
import {dirname, extname, join, sep} from 'node:path';
import {fileURLToPath} from 'node:url';

const root = dirname(fileURLToPath(import.meta.url));
const publicFiles = ['index.html', 'Adrino_Rosario_CV.pdf', 'assets', 'writings'];
const hidden = path => path.split(/[\\/]/).some(part => /^[_.]/.test(part));   // drafts start with "_"

const plain = s => s.replace(/<[^>]*>/g, '').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"')
  .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n)).replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();
function meta(html, name) {
  const tag = (html.match(/<meta\b[^>]*>/gi) || []).find(t => new RegExp(`\\bname\\s*=\\s*["']?${name}\\b`, 'i').test(t));
  const m = tag?.match(/\bcontent\s*=\s*(?:"([^"]*)"|'([^']*)')/i);
  return plain(m?.[1] ?? m?.[2] ?? '');
}

// A post is writings/name.html, or writings/name/index.html if it has its own images.
async function readPosts() {
  const posts = [];
  for (const e of await readdir(join(root, 'writings'), {withFileTypes: true})) {
    if (hidden(e.name)) continue;
    const file = e.isDirectory() ? `${e.name}/index.html` : e.name;
    if (!file.endsWith('.html')) continue;
    const html = (await readFile(join(root, 'writings', file), 'utf8').catch(() => '')).replace(/<!--[\s\S]*?-->/g, '');
    if (!html) continue;
    let date = meta(html, 'date');
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { console.warn(`writings/${file}: no date in the form YYYY-MM-DD, so it goes last`); date = ''; }
    posts.push({title: plain(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '') || e.name,
      date, url: 'writings/' + file.split('/').map(encodeURIComponent).join('/')});
  }
  return posts.sort((a, b) => b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
}

// Puts an article inside writings/_layout.html, so that it looks like the homepage.
// An article with its own <style> or stylesheet is left as it is.
const safe = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
async function dress(html, home) {
  if (/<style\b|<link\b[^>]*stylesheet/i.test(html.replace(/<!--[\s\S]*?-->/g, ''))) return html;
  const body = html.match(/<body[^>]*>([\s\S]*?)<\/body>/i);
  const headScripts = body ? (html.slice(0, body.index).match(/<script\b[\s\S]*?<\/script>/gi) || []).join('\n') : '';
  const content = (body ? body[1] : html.replace(/<!doctype[^>]*>|<\/?(html|head|body)\b[^>]*>|<title[\s\S]*?<\/title>|<meta\b[^>]*>/gi, '')).replace(/<h1\b[\s\S]*?<\/h1>/i, '');
  const date = meta(html, 'date');
  // The colours, modes and moving background have one source: the blocks with id="shared-..." in index.html.
  const homepage = await readFile(join(root, 'index.html'), 'utf8');
  const shared = id => homepage.match(new RegExp(`<(style|script) id="shared-${id}">[\\s\\S]*?</\\1>`))?.[0] ?? '';
  const values = {home, look: shared('mode') + '\n' + shared('look'), background: shared('background'), content: headScripts + content, description: safe(meta(html, 'description')),
    title: safe(plain(html.match(/<title[^>]*>([\s\S]*?)<\/title>/i)?.[1] ?? '') || 'Untitled'),
    date: /^\d{4}-\d{2}-\d{2}$/.test(date) ? new Date(date + 'T00:00').toLocaleDateString('en-GB', {day: 'numeric', month: 'long', year: 'numeric'}) : ''};
  const layout = await readFile(join(root, 'writings', '_layout.html'), 'utf8');
  return layout.replace(/{{(\w+)}}/g, (all, key) => values[key] ?? all);
}
const homeFrom = url => url.split('/').length > 2 ? '../../' : '../';

async function build() {
  const out = join(root, 'dist');
  await rm(out, {recursive: true, force: true});
  await mkdir(out);
  for (const f of publicFiles) await cp(join(root, f), join(out, f), {recursive: true, filter: src => !hidden(src.slice(root.length))});
  const posts = await readPosts();
  for (const {url} of posts) {
    const file = join(out, decodeURIComponent(url));
    await writeFile(file, await dress(await readFile(file, 'utf8'), homeFrom(url)));
  }
  await writeFile(join(out, 'writings', 'posts.json'), JSON.stringify(posts, null, 1));
  console.log(`dist/ is ready. Articles: ${posts.length}`);
}

const types = {'.html': 'text/html; charset=utf-8', '.json': 'application/json', '.css': 'text/css', '.js': 'text/javascript', '.mjs': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.gif': 'image/gif', '.mp4': 'video/mp4', '.pdf': 'application/pdf', '.woff2': 'font/woff2'};
function dev() {
  const port = +process.env.PORT || 3000;
  createServer(async (req, res) => {
    try {
      let path = decodeURIComponent(new URL(req.url, 'http://x').pathname);
      if (path === '/writings/posts.json') { res.writeHead(200, {'content-type': types['.json']}); return res.end(JSON.stringify(await readPosts())); }
      if (path.endsWith('/')) path += 'index.html';
      const file = join(root, path);
      if (!file.startsWith(root + sep)) throw 0;
      let body = await readFile(file);
      if (/^\/writings\/.*\.html$/.test(path) && !hidden(path)) body = await dress(body.toString(), homeFrom(path.slice(1)));
      res.writeHead(200, {'content-type': types[extname(file).toLowerCase()] || 'application/octet-stream', 'cache-control': 'no-store'});
      res.end(body);
    } catch { res.writeHead(404); res.end('Not found'); }
  }).listen(port, '127.0.0.1', () => console.log(`Open http://localhost:${port}  (Ctrl+C stops it)`));
}

process.argv[2] === 'dev' ? dev() : await build();
