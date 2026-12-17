---
layout: page-to-print
title: "C# object reference"
lang: en
translation_of: /cs3e/Objects_02_IntermediarySummary/
---

{: .box-note}
Trace three constructors and find the oldest student, skipping empty slots.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

## Student class

```csharp
public class Student
{

    private int age;
    private string name;

    public Student(string name, int stAge)
    {
        this.name = name;
        age = stAge;
    }

    public Student()
    {
        name = "no name";
        this.age = 0;
    }

    public Student(Student other)
    {
        name = other.name;
        age = other.age;
    }

    public string GetName()
    {
        return name;
    }

    public int GetAge()
    {
        return age;
    }
}
```

## Search an array of references

```csharp
public class Program
{
    public static void Main()
    {
        Student[] students = new Student[3];
        students[0] = new Student("Dana", 17);
        students[1] = new Student();
        students[2] = new Student(students[0]);
        Student oldest = FindOldest(students);
        if (oldest != null)
            System.Console.WriteLine(oldest.GetName());
    }

    public static Student FindOldest(Student[] students)
    {
        Student best = null;
        foreach (Student student in students)
        {
            if (student != null &&
                (best == null || student.GetAge() > best.GetAge()))
                best = student;
        }
        return best;
    }
}
```

A strict comparison keeps the first student in a tie. Try an empty array, then one containing only `null`. Why does the caller check the returned reference before reading the name?

[Java object reference](/cs3e/en/Objects_02_IntermediarySummaryJava/)

[11.2b. Arrays of objects](/cs3e/en/Objects_02b_Arrays/)
