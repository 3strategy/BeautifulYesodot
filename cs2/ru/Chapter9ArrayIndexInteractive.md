---
layout: page
title: Индексы элементов массива
subtitle: Читаем и изменяем элементы по индексу
author: Гай Сидес
lang: ru
translation_of: /interactive/Chapter9ArrayIndexInteractive/
full-width: true
---

{: .box-note}
Игра продолжает использовать ту же интуицию, связанную с индексацией: чтение и запись по индексу. В массиве можно также выполнять присваивание значения элементу, а в массиве строк можно встретить выражения, такие как `cars[0][1]`.

<link rel="stylesheet" href="{{ '/assets/css/index-intuition-games.css' | relative_url }}">

<div class="index-game" id="array-index-game" data-game="arrays">
    <div class="index-game__topbar">
        <h2 class="index-game__title">Индексы элементов массива</h2>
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

Строка для подготовки строк: [Игра со строками: Сортировка по индексам]({{ '/cs2/ru/Chapter8StringIndexInteractive/' | relative_url }})

</div>

<details markdown="1"><summary>Для учителя: Что подчеркивает игра?</summary>

- `arr[i]` - это элемент массива, находящийся по конкретному индексу.
- В массиве можно выполнять присваивание: `arr[i] = value`.
- `arr[arr.Length]` приводит к ошибке, поскольку последний индекс равен `arr.Length - 1`.
- `cars[0][1]` называется двумя способами: сначала элемент в массиве, а затем символ в строке.
- Цикл `for` подходит, когда нужно получить индекс или записывать значения в элементы. Цикл `foreach` удобен, когда нужно просто перебирать значения.

</details>

<script src="{{ '/assets/js/index-intuition-games.js' | relative_url }}"></script>
