---
layout: page
title: 11.2в. Массивы объектов, null и static
subtitle: Массив покупателей, счётчик current и статическое поле
lang: ru
translation_of: /cs3e/Objects_02c_12.2.26/
---

{: .box-note}
Вы проследите, как магазин хранит покупателей в массиве, что означает null и как удаление покупателя меняет число занятых ячеек.

[Предыдущая глава — 11.2б. Массивы объектов и циклы]({{ '/cs3e/ru/Objects_02b_Arrays/' | relative_url }}){: data-sequence-nav="prev"}

## Краткое изложение урока (12.2.26)

[Вспомните предыдущую тему](https://youtu.be/9YJ5iEMb28w?t=5): как найти лучший объект, начиная с первого элемента [в полностью заполненном массиве](https://youtu.be/9YJ5iEMb28w?t=22), и как изменить алгоритм, [если встречаются пустые ячейки](https://youtu.be/9YJ5iEMb28w?t=67). Для решения экзаменационных задач используйте явный цикл. На записи разбирается, [почему здесь не используют метод MaxBy с лямбда-выражением](https://youtu.be/9YJ5iEMb28w?t=112).

В магазине Store поле current [хранит индекс первой свободной ячейки](https://youtu.be/9YJ5iEMb28w?t=192). Сначала запишите туда нового покупателя и только потом [увеличьте current](https://youtu.be/9YJ5iEMb28w?t=222). Когда занятые ячейки идут подряд с начала массива, current одновременно показывает число покупателей и [индекс для следующей записи](https://youtu.be/9YJ5iEMb28w?t=347).

Что делать, если покупатель удалён [из середины массива](https://youtu.be/9YJ5iEMb28w?t=463)? Сдвиньте последующие записи влево, чтобы сохранить [непрерывный ряд покупателей](https://youtu.be/9YJ5iEMb28w?t=852). Следите за границей current − 1, чтобы [не выйти за пределы занятой части](https://youtu.be/9YJ5iEMb28w?t=947), и [запишите null в освободившуюся ячейку](https://youtu.be/9YJ5iEMb28w?t=1020).

В экзаменационном условии явно проверьте, требуется ли именно [удаление со сдвигом](https://youtu.be/9YJ5iEMb28w?t=1145). Этот пример помогает понять смысл current и [увидеть работу алгоритма](https://youtu.be/9YJ5iEMb28w?t=1268).

<details markdown="1"><summary>Код <code>RemoveCust</code> </summary>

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

internal class Store
{
  private Customer[] arrCust new Customer[100]; // Лучше
  private int current; // Хранит индекс первого пустого элемента

  public Store()
  {
    //arrCust = new Customer[100]; // = Инициализация, показанная на уроке
    current = 0;
  }

  public void AddCus(Customer customer)
  {
    //arrCust[current++] = customer; // short version as was on 5.2 lesson
    arrCust[current] = customer; // current is the index of the first empty cell
                                 // current is also the number of customers
    current++; // current is the index of the next empty place
  }

  public Customer RemoveCust(int ind)
  {
    if (ind >= current || ind < 0)
      return null;
    
      Customer customer = arrCust[ind];
    //0 1 2  (current == 3 take for example a full array of Length 3 to detect and avoid index out of range situation)
    //A B C  
    for (int i = ind; i < current - 1; i++) // Исключение "index out of range": всегда нужно быть осторожным
      arrCust[i] = arrCust[i + 1];
    // B C C (after the loop ends)

    arrCust[current - 1] = null; 
    // B C null

    current--;
    return customer;
  }
```

</details>

В задаче 3 [из контрольной](/cs3e/tests/Test10.2.26) метод Interesting ищет товар с учётом условия price >= 10. [Обычный поиск минимума](https://youtu.be/9YJ5iEMb28w?t=1455) от первого элемента не подходит. [Посмотрите формулировку](https://youtu.be/9YJ5iEMb28w?t=2263): цена не ниже 10 вовсе не обязана равняться 10. Начните с lowP = null и обновите его для первого подходящего товара [без обращения к пустой ссылке](https://youtu.be/9YJ5iEMb28w?t=2319). Вынесите проверку цены наружу, чтобы [не повторять её дважды](https://youtu.be/9YJ5iEMb28w?t=2439). Сравните [разбор в классе](https://youtu.be/9YJ5iEMb28w?t=2544) и [обновлённое решение](/cs3e/tests/testSol).

```csharp
public static string Interesting(Product[] arr)
{
  Product lowP = null;
  foreach (Product p in arr)
  {
    if (p.GetPrice() >= 10)
      if (lowP == null || p.GetPrice() < lowP.GetPrice())
        lowP = p;
  }

  return lowP.GetName();
}
```

[Открытый файл в редакторе](https://youtu.be/9YJ5iEMb28w?t=3389) может ещё не входить в проект. В Solution Explorer [щёлкните по проекту правой кнопкой](https://youtu.be/9YJ5iEMb28w?t=3448), выберите [Add](https://youtu.be/9YJ5iEMb28w?t=3451), затем [Existing Item](https://youtu.be/9YJ5iEMb28w?t=3457).

Если программа запускается в Visual Studio, но не проходит тест, [прочитайте сообщение](https://youtu.be/9YJ5iEMb28w?t=2665). В этом случае тест ожидал GetDay, а в программе стояло Getday. [Регистр букв имеет значение](https://youtu.be/9YJ5iEMb28w?t=2706). Сравните [соглашения об именах в C# и Java](https://youtu.be/9YJ5iEMb28w?t=2777). Фрагмент gs помогает одинаково записывать имена методов и [проходить проверки CodeClassroom](https://youtu.be/9YJ5iEMb28w?t=2796).

Сравните [шаблоны prop и propfull](https://youtu.be/9YJ5iEMb28w?t=2861). Присваивание свойству вызывает [сеттер](https://youtu.be/9YJ5iEMb28w?t=2947). Полная запись свойства позволяет [позже добавить проверку значения](https://youtu.be/9YJ5iEMb28w?t=3108). [Разберите различие между field и property](https://youtu.be/9YJ5iEMb28w?t=3144); для экзамена также потренируйтесь писать [явные методы доступа](https://youtu.be/9YJ5iEMb28w?t=3217).

<details markdown="1"><summary>Для педагогической ясности: почему все равно преподают код в стиле Java?</summary>

- Это обеспечивает "единый язык" для преподавателей, которые преподают как C#, так и Java.
- Это предотвращает путаницу между приватным полем и внешним доступом на ранней стадии.
- Важно, чтобы была долгая пауза перед тем, как преподавать ученикам истину о C#, чтобы сформировать первоначальные знания, необходимые для дальнейшего обучения.

</details>

В этом примере нас интересует [статическое поле](https://youtu.be/9YJ5iEMb28w?t=3558). Найдите [объявление nextAccountNumber](https://youtu.be/9YJ5iEMb28w?t=3571). Значение принадлежит [классу в целом](https://youtu.be/9YJ5iEMb28w?t=3600). Счета получают номера 1000, 1001, 1002, поскольку [используют один счётчик](https://youtu.be/9YJ5iEMb28w?t=3899). Поле доступно ещё до создания экземпляра: [обратитесь к нему по имени класса](https://youtu.be/9YJ5iEMb28w?t=4045).

Для доступа к статическому члену из другого класса используйте ClassName.Member. [Попробуйте оба варианта](https://youtu.be/9YJ5iEMb28w?t=4258) и посмотрите, почему компилятор отклоняет [обращение через экземпляр](https://youtu.be/9YJ5iEMb28w?t=4283). Знакомый пример [статического свойства — Console.ForegroundColor](https://youtu.be/9YJ5iEMb28w?t=5714).

Почему в объявлении Main пишут static? [Проследите объяснение по шагам](https://youtu.be/9YJ5iEMb28w?t=4401). Main служит [точкой входа](https://youtu.be/9YJ5iEMb28w?t=4436): для вызова не нужен экземпляр Program. Чтобы вызвать из Main обычный метод экземпляра, [сначала создайте объект](https://youtu.be/9YJ5iEMb28w?t=4468). Метод Main может находиться в другом классе: в этом примере оставьте [одну точку входа в проекте](https://youtu.be/9YJ5iEMb28w?t=4882).



<details markdown="1"><summary>Краткое изложение для студентов Java: Разница, подчеркнутая на уроке</summary>

На уроке было подчеркнуто, что в C# статические переменные обращаются через имя класса, а в Java иногда можно обращаться через ссылку на объект (хотя это не рекомендуется с точки зрения стиля).

```csharp
// C#
// obj.StaticProp = 1; // Неправильно
MyType.StaticProp = 1; // Оптимизация
```

```java
// Java
obj.staticField = 1;      // Компилируется, но не рекомендуется
MyType.staticField = 1;   // Рекомендуемая форма
```

С точки зрения преподавания: стоит продолжать настаивать в классе на `ClassName.Member` и в Java, чтобы сохранить логическую последовательность с понятием `static`.

</details>

## Создание проекта тестирования - пример {#idNunitTest}

<details markdown="1"><summary>Расширение (вне учебной программы): когда это не требуется<code>Main</code>, и когда это обязательно. Мы создали проект библиотеки и проект тестирования.</summary>

Объяснение `static Main` расширено здесь для демонстрации практического применения. Это отклонение от основной темы, но очень важно для преподавателей.

1. Добавьте [Class Library в то же решение](https://youtu.be/9YJ5iEMb28w?t=4713). Этот проект создаёт DLL и не требует точки входа.
2. Создайте [тестовый проект NUnit](https://youtu.be/9YJ5iEMb28w?t=4932). В нём [не требуется собственный Main](https://youtu.be/9YJ5iEMb28w?t=4947).
3. Подключите проект с проверяемым кодом через [Add Project Reference](https://youtu.be/9YJ5iEMb28w?t=5020).
4. В исполняемом проекте (.exe) должна быть [точка входа](https://youtu.be/9YJ5iEMb28w?t=5477).
5. Откройте нужную папку в Проводнике, введите cmd в адресной строке и [запустите программу из командной строки](https://youtu.be/9YJ5iEMb28w?t=5409).
6. Передайте аргументы при запуске и [прочитайте их в Main через args](https://youtu.be/9YJ5iEMb28w?t=5483).

</details>

[Следующая глава — 11.3. Поручайте действия объекту]({{ '/cs3e/ru/Objects_03_DontAskTell/' | relative_url }}){: data-sequence-nav="next"}
