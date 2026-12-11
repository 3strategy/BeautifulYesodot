---
layout: page
title: "19 — מטפל וחיות: קשר אחד־לרבים"
subtitle: "איך שתי מחלקות הופכות לשתי טבלאות קשורות, ומה עושים עם החיות שכבר שמרנו?"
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
companion_previous: 0c0c792177b8e55c202e007909d5ea5d0e856589
---

{: .box-note}
נוסיף לכל חיה מטפל אחד. נבנה את הקשר במחלקות `Animal` ו־`Keeper`, נשייך את החיות שכבר שמרנו לצוות המקלט ונציג את שם המטפל ליד כל חיה.

<!-- lesson-back:start -->
[הפרק הקודם: 18 — ביקורת עמיתים ולמידה משותפת]({{ '/taba/18-core-project/' | relative_url }}){: data-sequence-nav="prev"} · [הפרק הבא: 20 — מנהלים מטפלים: CRUD וקשר קיים]({{ '/taba/20-keeper-crud/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

## איך יודעים מי מטפל בלונה, במילו ובנלה?

בטבלת `Animals` יש לכל חיה מזהה משלה. עקבו אחרי החצים ובדקו איך שלוש חיות שונות מגיעות לאותה שורה בטבלת `Keepers`.

<div class="two-columns" style="align-items: center;">
<div markdown="1" class="column" style="--text-col: #0d8178; text-align: center;">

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
<div markdown="1" class="column">

[![תרשים מסד הנתונים ב־Rider עם חץ מטבלת Animals לטבלת Keepers]({{ '/assets/img/taba/rider-animals-keepers.png' | relative_url }})]({{ '/assets/img/taba/rider-animals-keepers.png' | relative_url }})

בצילום מ־Rider, הכיתוב על החץ מציין ש־`Animals.KeeperId` מפנה ל־`Keepers.Id`.

**פתחו את התרשים בעצמכם אחרי החלת המיגרציה**

1. ב־Rider פתחו את חלון **Database**, רעננו את `App.db` והרחיבו את `main` ואז את `tables`.
2. לחצו על `Animals`. החזיקו את **Ctrl** (ב־macOS את **⌘**) ולחצו גם על `Keepers`, כך ששתי הטבלאות יהיו מסומנות.
3. לחצו בלחצן הימני על אחת הטבלאות המסומנות. בתפריט **Diagrams** בחרו **Show Diagram** וחפשו על החץ את הכיתוב `KeeperId:Id`.

</div>
</div>

### מפתח ראשי (Primary Key, PK)

בשתי הטבלאות שבתרשים בחרנו בעמודה `Id` כמפתח הראשי. לכל רשומה חייב להיות מזהה, והוא חייב להיות **ייחודי (Unique)** בתוך הטבלה. כלומר, לשתי רשומות באותה טבלה אסור שיהיה אותו מזהה.

למשל, ללונה יש `Id = 12`. אם ננסה להוסיף לטבלת `Animals` חיה נוספת עם `Id = 12`, מסד הנתונים ידחה את ההוספה. לעומת זאת, למטפל בטבלת `Keepers` מותר שיהיה `Id = 12`, כי זו טבלה אחרת.

### מפתח זר (Foreign Key, FK)

בטבלת `Animals` העמודה `KeeperId` היא מפתח זר שמפנה למפתח הראשי `Id` בטבלת `Keepers`. שימו לב בתרשים שהערך `KeeperId = 1` חוזר אצל שלוש החיות. כולן שייכות לאותו מטפל, ״צוות המקלט״. זהו **קשר אחד־לרבים**.

כדי להוסיף חיה עם `KeeperId = 2`, חייבת כבר להיות בטבלת `Keepers` רשומה עם `Id = 2`. אם אין מטפלת כזאת, מסד הנתונים ידחה את ההוספה. לכן נצטרך קודם להוסיף את המטפלת ורק אז לשייך לה חיה. אותו כלל חל גם כשמשנים את המטפל של חיה קיימת.

מה יקרה אם ננסה לשמור חיה בלי לבחור מטפל? בשיעור הזה לכל חיה חייב להיות מטפל, גם לחיות שהוספנו בשיעורים הקודמים.

{: .box-note}
**שלמות הנתונים (Database Integrity)** היא השמירה על הכללים שמבטיחים שהנתונים במסד יהיו תקינים ועקביים. ייחודיות המפתח הראשי היא אחד הכללים האלה. הכלל שמבטיח שכל הפניה בין טבלאות מובילה לרשומה קיימת נקרא **שלמות הקשרים (Referential Integrity)**. לכן גם נמנע מחיקה של מטפל כל עוד יש חיות שמפנות אליו.

{: .box-success}
נניח שמילו עובר למטפלת שהמזהה שלה הוא `2`. מה תבדקו בטבלת `Keepers` לפני השינוי? איזה שדה בשורה של מילו תשנו, ומה יישאר הערך של `Animals.Id` בשורה שלו?

## 1. מתארים את הקשר בשתי מחלקות

קראו את המשפט ״לכל חיה יש מטפל אחד, ומטפל יכול לטפל בחיות רבות״. באיזו מחלקה נכתוב את מספר המטפל? נסו לענות לפני שתפתחו את הקוד.

{: .box-note}
בקטעי הקוד החליפו את `YourProject` בקידומת מרחב השמות של הפרויקט שלכם. תמצאו אותה לפני `.Pages` בשורת `namespace` בקובץ `Pages/Index.cshtml.cs`. בקבצים קיימים סימני `+` ו־`-` מסמנים שינויים ואינם חלק מהקוד.

### `Models/Keeper.cs`

מטפל יכול להיות אדם או צוות. כרגע מספיק לדעת את המספר שלו ואת השם שנציג באתר. כמה חיות יוכלו לשמור את אותו מספר, ולכן אין צורך להחזיק כאן רשימת מספרים של חיות.

צרו את הקובץ `Models/Keeper.cs` והדביקו בו את הקוד הבא.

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

נחזור למילו. בטבלה נשמור את המספר `1`. כשנרצה להציג את השם ״צוות המקלט״ נבקש מ־EF לטעון גם את האובייקט של המטפל. אלה שני המאפיינים שנוסיף עכשיו.

````diff
 using System.ComponentModel.DataAnnotations;
+using Microsoft.EntityFrameworkCore;

 namespace YourProject.Models;

 /// <summary>חיה אחת באתר, הנשמרת כרשומה בטבלת Animals.</summary>
 public class Animal
 {
     public int Id { get; set; }
+
+    // המפתח הזר נשמר בטבלה. לכל חיה חייב להיות מספר מטפל.
+    [Display(Name = "מטפל")]
+    [Range(1, int.MaxValue, ErrorMessage = "בחרו מטפל")]
+    public int KeeperId { get; set; }
+
+    // מאפיין ניווט אל המטפל. נוכל לקרוא את שמו אחרי שנבקש לטעון אותו.
+    // כל עוד יש חיה שמפנה למטפל, המסד יחסום את מחיקתו.
+    [DeleteBehavior(DeleteBehavior.Restrict)]
+    public Keeper? Keeper { get; set; }
+
     [Required(ErrorMessage = "כתבו שם לחיה"), StringLength(60)]
     [Display(Name = "שם")]
     public string Name { get; set; } = "";
````

### איך EF יודע שזו מערכת יחסים של אחד־לרבים?

| מה כתבנו במחלקות | מה EF מסיק לפי המוסכמות שלו |
| ---: | ---: |
| לכל מחלקה יש `Id` | זהו המפתח הראשי של הטבלה שלה. |
| ב־`Animal` יש מאפיין יחיד מסוג `Keeper` | כל חיה מפנה למטפל אחד. אותו מטפל יכול להופיע אצל חיות רבות. |
| שם המאפיין המספרי הוא `KeeperId` | השם מורכב מ־`Keeper` ומ־`Id`. זהו המפתח הזר שמפנה ל־`Keepers.Id`. |
| הטיפוס של `KeeperId` הוא `int` | העמודה במסד היא עמודת חובה. |

{: .box-note}
**למה יש סימן שאלה רק ליד `Keeper`?** אפשר לדעת שהמספר של המטפל הוא `1` גם כשעוד לא קראנו את פרטיו מהמסד. לכן `KeeperId` חובה, ואילו `Keeper` יכול להיות `null` בזיכרון עד שנטען את האובייקט. במסד נשמרת עמודת קשר אחת בלבד, `KeeperId`.

הוספנו בעצמנו עוד שני כללים. `Range` בודק בטופס שנבחר מספר חיובי. `DeleteBehavior.Restrict` משנה את ברירת המחדל של EF בקשר חובה. אם ננסה למחוק מטפל שעדיין משויכות אליו חיות, המסד יחסום את המחיקה. כך נשמור על החיות גם אם מישהו ינסה למחוק את ״צוות המקלט״.

{: .box-note .object-lab-note}
ב[תחנת הקשרים במעבדת האובייקטים]({{ '/labs/object-lab/' | relative_url }}#navigation) נסו לחזות מה יכילו `KeeperId` ו־`Keeper` כשנטען חיה עם `Include` ובלעדיו.

## 2. מי יטפל בחיות שכבר נמצאות במסד?

למילו כבר יש שורה בטבלת `Animals`. כשנוסיף לה עמודת חובה, איזה מספר נשים בה? ניצור מטפל ראשון בשם ״צוות המקלט״ עם `Id = 1`. בזמן עדכון המסד נשייך אליו את כל החיות הקיימות. בהמשך נוכל להעביר כל חיה למטפל אחר.

### `Data/AppDbContext.cs`

````diff
 public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
 {
     public DbSet<Animal> Animals => Set<Animal>();
+
+    // דרך db.Keepers נוכל לקרוא מטפלים ולהוסיף מטפלים חדשים.
+    public DbSet<Keeper> Keepers => Set<Keeper>();
+
+    // EF מסיק את מבנה הטבלאות והקשר מהמחלקות ומהסימונים שעליהן.
+    // ב־OnModelCreating אפשר להוסיף כללים או לשנות את ברירות המחדל.
+    // כאן נגדיר את צוות המקלט ואת השיוך אליו כברירת מחדל.
+    protected override void OnModelCreating(ModelBuilder modelBuilder)
+    {
+        // המיגרציה תוסיף לטבלת המטפלים רשומה עם מזהה קבוע.
+        modelBuilder.Entity<Keeper>().HasData(new Keeper { Id = 1, Name = "צוות המקלט" });
+
+        // HasData מוסיף את הצוות. ברירת המחדל משייכת אליו את החיות הקיימות.
+        // בלעדיה השורות הקיימות יקבלו 0. אין מטפל כזה, ולכן המיגרציה תיכשל.
+        modelBuilder.Entity<Animal>().Property(a => a.KeeperId).HasDefaultValue(1);
+    }
 }
````

{: .box-success}
עקבו אחרי מילו בזמן העדכון. `HasData` מוסיף את צוות המקלט לטבלת המטפלים. `HasDefaultValue` קובע איזה מטפל יירשם בשורה של מילו כשעמודת הקשר תתווסף.

## 3. בוחרים מטפל בטופס

רשימת הבחירה תציג את השם ״צוות המקלט״ ותשלח את הערך `1`. לאפשרות ״בחרו מטפל״ ניתן את הערך `0`. כך אפשר לזהות שהמשתמש עדיין לא בחר מטפל.

1. **בדפדפן** נציג את האפשרויות שנקראו מטבלת `Keepers`. אחרי שגיאה נטען אותן שוב כדי להציג מחדש את הטופס.
2. **בשרת** `Range` יפסול את `0`. מספר כמו `999` עובר את בדיקת הטווח, ולכן נבדוק עם `AnyAsync` שבאמת יש מטפל עם המספר הזה.
3. **במסד** המפתח הזר יגן על הקשר גם אם המטפל יימחק בין הבדיקה בשרת לבין השמירה.

### `Pages/Animals/Create.cshtml.cs`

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
+        if (ModelState.IsValid && !await db.Keepers.AnyAsync(k => k.Id == Animal.KeeperId))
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

````diff
     <label asp-for="Animal.Description" class="form-label"></label>
     <textarea asp-for="Animal.Description" class="form-control mb-3" rows="7"></textarea>
     <label asp-for="Animal.ImagePath" class="form-label"></label>
     <input asp-for="Animal.ImagePath" class="form-control mb-3" dir="ltr" />
+    <label asp-for="Animal.KeeperId" class="form-label"></label>
+    <select asp-for="Animal.KeeperId" asp-items="Model.KeeperOptions" class="form-select mb-3">
+        <option value="0">בחרו מטפל</option>
+    </select>
     <button class="btn btn-primary" type="submit">הוספת חיה</button>
     <a asp-page="Index" class="mt-3">חזרה לרשימה</a>
 </form>
````

### `Pages/Animals/Edit.cshtml.cs`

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
+        if (ModelState.IsValid && !await db.Keepers.AnyAsync(k => k.Id == Animal.KeeperId))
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

````diff
     <label asp-for="Animal.Description" class="form-label"></label>
     <textarea asp-for="Animal.Description" class="form-control mb-3" rows="7"></textarea>
     <label asp-for="Animal.ImagePath" class="form-label"></label>
     <input asp-for="Animal.ImagePath" class="form-control mb-3" dir="ltr" />
+    <label asp-for="Animal.KeeperId" class="form-label"></label>
+    <select asp-for="Animal.KeeperId" asp-items="Model.KeeperOptions" class="form-select mb-3">
+        <option value="0">בחרו מטפל</option>
+    </select>
     <button class="btn btn-primary" type="submit">שמירת שינויים</button>
     <a asp-page="Index" class="mt-3">חזרה לרשימה</a>
 </form>
````

## 4. מציגים את שם המטפל ליד החיה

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

````diff
         <article class="card h-100">
             <img src="@animal.ImagePath" alt="איור של @animal.Name" class="card-img-top" />
             <div class="card-body">
                 <h2 class="h4">@animal.Name</h2>
+                <p class="text-muted">מטפל: @animal.Keeper?.Name</p>
                 <a asp-page="Details" asp-route-id="@animal.Id">לסיפור המלא</a>
                 <div class="d-flex gap-3 mt-3">
                     <a asp-page="Edit" asp-route-id="@animal.Id">עריכה</a>
                     <a asp-page="Delete" asp-route-id="@animal.Id">מחיקה</a>
````

## 5. משייכים את החיות הקיימות לצוות המקלט

<div markdown="1" class="box-warning">

**עצרו את האתר ושמרו את הקוד.** פתחו טרמינל בתיקיית הפרויקט שמכילה את קובץ ה־`.csproj`. הריצו את שתי הפקודות לפי הסדר והמתינו להצלחת כל אחת.

```shell
dotnet ef migrations add AddKeepers
dotnet ef database update
```

</div>

## 6. מריצים ובודקים

הפעילו שוב את האתר ופתחו את רשימת החיות.

1. מצאו חיה שהוספתם בשיעור קודם. ודאו ששמה והתיאור שלה נשמרו ושמופיע לצדה ״צוות המקלט״.
2. פתחו אותה לעריכה. בדקו שהמטפל כבר נבחר ברשימה.
3. נסו להוסיף חיה כשהרשימה עדיין מציגה ״בחרו מטפל״. ודאו שהטופס מציג שגיאה.
4. בחרו ״צוות המקלט״ ושמרו. מצאו ברשימה שתי חיות שונות שמטופלות בידי אותו צוות.

## משימה אישית ובדיקת הבנה

מילו כבר היה במסד לפני שהוספתם מטפלים. איך קיבל מטפל בלי שפתחתם את טופס העריכה? הסבירו בעזרת `HasData` ו־`HasDefaultValue`.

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
