---
layout: page
title: 9.2. Задачи Codewars на массивы
subtitle: CodeWars
author: Гай Сидес
mathjax: true
lang: ru
translation_of: /cs2/Chapter9Ex9.2/
---

{: .box-note}
Я не просматривал все вопросы в последнее время. Возможно, некоторые из них не относятся к массивам. 

## Как написать решение для Kata в Visual Studio:

1. После нажатия кнопки "Train" откроется окно, содержащее основу для написания кода решения.
    Рассмотрим, например, задачу о: [Подсчет овец](https://www.codewars.com/kata/5b077ebdaf15be5c7f000077)
    ```csharp
    public static class Kata // Train - это то, что отображается там на сайте, когда вы нажимаете
    {
        public static string CountSheep(int n)
        {
            throw new NotImplementedException();
        }
    }
    ```

1. Мы скопируем этот код в новый файл класса (который можно создать, нажав Ctrl+Shift+A), или просто вставим его поверх класса `Program`, например:
    ```csharp
    namespace ConsoleApp31
    {
        // Программа объявлена вне класса
        public static class Kata
        {
            public static string CountSheep(int n)
            {   // Здесь мы напишем наше решение
                throw new NotImplementedException(); // !!! Удалите эту строку
            }
        }
        
        // Здесь мы рассмотрим мое решение
        internal class Program
        {
            static void Main(string[] args)
            {
                string res = Kata.CountSheep(5); // Вызов функции с использованием имени класса
                Console.WriteLine(res); // :Синтаксис полностью идентичен тому, что мы уже знаем при чтении
                Console.ReadLine();
            }
        }
    }
    ```
1. Когда мы готовы с полным решением, которое мы проверили и убедились в его работоспособности, мы копируем его обратно в CodeWars.
    ```csharp
    public static class Kata
    {
        public static string CountSheep(int n)
        {
            string result = "";
            for (int i = 1; i <= n; i++)
                result += $"{i} sheep...";
            return result;
        }
    }
    ```

**Вот как это выглядит в случае, когда мы создали класс в отдельном файле:**
![alt text](/cs2/image-1.png)


## 9.2.1 (7kyu) {#id9.2.1}
[Odd or Even](https://www.codewars.com/kata/5949481f86420f59480000e7)

---

## 9.2.2 (8kyu) {#id9.2.2}
[How good are you really? | Codewars](https://www.codewars.com/kata/5601409514fc93442500010b)

---

## 9.2.3 (7kyu) {#id9.2.3}
[Exes and Ohs | Codewars](https://www.codewars.com/kata/55908aad6620c066bc00002a)

---

## 9.2.4 (7kyu) {#id9.2.4}
[Complementary DNA | Codewars](https://www.codewars.com/kata/554e4a2f232cdd87d9000038)

---

## 9.2.5 (7kyu) {#id9.2.5}
[You're a square! | Codewars](https://www.codewars.com/kata/54c27a33fb7da0db0100040e)

---

## 9.2.6 (7kyu) {#id9.2.6}
[Credit Card Mask | Codewars](https://www.codewars.com/kata/5412509bd436bd33920011bc)

---

## 9.2.7 (8kyu) {#id9.2.7}
[Find the smallest integer in the array | Codewars](https://www.codewars.com/kata/55a2d7ebe362935a210000b2)

---

## 9.2.8 (7yku) {#id9.2.8}
[Least Larger | Codewars](https://www.codewars.com/kata/5f8341f6d030dc002a69d7e4)

## 9.2.9 (7kyu) {#id9.2.9}
[Likes Vs Dislikes | Codewars](https://www.codewars.com/kata/62ad72443809a4006998218a)

---

## 9.2.10 Сум двух наименьших. Сложно. (7kyu) {#id9.2.10}
[Sum of two lowest positive integers | Codewars](https://www.codewars.com/kata/558fc85d8fd1938afb000014)

---

## 9.2.11 (Я реализовал) {#id9.2.11}
[Valid house numbers](https://www.codewars.com/kata/62a9cb1b667bb50057491757)

---

## 9.2.12 Массив счетчиков (7 уровня сложности) {#id9.2.12}
[Isograms | Codewars](https://www.codewars.com/kata/54ba84be607a92aa900000f1)

## 9.2.13 (6kyu) {#id9.2.13}
[Equal Sides Of An Array](https://www.codewars.com/kata/5679aa472b8f57fb8c000047)

## 9.2.14 Среднее значение n соседних элементов


Определим термин "**Среднее значение $$n$$ ближайших соседей**" следующим образом:

• $$n$$ - нечетное число  
• Задан индекс `index` в массиве.  
• Значение по указанному индексу – это средний элемент из `n` последовательных элементов.  
• Вычисляем среднее значение из `n` чисел:
  Половина элементов слева от индекса, половина элементов справа от индекса, и элемент, находящийся по индексу в середине.  
• Если индекс близок к концу массива и невозможно взять `n` элементов (выход за границы массива)  
  Возвращается значение по указанному индексу.

---

## 📊 Пример массива

```text
[3, 8, 10, 1, 5, 8, 3, 12, 10]
```

---

## Примеры

### 🔹 n = 3, индекс 6

```text
[3, 8, 10]
```

Вычисление:

```text
(3 + 8 + 10) / 3 = 7
```

---

### 🔹 n = 5, индекс 4

```text
[8, 5, 1, 3, 8]
```

Вычисление:

```text
(8 + 5 + 1 + 3 + 8) / 5 = 5
```

---

### 🔹 n = 5, индекс 7

```text
[3, 8, 10, 12, 3]
```

Вычисление:

```text
(3 + 8 + 10 + 12 + 3) / 5 = 7.2
```

---

### 🔹 n = 3, индекс 0

Нельзя извлекать элементы слева (выход за границы массива).

```text
הממוצע = הערך באינדקס = 3
```

---

### 🔹 n = 7, индекс 7

Невозможно выбрать 7 элементов, расположенных вокруг определенного индекса.

```text
הממוצע = הערך באינדקס = 12
```



## Ссылки

[Вернуться к главе 9а — одномерные массивы](/cs2/ru/Chapter9a/)

[Вернуться к упражнениям 9.1 — одномерные массивы](/cs2/ru/Chapter9Ex9.1/)

[Дополнительные задачи Codewars разного уровня сложности](/cs2/ru/Chapter9Ex9.4/)
