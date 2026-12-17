---
layout: page-to-print
title: "Java object reference"
lang: en
translation_of: /cs3e/Objects_02_IntermediarySummaryJava/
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

```java
class Student
{

    private int age;
    private String name;

    public Student(String name, int stAge)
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

    public String getName()
    {
        return name;
    }

    public int getAge()
    {
        return age;
    }
}
```

## Search an array of references

```java
public class Main
{
    public static void main(String[] args)
    {
        Student[] students = new Student[3];
        students[0] = new Student("Dana", 17);
        students[1] = new Student();
        students[2] = new Student(students[0]);
        Student oldest = findOldest(students);
        if (oldest != null)
            System.out.println(oldest.getName());
    }

    public static Student findOldest(Student[] students)
    {
        Student best = null;
        for (Student student : students)
        {
            if (student != null &&
                (best == null || student.getAge() > best.getAge()))
                best = student;
        }
        return best;
    }
}
```

A strict comparison keeps the first student in a tie. Try an empty array, then one containing only `null`. Why does the caller check the returned reference before reading the name?

[C# object reference](/cs3e/en/Objects_02_IntermediarySummary/)

[11.2b. Arrays of objects](/cs3e/en/Objects_02b_Arrays/)
