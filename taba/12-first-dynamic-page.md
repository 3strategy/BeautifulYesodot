---
layout: page
title: "12 — הדף הדינמי הראשון"
subtitle: מציגים נתונים עם תנאים ולולאות ב־Razor
lang: he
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
נציג בדף טקסט ורשימת שמות שמגיעים מ־C#. נשתמש בתנאי כדי לטפל ברשימה ריקה ובלולאה כדי ליצור שורה לכל שם.

<!-- lesson-back:start -->
[הפרק הקודם: 11 — מבינים את Razor Pages ואת התבנית המשותפת]({{ '/taba/11-razor-layout/' | relative_url }}){: data-sequence-nav="prev"} · [הפרק הבא: 13 — מכרטיס HTML לאובייקט Animal]({{ '/taba/13-animal-model/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

{% include lesson-player.html id="taba/razor" lang=page.lang %}

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/98ed9acb039c2d584629f2f45eeb1b0660e931f2) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/2307d2e1aa18db15dd9675c618ace510fe87528c...98ed9acb039c2d584629f2f45eeb1b0660e931f2)
-->

## מה נלמד

- להציג ערך דרך Model.
- לשלב if ו־foreach ב־Razor.
- להבחין בין נתונים בזיכרון לבין נתונים שנשמרו.

{: .box-note}
בקטעי הקוד החליפו את `YourProject` בקידומת מרחב השמות של הפרויקט שלכם. תמצאו אותה לפני `.Pages` בשורת `namespace` שבקובץ `Pages/Index.cshtml.cs`.
## מה מכין המודל ומה מציג הדף?

בשיעור הקודם `GuideModel` הכין מאמר אחד. הפעם נרצה להציג ברכה ורשימת שמות. נתחיל ב־`DiscoverModel` ונכין בו שתי תכונות שהדף יוכל לקרוא.

בכל פעם שהדפדפן מבקש את `/Discover`, הפעולה `OnGet` מציבה ברכה ב־`Greeting` ויוצרת ב־`Names` רשימה חדשה של מחרוזות (`List<string>`). הרשימה נמצאת בזיכרון ונוצרת מחדש מהקוד בכל בקשה.

## השינויים בקוד

### יוצרים דף Razor בשם `Discover`

בתיקייה `Pages` צרו **דף Razor אחד**. ב־**Visual Studio** לחצו לחיצה ימנית על `Pages` ובחרו **Add → Razor Page… → Razor Page - Empty**, תנו לדף את השם `Discover.cshtml` ולחצו **Add**. ב־**Rider** בחרו **Add → Razor Page** עם קובץ C# נלווה והזינו `Discover`.

בדקו שבתיקייה `Pages` נוצרו **שני קבצים** באותה פעולה, `Discover.cshtml` ו־`Discover.cshtml.cs`. אם רואים רק את הראשון, לחצו על החץ לידו כדי לחשוף את קובץ ה־C#.

### `Pages/Discover.cshtml.cs`

החליפו את כל תוכן הקובץ בקוד הבא, התאימו את `YourProject` בשורת `namespace` ושמרו.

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

עברו ל־`Discover.cshtml` שנוצר עם המודל. החליפו את כל תוכנו בקוד הבא. בשורת `@model` החליפו את `YourProject` באותו שם שכתבתם בקובץ ה־C#.

נסו להקליד את הכותרת בעצמכם. אחרי שכתבתם את השורות שמעליה, הקלידו `<h1>@Model.` ועצרו אחרי הנקודה. אילו שתי תכונות מהקובץ ששמרתם אתם מזהים בהשלמה האוטומטית? בחרו ב־`Greeting`, סגרו את הכותרת ב־`</h1>` והשלימו את הדף לפי הדוגמה.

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

שימו לב לאות הראשונה. `@model` באות קטנה קובע שהדף עובד עם `DiscoverModel`. דרך `Model` באות גדולה קוראים את הערכים שהכינה `OnGet`. אם `Names` ריקה, מוצגת הודעה. אחרת `foreach` יוצרת פריט `<li>` לכל שם.

### `Pages/Shared/_Layout.cshtml`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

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

## מריצים ובודקים

1. לחצו על **מגלים** בתפריט. בדקו שהברכה מופיעה בכותרת ושהשם השני ב־`Names` מופיע בשורה השנייה ברשימה.
2. הוסיפו שם ל־`Names` בתוך `OnGet` ב־`Discover.cshtml.cs`. שמרו, הריצו שוב ופתחו את `/Discover`. כמה שורות נוספו בלי ששיניתם את ה־HTML?
3. מחקו זמנית את כל השמות מתוך הסוגריים המסולסלים, כך שיישאר `Names = new List<string> { };`. הריצו שוב ובדקו שמופיעה ההודעה במקום הרשימה. החזירו את השמות.

## משימה אישית ובדיקת הבנה

כשהוספתם שם, כמה פעמים רץ גוף הלולאה? וכשהרשימה הייתה ריקה, איזו שורה בקוד קבעה מה יוצג במקומה? הסבירו מאיפה מגיעים השמות בכל רענון של הדף.

{: .box-success}
בסיום שינוי משמעותי: בדקו את ה־diff, בצעו Stage, כתבו הודעת commit שמתארת מה שיניתם, ובצעו Push. ודאו ב־GitHub שהשינוי הגיע. נדרשים לפחות 50 commits משמעותיים לאורך השנה, גם למי שעובד תמיד באותו מחשב נייד.

{: .box-note}
AI יכול לעזור להבין הודעת שגיאה ולנפות תקלה. אתם אחראים לכתוב, לבדוק ולהסביר את הקוד; אין להפעיל סוכן שיכתוב את הפרויקט.

<!-- teacher-notes:start
class_periods: 3

לתזמן לאחר תנאים ולולאות ב־C#. PageModel ותשתית האתחול מסופקים בדוגמה.
teacher-notes:end -->

<!-- lesson-next:start -->
---

## המשך

- [המשך: 13 — מכרטיס HTML לאובייקט Animal]({{ '/taba/13-animal-model/' | relative_url }})
<!-- lesson-next:end -->
