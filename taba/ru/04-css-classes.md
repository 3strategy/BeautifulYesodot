---
layout: page
title: "04 — Оформляем сайт с помощью CSS"
subtitle: Цвета, отступы и классы оформления; изменяем CSS в среде разработки и сразу видим результат благодаря автоматическому обновлению или Hot Reload
lang: ru
language: ru
translation_of: /taba/04-css-classes/
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 5
track: core
published: true
companion_commit: cf47e9a44b213154d234e3797e69eb05fbc4c2a3
companion_previous: 7a9346ec48cfdb1d434e910fbc6076b416cd5828
---

{: .box-note}
Оформим сайт с помощью CSS: изменим цвета и отступы, добавим класс оформления и после каждого изменения посмотрим результат в браузере.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Предыдущий урок: 03 — Сайт становится моим]({{ '/taba/ru/03-my-theme/' | relative_url }}){: data-sequence-nav="prev"} · [Следующий урок: 05 — Красивый сайт с Bootstrap]({{ '/taba/ru/05-bootstrap/' | relative_url }}){: data-sequence-nav="next"}

На сенсорном экране проведите вправо для перехода к следующему уроку, влево — к предыдущему.
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/cf47e9a44b213154d234e3797e69eb05fbc4c2a3) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/7a9346ec48cfdb1d434e910fbc6076b416cd5828...cf47e9a44b213154d234e3797e69eb05fbc4c2a3)
-->

## Чему научимся

- Использовать класс оформления и распознавать селектор (selector).
- Различать `color`, `background` и `padding`.
- Сразу видеть результат изменения CSS.

{: .box-note}
Объединим заголовок, список и картинку из урока 3 в один блок с классом `intro`. Изменим цвет фона и отступы от краёв блока и посмотрим, как он выглядит в браузере.

## Небольшая лаборатория оформления

Запустите сайт и проверьте, что на главной странице виден список из урока 3.

Откройте `wwwroot/css/site.css`. Оставьте правила шаблона и добавьте в конец правила оформления, приведённые ниже. Запустите `dotnet watch` или Hot Reload. После добавления измените только `--forest`, сохраните и посмотрите результат. Затем измените `padding` и верните удобное значение. `class="intro"` связывает область HTML с правилом `.intro`. Класс CSS — это имя правила оформления, а не класс языка C#. Переменные CSS собирают палитру цветов в одном месте.

## Два способа использовать классы оформления

`class="intro"` ссылается на правило `.intro`, которое мы напишем в `site.css`. А `class="text-center"` и `class="container"` ссылаются на классы Bootstrap, уже включённые в шаблон. В одном атрибуте `class` можно сочетать несколько имён, разделённых пробелами. На следующем уроке используем эти классы для создания колонок и карточек.

## Изменения в коде

### `Pages/Index.cshtml`

Внесите следующее изменение в существующий файл. Знаки `+` и `-` обозначают изменения и не являются частью кода:

````diff
 @model IndexModel
 @{
     ViewData["Title"] = "בית";
 }
+<section class="intro">
 <h1>החיות שלי</h1>
 <p>ברוכים הבאים לפינה שלי בטבע. נכיר חיות, נקרא עליהן ונלמד איך מטפלים בהן.</p>
 <h2>מה תמצאו כאן?</h2>
 <ul>
     <li>חיות שיש להן סיפור</li>
     <li>מדריכי טיפול קצרים</li>
     <li>המלצות שלי להיכרות מקרוב</li>
 </ul>
 <a href="https://he.wikipedia.org/wiki/שועל">לקריאה על שועלים</a>
 <img src="~/images/fox.svg" alt="איור של שועל" width="180" />
+</section>
````

### `wwwroot/css/site.css`

Добавьте следующие правила в конец файла, после последней закрывающей фигурной скобки. Оставьте правила шаблона на месте; знаки `+` обозначают новые строки и не входят в вводимый код:

````diff
+:root {
+    --forest: #173f35;
+    --leaf: #4d7058;
+    --paper: #f7f5ed;
+    --accent: #e6b66b;
+}
+body { font-family: Arial, sans-serif; color: var(--forest); background: var(--paper); line-height: 1.7; }
+a { color: var(--forest); text-underline-offset: .25em; }
+.intro { background: var(--forest); color: #fff; border-radius: 1.5rem; padding: 3rem; }
+.intro h1 { font-size: clamp(2rem, 6vw, 4rem); font-weight: 800; }
+.intro a { color: var(--accent); }
+footer { border-top: 1px solid #d8dfd3; margin-top: 3rem; color: var(--leaf); }
````

## Запускаем и проверяем

1. Фон светлый, а вступительный блок тёмный.
2. Изменение `--forest` меняет оформление без изменения HTML.
3. На узком экране заголовок не выходит за границы.

## Самостоятельное задание и проверка понимания

Выберите свою палитру и измените один отступ. Объясните, какой селектор влияет на заголовок, а какой — на ссылки. Сохраните и проверьте изменение цветов, прежде чем пробовать следующее изменение.

{: .box-success}
Сохраните файлы, проверьте сайт в браузере и объясните, что вы изменили.

{: .box-note}
ИИ может помочь разобраться в сообщении об ошибке и найти неисправность. Вы отвечаете за написание, проверку и объяснение кода; не поручайте агенту писать проект.

<!-- teacher-notes:start
class_periods: 3
teacher-notes:end -->

<!-- lesson-next:start -->
---

## Дальше

- [Дальше: 05 — Красивый сайт с Bootstrap]({{ '/taba/ru/05-bootstrap/' | relative_url }})
<!-- lesson-next:end -->
