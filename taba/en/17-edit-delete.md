---
layout: page
title: "17 — Edit and delete records"
subtitle: "Find a record by ID, edit it, confirm deletion and handle a missing record"
lang: en
language: en
translation_of: /taba/17-edit-delete/
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 18
track: core
published: true
companion_commit: 5d8e9218600a868ac051cdf0034d25b3f189ebd2
companion_previous: 74695cb50e2a89e83e455430447e06233becc92d
---

{: .box-note}
Add a details page, an edit form and a deletion confirmation page for each animal. Display its description as a Markdown article with a Mermaid diagram.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Previous lesson: 16 — Add an animal and validate input]({{ '/taba/en/16-create-validation/' | relative_url }}){: data-sequence-nav="prev"} · [Next lesson: 18 — Peer review and learning together]({{ '/taba/en/18-core-project/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

## What does CRUD mean?

**CRUD** stands for four operations on records. You already know how to create animals and read them from the database. In this lesson you will add editing and deletion to complete all four operations.

| Operation | Example from the animal site |
| :--- | :--- |
| **C**reate | Save a new animal using **הוספת חיה** (Add an animal). A new row appears in the table. |
| **R**ead | Click **לסיפור המלא** (Full story) to see the saved description. |
| **U**pdate | Click **עריכה** (Edit), change the description and save it in the same row. |
| **D**elete | Confirm with **כן, למחוק** (Yes, delete) to remove the animal’s row from the table. |

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/5d8e9218600a868ac051cdf0034d25b3f189ebd2) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/74695cb50e2a89e83e455430447e06233becc92d...5d8e9218600a868ac051cdf0034d25b3f189ebd2)
-->

## What you will learn

- Find a record by its `Id`.
- Update an object that EF Core is already tracking.
- Show a confirmation page before deleting a record.

## Follow one record

`asp-route-id` adds the ID to the URL. On GET, `Edit` loads the record and shows its values in the form. On POST, it finds the record again, validates the input and copies the allowed fields. You can update this record without calling `Add`.

On GET, `Delete` asks you to confirm. Only POST calls `Remove` and `SaveChangesAsync`. If the ID in the URL has no matching record, the page returns 404. The `Details` page reuses the `MarkdownRenderer` you used for the guide.

## Code changes

{: .box-note}
Replace `YourProject` in the examples with your project’s namespace prefix. Look before `.Pages` on the `namespace` line in `Pages/Index.cshtml.cs`.

### Create Razor Pages in `Pages/Animals`

In `Animals`, create three separate **Razor Pages** named `Delete`, `Details` and `Edit` [as in lesson 8]({{ '/taba/en/08-pages-and-forms/' | relative_url }}#razor-page). Each page comes with both a `.cshtml` and a `.cshtml.cs` file. Start with the C# file.

### `Pages/Animals/Delete.cshtml.cs`

Replace the contents of the generated file with this code and save.

````csharp
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using YourProject.Data;
using YourProject.Models;

namespace YourProject.Pages.Animals;

/// <summary>מציג אישור ב־GET ומוחק רק ב־POST.</summary>
public class DeleteModel(AppDbContext db) : PageModel
{
    public Animal Animal { get; private set; } = new();

    public async Task<IActionResult> OnGetAsync(int id)
    {
        var existing = await db.Animals.FindAsync(id);
        if (existing is null) return NotFound();
        Animal = existing;
        return Page();
    }

    public async Task<IActionResult> OnPostAsync(int id)
    {
        var existing = await db.Animals.FindAsync(id);
        if (existing is null) return NotFound();
        db.Animals.Remove(existing);
        await db.SaveChangesAsync();
        return RedirectToPage("Index");
    }
}
````

### `Pages/Animals/Delete.cshtml`

Open the view for the same page and replace its contents with the following code.

````cshtml
@page "{id:int}"
@model YourProject.Pages.Animals.DeleteModel
@{
    ViewData["Title"] = "מחיקת חיה";
}
<h1>למחוק את @Model.Animal.Name?</h1>
<p>המחיקה מתבצעת רק לאחר אישור. היא אינה מוחקת קובצי תמונה.</p>
<form method="post">
    <button class="btn btn-danger" type="submit">כן, למחוק</button>
    <a asp-page="Index" class="btn btn-outline-secondary">ביטול</a>
</form>
````

### `Pages/Animals/Details.cshtml.cs`

Replace the contents of the generated file with this code and save.

````csharp
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using YourProject.Data;
using YourProject.Models;
using YourProject.Services;

namespace YourProject.Pages.Animals;

/// <summary>מציג רשומה ותוכן Markdown באמצעות אותו רכיב ששימש למאמר.</summary>
public class DetailsModel(AppDbContext db, MarkdownRenderer renderer) : PageModel
{
    public Animal Animal { get; private set; } = new();
    public string DescriptionHtml { get; private set; } = "";

    public async Task<IActionResult> OnGetAsync(int id)
    {
        var existing = await db.Animals.FindAsync(id);
        if (existing is null) return NotFound();
        Animal = existing;
        DescriptionHtml = renderer.Render(Animal.Description);
        return Page();
    }
}
````

### `Pages/Animals/Details.cshtml`

Open the view for the same page and replace its contents with the following code.

````cshtml
@page "{id:int}"
@model YourProject.Pages.Animals.DetailsModel
@{
    ViewData["Title"] = Model.Animal.Name;
}
<article class="markdown-content card p-4">
    <h1>@Model.Animal.Name</h1>
    <img src="@Model.Animal.ImagePath" alt="איור של @Model.Animal.Name" />
    @Html.Raw(Model.DescriptionHtml)
</article>
<a asp-page="Index">חזרה לחיות</a>
````

### `Pages/Animals/Edit.cshtml.cs`

Replace the contents of the generated file with this code and save.

````csharp
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using YourProject.Data;
using YourProject.Models;

namespace YourProject.Pages.Animals;

/// <summary>טוען רשומה קיימת ומעדכן רק את שדות התוכן שלה.</summary>
public class EditModel(AppDbContext db) : PageModel
{
    [BindProperty]
    public Animal Animal { get; set; } = new();

    public async Task<IActionResult> OnGetAsync(int id)
    {
        var existing = await db.Animals.FindAsync(id);
        if (existing is null) return NotFound();
        Animal = existing;
        return Page();
    }

    /// <summary>מחפש מחדש לפי הכתובת; Id שהגיע בטופס אינו משנה את הרשומה שנבחרה.</summary>
    public async Task<IActionResult> OnPostAsync(int id)
    {
        var existing = await db.Animals.FindAsync(id);
        if (existing is null) return NotFound();
        if (!ModelState.IsValid) return Page();
        existing.Name = Animal.Name;
        existing.Description = Animal.Description;
        existing.ImagePath = Animal.ImagePath;
        await db.SaveChangesAsync();
        return RedirectToPage("Index");
    }
}
````

### `Pages/Animals/Edit.cshtml`

Open the view for the same page and replace its contents with the following code.

````cshtml
@page "{id:int}"
@model YourProject.Pages.Animals.EditModel
@{
    ViewData["Title"] = "שמירת שינויים";
}
<h1>שמירת שינויים</h1>
<form method="post" class="card p-4 col-lg-8">
    <div asp-validation-summary="All" class="text-danger" role="alert"></div>
    <label asp-for="Animal.Name" class="form-label"></label>
    <input asp-for="Animal.Name" class="form-control mb-3" />
    <label asp-for="Animal.Description" class="form-label"></label>
    <textarea asp-for="Animal.Description" class="form-control mb-3" rows="7"></textarea>
    <label asp-for="Animal.ImagePath" class="form-label"></label>
    <input asp-for="Animal.ImagePath" class="form-control mb-3" dir="ltr" />
    <button class="btn btn-primary" type="submit">שמירת שינויים</button>
    <a asp-page="Index" class="mt-3">חזרה לרשימה</a>
</form>
````

### `Pages/Animals/Index.cshtml`

Apply the following change to the existing file. Omit the `+` and `-` markers when copying the code.

````diff
         <article class="card h-100">
             <img src="@animal.ImagePath" alt="איור של @animal.Name" class="card-img-top" />
             <div class="card-body">
                 <h2 class="h4">@animal.Name</h2>
-                <p>@animal.Description</p>
+                <a asp-page="Details" asp-route-id="@animal.Id">לסיפור המלא</a>
+                <div class="d-flex gap-3 mt-3">
+                    <a asp-page="Edit" asp-route-id="@animal.Id">עריכה</a>
+                    <a asp-page="Delete" asp-route-id="@animal.Id">מחיקה</a>
+                </div>
             </div>
         </article>
     </div>
 }
````

## Run and check

1. Edit an animal’s name and check that its `Id` stays the same.
2. Write a Markdown description with a diagram and click **לסיפור המלא** (Full story).
3. Cancel deletion and check that the record is still there.
4. Confirm deletion of a test record and check that it disappears.
5. Check that `/Animals/Edit/999999` returns 404 if that ID does not exist.

## Individual task and reflection

Edit an item of your own. Explain why following the delete link leaves the record intact. Check that the edit form also rejects an empty name.

{: .box-success}
After each significant change, review the diff, stage the files, write a clear commit message and push. Check that the change reached GitHub. Everyone needs at least 50 meaningful commits over the year, even if you always use the same laptop.

{: .box-note}
AI can help you understand errors and debug. You are responsible for writing, testing and explaining your code. Do not use an agent to write the project for you.

<!-- teacher-notes:start
class_periods: 3
teacher-notes:end -->

<!-- lesson-next:start -->
---

## Next steps

- [Continue: 18 — Peer review and learning together]({{ '/taba/en/18-core-project/' | relative_url }})
<!-- lesson-next:end -->
