---
layout: page
title: 5. Цикл while
subtitle: Условие продолжения, ввод до специального значения и обработка цифр
author: Гай Сидес
mathjax: true
lang: ru
translation_of: /cs/Chapter5/
---

{: .box-note}
Вы научитесь повторять действия, пока выполняется условие: проверять ввод, завершать чтение по специальному значению и разбирать число на цифры.

[Предыдущая глава — Справочник — Типовые приёмы работы с for]({{ '/csru/Chapter4ForPatternsLesson/' | relative_url }}){: data-sequence-nav="prev"}

## Как работает while {#id5compare}

Цикл `while` проверяет условие перед каждой итерацией. Если условие сразу ложно, тело не выполнится ни разу.

Проследите значение счётчика:

---

{% highlight csharp linenos %}int counter = 0;
while (counter < 3)
{
    Console.WriteLine("The number is: " + counter);
    counter++;
}
{% endhighlight %}

Пример вывода

```Text
The number is: 0
The number is: 1
The number is: 2
```

В этом примере число повторений известно заранее, поэтому тот же код удобно записать и с помощью for.
{: .box-warning}

---

## Пример 1. Сколько дней потребуется, чтобы накопилось 100 мм осадков?

Вводите количество осадков за каждый день в миллиметрах. Подсчитайте, на какой день накопленная сумма впервые достигнет или превысит 100 мм. 

Ожидаемый вывод

```Text
Enter rainfall for day 1: 30
Enter rainfall for day 2: 20
Enter rainfall for day 3: 25
Enter rainfall for day 4: 35

Target reached after 4 days.
```

---

<details><summary>Решение:</summary>

{% highlight csharp linenos %}int totalRainfall = 0;
int daysCount = 0;

while (totalRainfall < 100)
{
    daysCount++;
    Console.Write($"Enter rainfall for day {daysCount}: ");
    int dailyRainfall = int.Parse(Console.ReadLine());
    totalRainfall += dailyRainfall; // Суммирование
}

Console.WriteLine($"\nTarget reached after {daysCount} days.");
{% endhighlight %}

</details>

---

## Пример 2. Повторяем ввод, пока не получим подходящее значение

Запрашивайте данные в цикле, пока пользователь не введёт положительное число:

{% highlight csharp linenos %}int number;
// Выполнение операции с двойным вводом
// Перед входом в цикл `number` необходимо убедиться, что значение определено
Console.Write("Enter a positive number: ");
number = int.Parse(Console.ReadLine());

while (number <= 0) // Возможно, вы вообще не получите
{
    Console.WriteLine("Invalid number, try again.");
    Console.Write("Enter a positive number: ");
    number = int.Parse(Console.ReadLine());
}
Console.WriteLine("The number entered is: " + number);
{% endhighlight %}

---

### Пример 3. Завершение ввода по специальному значению

{% highlight csharp linenos %}Console.Write("Enter number (0 to stop): ");
int n = int.Parse(Console.ReadLine());

while (n != 0)
{
    Console.WriteLine("You entered: " + n);
    Console.Write("Enter number (0 to stop): ");
    n = int.Parse(Console.ReadLine());
}

Console.WriteLine("Stopped.");
{% endhighlight %}

Пример работы программы

```
Enter number (0 to stop): 5
You entered: 5
Enter number (0 to stop): 3
You entered: 3
Enter number (0 to stop): 0
Stopped.
```

---

## Как выйти из while с помощью break

**Команда break немедленно завершает текущий цикл.**

**Пример 4.** Введённый ноль тоже завершает чтение. Сравните вывод с предыдущим примером: здесь число выводится до проверки, поэтому программа успевает напечатать и ноль.

{% highlight csharp linenos %}int n;
while (true)
{
    Console.Write("Enter number (0 to stop): ");
    n = int.Parse(Console.ReadLine());
    Console.WriteLine("You entered: " + n); // Реализация, которая также выводит 0
    if (n == 0)
        break;
                
}
Console.WriteLine("Stopped.");
{% endhighlight %}

Пример работы программы

```
Enter number (0 to stop): 5
You entered: 5
Enter number (0 to stop): 3
You entered: 3
Enter number (0 to stop): 0
You entered: 0 // Здесь число выводится до проверки на ноль.
Stopped.
```

