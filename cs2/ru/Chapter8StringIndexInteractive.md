---
layout: page
title: Индексы символов в строке
subtitle: Читаем символ строки по индексу
author: Гай Сидес
lang: ru
translation_of: /interactive/Chapter8StringIndexInteractive/
full-width: true
---

{: .box-note}
Цель игры - сформировать интуитивное понимание прямого доступа по индексу: `s[i]`, `s.Length`, последний индекс и что происходит, когда выходит за пределы границ. Здесь не используется `IndexOf`, `Contains` или `Substring`.

<link rel="stylesheet" href="{{ '/assets/css/index-intuition-games.css' | relative_url }}">

<div class="index-game" id="string-index-game" data-game="strings">
    <div class="index-game__topbar">
        <h2 class="index-game__title">Индексы символов в строке</h2>
        <div class="index-game__score" data-role="score">Шаг 1</div>
    </div>

    <div class="index-game__layout">
        <section class="index-game__stage" aria-label="Игровое поле">
            <div class="index-game__story" data-role="story"></div>
            <div class="index-game__visual" data-role="visual"></div>
            <div class="index-game__feedback" data-role="message" aria-live="polite"></div>
        </section>

        <section class="index-game__mission" aria-label="Условие и код">
            <div class="index-game__task" data-role="task"></div>
            <pre class="index-game__code"><code data-role="code"></code></pre>
            <div class="index-game__choices" data-role="choices"></div>
            <div class="index-game__controls">
                <button class="index-game__btn" type="button" data-action="prev">Назад</button>
                <button class="index-game__btn index-game__btn--primary" type="button" data-action="check">Проверка</button>
                <button class="index-game__btn" type="button" data-action="next">Далее</button>
                <button class="index-game__btn" type="button" data-action="reset">Сброс</button>
            </div>
        </section>
    </div>
</div>

<div markdown="1" class="box-success">

Следующая страница для массивов: [Игра с массивами: непрерывность индексов]({{ '/cs2/ru/Chapter9ArrayIndexInteractive/' | relative_url }})

</div>

<details markdown="1"><summary>Для учителя: Что подчеркивает игра?</summary>

- Индекс начинается с 0.
- `s.Length` - это количество символов, поэтому `s[s.Length]` выходит за пределы массива.
- Последний индекс равен `s.Length - 1`.
- Строка позволяет читать по индексу, но не устанавливать значение для конкретного символа.
- Поиск символов без использования `IndexOf` включает в себя итерацию по массиву и проверку каждого элемента `s[i]`.

</details>

<script src="{{ '/assets/js/index-intuition-games.js' | relative_url }}"></script>
