---
layout: page
title: 6. Вложенные циклы
subtitle: Как внутренний цикл работает на каждом шаге внешнего
author: Гай Сидес
lang: ru
translation_of: /cs2/Chapter6/
---

{: .box-note}
Цикл называют **вложенным**, когда он находится в теле другого цикла. На каждой итерации внешнего цикла внутренний выполняется заново.

[Предыдущая глава — 5. Цикл while]({{ '/csru/Chapter5/' | relative_url }}){: data-sequence-nav="prev"}

Пробуйте разные сочетания знакомых циклов: `for` внутри `for`, `while` внутри `for` и наоборот. Вложенным может быть и цикл `foreach`, с которым вы познакомитесь позже.
{: .box-success}

<details markdown="1"><summary>Что такое вложенность?</summary>

# Вложенность в программировании {#id6nesting}

Вложенность возникает, когда одна конструкция находится внутри другой. Это могут быть два цикла или конструкции разных типов, например условие внутри метода. Так можно разделить сложную задачу на уровни, но при большой глубине вложенности код труднее читать.

---

<details markdown="1"><summary>Подробнее и с примерами</summary>

### Виды вложенности

#### Вложенные циклы  
Один цикл (`for`, `while` и т.д.) находится внутри другого цикла.

```csharp
for (int i = 0; i < 10; i++) {
    for (int j = 0; j < 5; j++) {
        // Код выполняется для каждой пары значений (i, j)
    }
}
```

#### Вложенные условия  
Блок `if` внутри другого блока условного оператора.

```csharp
if (user.IsLoggedIn) {
    if (user.HasPermission("admin")) {
        // Только пользователи с правами администратора смогут получить доступ сюда.
    }
}
```

