---
layout: page-to-print
title: Справочник по объектам — Java
lang: ru
translation_of: /cs3e/Objects_02_IntermediarySummaryJava/
---

{: .box-note}
Эта страница является эквивалентом в Java для:[Краткое описание объектов в C#](/cs3e/ru/Objects_02_IntermediarySummary/).

```java
import java.util.Scanner;


class Student
{
    // Свойства, фактически это приватные поля
    private int age;
    private String name; // Как `string` в C#, но в Java пишут `String`

    // Конструктор, принимающий параметры
    public Student(String name, int stAge)
    {
        this.name = name; // `this.` is required here
        age = stAge; // `this.` is not required here
    }

    // Конструктор без параметров
    // Это конструктор.
    public Student()
    {
        name = "no name";
        this.age = 0; // `this.` is not required here
    }

    // Метод, реализующий операцию копирования (конструктор копирования)
    // constructor overloading
    public Student(Student other)
    {
        name = other.name;
        age = other.age; // `this.` is not required here
    }

    // Метод, возвращающий имя
    public String getName()
    {
        return name;
    }

    // Метод, возвращающий возраст
    public int getAge()
    {
        return age;
    }
}

public class Main
{
    public static void main(String[] args) // Точка входа, например, Main в C#
    {
        Scanner reader = new Scanner(System.in); // Обычный объект ввода, являющийся классом

        // Создание массива студентов
        Student[] students = new Student[3];

        // Инициализация с использованием конструктора с параметрами
        students[0] = new Student("Dana", 17);

        // Инициализация с помощью пустого конструктора
        students[1] = new Student();

        // Инициализация с использованием конструктора копирования
        students[2] = new Student(students[0]);

        // Вызов внешней функции возвращает имя самого старшего ученика
        String oldestName = maxStdName1(students);

        Point p1 = new Point(5, 3); // Инициализация точки
        Point p2 = new Point(2, 1);

        // Вызов внутреннего метода. Имя объекта, затем точка
        // В качестве параметра `p2` передается `p1`, и вызывается метод над объектом.
        System.out.println("Dist p1⟺p2 is: " + p1.distance(p2));

        reader.close();
    }
}
```

### Внешние операции

```java
  /**
   * Scans an array of students for the oldest.
   * Assumes the array contains no nulls.
   */
  public static Student maxStdNoNulls3(Student[] students)
  {
    Student maxSt = students[0];
    for (Student st : students) // Как и foreach в C#
      if (st.getAge() > maxSt.getAge())
        maxSt = st;

    return maxSt;
  }

  /**
   * פעולה חיצונית המקבלת מערך תלמידים ומחזירה את שם התלמיד המבוגר ביותר
   * + null checks
   */
  public static String maxStdName1(Student[] students)
  {
    Student maxSt = students[0];

    for (int i = 1; i < students.length; i++) // Как `Length` в C#, но в Java это `length`
    {
      // Проверка, что элемент массива не равен null
      if (students[i] != null)
      {
        // Также `maxSt` может быть `null`
        if (maxSt == null || students[i].getAge() > maxSt.getAge())
          maxSt = students[i];
      }
    }

    return maxSt.getName(); // NullPointerException ⟵ если все элементы пусты
  }

  /**
   * Scans an array of students for the oldest
   * + null checks
   * @param students A non-null array, but can contain nulls
   * @return The student whose age is maximal
   */
  public static Student maxStudent2(Student[] students)
  {
    Student maxSt = null;

    for (Student st : students) // Как и foreach в C#
    {
      // Пропуск пустых ячеек
      if (st != null &&
          (maxSt == null || st.getAge() > maxSt.getAge()))
        maxSt = st;
    }

    return maxSt;
  }
```
