# Мир подарков — сайт магазина подарков в Шуе

Одностраничный статический сайт магазина подарков и сувениров «Мир подарков»
(Шуя, ул. Малахия Белова, 15). Сделан на [Astro](https://astro.build), собирается
в статику и публикуется на GitHub Pages.

- Сайт: <https://elti-tan.github.io/gift-shop-site/>
- Профиль на Яндекс.Картах: <https://yandex.ru/maps/org/mir_podarkov/195214061329/>

## Запуск

```bash
npm install
npm run dev      # локальная разработка
npm run build    # сборка для GitHub Pages (base: /gift-shop-site) в dist/
npm run preview  # предпросмотр сборки
```

## Сборка для локального сервера

```bash
npm run build:local
```

Создаёт папку `local-site/` и архив `local-site.zip` с `index.html`, `_astro/` и
`favicon.svg`. Пути в сборке абсолютные от корня сервера (`/`), поэтому:

- **корень сервера** (например, `htdocs/`, `www/`, `python -m http.server` из папки
  `local-site/`) — просто загрузите содержимое `local-site/` или распакуйте
  `local-site.zip` в корень сайта;
- **подпапка** (например, `http://localhost/gift-shop/`) — пересоберите с нужным
  префиксом: `BASE_PATH=/gift-shop/ npm run build:local` (в PowerShell:
  `$env:BASE_PATH='/gift-shop/'; npm run build:local`);
- **свой домен** — `SITE_URL=https://example.ru BASE_PATH=/ npm run build:local`
  (тогда в сборку попадёт canonical и `og:url`).

Сборка для GitHub Pages (`npm run build`) при этом не меняется: без переменных
окружения используется `base: /gift-shop-site`.

## Структура

```
src/
  data/shop.ts          — телефон, адрес, ссылки, рейтинг (единый источник)
  layouts/Layout.astro  — <head>, мета-теги, Open Graph, JSON-LD LocalBusiness
  pages/index.astro     — сборка страницы
  components/           — секции лендинга
  styles/global.css     — все стили
public/favicon.svg      — иконка сайта
scripts/build-local.mjs — сборка статики для локального сервера (local-site/ + zip)
.github/workflows/deploy.yml — деплой на GitHub Pages при пуше в main
```

## Правки контента

- Телефон, адрес, ссылки и рейтинг — в `src/data/shop.ts`.
- Тексты, ассортимент, товары витрины и отзывы — в соответствующих компонентах `src/components/`.
- Товары, цены и иллюстрации в секции «Витрина» (`Showcase.astro`, `ProductArt.astro`) —
  **примеры** для демонстрации, помечены на сайте. Часы работы не указаны намеренно:
  их нужно уточнить у магазина.

## Деплой

GitHub Actions собирает сайт и публикует `dist/` на GitHub Pages при каждом пуше
в `main`. В настройках репозитория: Settings → Pages → Source: GitHub Actions.