#### Локальные функции (Inner / Local Functions)  
В некоторых языках (например, C# 7+ начиная с 2017 года) разрешено объявлять функцию внутри другой функции.

```csharp
void ProcessData() {
    Validate();

    void Validate() {
        // Валидация локальных данных
    }
}
```

#### Вложенные структуры данных  
Массивы, списки или словари, содержащие в себе объекты или другие коллекции, которые, в свою очередь, могут содержать другие массивы, списки или словари.

```json
{
  "user": {
    "name": "אילן",
    "roles": ["admin", "editor"],
    "preferences": {
      "theme": "dark",
      "language": "he"
    }
  }
}
```

---

#### Преимущества вложенности

1. **Иерархическая организация** – позволяет разделить логику на этапы и структурированные блоки.  
2. **Повторное использование** – Внутренние функции позволяют скрыть логику, которая используется только внутри определенной функции, от внешнего доступа.  
3. **Простота выполнения сложных операций** – Пример: поиск в матрице, использующий вложенные циклы.

---

#### Недостатки и вызовы

1. **Многомерные циклы** – чем выше уровень вложенности циклов, тем сложнее отслеживать ход выполнения программы и поддерживать её.  
2. **Производительность** – использование множества вложенных циклов может привести к временной сложности O(n²) и даже O(n³) в процессе выполнения, в зависимости от глубины вложенности.  
3. **Читаемость кода** – Чрезмерное использование отступов (индексации) может затруднить чтение кода и увеличить риск возникновения ошибок, таких как некорректно структурированные блоки.

---

#### Правильный способ использования

- **Ограничивайте глубину вложенности**  
  Рекомендуется не углубляться более чем на 2–3 уровня вложенности в одном блоке. Если требуется большая глубина – стоит рассмотреть разделение логики на дополнительные функции или использование вспомогательных структур данных.

- **Разделение на функции**  
  Когда какая-то задача оказывается слишком сложной, рекомендуется выделить её часть в отдельную функцию, чтобы улучшить читаемость и возможность тестирования кода.

- **Давайте переменным и функциям понятные имена**  
  Использование описательных имен переменных и функций значительно облегчает понимание сути каждого этапа цикла.

---

#### Краткое изложение

Функция (или метод) – это ключевой инструмент в программировании, позволяющий создавать сложную логику путем встраивания одной функции в другую. Она способствует организации и структурированию операций, но требует внимания к сложности, читаемости и производительности. Правильный выбор уровня вложенности функций и использование вспомогательных функций может сделать код понятным, эффективным и простым в обслуживании.


</details>

</details>


### Пример 1: Прямоугольник из звездочек


<details open markdown="1"><summary>Ниже представлен код, который выводит прямоугольник из звездочек размером 5x10:</summary>


{% highlight csharp linenos %}public static void StarRectangle()
{
    int rows = 5;
    int cols = 10;
    for (int i = 0; i < rows; i++)
    {
        for (int j = 0; j < cols; j++)
        {
            Console.Write("* ");
        }
        Console.WriteLine();
    }
}
{% endhighlight %}

</details>


### Пример 2: Таблица умножения от 0 до 10

<details markdown="1"><summary>Используйте приведенную выше структуру, и напишите программу, которая выводит таблицу умножения от 0×0 до 10×10:</summary>
{% highlight csharp linenos %}public static void MultiplicationTable()
{
    for (int i = 0; i <= 10; i++)
    {
        for (int j = 0; j <= 10; j++)
        {
            Console.Write($"{i * j} ");
            //Console.Write($"{i * j:00} "); //Варианты форматирования
            //Console.Write($"{i * j}\t"); //Варианты форматирования
        }
        Console.WriteLine();
    }
} {% endhighlight %}

</details>

## Шаблоны вывода {#id6patterns}

{: .box-note} 
Термин "Patterns" немного вводит в заблуждение, поскольку изначально он используется для описания **паттернов проектирования** (Design Patterns), а здесь имеется в виду **графические шаблоны**, которые будут напечатаны на экране.

### Pattern 1
В каждом из представленных шаблонов можно начать с базовых упражнений, используя звездочки, а затем усложнять их, чтобы печатать числа или символы. Можно придумать дополнительные подобные упражнения, в которых шаблон чисел или символов, которые нужно напечатать, соответствует разным правилам.

**Asterix1**

```
*
* *
* * *
* * * *
* * * * *
```

---

{% highlight csharp linenos %}public static void Asterix1()
{
    // Внешний цикл: перебирает все строки
    for (int i = 0; i < 5; i++)
    {
        // Вложенный цикл: для печати строки
        for (int j = 0; j <= i; j++)
        {
            Console.Write("* "); // Без итерации по элементам
        }
        Console.WriteLine(); // Перебор элементов массива
    }
}
{% endhighlight %}



**Numbers1**

```
1
1 2
1 2 3
1 2 3 4
1 2 3 4 5
```


<details markdown="1"><summary>Решение. Попробуйте изменить код в предыдущем примере, прежде чем смотреть на него.</summary>
{% highlight csharp linenos %}public static void Numbers1()
{
    for (int i = 0; i < 5; i++)
    {
        // Вложенный цикл для печати строки
        for (int j = 0; j <= i; j++)
        {
            Console.Write($"{j + 1} ");
        }
        Console.WriteLine();
    }
}
{% endhighlight %}

</details>

**Chars1** Пример вложенного цикла для типа `char` (символ)

```
A
A B
A B C
A B C D
A B C D E
```

---
<details markdown="1"><summary>Попробуйте решить задачу самостоятельно, прежде чем смотреть решение.</summary>
{% highlight csharp linenos %}public static void Chars1()
{
    int rows = 5;
    // Внешний цикл
    for (int i = 0; i < rows; i++)
    {
        // Цикл по символам и вывод символов
        for (char j = 'A'; j <= 'A' + i; j++)
        {
            Console.Write($"{j} ");
        }
        Console.WriteLine();
    }
}
{% endhighlight %}

</details>

### Рисунок 2. Два внутренних цикла

**Asterix2**

```
        *
      * *
    * * *
  * * * *
* * * * *
```

<details open markdown="1"><summary>Решение:</summary>

{% highlight csharp linenos %}public static void Asterix2()
{
    int rows = 5;
    for (int i = 0; i < rows; i++)
    {
        // Цикл для печати пробелов в начале
        for (int j = 0; j < 2 * (rows - i) - 1; j++)
        {
            Console.Write(" ");
        }
        // Цикл для печати звездочек
        for (int k = 0; k <= i; k++)
        {
            Console.Write("* ");
        }
        Console.WriteLine();
    }
}
{% endhighlight %}

</details>

**Numbers2**

```
        1
      1 2
    1 2 3
  1 2 3 4
1 2 3 4 5
```

<details markdown="1"><summary>Решение. Попробуйте изменить код в предыдущем примере, прежде чем смотреть на него.</summary>


{% highlight csharp linenos %}public static void Numbers2()
{
    int rows = 5;
    for (int i = 0; i < rows; i++)
    {
        for (int j = 0; j < rows - i ; j++)
            Console.Write("  "); // Два пробела

        for (int j = 1; j <= i + 1; j++)
        {   // Опять же, j-разрешено использовать
            Console.Write($"{j} ");
        }
        Console.WriteLine(); // Перебор элементов массива
    }
}
{% endhighlight %}


</details>

**Chars2**

```
         A
       A B
     A B C
   A B C D
 A B C D E
```
<details markdown="1"><summary>Решение. Сначала попробуйте использовать примеры кода, чтобы достичь желаемого результата.</summary>

{% highlight csharp linenos %}public static void Chars2()
{
    int rows = 5;

    for (int i = 0; i < rows; i++)
    {
        // Print leading spaces for centering
        // Some teachers insist on English only comments
        // Single statement loop can be without block brackets.
        for (int j = 0; j < rows - i; j++)
            Console.Write("  ");

        // Вывод строки символов
        for (char k = 'A'; k <= 'A' + i; k++) // Приведение типов - не требуется
        {
            Console.Write($"{k} ");
        }

        Console.WriteLine();
    }
}
{% endhighlight %}

</details>

### Pattern 3

**Asterix3**

```
         *
       * * *
     * * * * *
   * * * * * * *
 * * * * * * * * *
```

---

<details markdown="1"><summary>Решение:</summary>

{% highlight csharp linenos %}public static void Asterix3()
{
    int rows = 5;

    // first loop to print all rows
    for (int i = 0; i < rows; i++)
    {

        // Inner loop 1 to print 
        // white spaces for each row
        for (int j = 0; j < rows - i; j++)
            printf("  "); //2 spaces

        // Inner loop 2 to print *
        // for each row
        for (int k = 0; k < 2 * i + 1; k++)
            Console.Write($"* ");

        Console.WriteLine();
    }
}
{% endhighlight %}

</details>

**Numbers3**

```
         1
       1 2 3
     1 2 3 4 5
   1 2 3 4 5 6 7
 1 2 3 4 5 6 7 8 9
```


<details markdown="1"><summary>Решение:</summary>

{% highlight csharp linenos %}public static void Numbers3()
{
    int rows = 5;

    // first loop to print all rows
    for (int i = 0; i < rows; i++)
    {

        // Inner loop 1 to print 
        // white spaces for each row
        for (int j = 0; j < rows - i; j++)
            printf("  "); //2 spaces

        // Inner loop 2 to print number
        // for each row.
        // when starting from 1, use <= to get the same

        for (int k = 1; k <= 2 * i + 1; k++)
            Console.Write($"{k} ");

        Console.WriteLine();
    }
}
{% endhighlight %}
</details>


**Chars3**

```
         A
       A B C
     A B C D E
   A B C D E F G
 A B C D E F G H I
```


<details markdown="1"><summary>Решение:</summary>

{% highlight csharp linenos %}public static void Chars3()
{
    int rows = 5;

    // first loop to print all rows
    for (int i = 0; i < rows; i++)
    {

        // Inner loop 1 to print 
        // white spaces for each row
        for (int j = 0; j < rows - i; j++)
        {
            printf("  "); //2 spaces
        }

        // Inner loop 2 to print alphabets
        // for each row
        for (char k = 'A'; k < 'A' + 2 * i + 1; k++)
        {
            Console.Write($"{k} ");
        }
        Console.WriteLine();
    }
}
{% endhighlight %}
</details>


Упражнения на паттерны основаны на: [GeeksforGeeks - Pattern Programs in C](https://www.geeksforgeeks.org/c/pattern-programs-in-c/)


## Вложенные циклы с черепахой

[Клонируйте проект из Git и поработайте с черепахой. Благодарим за вклад в преподавание информатики Валерия Пекера, светлая ему память.](https://github.com/3strategy/Turtle22){:target="_blank"}

На записи показано, как клонировать проект с GitHub и работать с классами лягушек и черепах из unit4.

{% include youtube.html id="G-FnCOscsKo" %} 

---

## Страница со ссылками на ключевые моменты урока:
[[⬅ Перейти к важным моментам в видеоуроке, раздел 6b](/cs2/ru/VideoLinks/Chapter6VidLinks/)
]

## Практика
[Переходим к практическому упражнению 6.1 - "Шаблоны" (Patterns) - "Вложенные циклы" с решениями.](/cs2/ru/Chapter6Ex6.1/)

[Переходим к практическому упражнению 6.2 - общее упражнение с вложенными циклами.](/cs2/ru/Chapter6Ex6.2/)

[Переходим к практическому заданию 6.3 - "Шаблоны" (Patterns) - "Вложенные циклы без решений".](/cs2/ru/Chapter6Ex6.3/)

[Переходим к практическому упражнению 6.4 - Вложенные циклы - Робот Karel.](/cs2/ru/Chapter6Ex6.4Karel/)

[Следующая глава — 7. Методы — краткое введение]({{ '/cs2/ru/Chapter7Short/' | relative_url }}){: data-sequence-nav="next"}
