---
layout: page
title: 9б. Массивы — примеры и пояснения
subtitle: Инициализация, циклический сдвиг и проверка на палиндром
author: Гай Сидес
mathjax: true
lang: ru
translation_of: /cs2/Chapter9b/
---

{: .box-note}
Вы сравните способы инициализации массива и разберёте два алгоритма: циклический сдвиг элементов и проверку на палиндром.

[Предыдущая глава — 9. Одномерные массивы]({{ '/cs2/ru/Chapter9/' | relative_url }}){: data-sequence-nav="prev"}

## Инициализация при объявлении

### Во всех местах инициализация происходит с помощью `{}`. Тогда откуда взялись `[]`? 😲

```csharp
public static void FunctionName(int[] arr)
{
    int[] nums = [1, 2, 3, 4, 5];
    arr = [1, 3, 5, 7, 9];
}
```
Синтаксис с квадратными скобками появился в C# 12 (.NET 8, ноябрь 2023 года). Он называется **выражением коллекции** и позволяет написать:

```csharp
// Pre-C# 12:
int[] nums = new int[] { 1, 2, 3, 4, 5 };

// C# 12 “collection expression” (array literal):
int[] nums = [1, 2, 3, 4, 5];
```
Эта запись заменяет прежний вариант с фигурными скобками. При создании массива результат тот же. Официальное название нового синтаксиса — *collection expressions*, выражения коллекций.


## Как менялась запись инициализаторов в C, Java и C#


- **K&R C / ANSI C (1978/1989)**

  - **Инициализаторы массивов** (из языка C)
    ```c
    int a[] = { 1, 2, 3 }; // note the diffent syntax!!! ? סוגריים במקום יותר הגיוני
    ```

- **C# 1.0 (январь 2002) ⟵ Java 1.0 (январь 1996) им потребовалось время, чтобы "проснуться..."**

  - **Инициализаторы массивов**
    ```csharp
    int[] a = { 1, 2, 3 };
    ```

- **C# 3.0 (November 2007)**

  - **Инициализаторы объектов**
    ```csharp
    var p = new Point { X = 1, Y = 2 };
    ```
  - **Инициализаторы коллекций**
    ```csharp
    var list = new List<string> { "apple", "banana", "cherry" };
    ```
  - **Создание массива с неявно заданным типом**
    ```csharp
    var nums = new[] { 1, 2, 3 };
    ```

- **C# 12 (ноябрь 2023) – Обратите внимание, насколько полезно быть в курсе последних новостей**

  - Выражения коллекций (**квадратные скобки**)
    ```csharp
    int[] nums = [1, 2, 3, 4, 5];
    ```


## Доступ к элементу в конце массива

В C# 8.0 и выше, для доступа к элементу в конце массива, используется оператор `^`:

```csharp
int[] arr = { 10, 20, 30, 40, 50 };
int last = arr[^1];        // Синтаксис C#. 50 обращается к последнему элементу
int secondToLast = arr[^2]; // 40 перемещается на предыдущий элемент
```

```cs
int[] arr = [10, 20, 30, 40, 50]
int last = arr[^1]           // 50
int second_to_last = arr[^2] // 40
```

<!-- about linking to a point on the page https://chatgpt.com/g/g-p-6826c1c2449c8191803e04f2f1250bd5-jekyll-web-development/c/688706fd-7d68-8330-abc8-709cf278fada -->

## Разбор примера: циклический сдвиг массива на k позиций {#no-arr917}

Вопрос основан на примере 9.1.7 и добавляет требование "сворачивать" элементы, которые будут использоваться в вычислениях:

Напишите функцию на C# с именем `RotateArray` или `Q917noArr`, которая принимает:

1. Массив целых чисел (`int[] arr`)
2. Целое число `k` (неотрицательное)

И изменяем массив, сдвигая его элементы вправо на `k` позиций.

**Пример:**

```csharp
static void Main(string[] args)
{
    int[] nums = { 1, 2, 3, 4, 5, 6, 7, 8, 9 };
    RotateArray(nums, 3);
    // После чтения: nums = { 7, 8, 9, 1, 2, 3, 4, 5, 6 }
}
```

<details markdown="1" open><summary>Полное решение #1 с использованием нового массива и оператора `%` (модуль)</summary>

```csharp
public static void RotateArray(int[] nums, int k)
{
    int[] hadash = new int[nums.Length];

    for (int i = 0; i < nums.Length; i++)
        hadash[(i + k) % nums.Length] = nums[i];

    for (int i = 0; i < nums.Length; i++)
        nums[i] = hadash[i];
}
```

</details>

<details markdown="1"><summary>Полное решение #2 с использованием вспомогательного массива</summary>

