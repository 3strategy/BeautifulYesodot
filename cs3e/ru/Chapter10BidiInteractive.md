---
layout: page
title: 10.1.1. Строки и столбцы матрицы
subtitle: Базовая интерактивная практика
author: Гай Сидес
lang: ru
credit: Благодарность Дафе Леви Рашети за идею
translation_of: /interactive/Chapter10BidiInteractive/
full-width: true
---

<div class="interactive-container" id="logic-painter-container">

    <p>Ваша задача - отметить все ячейки, которые удовлетворяют условию!</p>

    <div class="logic-toast" id="logic-painter-toast" aria-live="polite"></div>

    <div class="code-box" id="logic-painter-code">
        Загрузка…
    </div>

    <div class="game-area">
        
        <div class="axis-label axis-label-col">
            col (столбец) →
        </div>

        <div class="header-numbers col-numbers">
            <div>0</div><div>1</div><div>2</div><div>3</div><div>4</div>
        </div>

        <div class="axis-label axis-label-row">
             ← row (строка)
        </div>

        <div class="header-numbers row-numbers">
            <div>0</div><div>1</div><div>2</div><div>3</div><div>4</div>
        </div>

        <div class="grid-container" id="logic-painter-grid"></div>
    </div>

    <button class="btn" onclick="checkSolution()">Проверьте ответ</button>
    <div id="logic-painter-message"></div>

</div>

<script src="/assets/js/logic-painter.js"></script>
