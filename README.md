# Landing · Битрикс24 UI

[![Landing — готовый шаблон приложения](screenshots/readme-cover.webp)](https://landing.templates.bx-shef.by/)

![Nuxt](https://img.shields.io/badge/Nuxt-TypeScript-4B3CD0) ![Node.js](https://img.shields.io/badge/Node.js-24-4B3CD0) [![MIT](https://img.shields.io/badge/license-MIT-4B3CD0)](LICENSE)

[Открыть демо](https://landing.templates.bx-shef.by/) · [Мобильный экран](screenshots/mobile.png) · [Архитектура, MCP, Skills и промпт для адаптации](AGENTS.md) · [Исходный шаблон](https://github.com/nuxt-ui-templates/landing/tree/b2c343cb40085b8eb89aca149397f45ab03561d0)

```sh
git clone https://github.com/bx-shef/b24-ui-template-landing.git
cd b24-ui-template-landing
npm ci
npm run dev
```

Для запуска шаблона обязательных переменных окружения нет. 

Демонстрация столярной студии в Минске: проект угловой кухни «Линия», хронология работ и запись на замер.

[Открыть демо](https://landing.templates.bx-shef.by/) · [Возможность Битрикс24: Сайты и магазины](https://www.bitrix24.ru/features/crm/sites/)

## Что попробовать

На главной показан пример заказа кухни. Семь строк журнала появляются по очереди. Откройте «Возможности» и «Показатели» в шапке, перейдите по карточке в соответствующий раздел проекта или акции. В конце страницы можно скопировать исходную спецификацию. В меню «Шаблоны» собраны все 11 примеров.

В [конструкторе проекта](https://landing.templates.bx-shef.by/project#preview) выберите планировку, длину стен и материал фасадов, затем передайте параметры в форму замера. Подтверждение появляется в браузере. Запрос не передаётся в CRM.

## Акционная посадочная

На маршруте `/offers` покупатель выбирает первый или повторный заказ, сравнивает три пакета работ, подбирает пакет по составу монтажа и оформляет локальную демо-заявку. Цены и скидки относятся к вымышленной студии. [Ссылка на условия](https://landing.templates.bx-shef.by/offers?segment=existing#conditions) открывает условия для повторного клиента.

[Полная страница на компьютере](screenshots/offers-desktop.png) · [На телефоне](screenshots/offers-mobile.png)

Композиция адаптирована из [акционной посадочной Битрикс24](https://offers.bitrix24.ru/offers/).

## Запуск

Node.js 24, Nuxt с серверным рендерингом, компоненты Bitrix24 UI. Для демо не нужны токены, портал или персональные данные.

```sh
npm ci
npm run dev
```

Проверка перед публикацией:

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

Production-сервер запускается командой `node .output/server/index.mjs`.

## Предпросмотр

![Посадочная студии](screenshots/desktop.png)

[Мобильный экран](screenshots/mobile.png) · [Описание для поисковых ассистентов](https://landing.templates.bx-shef.by/llms.txt)

## Источники и другие примеры

[Исходный шаблон](https://github.com/nuxt-ui-templates/landing/tree/b2c343cb40085b8eb89aca149397f45ab03561d0)

[Классная комната](https://starter.templates.bx-shef.by/) · [Дело и слово](https://starter-vue.templates.bx-shef.by/) · [Лавка заказов](https://dashboard.templates.bx-shef.by/) · [Контур мебели](https://dashboard-vue.templates.bx-shef.by/) · [Смена](https://docs.templates.bx-shef.by/) · [Маршрут](https://saas.templates.bx-shef.by/) · [Стол сервиса](https://chat.templates.bx-shef.by/) · [Методическая](https://chat-vue.templates.bx-shef.by/) · [Бригада](https://calendar.templates.bx-shef.by/) · [Практика](https://editor.templates.bx-shef.by/)

[UI](https://b24-ui.bx-shef.by/) · [JS SDK](https://b24-js-sdk.bx-shef.by/) · [Icons](https://b24-icons.bx-shef.by/)

## Сборка и статистика

Меню «О шаблоне» ведёт в каталог и к запуску GitHub Actions, собравшему образ. В самостоятельной копии значения берутся из `template-build.json`. В каталоге staging CI формирует этот файл перед сборкой.

Публичные идентификаторы счётчиков задаются переменными GitHub Actions `TEMPLATES_GA4_ID` и `TEMPLATES_METRIKA_ID`. В локальной копии им соответствуют поля `ga4` и `metrika` в `template-build.json`. Пустые значения отключают интеграции. Посетитель может включить сбор событий и отозвать согласие в меню «О шаблоне». Счётчики получают тип маршрута, название действия, идентификатор шаблона и SHA сборки. Поля форм, текст документов, параметры URL и идентификаторы диалогов исключены.

[Как вести проект и принимать изменения](CONTRIBUTING.md)

## Соответствие исходному шаблону

Из [Nuxt UI Landing](https://github.com/nuxt-ui-templates/landing/tree/b2c343cb40085b8eb89aca149397f45ab03561d0) перенесены композиция страницы, шапка, выпадающий список шаблонов, анимированный терминал, пиксельный шейдер WebGPU, сетки возможностей и показателей, нижний призыв к действию и копирование. Шейдер включается на совместимых устройствах. Настройка сокращённой анимации учитывается. Компоненты страницы поставляются библиотекой Bitrix24 UI, иконки предоставляет пакет Bitrix24 Icons. Названия, действия и данные локализованы для студии в Минске в `content/index.json`. Ряд инструментов использует список и штатные иконки до [выхода B24PageLogos](https://github.com/bx-shef/b24-ui/issues/236).

Отдельные маршруты `/project` и `/offers` сохраняют конструктор кухни и акцию с подбором работ.
