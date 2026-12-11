---
layout: page
title: "20 — מנהלים מטפלים: CRUD וקשר קיים"
subtitle: תרגול חוזר של טפסים ומניעת מחיקת רשומה שיש אליה הפניות
lang: he
sequence: 21
track: extension
published: true
companion_commit: b0ae1207de6baa0a51421c8458f8f4b3c87acee3
companion_previous: 29e43eb541435c0b2bed9bd14841af47bc246b4f
---

{: .box-note}
נוסיף דפים ליצירה, עריכה ומחיקה של מטפלים. נבדוק שמטפל המשויך לחיות נשאר במערכת עד שנעביר אותן למטפל אחר.

<!-- lesson-back:start -->
[הפרק הקודם: 19 — מטפל וחיות: קשר אחד־לרבים]({{ '/taba/19-keepers-animals/' | relative_url }}){: data-sequence-nav="prev"} · [הפרק הבא: 21 — מקום לשיעור נוסף]({{ '/taba/21-reserved/' | relative_url }}){: data-sequence-nav="next"}

במסך מגע אפשר להחליק ימינה לפרק הבא ושמאלה לפרק הקודם.
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/b0ae1207de6baa0a51421c8458f8f4b3c87acee3) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/29e43eb541435c0b2bed9bd14841af47bc246b4f...b0ae1207de6baa0a51421c8458f8f4b3c87acee3)
-->

## מה נלמד

- להעביר דפוס מוכר למחלקה אחרת.
- להבין מדוע קשר מגביל מחיקה.
- לבדוק תוצאה בשתי טבלאות.

## אותו דפוס, כלל עסקי נוסף

לפני שתתחילו, חפשו מה דומה בין דפי `Keepers` לדפי `Animals`. לפני מחיקה שואלים אם קיימת חיה שמפנה למטפל. אם כן, מציגים הסבר ומשאירים את הנתונים. גם המסד מגן על הקשר באמצעות Restrict.

הוסיפו מטפל משלכם ובחרו בו בטופס החיה. בדקו שהשם החדש מופיע ברשימת החיות.

## השינויים בקוד

{: .box-note}
בקטעי הקוד החליפו את `YourProject` בקידומת מרחב השמות של הפרויקט שלכם. תמצאו אותה לפני `.Pages` בשורת `namespace` שבקובץ `Pages/Index.cshtml.cs`.

### יוצרים דפי Razor בתיקייה `Pages/Keepers`

לחצו לחיצה ימנית על `Pages` וצרו בתוכה תיקייה בשם `Keepers`. ב־Visual Studio בחרו **Add → New Folder**. `Keepers` תופיע **לצד** `Animals` בתוך `Pages`.

כך ייראה החלק הרלוונטי בעץ הפרויקט אחרי שתוסיפו את ארבעת הדפים.

```text
YourProject/
└── Pages/
    ├── Animals/
    └── Keepers/
        ├── Create.cshtml
        ├── Create.cshtml.cs
        ├── Delete.cshtml
        ├── Delete.cshtml.cs
        ├── Edit.cshtml
        ├── Edit.cshtml.cs
        ├── Index.cshtml
        └── Index.cshtml.cs
```

