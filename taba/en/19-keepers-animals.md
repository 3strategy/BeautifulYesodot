---
layout: page
title: "19 — Keepers and animals: a one-to-many relationship"
subtitle: "Choose a keeper, display their name and follow the checks from the form to SQLite"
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
companion_commit: 29e43eb541435c0b2bed9bd14841af47bc246b4f
companion_previous: 0c0c792177b8e55c202e007909d5ea5d0e856589
---

{: .box-note}
Assign a keeper to each animal using a drop-down list. Display the keeper’s name next to each animal and see how the two tables connect.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Previous lesson: 18 — Peer review and learning together]({{ '/taba/en/18-core-project/' | relative_url }}){: data-sequence-nav="prev"} · [Next lesson: 20 — Managing keepers and existing relationships (Hebrew)]({{ '/taba/20-keeper-crud/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/29e43eb541435c0b2bed9bd14841af47bc246b4f) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/0c0c792177b8e55c202e007909d5ea5d0e856589...29e43eb541435c0b2bed9bd14841af47bc246b4f)
-->

## Who cares for Luna, Milo and Nala?

Each animal has its own ID in `Animals`. Follow the arrows from Luna (לונה), Milo (מילו) and Nala (נלה) to a single row in `Keepers`.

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

### Primary key (PK)

In each table, `Id` is the primary key. Every row needs a value, and that value must be **unique** within the table. Two rows in the same table cannot share an ID.

Luna has `Id = 12`. The database rejects a second animal with `Id = 12`. A keeper can have `Id = 12` because keepers belong to a different table.

### Foreign key (FK)

`Animals.KeeperId` is a foreign key that references the primary key `Keepers.Id`. All three animals have `KeeperId = 1`. One keeper, the shelter team (צוות המקלט), cares for all three. This is a **one-to-many relationship**.

To save an animal with `KeeperId = 2`, a row with `Id = 2` must already exist in `Keepers`. Otherwise the database rejects the insert. Add the keeper first. The same rule applies when changing an animal’s keeper.

We allow `NULL` in `KeeperId` to preserve older records. It means no keeper has been assigned yet. Any number we store must refer to an existing keeper.

{: .box-note}
**Database integrity** means that stored data follows rules that keep it valid and consistent. Primary key uniqueness is one such rule. **Referential integrity** means every reference points to an existing row. We will also prevent deletion of a keeper while animals still refer to that keeper.

{: .box-success}
Milo moves to keeper `2`. What should you check in `Keepers` first? Which field in Milo’s row changes? What value will `Animals.Id` keep?

## What you’ll learn

- Distinguish a foreign key from a display name.
- Select a related record with a `select` element.
- Update the database schema while preserving existing data.

## 1. Store the relationship using an ID

{: .box-note .object-lab-note}
How does a keeper’s ID differ from the keeper object? In the [object lab]({{ '/labs/object-lab/' | relative_url }}#navigation), compare `KeeperId` and `Keeper`. Predict what loads with and without `Include`.

A `Keeper` represents a person or team. `Identity` manages sign-in accounts separately. If the shelter team changes its name, update one row in `Keepers`. All three animals still point to that row. With `Include`, we can load the keeper along with the animals and display the name.

## 2. What happens to existing animals?

Keep the database. The migration adds the shelter team. Older animals appear as unassigned until you edit them and choose a keeper. The database allows `NULL`, while both the create and edit forms require a selection.

## 3. Choose a keeper from the database

`SelectList` builds the choices from `Keepers`. Reload the choices before showing the form again after a validation error.

## Code changes

{: .box-note}
Replace `YourProject` with the namespace prefix before `.Pages` in the `namespace` line of `Pages/Index.cshtml.cs`. Keep the Hebrew strings used by the sample site.

### `Models/Keeper.cs`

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

Update the existing file. The `+` and `-` markers show changes and are not part of the code.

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

Update the existing file. The `+` and `-` markers show changes and are not part of the code.

````diff
 /// <summary>החיבור בין אובייקטי האתר לבין טבלאות מסד הנתונים.</summary>
 public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
 {
     public DbSet<Animal> Animals => Set<Animal>();
+    // Use db.Keepers to work with keepers through this context.
+    // Set<Keeper>() returns the set we use to build queries and add keepers.
+    // Accessing the property alone does not load all the rows.
+    public DbSet<Keeper> Keepers => Set<Keeper>();
+
+    // We override a method inherited from DbContext. EF calls it when building the model.
+    // By convention, EF recognizes the one-to-many relationship and its foreign key
+    // from Keeper and KeeperId on Animal. It also reads attributes such as [Required].
+    // Here we add database rules or override what EF inferred from the classes.
+    // For example, we allow NULL and prevent automatic deletion of a keeper's animals.
+    // The database enforces these rules once we apply the migration.
+    protected override void OnModelCreating(ModelBuilder modelBuilder)
+    {
+        // Start with Animal because the column belongs to the Animals table.
+        modelBuilder.Entity<Animal>()
+            // For an animal a, select the numeric property that stores the keeper's ID.
+            .Property(a => a.KeeperId)
+            // Allow NULL so existing animals can stay unassigned.
+            // This overrides [Required] in the EF model. Server-side form validation
+            // still requires a selection.
+            .IsRequired(false);
+
+        // Describe the relationship starting from the animal.
+        modelBuilder.Entity<Animal>()
+            // Keeper is a navigation property pointing to at most one keeper object.
+            .HasOne(a => a.Keeper)
+            // One keeper can care for many animals. The parentheses are empty
+            // because Keeper has no collection property for its animals.
+            .WithMany()
+            // Animals.KeeperId references the primary key Keepers.Id.
+            // Every number stored here must identify an existing keeper.
+            .HasForeignKey(a => a.KeeperId)
+            // The migration creates an ON DELETE RESTRICT rule. SQLite rejects
+            // a delete if any animal still references that keeper at deletion time.
+            .OnDelete(DeleteBehavior.Restrict);
+
+        // Select the keeper entity to define its initial data.
+        modelBuilder.Entity<Keeper>()
+            // The migration inserts the shelter team with the fixed ID 1.
+            // Existing animals stay unassigned until we select a keeper for them.
+            .HasData(new Keeper { Id = 1, Name = "צוות המקלט" });
+    }
 }
````

#### Who checks Milo’s keeper?

Suppose the only keeper is the shelter team with ID `1`. What happens if a request sets Milo’s `KeeperId` to `999`?

1. **In the browser**, the list shows names and sends the selected ID. Someone can change a request before sending it, so the list alone cannot guarantee a valid ID.
2. **On the server**, `[Required]` checks for a value. The number `999` passes this check. In the form handler below, `AnyAsync` asks the database whether that keeper exists. If the answer is no, we add an error to `ModelState` and show the form again before reaching `SaveChangesAsync`.
3. **In the database**, once the migration is applied, SQLite enforces the foreign key on the project’s connection. Even if a keeper disappears between the server check and the save, the database rejects the invalid reference.

{: .box-note}
`OnModelCreating` describes the EF Core model. Creating a migration translates the change into operations such as `AddForeignKey`. Applying the migration changes `App.db`. The database then allows `NULL` for any animal, even a new one, but every number must match an existing keeper. Requiring a selection on the forms is an additional rule of the website.

<details markdown="1"><summary>Why check again before deleting a keeper in lesson 20?</summary>

`RESTRICT` checks the references that still exist when the database receives the delete command. If EF is already tracking the related animals, it may set their `KeeperId` values to `NULL` before deleting the keeper because the relationship is optional. To prevent that detachment too, we will check for animals before calling `Remove`.

</details>

### `Pages/Animals/Create.cshtml.cs`

Update the existing file. The `+` and `-` markers show changes and are not part of the code.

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

Update the existing file. The `+` and `-` markers show changes and are not part of the code.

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

Update the existing file. The `+` and `-` markers show changes and are not part of the code.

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

Update the existing file. The `+` and `-` markers show changes and are not part of the code.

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

Update the existing file. The `+` and `-` markers show changes and are not part of the code.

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

## Update the database before assigning keepers

<div markdown="1" class="box-warning">

**Stop the site and save your code.** Run these commands in order in the project folder containing the `.csproj` file. If `Migrations` already contains a file ending in `_AddKeepers.cs`, run only the second command.

```shell
dotnet ef migrations add AddKeepers
dotnet ef database update
```

The update creates `Keepers` with the shelter team and adds the foreign key `KeeperId` to `Animals`.

</div>

## Run and check

Restart the site and open the animal list.

1. Check that an existing animal is still listed after the migration.
2. Edit it, select צוות המקלט (shelter team) and check that the name appears.
3. Submit the form without a keeper and check for an error.
4. Assign two animals to the same keeper.

## Individual task and reflection

Draw two keepers and three animals. Connect them with lines and explain why the animal’s description does not need to store the keeper’s name.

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
