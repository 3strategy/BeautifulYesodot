---
layout: page
title: "12 — The first dynamic page"
subtitle: Display data with conditions and loops in Razor
lang: en
language: en
translation_of: /taba/12-first-dynamic-page/
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 13
track: core
published: true
companion_commit: 98ed9acb039c2d584629f2f45eeb1b0660e931f2
companion_previous: 2307d2e1aa18db15dd9675c618ace510fe87528c
---

{: .box-note}
We will display text and a list of names supplied by C#. We will use a condition to handle an empty list and a loop to create one row for each name.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Previous lesson: 11 — Understand Razor Pages and the shared layout]({{ '/taba/en/11-razor-layout/' | relative_url }}){: data-sequence-nav="prev"} · [Next lesson: 13 — From an HTML card to an Animal object (Hebrew)]({{ '/taba/en/13-animal-model/' | relative_url }}){: data-sequence-nav="next"}

On a touchscreen, swipe right for the next lesson and left for the previous lesson.
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/98ed9acb039c2d584629f2f45eeb1b0660e931f2) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/2307d2e1aa18db15dd9675c618ace510fe87528c...98ed9acb039c2d584629f2f45eeb1b0660e931f2)
-->

## What we will learn

- Display a value through `Model`.
- Combine `if` and `foreach` in Razor.
- Distinguish between data in memory and saved data.

{: .box-note}
In the code examples, replace `YourProject` with your project's namespace prefix. Find it before `.Pages` on the `namespace` line in `Pages/Index.cshtml.cs`.
## What does the model prepare and what does the page display?

In the last lesson, `GuideModel` prepared one article. Now we want a greeting and a list of names. We will start with `DiscoverModel` and give it two properties the page can read.

Each time the browser requests `/Discover`, `OnGet` sets `Greeting` and creates a new list of strings (`List<string>`) in `Names`. The list lives in memory. Each request rebuilds it from the code.

## Code changes

### Create the `Discover` Razor Page

Create **one Razor Page** in `Pages`. In **Visual Studio**, right-click `Pages`, choose **Add → Razor Page… → Razor Page - Empty**, enter `Discover.cshtml` and click **Add**. In **Rider**, choose **Add → Razor Page** with a code-behind file and enter `Discover`.

Check that one action created **both files** in `Pages`, `Discover.cshtml` and `Discover.cshtml.cs`. If only the first is visible, expand the arrow beside it to reveal the C# file.

### `Pages/Discover.cshtml.cs`

Replace the entire file with the code below, change `YourProject` on the `namespace` line to your project name and save.

````csharp
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace YourProject.Pages;

/// <summary>דוגמה ראשונה להעברת נתונים מ־C# לדף; אין כאן מסד נתונים.</summary>
public class DiscoverModel : PageModel
{
    public string Greeting { get; private set; } = "";
    public List<string> Names { get; private set; } = new();

    /// <summary>מכין נתונים לכל בקשת GET.</summary>
    public void OnGet()
    {
        Greeting = "יש לנו חברים חדשים להכיר";
        Names = new List<string> { "נורי", "תום", "לונה" };
    }
}
````

### `Pages/Discover.cshtml`

Open the `Discover.cshtml` file created with the model. Replace its entire contents with the code below. On the `@model` line, replace `YourProject` with the same name you used in the C# file.

Try typing the heading yourself. Once the lines above it are in place, type `<h1>@Model.` and pause after the dot. Which two properties from the file you saved can you spot in the completion list? Choose `Greeting`, close the heading with `</h1>` and finish the page as shown.

````cshtml
@page
@model YourProject.Pages.DiscoverModel
@{
    ViewData["Title"] = "מגלים";
}
<h1>@Model.Greeting</h1>
@if (Model.Names.Count == 0)
{
    <p>עדיין אין חיות ברשימה.</p>
}
else
{
    <ul class="list-group">
    @foreach (string name in Model.Names)
    {
        <li class="list-group-item">@name</li>
    }
    </ul>
}
````

Notice the capital letter. Lowercase `@model` declares that the page uses `DiscoverModel`. Uppercase `Model` gives you the values prepared by `OnGet`. An empty `Names` list produces a message. Otherwise, `foreach` creates one `<li>` per name.

### `Pages/Shared/_Layout.cshtml`

Make the following change in the existing file. The `+` and `-` signs show changes and are not part of the code:

````diff
                         <li class="nav-item">
                             <a class="nav-link text-dark" asp-area="" asp-page="/Guide">מדריך</a>
                         </li>
+                        <li class="nav-item">
+                            <a class="nav-link text-dark" asp-area="" asp-page="/Discover">מגלים</a>
+                        </li>
                     </ul>
                 </div>
             </div>
````

## Run and check

1. Click **מגלים** in the menu. Check that the greeting appears in the heading and that the second name in `Names` is the second item on the page.
2. Add a name to `Names` inside `OnGet` in `Discover.cshtml.cs`. Save, run again and open `/Discover`. How many rows appeared without changing the HTML?
3. Temporarily remove all the names between the braces, leaving `Names = new List<string> { };`. Run again and check that the message replaces the list. Restore the names.

## Personal task and understanding check

How many times did the loop body run after you added a name? When the list was empty, which line decided what appeared instead? Explain where the names come from each time you refresh the page.

{: .box-success}
After a meaningful change: inspect the diff, Stage, write a commit message describing your change, Commit and Push. Check in GitHub that the change arrived. At least 50 meaningful commits are required throughout the year, even if you always work on the same laptop.

{: .box-note}
AI can help you understand an error message and troubleshoot a problem. You are responsible for writing, testing and explaining the code; do not run an agent to write the project for you.

<!-- teacher-notes:start
class_periods: 3

לתזמן לאחר תנאים ולולאות ב־C#. PageModel ותשתית האתחול מסופקים בדוגמה.
teacher-notes:end -->

<!-- lesson-next:start -->
---

## Next steps

- [Continue: 13 — From an HTML card to an Animal object (Hebrew)]({{ '/taba/en/13-animal-model/' | relative_url }})
<!-- lesson-next:end -->
