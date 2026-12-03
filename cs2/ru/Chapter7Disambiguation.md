---
layout: page
title: Ввод и вывод, параметры и возвращаемые значения
subtitle: Ввод/вывод против приемника/передатчика — термины на иврите и русском языке с примерами C#
author: Гай Сидес
mathjax: true
lang: ru
translation_of: /cs2/Chapter7Disambiguation/
---

{: .box-note}
На этой странице показана разница между двумя видами функций в C#:
функциями, которые считывают данные и выводят результат, и функциями, которые получают параметры и возвращают значение.
Сравнение сопровождается примерами кода и пояснениями на русском и иврите.

<!-- https://chatgpt.com/c/692fd940-c45c-8328-82a1-613b21c1b8f1 -->
## Сравнение двух типов функций в C#

### Функции, которые принимают и выводят данные ↔ Функции, которые принимают и возвращают данные

{: .table-heeh}

| Термин на иврите | Точный перевод | Другие формулировки на русском | Краткое объяснение |
| ---: | :--- | :--- | :--- |
| קולטת | считывает | вводит данные / принимает ввод | Функция, которая принимает данные от пользователя (например, используя `Console.ReadLine`). |
| מדפיסה | выводит | печатает / показывает на экран | Функция, которая отображает информацию для пользователя (например, `Console.WriteLine`). |
| ללא פרמטרים | без параметров | пустая сигнатура / не принимает аргументы | Не получает никакой информации извне. |
| מקבלת (פרמטרים) | получает | принимает / получает аргументы | Принимает данные в строке, указанной в определении функции. |
| מחזירה (ערך) | возвращает | выдаёт / отдаёт результат | Возвращает значение с помощью ключевого слова `return`. |
| מדברת עם המשתמש | взаимодействует с пользователем | работает с вводом/выводом | Выполняет ввод/вывод данных самостоятельно. |
| לא מדברת עם המשתמש | не взаимодействует с пользователем | не считывает и не выводит | Используются только данные, предоставленные извне. |
{: .table-rl}

---

### Таблица 1 — Функции, принимающие и выводящие данные (без параметров)

<table>
  <tr>
    <th style="direction:rtl; text-align:right;">Тип функции</th>
    <th style="direction:rtl; text-align:right;">Объяснение на иврите</th>
    <th>C# Code</th>
    <th>Объяснение на русском языке</th>
  </tr>

  <tr>
    <td style="direction:rtl; text-align:right;">פונקציה שקולטת מספר ומדפיסה אותו</td>
    <td style="direction:rtl; text-align:right;">
      הפונקציה לא מקבלת פרמטרים. היא בעצמה קולטת מספר מהמשתמש ואז מדפיסה אותו.
    </td>
    <td>
{% highlight csharp %}
public static void ReadAndPrintNumber()
{
    Console.Write("Enter a number: ");
    int num = int.Parse(Console.ReadLine());
    Console.WriteLine($"You entered: {num}");
}
{% endhighlight %}
    </td>
    <td>Функция считывает число с клавиатуры и выводит его на экран.</td>
  </tr>

  <tr>
    <td style="direction:rtl; text-align:right;">פונקציה שקולטת שם ומברכת</td>
    <td style="direction:rtl; text-align:right;">
      שוב — בלי פרמטרים. הפונקציה שואלת מה השם ומדפיסה ברכה.
    </td>
    <td>
{% highlight csharp %}
public static void ReadNameAndGreet()
{
    Console.Write("Enter your name: ");
    string name = Console.ReadLine();
    Console.WriteLine($"Hello, {name}!");
}
{% endhighlight %}
    </td>
    <td>Функция считывает имя пользователя и показывает приветствие.</td>
  </tr>

  <tr>
    <td style="direction:rtl; text-align:right;">פונקציה שקולטת שני מספרים ומדפיסה את הסכום</td>
    <td style="direction:rtl; text-align:right;">
      הפונקציה עושה גם קלט וגם פלט, בלי לקבל פרמטרים.
    </td>
    <td>
{% highlight csharp %}
public static void ReadTwoNumbersAndPrintSum()
{
    Console.Write("Enter first number: ");
    int a = int.Parse(Console.ReadLine());

    Console.Write("Enter second number: ");
    int b = int.Parse(Console.ReadLine());

    int sum = a + b;
    Console.WriteLine($"Sum = {sum}");
}
{% endhighlight %}
    </td>
    <td>Функция считывает два числа и выводит их сумму.</td>
  </tr>

</table>

---

### Таблица 2 — Функции, принимающие и возвращающие данные (работающие с данными)

<table>
  <tr>
    <th style="direction:rtl; text-align:right;">Тип функции</th>
    <th style="direction:rtl; text-align:right;">Объяснение на иврите</th>
    <th>C# Code</th>
    <th>Объяснение на русском языке</th>
  </tr>

  <tr>
    <td style="direction:rtl; text-align:right;">פונקציה שמקבלת שני מספרים ומחזירה את הסכום</td>
    <td style="direction:rtl; text-align:right;">
      הפונקציה מקבלת שני פרמטרים ומחזירה תוצאה. אין בה Console.ReadLine או Console.WriteLine.
    </td>
    <td>
{% highlight csharp %}
public static int Add(int a, int b)
{
    int sum = a + b;
    return sum;
}
// Пример использования:
// int s = Add(3, 5);
{% endhighlight %}
    </td>
    <td>Функция получает два параметра a и b и возвращает их сумму.</td>
  </tr>

  <tr>
    <td style="direction:rtl; text-align:right;">פונקציה שבודקת אם מספר חיובי</td>
    <td style="direction:rtl; text-align:right;">
      מקבלת מספר אחד ומחזירה true או false.
    </td>
    <td>
{% highlight csharp %}
public static bool IsPositive(int num)
{
    return num > 0;
}
// Пример использования:
// bool ok = IsPositive(7);
{% endhighlight %}
    </td>
    <td>Функция получает число и возвращает логическое значение: положительное ли оно.</td>
  </tr>

  <tr>
    <td style="direction:rtl; text-align:right;">פונקציה שמחזירה ממוצע של שני מספרים</td>
    <td style="direction:rtl; text-align:right;">
      מקבלת שני מספרים ממשיים (double) ומחזירה את הממוצע שלהם.
    </td>
    <td>
{% highlight csharp %}
public static double Average(double x, double y)
{
    double avg = (x + y) / 2.0;
    return avg;
}
// Пример использования:
// double a = Average(4.0, 10.0);
{% endhighlight %}
    </td>
    <td>Функция принимает два числа типа double и возвращает их среднее значение.</td>
  </tr>

</table>
