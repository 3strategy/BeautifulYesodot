---
layout: page
title: 6.1. Рисунки с помощью вложенных циклов for
subtitle: '**Практика с циклами `for`:** Паттерны'
mathjax: true
lang: ru
translation_of: /cs2/Chapter6Ex6.1/
---

# Упражнения к главе 6 — часть 1

## Упражнение 6.1.1

**Pattern 4**

**Asterix4**

```
* * * * *
* * * *
* * *
* *
*
```

<details markdown="1"><summary>Решение:</summary>

{% highlight csharp linenos %}public static void Asterix4()
{
    int rows = 5;
    for (int i = rows; i > 0; i--)
    {
        for (int j = 0; j < i; j++)
            Console.Write("* ");

        Console.WriteLine();
    }
}
{% endhighlight %}

</details>

**Numbers4**

```
1 2 3 4 5
1 2 3 4
1 2 3
1 2
1
```

<details markdown="1"><summary>Решение:</summary>

{% highlight csharp linenos %}public static void Numbers4()
{
    int rows = 5;
    for (int i = rows; i > 0; i--)
    {
        for (int j = 1; j <= i; j++)
            Console.Write($"{j} ");

        Console.WriteLine();
    }
}
{% endhighlight %}

</details>

**Chars4**

```
A B C D E
A B C D
A B C
A B
A
```

<details markdown="1"><summary>Решение:</summary>

{% highlight csharp linenos %}public static void Chars4()
{
    int rows = 5;
    for (int i = rows; i > 0; i--)
    {
        for (char j = 'A'; j < 'A' + i; j++)
            Console.Write($"{j} ");

        Console.WriteLine();
    }
}
{% endhighlight %}

</details>

## Упражнение 6.1.2

**Pattern 5**

**Asterix5**

```
* * * * *
  * * * *
    * * *
      * *
        *
```

<details markdown="1"><summary>Решение:</summary>

{% highlight csharp linenos %}public static void Asterix5()
{
    int rows = 5;
    for (int i = 0; i < rows; i++)
    {
        for (int s = 0; s < i; s++) 
            Console.Write("  ");
        for (int j = 0; j < rows - i; j++) 
            Console.Write("* ");
        Console.WriteLine();
    }
}
{% endhighlight %}

</details>

**Numbers5**

```
1 2 3 4 5
  1 2 3 4
    1 2 3
      1 2
        1
```

<details markdown="1"><summary>Решение:</summary>

{% highlight csharp linenos %}public static void Numbers5()
{
    int rows = 5;
    for (int i = 0; i < rows; i++)
    {
        for (int s = 0; s < i; s++) 
            Console.Write("  ");
        for (int j = 1; j <= rows - i; j++) 
            Console.Write($"{j} ");
        Console.WriteLine();
    }
}
{% endhighlight %}

</details>

**Chars5**

```
A B C D E
  A B C D
    A B C
      A B
        A
```

<details markdown="1"><summary>Решение:</summary>

{% highlight csharp linenos %}public static void Chars5()
{
    int rows = 5;
    for (int i = 0; i < rows; i++)
    {
        for (int s = 0; s < i; s++) 
            Console.Write("  ");
        for (char c = 'A'; c < 'A' + rows - i; c++) 
            Console.Write($"{c} ");
        Console.WriteLine();
    }
}
{% endhighlight %}

</details>
