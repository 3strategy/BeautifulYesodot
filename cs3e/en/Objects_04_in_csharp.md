---
layout: page
title: "11.4. Fields and properties in C#"
lang: en
translation_of: /cs3e/Objects_04_in_csharp/
---

{: .box-note}
Distinguish a field from a C# property, then check which form an exercise expects.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

[11.3c. February 19 review](/cs3e/en/Objects_03c_19.2.26/){: data-sequence-nav="prev"}

## Where is the value stored? {#idea}

A field stores data. A property defines what happens when code reads or assigns a value. The Hebrew term **תכונות** in a school question can describe the data an object holds. Read the requested signatures to decide how callers should access it.

## One field and one property {#example}

```csharp
public class Player
{
    private int score;

    public int Score
    {
        get { return score; }
        set
        {
            if (value >= 0)
                score = value;
        }
    }

    public string Name { get; set; }
}
```

`Score` uses the field `score`. `Name` is an auto-property. The compiler provides its storage. In `Main`, run the following lines.

```csharp
Player player = new Player();
player.Name = "Ari";
player.Score = 12;
player.Score = -2;
Console.WriteLine(player.Score);
```

The setter receives −2 as `value` and leaves the field unchanged. The getter returns 12. What would happen if the setter assigned to `Score` instead of `score`?

## Compare the interfaces {#compare}

| Declaration | How a caller uses it |
| :--- | :--- |
| `private int score;` | Only code inside the class can access the field directly. |
| `public int Score { get; set; }` | Read `player.Score` or assign to it. |
| `public int GetScore()` | Call `player.GetScore()`. |
| `public void SetScore(int n)` | Call `player.SetScore(12)`. |

## Check the question {#rule-of-thumb}

If a task specifies `GetScore()` and `SetScore(int n)`, implement those exact methods. An automatic test calls them by name. If the task asks for a read-only public value that the class can update, consider `public int Score { get; private set; }`.

[Check your understanding of encapsulation](/cs3e/en/objectsQuestionnaire/)

[11.9. Object topics](/cs3e/en/Objects_09_Links/)
