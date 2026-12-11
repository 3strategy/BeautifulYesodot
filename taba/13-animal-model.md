---
layout: page
title: "13 — מכרטיס HTML לאובייקט Animal"
subtitle: מגדירים תכונות של חיה ומציגים אובייקטים בכרטיסים
lang: he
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
נגדיר מחלקת Animal עם שם, תיאור ותמונה. ניצור ממנה אובייקטים ונציג כרטיס באתר לכל חיה.

<!-- lesson-back:start -->
[הפרק הקודם: 12 — הדף הדינמי הראשון]({{ '/taba/12-first-dynamic-page/' | relative_url }}){: data-sequence-nav="prev"} · [הפרק הבא: 14 — מעבדת האובייקטים]({{ '/taba/14-reserved/' | relative_url }}){: data-sequence-nav="next"}

במסך מגע אפשר להחליק ימינה לפרק הבא ושמאלה לפרק הקודם.
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/fa36fed1fc7b6642eae874a816cf782b2577e68f) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/98ed9acb039c2d584629f2f45eeb1b0660e931f2...fa36fed1fc7b6642eae874a816cf782b2577e68f)
-->

## מה נלמד

- להגדיר תכונות של Animal.
- ליצור מופע ולאתחל אותו.
- להציג כמה תכונות של אותו אובייקט.

## מה שייך לחיה אחת?

שם, תיאור ונתיב תמונה שייכים לאותה חיה. Id מזהה רשומה, ואינו המיקום שלה בלולאה. התכונות עם get ו־set מאפשרות לקרוא ולעדכן ערכים. הערכים ההתחלתיים מונעים null במחרוזות. כרגע OnGet יוצרת דוגמה בכל בקשה: זו עדיין אינה שמירה.

## השינויים בקוד

{: .box-note}
בקטעי הקוד החליפו את `YourProject` בקידומת מרחב השמות של הפרויקט שלכם. תמצאו אותה לפני `.Pages` בשורת `namespace` שבקובץ `Pages/Index.cshtml.cs`.

### `Models/Animal.cs`

{: .box-note .object-lab-note}
רוצים לראות מה קורה בתוך עצם לפני שממשיכים? פתחו את [מעבדת האובייקטים — עצמים, `gs` ותכונות]({{ '/labs/object-lab/' | relative_url }}#objects). תרגלו פעולות מלאות ואז גלו מה מסתתר מאחורי `get` ו־`set`.

קובץ חדש. צרו את `Models/Animal.cs` והדביקו את התוכן הבא:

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

### יוצרים דף Razor בתיקייה `Pages/Animals`

לחצו לחיצה ימנית על `Pages` וצרו בתוכה תיקייה בשם `Animals`. ב־Visual Studio בחרו **Add → New Folder**. הפעם יוצרים את `Index` **בתוך `Animals`**. דף הבית `Pages/Index.cshtml` נשאר במקומו.

בתיקייה `Animals` צרו **Razor Page** בשם `Index` [כמו בשיעור 8]({{ '/taba/08-pages-and-forms/' | relative_url }}#razor-page). ב־Visual Studio וב־Rider לחצו לחיצה ימנית על `Animals` ובחרו **Add → Razor Page**. ב־Visual Studio בחרו **Razor Page - Empty**. פתחו קודם את `Index.cshtml.cs` שנוצר עם הדף.

### `Pages/Animals/Index.cshtml.cs`

החליפו את תוכן הקובץ שנוצר בקוד הבא ושמרו.

````csharp
using Microsoft.AspNetCore.Mvc.RazorPages;
using YourProject.Models;

namespace YourProject.Pages.Animals;

/// <summary>מציג כרטיסים מתוך אובייקטים של Animal.</summary>
public class IndexModel : PageModel
{
    public List<Animal> Animals { get; private set; } = new();

    /// <summary>יוצר אובייקט לדוגמה לכל בקשה, ללא שמירה.</summary>
    public void OnGet()
    {
        Animals = new List<Animal>
        {
            new Animal { Id = 1, Name = "נורי", Description = "שועל סקרן שאוהב ללמוד." }
        };
    }
}
````

### `Pages/Animals/Index.cshtml`

עברו לקובץ התצוגה של אותו דף והחליפו את תוכנו בקוד הבא.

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

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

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

## מריצים ובודקים

1. ב־/Animals מופיע כרטיס נורי.
2. הוסיפו אובייקט שני וקבלו כרטיס שני.
3. הסבירו מה ההבדל בין Animal לבין animal שב־foreach.

## משימה אישית ובדיקת הבנה

התאימו את השם והתיאור לנושא שלכם. שימרו בשלב זה את מבנה ארבע התכונות כדי שהמעבר למסד יהיה קטן וברור.

{: .box-success}
בסיום שינוי משמעותי: בדקו את ה־diff, בצעו Stage, כתבו הודעת commit שמתארת מה שיניתם, ובצעו Push. ודאו ב־GitHub שהשינוי הגיע. נדרשים לפחות 50 commits משמעותיים לאורך השנה, גם למי שעובד תמיד באותו מחשב נייד.

{: .box-note}
AI יכול לעזור להבין הודעת שגיאה ולנפות תקלה. אתם אחראים לכתוב, לבדוק ולהסביר את הקוד; אין להפעיל סוכן שיכתוב את הפרויקט.

<!-- teacher-notes:start
class_periods: 3

לתזמן לאחר היכרות עם מחלקות ותכונות ב־C#.
teacher-notes:end -->

<!-- lesson-next:start -->
---

## המשך

- [המשך: 14 — מעבדת האובייקטים]({{ '/taba/14-reserved/' | relative_url }})
<!-- lesson-next:end -->
