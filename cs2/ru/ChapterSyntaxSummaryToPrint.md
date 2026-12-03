---
layout: page-to-print
title: Справочник по синтаксису части B — C#
mathjax: true
lang: ru
translation_of: /cs2/ChapterSyntaxSummaryToPrint/
---

#### 1. Функция MinTup

```csharp
public static (int, int) MinTup(int[] arr) // returns tuple
{
    int iMin = 0;
    for (int i = 1; i < arr.Length; i++)
    {
        if (arr[i] < arr[iMin])
            iMin = i; // Находит минимальное значение и его индекс
    }
    return (iMin, arr[iMin]); // Возврат кортежа
}
```

#### 2. Встроенные функции для работы со строками

```csharp
string s = "Example String";

int position = s.IndexOf("String"); // Возвращает индекс начала подстроки или -1
bool has = s.Contains("Exam"); // Проверяет наличие подстроки
int len = s.Length; // Возвращает длину строки
```

#### 3. Реализация функций и синтаксис функции: перегрузка методов

```csharp
// Сокращенная синтаксис. Функция вызывает другую функцию и возвращает результат, который она получает от неё.
// { return... }  Стрелка находится вместо скобок и ключевого слова return
public static string SubS(string stt, int start) => SubS(stt, start, stt.Length - start);

// Полный синтаксис с циклом
public static string SubS(string stt, int start, int end)
{
    string result = "";
    for (int i = start; i < end; i++)
        result += stt[i];

    return result; // Возвращает подстроку от start до end
}
```

#### 4. Синтаксис массивов
```csharp
string[] cars = new string[5]; // Инициализация размером 5, массив заполнен нулями
string[] cars2 = { "BMW", "Ford", "Kia" }; // Прямое инициализация (нельзя после обычной инициализации)
```

#### 5. Определение и вычисление функции, принимающей массив целых чисел и возвращающей целое число.
```csharp
int result = MultiplyAtIndex(new int[] { 1, 2, 3 }, 2); // Вызов функции
int res2 = MultiplyAtIndex([1, 2, 3], 2); // Синтаксис 2023 для того же чтения

public static int MultiplyAtIndex(int[] arr, int index) => arr[index] * index; // Сокращенная синтаксис
```

{: .page-break-before}
#### 6. Поиск последнего элемента, удовлетворяющего условию, в 3 способах
В данном примере: поиск последнего **четного** числа в массиве.

{: .subq}
1. Обычный синтаксис с циклом `for` в обратном порядке и оператором `break`
```csharp
public static int LastEven(int[] arr)
{
    int lastEven = -1;
    for (int i = arr.Length - 1; i >= 0; i--)
    {
        if (arr[i] % 2 == 0)
        {
            lastEven = arr[i];
            break; // Мы не хотим продолжать поиск
        }
    }
    return lastEven;
}
```

{: .subq}
Б. Использование синтаксиса оператора "капюшон" (^) и цикла "for" в обратном направлении, а также оператора "break".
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
Г. Синтаксис цикла «foreach» без использования оператора «break».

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
Дан массив чисел от 0 до 100. Напишите метод, который возвращает массив счётчиков: по индексу i должно стоять число появлений i.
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
