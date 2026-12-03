---
layout: page
title: 9. Одномерные массивы
subtitle: Создание массива, обращение по индексу и перебор элементов
author: Гай Сидес
mathjax: true
lang: ru
translation_of: /cs2/Chapter9/
---

{: .box-note}
На примере списка автомобилей вы увидите, как создать массив, прочитать элемент по индексу и перебрать значения с помощью for и foreach. Переключайте шаги под кодом.

[Предыдущая глава — 8. Строки]({{ '/cs2/ru/Chapter8/' | relative_url }}){: data-sequence-nav="prev"}

<!-- https://www.perplexity.ai/search/this-page-goes-to-github-pages-z3w2NJR4SHqGVk14l89Rmw -->
<style>
details, details > summary { display: none; }
#stage {
  position: relative;
  min-height: 25em;
  width: 100%;
}
#stage pre {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  opacity: 0;
  transition: opacity 3s;
  z-index: 1;
  direction: ltr;
  background: inherit;
  margin: 0;
}
#stage pre.show {
  opacity: 1;
  z-index: 2;
}
.button-container {
  margin-top: 0em;
  margin-bottom: 2em;
  display: flex;
  justify-content: flex-start;
  gap: 0.4em;
}
#explanation {
  text-align: center;
  font-weight: bold;
  font-size: 1em;
  min-height: 1em;
  margin-bottom: -3.1em;
  margin-top: 0;
}
.copy-success {
  color: green;
  font-size: 0.9em;
  margin-right: 1em;
  display: inline-block;
  vertical-align: middle;
}
</style>




<details markdown="1"><summary>1. Как превратить `car` в коллекцию строк?</summary>

```csharp
static void Main(string[] args)
{
    string   car  =   "BMW";

    Console.WriteLine(car);
}
```
</details>

<details markdown="1"><summary>2. Добавляем фигурные и квадратные скобки, а в имени переменной используем множественное число. </summary>

```csharp
static void Main(string[] args)
{
    string[] cars = { "BMW", "Ford", "Kia" };

    Console.WriteLine(cars); // ⟹😟Не так, как в Python. Не очень помогает System.String[] print
}
```



</details>

<details markdown="1"><summary>3. Можно получить доступ к элементу в массиве **по индексу**.</summary>

```csharp
static void Main(string[] args)
{
    string[] cars = { "BMW", "Ford", "Kia" };

    Console.WriteLine(cars[0]); // выводит BMW, ведет себя как строка
    Console.WriteLine(cars[0][1]); // ??? И что это выведет?
}
```
</details>


<details markdown="1"><summary>4. Здесь уже возникла **проблема**</summary>

```csharp
static void Main(string[] args)
{
    string[] cars = { "BMW", "Ford", "Kia" };


        Console.WriteLine(cars[0]);
        Console.WriteLine(cars[1]);
        Console.WriteLine(cars[2]);
        Console.WriteLine(cars[3]); //index out of range exception
        // Program WILL CRUSH 
        Console.ReadLine();




}
```
</details>



<details markdown="1"><summary>5. Можно обрабатывать ситуации, когда возникает **исключение** (Exception).</summary>

```csharp
static void Main(string[] args)
{
    string[] cars = { "BMW", "Ford", "Kia" };
    try
    {
        Console.WriteLine(cars[0]);
        Console.WriteLine(cars[1]);
        Console.WriteLine(cars[2]);
        Console.WriteLine(cars[3]); // 😥Index Out of Range exception😥
    
    }
    catch (Exception e)
    {
        Console.WriteLine($"we had aproblem: {e.Message}");
    }
}
```
</details>


<details markdown="1"><summary>6. Используйте циклы для **перебора всех элементов массива**, но,</summary>

```csharp
static void Main(string[] args)
{
    string[] cars = [ "BMW", "Ford", "Kia" ]; // 🤔 ??? {Круглые скобки} Не было скобок раньше 😲
    
    for (int i = 0; i < cars.Length; i++)
        Console.WriteLine(cars[i]); // 👮 Прямой доступ к элементу по индексу
}
```
</details>



<details markdown="1"><summary>7. **Цикл `foreach`** часто более удобен.</summary>

```csharp
static void Main(string[] args)
{
    string[] cars = { "BMW", "Ford", "Kia" }; //inline initialization

    foreach (string car in cars) 🐭
        Console.WriteLine(car); // Гораздо проще
}
```
</details>



<details markdown="1"><summary>8. Здесь выделяется массив определенного размера, и это **конец предложения**.</summary>

