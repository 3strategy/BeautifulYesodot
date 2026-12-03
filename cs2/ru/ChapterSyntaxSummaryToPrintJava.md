---
layout: page-to-print
title: Справочник по синтаксису части B — Java
mathjax: true
lang: ru
translation_of: /cs2/ChapterSyntaxSummaryToPrintJava/
---

#### 1. Встроенные функции для работы со строками

```java
String s = "Example String";

int position = s.indexOf("String"); // Возвращает индекс начала подстроки или -1
boolean has = s.contains("Exam"); // Проверяет наличие подстроки
int len = s.length(); // Возвращает длину строки
```

#### 2. Синтаксис массивов
```java
String[] cars = new String[5]; // Инициализация размером 5, массив инициализируется значениями null
String[] cars2 = { "BMW", "Ford", "Kia" }; // Прямое инициализация при объявлении
```

#### 3. Определение и вычисление функции, принимающей массив целых чисел и возвращающей целое число.
```java
int result = multiplyAtIndex(new int[] { 1, 2, 3 }, 2); // Вызов функции
int[] nums = { 1, 2, 3 };
int res2 = multiplyAtIndex(nums, 2); // Также можно сохранить в переменной, а затем отправить

public static int multiplyAtIndex(int[] arr, int index)
{
    return arr[index] * index;
}
```

{: .page-break-before}
#### 4. Поиск последнего элемента, удовлетворяющего условию, в 3 способах
В данном примере: поиск последнего **четного** числа в массиве.

{: .subq}
1. Обычный синтаксис с циклом `for` в обратном порядке и оператором `break`
```java
public static int lastEven(int[] arr)
{
    int lastEven = -1;
    for (int i = arr.length - 1; i >= 0; i--)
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
В. Цикл `for` в обратном направлении с вычислением индекса с конца
```java
public static int lastEvenFromEnd(int[] arr)
{
    int lastEven = -1;
    for (int i = 1; i <= arr.length; i++)
    {
        int value = arr[arr.length - i]; // Вычисление индекса с конца
        if (value % 2 == 0)
        {
            lastEven = value;
            break;
        }
    }
    return lastEven;
}
```

{: .subq}
Г. Синтаксис цикла «foreach» без использования оператора «break».

```java
public static int lastEvenForeach(int[] arr)
{
    int lastEven = -1;
    for (int num : arr)
    {
        if (num % 2 == 0)
            lastEven = num;
    }
    return lastEven;
}
```

#### 5. Массив счётчиков
Дан массив чисел от 0 до 100. Напишите метод, который возвращает массив счётчиков: по индексу i должно стоять число появлений i.
```java
public static int[] countOccurrences(int[] arr)
{
    int[] counts = new int[101];
    for (int x : arr)
    {
        if (x >= 0 && x <= 100)
            counts[x]++;
    }
    return counts;
}
```
