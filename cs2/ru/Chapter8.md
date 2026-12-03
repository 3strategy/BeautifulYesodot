---
layout: page
title: 8. Строки
subtitle: Индексы символов, Length, Contains и IndexOf
author: Гай Сидес
mathjax: true
lang: ru
translation_of: /cs2/Chapter8/
---

Класс типа `String` (строка) входит в учебную программу, но имеет ограниченный набор доступных операций: `myString[ind]`, `.Contains(value)`, `.IndexOf(char)`, `.Length`.
{: .box-note}

[Предыдущая глава — 7. Методы — продолжение]({{ '/cs2/ru/Chapter7FullB/' | relative_url }}){: data-sequence-nav="prev"}

{: .box-success}
Игра для отработки индексов в строке: [Башня индексов]({{ '/cs2/ru/Chapter8StringIndexInteractive/' | relative_url }})

<!-- <details markdown="1"><summary>Заметка для учителей</summary>
Важно не перегружать учеников излишними деталями, особенно тех инструментов, которые мы посчитали полезными для повседневных задач, таких как вывод на экран и выполнение последовательных операций над объектами, но которые становятся менее актуальными при работе с функциями, обрабатывающими массивы и объекты: `.Replace()`, `.Substring()`, `.Split(",")`.  Ученики часто забывают, как правильно использовать эти инструменты, поэтому лучше потратить меньше времени на их изучение. 
{: .box-note}

На мой взгляд, понимание поведения строк в контексте указателей на адреса памяти и концепция неизменяемости (immutability) не являются необходимыми, особенно на данном этапе обучения. Гораздо важнее глубоко понять, что такое указатель на объект при работе с массивами, а затем с классами.

Для тех, кто хочет углубить понимание темы на этом этапе, можно воспользоваться: [В проекте, который я создал здесь:](https://github.com/3strategy/ConsApp4ObjectAddresses)Это не показано в уроке (чтобы избежать ненужной путаницы). Рекомендуется вернуться к этому проекту после изучения объектов (в примере содержится два проекта: один для объектов, а другой для строк. Возможно, позже я добавлю версию для целых чисел).

</details> -->

## Чтение символа по индексу {#id8strings}
Как и у массива, у строки есть индексы: по индексу можно прочитать отдельный символ.

При чтении символов строка ведёт себя как последовательность значений типа char. Проследите вывод примера:
```csharp
string s = "Great";
Console.WriteLine(s[1]); // r выведет
Console.WriteLine(s[5]); // Исключение: index out of range : ошибка во время выполнения
// Последний индекс здесь равен 4, так как индекс начинается с 0.

```

Однако, строка не является массивом, поскольку она **неизменяемая** (immutable), то есть **нельзя изменять её содержимое**.

```csharp
s[1] = 'G'; // Property or indexr cannot be assigned to -- it is read only 

```

<details markdown="1"><summary>Краткое описание: `IndexOf`, `Contains`, `Substring`, `string.Join`</summary>
- `IndexOf` - возвращает позицию (индекс) первого вхождения символа/строки внутри строки; если не найдено, возвращает -1.
- `Contains` - возвращает `true`, если строка содержит символ/строку; в противном случае возвращает `false`.
- `Substring(start, length)` - возвращает подстроку, начиная с позиции `start` и длиной `length`.
- `string.Join(" ", arr)` - объединяет элементы массива, разделяя их пробелами; рекомендуется избегать использования в экзаменационных заданиях (возможно, не будет засчитано на экзамене).
</details>

**Примеры:**

Вопрос: Для каждого элемента в массиве, выведите индекс символа 'a'.  
<details markdown="1"><summary>Решение (отличная возможность изучить `foreach`)</summary>
```csharp
string[] words = { "cat", "dog", "banana" };

foreach (string word in words)
{
    int index = word.IndexOf('a');
    Console.WriteLine(index);
}
```
</details>

Вопрос: Выведите только слова, содержащие подстроку "car".  
<details markdown="1"><summary>Решение (отличная возможность изучить `foreach`)</summary>
```csharp
string[] words = { "car", "cartoon", "dog", "scar" };

foreach (string word in words)
{
    if (word.Contains("car"))
    {
        Console.WriteLine(word);
    }
}
```
</details>

Вопрос: Вывести первые три символа каждой слова (если длина слова позволяет).  
<details markdown="1"><summary>Решение (отличная возможность изучить `foreach`)</summary>
```csharp
string[] words = { "hello", "to", "world" };

foreach (string word in words)
{
    if (word.Length >= 3)
    {
        Console.WriteLine(word.Substring(0, 3));
    }
}
```
</details>

Вопрос: Объедините все слова из массива в одно предложение, разделяя слова пробелами.  
<details markdown="1"><summary>Решение (отличная возможность изучить `foreach`)</summary>
```csharp
string[] arr = { "I", "love", "C#" };
string result = "";

foreach (string word in arr)
{
    if (result != "")
    {
        result += " ";
    }
    result += word;
}

Console.WriteLine(result);
// Также можно: string.Join(" ", arr), но рекомендуется избегать (возможно, не будет работать в будущем)
```
</details>

**Сортировка по алфавиту:**

```csharp
string s1 = "Goat";
string s2 = "great";
string s3 = "car";
string s4 = "Car";

Console.WriteLine(s1.CompareTo(s2)); // -1 meaning s2 comes before
Console.WriteLine(s4.CompareTo(s2)); // -1 meaning car comes before
Console.WriteLine(s4.CompareTo(s3)); // 1 meaning Car comes after car
Console.WriteLine(s4.CompareTo(s4)); // 0 meaning same position
```

## Упражнения для практики


```csharp
st1 = "Take a fake pen";
n = st1.LastIndexOf("ake");
// n = ?

st1 = "Keep it simple";
st2 = "it";
n = st1.IndexOf(st2);   // n = ?

s1 = "Think about jumping";
s2 = s1.Remove(5,11);
// s2 = ?

st = "Dont say hello";
s1 = st.Substring(5, 8);
// s1 = ?

s1 = "You are OK";
s2 = "OK";
st = s1.Replace(s2, "awesome");
// st = ?

s1 = "Jish";
s2 = "beri";
st = s1.Insert(2, s2);
// st = ?
```

## Сравнение Java и C#

{: .table-en}

| Функция | Java | C# | Важные замечания |
|------|------|----|---------------|
| Доступ к элементу в определенной позиции | `str.charAt(i)` | `str[i]` | В C# строка ведет себя как массив для чтения, но не для записи. |
| SubString | `str.substring(start, end)` | `str.Substring(start, length)` | Java: `end` отсутствует • C#: Указывается длина |
| IndexOf | `str.indexOf("abc")` | `str.IndexOf("abc")` | Возвращает -1, если элемент не найден. |
| IndexOf с указанием начальной позиции | `str.indexOf("a", fromIndex)` | `str.IndexOf("a", startIndex)` | Поиск, начиная с заданной позиции. |
| Длина строки | `()str.length` | `str.Length` | В C# это свойство, а не метод. |



## Практика

[Переходим к практическому упражнению 8.1 - Строки](/cs2/ru/Chapter8Ex8.1/)




## Видеоуроки

[Раздел 8: Строки](https://www.youtube.com/playlist?list=PLnVUJu2KuoA22PXymfu7FrV3hrYIinEb7){:target="_blank"}

[Следующая глава — 9. Одномерные массивы]({{ '/cs2/ru/Chapter9/' | relative_url }}){: data-sequence-nav="next"}