```csharp
static void Main(string[] args)
{
    string[] cars = new string[5]; // Инициализация размером 5. Не допускается изменение размера в дальнейшем.
                                  // И, следовательно, в дальнейшем при работе над проектами мы будем использовать другие структуры.
                                 // Запрещено использование Array.Resize(ref cars, 10); Запрещено использование
    for (int i = 0; i < cars.Length; i++)
    {
        cars[i] = "BMW" + i;
        Console.WriteLine(cars[i]);
    }
}
```
</details>



<details markdown="1"><summary>9. **Важная** разница между типами циклов: **внутри цикла `foreach` нельзя выполнять присваивание**</summary>

```csharp
static void Main(string[] args)
{
    string[] cars = new string[5]; // Выделяем массив размером 5

    foreach (string car in cars) 
        car = "BMW"; // ===== !!! Присваивание - невозможно ======
        // Тем не менее, это удобно при работе с объектами
}
```
</details>

<details markdown="1"><summary>10. Можно **передавать массив в качестве аргумента** функции.</summary>

```csharp
static void Main(string[] args)
{
    int[] nums = { 3,2,1 };
    Add10(nums);
    PrintArr(nums); // prints 13  12  11
    PrintArr(["bus", "bug", "beer", "bear"]); //instanciation in a call with [ ] ???
}
public static void Add10(int[] arr)
{
    for (int i = 0; i < arr.Length; i++)
        arr[i] += 10;
}
static void PrintArr<T>(T[] arr) // Что с этими обобщенными функциями?
{
    foreach (var item in arr)
        Console.Write($" {item} ");
    Console.WriteLine();
}
```
</details>


<details markdown="1"><summary>11. Массив **инициализируется значением `null`, нулями или `false`**, в зависимости от типа данных.</summary>

```csharp
static void Main(string[] args)
{
    string[] cars = new string[5];  // Тогда ничего не будет выведено, можно вывести элементы массива. Все они
    //=== = "" Требуется выполнить цикл инициализации, который сбрасывает элементы массива. Или, в этом случае, инициализирует их все ===
    //=== Очень маловероятно и противоречит работе с объектами в дальнейшем === Я продолжу разъяснять вам этот момент.
    Console.Write(cars[0].Length); // NullReferenceException, но невозможно получить доступ к свойству, так как объект еще не создан
    cars[0] = cars[0] + "wow";    // null, но всё же можно объединить строку с

}
```
</details>


<details markdown="1"><summary>12. Что такое ссылка на объект?</summary>

```csharp
static void Main(string[] args)
{
    char[] chars = ['h', 'e', 'l', 'l', 'o'];
    PrintArr(chars); //        h  e  l  l  o
    WillItChange_יתשנה_או_לא(chars);
    PrintArr(chars); // Stays  h  e  l  l  o
}

static void WillItChange_יתשנה_או_לא(char[] arr)
{
    arr = ['h', 'e', 'l', 'l', '_', 'N', 'o'];
}

```
</details>

<details markdown="1"><summary>13. Пример с тернарным оператором</summary>

```csharp
static void Main(string[] args)
{
    string[] cars = ["BMW", "Ford", "Kia" ,"T"]; // 🤔 ??? {Круглые скобки} Не было скобок раньше 😲

    for (int i = 0; i < cars.Length; i++)
    {
        //ternary operator
        Console.WriteLine($"{cars[i]} is " +
            $"{cars[i].Length} meter{(cars[i].Length>1 ? "s" : "")} long"); // 👮 Прямой доступ к элементу по индексу
    }
        
}

```
</details>


<details markdown="1"><summary>14. Пример использования тернарного оператора для повышения производительности</summary>

```csharp
static void Main(string[] args)
{
    string[] cars = ["BMW", "Ford", "Kia" ,"T"]; // 🤔 ??? {Круглые скобки} Не было скобок раньше 😲

    for (int i = 0; i < cars.Length; i++)
    {
        //ternary operator
        string c = cars[i]; // 👮 Прямой доступ к элементу по индексу
        string sOrNos = c.Length > 1 ? "s" : ""; // Ternary
        Console.WriteLine($"{c} is {c.Length} meter{sOrNos} long"); // 👮 Прямой доступ к элементу по индексу
    }     
}

```
</details>


<details markdown="1"><summary>15. Пример использования тернарного оператора в цикле `foreach`</summary>

