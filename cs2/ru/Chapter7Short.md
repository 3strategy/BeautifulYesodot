---
layout: page
title: 7. Методы — краткое введение
subtitle: Объявление методов, вызов и передача параметров
author: Гай Сидес
lang: ru
translation_of: /cs2/Chapter7Short/
---

{: .box-note}
Вы научитесь объявлять методы, вызывать их из Main и передавать параметры. Проследите, куда вернётся управление после каждого вызова.

[Предыдущая глава — 6. Вложенные циклы]({{ '/cs2/ru/Chapter6/' | relative_url }}){: data-sequence-nav="prev"}

<head>
  <style>
    #anim-container {
    position: relative;    /* make this the coordinate system for everything inside */
    min-height: 20em; 
    }
    .box {
      width: 16em;
      height: 10em;
      border: 2px solid #333;
      border-radius: 6px;
      direction: LTR;
      text-align:left;
      position: absolute;
      background: var(--backs-col);
      box-shadow: 2px 2px 5px rgba(0,0,0,0.1);
    }
    #main { top: 40px; left: 40px; }
    #func { top: 40px; right: 40px; }
    #arrow {
      position: absolute;
      top: 70px;
      text-align:left;
      font-size: 2rem;
      opacity: 0;
      transition: left 1s ease, opacity 0.5s ease;
    }
    .bubble {
      position: absolute;
      padding: 4px 8px;
      background: var(--backw-col);
      border: 1px solid #99c;
      border-radius: 4px;
      font-size: 0.9em;
      opacity: 0;
      transition: left 1s ease, top 1s ease, opacity 0.5s ease;
      pointer-events: none;
    }
    #log {
      position: absolute;
      direction: LTR;
      text-align:left;
      bottom: 150px;
      left: 40px;
      right: 40px;
      font-style: italic;
      color: var(--text-col);
    }
    #start {
      position: absolute;
      bottom: 20px;
      right: 40px;
    }
  </style>
</head>

<!-- **Примечание:** Некоторые преподаватели учат функции раньше – уже после цикла `for` и до цикла `while` или даже до `for`. Однако в этой программе было решено учить функции только после циклов `for`, `while` и вложенных циклов, как часть продвинутой стадии алгоритмического мышления. Хотя лично я рекомендую учить функции раньше, мы придерживаемся программы и представим этот раздел после 6-го раздела. -->

## 7.1 Функции без параметров {#id7.1}

Метод без параметров можно вызвать из Main для выполнения отдельной задачи. В этом примере у метода нет параметров, а тип void означает, что он не возвращает значение.

{% highlight csharp linenos %}public static void PrintStars10()
{
    for (int i = 0; i < 10; i++)
        Console.Write("*");
    Console.WriteLine();
}

public static void Main()
{
    // Вызов функции 3 раза
    PrintStars10();
    PrintStars10();
    PrintStars10();
}
{% endhighlight %}

### Примеры:

<details open markdown="1"><summary>Вывод суммы четных чисел от 1 до 100</summary>

```csharp
public static void SumEven100()
{
    int sum = 0;
    for (int num = 1; num <= 100; num++)
        if (num % 2 == 0)
            sum += num;
    Console.WriteLine($"Sum of even numbers 1-100 is {sum}");
}
```
</details>

---

<details open markdown="1"><summary>Схема выполнения чтения из 3 функций</summary>

<div class="mermaid">
flowchart TD
    Start([1. Вход в Main]) --> Main
    Main["Метод Main"] -->|"2. Вызов SayHello()"| SayHello["SayHello выводит Hello World"]
    SayHello -->|return| Main
    Main -->|"3. Вызов AddNumbers()"| AddNumbers["AddNumbers вычисляет 3 + 5 и выводит результат"]
    AddNumbers -->|return| Main
    Main -->|"4. Вызов SayGoodbye()"| SayGoodbye["SayGoodbye выводит Goodbye"]
    SayGoodbye -->|return| Main
    Main --> End([5. Завершение])
    style Main fill:#4fc3f7,stroke:#0277bd,stroke-width:4px,color:#fff
    style SayHello fill:#ffb74d,stroke:#f57c00,stroke-width:2px
    style AddNumbers fill:#ffb74d,stroke:#f57c00,stroke-width:2px
    style SayGoodbye fill:#ffb74d,stroke:#f57c00,stroke-width:2px
    style Start fill:#81c784,stroke:#388e3c,stroke-width:2px
    style End fill:#e57373,stroke:#d32f2f,stroke-width:2px
    linkStyle default stroke:#666666,stroke-width:3px
</div>

</details>



## 7.2 Функции с параметрами {#id7.2}

Чтобы сделать функцию более гибкой, мы определяем для нее *параметры* – переменные, которые определяют ее поведение при вызове.

{% highlight csharp linenos %}
public static void PrintStars(int length)
{
    for (int i = 0; i < length; i++)
        Console.Write("*");
    Console.WriteLine();
}

