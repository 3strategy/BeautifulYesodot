---
layout: page
title: "15 — Saving data with EF Core and SQLite"
subtitle: "From a class to a table, with animal records that survive a restart"
lang: en
language: en
translation_of: /taba/15-ef-sqlite/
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
Connect the `Animal` class to a SQLite database using EF Core. Create a table and display the records you read from it on your site.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Previous lesson: 14 — Object Lab (Hebrew)]({{ '/taba/14-reserved/' | relative_url }}){: data-sequence-nav="prev"} · [Next lesson: 16 — Add an animal and validate input]({{ '/taba/en/16-create-validation/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

{% include lesson-player.html id="taba/ef" lang=page.lang %}

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/b5f18f08235b92724f86fba55cff23d9749b2818) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/fa36fed1fc7b6642eae874a816cf782b2577e68f...b5f18f08235b92724f86fba55cff23d9749b2818)
-->

## What you will learn

- Explain how a table stores animals and how a migration creates it.
- Create a database without installing a SQL server.
- Read records and tell an empty list from an error.

## How does the database store animals?

A database keeps information even after you stop the site. Picture the `Animals` table as a spreadsheet. Each row represents one animal and is called a **record**. Each **column** holds one kind of information, such as the animal’s name, description or image path. SQLite stores our database in `App.db`.

## What is a migration?
{: #what-is-a-migration}

The structure of a database, also called its **schema**, defines its tables and columns. A **migration** is a code file with instructions for updating that structure. Our first migration, `InitialAnimals`, creates the `Animals` table and its columns. The table starts empty. In the next lesson you will add rows using a form.

Changing the schema can affect existing data. For example, deleting a column removes all its values.

## How does the code read the records?

`Animal` describes one record. `AppDbContext` connects your code to the database through EF Core. On the page, `db.Animals` is the `DbSet` that gives you access to records in `Animals`. With `await`, the page waits for the read to finish before displaying the result. Follow the data from the line that reads it to the loop on the page.

## Set up the project in order

{: .box-note .object-lab-note}
Before you start, try the [storage exercise in the Object Lab (Hebrew)]({{ '/labs/object-lab/' | relative_url }}#ef). Create a table, change an object and see which step changes the stored record.

### Open the command window

In **Visual Studio**, choose **Tools → NuGet Package Manager → Package Manager Console**.

![Opening Package Manager Console from the Tools menu in Visual Studio]({{ '/assets/img/taba/visual-studio-package-manager-console.png' | relative_url }})

The `PM>` prompt means the console is ready. Type just the command after it and press **Enter**.

In **Rider**, choose **View → Tool Windows → Terminal**. Type each command in the window and press **Enter**.

![Rider’s Terminal icon near the bottom of the left toolbar and the Alt+F12 shortcut]({{ '/assets/img/taba/rider-terminal-shortcut.png' | relative_url }})

You can also click **Terminal** near the bottom of the left toolbar or press **Alt+F12** on Windows.

### Find the project folder

1. Type `dir` on Windows or `ls` on Mac (lowercase L followed by S). Press **Enter** to list the files and folders in your current location.
2. Look for a file ending in `.csproj`, such as `RazorPractice.csproj`. If you see it, you are in the project folder. Continue to package installation.
3. If you see a solution file (`.sln` or `.slnx`) and a project folder but no `.csproj`, you are in the solution folder. In our example both folders are called `RazorPractice`. Type `cd RazorPractice` and press **Enter** to enter the inner one. The command `cd` means *change directory*. After the space, type the folder name as listed. Put names containing spaces in quotes, for example `cd "My Project"`.
4. List the files again as in step 1. You should see the `.csproj` file alongside `Program.cs`.

### Install the NuGet packages in the project folder

Run one line at a time. Wait for each command to finish before starting the next.

```shell
dotnet add package Microsoft.EntityFrameworkCore.Sqlite --version 10.0.10
dotnet add package Microsoft.EntityFrameworkCore.Design --version 10.0.10
dotnet add package SQLitePCLRaw.bundle_e_sqlite3 --version 3.0.5
```

### Install the EF tool in the repository root

Install the tool in the folder containing `.git`. To show hidden folders, type `dir -Force` on Windows or `ls -a` on Mac. If you see `.git`, stay here. If you entered the project subfolder in the example, type `cd ..` and press **Enter** to return to the solution folder. The two dots mean the parent folder, one level up. List hidden folders again and check for `.git`.

Run these two commands once. Include the resulting `.config/dotnet-tools.json` in your Git commit.

```shell
dotnet new tool-manifest --output .config
dotnet tool install dotnet-ef --version 10.0.10
```

## Code changes

{: .box-note}
Replace `YourProject` in the examples with your project’s namespace prefix. Look before `.Pages` on the `namespace` line in `Pages/Index.cshtml.cs`.

### Where does the `Data` folder go?

Right-click the **project name** in the project tree and create a folder named `Data`. In Visual Studio, choose **Add → New Folder**. It should appear **alongside** `Models` and `Pages` at the same level.

After you add the class in the next step, this part of your project tree should look like this.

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

### Create a C# class in `Data`

Right-click `Data`, choose **Add → Class** and name the class `AppDbContext`. Open the new `Data/AppDbContext.cs` file and replace its contents with the following code.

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

Apply the following change to the existing file. Omit the `+` and `-` markers when copying the code.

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

Apply the following change to the existing file. Omit the `+` and `-` markers when copying the code.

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

Apply the following change to the existing file. Omit the `+` and `-` markers when copying the code.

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

## Create a migration and update the database

<div markdown="1" class="box-note">

Open `.gitignore` in the repository root next to the solution file. Append the two lines marked with `+`, leaving out the `+` markers, and save.

```diff
+*.db
+*.db-*
```

</div>

<div markdown="1" class="box-warning">

**Stop** the site in your editor before running migration commands. If you started it in a terminal, press `Ctrl+C` there. A running site can lock a file that EF needs to rebuild.

Save your code, return to the command window and type `dir` on Windows or `ls` on Mac. If you are still in the outer solution folder, enter the project folder again (`cd RazorPractice` in our example). List the files, check that you see the `.csproj` file and run the commands below.

Run the commands one at a time. The first creates a migration from your model. The second applies all pending migrations to your local database.

If you pulled the migration files on another computer, run `dotnet tool restore` from the repository root first. Return to the project folder and run only the second command to update your local `App.db`.

```shell
dotnet ef migrations add InitialAnimals
dotnet ef database update
```

</div>

{: .box-note}
The first command creates two files in `Migrations`. Their names start with a date and time and end in `_InitialAnimals.cs` and `_InitialAnimals.Designer.cs`. Your timestamp will be different. Keep the generated names and migration ID. EF also creates `AppDbContextModelSnapshot.cs`, which describes the current model.

After the second command creates the database, find `App.db` next to `Program.cs` in the project folder. While the site runs you may also see `App.db-shm` and `App.db-wal`. All three files belong to your local database.

## Run and check

1. Check that the database update succeeded and start the site.
2. Open `/Animals`. You should see the message for an empty list instead of a server error.
3. Check that `App.db`, `App.db-shm` and `App.db-wal` are absent from **Commit** in Rider or **Git Changes** in Visual Studio.
4. Include the C# files in `Migrations`, `.config/dotnet-tools.json` and `.gitignore` in your commit.

## Individual task and reflection

Draw a Mermaid diagram showing the path from a class to a table and then to a page. Explain which files go into Git and which each computer creates locally.

{: .box-success}
After each significant change, review the diff, stage the files, write a clear commit message and push. Check that the change reached GitHub. Everyone needs at least 50 meaningful commits over the year, even if you always use the same laptop.

{: .box-note}
AI can help you understand errors and debug. You are responsible for writing, testing and explaining your code. Do not use an agent to write the project for you.

<!-- teacher-notes:start
class_periods: 4
teacher-notes:end -->

<!-- lesson-next:start -->
---

## Next steps

- [Continue: 16 — Add an animal and validate input]({{ '/taba/en/16-create-validation/' | relative_url }})
<!-- lesson-next:end -->
