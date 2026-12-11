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

שם, תיאור ונתיב תמונה שייכים לאותה חיה. Id מזהה רשומה, ואינו המיקום שלה בלולאה. התכונות עם get ו־set מאפשרות לקרוא ולעדכן ערכים. הערכים ההתחלתיים מונעים null במחרוזות. בכל בקשה `OnGet` יוצרת את רשימת החיות מחדש. הנתונים עדיין אינם נשמרים.

## איפה יוצרים את התיקיות והקבצים?

צרו שתי תיקיות. לחצו לחיצה ימנית על הפריט המתאים בעץ הפרויקט ובחרו באפשרות להוספת תיקייה חדשה (ב־Visual Studio בחרו **Add → New Folder**).

1. לחצו על **שם הפרויקט** וצרו תיקייה בשם `Models`. היא צריכה להופיע **לצד** `Pages`, באותה רמה.
2. לחצו על **`Pages`** וצרו **בתוכה** תיקייה בשם `Animals`.

כך ייראה החלק הרלוונטי בעץ הפרויקט אחרי שתוסיפו את הקבצים בשלבים הבאים.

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
שימו לב לשני זוגות הקבצים בשם `Index`. ערכו רק את הזוג שבתוך `Pages/Animals`. שני הקבצים שנמצאים ישירות תחת `Pages` שייכים לדף הבית. השאירו אותם ללא שינוי.

## השינויים בקוד

{: .box-note}
בקטעי הקוד החליפו את `YourProject` בקידומת מרחב השמות של הפרויקט שלכם. תמצאו אותה לפני `.Pages` בשורת `namespace` שבקובץ `Pages/Index.cshtml.cs`.

### יוצרים מחלקת C# רגילה בתיקייה `Models`

{: .box-success .object-lab-note}
רוצים לראות מה קורה בתוך עצם לפני שממשיכים? פתחו את [מעבדת האובייקטים — עצמים, `gs` ותכונות]({{ '/labs/object-lab/' | relative_url }}#objects). תרגלו פעולות מלאות ואז גלו מה מסתתר מאחורי `get` ו־`set`.

לחצו לחיצה ימנית על `Models`, בחרו **Add** ואז **Class** ובחרו בשם `Animal` (ביחיד). כאן מגדירים את הנתונים של חיה אחת, ולכן **אין לבחור Razor Page**. נוצר קובץ אחד בלבד, `Models/Animal.cs`. החליפו את תוכנו בקוד הבא.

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

### יוצרים דף Razor בשם Index בתיקייה `Pages/Animals`

כעת ניצור דף שמציג את החיות באתר. בחרו בתיקייה `Animals` (ברבים) שיצרתם בתוך `Pages`.

בתיקייה `Animals` צרו **Razor Page** בשם `Index` [כמו בשיעור 8]({{ '/taba/08-pages-and-forms/' | relative_url }}#razor-page). ב־Visual Studio וב־Rider לחצו לחיצה ימנית על `Animals` ובחרו **Add → Razor Page**. ב־Visual Studio בחרו **Razor Page - Empty**. יצירת הדף מוסיפה שני קבצים יחד. אין צורך ליצור מחלקה נוספת. פתחו תחילה את `Index.cshtml.cs`.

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
כל `new Animal` יוצר אובייקט נפרד עם מזהה, שם ותיאור משלו. לשלוש החיות יש אותה תמונה כי בכולן השארנו את ערך ברירת המחדל של `ImagePath`. כמה פעמים ירוץ גוף הלולאה `foreach` בדף התצוגה?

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

פתחו את קובץ הפריסה הקיים. בתפריט הניווט, מיד אחרי פריט **מגלים**, הוסיפו קישור לדף **החיות**. הוסיפו רק את שלוש השורות המסומנות ב־`+`, בלי סימני ה־`+` עצמם.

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

1. הריצו את האתר ולחצו על **החיות** בתפריט. ודאו שבכתובת `/Animals` מופיעים שלושה כרטיסים — נורי, לונה ופז.
2. שנו רק את התיאור של לונה ב־`OnGet`. הריצו שוב ובדקו איזה כרטיס השתנה.
3. הוסיפו לרשימה חיה רביעית עם `Id` חדש. בדקו שמופיע כרטיס נוסף בלי ששיניתם את ה־HTML.
4. הסבירו מה ההבדל בין Animal לבין animal שב־foreach.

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
