---
layout: page
title: "Review of Parts A and B"
lang: en
translation_of: /cs3e/ChapterGimelOpening/
---

{: .box-note}
Trace a loop by hand, extract a method and use an array to count how often each value appears.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

[C# Programming Fundamentals — Part C](/cs3e/en/)

## Conditions and remainders {#chapter3}

`x % 10` gives the last digit of a nonnegative integer. Combine comparisons with `&&` (both must hold) or `||` (at least one must hold).

```csharp
if (x >= 10 && x <= 99 && x % 2 == 0)
    Console.WriteLine("Even two-digit number");
```

Try 8, 10, 99 and 100. Which test rules out each rejected number?

## Counting loops {#chapter4}

```csharp
int sum = 0;
for (int i = 1; i <= 4; i++)
    sum += i;
Console.WriteLine(sum);
```

Write down `i` and `sum` after each addition. The running totals are 1, 3, 6 and 10. What changes if the loop stops before 4?

## While loops {#chapter5}

Use a `while` loop when the next step depends on the current value. For `n = 307`, the successive digits are 7, 0 and 3.

```csharp
int n = 307;
int reversed = 0;
while (n > 0)
{
    reversed = reversed * 10 + n % 10;
    n /= 10;
}
Console.WriteLine(reversed);
```

Integer division removes the digit you just processed. Trace 120 and explain why the result has only two digits.

## Nested loops {#chapter6}

```csharp
for (int row = 0; row < 3; row++)
{
    for (int col = 0; col < 4; col++)
        Console.Write($"({row},{col}) ");
    Console.WriteLine();
}
```

The inner loop starts again at zero for each row. Predict the last pair and the number of calls to `Write`.

## Methods {#chapter7}

A parameter names an input. The return type tells the caller what it receives. A `void` method performs an action without returning a value.

```csharp
static int CountEven(int[] values)
{
    int count = 0;
    foreach (int value in values)
        if (value % 2 == 0)
            count++;
    return count;
}
```

In `Main`, try `Console.WriteLine(CountEven(new int[] { 3, 6, 8 }));`. Why must `return` come after the loop?

## Strings {#chapter8}

`"cat"[0]` is the character `'c'`. The last valid index is `Length - 1`. Strings are immutable, so store the result of a change.

```csharp
string word = "Computer";
string prefix = word.Substring(0, 3);
Console.WriteLine(prefix.ToUpper());
Console.WriteLine(word);
```

## One-dimensional arrays {#chapter9}

An index can represent a category. Use six counters to record die rolls. Subtract one to map face 1 to index 0.

```csharp
int[] rolls = { 4, 2, 4, 6, 1, 4 };
int[] counts = new int[6];
foreach (int face in rolls)
    counts[face - 1]++;
for (int i = 0; i < counts.Length; i++)
    Console.WriteLine($"{i + 1} appeared {counts[i]} times");
```

{: .box-success}
Check your trace. The six counts should add up to the number of rolls. How could you keep separate counts for three players?

[10. Two-dimensional arrays](/cs3e/en/Chapter10/){: data-sequence-nav="next"}
