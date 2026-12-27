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
npm run build    # сборка в dist/
npm run preview  # предпросмотр сборки
```

## Структура

```
src/
  data/shop.ts          — телефон, адрес, ссылки, рейтинг (единый источник)
  layouts/Layout.astro  — <head>, мета-теги, Open Graph, JSON-LD LocalBusiness
  pages/index.astro     — сборка страницы
  components/           — секции лендинга
  styles/global.css     — все стили
public/favicon.svg      — иконка сайта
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
