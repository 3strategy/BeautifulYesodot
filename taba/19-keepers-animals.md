---
layout: page
title: "19 — מטפל וחיות: קשר אחד־לרבים"
subtitle: Keeper ו־KeeperId, בחירה בטופס והצגת שם המטפל; מניעת מחיקת מטפל עם חיות; המטפל אינו חשבון כניסה
lang: he
full-width: true
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 20
track: extension
published: true
companion_commit: 29e43eb541435c0b2bed9bd14841af47bc246b4f
companion_previous: 0c0c792177b8e55c202e007909d5ea5d0e856589
---

{: .box-note}
נוסיף מטפלים ונשייך כל חיה למטפל באמצעות רשימת בחירה. נציג את שם המטפל לצד החיה ונראה איך שתי טבלאות מתחברות.

<!-- lesson-back:start -->
[הפרק הקודם: 18 — ביקורת עמיתים ולמידה משותפת]({{ '/taba/18-core-project/' | relative_url }}){: data-sequence-nav="prev"} · [הפרק הבא: 20 — מנהלים מטפלים: CRUD וקשר קיים]({{ '/taba/20-keeper-crud/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/29e43eb541435c0b2bed9bd14841af47bc246b4f) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/0c0c792177b8e55c202e007909d5ea5d0e856589...29e43eb541435c0b2bed9bd14841af47bc246b4f)
-->

## איך יודעים מי מטפל בלונה, במילו ובנלה?

בטבלת `Animals` יש לכל חיה מזהה משלה. עקבו אחרי החצים ובדקו איך שלוש חיות שונות מגיעות לאותה שורה בטבלת `Keepers`.

<div markdown="1" style="--text-col: #0d8178; text-align: center;">

```mermaid
%%{init: {"flowchart": {"curve": "bumpX", "nodeSpacing": 16, "rankSpacing": 70, "padding": 12, "subGraphTitleMargin": {"top": 6, "bottom": 22}}}}%%
flowchart RL
    subgraph animals["Animals · חיות"]
        luna("<b>לונה</b> · Id = 12<br/><b>KeeperId = 1</b>"):::animal
        milo("<b>מילו</b> · Id = 23<br/><b>KeeperId = 1</b>"):::animal
        nala("<b>נלה</b> · Id = 34<br/><b>KeeperId = 1</b>"):::animal
    end
    subgraph keepers["Keepers · מטפלים"]
        team("<b>Id = 1</b><br/>צוות המקלט"):::keeper
    end
    luna --> team
    milo --> team
    nala --> team
    classDef animal fill:#e0f2fe,stroke:#0369a1,color:#0c3858,stroke-width:1.5px
    classDef keeper fill:#ccfbef,stroke:#08796c,color:#064e46,stroke-width:2px
    style animals fill:#f5faff,stroke:#93c5e8,color:#0c3858
    style keepers fill:#f0fdfa,stroke:#72c8b9,color:#064e46
```

</div>

### מפתח ראשי (Primary Key, PK)

בשתי הטבלאות שבתרשים בחרנו בעמודה `Id` כמפתח הראשי. לכל רשומה חייב להיות מזהה, והוא חייב להיות **ייחודי (Unique)** בתוך הטבלה. כלומר, לשתי רשומות באותה טבלה אסור שיהיה אותו מזהה.

למשל, ללונה יש `Id = 12`. אם ננסה להוסיף לטבלת `Animals` חיה נוספת עם `Id = 12`, מסד הנתונים ידחה את ההוספה. לעומת זאת, למטפל בטבלת `Keepers` מותר שיהיה `Id = 12`, כי זו טבלה אחרת.

### מפתח זר (Foreign Key, FK)

בטבלת `Animals` העמודה `KeeperId` היא מפתח זר שמפנה למפתח הראשי `Id` בטבלת `Keepers`. שימו לב בתרשים שהערך `KeeperId = 1` חוזר אצל שלוש החיות. כולן שייכות לאותו מטפל, ״צוות המקלט״. זהו **קשר אחד־לרבים**.

כדי להוסיף חיה עם `KeeperId = 2`, חייבת כבר להיות בטבלת `Keepers` רשומה עם `Id = 2`. אם אין מטפלת כזאת, מסד הנתונים ידחה את ההוספה. לכן נצטרך קודם להוסיף את המטפלת ורק אז לשייך לה חיה. אותו כלל חל גם כשמשנים את המטפל של חיה קיימת.

לחיות שנשמרו לפני השיעור אנחנו מאפשרים זמנית ערך `NULL` ב־`KeeperId`. פירושו שעדיין לא בחרנו מטפל. ברגע שנשמור מספר בשדה הזה, הוא חייב להפנות למטפל קיים.

{: .box-note}
**שלמות הנתונים (Database Integrity)** היא השמירה על הכללים שמבטיחים שהנתונים במסד יהיו תקינים ועקביים. ייחודיות המפתח הראשי היא אחד הכללים האלה. הכלל שמבטיח שכל הפניה בין טבלאות מובילה לרשומה קיימת נקרא **שלמות הקשרים (Referential Integrity)**. לכן גם נמנע מחיקה של מטפל כל עוד יש חיות שמפנות אליו.

{: .box-success}
נניח שמילו עובר למטפלת שהמזהה שלה הוא `2`. מה תבדקו בטבלת `Keepers` לפני השינוי? איזה שדה בשורה של מילו תשנו, ומה יישאר הערך של `Animals.Id` בשורה שלו?

## מה נלמד

- להבחין בין מזהה זר לבין שם לתצוגה.
- לבחור רשומה קשורה באמצעות select.
- לשדרג מבנה מסד בלי למחוק את העבודה הקודמת.

## 1. שומרים קשר באמצעות מזהה

{: .box-note .object-lab-note}
מה ההבדל בין מספר המטפל לבין המטפל עצמו? ב[תחנת הקשרים במעבדת האובייקטים]({{ '/labs/object-lab/' | relative_url }}#navigation) תשוו בין `KeeperId` ל־`Keeper` ותנבאו מה ייטען עם `Include` ובלעדיו.

`Keeper` מייצג אדם או צוות שמטפל בחיה. חשבונות הכניסה לאתר מנוהלים בנפרד באמצעות `Identity`. אם השם ״צוות המקלט״ משתנה, מספיק לעדכן את השם פעם אחת בטבלת `Keepers`. כל שלוש החיות עדיין מפנות לאותו מטפל באמצעות `KeeperId`. כשנטען את החיות עם `Include`, נקבל גם את פרטי המטפל ונוכל להציג את שמו ליד כל חיה.

## 2. מה קורה לחיות שכבר קיימות?

לא מוחקים את המסד. המיגרציה יוצרת מטפל לדוגמה בשם צוות המקלט. חיות ישנות נשארות זמנית ללא שיוך ומסומנות כך ברשימה; פותחים אותן בעריכה ובוחרים מטפל. בטפסים חדשים ובעריכה נדרשת בחירה תקינה. לכן KeeperId זמנית nullable במסד אך Required בקלט. פתחו חיה ישנה בעריכה, בחרו מטפל ושמרו את השיוך.

## 3. בוחרים מתוך הנתונים

`SelectList` יוצר רשימת אפשרויות מתוך טבלת `Keepers`. אחרי שגיאה בטופס נטען שוב את האפשרויות לפני שנציג אותו מחדש.

## השינויים בקוד

{: .box-note}
בקטעי הקוד החליפו את `YourProject` בקידומת מרחב השמות של הפרויקט שלכם. תמצאו אותה לפני `.Pages` בשורת `namespace` שבקובץ `Pages/Index.cshtml.cs`.

### `Models/Keeper.cs`

קובץ חדש. צרו את `Models/Keeper.cs` והדביקו את התוכן הבא:

````csharp
using System.ComponentModel.DataAnnotations;

namespace YourProject.Models;

/// <summary>מטפל עסקי, שאינו חשבון כניסה לאתר.</summary>
public class Keeper
{
    public int Id { get; set; }
    [Required(ErrorMessage = "כתבו שם מטפל"), StringLength(60)]
    [Display(Name = "שם המטפל")]
    public string Name { get; set; } = "";
}
````

### `Models/Animal.cs`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
 /// <summary>חיה אחת באתר, הנשמרת כרשומה בטבלת Animals.</summary>
 public class Animal
 {
     public int Id { get; set; }
+    [Required(ErrorMessage = "בחרו מטפל")]
+    [Display(Name = "מטפל")]
+    public int? KeeperId { get; set; }
+    public Keeper? Keeper { get; set; }
     [Required(ErrorMessage = "כתבו שם לחיה"), StringLength(60)]
     [Display(Name = "שם")]
     public string Name { get; set; } = "";
     [Required(ErrorMessage = "כתבו תיאור"), StringLength(6000)]
````

### `Data/AppDbContext.cs`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
 /// <summary>החיבור בין אובייקטי האתר לבין טבלאות מסד הנתונים.</summary>
 public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
 {
     public DbSet<Animal> Animals => Set<Animal>();
+    // המאפיין Keepers מאפשר לפנות למטפלים דרך db.Keepers.
+    // Set<Keeper>() מחזיר את אוסף הישויות שבאמצעותו נבנה שאילתות ונוסיף מטפלים.
+    // עצם הגישה למאפיין אינה טוענת את כל השורות מהמסד.
+    public DbSet<Keeper> Keepers => Set<Keeper>();
+
+    // override מחליף את המימוש שירשנו מ־DbContext. EF קורא למתודה כשהוא בונה את המודל.
+    // לפי מוסכמות השמות, EF מזהה מתוך המאפיינים Keeper ו־KeeperId במחלקה Animal
+    // את הקשר אחד־לרבים ואת המפתח הזר. הוא מתחשב גם בסימונים כמו [Required].
+    // כאן מגדירים במפורש כללים למבנה המסד שמוסיפים על מה ש־EF הסיק או משנים אותו.
+    // לדוגמה, נאפשר NULL ונמנע מחיקה אוטומטית של חיות כשמוחקים מטפל.
+    // הכללים האלה נכנסים לתוקף במסד כשמחילים את המיגרציה.
+    protected override void OnModelCreating(ModelBuilder modelBuilder)
+    {
+        // בוחרים במחלקה Animal כדי להגדיר את העמודה בטבלת החיות.
+        modelBuilder.Entity<Animal>()
+            // לכל חיה a בוחרים את המאפיין המספרי שמחזיק את מזהה המטפל.
+            .Property(a => a.KeeperId)
+            // במסד מותר לשמור NULL, כך שחיות קיימות יכולות להישאר ללא שיוך.
+            // ההגדרה גוברת על [Required] במודל של EF. בדיקת הטופס בשרת עדיין מחייבת בחירה.
+            .IsRequired(false);
+
+        // כעת מתארים את הקשר מנקודת המבט של החיה.
+        modelBuilder.Entity<Animal>()
+            // Keeper הוא מאפיין ניווט לאובייקט של מטפל אחד לכל היותר.
+            .HasOne(a => a.Keeper)
+            // לאותו מטפל יכולות להשתייך חיות רבות. הסוגריים ריקים כי במחלקה
+            // Keeper אין מאפיין שמחזיק אוסף של חיות.
+            .WithMany()
+            // העמודה Animals.KeeperId מפנה למפתח הראשי Keepers.Id.
+            // כל מספר שנשמור בה חייב לזהות מטפל קיים.
+            .HasForeignKey(a => a.KeeperId)
+            // המיגרציה תיצור במסד כלל ON DELETE RESTRICT. כל עוד יש חיה
+            // שמפנה למטפל בזמן המחיקה, SQLite ידחה את מחיקת המטפל.
+            .OnDelete(DeleteBehavior.Restrict);
+
+        // בוחרים בטבלת המטפלים כדי להגדיר נתוני התחלה.
+        modelBuilder.Entity<Keeper>()
+            // המיגרציה תוסיף את צוות המקלט עם מזהה קבוע 1.
+            // החיות הקיימות יישארו ללא שיוך עד שנבחר עבורן מטפל.
+            .HasData(new Keeper { Id = 1, Name = "צוות המקלט" });
+    }
 }
````

#### מי בודק את הבחירה של מילו?

נניח שבטבלת המטפלים קיים רק ״צוות המקלט״ עם המזהה `1`. מה יקרה אם תגיע בקשה לשמור למילו `KeeperId = 999`?

1. **בדפדפן** רשימת הבחירה מציגה את שמות המטפלים ושולחת את המזהה שנבחר. אפשר לשנות בקשה לפני השליחה, ולכן הרשימה לבדה אינה מבטיחה שהמספר תקין.
2. **בשרת** `[Required]` בודק שנבחר ערך. המספר `999` עובר את הבדיקה הזאת. בקוד הטופס שבהמשך, `AnyAsync` שואל את המסד אם קיים מטפל כזה. אם התשובה שלילית, מוסיפים שגיאה ל־`ModelState` ומציגים שוב את הטופס לפני שמגיעים ל־`SaveChangesAsync`.
3. **במסד** אחרי החלת המיגרציה, SQLite אוכף את המפתח הזר בחיבור של הפרויקט. גם אם מטפל נמחק בין הבדיקה בשרת לשמירה, המסד ידחה הפניה למטפל שכבר אינו קיים.

{: .box-note}
`OnModelCreating` מתאר את המודל של EF Core. יצירת המיגרציה מתרגמת את השינוי להוראות כמו `AddForeignKey`. רק החלת המיגרציה משנה את `App.db`. מאותו רגע המסד מאפשר `NULL` לכל חיה, גם חדשה, אבל כל מספר חייב להתאים למטפל קיים. החובה לבחור מטפל בטפסים היא כלל נוסף של האתר.

<details markdown="1"><summary>למה בשיעור 20 נבדוק גם לפני מחיקת מטפל?</summary>

`RESTRICT` בודק את ההפניות שקיימות ברגע שפקודת המחיקה מגיעה למסד. כשהחיות המקושרות כבר טעונות ונמצאות במעקב של EF, הוא עשוי לאפס את `KeeperId` שלהן ל־`NULL` לפני המחיקה, כי הקשר אופציונלי. כדי למנוע גם ניתוק כזה, בשיעור הבא נבדוק אם יש למטפל חיות לפני שנקרא ל־`Remove`.

</details>

### `Pages/Animals/Create.cshtml.cs`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
 using Microsoft.AspNetCore.Mvc;
 using Microsoft.AspNetCore.Mvc.RazorPages;
+using Microsoft.AspNetCore.Mvc.Rendering;
+using Microsoft.EntityFrameworkCore;
 using YourProject.Data;
 using YourProject.Models;

 namespace YourProject.Pages.Animals;

 /// <summary>מציג טופס ומוסיף רשומה תקינה למסד.</summary>
 public class CreateModel(AppDbContext db) : PageModel
 {
+    public SelectList KeeperOptions { get; private set; } = new(Array.Empty<Keeper>(), "Id", "Name");
+
+    private async Task LoadKeepersAsync()
+    {
+        KeeperOptions = new SelectList(await db.Keepers.AsNoTracking().OrderBy(k => k.Name).ToListAsync(), "Id", "Name");
+    }
+
     [BindProperty]
     public Animal Animal { get; set; } = new();

-    public void OnGet() { }
+    public async Task OnGetAsync() => await LoadKeepersAsync();

     /// <summary>מקבל את הטופס. מעתיקים רק שדות שהתלמיד רשאי לערוך.</summary>
     public async Task<IActionResult> OnPostAsync()
     {
+        await LoadKeepersAsync();
+        if (!await db.Keepers.AnyAsync(k => k.Id == Animal.KeeperId))
+            ModelState.AddModelError("Animal.KeeperId", "בחרו מטפל קיים");
         if (!ModelState.IsValid) return Page();

         var animal = new Animal
         {
             Name = Animal.Name,
             Description = Animal.Description,
-            ImagePath = Animal.ImagePath
+            ImagePath = Animal.ImagePath,
+            KeeperId = Animal.KeeperId
         };
         db.Animals.Add(animal);
         await db.SaveChangesAsync();
         return RedirectToPage("Index");
````

### `Pages/Animals/Create.cshtml`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
     <label asp-for="Animal.Description" class="form-label"></label>
     <textarea asp-for="Animal.Description" class="form-control mb-3" rows="7"></textarea>
     <label asp-for="Animal.ImagePath" class="form-label"></label>
     <input asp-for="Animal.ImagePath" class="form-control mb-3" dir="ltr" />
+    <label asp-for="Animal.KeeperId" class="form-label"></label>
+    <select asp-for="Animal.KeeperId" asp-items="Model.KeeperOptions" class="form-select mb-3">
+        <option value="">בחרו מטפל</option>
+    </select>
     <button class="btn btn-primary" type="submit">הוספת חיה</button>
     <a asp-page="Index" class="mt-3">חזרה לרשימה</a>
 </form>
````

### `Pages/Animals/Edit.cshtml.cs`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
 using Microsoft.AspNetCore.Mvc;
 using Microsoft.AspNetCore.Mvc.RazorPages;
+using Microsoft.AspNetCore.Mvc.Rendering;
+using Microsoft.EntityFrameworkCore;
 using YourProject.Data;
 using YourProject.Models;

 namespace YourProject.Pages.Animals;

 /// <summary>טוען רשומה קיימת ומעדכן רק את שדות התוכן שלה.</summary>
 public class EditModel(AppDbContext db) : PageModel
 {
+    public SelectList KeeperOptions { get; private set; } = new(Array.Empty<Keeper>(), "Id", "Name");
+
+    private async Task LoadKeepersAsync()
+    {
+        KeeperOptions = new SelectList(await db.Keepers.AsNoTracking().OrderBy(k => k.Name).ToListAsync(), "Id", "Name");
+    }
+
     [BindProperty]
     public Animal Animal { get; set; } = new();

     public async Task<IActionResult> OnGetAsync(int id)
     {
         var existing = await db.Animals.FindAsync(id);
         if (existing is null) return NotFound();
         Animal = existing;
+        await LoadKeepersAsync();
         return Page();
     }

     /// <summary>מחפש מחדש לפי הכתובת; Id שהגיע בטופס אינו משנה את הרשומה שנבחרה.</summary>
     public async Task<IActionResult> OnPostAsync(int id)
     {
         var existing = await db.Animals.FindAsync(id);
         if (existing is null) return NotFound();
+        await LoadKeepersAsync();
+        if (!await db.Keepers.AnyAsync(k => k.Id == Animal.KeeperId))
+            ModelState.AddModelError("Animal.KeeperId", "בחרו מטפל קיים");
         if (!ModelState.IsValid) return Page();
         existing.Name = Animal.Name;
         existing.Description = Animal.Description;
         existing.ImagePath = Animal.ImagePath;
+        existing.KeeperId = Animal.KeeperId;
         await db.SaveChangesAsync();
         return RedirectToPage("Index");
     }
 }
````

### `Pages/Animals/Edit.cshtml`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
     <label asp-for="Animal.Description" class="form-label"></label>
     <textarea asp-for="Animal.Description" class="form-control mb-3" rows="7"></textarea>
     <label asp-for="Animal.ImagePath" class="form-label"></label>
     <input asp-for="Animal.ImagePath" class="form-control mb-3" dir="ltr" />
+    <label asp-for="Animal.KeeperId" class="form-label"></label>
+    <select asp-for="Animal.KeeperId" asp-items="Model.KeeperOptions" class="form-select mb-3">
+        <option value="">בחרו מטפל</option>
+    </select>
     <button class="btn btn-primary" type="submit">שמירת שינויים</button>
     <a asp-page="Index" class="mt-3">חזרה לרשימה</a>
 </form>
````

### `Pages/Animals/Index.cshtml.cs`

בתוך `OnGetAsync` הוסיפו לשאילתה את `.Include(a => a.Keeper)`. ההדגשה מראה את התוספת שטוענת גם את המטפל של כל חיה; שאר השאילתה נשארת כפי שהייתה:

{% code_diff %}

     /// <summary>טוען את הרשומות לפי שם לצורך תצוגה.</summary>
     public async Task OnGetAsync()
     {
-        Animals = await db.Animals.AsNoTracking().OrderBy(a => a.Name).ToListAsync();
+        Animals = await db.Animals.AsNoTracking().Include(a => a.Keeper).OrderBy(a => a.Name).ToListAsync();
     }
 }
{% endcode_diff %}

### `Pages/Animals/Index.cshtml`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
         <article class="card h-100">
             <img src="@animal.ImagePath" alt="איור של @animal.Name" class="card-img-top" />
             <div class="card-body">
                 <h2 class="h4">@animal.Name</h2>
+                <p class="text-muted">מטפל: @(animal.Keeper?.Name ?? "טרם שויך מטפל")</p>
                 <a asp-page="Details" asp-route-id="@animal.Id">לסיפור המלא</a>
                 <div class="d-flex gap-3 mt-3">
                     <a asp-page="Edit" asp-route-id="@animal.Id">עריכה</a>
                     <a asp-page="Delete" asp-route-id="@animal.Id">מחיקה</a>
````

<!--
<details open markdown="1"><summary>קבצים חדשים שנוספו או נוצרו בשלב</summary>

אלה הקבצים החדשים שנוספו או נוצרו בשלב הזה. קובצי מיגרציה או תשתית שנוצרים בפקודה אין להעתיק ידנית.

- [RazorTaba/Migrations/20260905070131_AddKeepers.Designer.cs](https://github.com/3strategy/razortaba/blob/29e43eb541435c0b2bed9bd14841af47bc246b4f/RazorTaba/Migrations/20260905070131_AddKeepers.Designer.cs)
- [RazorTaba/Migrations/20260905070131_AddKeepers.cs](https://github.com/3strategy/razortaba/blob/29e43eb541435c0b2bed9bd14841af47bc246b4f/RazorTaba/Migrations/20260905070131_AddKeepers.cs)
- [RazorTaba/Migrations/AppDbContextModelSnapshot.cs](https://github.com/3strategy/razortaba/blob/29e43eb541435c0b2bed9bd14841af47bc246b4f/RazorTaba/Migrations/AppDbContextModelSnapshot.cs)

</details>
-->

## מעדכנים את מסד הנתונים לפני שמשייכים חיות למטפלים

<div markdown="1" class="box-warning">

**עצרו את האתר ושמרו את הקוד.** הריצו את הפקודות לפי הסדר בתיקיית הפרויקט שמכילה את קובץ ה־`.csproj`. אם בתיקיית `Migrations` כבר קיים קובץ ששמו מסתיים ב־`_AddKeepers.cs`, הריצו רק את הפקודה השנייה.

```shell
dotnet ef migrations add AddKeepers
dotnet ef database update
```

העדכון יוצר את טבלת `Keepers` עם ״צוות המקלט״ ומוסיף לטבלת `Animals` את המפתח הזר `KeeperId`.

</div>

## מריצים ובודקים

הפעילו שוב את האתר ופתחו את רשימת החיות.

1. חיה ישנה נשארת ברשימה אחרי המיגרציה.
2. ערכו אותה ובחרו צוות המקלט; שם המטפל מוצג.
3. שלחו טופס ללא מטפל וקבלו שגיאה.
4. שתי חיות יכולות להיות משויכות לאותו מטפל.

## משימה אישית ובדיקת הבנה

שרטטו שני מטפלים ושלוש חיות וחברו בקווים. הסבירו מדוע שם המטפל אינו נשמר בתוך שדה התיאור של החיה.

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

- [המשך: 20 — מנהלים מטפלים: CRUD וקשר קיים]({{ '/taba/20-keeper-crud/' | relative_url }})
- [22 — להמשך עם מטפל הדוגמה: חיפוש וסינון]({{ '/taba/22-filtering/' | relative_url }})
<!-- lesson-next:end -->