בתיקייה `Keepers` צרו **Razor Page** נפרד לכל אחד מהשמות `Create`, `Delete`, `Edit` ו־`Index` [כמו בשיעור 8]({{ '/taba/08-pages-and-forms/' | relative_url }}#razor-page). לכל דף נוצרים יחד `.cshtml` ו־`.cshtml.cs`. התחילו בעריכת קובץ ה־C#.

### `Pages/Keepers/Create.cshtml.cs`

החליפו את תוכן הקובץ שנוצר בקוד הבא ושמרו.

````csharp
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using YourProject.Data;
using YourProject.Models;

namespace YourProject.Pages.Keepers;

/// <summary>הוספת מטפל באמצעות אותו דפוס טופס שכבר למדנו.</summary>
public class CreateModel(AppDbContext db) : PageModel
{
    [BindProperty]
    public Keeper Keeper { get; set; } = new();
    public void OnGet() { }

    public async Task<IActionResult> OnPostAsync(int id)
    {
        if (!ModelState.IsValid) return Page();
        db.Keepers.Add(new Keeper { Name = Keeper.Name });
        await db.SaveChangesAsync();
        return RedirectToPage("Index");
    }
}
````

### `Pages/Keepers/Create.cshtml`

עברו לקובץ התצוגה של אותו דף והחליפו את תוכנו בקוד הבא.

````cshtml
@page
@model YourProject.Pages.Keepers.CreateModel
@{ ViewData["Title"] = "הוספת מטפל"; }
<h1>הוספת מטפל</h1>
<form method="post" class="card p-4 col-lg-7">
    <div asp-validation-summary="All" class="text-danger" role="alert"></div>
    <label asp-for="Keeper.Name" class="form-label"></label>
    <input asp-for="Keeper.Name" class="form-control mb-3" />
    <button class="btn btn-primary">שמירה</button>
    <a asp-page="Index">ביטול</a>
</form>
````

### `Pages/Keepers/Delete.cshtml.cs`

החליפו את תוכן הקובץ שנוצר בקוד הבא ושמרו.

````csharp
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using Microsoft.EntityFrameworkCore;
using YourProject.Data;
using YourProject.Models;

namespace YourProject.Pages.Keepers;

/// <summary>מוחק מטפל רק אם אין חיות שמפנות אליו.</summary>
public class DeleteModel(AppDbContext db) : PageModel
{
    public Keeper Keeper { get; private set; } = new();
    public async Task<IActionResult> OnGetAsync(int id)
    {
        var existing = await db.Keepers.FindAsync(id);
        if (existing is null) return NotFound();
        Keeper = existing;
        return Page();
    }

    public async Task<IActionResult> OnPostAsync(int id)
    {
        var existing = await db.Keepers.FindAsync(id);
        if (existing is null) return NotFound();
        Keeper = existing;
        if (await db.Animals.AnyAsync(a => a.KeeperId == id))
        {
            ModelState.AddModelError("", "למטפל יש חיות. העבירו אותן למטפל אחר לפני מחיקה.");
            return Page();
        }
        db.Keepers.Remove(existing);
        try { await db.SaveChangesAsync(); }
        catch (DbUpdateException)
        {
            ModelState.AddModelError("", "לא ניתן למחוק כעת. רעננו ובדקו אם נוספו חיות למטפל.");
            return Page();
        }
        return RedirectToPage("Index");
    }
}
````

### `Pages/Keepers/Delete.cshtml`

עברו לקובץ התצוגה של אותו דף והחליפו את תוכנו בקוד הבא.

````cshtml
@page "{id:int}"
@model YourProject.Pages.Keepers.DeleteModel
@{ ViewData["Title"] = "מחיקת מטפל"; }
<h1>למחוק את @Model.Keeper.Name?</h1>
<div asp-validation-summary="All" class="text-danger" role="alert"></div>
<form method="post">
    <button class="btn btn-danger">אישור מחיקה</button>
    <a class="btn btn-outline-secondary" asp-page="Index">ביטול</a>
</form>
````

### `Pages/Keepers/Edit.cshtml.cs`

החליפו את תוכן הקובץ שנוצר בקוד הבא ושמרו.

````csharp
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using YourProject.Data;
using YourProject.Models;

namespace YourProject.Pages.Keepers;

/// <summary>עריכת מטפל באמצעות אותו דפוס טופס שכבר למדנו.</summary>
public class EditModel(AppDbContext db) : PageModel
{
    [BindProperty]
    public Keeper Keeper { get; set; } = new();
    public async Task<IActionResult> OnGetAsync(int id)
    {
        var existing = await db.Keepers.FindAsync(id);
        if (existing is null) return NotFound();
        Keeper = existing;
        return Page();
    }

    public async Task<IActionResult> OnPostAsync(int id)
    {
        if (!ModelState.IsValid) return Page();
        var existing = await db.Keepers.FindAsync(id);
        if (existing is null) return NotFound();
        existing.Name = Keeper.Name;
        await db.SaveChangesAsync();
        return RedirectToPage("Index");
    }
}
````

### `Pages/Keepers/Edit.cshtml`

עברו לקובץ התצוגה של אותו דף והחליפו את תוכנו בקוד הבא.

````cshtml
@page "{id:int}"
@model YourProject.Pages.Keepers.EditModel
@{ ViewData["Title"] = "עריכת מטפל"; }
<h1>עריכת מטפל</h1>
<form method="post" class="card p-4 col-lg-7">
    <div asp-validation-summary="All" class="text-danger" role="alert"></div>
    <label asp-for="Keeper.Name" class="form-label"></label>
    <input asp-for="Keeper.Name" class="form-control mb-3" />
    <button class="btn btn-primary">שמירה</button>
    <a asp-page="Index">ביטול</a>
</form>
````

### `Pages/Keepers/Index.cshtml.cs`

החליפו את תוכן הקובץ שנוצר בקוד הבא ושמרו.

````csharp
using Microsoft.AspNetCore.Mvc.RazorPages;
using Microsoft.EntityFrameworkCore;
using YourProject.Data;
using YourProject.Models;

namespace YourProject.Pages.Keepers;

/// <summary>רשימת המטפלים העסקיים.</summary>
public class IndexModel(AppDbContext db) : PageModel
{
    public List<Keeper> Keepers { get; private set; } = new();
    public async Task OnGetAsync() => Keepers = await db.Keepers.AsNoTracking().OrderBy(k => k.Name).ToListAsync();
}
````

### `Pages/Keepers/Index.cshtml`

עברו לקובץ התצוגה של אותו דף והחליפו את תוכנו בקוד הבא.

````cshtml
@page
@model YourProject.Pages.Keepers.IndexModel
@{ ViewData["Title"] = "מטפלים"; }
<h1>המטפלים שלנו</h1>
<a class="btn btn-primary mb-4" asp-page="Create">הוספת מטפל</a>
<ul class="list-group">
@foreach (var keeper in Model.Keepers)
{
    <li class="list-group-item d-flex gap-3">
        <span class="me-auto">@keeper.Name</span>
        <a asp-page="Edit" asp-route-id="@keeper.Id">עריכה</a>
        <a asp-page="Delete" asp-route-id="@keeper.Id">מחיקה</a>
    </li>
}
</ul>
````

### `Pages/Shared/_Layout.cshtml`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
                         <li class="nav-item">
                             <a class="nav-link text-dark" asp-area="" asp-page="/Animals/Index">החיות</a>
                         </li>
+                        <li class="nav-item">
+                            <a class="nav-link text-dark" asp-area="" asp-page="/Keepers/Index">מטפלים</a>
+                        </li>
                     </ul>
                 </div>
             </div>
````

## מריצים ובודקים

1. צרו מטפל חדש וראו אותו באפשרויות של טופס חיה.
2. שנו את שמו וראו את השם החדש לצד החיות.
3. ניסיון למחוק מטפל עם חיות מציג שגיאה ומשאיר את הנתונים.
4. מטפל ללא חיות ניתן למחיקה.

## משימה אישית ובדיקת הבנה

הוסיפו מטפל, שייכו לו חיה ובדקו את שני מסלולי המחיקה. הסבירו מדוע מחיקה אוטומטית של כל החיות אינה מתאימה כאן.

{: .box-success}
בסיום שינוי משמעותי: בדקו את ה־diff, בצעו Stage, כתבו הודעת commit שמתארת מה שיניתם, ובצעו Push. ודאו ב־GitHub שהשינוי הגיע. נדרשים לפחות 50 commits משמעותיים לאורך השנה, גם למי שעובד תמיד באותו מחשב נייד.

{: .box-note}
AI יכול לעזור להבין הודעת שגיאה ולנפות תקלה. אתם אחראים לכתוב, לבדוק ולהסביר את הקוד; אין להפעיל סוכן שיכתוב את הפרויקט.

<!-- teacher-notes:start
פיצול ניהול המטפלים ליחידה נפרדת נועד להשאיר את פרק הקשר ממוקד.
teacher-notes:end -->

<!-- lesson-next:start -->
---

## המשך

- [המשך: 21 — מקום לשיעור נוסף]({{ '/taba/21-reserved/' | relative_url }})
<!-- lesson-next:end -->
