---
layout: page
title: "19 — Keepers and animals: a one-to-many relationship"
subtitle: "How do two classes become linked tables, and who will care for the animals already in the database?"
lang: en
language: en
translation_of: /taba/19-keepers-animals/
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
Give each animal one keeper. Define the relationship in the `Animal` and `Keeper` classes, assign existing animals to the shelter team and display the keeper’s name beside each animal.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Previous lesson: 18 — Peer review and learning together]({{ '/taba/en/18-core-project/' | relative_url }}){: data-sequence-nav="prev"} · [Next lesson: 20 — Managing keepers and existing relationships (Hebrew)]({{ '/taba/20-keeper-crud/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

## Who cares for Luna, Milo and Nala?

Each animal has its own ID in `Animals`. Follow the arrows from Luna (לונה), Milo (מילו) and Nala (נלה) to a single row in `Keepers`.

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

[![Rider database diagram with an arrow from Animals to Keepers]({{ '/assets/img/taba/rider-animals-keepers.png' | relative_url }})]({{ '/assets/img/taba/rider-animals-keepers.png' | relative_url }})

In the Rider screenshot, the arrow label shows that `Animals.KeeperId` references `Keepers.Id`.

**Open the diagram yourself after applying the migration**

1. In Rider, open the **Database** tool window, refresh `App.db`, then expand `main` and `tables`.
2. Click `Animals`. Hold **Ctrl** (**⌘** on macOS) and click `Keepers` so both tables are selected.
3. Right-click either selected table. Under **Diagrams**, choose **Show Diagram** and look for `KeeperId:Id` on the arrow.

</div>
</div>

### Primary key (PK)

In each table, `Id` is the primary key. Every row needs a value, and that value must be **unique** within the table. Two rows in the same table cannot share an ID.

Luna has `Id = 12`. The database rejects a second animal with `Id = 12`. A keeper can have `Id = 12` because keepers belong to a different table.

### Foreign key (FK)

`Animals.KeeperId` is a foreign key that references the primary key `Keepers.Id`. All three animals have `KeeperId = 1`. One keeper, the shelter team (צוות המקלט), cares for all three. This is a **one-to-many relationship**.

To save an animal with `KeeperId = 2`, a row with `Id = 2` must already exist in `Keepers`. Otherwise the database rejects the insert. Add the keeper first. The same rule applies when changing an animal’s keeper.

What happens if you try to save an animal without choosing a keeper? Every animal in this lesson must have a keeper, including animals saved in earlier lessons.

{: .box-note}
**Database integrity** means that stored data follows rules that keep it valid and consistent. Primary key uniqueness is one such rule. **Referential integrity** means every reference points to an existing row. We will also prevent deletion of a keeper while animals still refer to that keeper.

{: .box-success}
Milo moves to keeper `2`. What should you check in `Keepers` first? Which field in Milo’s row changes? What value will `Animals.Id` keep?

## 1. Describe the relationship in two classes

Each animal has one keeper, and a keeper can care for many animals. Which class should store the keeper’s ID? Make a prediction before reading the code.

{: .box-note}
Replace `YourProject` with the namespace prefix before `.Pages` in the `namespace` line of `Pages/Index.cshtml.cs`. In existing files, the `+` and `-` markers indicate changes. Omit them when entering the code.

### `Models/Keeper.cs`

A keeper can be a person or a team. For now, keep just the ID and the name to display. Several animal records can store the same keeper ID, so this class needs no list of animal IDs.

Create `Models/Keeper.cs` and paste in the following code.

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

Return to Milo. His row will store the number `1`. To display the name “shelter team”, we will ask EF to load the keeper object. Add the two properties below.

````diff
 using System.ComponentModel.DataAnnotations;
+using Microsoft.EntityFrameworkCore;

 namespace YourProject.Models;

 /// <summary>חיה אחת באתר, הנשמרת כרשומה בטבלת Animals.</summary>
 public class Animal
 {
     public int Id { get; set; }
+
+    // The table stores the foreign key. Every animal must have a keeper ID.
+    [Display(Name = "מטפל")]
+    [Range(1, int.MaxValue, ErrorMessage = "בחרו מטפל")]
+    public int KeeperId { get; set; }
+
+    // This navigation property gives access to the keeper once EF loads it.
+    // The database blocks deletion while an animal references that keeper.
+    [DeleteBehavior(DeleteBehavior.Restrict)]
+    public Keeper? Keeper { get; set; }
+
     [Required(ErrorMessage = "כתבו שם לחיה"), StringLength(60)]
     [Display(Name = "שם")]
     public string Name { get; set; } = "";
````

### How does EF recognize a one-to-many relationship?

| What we wrote in the classes | What EF infers by convention |
| :--- | :--- |
| Each class has an `Id` | It is the primary key of its table. |
| `Animal` has a single reference of type `Keeper` | Each animal points to one keeper. Many animals can point to that same keeper. |
| The numeric property is named `KeeperId` | Its name combines `Keeper` and `Id`. It is the foreign key referencing `Keepers.Id`. |
| `KeeperId` has type `int` | The database column requires a value. |

{: .box-note}
**Why does only `Keeper` have a question mark?** We can know the keeper’s ID is `1` before we fetch the keeper’s details. The database requires `KeeperId`. In memory, `Keeper` can be `null` until we load the object. The table stores one column for the relationship, `KeeperId`.

We added two rules. `Range` checks that the form contains a positive number. `DeleteBehavior.Restrict` changes EF’s default behavior for a required relationship. The database blocks deletion of a keeper who still has animals. This protects the animals if someone tries to delete the shelter team.

{: .box-note .object-lab-note}
In the [object lab]({{ '/labs/object-lab/' | relative_url }}#navigation), predict the values of `KeeperId` and `Keeper` when you load an animal with and without `Include`.

## 2. Who will care for the animals already in the database?

Milo already has a row in `Animals`. Which number should go in the new required column? Create the shelter team (צוות המקלט) as the first keeper, with `Id = 1`. The database update will assign all existing animals to the team. You can choose a different keeper later.

### `Data/AppDbContext.cs`

````diff
 public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
 {
     public DbSet<Animal> Animals => Set<Animal>();
+
+    // Use db.Keepers to query keepers and add new ones.
+    public DbSet<Keeper> Keepers => Set<Keeper>();
+
+    // EF infers the tables and their relationship from the classes and attributes.
+    // In OnModelCreating we can add rules or override conventions.
+    // Here we define the shelter team and make it the default keeper.
+    protected override void OnModelCreating(ModelBuilder modelBuilder)
+    {
+        // The migration inserts one keeper with a fixed ID.
+        modelBuilder.Entity<Keeper>().HasData(new Keeper { Id = 1, Name = "צוות המקלט" });
+
+        // HasData adds the team. This default assigns existing animals to it.
+        // Without it, existing rows would get 0. No keeper has ID 0, so the migration would fail.
+        modelBuilder.Entity<Animal>().Property(a => a.KeeperId).HasDefaultValue(1);
+    }
 }
````

{: .box-success}
Follow Milo’s row through the update. `HasData` adds the shelter team to the keepers table. `HasDefaultValue` sets the number written into Milo’s row when the foreign key column is added.

## 3. Choose a keeper on the form

The list shows the name “shelter team” and sends the value `1`. Give the “Choose a keeper” option the value `0` so the form can detect a missing selection.

1. **In the browser**, display the options read from `Keepers`. After a validation error, load the options again before showing the form.
2. **On the server**, `Range` rejects `0`. A number such as `999` passes the range check, so use `AnyAsync` to check that a keeper with that ID exists.
3. **In the database**, the foreign key protects the relationship even if the keeper is deleted between the server check and the save.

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

## 4. Display each animal’s keeper

### `Pages/Animals/Index.cshtml.cs`

Inside `OnGetAsync`, add `.Include(a => a.Keeper)` to load each animal’s keeper. The highlighted part shows the change.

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

## 5. Assign existing animals to the shelter team

<div markdown="1" class="box-warning">

**Stop the site and save your code.** Open a terminal in the project folder containing the `.csproj` file. Run the commands in order and wait for each to succeed.

```shell
dotnet ef migrations add AddKeepers
dotnet ef database update
```

</div>

## 6. Run and check

Restart the site and open the list of animals.

1. Find an animal you added in an earlier lesson. Check its name and description and look for the shelter team beside it.
2. Open the animal for editing. Check that the team is already selected.
3. Try adding an animal while the list still shows “Choose a keeper”. Check that the form displays an error.
4. Choose the shelter team and save. Find two different animals with the same keeper in the list.

## Individual task and reflection

Milo was already in the database before you added keepers. How did he get a keeper without anyone opening the edit form? Explain using `HasData` and `HasDefaultValue`.

{: .box-success}
After each significant change, review the diff, stage your files, write a descriptive commit message and push. Check GitHub. Make at least 50 meaningful commits over the year, even if you always use the same laptop.

{: .box-note}
Use AI to understand errors and debug. Write, test and explain your own code. Do not have an agent write the project for you.

<!-- teacher-notes:start
class_periods: 3
teacher-notes:end -->

<!-- lesson-next:start -->
---

## Next steps

- [Continue: 20 — Managing keepers and existing relationships (Hebrew)]({{ '/taba/20-keeper-crud/' | relative_url }})
- [22 — Search and filtering with the sample keeper (Hebrew)]({{ '/taba/22-filtering/' | relative_url }})
<!-- lesson-next:end -->
