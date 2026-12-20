---
layout: page-to-print
title: Справочник по синтаксису части B — Java
mathjax: true
lang: ru
translation_of: /cs2/ChapterSyntaxSummaryToPrintJava/
---

#### 1. Работа со строками

```java
String s = "Example String";

int position = s.indexOf("String"); // Возвращает индекс начала подстроки или -1
boolean has = s.contains("Exam"); // Проверяет наличие подстроки
int len = s.length(); // Возвращает длину строки
```

#### 2. Объявление и инициализация массивов

```java
String[] cars = new String[5]; // Все пять элементов равны null
String[] cars2 = { "BMW", "Ford", "Kia" }; // Задаём значения при объявлении
```

#### 3. Объявление и вызов метода

Метод принимает массив целых чисел и индекс элемента, а возвращает целое число.

```java
int result = multiplyAtIndex(new int[] { 1, 2, 3 }, 2); // Вызов метода
int[] nums = { 1, 2, 3 };
int res2 = multiplyAtIndex(nums, 2); // Передаём массив через переменную nums

public static int multiplyAtIndex(int[] arr, int index)
{
    return arr[index] * index;
}
```

{: .page-break-before}
#### 4. Три способа найти последний элемент, удовлетворяющий условию

Найдём **последнее чётное число** в массиве.

{: .subq}
А. Перебираем элементы с конца в цикле `for` и выходим из цикла с помощью `break`.

```java
public static int lastEven(int[] arr)
{
    int lastEven = -1;
    for (int i = arr.length - 1; i >= 0; i--)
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
Б. В цикле `for` увеличиваем `i` и вычисляем индекс с конца массива по формуле `arr.length - i`.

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
В. Перебираем элементы от начала до конца в расширенном цикле `for` без `break`.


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

**Задача.** Дан массив целых чисел от 0 до 100 включительно. Напишите метод, который возвращает массив счётчиков. Элемент с индексом `i` должен показывать, сколько раз число `i` встречается в исходном массиве.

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
