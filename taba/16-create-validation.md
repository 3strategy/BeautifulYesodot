---
layout: page
title: "16 — מוסיפים חיה ובודקים קלט"
subtitle: טופס יצירה, שמירה וולידציה; עריכת תיאור Markdown ושימוש חוזר ברכיב התצוגה
lang: he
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
נבנה טופס להוספת חיה ונשמור את הפרטים במסד. נבדוק את הקלט ונציג הודעת תיקון כשחסר שם, תיאור או נתיב תמונה תקין.

<!-- lesson-back:start -->
[הפרק הקודם: 15 — הנתונים נשמרים עם EF Core ו־SQLite]({{ '/taba/15-ef-sqlite/' | relative_url }}){: data-sequence-nav="prev"} · [הפרק הבא: 17 — מעדכנים ומוחקים רשומות]({{ '/taba/17-edit-delete/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/74695cb50e2a89e83e455430447e06233becc92d) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/b5f18f08235b92724f86fba55cff23d9749b2818...74695cb50e2a89e83e455430447e06233becc92d)
-->

## מה נלמד

- לעקוב אחר GET → טופס → POST → שמירה → רשימה.
- להשתמש ב־Required וב־ModelState.
- לשמור תיאור Markdown כטקסט.

## 1. מתארים קלט תקין

המאפיינים שמעל התכונות הם כללי בדיקה. Required מחייב ערך ו־StringLength מגביל אורך. ImagePath הוא נתיב לתמונה שהוספנו ל־`wwwroot/images`. הבדיקה דורשת נתיב שמתחיל ב־`/images/` ומסתיים בסיומת תמונה מתאימה. השוו בין `/images/fox.svg` לבין נתיב שגוי ובדקו את ההודעה שמתקבלת.

## 2. מחברים את הטופס

`asp-for` יוצר שמות שדות שתואמים ל־Animal. `BindProperty` מקבל את הערכים לאחר POST. אם הקלט שגוי, מחזירים Page ומציגים שגיאות עם הערכים שכבר כתבתם. אם הקלט תקין, יוצרים אובייקט חדש ומעתיקים רק את השדות המותרים. המסד קובע את Id; לא מקבלים אותו מהגולש.

## 3. שומרים פעם אחת

Add מכינה הוספה; SaveChangesAsync מבצעת אותה. RedirectToPage מעביר לרשימה ומונע שליחה חוזרת של הטופס כשמרעננים. טופס Razor כולל אסימון נגד שליחה מזויפת; אין להסיר את ההגנה. הוולידציה כאן בצד השרת, גם אם הדפדפן אינו מציג בדיקה מקומית.

## השינויים בקוד

{: .box-note}
בקטעי הקוד החליפו את `YourProject` בקידומת מרחב השמות של הפרויקט שלכם. תמצאו אותה לפני `.Pages` בשורת `namespace` שבקובץ `Pages/Index.cshtml.cs`.

### `Models/Animal.cs`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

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

### יוצרים דף Razor בתיקייה `Pages/Animals`

בתיקייה `Animals` צרו **Razor Page** בשם `Create` [כמו בשיעור 8]({{ '/taba/08-pages-and-forms/' | relative_url }}#razor-page). פתחו קודם את `Create.cshtml.cs` שנוצר עם הדף.

### `Pages/Animals/Create.cshtml.cs`

החליפו את תוכן הקובץ שנוצר בקוד הבא ושמרו.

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

עברו לקובץ התצוגה של אותו דף והחליפו את תוכנו בקוד הבא.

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

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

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

## מעדכנים את מסד הנתונים לפני שמוסיפים חיות

<div markdown="1" class="box-warning">

**עצרו את האתר לפני הרצת פקודות המיגרציה.** לחצו על **Stop** בעורך, או על `Ctrl+C` בטרמינל שבו האתר רץ. לאחר העדכון תוכלו להפעיל שוב את האתר, לבדוק את הטופס ולבצע קומיט.

כמו ב[שיעור 15]({{ '/taba/15-ef-sqlite/' | relative_url }}#what-is-a-migration), הפקודה הראשונה יוצרת את קובצי המיגרציה והשנייה מחילה אותה על המסד המקומי. בשלב הזה ייתכן שהמיגרציה תהיה ריקה כי כללי הוולידציה אינם מחייבים שינוי בטבלת SQLite. גם במקרה הזה מחילים ושומרים אותה.

שמרו את שינויי הקוד ופתחו טרמינל בתיקיית הפרויקט שמכילה את קובץ ה־`.csproj`. הריצו כל פקודה בנפרד והמתינו שתסתיים בהצלחה.

אם בתיקיית `Migrations` כבר קיים קובץ ששמו מסתיים ב־`_AnimalValidation.cs`, הריצו רק את הפקודה השנייה.

```shell
dotnet ef migrations add AnimalValidation
dotnet ef database update
```

</div>

### כבר ניסיתם להוסיף חיות?

1. עצרו את הרצת האתר בכפתור **Stop** בעורך. אם הרצתם אותו בטרמינל, לחצו `Ctrl+C` בחלון שבו הוא רץ. אם פקודת EF כתבה `Build failed` וקובץ ה־`.exe` היה בשימוש, העצירה משחררת את הקובץ. אם הבנייה עדיין נכשלת, הריצו `dotnet build` באותה תיקייה ותקנו את השגיאה שמופיעה לפני שתמשיכו.
2. השלימו את המיגרציה לפי ההוראות שלמעלה. השאירו את `App.db` במקומו כדי לשמור על הנתונים שכבר הוזנו.
3. הפעילו את האתר ופתחו את רשימת החיות. אם החיה כבר מופיעה, היא נשמרה. אם היא חסרה, מלאו ושלחו שוב את הטופס.

## מריצים ובודקים

1. הוסיפו חיה עם שם ותיאור תקינים; היא מופיעה ברשימה.
2. שלחו שם ריק וקבלו שגיאה בלי רשומה חדשה.
3. הזינו כתובת תמונה חיצונית וקבלו הודעה לתיקון.
4. כבו והפעילו את האתר ובדקו שהחיה עדיין מופיעה.
5. הוסיפו לקומיט את קובצי המיגרציה ואת `AppDbContextModelSnapshot.cs` מתוך `Migrations`.

## משימה אישית ובדיקת הבנה

הוסיפו שני פריטים בנושא שלכם. תארו במילים שלכם את ההבדל בין Add לבין SaveChangesAsync. בצעו commits נפרדים למודל ולטופס אם אלו שינויים שלמדתם בנפרד.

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

- [המשך: 17 — מעדכנים ומוחקים רשומות]({{ '/taba/17-edit-delete/' | relative_url }})
<!-- lesson-next:end -->
