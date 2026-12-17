---
layout: page
title: "11.2c. Arrays, null and static"
lang: en
translation_of: /cs3e/Objects_02c_12.2.26/
---

{: .box-note}
Find a minimum when some products do not qualify, then use a static counter to number bank accounts.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

[11.2b. Arrays of objects](/cs3e/en/Objects_02b_Arrays/){: data-sequence-nav="prev"}

## February 12 review

Find the cheapest product costing at least 10. The first product may cost less, so start with no candidate. [Trace the first qualifying product](https://youtu.be/9YJ5iEMb28w?t=2319).

```csharp
public static string Interesting(Product[] products)
{
    Product best = null;
    foreach (Product p in products)
    {
        if (p == null || p.GetPrice() < 10)
            continue;
        if (best == null || p.GetPrice() < best.GetPrice())
            best = p;
    }
    return best == null ? "No match" : best.GetName();
}
```

When `best == null` is true, `||` skips the second comparison. Try prices 4, 16, 12 and 8. Now try a list containing only 4 and 8. Which line handles the second case?

## Share one counter

```csharp
public class Account
{
    private static int nextAccountNumber = 1000;
    private int number;

    public Account()
    {
        number = nextAccountNumber++;
    }

    public int GetNumber() { return number; }
    public static int GetNextNumber() { return nextAccountNumber; }
}
```

[Create three accounts](https://youtu.be/9YJ5iEMb28w?t=3899). Their individual numbers are 1000, 1001 and 1002. Call `Account.GetNextNumber()` to read the shared counter. Predict the result if every account had its own counter.

## Check the project {#idNunitTest}

1. If a class is missing, use **Add → Existing Item** in Solution Explorer. [Opening a file](https://youtu.be/9YJ5iEMb28w?t=3389) alone may leave it outside the project.
2. [Check capitalization](https://youtu.be/9YJ5iEMb28w?t=2706). A test calling `GetDay` cannot call `Getday`.
3. [Compare properties and accessor methods](https://youtu.be/9YJ5iEMb28w?t=3144). Match the requested public interface.

<details markdown="1"><summary>Try a separate NUnit project</summary>

A console program needs an entry point. A class library can contain your classes without a `Main` method. Add a [class library](https://youtu.be/9YJ5iEMb28w?t=4713) and an [NUnit project](https://youtu.be/9YJ5iEMb28w?t=4932) to the solution. In the test project, use [Add Project Reference](https://youtu.be/9YJ5iEMb28w?t=5020) to select the library. Test that two consecutive accounts have consecutive numbers.

</details>

[11.3. Tell, Don’t Ask](/cs3e/en/Objects_03_DontAskTell/){: data-sequence-nav="next"}