```csharp
public static void Q917b(int[] arr, int k)
{   // Given an array of integers, rotate the array
    // to the right by k steps, where k is non-negative.
    if (arr.Length<=k ) // Обработка исключений
        return;

    int[] kNums = new int[k]; // Содержит последние элементы, которые будут удалены
    for (int i = 1; i <= k; i++)
        kNums[^i] = arr[^i]; // Переходит к последним 3 элементам

    for (int i = arr.Length - 1-k; i >= 0; i--)
        arr[i+k] = arr[i]; // Сдвигает все элементы вправо

    for (int i = 0; i < k; i++)
        arr[i] = kNums[i]; // Вставляет последние 3 элемента в новое место
}
```
</details>


<details markdown="1"><summary>Частичное решение #3 без использования вспомогательного массива (иногда работает)</summary>

```csharp
// Решение, которое в данный момент работает только в случае, когда длина массива не является четным числом
public static void Q917(int[] arr, int k)
{  //============== FAIL ON EVEN LENGHT!!!  ============================

    //1 keep number 3 (index 2) in memory, 
    //2. put index0 in index 2
    //1. put 5 in tmp, and put tmp memory over 5.
    int tmp = arr[0];
    int l = arr.Length;
    for (int i = 0; i < l * k; i += k) // k раз, чтобы цикл выполнялся
    {                                  // l * k  необходимо умножить
        int tmp2 = tmp;                // И таким образом адаптироваться к размеру шага
        tmp = arr[(i + k) % l];
        arr[(i + k) % l] = tmp2;
    }
}
```

</details>


<details markdown="1"><summary>Полное решение #4 без использования вспомогательного массива</summary>

```csharp
public static void Q917noArr(int[] arr, int k)
{
    if (arr.Length<=k ) // Обработка исключений
        return;
    int tmp = arr[0];
    int l = arr.Length;
    int adjust = 0; //adjustment
    for (int i = 0; i < l * k; i += k)
    {
        int tmp2 = tmp;
        if ((i + k) % l != adjust)  // check for overlap
        {
            tmp = arr[(i + k) % l];
            arr[(i + k) % l] = tmp2;
        }
        // special case - we already moved the 0 index
        else // (consider adjust was 0 as an example) 
        {
            tmp = arr[(i + k) % l + 1]; // copy from next index
            arr[(i + k) % l] = tmp2;
            i++;//shift by 1 [breaching MISRA well formed loops]
            adjust++; // this way we will detect next overlap
        }
    }
}
```

</details>


## Разбор примера: образуют ли элементы массива палиндром? Обращение к элементам с конца с помощью `^`.

<details markdown="1"><summary>Решение:</summary>

Чтобы использовать `Debug.Assert`, необходимо добавить в начале страницы:

```csharp
using System.Diagnostics;
```

```csharp
static void Main(string[] args)
{
    Debug.Assert(!IsPalindrom([1, 2, 3, 1, 1]), "not a palindrom");
    Debug.Assert(IsPalindrom([1])== true, "a palindrom"); // == true: не требуется указывать
    Debug.Assert(IsPalindrom([1, 2, 3, 2, 1]) == true, "yes it's a palindrom");
    Debug.Assert(IsPalindrom([1, 2, 2, 1]), "yes it's a palindrom");
    Debug.Assert(IsPalindrom([]), "a palindrom");
}

public static bool IsPalindrom(int[] arr)
{
    int l = arr.Length;
    for (int i = 0; i < l / 2; i++)
        if (arr[i] != arr[^(i + 1)]) // Когда рассматриваем индекс 0 слева
            return false;            // Необходимо запросить индекс первого элемента слева

    return true;
}
```

</details>


## Пример решения: Арифметика {#math-in-words}
<!-- פתרון שאלת החשבון 8.4 ממטלה 2 -->
Напишите функцию на C# с именем `MathInWords`, которая принимает строку, описывающую математическую операцию на английском языке (сложение или вычитание), и возвращает результат в виде строки на английском языке.

**Параметры:**
- `input` (тип `string`) — строка вида `<Number> <operator> <Number>`, где `<operator>` — слово `plus` или `minus` без учёта регистра.

**Примеры использования:**
```csharp
Console.WriteLine(MathInWords("One plus one"));   // Output: "Two"
Console.WriteLine(MathInWords("zero Plus one")); // Output: "One"
Console.WriteLine(MathInWords("one minus One")); // Output: "Zero"
```

Примечания
- Поддерживаемые математические операции: только сложение (`plus`) и вычитание (`minus`).
- Числа, введенные пользователем, будут находиться в диапазоне **0–2**.
- Синтаксис ввода может включать различные варианты написания (например, `One`, `one`, `ONE`). Вам необходимо учитывать это, используя нечувствительный к регистру метод (`.ToLower()` или `.ToUpper()`) перед началом работы.
- Выведите результат словами на английском языке и начните строку с прописной буквы.




