import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const origin = 'https://zanomerom.ru';
const dist = process.argv[2] ?? 'dist';
const pages = JSON.parse(await readFile(new URL('../lib/seo-pages.json', import.meta.url), 'utf8'));
const escape = (value) => value.replace(/[&<>"']/g, char => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[char]);
const pagePath = (page) => `/nomera/${page.slug}/`;
const link = (page) => `<a href="${pagePath(page)}">${escape(page.title)}</a>`;

for (const page of pages) {
  const canonical = origin + pagePath(page);
  const title = escape(page.title + ' — ЗаНомером');
  const description = escape(page.description);
  const directory = join(dist, 'nomera', page.slug);
  await mkdir(directory, { recursive: true });
  await writeFile(join(directory, 'index.html'), `<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${description}">
<link rel="canonical" href="${canonical}">
<link rel="icon" href="/favicon.ico">
<style>
:root { color-scheme: dark; font: 17px/1.6 system-ui,sans-serif; background: #151723; color: #f4f3fa; }
body { margin: 0; padding: 0 12px; background: radial-gradient(ellipse at 12% 18%, #7353e046, transparent 56%), radial-gradient(ellipse at 95% 62%, #409eff35, transparent 50%); }
main, header, footer { max-width: 48rem; margin: auto; padding: 1rem 1.25rem; }
main { background: linear-gradient(132deg, #ffffff10, transparent 55%, #a9bdff13), #22263cc9; border: 1px solid #e5ecff38; border-top-color: #f0f6ff80; border-radius: 24px; box-shadow: inset 0 1px 2px #ffffff38, 0 12px 30px -12px #02051e47; -webkit-backdrop-filter: blur(22px); backdrop-filter: blur(22px); }
a { color: #d5c8ff; } h1 { line-height: 1.2; font-size: clamp(2rem,5vw,3rem); }
.cta { display: inline-block; padding: .6rem 1rem; background: linear-gradient(116deg, #725bd2, #5845c7 52%, #455eca); border: 1px solid #9282f2; border-top-color: #c4bbff; border-radius: 24px; box-shadow: inset 0 1px 2px #ffffff55, 0 5px 15px -6px #4334ad98; color: white; }
</style>
</head>
<body>
<header><a href="/">ЗаНомером</a></header>
<main>
<h1>${escape(page.title)}</h1>
<p>${description}</p>
<p><a class="cta" href="${escape(page.catalog)}">${escape(page.cta)}</a></p>
<h2>${page.slug === 'prodat' ? 'Как подать объявление' : 'Как искать в каталоге'}</h2>
${page.paragraphs.map(text => `<p>${escape(text)}</p>`).join('\n')}
<nav aria-label="Другие подборки"><h2>Другие разделы</h2><ul>
${pages.filter(other => other !== page).map(other => `<li>${link(other)}</li>`).join('\n')}
</ul></nav>
</main>
<footer>ЗаНомером · каталог объявлений</footer>
</body>
</html>
`);
}

const sitemapPath = join(dist, 'sitemap.xml');
const sitemap = await readFile(new URL('../public/sitemap.xml', import.meta.url), 'utf8');
const entries = pages.map(page => `  <url><loc>${origin}${pagePath(page)}</loc></url>`).join('\n');
await writeFile(sitemapPath, sitemap.replace('</urlset>', entries + '\n</urlset>'));

const homePath = join(dist, 'index.html');
let home = await readFile(homePath, 'utf8');
if (!/<title[\s>]/i.test(home)) {
  home = home.replace('</head>', '<title>ЗаНомером — покупка и продажа номеров на авто, мотоциклы и прицепы</title>\n</head>');
}
if (!/<meta\s+[^>]*name=["']description["']/i.test(home)) {
  home = home.replace('</head>', '<meta name="description" content="Покупка и продажа номеров на ЗаНомером. Ищите красивые номера по буквам, цифрам, региону и цене или разместите объявление. Об оплате договаривайтесь напрямую.">\n</head>');
}
if (pages.some(page => !home.includes(`href="${pagePath(page)}"`))) {
  const navigation = `<noscript><nav aria-label="Разделы каталога"><ul>${pages.map(page => `<li>${link(page)}</li>`).join('')}</ul></nav></noscript>`;
  home = home.replace('</body>', navigation + '\n</body>');
}
await writeFile(homePath, home);
