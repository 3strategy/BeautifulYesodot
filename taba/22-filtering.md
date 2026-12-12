---
layout: page
title: "22 — מחפשים ומסננים נתונים"
subtitle: שאילתות LINQ פשוטות לפי שם ומטפל; רשימת תוצאות ומצב ללא תוצאות
lang: he
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 23
track: extension
published: true
companion_commit: 5558a52e9c7eda905a0d375f9b8dc6ab135d0df3
companion_previous: b0ae1207de6baa0a51421c8458f8f4b3c87acee3
---

{: .box-note}
נוסיף חיפוש לפי שם וסינון לפי מטפל. נשלב תנאים בשאילתת LINQ ונציג את החיות שמתאימות לבחירה שלנו.

<!-- lesson-back:start -->
[הפרק הקודם: 21 — מפרסמים את האתר ב־Railway]({{ '/taba/21-reserved/' | relative_url }}){: data-sequence-nav="prev"} · [הפרק הבא: 23 — הרשמה וכניסה עם Microsoft Identity]({{ '/taba/23-local-identity/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/5558a52e9c7eda905a0d375f9b8dc6ab135d0df3) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/b0ae1207de6baa0a51421c8458f8f4b3c87acee3...5558a52e9c7eda905a0d375f9b8dc6ab135d0df3)
-->

מתחילים מרשימת החיות של [שיעור 20]({{ '/taba/20-keeper-crud/' | relative_url }}). גם אם דילגתם על Railway, תוכלו לבצע את כל שלבי החיפוש במחשב. נשנה רק את שני הקבצים של דף החיות ונשאיר את `Program.cs` כפי שהוא.

## מה נלמד

- לבנות Where בהדרגה.
- להבחין בין GET לחיפוש לבין POST לשינוי.
- לשמור את אפשרויות החיפוש בכתובת.

## מצמצמים לפני שטוענים

המשתנה query מתאר שאילתה שעדיין לא בוצעה. כל Where מוסיף תנאי. ToListAsync מבצע את הקריאה. Contains כאן הוא חיפוש פשוט לפי טקסט; אין הבטחה לחיפוש חכם או להתעלמות מאותיות גדולות בכל שפה.

הטופס משתמש ב־GET, כך שאפשר להעתיק את כתובת החיפוש. אין צורך במיגרציה כי לא שינינו מבנה נתונים.

## השינויים בקוד

{: .box-note}
בקטעי הקוד החליפו את `YourProject` בקידומת מרחב השמות של הפרויקט שלכם. תמצאו אותה לפני `.Pages` בשורת `namespace` שבקובץ `Pages/Index.cshtml.cs`.

### `Pages/Animals/Index.cshtml.cs`

התחילו בקובץ ה־C#. נגדיר את `Search` ואת `KeeperId` ונכין את רשימת המטפלים `KeeperOptions` עבור הטופס. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
+using Microsoft.AspNetCore.Mvc;
 using Microsoft.AspNetCore.Mvc.RazorPages;
+using Microsoft.AspNetCore.Mvc.Rendering;
 using Microsoft.EntityFrameworkCore;
 using YourProject.Data;
 using YourProject.Models;

 namespace YourProject.Pages.Animals;

 /// <summary>קורא חיות מהמסד בלי לשנות אותן.</summary>
 public class IndexModel(AppDbContext db) : PageModel
 {
+    [BindProperty(SupportsGet = true)]
+    public string? Search { get; set; }
+    [BindProperty(SupportsGet = true)]
+    public int? KeeperId { get; set; }
+    public SelectList KeeperOptions { get; private set; } = new(Array.Empty<Keeper>(), "Id", "Name");
     public List<Animal> Animals { get; private set; } = new();

     /// <summary>טוען את הרשומות לפי שם לצורך תצוגה.</summary>
     public async Task OnGetAsync()
     {
-        Animals = await db.Animals.AsNoTracking().Include(a => a.Keeper).OrderBy(a => a.Name).ToListAsync();
+        var query = db.Animals.AsNoTracking().Include(a => a.Keeper).AsQueryable();
+        if (!string.IsNullOrWhiteSpace(Search))
+        {
+            string term = Search.Trim();
+            query = query.Where(a => a.Name.Contains(term));
+        }
+        if (KeeperId.HasValue) query = query.Where(a => a.KeeperId == KeeperId.Value);
+        Animals = await query.OrderBy(a => a.Name).ToListAsync();
+        KeeperOptions = new SelectList(await db.Keepers.OrderBy(k => k.Name).ToListAsync(), "Id", "Name");
     }
 }
````

### `Pages/Animals/Index.cshtml`

שמרו את קובץ ה־C# ועברו לקובץ התצוגה. הוסיפו את הטופס מתחת לקישור להוספת חיה ועדכנו את ההודעה שמופיעה כשהרשימה ריקה. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
     ViewData["Title"] = "החיות";
 }
 <h1>החיות שלנו</h1>
 <a asp-page="Create" class="btn btn-primary mb-4">הוספת חיה</a>
+<form method="get" class="row g-3 mb-4">
+    <div class="col-md-5"><label asp-for="Search" class="form-label">חיפוש לפי שם</label><input asp-for="Search" class="form-control" /></div>
+    <div class="col-md-4"><label asp-for="KeeperId" class="form-label">מטפל</label><select asp-for="KeeperId" asp-items="Model.KeeperOptions" class="form-select"><option value="">כל המטפלים</option></select></div>
+    <div class="col-md-3 align-self-end"><button class="btn btn-primary">סינון</button> <a asp-page="Index">ניקוי</a></div>
+</form>
 @if (Model.Animals.Count == 0)
 {
-    <p class="alert alert-info">עוד אין חיות. הוסיפו את הראשונה באמצעות הכפתור.</p>
+    <p class="alert alert-info">אין חיות להצגה. אפשר לנקות את הסינון או להוסיף חיה.</p>
 }
 <div class="row g-4">
 @foreach (var animal in Model.Animals)
 {
````

## מריצים ובודקים

פתחו את `/Animals` במחשב. לצורך הבדיקה הוסיפו שתי חיות בשם ״לונה״ ו״לוטם״ ושייכו כל אחת למטפל אחר.

1. הקלידו ״לו״ ולחצו על **סינון**. שתי החיות צריכות להופיע.
2. השאירו את הטקסט ובחרו במטפל של לונה. לחצו שוב על **סינון**. למה לוטם נעלמה?
3. העתיקו את הכתובת ללשונית חדשה. בדקו שהשם והמטפל נשמרו בטופס ושהתוצאות זהות.
4. חפשו שם שאינו קיים ובדקו שמופיעה הודעה. לחצו על **ניקוי** וודאו ששתי החיות חזרו לרשימה.

## משימה אישית ובדיקת הבנה

בדקו שלושה חיפושים ותעדו תוצאה צפויה. הסבירו מדוע סינון אינו מחיקה.

<div markdown="1" class="box-warning" id="railway-autodeploy">

### פרסמתם ב־Railway בשיעור 21? בדקו מה עומד לעלות לשרת

- **אם הוספתם רק את החיפוש**, בצעו Commit ו־Push לענף המחובר. המתינו שהפריסה תסומן **Active** ופתחו בטלפון את `/Animals` בכתובת הציבורית. חפשו חיה שמופיעה בשרת, כי הנתונים מהמחשב נשארים במחשב. אם הרשימה ריקה, הוסיפו מטפל וחיית תרגול ובדקו את הסינון. **כעת כבו את הפריסה האוטומטית.**
- **אם כבר הוספתם את קוד החשבונות משיעור 23**, כבו את הפריסה האוטומטית **לפני ה־Push הבא** ובדקו את החיפוש ב־`localhost`. אפשר להשלים את שיעור 22 גם אחרי יצירת מסד החשבונות. הסינון משנה רק את שני הקבצים של דף החיות ואין צורך לבטל מיגרציות.

<div class="two-columns">
<div markdown="1" class="column">

1. ב־Railway פתחו את כרטיס השירות ובחרו **Settings → Source**.
2. תחת **Branch connected to production** מצאו את השורה **Auto deploys when pushed to GitHub**.
3. לחצו על **Disable** בשורה התחתונה. השאירו את הענף מחובר. הכפתור **Disconnect** בשורה שמעל מנתק את הענף.

</div>
<div markdown="1" class="column">

![הכפתור Disable נמצא מימין בשורה התחתונה, מתחת ל־Disconnect]({{ '/assets/img/taba/railway-disable-autodeploy.jpg' | relative_url }})

</div>
</div>

**מה יקרה אם נשאיר את [הפריסה האוטומטית](https://docs.railway.com/deployments/github-autodeploys) פעילה?** כל Push לענף המחובר יפעיל פריסה, גם כשהקוד של שיעור 23 עדיין מיועד לתרגול במחשב. דף הבית עשוי להיפתח כרגיל, אבל בהרשמה או בכניסה עלולות להופיע שגיאות.

- **טבלאות חסרות.** בשיעור 21 הגדרנו את `Migrate()` בשרת רק עבור `AppDbContext`, שמנהל את `App.db`. המיגרציה של `AuthDbContext` שנריץ במחשב תיצור את טבלאות החשבונות רק במחשב. גם עריכת הפרופיל בשיעור 24 תלויה בטבלאות האלה.
- **חשבונות עלולים להיעלם.** גם אם ניצור בשרת את טבלאות החשבונות, הקוד של שיעור 23 שומר את `Accounts.db` מחוץ לתיקיית ה־Volume. בפריסה הבאה הקובץ עלול להימחק יחד עם החשבונות והפרופילים.

**אחרי הכיבוי** המשיכו לבצע Commit ו־Push ל־GitHub. בדקו שהשינוי הבא מופיע ב־GitHub ושב־**Deployments** לא התחילה פריסה חדשה. את החשבונות תרגלו ב־`localhost` בלבד.

**כבר ביצעתם Push עם קוד החשבונות?** בדקו ב־**Deployments** איזה Commit מסומן **Active**. הכיבוי מונע פריסות אוטומטיות עתידיות ומשאיר את הגרסה הפעילה באתר. אם גרסת החשבונות כבר עלתה, הימנעו מהרשמה באתר הציבורי.

**מתי חוזרים לפרסם?** ב[שיעור 27]({{ '/taba/27-reserved/' | relative_url }}) נכין את שני המסדים לפריסה ונראה איך לחדש את הפרסום גם אם ניתקתם את הענף.

</div>

{: .box-success}
בסיום שינוי משמעותי: בדקו את ה־diff, בצעו Stage, כתבו הודעת commit שמתארת מה שיניתם, ובצעו Push. ודאו ב־GitHub שהשינוי הגיע. נדרשים לפחות 50 commits משמעותיים לאורך השנה, גם למי שעובד תמיד באותו מחשב נייד.

{: .box-note}
AI יכול לעזור להבין הודעת שגיאה ולנפות תקלה. אתם אחראים לכתוב, לבדוק ולהסביר את הקוד; אין להפעיל סוכן שיכתוב את הפרויקט.

<!-- lesson-next:start -->
---

## המשך

- [המשך: 23 — הרשמה וכניסה עם Microsoft Identity]({{ '/taba/23-local-identity/' | relative_url }})
<!-- lesson-next:end -->
