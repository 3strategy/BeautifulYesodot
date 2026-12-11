---
layout: page
title: "17 — מעדכנים ומוחקים רשומות"
subtitle: איתור לפי מזהה, עריכה ואישור מחיקה; טיפול ברשומה שאינה קיימת
lang: he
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
נוסיף לכל חיה דף פרטים, טופס עריכה ואישור מחיקה. נציג את תיאור החיה כמאמר עם Markdown ותרשים Mermaid.

<!-- lesson-back:start -->
[הפרק הקודם: 16 — מוסיפים חיה ובודקים קלט]({{ '/taba/16-create-validation/' | relative_url }}){: data-sequence-nav="prev"} · [הפרק הבא: 18 — ביקורת עמיתים ולמידה משותפת]({{ '/taba/18-core-project/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

## מה זה CRUD?

**CRUD** הוא קיצור של שמות ארבע פעולות על רשומות. כבר יצרתם חיות וקראתם אותן מהמסד. בשיעור הזה תוסיפו עריכה ומחיקה ותוכלו לבצע את כל ארבע הפעולות.

| פעולה באנגלית | משמעות | דוגמה מאתר החיות |
| :--- | ---: | ---: |
| **C**reate | יצירה | שומרים חיה חדשה בטופס **הוספת חיה** ונוספת שורה לטבלה. |
| **R**ead | קריאה | לוחצים על **לסיפור המלא** ורואים את התיאור שנשמר. |
| **U**pdate | עדכון | לוחצים על **עריכה**, משנים את התיאור ושומרים באותה שורה. |
| **D**elete | מחיקה | מאשרים **כן, למחוק** והשורה של החיה נמחקת מהטבלה. |

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/5d8e9218600a868ac051cdf0034d25b3f189ebd2) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/74695cb50e2a89e83e455430447e06233becc92d...5d8e9218600a868ac051cdf0034d25b3f189ebd2)
-->

## מה נלמד

- לאתר רשומה באמצעות Id.
- לעדכן אובייקט שהמסד כבר עוקב אחריו.
- להפריד בין הצגת אישור מחיקה לבין ביצוע מחיקה.

## עוקבים אחר רשומה אחת

`asp-route-id` מוסיף מזהה לכתובת. Edit טוענת את הרשומה ב־GET ומציגה את הערכים בטופס. ב־POST מחפשים אותה שוב, בודקים קלט ומעתיקים את השדות המותרים. אין צורך ב־Add בזמן עריכה.

Delete מציגה שאלה ב־GET. רק POST מבצעת Remove ו־SaveChangesAsync. כתובת שלא מתאימה לרשומה מחזירה 404 במקום ליצור רשומה חדשה בטעות. בדף Details משתמשים באותו MarkdownRenderer מהמאמר; לא כותבים ממיר נוסף.

## השינויים בקוד

{: .box-note}
בקטעי הקוד החליפו את `YourProject` בקידומת מרחב השמות של הפרויקט שלכם. תמצאו אותה לפני `.Pages` בשורת `namespace` שבקובץ `Pages/Index.cshtml.cs`.

### יוצרים דפי Razor בתיקייה `Pages/Animals`

בתיקייה `Animals` צרו **Razor Page** נפרד לכל אחד מהשמות `Delete`, `Details` ו־`Edit` [כמו בשיעור 8]({{ '/taba/08-pages-and-forms/' | relative_url }}#razor-page). לכל דף נוצרים יחד `.cshtml` ו־`.cshtml.cs`. התחילו בעריכת קובץ ה־C#.

### `Pages/Animals/Delete.cshtml.cs`

החליפו את תוכן הקובץ שנוצר בקוד הבא ושמרו.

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

עברו לקובץ התצוגה של אותו דף והחליפו את תוכנו בקוד הבא.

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

החליפו את תוכן הקובץ שנוצר בקוד הבא ושמרו.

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

עברו לקובץ התצוגה של אותו דף והחליפו את תוכנו בקוד הבא.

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

החליפו את תוכן הקובץ שנוצר בקוד הבא ושמרו.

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

עברו לקובץ התצוגה של אותו דף והחליפו את תוכנו בקוד הבא.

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

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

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

## מריצים ובודקים

1. ערכו שם ובדקו שה־Id נשאר זהה.
2. כתבו תיאור Markdown עם תרשים ופתחו לסיפור המלא.
3. ביטול מחיקה משאיר את הרשומה.
4. אישור מחיקה מסיר אותה.
5. כתובת /Animals/Edit/999999 מחזירה 404.

## משימה אישית ובדיקת הבנה

ערכו פריט אישי והסבירו מדוע פתיחת קישור המחיקה אינה מוחקת דבר. בדקו שהטופס אינו מאפשר להזין שם ריק גם בזמן עריכה.

{: .box-success}
בסיום שינוי משמעותי: בדקו את ה־diff, בצעו Stage, כתבו הודעת commit שמתארת מה שיניתם, ובצעו Push. ודאו ב־GitHub שהשינוי הגיע. נדרשים לפחות 50 commits משמעותיים לאורך השנה, גם למי שעובד תמיד באותו מחשב נייד.

{: .box-note}
AI יכול לעזור להבין הודעת שגיאה ולנפות תקלה. אתם אחראים לכתוב, לבדוק ולהסביר את הקוד; אין להפעיל סוכן שיכתוב את הפרויקט.

<!-- teacher-notes:start
class_periods: 3
teacher-notes:end -->

<!-- lesson-next:start -->
---

## המשך

- [המשך: 18 — ביקורת עמיתים ולמידה משותפת]({{ '/taba/18-core-project/' | relative_url }})
<!-- lesson-next:end -->
