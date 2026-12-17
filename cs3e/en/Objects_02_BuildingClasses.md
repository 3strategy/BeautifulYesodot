---
layout: page
full-width: true
title: "11.2. Building classes"
lang: en
translation_of: /cs3e/Objects_02_BuildingClasses/
---

{: .box-note}
Build a Student class, create two students and test which changes affect each instance.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

[11.1. Why use objects?](/cs3e/en/Objects_01_WhyWhatPrinciples/){: data-sequence-nav="prev"}

<details markdown="1"><summary>Compare methods with a C# property</summary>

Try the [object lab](/labs/object-lab/#gs) and expand the `gs` snippet by pressing Tab twice. If the class exposes a public `Name` property with a getter and setter, the caller can read and write it like this.

{% code_diff %}
-animal.SetName("Nuri");
+animal.Name = "Nuri";
-Console.WriteLine(animal.GetName());
+Console.WriteLine(animal.Name);
{% endcode_diff %}

</details>

## Class structure {#id-class-structure}

Place `Student` in `Student.cs` in your console project. Read the class once to locate the stored data, then trace the constructors and methods.

```csharp
public class Student
{
    private string name;
    private int age;
    private int id;

    public Student(string name, int age, int id)
    {
        this.name = name;
        this.age = age;
        this.id = id;
    }

    public Student() : this("Unknown", 0, 0) { }

    public Student(Student other) : this(other.name, other.age, other.id) { }

    public string GetName() { return name; }
    public int GetAge() { return age; }
    public int GetId() { return id; }

    public void SetName(string value) { name = value; }
    public void SetAge(int value)
    {
        if (value >= 0)
            age = value;
    }

    public void AddOneYear() { age++; }
}
```

### Fields and local variables {#id-fields-vs-vars}

`age` remains part of the student between calls. The parameter `value` exists only during one call to `SetAge`. In the first constructor, `this.name` refers to the field and `name` refers to the parameter.

### Access modifiers {#id-access-modifiers}

A `private` field is accessible inside its class. A `public` method lets calling code ask for a change. Try passing −1 to `SetAge`. Why does the previous age survive? Can the first constructor still accept a negative age? Change it to use the same check.

## Constructors {#id-constructor}

A constructor has the class name and no return type. C# chooses among these three constructors by the arguments you supply. The parameterless and copy constructors use `: this(...)` to call the first constructor.

### Create instances with new {#id-new}

In `Main`, create an original, a copy and a second reference to the original.

```csharp
Student first = new Student("Noa", 16, 101);
Student copy = new Student(first);
Student same = first;
same.AddOneYear();
Console.WriteLine(first.GetAge());
Console.WriteLine(copy.GetAge());
```

### Call a method {#id-using-objects}

The object before the dot receives the call. `same.AddOneYear()` changes the original. The copy still holds 16. Try `copy.SetName("Ari")` and print both names.

## January 29 lesson {#id_zoom26_1_29}

[Compare instance methods with methods in Program](https://youtu.be/OvwFDcvC8Rk?t=1361). An instance method can use `this`. A static helper can receive the object as a parameter.

```csharp
static void PrintStudent(Student student)
{
    Console.WriteLine($"{student.GetName()} is {student.GetAge()}");
}
```

Call `PrintStudent(first)` and `PrintStudent(copy)`. Then [practice writing calls to Time](/cs3e/en/Ex/Ex11.2time_class_exercise_1_2/).

[11.2b. Arrays of objects](/cs3e/en/Objects_02b_Arrays/){: data-sequence-nav="next"}
