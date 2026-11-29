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
[הפרק הקודם: 21 — מקום לשיעור נוסף]({{ '/taba/21-reserved/' | relative_url }}){: data-sequence-nav="prev"} · [הפרק הבא: 23 — הרשמה וכניסה עם Microsoft Identity]({{ '/taba/23-local-identity/' | relative_url }}){: data-sequence-nav="next"}

במסך מגע אפשר להחליק ימינה לפרק הבא ושמאלה לפרק הקודם.
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/5558a52e9c7eda905a0d375f9b8dc6ab135d0df3) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/b0ae1207de6baa0a51421c8458f8f4b3c87acee3...5558a52e9c7eda905a0d375f9b8dc6ab135d0df3)
-->

## מה נלמד

- לבנות Where בהדרגה.
- להבחין בין GET לחיפוש לבין POST לשינוי.
- לשמור את אפשרויות החיפוש בכתובת.

## מתחילים מסונכרנים

פתחו את תיקיית הפרויקט הנכונה, בדקו שאין שינוי לא שמור והפעילו **Pull**. אם Git מציג התנגשות, פנו למורה; אל תמחקו עבודה ואל תבצעו Force Push.

## מצמצמים לפני שטוענים

המשתנה query מתאר שאילתה שעדיין לא בוצעה. כל Where מוסיף תנאי. ToListAsync מבצע את הקריאה. Contains כאן הוא חיפוש פשוט לפי טקסט; אין הבטחה לחיפוש חכם או להתעלמות מאותיות גדולות בכל שפה.

הטופס משתמש ב־GET, כך שאפשר להעתיק את כתובת החיפוש. אין צורך במיגרציה כי לא שינינו מבנה נתונים.

## השינויים בקוד

{: .box-note}
בקטעי הקוד החליפו את `YourProject` בקידומת מרחב השמות של הפרויקט שלכם. תמצאו אותה לפני `.Pages` בשורת `namespace` שבקובץ `Pages/Index.cshtml.cs`.

### `Pages/Animals/Index.cshtml`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
--- a/Pages/Animals/Index.cshtml
+++ b/Pages/Animals/Index.cshtml
@@ -4,11 +4,16 @@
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

### `Pages/Animals/Index.cshtml.cs`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
--- a/Pages/Animals/Index.cshtml.cs
+++ b/Pages/Animals/Index.cshtml.cs
@@ -1,5 +1,7 @@
+using Microsoft.AspNetCore.Mvc;
 using Microsoft.AspNetCore.Mvc.RazorPages;
+using Microsoft.AspNetCore.Mvc.Rendering;
 using Microsoft.EntityFrameworkCore;
 using YourProject.Data;
 using YourProject.Models;

@@ -7,12 +9,25 @@ namespace YourProject.Pages.Animals;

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

## מריצים ובודקים

1. חיפוש חלק משם מציג רק התאמות.
2. בחירת מטפל מצמצמת את הרשימה.
3. שם שאינו קיים מציג מצב ריק.
4. ניקוי חוזר לרשימה המלאה בלי למחוק נתונים.

## משימה אישית ובדיקת הבנה

בדקו שלושה חיפושים ותעדו תוצאה צפויה. הסבירו מדוע סינון אינו מחיקה.

{: .box-success}
בסיום שינוי משמעותי: בדקו את ה־diff, בצעו Stage, כתבו הודעת commit שמתארת מה שיניתם, ובצעו Push. ודאו ב־GitHub שהשינוי הגיע. נדרשים לפחות 50 commits משמעותיים לאורך השנה, גם למי שעובד תמיד באותו מחשב נייד.

{: .box-note}
AI יכול לעזור להבין הודעת שגיאה ולנפות תקלה. אתם אחראים לכתוב, לבדוק ולהסביר את הקוד; אין להפעיל סוכן שיכתוב את הפרויקט.

<!-- lesson-next:start -->
---

## המשך

- [המשך: 23 — הרשמה וכניסה עם Microsoft Identity]({{ '/taba/23-local-identity/' | relative_url }})
<!-- lesson-next:end -->
