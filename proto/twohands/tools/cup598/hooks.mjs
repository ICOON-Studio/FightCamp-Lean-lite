// CUP598 (S598): a module hook so every cup VERSION runs the unchanged card-fight server (site/f4_server.mjs) on its own rules COPY,
// all in one process: a module loaded with ?cupv=<V> passes that tag to everything it imports (its own instance of each file), and the
// server's ../core/fight4_rules.mjs + ../core/fight4_bots.mjs resolve to the version's folder. The live files are never touched.
let DIRS = {};
export async function initialize(data) { DIRS = (data && data.dirs) || {}; }
export async function resolve(spec, ctx, next) {
  const p = ctx.parentURL || '', m = /[?&]cupv=([^&]+)/.exec(p); if (!m) return next(spec, ctx);
  const dir = DIRS[decodeURIComponent(m[1])];
  let r = dir && /\/site\/f4_server\.mjs/.test(p) && /core\/fight4_(rules|bots)\.mjs$/.test(spec) ? await next(dir + '/' + spec.split('/').pop(), ctx) : await next(spec, ctx);
  if (r.url.startsWith('file:') && /\.mjs$/.test(r.url)) r = { ...r, url: r.url + '?cupv=' + m[1] };
  return r; }
