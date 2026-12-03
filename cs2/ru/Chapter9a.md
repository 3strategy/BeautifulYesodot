---
layout: page
title: 9а. Массивы — версия без анимации
subtitle: Пошаговые примеры создания и обхода массивов
author: Гай Сидес
mathjax: true
lang: ru
translation_of: /cs2/Chapter9a/
---

{: .box-note}
Просмотрите примеры работы с массивами без анимации. Для каждого примера сначала предскажите вывод, затем сверьтесь с пояснением.

[Предыдущая глава — 8. Строки]({{ '/cs2/ru/Chapter8/' | relative_url }}){: data-sequence-nav="prev"}

<!-- see Chapter9 for the animated version for the teacher -->
<!-- https://www.perplexity.ai/search/this-page-goes-to-github-pages-z3w2NJR4SHqGVk14l89Rmw -->

## Введение в массивы {#id9basics}

{: .box-success}
Игра для практики одномерного массива, `cars[0][1]`, и присваивание значений по индексу: [Непрерывный диапазон индексов]({{ '/cs2/ru/Chapter9ArrayIndexInteractive/' | relative_url }})

<details markdown="1"><summary>1. Предположим, что нам нужно преобразовать `car` в коллекцию строк</summary>

```csharp
static void Main(string[] args)
{
    string   car  =   "BMW";

    Console.WriteLine(car);
}
```
</details>

<details markdown="1"><summary>2. Мы добавили: круглые скобки, форму множественного числа, и квадратные скобки. </summary>

```csharp
static void Main(string[] args)
{
    string[] cars = { "BMW", "Ford", "Kia" };

    Console.WriteLine(cars); // ⟹😟Не так, как в Python. Не очень помогает System.String[] print
}
```



</details>

<details markdown="1"><summary>3. Можно получить доступ к элементу массива по его индексу.</summary>

```csharp
static void Main(string[] args)
{
    string[] cars = { "BMW", "Ford", "Kia" };

    Console.WriteLine(cars[0]); // выводит BMW, ведет себя как строка
    Console.WriteLine(cars[0][1]); // ??? И что это выведет?
}
```
</details>


<details markdown="1"><summary>4. Здесь уже возникла проблема</summary>
Обращение к индексу, которого нет в массиве, приводит к ошибке **Exception: Index Out Of Range**.
Мы продемонстрировали на уроке, что означает сбой программы.

```csharp
static void Main(string[] args)
{
    string[] cars = { "BMW", "Ford", "Kia" };


        Console.WriteLine(cars[0]);
        Console.WriteLine(cars[1]);
        Console.WriteLine(cars[2]);
        Console.WriteLine(cars[3]); //index out of range exception
        // Program WILL CRUSH 
        Console.ReadLine(); // Эта строка больше не нужна - только для демонстрации сбоя.




}
```
</details>



<details markdown="1"><summary>5. Можно обрабатывать исключения</summary>
Инструкция `try/catch` не является частью учебной программы, но будет использоваться позже.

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


<details markdown="1"><summary>6. Используйте циклы для перебора всех элементов массива, но,</summary>
Перебор элементов массива осуществляется легко, используя синтаксис, который мы уже изучили для циклов: начинаем с 0 и доходим до `cars.Length`.
Индекс `cars.Length` выходит за пределы массива. `cars.Length` – это **свойство** массива. 

Начиная с конца 2023 года, можно инициализировать массив напрямую (то есть, указав значения) и внутри квадратных скобок.

```csharp
static void Main(string[] args)
{
    string[] cars = [ "BMW", "Ford", "Kia" ]; // 🤔 ??? {Круглые скобки} Не было скобок раньше 😲
    
    for (int i = 0; i < cars.Length; i++)
        Console.WriteLine(cars[i]); // 👮 Прямой доступ к элементу по индексу
}
```
</details>



<details markdown="1"><summary>7.  `foreach` часто удобнее, чем другие способы.</summary>
Здесь, для достижения той же цели, мы используем новый тип цикла – `foreach` – который, по сути, может перебирать элементы коллекции. В каждой итерации цикла переменная `string car` становится следующим элементом массива, что позволяет использовать её, не зная её конкретное местоположение.
Как я уже упоминал, мышь, которая ест сырные углубления, не пытается сосчитать их количество заранее, а просто перебирает их по одному, используя индекс. 
1. В этом случае у нас нет информации о местоположении.
1. Невозможно выполнить запись в `car` (в отличие от `cars[i] = "Toyota"`, где запись возможна).

```csharp
static void Main(string[] args)
{
    string[] cars = { "BMW", "Ford", "Kia" }; //inline initialization

    foreach (string car in cars) 🐭
        Console.WriteLine(car); // Гораздо проще
}
```
</details>

