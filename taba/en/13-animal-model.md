---
layout: page
title: "13 — From an HTML card to an Animal object"
subtitle: Define animal properties and display each object on a card
lang: en
language: en
translation_of: /taba/13-animal-model/
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 14
track: core
published: true
companion_commit: fa36fed1fc7b6642eae874a816cf782b2577e68f
companion_previous: 98ed9acb039c2d584629f2f45eeb1b0660e931f2
---

{: .box-note}
Define an `Animal` class with a name, description and image. Create objects from it and display a card for each animal on your site.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Previous lesson: 12 — The first dynamic page]({{ '/taba/en/12-first-dynamic-page/' | relative_url }}){: data-sequence-nav="prev"} · [Next lesson: 14 — Object Lab (Hebrew)]({{ '/taba/14-reserved/' | relative_url }}){: data-sequence-nav="next"}

On a touchscreen, swipe right for the next lesson and left for the previous lesson.
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/fa36fed1fc7b6642eae874a816cf782b2577e68f) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/98ed9acb039c2d584629f2f45eeb1b0660e931f2...fa36fed1fc7b6642eae874a816cf782b2577e68f)
-->

## What you will learn

- Define the properties of `Animal`.
- Create an instance and set its initial values.
- Display several properties of the same object.

## What belongs to one animal?

The name, description and image path describe one animal. `Id` identifies the record. Its value stays the same even if the animal moves to a different position in the list. Use `get` to read a property and `set` to change it. Initial values keep the strings from starting out as `null`. For now, `OnGet` recreates the list on every request. The data is not saved.

## Where do the folders and files go?

Create two folders. For each one, right-click the parent in the project tree and choose the new folder command (**Add → New Folder** in Visual Studio).

1. Right-click **the project name** and create `Models` at the project root, **alongside** `Pages`.
2. Right-click **`Pages`** and create `Animals` **inside it**.

After you add the files in the next steps, this part of your project tree will look like this.

```text
YourProject/
├── Models/
│   └── Animal.cs
└── Pages/
    ├── Animals/
    │   ├── Index.cshtml
    │   └── Index.cshtml.cs
    ├── Shared/
    │   └── _Layout.cshtml
    ├── Index.cshtml
    └── Index.cshtml.cs
```

{: .box-warning}
Look for the two pairs of `Index` files. Edit only the pair in `Pages/Animals`. Leave the two files directly under `Pages` alone. They belong to the home page.

## Code changes

{: .box-note}
Replace `YourProject` in the examples with your project’s namespace prefix. Look for the part before `.Pages` on the `namespace` line in `Pages/Index.cshtml.cs`.

### Create a regular C# class in `Models`

{: .box-success .object-lab-note}
Want to see what happens inside an object? Open the [Object Lab — objects, `gs` and properties]({{ '/labs/object-lab/' | relative_url }}#objects). Write the full methods first, then explore how `get` and `set` work.

Right-click `Models`, choose **Add → Class** and enter `Animal` (singular). This class describes one animal. **Do not select Razor Page** here. You should get just one file, `Models/Animal.cs`. Replace its contents with the following code.

````csharp
namespace YourProject.Models;

/// <summary>חיה אחת באתר. בשלב זה האובייקטים קיימים רק בזיכרון.</summary>
public class Animal
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Description { get; set; } = "";
    public string ImagePath { get; set; } = "/images/fox.svg";
}
````

### Create a Razor Page named Index in `Pages/Animals`

Now create the page that displays the animals. Select the `Animals` folder (plural) inside `Pages`.