{: .box-warning}
Решите задачу двумя способами: с условием в заголовке цикла и с выходом по break. [Misra rule relaxation regarding break](https://forum.misra.org.uk/archive/index.php?thread-46.html)

{% highlight csharp linenos %}int number;
while (true) // break Пример 1 в реализации с использованием
{
    Console.Write("Enter a positive number: ");
    number = int.Parse(Console.ReadLine());
    if (number > 0) // Условие выхода из цикла
        break; // Если мы дошли до этого места, входные данные соответствуют требованиям.
   
    Console.WriteLine("Invalid number, try again.");
}
Console.WriteLine("The number entered is: " + number);
{% endhighlight %}

---

## Разбор и построение целого числа

---

### Как отделить цифры

Для положительного целого числа остаток от деления на 10 даёт последнюю цифру. Целочисленное деление на 10 удаляет её. Повторяйте эти действия, пока число не станет нулём.

#### Пример на C#: вывод цифр положительного целого числа

{% highlight csharp linenos %}public static void Main()
{
    Console.Write("Enter an integer: ");
    int num = int.Parse(Console.ReadLine());
    while (num > 0) // Цифра будет потерять знак в каждом цикле
    {
        int digit = num % 10; // Извлечение правой части (строки)
        Console.WriteLine(digit); // Вывод цифры
        // num = num / 10 - удаление последней цифры
        num /= 10; // Цифра будет потерять знак в каждом цикле
    }
}
{% endhighlight %}

---

### Как собрать число из отдельных цифр

Умножьте накопленное значение на 10 и прибавьте очередную цифру. Массив для этого не нужен.

**Пример:**  
Соберём число 374 из цифр 3, 7 и 4 в указанном порядке.  

- Начинаем с 0.  
- Добавляем 3: $$0 × 10 + 3 = 3$$.  
- Добавляем 7: $$3 × 10 + 7 = 37$$.  
- Добавляем 4: $$37 × 10 + 4 = 374$$.  

---

## Пример. Меняем порядок цифр на обратный {#id5reverse}

Программа считывает число, собирает его цифры в обратном порядке и выводит результат. Например, из 1234 получится 4321.

{% highlight csharp linenos %}public static void Main()
{
    Console.Write("Enter an integer: "); // Необходимо печатать на английском языке, чтобы избежать проблем с кодировкой.
    int num = int.Parse(Console.ReadLine());
    int reversed = 0;
    while (num > 0)
    {
        int digit = num % 10; // Извлечение последней цифры
        reversed = reversed * 10 + digit; // Добавление справа
        num /= 10; // num = num / 10 
    }
    Console.WriteLine("Reversed number: " + reversed); // Вывод числа в обратном порядке на английском языке
}
{% endhighlight %}

---

## Когда удобно использовать break

<details open id="id5break" markdown="1">
<summary>Досрочный выход из цикла</summary>

Сравните варианты записи условия выхода. Выберите тот, в котором легче понять, когда закончится цикл.

### Когда break помогает?

#### 1. **Когда введённое значение сразу определяет, пора ли завершить цикл**

```csharp
while (true)
{
    string input = Console.ReadLine();
    if (input == "exit")
        break; // Очистка переменной в конце цикла
}
```

---

### Когда лучше записать условие в заголовке?

#### 1. **Когда условие завершения короткое и его легко проверить перед итерацией**

При проверке числа на простоту условие продолжения поиска делителя можно записать в заголовке цикла.

```csharp
int num = 17;
bool isPrime = true;
int i = 2;

while (i < num && isPrime)
{
    if (num % i == 0)
        isPrime = false;
    i++;
}

if (isPrime)
    Console.WriteLine("Prime number");
else
    Console.WriteLine("Not a prime number");
```

---

### Ещё о читаемости кода

Некоторые приёмы из этого раздела вы подробнее изучите позже.

> В разных командах разработчиков действуют свои правила оформления кода.
>
> Вот один из подходов:
>
> В коротком, легко читаемом цикле break может быть проще дополнительного логического флага и проверки if.
>
> В длинном теле цикла команду break легко пропустить при чтении.
>
> Когда цикл становится слишком длинным, попробуйте выделить часть работы в отдельный метод. В коротком цикле условие выхода снова будет видно.

---

Используйте break, если с ним легче проследить ход выполнения программы.

</details>

{: .box-warning}
**Проверьте условие завершения.** Если оно никогда не выполнится, цикл будет работать бесконечно.

## Практика

[Практика 5.1. Циклы while без методов (на иврите)](/cs/Chapter5Ex5.1)

[Практика 5.2. Циклы while и методы (на иврите)](/cs/Chapter5Ex5.2)

[Практика 5.3. Циклы и логический флаг (на иврите)](/cs/Chapter5Ex5.3)

[Практика 5а. Задачи на циклы с ИИ (на иврите)](/cst/yesodot/ex5a)


## Видеоуроки

[Видеоуроки о while (на иврите)](https://www.youtube.com/playlist?list=PLw4P_RdfuzSiWmGL7PdjcY5Sd8Fqeguo4){:target="_blank"}

[Следующая глава — 6. Вложенные циклы]({{ '/cs2/ru/Chapter6/' | relative_url }}){: data-sequence-nav="next"}
