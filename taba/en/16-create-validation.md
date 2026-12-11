---
layout: page
title: "16 — Add an animal and validate input"
subtitle: "Create a form, validate and save the data, and write a description in Markdown"
lang: en
language: en
translation_of: /taba/16-create-validation/
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 17
track: core
published: true
companion_commit: 74695cb50e2a89e83e455430447e06233becc92d
companion_previous: b5f18f08235b92724f86fba55cff23d9749b2818
---

{: .box-note}
Build a form that saves a new animal in the database. Show a helpful error when the name or description is missing or the image path is invalid.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Previous lesson: 15 — Saving data with EF Core and SQLite]({{ '/taba/en/15-ef-sqlite/' | relative_url }}){: data-sequence-nav="prev"} · [Next lesson: 17 — Edit and delete records]({{ '/taba/en/17-edit-delete/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/74695cb50e2a89e83e455430447e06233becc92d) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/b5f18f08235b92724f86fba55cff23d9749b2818...74695cb50e2a89e83e455430447e06233becc92d)
-->

## What you will learn

- Follow a request from GET to the form, through POST and saving, and back to the list.
- Use `Required` and `ModelState`.
- Save a Markdown description as text.

## 1. Define valid input

The attributes above the properties define validation rules. `Required` demands a value and `StringLength` limits its length. `ImagePath` points to an image in `wwwroot/images`. Its path must begin with `/images/` and end with a supported image extension. Try `/images/fox.svg` and an invalid path, then compare the results.

## 2. Connect the form to the model

`asp-for` generates field names that match `Animal`. `BindProperty` receives the values after POST. If validation fails, return `Page()` to show the errors alongside the values already entered. For valid input, create an object and copy only the allowed fields. The database assigns the `Id` automatically.

## 3. Save once

`Add` prepares the new record and `SaveChangesAsync` writes it. `RedirectToPage` returns you to the list so refreshing the page does not resubmit the form. Keep the Razor form’s anti-forgery token in place. The server validates input even when the browser shows no local checks.

## Code changes

{: .box-note}
Replace `YourProject` in the examples with your project’s namespace prefix. Look before `.Pages` on the `namespace` line in `Pages/Index.cshtml.cs`.

### `Models/Animal.cs`

Apply the following change to the existing file. Omit the `+` and `-` markers when copying the code.

````diff
+using System.ComponentModel.DataAnnotations;
+
 namespace YourProject.Models;

 /// <summary>חיה אחת באתר, הנשמרת כרשומה בטבלת Animals.</summary>
 public class Animal
 {
     public int Id { get; set; }
+    [Required(ErrorMessage = "כתבו שם לחיה"), StringLength(60)]
+    [Display(Name = "שם")]
     public string Name { get; set; } = "";
+    [Required(ErrorMessage = "כתבו תיאור"), StringLength(6000)]
+    [Display(Name = "תיאור ב־Markdown")]
     public string Description { get; set; } = "";
+    [Required, RegularExpression(@"^/images/[A-Za-z0-9_-]+\.(svg|png|jpg|jpeg|webp)$",
+        ErrorMessage = "בחרו קובץ תמונה מקומי, לדוגמה /images/fox.svg")]
+    [Display(Name = "נתיב תמונה")]
     public string ImagePath { get; set; } = "/images/fox.svg";
 }
````

### Create a Razor Page in `Pages/Animals`

In `Animals`, create a **Razor Page** named `Create` [as in lesson 8]({{ '/taba/en/08-pages-and-forms/' | relative_url }}#razor-page). Open the generated `Create.cshtml.cs` first.

### `Pages/Animals/Create.cshtml.cs`

Replace the contents of the generated file with this code and save.

````csharp
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using YourProject.Data;
using YourProject.Models;

namespace YourProject.Pages.Animals;

/// <summary>מציג טופס ומוסיף רשומה תקינה למסד.</summary>
public class CreateModel(AppDbContext db) : PageModel
{
    [BindProperty]
    public Animal Animal { get; set; } = new();

    public void OnGet() { }

    /// <summary>מקבל את הטופס. מעתיקים רק שדות שהתלמיד רשאי לערוך.</summary>
    public async Task<IActionResult> OnPostAsync()
    {
        if (!ModelState.IsValid) return Page();

        var animal = new Animal
        {
            Name = Animal.Name,
            Description = Animal.Description,
            ImagePath = Animal.ImagePath
        };
        db.Animals.Add(animal);
        await db.SaveChangesAsync();
        return RedirectToPage("Index");
    }
}
````

### `Pages/Animals/Create.cshtml`

Open the view for the same page and replace its contents with the following code.

````cshtml
@page
@model YourProject.Pages.Animals.CreateModel
@{
    ViewData["Title"] = "הוספת חיה";
}
<h1>הוספת חיה</h1>
<form method="post" class="card p-4 col-lg-8">
    <div asp-validation-summary="All" class="text-danger" role="alert"></div>
    <label asp-for="Animal.Name" class="form-label"></label>
    <input asp-for="Animal.Name" class="form-control mb-3" />
    <label asp-for="Animal.Description" class="form-label"></label>
    <textarea asp-for="Animal.Description" class="form-control mb-3" rows="7"></textarea>
    <label asp-for="Animal.ImagePath" class="form-label"></label>
    <input asp-for="Animal.ImagePath" class="form-control mb-3" dir="ltr" />
    <button class="btn btn-primary" type="submit">הוספת חיה</button>
    <a asp-page="Index" class="mt-3">חזרה לרשימה</a>
</form>
````

### `Pages/Animals/Index.cshtml`

Apply the following change to the existing file. Omit the `+` and `-` markers when copying the code.

````diff
 @{
     ViewData["Title"] = "החיות";
 }
 <h1>החיות שלנו</h1>
+<a asp-page="Create" class="btn btn-primary mb-4">הוספת חיה</a>
 @if (Model.Animals.Count == 0)
 {
-    <p class="alert alert-info">עוד אין חיות. בקרוב נוסיף את הראשונה.</p>
+    <p class="alert alert-info">עוד אין חיות. הוסיפו את הראשונה באמצעות הכפתור.</p>
 }
 <div class="row g-4">
 @foreach (var animal in Model.Animals)
 {
````

<!--
<details open markdown="1"><summary>קבצים חדשים שנוספו או נוצרו בשלב</summary>

אלה הקבצים החדשים שנוספו או נוצרו בשלב הזה. קובצי מיגרציה או תשתית שנוצרים בפקודה אין להעתיק ידנית.

- [RazorTaba/Migrations/20260905065718_AnimalValidation.Designer.cs](https://github.com/3strategy/razortaba/blob/74695cb50e2a89e83e455430447e06233becc92d/RazorTaba/Migrations/20260905065718_AnimalValidation.Designer.cs)
- [RazorTaba/Migrations/20260905065718_AnimalValidation.cs](https://github.com/3strategy/razortaba/blob/74695cb50e2a89e83e455430447e06233becc92d/RazorTaba/Migrations/20260905065718_AnimalValidation.cs)
- [RazorTaba/Migrations/AppDbContextModelSnapshot.cs](https://github.com/3strategy/razortaba/blob/74695cb50e2a89e83e455430447e06233becc92d/RazorTaba/Migrations/AppDbContextModelSnapshot.cs)

</details>
-->

## Update the database before adding animals

<div markdown="1" class="box-warning">

**Stop the site before running the migration commands.** Click **Stop** in your editor or press `Ctrl+C` in the terminal where the site is running. After the update, restart the site, test the form and commit your changes.

As in [lesson 15]({{ '/taba/en/15-ef-sqlite/' | relative_url }}#what-is-a-migration), the first command creates the migration files and the second applies the migration locally. This migration may be empty because these validation rules may require no changes to the SQLite table. Apply and commit it even in that case.

Save your code and open a terminal in the project folder containing the `.csproj` file. Run each command separately and wait for it to succeed.

If `Migrations` already contains a file ending in `_AnimalValidation.cs`, run only the second command.

```shell
dotnet ef migrations add AnimalValidation
dotnet ef database update
```

</div>

### Already tried adding animals?

1. Click **Stop** in your editor or press `Ctrl+C` in the terminal where the site is running. If EF reported `Build failed` because the `.exe` file was in use, this releases it. If the build still fails, run `dotnet build` in the same folder and fix the reported error before continuing.
2. Complete the migration as described above. Leave `App.db` in place to preserve your data.
3. Start the site and open the animal list. If the animal is there, it was saved. If it is missing, fill in the form and submit it again.

## Run and check

1. Add an animal with a valid name and description. Check that it appears in the list.
2. Submit an empty name. Check for an error and make sure no record was added.
3. Enter an external image URL and check that the form asks you to correct it.
4. Restart the site and check that your animal is still there.
5. Include the migration files and `AppDbContextModelSnapshot.cs` from `Migrations` in your commit.

## Individual task and reflection

Add two items that fit your site’s theme. Explain in your own words how `Add` and `SaveChangesAsync` differ. If you worked on the model and the form separately, make a separate commit for each.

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

- [Continue: 17 — Edit and delete records]({{ '/taba/en/17-edit-delete/' | relative_url }})
<!-- lesson-next:end -->
