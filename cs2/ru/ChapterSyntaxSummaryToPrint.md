---
layout: page-to-print
title: Справочник по синтаксису части B — C#
mathjax: true
lang: ru
translation_of: /cs2/ChapterSyntaxSummaryToPrint/
---

#### 1. Метод MinTup

```csharp
public static (int, int) MinTup(int[] arr) // Возвращает кортеж
{
    int iMin = 0;
    for (int i = 1; i < arr.Length; i++)
    {
        if (arr[i] < arr[iMin])
            iMin = i; // Запоминаем индекс нового минимума
    }
    return (iMin, arr[iMin]); // Индекс и значение минимума
}
```

#### 2. Работа со строками

```csharp
string s = "Example String";

int position = s.IndexOf("String"); // Возвращает индекс начала подстроки или -1
bool has = s.Contains("Exam"); // Проверяет наличие подстроки
int len = s.Length; // Возвращает длину строки
```

#### 3. Перегрузка методов и сокращённая запись

```csharp
// Вызываем версию SubS с тремя параметрами и возвращаем её результат.
// Стрелка => заменяет фигурные скобки и ключевое слово return.
public static string SubS(string stt, int start) => SubS(stt, start, stt.Length - start);

// Полная запись с циклом
public static string SubS(string stt, int start, int end)
{
    string result = "";
    for (int i = start; i < end; i++)
        result += stt[i];

    return result; // Подстрока от start до end, не включая end
}
```

#### 4. Объявление и инициализация массивов

```csharp
string[] cars = new string[5]; // Все пять элементов равны null
string[] cars2 = { "BMW", "Ford", "Kia" }; // Задаём значения при объявлении
```

#### 5. Объявление и вызов метода

Метод принимает массив целых чисел и индекс элемента, а возвращает целое число.

```csharp
int result = MultiplyAtIndex(new int[] { 1, 2, 3 }, 2); // Вызов метода
int res2 = MultiplyAtIndex([1, 2, 3], 2); // Тот же вызов в C# 12

public static int MultiplyAtIndex(int[] arr, int index) => arr[index] * index; // Сокращённая запись
```

{: .page-break-before}
#### 6. Три способа найти последний элемент, удовлетворяющий условию

Найдём **последнее чётное число** в массиве.

{: .subq}
А. Перебираем элементы с конца в цикле `for` и выходим из цикла с помощью `break`.

```csharp
public static int LastEven(int[] arr)
{
    int lastEven = -1;
    for (int i = arr.Length - 1; i >= 0; i--)
    {
        if (arr[i] % 2 == 0)
        {
            lastEven = arr[i];
            break; // Нашли последнее чётное число
        }
    }
    return lastEven;
}
```

{: .subq}
Б. В цикле `for` отсчитываем позиции с конца с помощью `^`. Когда находим чётное число, выполняем `break`.

```csharp
public static int LastEvenHat(int[] arr)
{
    int lastEven = -1;
    for (int i = 1; i <= arr.Length; i++)
    {
        if (arr[^i] % 2 == 0)
        {
            lastEven = arr[^i];
            break;
        }
    }
    return lastEven;
}
```

{: .subq}
В. Перебираем элементы от начала до конца в цикле `foreach` без `break`.


```csharp
public static int LastEvenForeach(int[] arr)
{
    int lastEven = -1;
    foreach (int num in arr)
    {
        if (num % 2 == 0)
            lastEven = num;
    }
    return lastEven;
}
```

#### 7. Массив счётчиков

**Задача.** Дан массив целых чисел от 0 до 100 включительно. Напишите метод, который возвращает массив счётчиков. Элемент с индексом `i` должен показывать, сколько раз число `i` встречается в исходном массиве.

```csharp
public static int[] CountOccurrences(int[] arr) 
{
    int[] counts = new int[101];
    foreach (int x in arr) 
    {
        if (x >= 0 && x <= 100) 
        counts[x]++;
    }
    return counts;
}
```
