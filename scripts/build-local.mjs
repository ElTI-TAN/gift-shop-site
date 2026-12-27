// Сборка статики для локального сервера (без привязки к GitHub Pages).
// Результат: папка local-site/ и архив local-site.zip с index.html, _astro/ и favicon.svg.
//
// По умолчанию base = '/', то есть файлы рассчитаны на корень сервера
// (http://localhost/). Если сайт будет лежать в подпапке, например /gift-shop/,
// запустите: BASE_PATH=/gift-shop/ npm run build:local
import { spawnSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import { join } from 'node:path';

const base = process.env.BASE_PATH || '/';
const outDir = process.env.OUT_DIR || 'local-site';
const zipFile = `${outDir}.zip`;

rmSync(outDir, { recursive: true, force: true });
rmSync(zipFile, { force: true });

const astroBin = join(process.cwd(), 'node_modules', 'astro', 'bin', 'astro.mjs');

// Запускаем Astro напрямую через node — без shell, чтобы путь с пробелами и кириллицей не ломался
const build = spawnSync(process.execPath, [astroBin, 'build', '--outDir', outDir], {
  stdio: 'inherit',
  env: { ...process.env, BASE_PATH: base, SITE_URL: process.env.SITE_URL || '' },
});

if (build.status !== 0) {
  process.exit(build.status ?? 1);
}

if (process.env.NO_ZIP) {
  console.log(`\nГотово: ${outDir}/ — загрузите содержимое папки на сервер (base: ${base})`);
  process.exit(0);
}

// tar из Windows 10+ умеет собирать zip (флаг -a по расширению)
const zip = spawnSync('tar', ['-a', '-c', '-f', zipFile, '-C', outDir, '.'], {
  stdio: 'inherit',
});

if (zip.status === 0) {
  console.log(`\nГотово: папка ${outDir}/ и архив ${zipFile} (base: ${base})`);
} else {
  rmSync(zipFile, { force: true });
  console.log(`\nГотово: папка ${outDir}/ (base: ${base}). Архив не создан — загрузите содержимое папки на сервер.`);
}
