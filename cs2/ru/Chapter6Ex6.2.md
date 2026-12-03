---
layout: page
title: 6.2. Задачи на вложенные циклы
subtitle: Практика с вложенными циклами
mathjax: true
lang: ru
translation_of: /cs2/Chapter6Ex6.2/
---

## Упражнение 6.2.1
Напишите программу, которая выводит все простые числа от 1 до 100.

## 6.2.2 Вычисление произведения простых чисел в заданном диапазоне {#id6.2.2}

Введите два целых числа, `a` и `b`.  

{: .subq}
а. Найдите все простые числа в диапазоне `[a, b]`. Используйте код для поиска простых чисел.

{: .subq}
б. Верните произведение всех элементов (подсказка: до сих пор мы использовали счетчик и аккумулятор. Также можно использовать оператор умножения - который сохраняет накопительное произведение, как мы делали при вычислении факториала).


---

## 6.2.3 Суммирование парных цифр в числах произвольной длины {#id6.2.3}

Сколько чисел в диапазоне от 0 до 10000 имеют сумму цифр, являющуюся четным числом?

Напишите программу, которая суммирует все числа от 0 до 10000, у которых сумма цифр является четным числом.
- Используйте вложенный цикл для нахождения суммы цифр.
- Используйте счетчик.


---



## 6.2.4 — Число с максимальной суммой цифр {#id6.2.4}

Найдите наибольшее число `n` (положительное), для которого существует число между 1 и `n` (включительно), сумма цифр которого максимальна.

Например, если `n = 150`, то вывод может быть таким: `number: 149, Sum: 14`


---

<details markdown="1"><summary>Решение:</summary>

{% highlight csharp linenos %}public static void Main()
{
Console.Write("Enter a positive integer n: ");
int n = int.Parse(Console.ReadLine());
    int maxSum = -1;      // Максимальная сумма цифр, найденная до сих пор
    int maxNum = 1;       // Число с максимальной суммой цифр

    // Итерируется по всем числам от 1 до n
    for (int i = 1; i <= n; i++)  
    {  
        int temp = i;  
        int sum = 0;  

        // Разложение чисел с использованием цикла while
        while (temp > 0)  
        {  
            sum += temp % 10;  // Добавление последней цифры к сумме
            temp /= 10;        // Усечение последнего символа
        }  

        // Проверка и замена, если найден сумма больше
        if (sum > maxSum)  
        {  
            maxSum = sum;  // Обновление максимальной суммы
            maxNum = i;  // Сохранение индекса
        }  
    }  

    Console.WriteLine($"number: {maxNum}, Sum: {maxSum}");  
}  
{% endhighlight %}

</details>


---

## 6.2.9 — Нахождение числа с максимальным произведением цифр {#id6.2.9}

Найдите число в диапазоне от 1 до 500, для которого произведение его цифр является наибольшим.

- Для каждого числа, вычислите произведение его цифр.
- Запомните наибольшее произведение цифр и число, которому оно соответствует.



---

## 6.2.10 — Максимальная разница между цифрами в числе {#id6.2.10}

Найдите число между двумя числами, $m$ и $n$, в котором разница между самой большой и самой маленькой цифрой максимальна.

- Например: $$294 \Rightarrow \max = 9, \min = 2, разность = 7$$


---

## 6.2.11 — Нахождение последовательности из 3 четных чисел с максимальным средним значением {#id6.2.11}
**Замечание:** Это задача на сохранение истории. Задача не требует вложенных вызовов функций.

Выбросьте 1000 чисел в диапазоне от 1 до n. В процессе генерации случайных чисел (в цикле), найдите последовательную тройку четных чисел (например, 2, 4, 6) с наибольшим средним значением, 

- Для каждой последовательной пары соседних элементов, вычислите среднее значение.
- Верните тройку с самым высоким средним значением.



---

## 6.2.10 — Наибольшая разность между суммой и произведением цифр числа. {#id6.2.10}

Найдите трехзначные числа, для которых сумма цифр больше произведения цифр, и верните число с наибольшей разницей между суммой и произведением цифр.

- Отобразите число и значение разности `Sum - Product`.


## 6.2.11. Создание меню {#id6.2.11}

Напишите систему меню, которая будет запрашивать у пользователя выбор: 1 для вычисления квадрата числа, 2 для печати звездочек и 0 для выхода. Система должна работать следующим образом, как показано в следующем выводе:

```
Choose of to the following options:
1: Squared Value
2: Line of stars
0: Exit
Enter your choice --> 1
Enter a number: 4
4^2 = 16

Choose of to the following options:
1: Squared Value
2: Line of stars
0: Exit
Enter your choice --> 2
Enter number of stars 7
* * * * * * *

Choose of to the following options:
1: Squared Value
2: Line of stars
0: Exit
Enter your choice --> 0
Thank you for playing
```

<details markdown="1"><summary>Решение:</summary>

