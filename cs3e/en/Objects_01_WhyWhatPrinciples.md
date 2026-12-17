---
layout: page
title: "11.1. Why use objects?"
lang: en
translation_of: /cs3e/Objects_01_WhyWhatPrinciples/
---

{: .box-note}
Use a student record to distinguish a class from an object and explain which parts of an object other code should see.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

[10. Two-dimensional arrays](/cs3e/en/Chapter10/){: data-sequence-nav="prev"}

## Why group data and actions? {#id-why-procedural}

Suppose you keep names in one array and ages in another. If you sort only the names, the ages now belong to the wrong people. A `Student` object keeps each name together with its age. You can then sort whole students.

### Identify the objects {#id-human-thinking}

Read “A student borrows a book from the library.” The nouns suggest possible objects. The verb suggests an operation. Which object can check whether the book is already on loan?

## What is an object? {#id-object-definition}

An object is a particular instance of a type. Two students can share the same name and age and still be different people.

### State and behavior {#id-state-behavior}

**State** is the data the object holds now. **Behavior** consists of the operations it can perform. A bucket might hold 3 liters and have a capacity of 5. If you ask it to take another 4 liters, how much room is left?

```csharp
Bucket b = new Bucket(5, "blue");
b.Fill(3);
b.Fill(4);
Console.WriteLine(b.GetCurrentAmount());
```

Try this with the [class files](/cs3e/en/ClassesAndDownloads/). Inspect `Fill` to see how it limits the amount.

### Abstraction {#id-abstraction}

To use `Fill`, you need to know its input and effect. You can write a program that uses it before reading the code inside it. That small public interface lets you focus on your task.

### Encapsulation {#id-encapsulation}

If any caller could assign a negative amount directly, the bucket could enter an impossible state. Private fields let the class control changes. Its methods can enforce the rule that the amount stays between zero and capacity.

## Class and instance {#id-class}

The class declares the fields and methods shared by a type. Each call to `new` creates an instance with its own instance fields.

### One class, two objects {#id-instance}

```csharp
Bucket a = new Bucket(5, "red");
Bucket b = new Bucket(5, "blue");
Bucket c = a;
c.Fill(2);
Console.WriteLine(a.GetCurrentAmount());
Console.WriteLine(b.GetCurrentAmount());
```

Draw one box per object and an arrow from each variable. Only two boxes are needed. Both `a` and `c` point to the red bucket, so the program prints 2 and then 0.

## Follow two students in memory {#student-objects}

{% if site.lesson_player.published contains 'yesodot/objects' %}
{% include lesson-player.html id="yesodot/objects" lang=page.lang %}
{% endif %}

[Practice with Bucket and Point](/cs3e/en/Ex/Ex11y1UsingOurClasses/) · [Trace objects in memory](/cs3e/en/objects-array-challenge/)

[11.2. Building classes](/cs3e/en/Objects_02_BuildingClasses/){: data-sequence-nav="next"}
