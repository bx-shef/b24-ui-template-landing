# Landing · Битрикс24 UI

Шаблон посадочной страницы на Nuxt и Битрикс24 UI для разработчиков сайтов продуктов и услуг. В демо есть мониторинг «Пульс», проект кухни, акция на монтаж и ремонт комнаты с калькулятором сметы.

[![Landing — готовый шаблон приложения](screenshots/readme-cover.webp)](https://landing.templates.bx-shef.by/)

![Nuxt](https://img.shields.io/badge/Nuxt-TypeScript-4B3CD0) ![Node.js](https://img.shields.io/badge/Node.js-24-4B3CD0) [![MIT](https://img.shields.io/badge/license-MIT-4B3CD0)](LICENSE)

[Открыть демо](https://landing.templates.bx-shef.by/) · [Мобильный экран](screenshots/mobile.png) · [Карта проекта](docs/project-map.md) · [Архитектура, MCP, Skills и промпт для адаптации](AGENTS.md) · [Исходный шаблон](https://github.com/nuxt-ui-templates/landing/tree/b2c343cb40085b8eb89aca149397f45ab03561d0)

```sh
git clone --branch main https://github.com/bx-shef/b24-ui-template-landing.git
cd b24-ui-template-landing
npm ci
npm run dev
```

Для запуска достаточно Node.js 24. Портал и ключи доступа не требуются.

Главная — русская адаптация продуктовой посадочной Nuxt UI. На примере вымышленного сервиса мониторинга «Пульс» она показывает первый экран с двумя действиями, анимированный терминал, ряд инструментов, шесть возможностей, четыре показателя и завершающий блок с командой клонирования.

## Что попробовать

Выберите «Открыть демо» и перейдите из карточки возможности к показателям. В конце страницы скопируйте команду `git clone` и откройте README кнопкой «Открыть инструкцию». В меню «Шаблоны» доступны все 11 публичных демонстраций. Текст, действия и набор показателей находятся в `content/index.json`. Значения в демонстрации иллюстративные.

Отдельный [конструктор проекта кухни](https://landing.templates.bx-shef.by/project#preview) показывает пример для мастерской. Выберите планировку, длину стен и материал фасадов, затем передайте параметры в форму замера. Подтверждение появляется в браузере.

## Ремонт комнаты

Маршрут `/renovation` — рекламная посадочная одной услуги вымышленной бригады «Светлый метр». Посетитель выбирает пакет работ («Освежить» — 45 BYN/м², «Обновить» — 85 BYN/м²), задаёт площадь комнаты полем или ползунком и сразу видит ориентир: площадь × ставка, материалы не включены. Блок «Комната до и после ремонта» сравнивает два снимка ползунком и кнопками «Показать до» и «Показать после». Тестовая заявка показывает подтверждение с выбранными параметрами, данные остаются в браузере. Иллюстрации `public/room-before.webp` и `public/room-after.webp` сгенерированы для примера. Страница — `app/pages/renovation.vue`.

[Открыть пример](https://landing.templates.bx-shef.by/renovation)

## Акционная посадочная

На маршруте `/offers` покупатель выбирает первый или повторный заказ, сравнивает три пакета работ, подбирает пакет по составу монтажа и оформляет локальную демо-заявку. Цены и скидки относятся к вымышленной студии. [Ссылка на условия](https://landing.templates.bx-shef.by/offers?segment=existing#conditions) открывает условия для повторного клиента.

[Полная страница на компьютере](screenshots/offers-desktop.png) · [На телефоне](screenshots/offers-mobile.png)

Композиция адаптирована из [акционной посадочной Битрикс24](https://offers.bitrix24.ru/offers/).

## Проверка и production-сборка

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

Production-сервер запускается командой `node .output/server/index.mjs`.

## Предпросмотр

![Посадочная «Пульс»](screenshots/desktop.png)

[Вся страница на компьютере](screenshots/desktop-full.png) · [Вся страница на телефоне](screenshots/mobile-full.png)

[Мобильный экран](screenshots/mobile.png) · [Описание для поисковых ассистентов](https://landing.templates.bx-shef.by/llms.txt)

## Деплой в Битрикс24 Вайбкод

Для шаблона `landing` используйте профиль `catalog`. Добавьте его в корневой `vibecode.json`, сохранив другие профили, и закоммитьте файл. GitHub Action читает конфигурацию из HEAD.

```json
{
  "catalog": {
    "runtime": "node24",
    "directory": "vibe-dist",
    "start": "node server/index.mjs",
    "healthPath": "/"
  }
}
```

На Linux с Node.js 24 выполните `npm ci` и `npm run build`. После сборки запустите [подготовку архива](https://github.com/bx-shef/b24-ui/blob/a16038ebf15ab2c271eec98537de028ca9588b64/deploy/templates/prepare-vibecode.sh) командой `bash scripts/prepare-vibecode.sh`, предварительно сохранив скрипт по этому пути. В корень архива попадает содержимое `vibe-dist`. Из корня архива сервер запускается командой `node server/index.mjs` на порту 3000.

[Скопируйте workflow из Starter](https://github.com/bx-shef/b24-ui-template-starter/blob/343b5c5d4dae949ec00beeef75dd35ca901beb8b/docs/VIBECODE.md#пример-workflow-для-каталога) и включите шаг подготовки после сборки. Сначала проверьте упаковку с выключенным `deploy`. Для отправки в приватное приложение Galaxy укажите VIBE_SERVER_ID и передайте VIBE_API_KEY и полный VIBE_ENV_JSON только защищённому шагу публикации. При обновлении укажите версию снимка в `base`.

После публикации проверьте `/`. Откройте `/offers` напрямую, отправьте тестовую форму и проверьте подтверждение.

[Быстрый старт](https://vibecode.bitrix24.tech/docs/quickstart) · [Deploy API](https://vibecode.bitrix24.tech/docs/infra/deploy/deploy) · [Секреты приложения](https://vibecode.bitrix24.tech/docs/applications/app-secrets)

## Источники и другие примеры

[Исходный шаблон](https://github.com/nuxt-ui-templates/landing/tree/b2c343cb40085b8eb89aca149397f45ab03561d0)

[Starter](https://starter.templates.bx-shef.by/) · [Starter vue](https://starter-vue.templates.bx-shef.by/) · [Dashboard](https://dashboard.templates.bx-shef.by/) · [Dashboard vue](https://dashboard-vue.templates.bx-shef.by/) · [Docs](https://docs.templates.bx-shef.by/) · [SaaS](https://saas.templates.bx-shef.by/) · [Chat](https://chat.templates.bx-shef.by/) · [Chat vue](https://chat-vue.templates.bx-shef.by/) · [Calendar](https://calendar.templates.bx-shef.by/) · [Editor](https://editor.templates.bx-shef.by/)

[UI](https://b24-ui.bx-shef.by/) · [JS SDK](https://b24-js-sdk.bx-shef.by/) · [Icons](https://b24-icons.bx-shef.by/)

## Сборка и статистика

Меню «О шаблоне» ведёт в каталог и к запуску GitHub Actions, собравшему образ. В самостоятельной копии значения берутся из `template-build.json`. Для публичного демо GitHub Actions формирует этот файл при сборке из `main` репозитория `bx-shef/b24-ui`. [Версия работающего демо](https://landing.templates.bx-shef.by/template-build.json).

Публичные идентификаторы счётчиков задаются переменными GitHub Actions `TEMPLATES_GA4_ID` и `TEMPLATES_METRIKA_ID`. В локальной копии им соответствуют поля `ga4` и `metrika` в `template-build.json`. Пустые значения отключают интеграции. Посетитель может включить сбор событий и отозвать согласие в меню «О шаблоне». Счётчики получают тип маршрута, название действия, идентификатор шаблона и SHA сборки. Поля форм, текст документов, параметры URL и идентификаторы диалогов исключены.

[Как вести проект и принимать изменения](CONTRIBUTING.md)

## Соответствие исходному шаблону

Из закреплённой версии Nuxt UI перенесены шапка, выпадающее меню, анимированный терминал, шейдер WebGPU, сетки возможностей и показателей, финальный призыв к действию и копирование команды. Для оформления используются `B24PageHero`, `B24PageLogos`, `B24PageSection`, `B24PageCard`, `B24PageCTA` и другие компоненты Битрикс24 UI 2.22.0. Иконки поставляет `@bxshefby/icons-json` 0.7.1. При сокращённой анимации содержание остаётся видимым, на устройствах без WebGPU используется статический фон. [Исходный шаблон](https://github.com/nuxt-ui-templates/landing/tree/b2c343cb40085b8eb89aca149397f45ab03561d0)