{% highlight csharp linenos %}public static void Main()
{
    while (true)
    {
        Console.Write("\nChoose of to the following options:\n1: Squared Value\n" +
            "2: Line of stars\n" +
            "0: Exit\nEnter your choice --> ");
        int choice = int.Parse(Console.ReadLine());
        if (choice == 0)
            break; // exit loop
        else if (choice == 1)
        {
            Console.Write("Enter a number: ");
            int num1 = int.Parse(Console.ReadLine());
            Console.WriteLine($"{num1}^2 = {num1 * num1}");
        }
        else if (choice == 2)
        {
            Console.Write("Enter number of stars ");
            int num1 = int.Parse(Console.ReadLine());
            for (int i = 0; i < num1; i++)
                Console.Write("* ");

            Console.WriteLine();
        }
        else
            Console.WriteLine("Invalid");
    }
    Console.WriteLine("Thank you for playing");
}
{% endhighlight %}

</details>

<details markdown="1"><summary>Решение, использующее GPT, включает в себя разбивку на функции, использующие флаг, и реакцию на команду `break`.</summary>

Важный момент здесь – использование функций. GPT выбирает разбивать код на подзадачи. Обратите внимание, насколько понятна основная петля с точки зрения роли каждой функции. Не нужно знать, что происходит внутри разных функций, чтобы понять цель кода. Преимущество разбиения на функции – масштабируемость. Когда код внутри цикла становится длинным и сложным, разделение фрагментов кода на отдельные функции делает код более читаемым и позволяет расширять его дальше, не теряя ясности. 
GPT решает работать с флагом выхода, но позже уточняет, что большинство людей в простом цикле предпочтут `while(true), break`

В этом решении GPT использует оператор `switch`. Для решения этих задач достаточно уже знакомых условий.

GPT использует `TryParse`, с которым вы встретитесь в проектах. Если передать `Parse` строку неподходящего формата, возникнет исключение.

#### Я обсудил с GPT вопрос о выборе использования флага выхода:
Using a boolean “exitRequested” flag is perfectly valid—especially if you want your loop condition to clearly reflect “keep going until someone asks to exit.” That said, it’s extremely common (and a bit more concise) to write the menu loop as an infinite loop and just break out of it when choice == 0.

В коротком цикле меню часто используют `while (true)` и `break`. Можно использовать и флаг. Выберите вариант, в котором легче понять условие выхода.


{% highlight csharp linenos %}public static void RunMenu()
{
    bool exitRequested = false;

    while (!exitRequested)
    {
        ShowMenu();
        int choice = ReadChoice();

        switch (choice)
        {
            case 1:
                CalculateSquare();
                break;
            case 2:
                PrintStars();
                break;
            case 0:
                Console.WriteLine("Thank you for playing");
                exitRequested = true;
                break;
            default:
                Console.WriteLine("Invalid choice, please try again.");
                break;
        }

        Console.WriteLine();
    }
}

private static void ShowMenu()
{
    Console.WriteLine("Choose one of the following options:");
    Console.WriteLine("1: Squared Value");
    Console.WriteLine("2: Line of stars");
    Console.WriteLine("0: Exit");
    Console.Write("Enter your choice --> ");
}

private static int ReadChoice()
{
    string input = Console.ReadLine();
    return int.TryParse(input, out int choice) ? choice : -1;
}

private static void CalculateSquare()
{
    Console.Write("Enter a number: ");
    string input = Console.ReadLine();

    if (int.TryParse(input, out int number))
    {
        int square = number * number;
        Console.WriteLine($"{number}^2 = {square}");
    }
    else
    {
        Console.WriteLine("Invalid number entered.");
    }
}

private static void PrintStars()
{
    Console.Write("Enter number of stars --> ");
    string input = Console.ReadLine();

    if (int.TryParse(input, out int count) && count > 0)
    {
        for (int i = 0; i < count; i++)
        {
            Console.Write("*");
            if (i < count - 1)
                Console.Write(" ");
        }
        Console.WriteLine();
    }
    else
    {
        Console.WriteLine("Invalid number entered.");
    }
}
{% endhighlight %}

</details>

## 6.2.13
"Сумма цифр" числа – это однозначное число, которое получается путем последовательного вычисления суммы цифр числа до тех пор, пока не будет получено однозначное число. {#id6.2.13}

[Вопрос использует **функции**.](https://יסודות.שלי.com/bagruyot/2024.6.371.pdf)

### Примеры:

{: .leafify}
- "Сумма цифр" числа 5 равна 5.
- "Сумма цифр" числа 36 равна 9 (3 + 6).
- "Сумма цифр" числа 942378 равна 6, как показано ниже:

$$9 + 4 + 2 + 3 + 7 + 8 = 33\\
⟶ 3 + 3 = \boxed{6}$$

---

Напишите программу, которая принимает целое неотрицательное число и вычисляет его "сумму цифр".