<details markdown="1"><summary>Решение математической задачи 8.4</summary>

```csharp
public static string MathInWords(string s)
{
    n = n + 5;
    s = s.ToLower() + " "; // Преобразование строки в нижний регистр
    string[] sss = s.Split(' ');
    string[] strings = new string[3];// 1 = "", s2 = "", s3 = "";
    int j = 0;
    for (int i = 0; i < 3; i++)
    {
        while (s[j] != ' ') // До обнаружения пробела
        {
            strings[i] += s[j]; // Добавление символа в строку
            j++;
        }
        j++;
    }
    int n1 = NumFromWord(strings[0]); // Преобразование первого слова в число
    int n2 = NumFromWord(strings[2]); // Преобразование первого слова в число
    if(strings[1] == "plus")
        return WordFromNum(n1 + n2);

    return WordFromNum(n1 - n2);
}

public static string WordFromNum(int num)
{   // Из числа в слово
    if(num == 0)
        return "Zero";
    if(num == 1)
        return "One";
    if (num == 2)
        return "Two";

    return "Unknown number";
}


public static int NumFromWord(string s)
{   // Преобразование слова в число
    if (s == "zero") 
        return 0;
    if (s == "one") 
        return 1;

    return 2;
}
```

</details>


## Номер слайдов в презентации "Кемпус", содержащей решения для задач различной сложности: {#campus-arr-excercises}

- Слайд 18: Копирование массива
- Слайд 19: Нахождение нескольких чисел, больших среднего значения (это пример задачи, которую мы не могли решить, пока у нас не было массива)
- На слайде 22 есть неточность. Изменение содержимого массива видно вызывающей программе, но значение самой ссылки не меняется. Обычно ссылка передаётся по значению. Для передачи самой переменной по ссылке в C# используется `ref`.
- Слайд 23: Функция, возвращающая массив
- Страница 24 содержит ошибки и не будет скомпилирована.
- Страница 26: Поиск максимума. Это пример задачи, которую вы должны попытаться решить самостоятельно, не сверяясь с решением.
- Слайд 27: Поиск индекса, в котором находится максимальный элемент. Также вам нужно самостоятельно решить эту задачу (используя знания, полученные ранее, когда мы изучали функции для поиска значения, связанного с максимумом).
- Слайд 30: Изменение порядка элементов (Задача для самостоятельного решения учениками)
- Слайды 31-37: Палиндром всего в 150 кликах мыши. Важно понимать, что многие задачи, которые мы решали с помощью циклов над числами, теперь можно сформулировать для массивов, и вам нужно решить их самостоятельно, не глядя в решения. 
- Слайды 38-40: Отладка кода. Важно: мы еще не изучали отладку.
- Слайд 43: О педагогике возврата значения только один раз и только в конце операции. Я не согласен с этим. Но у этого есть преимущества.
- Слайды 44-46: Переворачиваем массив, как мы это делали ранее, но в обратном направлении.
- Страницы 47-51: Сложный вопрос - вывод различных символов из массива.
- Слайды 52-54: Слияние отсортированных массивов
- Страница 55-61: Массивы счетчиков – мы еще не пришли к этому.
- Страница 62-74: Массив аккумуляторов – мы еще не пришли к цели.




## Ссылки

[⬅ Перейти к важным моментам в видео урока 9b](/cs2/ru/VideoLinks/Chapter9VidLinks/)

[Не имеет значения: работа с LLM над небольшим проектом WPF для решения проблемы связывания видео.](https://www.youtube.com/playlist?list=PLnVUJu2KuoA2SlsoD7iVn4Xfc2Rds-ymH)


[Переходим к главе 9 - Массивы](/cs2/ru/Chapter9/)

[Переходим к разделу 9a - версия без анимации.](/cs2/ru/Chapter9a/)

[Переходим к разделу 9c - Массивы счетчиков и аккумуляторов.](/cs2/ru/Chapter9c/)



## Практика

[Переходим к практическому упражнению 9.1 - одномерный массив.](/cs2/ru/Chapter9Ex9.1/)

[Переходим к практическому упражнению 9.2 - "Массивы" - задачи на CodeWars.](/cs2/ru/Chapter9Ex9.2/)

[Переходим к главе 1 учебника "C#" от Эден Арц: Одномерный массив.](https://create.kahoot.it/details/2179097c-9b0d-46d4-8e7c-21e990cc6b68)

[Переходим к главе 2 учебника "C#" от Эден Арц: Одномерный массив объектов (еще без определения типов).](https://create.kahoot.it/details/798a4855-d710-49d0-b170-00b672ee36c9)

[Следующая глава — 9в. Массивы счётчиков]({{ '/cs2/ru/Chapter9c/' | relative_url }}){: data-sequence-nav="next"}