public static void Main()
{
    PrintStars(5);   // *****
    PrintStars(10);  // **********
    PrintStars(3);   // ***
}
{% endhighlight %}

### Примеры:

<details markdown="1"><summary>PrintRectangle(rows, cols)</summary>

```csharp
public static void PrintRectangle(int rows, int cols)
{
    for (int i = 0; i < rows; i++)
    {
        for (int j = 0; j < cols; j++)
            Console.Write("*");
        Console.WriteLine();
    }
}
```
</details>

<details markdown="1"><summary>SayHello(string userName)</summary>

```csharp
public static void SayHello(string userName)
{
    Console.WriteLine($"שלום, {userName}!");
}
```

</details>


---


<details open markdown="1"><summary>Анимация: Передача параметров функции</summary>

<div id="anim-container">

  <div id="main" class="box">Main(int[] args)
  &lbrace;
  <br>
  int n = Function1(42,"alice");
  &rbrace;</div>
  <div id="func" class="box">
    int Function1(<span id="num">int a</span>, <span id="name">string name</span>)
  </div>

  <div id="arrow">➔</div>
  <div id="param" class="bubble">( … )</div>
  <div id="result" class="bubble">…</div>

  <div id="log">Click “Start” to see the call.</div>
  <button id="start">Start Animation</button>




</div>

</details>


### Краткий обзор среднего уровня

В разделах 7.1–7.2 мы изучили, как определять функции типа `void` как с параметрами, так и без них. В таких функциях можно группировать повторяющийся код, улучшать читаемость и делать код более гибким. В следующих функциях (раздел 7.3) мы изучим функции, которые возвращают значение (`return`), включая основные типы данных и логический тип.

  <script>
    const main   = document.getElementById('main');
    const func   = document.getElementById('func');
    const arrow  = document.getElementById('arrow');
    const param  = document.getElementById('param');
    const result = document.getElementById('result');
    const log    = document.getElementById('log');
    const btn    = document.getElementById('start');
    const numArg = document.getElementById('num');
    const nameArg= document.getElementById('name');

    btn.addEventListener('click', () => {
      // 1) Prepare function signature and param bubble

      param.textContent  = '(42, "Alice")';
      param.textAlign = 'left';
      param.direction = 'LTR';
      log.textContent    = 'Main() → calling Function1';

      // 2) Fade in arrow and param at Main edge
      const startX = main.offsetLeft + main.offsetWidth;
      arrow.style.left   = startX + 'px';
      arrow.style.opacity= 1;
      param.style.left   = startX + 'px';
      param.style.top    = (main.offsetTop - 50) + 'px';
      param.style.opacity= 1;

      // 3) Animate param traveling into Function1’s parentheses
      setTimeout(() => {
        const endParamX = func.offsetLeft + 150;  // roughly over the '(' inside func box
        const endParamY = func.offsetTop +5;
        param.style.left = endParamX + 'px';
        param.style.top  = endParamY + 'px';
      }, 200);



      // 4) Arrow follows shortly after
      setTimeout(() => {
        arrow.style.left = (func.offsetLeft - 30) + 'px';
      }, 600);

      // 3b) Animate param traveling into Function1’s parentheses
      setTimeout(() => {
        numArg.textContent  = '42';
        nameArg.textContent = '"Alice"';
      }, 800);

      // 5) When param arrives, “consume” it into Function1
      setTimeout(() => {
        param.style.opacity = 0;
        log.textContent     = 'Function1 is processing…';
      }, 1400);

      // 6) After a pause, prepare return value bubble at func
      setTimeout(() => {
        result.textContent   = '6';
        result.style.left    = (func.offsetLeft + func.offsetWidth - 20) + 'px';
        result.style.top     = (func.offsetTop - 20) + 'px';
        result.style.opacity = 1;
        log.textContent      = 'Function1 returns 6';
        arrow.textContent    = '⟵';
      }, 2000);

      // 7) Animate result traveling back toward Main
      setTimeout(() => {
        const returnX = main.offsetLeft + main.offsetWidth;
        result.style.left = 3.8 + 'em';
        result.style.top = 5 +'em';
        arrow.style.left  = returnX + 'px';
      }, 2200);

      // 8) Hide arrow & result, finish log
      setTimeout(() => {
        arrow.style.opacity  = 0;
        result.style.opacity = 0;
        result.style.left    = (func.offsetLeft + func.offsetWidth - 20) + 'px';
        arrow.textContent    = '➔'; // reset arrow

        numArg.textContent  = 'int a';
        nameArg.textContent = 'string name';
        log.textContent      = 'Main() received result 6';

        arrow.style.left   = startX + 'px';
        
        param.style.left   = main.offsetLeft + main.offsetWidth + 'px';
        param.style.top    = (main.offsetTop - 50) + 'px';

      }, 4200);
    });
  </script>

[Следующая глава — 7. Методы, параметры и возвращаемые значения]({{ '/cs2/ru/Chapter7Full/' | relative_url }}){: data-sequence-nav="next"}
