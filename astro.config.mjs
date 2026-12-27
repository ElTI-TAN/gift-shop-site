// @ts-check
import { defineConfig } from 'astro/config';

// База и адрес сайта задаются переменными окружения:
// - по умолчанию: сборка для GitHub Pages (https://elti-tan.github.io/gift-shop-site/);
// - локальный сервер: BASE_PATH=./ (относительные пути, работает из любой папки)
//   или BASE_PATH=/ (корень сервера);
// - свой домен: SITE_URL=https://example.ru BASE_PATH=/ npm run build.
const base = process.env.BASE_PATH || '/gift-shop-site';
const site =
  process.env.SITE_URL ||
  (base === '/gift-shop-site' ? 'https://elti-tan.github.io' : undefined);

// https://astro.build/config
export default defineConfig({
  site,
  base,
  trailingSlash: 'ignore',
});