```csharp
static void Main(string[] args)
{
    string[] cars = ["BMW", "Ford", "Kia" ,"T"]; 

    foreach (var c in cars)
    {
        string sOrNos = c.Length > 1 ? "s" : ""; // Ternary
        Console.WriteLine($"{c} is {c.Length} meter{sOrNos} long"); 
    }      
}
```
</details>


 <!-- this is the actual page that is displayed -->
<!-- =============================================== -->
<div class="button-container">
  <button id="prevBtn">Назад</button>
  <button id="nextBtn">Далее</button>
  <button id="copyBtn">Скопировать код</button>
  <span id="copyStatus" class="copy-success" style="display:none;">Скопировано!</span>
</div>
<div id="explanation"></div>
<div id="stage"></div>




<script defer>
document.addEventListener('DOMContentLoaded', () => {
  // Extract code blocks and processed summaries (markdown-style bold to <strong>)
  const blocks = [...document.querySelectorAll('details')].map(d => ({
    codeEl: d.querySelector('pre').cloneNode(true),
    // Allows using **bold** in summary
    summary: d.querySelector('summary').innerHTML.replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  }));
  const stage = document.getElementById('stage');
  const explanation = document.getElementById('explanation');
  const copyBtn = document.getElementById('copyBtn');
  const copyStatus = document.getElementById('copyStatus');
  let idx = 0;

  // Initial code block display
  let current = stage.appendChild(blocks[0].codeEl.cloneNode(true));
  current.classList.add('show');
  if(explanation) explanation.innerHTML = blocks[0].summary;

  function crossfade(toIdx) {
    if (toIdx === idx) return;
    const next = stage.appendChild(blocks[toIdx].codeEl.cloneNode(true));
    next.classList.add('show');
    next.style.opacity = 0;
    next.getBoundingClientRect(); // force reflow
    next.style.opacity = 1;
    current.style.opacity = 0;
    setTimeout(() => {
      current.remove();
      current = next;
      idx = toIdx;
      if(explanation) explanation.innerHTML = blocks[toIdx].summary;
    }, 3000); // 3s transition
  }

  // Buttons (ensure these elements exist before binding)
  const nextBtn = document.getElementById('nextBtn');
  const prevBtn = document.getElementById('prevBtn');
  if(nextBtn) nextBtn.onclick = () => crossfade((idx + 1) % blocks.length);
  if(prevBtn) prevBtn.onclick = () => crossfade((idx + blocks.length - 1) % blocks.length);

  // Mouse click on stage (not buttons!)
  stage.addEventListener('mousedown', e => {
    // Only respond if not clicking on code selection or non-left/right button
    if (e.button === 0) { // Left
      crossfade((idx + 1) % blocks.length);
      e.preventDefault();
    }
    if (e.button === 2) { // Right
      crossfade((idx + blocks.length - 1) % blocks.length);
      e.preventDefault();
    }
  });
  stage.addEventListener('contextmenu', e => e.preventDefault());

  // Copy button
  if(copyBtn) copyBtn.onclick = () => {
    const code = current.textContent;
    navigator.clipboard.writeText(code).then(() => {
      if(copyStatus) {
        copyStatus.style.display = 'inline-block';
        setTimeout(() => { copyStatus.style.display = 'none'; }, 1200);
      }
    });
  };
});
</script>

---

## Продолжение обучения
[Переходим к разделу 9a - версия без анимации.](/cs2/ru/Chapter9a/)


[Переходим к разделу 9b - Комментарии и расширения.](/cs2/ru/Chapter9b/)

[Переходим к разделу 9c - Массивы счетчиков и аккумуляторов.](/cs2/ru/Chapter9c/)


## Практика

[⬅ Перейдите к списку практических заданий по массивам в презентации для университета.]({{ '/cs2/ru/Chapter9b/' | relative_url }}#campus-arr-excercises)

[Переходим к практическому упражнению 9.1 - одномерный массив.](/cs2/ru/Chapter9Ex9.1/)

[Переходим к практическому упражнению 9.2 - "Массивы" - задачи на CodeWars.](/cs2/ru/Chapter9Ex9.2/)



## Видеоуроки

[Раздел 9: Массивы](https://www.youtube.com/playlist?list=PLnVUJu2KuoA2cT3X-Fui7j6HZJWZM6vnK){:target="_blank"}

[Записи занятий по части B (на иврите)](https://www.youtube.com/playlist?list=PLnVUJu2KuoA0igr7xHclrzS2O7bBaqg2S){:target="_blank"}

[Следующая глава — 9б. Массивы — примеры и пояснения]({{ '/cs2/ru/Chapter9b/' | relative_url }}){: data-sequence-nav="next"}
