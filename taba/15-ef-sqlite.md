---
layout: page
title: "15 — הנתונים נשמרים עם EF Core ו־SQLite"
subtitle: מחלקה, DbSet, מיגרציה וטבלה; רשימת חיות הנשמרת לאחר הפעלה מחדש
lang: he
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 16
track: core
published: true
companion_commit: b5f18f08235b92724f86fba55cff23d9749b2818
companion_previous: fa36fed1fc7b6642eae874a816cf782b2577e68f
---

{: .box-note}
נחבר את מחלקת Animal למסד SQLite באמצעות EF Core. ניצור טבלה ונציג באתר את הרשומות שנקראות ממנה.

<!-- lesson-back:start -->
[הפרק הקודם: 14 — מעבדת האובייקטים]({{ '/taba/14-reserved/' | relative_url }}){: data-sequence-nav="prev"} · [הפרק הבא: 16 — מוסיפים חיה ובודקים קלט]({{ '/taba/16-create-validation/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

{% include lesson-player.html id="taba/ef" lang=page.lang %}

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/b5f18f08235b92724f86fba55cff23d9749b2818) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/fa36fed1fc7b6642eae874a816cf782b2577e68f...b5f18f08235b92724f86fba55cff23d9749b2818)
-->

## מה נלמד

- להסביר איך שומרים חיות בטבלה ואיך יוצרים אותה באמצעות מיגרציה.
- ליצור מסד ללא התקנת שרת SQL.
- לקרוא רשומות ולהבחין בין רשימה ריקה לבין תקלה.

## איך החיות נשמרות במסד הנתונים?

מסד נתונים שומר מידע גם אחרי שעוצרים את האתר. אפשר לחשוב על טבלת `Animals` כמו על גיליון. כל שורה מייצגת חיה אחת ונקראת **רשומה**. בכל שורה יש ערך לכל **עמודה**, למשל שם החיה, התיאור שלה וכתובת התמונה. SQLite שומר את המסד שלנו בקובץ `App.db`.

## מה זו מיגרציה?
{: #what-is-a-migration}

מבנה מסד הנתונים, שנקרא גם **סכימה**, קובע אילו טבלאות ועמודות יש בו. **מיגרציה** היא קובץ קוד שמכיל הוראות לעדכון המבנה. לדוגמה, המיגרציה הראשונה שלנו, `InitialAnimals`, כוללת הוראה ליצור את טבלת `Animals` ואת העמודות שלה. הטבלה תתחיל ריקה. נוסיף לה שורות מהטופס בשיעור הבא.

שינוי מבנה במסד שכבר יש בו רשומות יכול להשפיע על הנתונים שנשמרו בו. למשל, מחיקת עמודה מוחקת את הערכים שבה.

## איך הקוד קורא את החיות?

המחלקה `Animal` מתארת רשומה אחת. `AppDbContext` מחבר את הקוד למסד דרך EF Core. בדף, `db.Animals` הוא ה־`DbSet` שמאפשר לקרוא את הרשומות מטבלת `Animals`. `await` מחכה לסיום הקריאה לפני הצגת התוצאה. עקבו אחר הנתונים משורת הקריאה ועד ללולאה שבדף.

## מריצים לפי הסדר

{: .box-note .object-lab-note}
לפני ההקמה, נסו את [תחנת השמירה במעבדת האובייקטים]({{ '/labs/object-lab/' | relative_url }}#ef): צרו טבלה, שנו עצם ובדקו באיזה צעד הרשומה במסד משתנה.

### פותחים את חלון הפקודות

ב־**Visual Studio** פתחו את התפריט **Tools**, עברו אל **NuGet Package Manager** ובחרו **Package Manager Console**.

![פתיחת Package Manager Console מתוך תפריט Tools ב־Visual Studio]({{ '/assets/img/taba/visual-studio-package-manager-console.png' | relative_url }})

בחלון שנפתח תופיע השורה <bdi dir="ltr"><code>PM&gt;</code></bdi>. זה הסימן שהחלון מוכן לקבל פקודה. הקלידו אחריו רק את הפקודה ולחצו **Enter**.

ב־**Rider** בחרו **View → Tool Windows → Terminal**. הקלידו את הפקודות בחלון שנפתח ולחצו **Enter** אחרי כל פקודה.

![סמל Terminal בתחתית הסרגל השמאלי של Rider, עם הקיצור Alt+F12]({{ '/assets/img/taba/rider-terminal-shortcut.png' | relative_url }})

אפשר גם ללחוץ על סמל **Terminal** בתחתית סרגל הכלים השמאלי, או להקיש **Alt+F12** ב־Windows.

### מוצאים את תיקיית הפרויקט

1. ב־Windows הקלידו `dir` וב־Mac הקלידו `ls` (שתי אותיות קטנות באנגלית, L ואז S). לחצו **Enter**. הפקודה מציגה את הקבצים והתיקיות במקום שבו אתם נמצאים כרגע.
2. חפשו ברשימה קובץ ששמו מסתיים ב־`.csproj`, למשל `RazorPractice.csproj`. אם הוא מופיע, אתם כבר בתיקיית הפרויקט. המשיכו להתקנת החבילות.
3. אם מופיעים קובץ ה־Solution (`.sln` או `.slnx`) ותיקייה בשם הפרויקט, וקובץ ה־`.csproj` חסר, אתם בתיקיית ה־Solution. בדוגמה שלנו גם התיקייה החיצונית וגם הפנימית נקראות `RazorPractice`. כדי להיכנס לפנימית הקלידו `cd RazorPractice` ולחצו **Enter**. הפקודה `cd` היא קיצור של *change directory*. אחרי הרווח כותבים את שם התיקייה שרוצים להיכנס אליה, כפי שהופיע ברשימה. אם השם כולל רווחים, הקיפו אותו במירכאות, למשל `cd "My Project"`.
4. אחרי המעבר הציגו שוב את רשימת הקבצים באותה פקודה משלב 1. כשתראו את קובץ ה־`.csproj` לצד `Program.cs`, אתם במקום הנכון.

### מתקינים את חבילות NuGet בתיקיית הפרויקט

הריצו כל שורה בנפרד והמתינו לסיום לפני השורה הבאה.

```shell
dotnet add package Microsoft.EntityFrameworkCore.Sqlite --version 10.0.10
dotnet add package Microsoft.EntityFrameworkCore.Design --version 10.0.10
dotnet add package SQLitePCLRaw.bundle_e_sqlite3 --version 3.0.5
```

### מתקינים את כלי EF בשורש המאגר

את הכלי מתקינים בתיקייה שמכילה את `.git`. כדי להציג גם תיקיות מוסתרות, הקלידו `dir -Force` ב־Windows או `ls -a` ב־Mac. אם אתם רואים את `.git`, הישארו כאן. אם נכנסתם לתיקיית הפרויקט שבדוגמה, הקלידו `cd ..` ולחצו **Enter** כדי לחזור לתיקיית ה־Solution. שתי הנקודות מציינות את התיקייה שנמצאת קומה אחת מעליכם. הציגו שוב את התיקיות המוסתרות ובדקו שמופיעה `.git`.

הריצו את שתי הפקודות הבאות פעם אחת ושמרו ב־Git גם את הקובץ `.config/dotnet-tools.json` שנוצר.

```shell
dotnet new tool-manifest --output .config
dotnet tool install dotnet-ef --version 10.0.10
```

## השינויים בקוד

{: .box-note}
בקטעי הקוד החליפו את `YourProject` בקידומת מרחב השמות של הפרויקט שלכם. תמצאו אותה לפני `.Pages` בשורת `namespace` שבקובץ `Pages/Index.cshtml.cs`.

### איפה יוצרים את התיקייה `Data`?

לחצו לחיצה ימנית על **שם הפרויקט** בעץ הפרויקט וצרו תיקייה בשם `Data`. ב־Visual Studio בחרו **Add → New Folder**. התיקייה `Data` צריכה להופיע **לצד** `Models` ו־`Pages`, באותה רמה.

כך ייראה החלק הרלוונטי בעץ הפרויקט אחרי שתוסיפו את המחלקה בשלב הבא.

```text
YourProject/
├── Data/
│   └── AppDbContext.cs
├── Models/
│   └── Animal.cs
├── Pages/
│   └── Animals/
│       └── Index.cshtml.cs
└── Program.cs
```

### יוצרים מחלקת C# בתיקייה `Data`

לחצו לחיצה ימנית על `Data`, בחרו **Add → Class** ותנו למחלקה את השם `AppDbContext`. פתחו את `Data/AppDbContext.cs` שנוצר והחליפו את תוכנו בקוד הבא.

````csharp
using Microsoft.EntityFrameworkCore;
using YourProject.Models;

namespace YourProject.Data;

/// <summary>החיבור בין אובייקטי האתר לבין טבלאות מסד הנתונים.</summary>
public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Animal> Animals => Set<Animal>();
}
````

### `Program.cs`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
+using Microsoft.EntityFrameworkCore;
+using YourProject.Data;
+
 var builder = WebApplication.CreateBuilder(args);

 // Add services to the container.
 builder.Services.AddRazorPages();
 builder.Services.AddSingleton<YourProject.Services.MarkdownRenderer>();
+
+// נתיב יחסי מחושב תמיד מתיקיית הפרויקט, גם כשמריצים פקודה משורש המאגר.
+string databasePath = Path.Combine(builder.Environment.ContentRootPath, "App.db");
+builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlite($"Data Source={databasePath}"));

 var app = builder.Build();

````

### `Pages/Animals/Index.cshtml.cs`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
 using Microsoft.AspNetCore.Mvc.RazorPages;
+using Microsoft.EntityFrameworkCore;
+using YourProject.Data;
 using YourProject.Models;

 namespace YourProject.Pages.Animals;

-/// <summary>מציג כרטיסים מתוך אובייקטים של Animal.</summary>
-public class IndexModel : PageModel
+/// <summary>קורא חיות מהמסד בלי לשנות אותן.</summary>
+public class IndexModel(AppDbContext db) : PageModel
 {
     public List<Animal> Animals { get; private set; } = new();

-    /// <summary>יוצר רשימה של חיות לדוגמה בכל בקשה, ללא שמירה.</summary>
-    public void OnGet()
+    /// <summary>טוען את הרשומות לפי שם לצורך תצוגה.</summary>
+    public async Task OnGetAsync()
     {
-        Animals = new List<Animal>
-        {
-            new Animal { Id = 1, Name = "נורי", Description = "שועל סקרן שאוהב ללמוד." },
-            new Animal { Id = 2, Name = "לונה", Description = "שועלה שאוהבת לטייל בלילה." },
-            new Animal { Id = 3, Name = "פז", Description = "שועל שאוהב לשחק בעלים." }
-        };
+        Animals = await db.Animals.AsNoTracking().OrderBy(a => a.Name).ToListAsync();
     }
 }
````

### `Models/Animal.cs`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
 namespace YourProject.Models;

-/// <summary>חיה אחת באתר. בשלב זה האובייקטים קיימים רק בזיכרון.</summary>
+/// <summary>חיה אחת באתר, הנשמרת כרשומה בטבלת Animals.</summary>
 public class Animal
 {
     public int Id { get; set; }
     public string Name { get; set; } = "";
````

<!--
<details open markdown="1"><summary>קבצים חדשים שנוספו או נוצרו בשלב</summary>

אלה הקבצים החדשים שנוספו או נוצרו בשלב הזה. קובצי מיגרציה או תשתית שנוצרים בפקודה אין להעתיק ידנית.

- [RazorTaba/Migrations/20260905065453_InitialAnimals.Designer.cs](https://github.com/3strategy/razortaba/blob/b5f18f08235b92724f86fba55cff23d9749b2818/RazorTaba/Migrations/20260905065453_InitialAnimals.Designer.cs)
- [RazorTaba/Migrations/20260905065453_InitialAnimals.cs](https://github.com/3strategy/razortaba/blob/b5f18f08235b92724f86fba55cff23d9749b2818/RazorTaba/Migrations/20260905065453_InitialAnimals.cs)
- [RazorTaba/Migrations/AppDbContextModelSnapshot.cs](https://github.com/3strategy/razortaba/blob/b5f18f08235b92724f86fba55cff23d9749b2818/RazorTaba/Migrations/AppDbContextModelSnapshot.cs)
- [RazorTaba/RazorTaba.csproj](https://github.com/3strategy/razortaba/blob/b5f18f08235b92724f86fba55cff23d9749b2818/RazorTaba/RazorTaba.csproj)
- [dotnet-tools.json](https://github.com/3strategy/razortaba/blob/b5f18f08235b92724f86fba55cff23d9749b2818/dotnet-tools.json)

</details>
-->

## יוצרים מיגרציה ומעדכנים את מסד הנתונים

<div markdown="1" class="box-note">

פתחו את `.gitignore` בשורש המאגר, ליד קובץ ה־Solution. הוסיפו בסוף הקובץ את שתי השורות המסומנות ב־`+`, בלי סימני ה־`+` עצמם, ושמרו.

```diff
+*.db
+*.db-*
```

</div>

<div markdown="1" class="box-warning">

לפני שמריצים את פקודות המיגרציה, עצרו את האתר בכפתור **Stop** בעורך. אם הפעלתם אותו בטרמינל, לחצו `Ctrl+C` בחלון שבו הוא רץ. אתר שעדיין פועל עלול לנעול קובץ שפקודות EF צריכות לבנות מחדש.

אחרי ששמרתם את שינויי הקוד, חזרו לחלון הפקודות והקלידו `dir` ב־Windows או `ls` ב־Mac. אם נשארתם בתיקיית ה־Solution שמעל הפרויקט, היכנסו שוב לתיקיית הפרויקט (בדוגמה שלנו, `cd RazorPractice`). הציגו שוב את רשימת הקבצים וודאו שקובץ ה־`.csproj` מופיע, ואז הריצו את הפקודות הבאות.

הריצו כל פקודה בנפרד. הפקודה הראשונה יוצרת את המיגרציה לפי המודל שבקוד. השנייה מחילה את כל המיגרציות שטרם הוחלו על המסד המקומי.

אם קיבלתם את קובצי המיגרציה ב־Pull במחשב אחר, הריצו תחילה `dotnet tool restore` משורש המאגר. חזרו לתיקיית הפרויקט והריצו רק את הפקודה השנייה כדי לעדכן את `App.db` המקומי.

```shell
dotnet ef migrations add InitialAnimals
dotnet ef database update
```

</div>

{: .box-note}
הפקודה הראשונה יוצרת בתיקיית `Migrations` שני קבצים ששמותיהם מתחילים בתאריך ובשעה ומסתיימים ב־`_InitialAnimals.cs` וב־`_InitialAnimals.Designer.cs`. המספר בתחילת השם יהיה שונה בכל יצירה — זה תקין. השאירו את השמות ואת מזהה המיגרציה כפי שנוצרו אצלכם; אין לשנות אותם כדי להתאים לצילום או לדוגמה. בנוסף נוצר `AppDbContextModelSnapshot.cs`, שמתאר את מבנה המודל הנוכחי.

לאחר שהפקודה השנייה יוצרת את המסד, בדקו שנוצר `App.db` בתיקיית הפרויקט, לצד `Program.cs`. בזמן שהאתר פועל עשויים להופיע לצדו גם `App.db-shm` ו־`App.db-wal`. שלושת הקבצים שייכים למסד הנתונים המקומי.

## מריצים ובודקים

1. ודאו שעדכון המסד הסתיים בהצלחה והפעילו את האתר.
2. ב־/Animals מופיע מצב ריק ולא שגיאת שרת.
3. ודאו ש־`App.db`,‏ `App.db-shm` ו־`App.db-wal` אינם מופיעים בחלון **Commit** ב־Rider או **Git Changes** ב־Visual Studio.
4. לקומיט הוסיפו את קובצי ה־C# שבתיקייה `Migrations`, את `.config/dotnet-tools.json` ואת `.gitignore`.

## משימה אישית ובדיקת הבנה

ציירו ב־Mermaid את הדרך ממחלקה לטבלה ולדף. הסבירו מה עובר ב־Git ומה נוצר בכל מחשב בנפרד.

{: .box-success}
בסיום שינוי משמעותי: בדקו את ה־diff, בצעו Stage, כתבו הודעת commit שמתארת מה שיניתם, ובצעו Push. ודאו ב־GitHub שהשינוי הגיע. נדרשים לפחות 50 commits משמעותיים לאורך השנה, גם למי שעובד תמיד באותו מחשב נייד.

{: .box-note}
AI יכול לעזור להבין הודעת שגיאה ולנפות תקלה. אתם אחראים לכתוב, לבדוק ולהסביר את הקוד; אין להפעיל סוכן שיכתוב את הפרויקט.

<!-- teacher-notes:start
class_periods: 4
teacher-notes:end -->

<!-- lesson-next:start -->
---

## המשך

- [המשך: 16 — מוסיפים חיה ובודקים קלט]({{ '/taba/16-create-validation/' | relative_url }})
<!-- lesson-next:end -->
