---
layout: page
title: "10.1.1. Rows and columns"
lang: en
translation_of: /interactive/Chapter10BidiInteractive/
full-width: true
author: Guy Sides
credit: Thanks to Daphna Levy Rashti for the idea
---

{: .box-note}
Select every cell that meets the condition. Both indices start at zero.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<div class="interactive-container" id="logic-painter-container">



    <div class="logic-toast" id="logic-painter-toast" aria-live="polite"></div>

    <div class="code-box" id="logic-painter-code">
        Loading…
    </div>

    <div class="game-area">

        <div class="axis-label axis-label-col">
            column →
        </div>

        <div class="header-numbers col-numbers">
            <div>0</div><div>1</div><div>2</div><div>3</div><div>4</div>
        </div>

        <div class="axis-label axis-label-row">
             ← row
        </div>

        <div class="header-numbers row-numbers">
            <div>0</div><div>1</div><div>2</div><div>3</div><div>4</div>
        </div>

        <div class="grid-container" id="logic-painter-grid"></div>
    </div>

    <button class="btn" onclick="checkSolution()">Check answer</button>
    <div id="logic-painter-message"></div>

</div>

<script src="/assets/js/logic-painter.js"></script>

[10.1.2. Matrix diagonals](/cs3e/en/Chapter10BidiInteractiveDiag/)