{: .box-success}
`array.Length` и конструкция управления `foreach` [Что включено в программу:](https://meyda.education.gov.il/files/CSIT/CS_1-2-4_ver_2-63.pdf#page=55){:target="_blank"} **И необходимо поощрять их использование** при работе с массивами.


<details markdown="1"><summary>8. Здесь выделяется массив определенного размера, и это конец предложения.</summary>
Здесь выделяется пустой массив размером 5.
Невозможно изменить размер массива. (Даже если это возможно, это не рекомендуется делать).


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



<details markdown="1"><summary>9. Важная разница между типами циклов: в `foreach` нельзя выполнять присваивание.</summary>
Как уже было указано: присваивание значений элементам внутри цикла `foreach` невозможно. Если элементы являются объектами, можно обращаться к ним и изменять их свойства.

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

<details markdown="1"><summary>10. Можно передавать массив в функцию в качестве аргумента.</summary>
Этот подход представляет собой основной "патрубок" для работы с функциями в следующих упражнениях.
Если изменить в методе элемент массива, изменение будет видно и в `Main`: обе переменные ссылаются на один участок памяти. Метод получает копию ссылки на массив.
Пока мы не перенаправляем `int[] nums` в другое место, функция и основная программа продолжают видеть один и тот же объект (один и тот же участок памяти, где находится единственный массив).

Конечно, мы можем изучить это поведение и выполнить операции над полученным массивом, пока не будет дана другая инструкция, требующая сохранить массив без изменений (иногда с требованием вернуть другой массив).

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

Функция, работающая с разными типами данных – здесь функция `PrintArr` использует цикл для вывода элементов массива. То, что делает её универсальной – это возможность работать с **любыми типами данных**. Она **адаптируется к типу, который ей передаётся**. В данном примере не происходит никакой специальной адаптации. Просто предполагается, что можно вывести этот тип данных. В некоторых типах (например, в определённых классах) будет выводиться сам тип данных, а не его содержимое.

</details>


<details markdown="1"><summary>11. Массив инициализируется значениями null, 0 или false в зависимости от типа данных.</summary>
В тестах необходимо добавить оценку, предполагая, что элементы массива инициализированы.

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


<details markdown="1"><summary>12. Давайте попробуем понять, что такое объектное значение (object reference)</summary>
Вот пример того, **чего нельзя делать**. Когда в функции `WillItChange` появляется оператор присваивания, создается новый массив, выделенный в новой области памяти, и именно этот адрес присваивается переменной `arr`. **Переменной `chars` совершенно не известно** об этом изменении. Точно так же, когда мы изменяем параметр в функции, тот, кто передал аргумент, не может знать, что это изменение произошло.

```csharp
static void Main(string[] args)
{
    char[] chars = ['h', 'e', 'l', 'l', 'o'];
    PrintArr(chars); //        h  e  l  l  o
    WillItChange(chars);
    PrintArr(chars); // Stays  h  e  l  l  o
}

static void WillItChange(char[] arr)
{
    arr = ['h', 'e', 'l', 'l', '_', 'N', 'o'];
}

```
</details>

<details markdown="1"><summary>13. Пример с тернарным оператором</summary>
Тернарный оператор выглядит следующим образом:
условие ? значение при ответе «да» : значение при ответе «нет»

Или другими словами:

`условие ? значение при true : значение при false`

Рассмотрим еще один пример, который будет немного понятнее в следующем фрагменте.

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
Здесь снова используется условный оператор. Обратите внимание, как упрощается запись с `foreach`.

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







---

## Продолжение обучения
[Переходим к 9-му разделу – версия с анимацией.](/cs2/ru/Chapter9/)


[⬅ Перейти к важным моментам в видео урока 9b](/cs2/ru/VideoLinks/Chapter9VidLinks/)


[⬅ Перейдите к списку практических заданий по массивам в презентации для университета.]({{ '/cs2/ru/Chapter9b/' | relative_url }}#campus-arr-excercises)

[Переходим к разделу 9b - Комментарии и расширения.](/cs2/ru/Chapter9b/)

[Переходим к разделу 9c - Массивы счетчиков и аккумуляторов.](/cs2/ru/Chapter9c/)


## Практика

[Переходим к практическому упражнению 9.1 - одномерный массив.](/cs2/ru/Chapter9Ex9.1/)

[Переходим к практическому упражнению 9.2 - "Массивы" - задачи на CodeWars.](/cs2/ru/Chapter9Ex9.2/)



## Видеоуроки

[Раздел 9: Операции](https://www.youtube.com/playlist?list=PLnVUJu2KuoA2cT3X-Fui7j6HZJWZM6vnK){:target="_blank"}

[Записи занятий по части B (на иврите)](https://www.youtube.com/playlist?list=PLnVUJu2KuoA0igr7xHclrzS2O7bBaqg2S){:target="_blank"}

[Следующая глава — 9б. Массивы — примеры и пояснения]({{ '/cs2/ru/Chapter9b/' | relative_url }}){: data-sequence-nav="next"}
