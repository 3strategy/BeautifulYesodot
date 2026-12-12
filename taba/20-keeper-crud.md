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
[הפרק הקודם: 19 — מטפל וחיות: קשר אחד־לרבים]({{ '/taba/19-keepers-animals/' | relative_url }}){: data-sequence-nav="prev"} · [הפרק הבא: 21 — מפרסמים את האתר ב־Railway]({{ '/taba/21-reserved/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/b0ae1207de6baa0a51421c8458f8f4b3c87acee3) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/29e43eb541435c0b2bed9bd14841af47bc246b4f...b0ae1207de6baa0a51421c8458f8f4b3c87acee3)
-->

## מה נלמד

- להעביר דפוס מוכר למחלקה אחרת.
- להבין מדוע קשר מגביל מחיקה.
- לבדוק תוצאה בשתי טבלאות.

## מה כבר עובד ומה נוסיף עכשיו?

בשיעור 19 המיגרציה הוסיפה את ״צוות המקלט״ לטבלת `Keepers`. פתחו חיה לעריכה ובדקו שהשם מופיע ברשימת המטפלים. בשלב הזה ״צוות המקלט״ יכול להיות המטפל היחיד ברשימה.

**את התיקייה `Pages/Keepers` ואת הטופס להוספת מטפל ניצור עכשיו.** אחר כך נשווה את הקוד של שני טופסי ההוספה ונגלה אילו חלקים חוזרים בשניהם.

בדף המחיקה נוסיף בדיקה. אם יש חיה שמשויכת למטפל, נציג הודעה שמסבירה איך להעביר אותה למטפל אחר לפני המחיקה. גם מסד הנתונים מגן על הקשר באמצעות `Restrict`.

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

בכל שלב צרו בתיקייה `Keepers` דף מסוג **Razor Page** [כמו בשיעור 8]({{ '/taba/08-pages-and-forms/' | relative_url }}#razor-page). לכל דף נוצרים יחד הקבצים `.cshtml` ו־`.cshtml.cs`. התחילו בכל פעם בקובץ ה־C#.

## 1. מציגים את המטפלים ומוסיפים מטפל

צרו את הדפים `Index` ו־`Create`. נתחיל ברשימה כי אחרי שמירת מטפל חדש נחזור אליה בעזרת `RedirectToPage("Index")`.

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
    </li>
}
</ul>
````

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

### כלי עבודה חדש — השוואת קבצים

{: .box-note}
אפשר להציג שני קבצים מהפרויקט זה לצד זה ולראות אילו שורות השתנו ואילו מילים שונות בתוך שורה. ההשוואה פועלת גם בלי Git.

שמרו את הקבצים. בעץ הפרויקט פתחו את התיקיות `Pages/Animals` ו־`Pages/Keepers`. בחרו את `Create.cshtml` בתיקייה הראשונה, החזיקו את המקש `Ctrl` ולחצו על `Create.cshtml` בתיקייה השנייה.

- **Visual Studio** — בחלון **Solution Explorer** לחצו לחיצה ימנית על אחד משני הקבצים המסומנים ובחרו **Compare Selected**. [להדגמה של Microsoft](https://devblogs.microsoft.com/visualstudio/new-in-visual-studio-compare-files-with-solution-explorer/)
- **Rider** — בחלון **Explorer** לחצו לחיצה ימנית על אחד משני הקבצים המסומנים ובחרו **Compare Files**. [להוראות של JetBrains](https://www.jetbrains.com/help/rider/Comparing_Files_and_Folders.html)

#### השוואה ראשונה — מה רואים בטופס?

מצאו בשני הטפסים את שדה השם. מה השתנה בערך של `asp-for`? מצאו גם את השורה שמציגה שגיאות ואת כפתור השמירה. אילו שדות מופיעים רק בטופס החיה?

#### השוואה שנייה — מה קורה כששומרים?

סגרו את חלון ההשוואה וחזרו על הפעולה עם הקבצים `Pages/Animals/Create.cshtml.cs` ו־`Pages/Keepers/Create.cshtml.cs`. אם קובץ ה־C# מוסתר, הרחיבו את החץ לצד `Create.cshtml` בעץ הפרויקט.

1. מצאו בשני הקבצים את `OnPostAsync`. מה קורה בכל אחד מהם אם `ModelState.IsValid` מחזיר `false`?
2. עקבו אחרי `Add`, אחריו `SaveChangesAsync` ולבסוף `RedirectToPage`. איך הקוד קובע לאיזו טבלה תתווסף הרשומה? לאיזו רשימה מגיעים בכל דף אחרי השמירה?
3. חפשו את `LoadKeepersAsync` בקוד של טופס החיה. איזה רכיב בטופס זקוק לנתונים האלה? מדוע אפשר לוותר על הפעולה בטופס המטפל?

{: .box-success}
דמיינו שנוסיף מחלקה בשם `Veterinarian` לייצוג וטרינר. אילו חלקים בטופס ההוספה ובקוד השמירה תוכלו לתכנן כבר עכשיו, עוד לפני שתדעו אילו פרטים נשמור על כל וטרינר?

### `Pages/Shared/_Layout.cshtml`

מצאו בתפריט את הקישור **החיות** שהוספתם בשיעור 13. מיד אחריו הוסיפו קישור ל**מטפלים** באותו מבנה. העתיקו את השורות החדשות בלי סימני ה־`+`.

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

### מריצים ובודקים את ההוספה

{: .box-note}
בשיעור 19 כבר עדכנתם את המסד במיגרציה `AddKeepers`. בשיעור הזה נשתמש בטבלאות הקיימות בלי לשנות את המבנה שלהן, ולכן אין צורך במיגרציה נוספת.

1. הריצו את האתר, פתחו את **מטפלים** ולחצו על **הוספת מטפל**. הזינו שם ושמרו. ודאו שהשם מופיע ברשימת המטפלים.
2. עברו אל **החיות** ופתחו חיה לעריכה. בחרו במטפל החדש ושמרו. בדקו ששמו מופיע לצד החיה ברשימת החיות.

## 2. עורכים את שם המטפל

עצרו את ההרצה וצרו את הדף `Edit`. נשנה את שם המטפל ונבדוק מה קורה לחיה ששייכנו אליו.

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

### מוסיפים קישור לעריכה ברשימת המטפלים

ב־`Pages/Keepers/Index.cshtml` הוסיפו את הקישור בתוך הלולאה, כדי שכל שורה תשלח את המזהה של המטפל המתאים.

````diff
         <span class="me-auto">@keeper.Name</span>
+        <a asp-page="Edit" asp-route-id="@keeper.Id">עריכה</a>
     </li>
````

### מריצים ובודקים את העריכה

1. הריצו שוב את האתר. פתחו את **מטפלים** ולחצו על **עריכה** ליד המטפל שיצרתם.
2. שנו את שמו ושמרו. בדקו שהשם התעדכן ברשימת המטפלים.
3. עברו אל **החיות**. האם השם החדש מופיע לצד אותה חיה גם בלי שערכתם אותה שוב? הסבירו מה נשאר קבוע ב־`KeeperId`.

## 3. מוחקים מטפל רק כשאין לו חיות

עצרו את ההרצה וצרו את הדף `Delete`. השאירו בינתיים את החיה משויכת למטפל שיצרתם כדי שתוכלו לבדוק את חסימת המחיקה.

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

### מוסיפים קישור למחיקה ברשימת המטפלים

ב־`Pages/Keepers/Index.cshtml` הוסיפו את הקישור בתוך הלולאה, כדי שכל שורה תשלח את המזהה של המטפל המתאים.

````diff
         <a asp-page="Edit" asp-route-id="@keeper.Id">עריכה</a>
+        <a asp-page="Delete" asp-route-id="@keeper.Id">מחיקה</a>
     </li>
````

### מריצים ובודקים את המחיקה

1. הריצו שוב את האתר. פתחו את **מטפלים**, לחצו על **מחיקה** ליד המטפל שיצרתם ואז על **אישור מחיקה**. ודאו שמופיעה הודעה שמסבירה מדוע המחיקה נחסמה ושהחיה עדיין משויכת אליו.
2. ערכו את החיה, החזירו אותה ל״צוות המקלט״ ושמרו.
3. נסו שוב למחוק את המטפל שיצרתם. ודאו שהוא הוסר מרשימת המטפלים ושהחיה נשארה ברשימת החיות.

## משימה אישית ובדיקת הבנה

שייכו שתי חיות למטפל חדש והעבירו רק אחת מהן ל״צוות המקלט״. מה יקרה כשתנסו למחוק את המטפל החדש? בדקו את התחזית שלכם והסבירו מדוע מחיקה אוטומטית של החיות אינה מתאימה כאן.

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

- [המשך: 21 — מפרסמים את האתר ב־Railway]({{ '/taba/21-reserved/' | relative_url }})
<!-- lesson-next:end -->
