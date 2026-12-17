---
layout: page
title: "10. Two-dimensional arrays"
lang: en
translation_of: /cs3e/Chapter10/
---

{: .box-note}
Use two indices to locate a cell, then write loops that visit a row, a column or a diagonal.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

[Review of Parts A and B](/cs3e/en/ChapterGimelOpening/){: data-sequence-nav="prev"}

## From a list to a table

![Eggs arranged in rows and columns](/assets/img/Chapter10/eggs2.png)

To locate an egg in a carton, you need its row and its column. A **two-dimensional array** or **matrix** stores a rectangular table of values of one type. Rows and columns both start at zero.

![Row and column indices in a matrix](/assets/img/Chapter10/2darrays.png)

Suppose each row represents a school and each column represents a grade. Each cell stores the number of students in that grade at that school. For exam results, you could instead use one row per student and one column per subject. Decide what the two indices mean before you write the loops.

## Create and access a matrix

```csharp
int[,] students = new int[2, 3];
students[0, 2] = 28;
students[1, 0] = 31;
students[0, 2]++;
```

The array has two rows and three columns. Its six cells start at zero. Trace the assignments and draw the table. What is the value at `[0, 2]` now?

You can also declare the variable first and assign a table of initial values later.

```csharp
int[,] marks;
marks = new int[,] {
    { 80, 75, 92 },
    { 60, 95, 88 }
};
```

| Expression | Meaning | Result |
| :--- | :--- | :--- |
| `marks.GetLength(0)` | Number of rows | 2 |
| `marks.GetLength(1)` | Number of columns | 3 |
| `marks.Length` | Total number of cells | 6 |
| `marks[1, 2]` | Second student, third subject | 88 |

{: .box-warning}
The last valid row is `marks.GetLength(0) - 1`. Using the total number of cells as the row limit will take you outside the array.

## Read and print a table

Call `ReadTable(marks)` to replace all six marks. To keep the sample values, call only `PrintTable(marks)`.

```csharp
static void ReadTable(int[,] a)
{
    for (int r = 0; r < a.GetLength(0); r++)
        for (int c = 0; c < a.GetLength(1); c++)
        {
            Console.Write($"Enter [{r},{c}]: ");
            a[r, c] = int.Parse(Console.ReadLine());
        }
}

static void PrintTable(int[,] a)
{
    for (int r = 0; r < a.GetLength(0); r++)
    {
        for (int c = 0; c < a.GetLength(1); c++)
            Console.Write($"{a[r, c],4}");
        Console.WriteLine();
    }
}
```

The newline belongs after the inner loop. Move it into that loop and predict how many lines the program will print.

## Work with a single row or column

```csharp
static int RowSum(int[,] a, int row)
{
    int sum = 0;
    for (int c = 0; c < a.GetLength(1); c++)
        sum += a[row, c];
    return sum;
}
```

`RowSum(marks, 0)` returns 247. Write `ColumnSum` by keeping the column fixed and moving down the rows. Column 1 should total 170. How would you calculate each subject’s average?

[Practice selecting rows and columns](/cs3e/en/Chapter10BidiInteractive/)

## Square matrices and diagonals

In an `n × n` square the main diagonal runs from top left to bottom right. The secondary diagonal starts at the top right. In a 5 × 5 square its first three cells are `[0,4]`, `[1,3]` and `[2,2]`.

| Region | Condition |
| :--- | :--- |
| Main diagonal | `r == c` |
| Below the main diagonal | `r > c` |
| Above the main diagonal | `r < c` |
| Secondary diagonal | `r + c == n - 1` |
| Below the secondary diagonal | `r + c > n - 1` |
| Above the secondary diagonal | `r + c < n - 1` |

```csharp
static void PrintDiagonals(int[,] a)
{
    int n = a.GetLength(0);
    for (int r = 0; r < n; r++)
        Console.WriteLine($"{a[r, r]} and {a[r, n - 1 - r]}");
}
```

Why does a single loop suffice? When `n` is odd, which cell appears twice?

## A moving grid

![A changing pattern on a grid](/assets/img/Chapter10/Gospers_glider_gun.gif)

Imagine each cell stores `true` or `false`. Each new generation depends on the previous one. Explain why writing the next generation into a second matrix keeps every calculation consistent.

<details markdown="1"><summary>Try Conway’s Game of Life</summary>

Count the living cells in the eight neighboring positions, including diagonals. A live cell survives with two or three live neighbors. An empty cell becomes alive with exactly three. All other cells become or remain empty. Predict one step of the blinker, then compare it with the animation.

![Blinker](/assets/img/Chapter10/Game_of_life_blinker.gif)
![Glider](/assets/img/Chapter10/Game_of_life_animated_glider.gif)
![Toad](/assets/img/Chapter10/Game_of_life_toad.gif)

</details>

[Draw patterns with loops](/cs3e/en/Chapter10BidiInteractiveDiag/) · [Matrix exercises](/cs3e/en/Ex/Ex10.1/) · [Exam practice](/cs3e/en/Ex/Ex10.2/)

[11.1. Why use objects?](/cs3e/en/Objects_01_WhyWhatPrinciples/){: data-sequence-nav="next"}