In Visual Studio or Rider, right-click `Animals` and choose **Add → Razor Page**, as in [lesson 8]({{ '/taba/en/08-pages-and-forms/' | relative_url }}#razor-page). In Visual Studio, select **Razor Page - Empty**. Name the page `Index`. This creates both files together. You do not need to add a separate class. Open `Index.cshtml.cs` first.

### `Pages/Animals/Index.cshtml.cs`

Replace the contents of the generated file with this code and save it.

````csharp
using Microsoft.AspNetCore.Mvc.RazorPages;
using YourProject.Models;

namespace YourProject.Pages.Animals;

/// <summary>מציג כרטיסים מתוך אובייקטים של Animal.</summary>
public class IndexModel : PageModel
{
    public List<Animal> Animals { get; private set; } = new();

    /// <summary>יוצר רשימה של חיות לדוגמה בכל בקשה, ללא שמירה.</summary>
    public void OnGet()
    {
        Animals = new List<Animal>
        {
            new Animal { Id = 1, Name = "נורי", Description = "שועל סקרן שאוהב ללמוד." },
            new Animal { Id = 2, Name = "לונה", Description = "שועלה שאוהבת לטייל בלילה." },
            new Animal { Id = 3, Name = "פז", Description = "שועל שאוהב לשחק בעלים." }
        };
    }
}
````

{: .box-note}
Each `new Animal` creates a separate object with its own ID, name and description. All three animals share a picture because each uses the default value of `ImagePath`. How many times will the body of the `foreach` loop run in the view?

### `Pages/Animals/Index.cshtml`

Open the view file for the same page and replace its contents with this code.

````cshtml
@page
@model YourProject.Pages.Animals.IndexModel
@{
    ViewData["Title"] = "החיות";
}
<h1>החיות שלנו</h1>
@if (Model.Animals.Count == 0)
{
    <p class="alert alert-info">עוד אין חיות. בקרוב נוסיף את הראשונה.</p>
}
<div class="row g-4">
@foreach (var animal in Model.Animals)
{
    <div class="col-md-6 col-lg-4">
        <article class="card h-100">
            <img src="@animal.ImagePath" alt="איור של @animal.Name" class="card-img-top" />
            <div class="card-body">
                <h2 class="h4">@animal.Name</h2>
                <p>@animal.Description</p>
            </div>
        </article>
    </div>
}
</div>
````

### `Pages/Shared/_Layout.cshtml`

Open the existing layout file. In the navigation menu, add **החיות** (Animals) immediately after **מגלים** (Discover). Copy only the three lines marked with `+`, omitting the plus signs.

````diff
                         <li class="nav-item">
                             <a class="nav-link text-dark" asp-area="" asp-page="/Discover">מגלים</a>
                         </li>
+                        <li class="nav-item">
+                            <a class="nav-link text-dark" asp-area="" asp-page="/Animals/Index">החיות</a>
+                        </li>
                     </ul>
                 </div>
             </div>
````

## Run and check

1. Run the site and click **החיות** in the menu. Check that `/Animals` shows three cards for נורי (Nuri), לונה (Luna) and פז (Paz).
2. Change only Luna’s description in `OnGet`. Run the site again and check which card changed.
3. Add a fourth animal with a new `Id` to the list. Check that another card appears without any changes to the HTML.
4. Explain the difference between `Animal` and the variable `animal` in the `foreach` loop.

## Personal task and understanding check

Adapt the name and description to your theme. Keep all four properties for now so you can use the same structure when you move to a database.

{: .box-success}
After a meaningful change: inspect the diff, Stage, write a commit message describing your change, Commit and Push. Check in GitHub that the change arrived. At least 50 meaningful commits are required throughout the year, even if you always work on the same laptop.

{: .box-note}
AI can help you understand an error message and troubleshoot a problem. You are responsible for writing, testing and explaining the code; do not run an agent to write the project for you.

<!-- teacher-notes:start
class_periods: 3

לתזמן לאחר היכרות עם מחלקות ותכונות ב־C#.
teacher-notes:end -->

<!-- lesson-next:start -->
---

## Next steps

- [Continue: 14 — Object Lab (Hebrew)]({{ '/taba/14-reserved/' | relative_url }})
<!-- lesson-next:end -->
