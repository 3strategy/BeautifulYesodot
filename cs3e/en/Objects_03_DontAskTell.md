---
layout: page
title: "11.3. Tell, Don’t Ask"
lang: en
translation_of: /cs3e/Objects_03_DontAskTell/
---

{: .box-note}
Decide which object should enforce a rule by tracing what happens when a caller tries to overfill a bucket.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

[11.2c. Arrays, null and static](/cs3e/en/Objects_02c_12.2.26/){: data-sequence-nav="prev"}

## Tell, Don’t Ask {#dont-ask-tell}

A program wants to add three liters of water. One approach makes the caller inspect how much room remains.

```csharp
int free = b.GetCapacity() - b.GetCurrentAmount();
if (free >= 3)
    b.Fill(3);
else
    b.Fill(free);
```

The supplied `Bucket.Fill` already limits the amount. The caller can express the entire request in one statement.

```csharp
b.Fill(3);
```

## Who owns the rule?

The bucket knows its capacity and its current amount. If every caller independently calculates the limit, a rule change requires finding every copy. When the bucket handles it, the caller needs only the public operation. That is abstraction. Keeping the data private protects the rule through encapsulation.

## When should you ask?

Queries are useful. A report needs the amount in each bucket. A loop can ask `IsEmpty()` to decide whether to continue. Watch for code that reads several fields, makes a decision about them and writes the result back. That decision may belong in the object.

```csharp
while (!b.IsEmpty())
{
    b.Empty(1);
    Console.WriteLine(b);
}
```

## Try it with movement

A game loop repeatedly updates a sprite’s coordinates, checks the screen edges and redraws the sprite. Which of those decisions depend on the sprite’s own state? Sketch a `MoveNDraw()` method and compare your design with the next example.

[11.3b. A console sprite](/cs3e/Objects_03bSpriteDemo/){: data-sequence-nav="next"}
