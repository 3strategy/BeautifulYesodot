---
layout: page
title: "11.2b. Arrays of objects"
lang: en
translation_of: /cs3e/Objects_02b_Arrays/
---

{: .box-note}
Keep track of the occupied part of a customer array and find the youngest customer without reading empty cells.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

[11.2. Building classes](/cs3e/en/Objects_02_BuildingClasses/){: data-sequence-nav="prev"}

## Allocate the array

```csharp
Customer[] customers = new Customer[100];
Customer first = new Customer("Maya", "0501234567");
first.SetAge(20);
customers[0] = first;
```

The array contains 100 slots for references. Only slot zero points to a customer. What happens if you call `customers[1].GetName()` now?

## Keep the occupied slots together

Download [Customer.cs](/cs3e/Ex/Customer.cs.txt), [Store.cs](/cs3e/Ex/Store.cs.txt) and [Program2.cs](/cs3e/Ex/Program2.cs.txt). Save them with the `.cs` extension. Use a single `Main` in the project.

The store starts with `current = 0`. After adding three customers, indices 0, 1 and 2 are occupied. Index 3 is the next free slot. The following version checks for a full store and rejects empty references.

```csharp
private Customer[] arrCust = new Customer[100];
private int current = 0;

public bool TryAdd(Customer customer)
{
    if (customer == null || current == arrCust.Length)
        return false;
    arrCust[current++] = customer;
    return true;
}
```

[Trace the insertion](https://youtu.be/ad6T_nmrWHg?t=5702). The expression `current++` uses the old index for the assignment and increases the counter by one.

## Find the youngest customer

```csharp
public string YoungestName()
{
    if (current == 0)
        return "No customers";

    Customer best = arrCust[0];
    for (int i = 1; i < current; i++)
        if (arrCust[i].GetAge() < best.GetAge())
            best = arrCust[i];
    return best.GetName();
}
```

Trace ages 20, 16, 18 and 16. Which customer wins a tie? [Explain the stopping condition](https://youtu.be/ad6T_nmrWHg?t=6102) and try an empty store.

## Look up one slot

The [exam walkthrough](https://youtu.be/ad6T_nmrWHg?t=5911) asks for a phone number at a given index. In `Program2`, `Bomba` reads `s.GetArrCust()[num]` and returns `"no"` for an empty slot. It assumes the index is valid. How would you check the bounds first?

[Review C# syntax](/cs3e/en/Objects_02_IntermediarySummary/) · [Review Java syntax](/cs3e/en/Objects_02_IntermediarySummaryJava/)

[11.2c. Arrays, null and static](/cs3e/en/Objects_02c_12.2.26/){: data-sequence-nav="next"}
