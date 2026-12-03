---
layout: page
title: 11.2б. Массивы объектов и циклы
subtitle: Ссылки, пустые ячейки и перебор объектов
lang: ru
translation_of: /cs3e/Objects_02b_Arrays/
---

{: .box-note}
Вы научитесь перебирать массив объектов, искать объект с наибольшим значением свойства и учитывать пустые ячейки.

[Предыдущая глава — 11.2. Описываем класс и создаём объекты]({{ '/cs3e/ru/Objects_02_BuildingClasses/' | relative_url }}){: data-sequence-nav="prev"}

## Что мы сделали в первой части урока (циклы по массиву объектов)?

В этой части мы рассмотрели паттерны циклов из резюме:

- Предположение об отсутствии `null`-ов: короткий и простой код (`foreach`).
- Предполагаем, что могут быть `null`-ы: добавляем защиту.
- Были упомянуты версии Lambda/`MaxBy`, но было подчеркнуто, что они не предназначены для решения сложных задач.

```csharp
public static Student MaxStdNoNulls3(Student[] students)
{
    Student maxSt = students[0];
    foreach (Student st in students)
        if (st.GetAge() > maxSt.GetAge())
            maxSt = st;

    return maxSt;
}

public static Student MaxStudent2(Student[] students)
{
    Student maxSt = null;

    foreach (Student st in students)
    {
        if (st is not null &&
            (maxSt is null || st.GetAge() > maxSt.GetAge()))
            maxSt = st;
    }

    return maxSt;
}

public static Student MaxStudent4(Student[] students)
    => students.MaxBy(st => st.GetAge()); // Упоминается только, не для решения выпускных экзаменов
```

## Код из конца урока: Customer + Store + Program2

### Клиент (элементы в массиве)

```csharp
internal class Customer
{
    private string name;
    private string telNum;
    private int age;

    public Customer(string name, string telNum)
    {
        this.name = name;
        this.telNum = telNum;
    }

    public int GetAge() => age;
    public string GetName() => name;
    public string GetTelNum() => telNum;
}
```

### Хранилище с current

```csharp
internal class Store
{
  private Customer[] arrCust;

  private int current; //Сохраняет индекс первого пустого элемента

  public Customer[] GetArrCust() { return arrCust; }

  public Store()
  {
    arrCust = new Customer[100];
    current = 0;
  }

  public void AddCus(Customer customer)
  {
    //arrCust[current++] = customer; // short version
    arrCust[current] = customer; // current is the index of the first empty cell
    current++; // current is the index of the next empty place
  }


  // Демонстрация current: не выполняется до Length, а только до current
  public string YoungestName()
  {
    Customer theBest = arrCust[0];
    for (int i = 1; i < current; i++)
      if (arrCust[i].GetAge() < theBest.GetAge())
        theBest = arrCust[i];

    return theBest.GetName();
  }
}
```

### Программа2: То, что было запрошено в внешнем вопросе

```csharp
// Это внешняя версия, соответствующая формулировке вопроса
public string Bomba(Store s, int num)
{
    var res = s.GetArrCust()[num];
    if (res == null)
        return "no";

    return res.GetTelNum();
}
```

Вот именно здесь заключалась разница: вопрос требовал выполнения внешней операции по индексу, но важно было продемонстрировать шаблон `current`.

## Ключевой момент, который важно помнить:

`current` указывает на первый пустой элемент.
Из этого следует два правила:

1. Вставка: `arrCust[current++] = customer;`
2. Поиск/Максимум/Минимум: Итерируются только до `i < current`, а не до `arrCust.Length`

Таким образом, мы избегаем доступа к пустому участку массива и ошибок `NullReferenceException`.

## Точные ссылки на видео

- [Начало темы массивов объектов в уроке](https://youtu.be/ad6T_nmrWHg?t=275)
- [Пример простого цикла, предполагающего отсутствие null-значений](https://youtu.be/ad6T_nmrWHg?t=541)
- [Объяснение, что такое null в массиве объектов](https://youtu.be/ad6T_nmrWHg?t=560)
- [Почему в C# нет проверок на null?](https://youtu.be/ad6T_nmrWHg?t=688)
- [При условии, что массив заполнен: цикл `foreach` работает корректно](https://youtu.be/ad6T_nmrWHg?t=730)
- [`foreach` против `for`, когда индекс не нужен](https://youtu.be/ad6T_nmrWHg?t=809)
- [Lambda/MaxBy и выделение, что это запрещено для создания новых объектов](https://youtu.be/ad6T_nmrWHg?t=987)
- [Переход к версиям с проверкой на null](https://youtu.be/ad6T_nmrWHg?t=1116)
- [Синтаксис `is not null` в данном контексте](https://youtu.be/ad6T_nmrWHg?t=1542)
- [Переход к примеру Store и обсуждение текущего значения](https://youtu.be/ad6T_nmrWHg?t=5330)
- [Определение: current указывает на первый пустой элемент массива](https://youtu.be/ad6T_nmrWHg?t=5598)
- [Вставка в массив с использованием `arr[current++]`]](https://youtu.be/ad6T_nmrWHg?t=5702)
- [Внешняя функция (Program2/Bomba) и что она на самом деле требует](https://youtu.be/ad6T_nmrWHg?t=5911)
- [Почему в примере `current` цикл выполняется до `current`, а не до конца массива](https://youtu.be/ad6T_nmrWHg?t=6102)
- [Явное выражение: Хитрость заключается в проверке только до current](https://youtu.be/ad6T_nmrWHg?t=6122)
- [Ваш итог: то, что вы хотели продемонстрировать, это цикл до current](https://youtu.be/ad6T_nmrWHg?t=6580)

[Следующая глава — 11.2в. Массивы объектов, null и static]({{ '/cs3e/ru/Objects_02c_12.2.26/' | relative_url }}){: data-sequence-nav="next"}
