---
layout: page
title: "11.3c. February 19 review"
lang: en
translation_of: /cs3e/Objects_03c_19.2.26/
---

{: .box-note}
Review the shared counter, debug the Sprite example and decide where to put a method in three exam problems.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

[11.3b. A console sprite](/cs3e/Objects_03bSpriteDemo/){: data-sequence-nav="prev"}

## Array capacity and shared state

[Watch the February 19 review](https://youtu.be/x9I7fFlODqc?t=18). Two stores each have room for 100 customers. One has 7 customers and the other has 12. What would go wrong if both stores shared one `static current` field? Compare that with the shared counter that issues account numbers.

## Move a sprite

[Trace the update](https://youtu.be/x9I7fFlODqc?t=919). Coordinates stored as `double` preserve small changes between frames. Set `maxX` and `maxY`, then choose `dx` and `dy`. Predict the next position before drawing. [Try a very large step](https://youtu.be/x9I7fFlODqc?t=2700). Does reversing the direction always bring the sprite back inside the screen?

## Debug a solution

Pause the [debugging demonstration](https://youtu.be/x9I7fFlODqc?t=4639). Choose a small input, write down the expected output and trace the variables until the first unexpected value. Check the loop bounds before changing the calculation.

## Exam practice

1. [2017, paper 381, question 2](/bagruyot/2017.6.381/q2.pdf) — Identify the classes and [write their constructors](https://youtu.be/x9I7fFlODqc?t=5162).
2. [2023, paper 371, question 4](/bagruyot/2023.6.371/q4.pdf) — Choose the class responsible for the method. Check [the last pair of indices](https://youtu.be/x9I7fFlODqc?t=7975) and explain when `else if` matters.
3. [2023, paper 371, question 5](/bagruyot/2023.6.371/q5.pdf) — Find the first vehicle to arrive. Trace [the call to Before](https://youtu.be/x9I7fFlODqc?t=9303) and [try the nested objects quiz](/cs3e/en/nestedObjectsQuestionnaire/).

[11.4. Fields and properties in C#](/cs3e/en/Objects_04_in_csharp/){: data-sequence-nav="next"}
