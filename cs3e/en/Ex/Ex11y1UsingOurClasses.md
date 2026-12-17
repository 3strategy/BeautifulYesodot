---
layout: page
title: "11y1. Using existing classes"
lang: en
translation_of: /cs3e/Ex/Ex11y1UsingOurClasses/
---

{: .box-note}
Use existing methods to transfer water between buckets and calculate distances between points.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

[Download and add the class files](/cs3e/en/ClassesAndDownloads/) before opening assignment 11y1 in [CodeClassroom](https://codeclassroom.io).

## Bucket

```csharp
Bucket first = new Bucket(7, "first");
Bucket second = new Bucket(4, "second");
first.Fill(7);
first.PourInto(second);
Console.WriteLine(first);
Console.WriteLine(second);
```

Predict both amounts. Check them with `GetCurrentAmount()`. The constructor creates an empty bucket and `GetCapacity()` returns its limit. Pass nonnegative amounts to `Fill` and `Empty`. The amount stays within the bucket’s limits. `EmptyAll()` removes everything and `IsEmpty()` tests whether anything remains.

### 1. Largest and smallest

Create `first` and `second` with capacity 100 each. Read three amounts. Put the largest in the first bucket and the smallest in the second. Print both buckets. Extend the program to ask again for amounts above 100. Can you also print the three inputs in ascending order?

### 2. One liter at a time

Read a capacity and an initial amount. Fill the bucket, then remove one liter per step until it is empty. Print the state after every step.

### 3. Fill or empty

Read a capacity and create a bucket. Ask the user to choose an operation and enter an amount. Perform it, then repeat until the bucket is empty or full. Print its final state. Why must the first operation happen before the stopping test?

### 4. Divide seven liters

Start with a full 7-liter bucket and empty 4-liter and 3-liter buckets. Use `PourInto` to finish with 2, 2 and 3 liters. After each pour, check that the total is still seven.

### 5. Drain the flooded room

Represent the room as a full bucket called `roomB`. Read its water volume and the positive capacities of two magic buckets.

- Only an empty `inB` can collect water from the room.
- Only `outB` can go outside and empty itself. It receives water from `inB`.

Use a `while` loop and `PourInto` to transfer the water. Keep going until the room and both buckets are empty. Test a room containing 25 liters with capacities 7 and 4. Account for the last partial load.

## 6. Points and rectangles

`new Point()` creates the origin. `new Point(x, y)` takes two `double` coordinates. Use `GetX()`, `GetY()`, `SetX` and `SetY` to read and change them.

1. Create `p1` at the origin and `p2` from user input.
2. Print each point and the result of `Quadrant()`. Check how the class treats points on an axis.
3. Print `p1.Distance(p2)` and the midpoint `p1.Middle(p2)`.
4. Swap the x-coordinates using a temporary variable. Print the two points again.
5. Treat the points as opposite corners of an axis-aligned rectangle. Use absolute coordinate differences to calculate the side lengths, perimeter and area.

[Objects in memory](/cs3e/en/objects-array-challenge/)
