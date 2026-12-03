---
layout: page
title: 11.4. Поля и свойства в C#
subtitle: Поля и свойства в коде и в формулировках школьных заданий
author: Гай Сидес
chapter: 11.4
lang: ru
mathjax: true
translation_of: /cs3e/Objects_04_in_csharp/
---

{: .box-note}
В школьном задании на иврите слово **תכונות** может обозначать данные, которые хранит объект.
В C# для этого важно различать два термина: **поле** (field) и **свойство** (property).

[Предыдущая глава — 11.3в. Разбор урока 19 февраля]({{ '/cs3e/ru/Objects_03c_19.2.26/' | relative_url }}){: data-sequence-nav="prev"}

---

## Идея в одной строке {#idea}

В C#:
- **Поле (Field)** — это переменная внутри класса (обычно `private`).
- **Свойство (property)** предоставляет доступ через get и set. В них можно проверить значение или выполнить вычисление.

Когда в экзаменационном условии на иврите просят записать «תכונות», часто имеются в виду закрытые **поля**. Уточните это по требуемой форме кода.

---

## Базовый пример на C# {#example}

<table>
  <tr>
    <th style="direction:ltr; text-align:left;">Элемент</th>
    <th>Запись, принятая в школьных заданиях</th>
    <th>C# Code</th>
  </tr>

  <tr>
    <td style="direction:ltr; text-align:left;">Поле (Field)</td>
    <td>
{% highlight csharp %}
private int age; // Свойство (министр образования)
{% endhighlight %}
    </td>
    <td>
{% highlight csharp %}
private int age; // Поле
{% endhighlight %}
    </td>
  </tr>

  <tr>
    <td style="direction:ltr; text-align:left;">Свойство</td>
    <td>
{% highlight csharp %}
public int GetAge() => age;

public void SetAge(int value)
{
    if (value > 0)
      age = value;
}
{% endhighlight %}
    </td>
    <td>
{% highlight csharp %}
public int Age // Свойство
{
  get => age;
  set
  {
    if (value > 0)
      age = value;
  }
}
{% endhighlight %}
    </td>
  </tr>
  <tr>
    <td style="direction:ltr; text-align:left;">Пример – чтение (Get)</td>
    <td>
  {% highlight csharp %}
  // "Стиль Java" / Министерство образования
  int a = student.GetAge();
  {% endhighlight %}
    </td>
    <td>
  {% highlight csharp %}
  // Настоящий C# в свойстве
  int a = student.Age;
  {% endhighlight %}
    </td>
  </tr>

  <tr>
    <td style="direction:ltr; text-align:left;">Пример – операция Set (установка значения)</td>
    <td>
  {% highlight csharp %}
  // "Стиль Java" / Министерство образования
  student.SetAge(18);
  {% endhighlight %}
    </td>
    <td>
  {% highlight csharp %}
  // Настоящий C# в свойстве
  student.Age = 18;
  {% endhighlight %}
    </td>
  </tr>
</table>


"Интерфейс", предоставляющий доступ/возможность обновления значения. По внешнему виду выглядит как переменная, но на самом деле это, по сути, метод/механизм, реализующий функциональность. <code>get</code>/<code>set</code>.


---

## Таблица сравнения — поля против свойств (цель: устранение неоднозначности) {#compare}

<table>
  <tr>
    <th style="direction:ltr; text-align:left;">Термин в инструкции (на иврите)</th>
    <th style="direction:ltr; text-align:left;">Официальный термин в C#:</th>
    <th style="direction:ltr; text-align:left;">Что это на самом деле?</th>
    <th style="direction:ltr; text-align:left;">Как это определить в коде?</th>
    <th style="direction:ltr; text-align:left;">Почему это важно?</th>
  </tr>

  <tr>
    <td style="direction:ltr; text-align:left;">
      "Свойство" (как оно иногда встречается в требованиях)
    </td>
    <td style="direction:ltr; text-align:left;">
      <b>Поле (свойство)</b>
    </td>
    <td style="direction:ltr; text-align:left;">
      Внужная переменная в классе, обычно <code>private</code>. Это *сам элемент*.
    </td>
    <td style="direction:ltr; text-align:left;">
      Строка, как <code>private int age;</code>
    </td>
    <td style="direction:ltr; text-align:left;">
      Если студент/ка пишет только поля — он/она все еще не написал/а <i>Property</i>. Важно понимать, о чем конкретно идет речь.
    </td>
  </tr>

  <tr>
    <td style="direction:ltr; text-align:left;">
      "Операции чтения/записи" (иногда операции get/set называют "операциями")
    </td>
    <td style="direction:ltr; text-align:left;">
      <b>Свойство</b>
    </td>
    <td style="direction:ltr; text-align:left;">
      Механизм контролируемого доступа к полю (или вычисления значения). Может выполнять валидацию/логику.
    </td>
    <td style="direction:ltr; text-align:left;">
      Блок <code>get</code>/<code>set</code> Автоматическая свойство: <code>public int X { get; set; }</code>
    </td>
    <td style="direction:ltr; text-align:left;">
      Позволяет настоящую инкапсуляцию: не раскрывать поле, сохранять правила (например, возраст не может быть отрицательным), и изменять реализацию, не ломая интерфейс для пользователей.
    </td>
  </tr>

  <tr>
    <td style="direction:ltr; text-align:left;">
      "Свойство" (в общем смысле: описание объекта)
    </td>
    <td style="direction:ltr; text-align:left;">
      Зависит: <b>Field</b> Объект <b>Property</b>
    </td>
    <td style="direction:ltr; text-align:left;">
      Иногда подразумевается внутренний элемент, а иногда - внешний способ доступа к нему.
    </td>
    <td style="direction:ltr; text-align:left;">
      Рассмотрим, что фактически отображается в коде.
    </td>
    <td style="direction:ltr; text-align:left;">
      Вот именно поэтому этот раздел: чтобы не путать термины.
    </td>
  </tr>

</table>

{: .table-en}

---

## Правило для проверки (полезно при проверке работ) {#rule-of-thumb}

{: .box-success}
**Если написано `private int x;` — это поле (Field).**

{: .box-success}
**Если написано `public int X { get; set; }` или в блоке `get`/`set` — это свойство (Property).**

---

## Краткое педагогическое замечание {#pedagogy}

{: .box-warning}
Когда в классе говорится о "свойствах" в смысле *чего есть у объекта*, легко перейти к понятию полей.
Но в мире C# (и в современном объектно-ориентированном программировании), свойство (Property) — это инструмент, представляющий **контролируемый внешний доступ** — не просто "просто переменная".

Другими словами:
- **Поле** = значение
- **Свойство** = Правильный способ доступа к данным извне (или даже для их вычисления)
