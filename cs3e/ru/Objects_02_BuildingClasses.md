---
layout: page
title: 11.2. Описываем класс и создаём объекты
subtitle: Поля, методы, конструкторы и создание экземпляров
lang: ru
full-width: true
translation_of: /cs3e/Objects_02_BuildingClasses/
---

{: .box-note .object-lab-note}
В [лаборатории объектов]({{ '/labs/object-lab/' | relative_url }}#gs) вы допишете методы, попробуете фрагмент `gs` (дважды нажмите Tab) и проследите изменение полей объектов. Затем сравните методы доступа со свойствами C# и моделями данных в Taba.

[Предыдущая глава — 11.1. Зачем нужны объекты?]({{ '/cs3e/ru/Objects_01_WhyWhatPrinciples/' | relative_url }}){: data-sequence-nav="prev"}

{% if site.lesson_player.published contains 'yesodot/objects' %}
Вернитесь к [примеру с Даной и Ноамом]({{ '/cs3e/ru/Objects_01_WhyWhatPrinciples/' | relative_url }}#student-objects).
{% endif %}

<details markdown="1"><summary>После практики gs: как меняется вызов при переходе к свойству?</summary>

Методы `GetName` и `SetName` представляют собой интерфейс в виде методов. При реализации с использованием свойства C# под названием `Name`, используются операции чтения и присваивания для свойства. Перед изменением значений свойства необходимо также изменить определение класса, как вы будете практиковать в лаборатории.

{% code_diff %}
-animal.SetName("Нури");
+animal.Name = "Нури";
-Console.WriteLine(animal.GetName());
+Console.WriteLine(animal.Name);
{% endcode_diff %}

</details>

## Создание классов

### Базовая структура класса {#id-class-structure}

```csharp
public class Student
{
    // Характеристики
    private string name;

    // Действия
    public string GetName()
    {
        return name;
    }
}
```

### Поля и локальные переменные {#id-fields-vs-vars}

{: .box-note}

- Локальная переменная нужна во время выполнения метода.
- Поле хранит часть состояния объекта, пока объект существует.

### Права доступа {#id-access-modifiers}

{: .table-en}

| Разрешение         | Что она означает              |
| ------------- | ------------------- |
| private       | Доступен только внутри класса |
| public        | Доступно из любого места       |

## Конструктор {#id-constructor}

> **При создании экземпляра конструктор:**
>
> - вызывается для нового объекта
> - задаёт начальные значения его полей
> - объявляется без типа возвращаемого значения
{: .box-note #id-constructor}

```csharp
public Student(string n, string id)
{
    name = n;
    idNum = id;
}
```

**Обычно это изучают следующим образом:**

```csharp
public Student(string name, string id)
{
    this.name = name; // Это наш объект this
    this.id = id; // Необходимо, когда параметр совпадает с свойством this
}
```

### Создание объекта – new {#id-new}

```csharp
Student s1 = new Student("Dana", "123");
// Затем вызывается метод `new`, чтобы создать объект, используя слово `using`
```

**Этапы построения:**

1. Выделение памяти
1. Инициализация свойств
1. Выражение new возвращает ссылку на созданный объект.

```csharp
public class Student
{
    // Характеристики
    private string name;

    // Действия
    public string GetName()
    {
        return name;
    }
}
```

<details open markdown="1"><summary>Класс, представленный почти так, как на уроке</summary>

```csharp
public class Student
{
  private int id;

  private string name;

  private int age;

  public Student()
  {

  }
  //  //Конструктор, копирующий
  public Student(Student other)
  {
    this.id = other.id;
    name = other.name;
    age = other.age;
  }

  public Student(int ageee, string nameeee)
    : this(ageee, nameeee, 110)
  {
    Console.WriteLine("Invented ID");
  }
  public Student(int age, string name, int id = 110)
  {
    this.age = age;
    this.name = name;
    this.id = id;
  }

  public int GetAge()
  {
    return age;
  }
  public void SetAge(int value)
  {
    age = value;
  }
  public string GetName()
  {
    return name;
  }
  public void SetName(string value)
  {
    name = value;
  }
  public int GetId()
  {
    return id;
  }
  public void SetId(int value)
  {
    id = value;
  }

  public void AddOneYear()
  {
    age++;
  }
}


```

</details>

## Работа с объектами

### Работа с объектами {#id-using-objects}

> **Чтобы использовать объект:**
>
> 1. Определяем переменную типа класса  
> 2. Создаём объект с помощью `new`  
> 3. Выполняют операции  
{: .box-note}

### Полный пример {#id-full-example}

```csharp
Student s = new Student("Noam", "456");
s.SetMath(90);
Console.WriteLine(s.ComputeAverage());
```

## Этапы написания и термины в экзаменах

**Название класса:**

```csharp
public class Student
```

**Поля**

```csharp
    private string name;
    private int id;
    private int age;
```

**Конструктор**

```csharp
public Student(string name, string id)
{
    this.name = name; // Это наш объект this
    this.id = id;
}
```

**Методы чтения и изменения значений**

```csharp
public int GetId()
{
    return id;
}

public string GetName() => name; // Функция в сокращенной форме записи
```

---

## Важные моменты из урока 29/1 {#id_zoom26_1_29}

- [Открытие](https://youtu.be/OvwFDcvC8Rk?t=0)мы повторили назначение класса, абстракцию и инкапсуляцию. Поля объявлены как `private`, а доступ извне предоставляют методы.
- [Пример класса Student](https://youtu.be/OvwFDcvC8Rk?t=41): (`GetName`, `SetName`), как мы видели ранее, это позволяет быстро сделать всё это [С использованием сокращения gs](https://youtu.be/OvwFDcvC8Rk?t=1890).
- [Конструкторы](https://youtu.be/OvwFDcvC8Rk?t=47): `new` создает объект и вызывает конструктор; конструктор по умолчанию существует, если нет других конструкторов; когда вы определяете конструктор с параметрами, необходимо также определить пустой конструктор, если вы хотите разрешить создание без параметров.
- [`this` и цепочка конструкторов](https://youtu.be/OvwFDcvC8Rk?t=866): Различие между параметром и свойством, а также использование `(...) this :` для предотвращения дублирования кода и передачи ответственности в централизованный конструктор (также можно использовать Setters для выполнения валидации).
- [Конструктор копирования](https://youtu.be/OvwFDcvC8Rk?t=134): Получение объекта типа Student и копирование значений для создания нового объекта (не просто копирование ссылки), включая обсуждение, когда клонирование имеет смысл.
- [Рекомендуемый порядок записи](https://youtu.be/OvwFDcvC8Rk?t=684): Свойства ⟵ Конструкторы ⟵ Методы получения/установки ⟵ Другие методы.
- [Повторное использование кода](https://youtu.be/OvwFDcvC8Rk?t=1361): В примере Point в задаче 11y2 мы показали, что лучше использовать существующий метод (`Distance`), чем вычислять его заново.
- [Использование IntelliSense](https://youtu.be/OvwFDcvC8Rk?t=218): Чтобы увидеть доступные методы класса и узнать, что они делают, нужно ввести точку после имени объекта.
- [Внутренний метод против внешнего метода](https://youtu.be/OvwFDcvC8Rk?t=1361): Внутренняя находится внутри класса и работает с объектом `this`; внешняя находится вне класса и вызывает объект, находящийся перед этой точкой, извне. Правило для начинающих: внешняя - `public static`, внутренняя - `public` без `static` (расширение о `static` отложено на следующий урок).
- [Переход к примеру Test и DateTime](https://youtu.be/OvwFDcvC8Rk?t=3832)Методы `Add` и `AddDays` возвращают новое значение DateTime. Сохраните результат в `d`: само присваивание меняет только эту переменную. Значение даты, ранее сохранённое в объекте `t2`, останется прежним.
  <details markdown="1"><summary>Класс Test, представленный на уроке</summary>

  ```csharp
  public class Program
  {
    // Внешняя функция
    public static void Hizonit7()
    {

      Student s1 = new Student(); // 0 NO NAME
      Student s2 = new Student(s1); //Использует конструктор копирования
      Student s3 = new Student(5, "Name");

      Test t1 = new Test();
      Test t2 = new Test(t1.GetTestDate().Add(new TimeSpan(2, 30, 0, 0)));
      DateTime d = t2.GetTestDate();

      //  Вызов внутреннего метода, определенного в классе, с использованием типа DateTime
      // d на объекте
      d = d.AddDays(1); // t2 добавляет день. Не влияет на дату внутри
      // `d` без присваивания также не повлияет на
      // Для присваивания значения d - метод вернёт новый объект, поэтому требуется присваивание, которое приводит к...
      // Новый адрес, выделенный в памяти при создании нового объекта
      // t2 не окажет никакого влияния на дату экзамена, указанную в свойстве
      // Как метод, возвращающий объект AddDays, который получается из определения...
    }
  }
  public class Test
  {

    private DateTime testDate;

    public Test()
      : this(DateTime.Now)
    {
    }

    public Test(DateTime testDate)
    {
      this.testDate = testDate;
    }

    public DateTime GetTestDate()
    {
      return testDate;
    }
    public void SetTestDate(DateTime value)
    {
      testDate = value;
    }


  }
  ```

  </details>
- Мы снова использовали **технику добавления существующего класса:** добавление класса, который был скачан в Visual Studio через Add > Existing Item.
- Задание 11y2 — Мы практиковали добавление внутренних и внешних операций.

[Следующая глава — 11.2б. Массивы объектов и циклы]({{ '/cs3e/ru/Objects_02b_Arrays/' | relative_url }}){: data-sequence-nav="next"}
