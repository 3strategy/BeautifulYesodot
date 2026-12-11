---
layout: page
title: "19 — Смотрители и животные: связь «один ко многим»"
subtitle: "Выбираем смотрителя, показываем его имя и прослеживаем проверки от формы до SQLite"
lang: ru
language: ru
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
Выберите смотрителя для каждого животного из раскрывающегося списка. Покажите его имя рядом с животным и проследите связь двух таблиц.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Предыдущий урок: 18 — Взаимная проверка и обмен опытом]({{ '/taba/ru/18-core-project/' | relative_url }}){: data-sequence-nav="prev"} · [Следующий урок: 20 — Управление смотрителями и существующими связями (на иврите)]({{ '/taba/20-keeper-crud/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/29e43eb541435c0b2bed9bd14841af47bc246b4f) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/0c0c792177b8e55c202e007909d5ea5d0e856589...29e43eb541435c0b2bed9bd14841af47bc246b4f)
-->

## Кто заботится о Луне, Майло и Нале?

У каждого животного в таблице `Animals` свой номер. Проследите, как стрелки от Луны (לונה), Майло (מילו) и Налы (נלה) ведут к одной строке в `Keepers`.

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

### Первичный ключ (Primary Key, PK)

В обеих таблицах первичный ключ — `Id`. У каждой строки должно быть значение ключа, **уникальное** (Unique) в пределах таблицы. У двух строк одной таблицы не может быть одинакового идентификатора.

У Луны `Id = 12`. База отклонит попытку добавить ещё одно животное с `Id = 12`. У смотрителя может быть `Id = 12`, потому что он записан в другой таблице.

### Внешний ключ (Foreign Key, FK)

Внешний ключ `Animals.KeeperId` ссылается на первичный ключ `Keepers.Id`. У всех трёх животных `KeeperId = 1`. За ними ухаживает одна команда приюта (צוות המקלט). Это **связь «один ко многим»**.

Чтобы сохранить животное с `KeeperId = 2`, в `Keepers` уже должна быть строка с `Id = 2`. Иначе база отклонит вставку. Сначала добавьте смотрителя. То же правило действует при смене смотрителя.

Чтобы сохранить старые записи, разрешим значение `NULL` в поле `KeeperId`. Оно означает, что смотритель ещё не назначен. Любое записанное число должно указывать на существующего смотрителя.

{: .box-note}
**Целостность базы данных (Database Integrity)** означает, что данные соответствуют правилам, которые обеспечивают их корректность и согласованность. Одно из правил — уникальность первичного ключа. **Ссылочная целостность (Referential Integrity)** означает, что каждая ссылка ведёт к существующей строке. Запретим удалять смотрителя, пока на него ссылаются животные.

{: .box-success}
Майло переходит к смотрителю с номером `2`. Что вы сначала проверите в `Keepers`? Какое поле изменится в строке Майло? Какое значение сохранится в `Animals.Id`?

## Чему вы научитесь

- Отличать внешний ключ от имени для показа на странице.
- Выбирать связанную запись с помощью элемента `select`.
- Менять структуру базы с сохранением данных.

## 1. Сохраняем связь по идентификатору

{: .box-note .object-lab-note}
Чем номер смотрителя отличается от самого объекта? В [лаборатории объектов]({{ '/labs/object-lab/' | relative_url }}#navigation) сравните `KeeperId` и `Keeper`. Что загрузится с `Include` и без него?

Объект `Keeper` представляет человека или команду. Учётными записями отдельно управляет `Identity`. Если команда сменит название, достаточно изменить одну строку в `Keepers`. Все три животных по-прежнему связаны с ней. С помощью `Include` загрузим данные смотрителя вместе с животными и покажем его имя.

## 2. Что произойдёт с уже добавленными животными?

Сохраните существующую базу. Миграция добавит команду приюта. У старых записей в списке будет отметка, что смотритель пока не назначен. Выберите его при редактировании. База допускает `NULL`, а формы добавления и редактирования требуют выбора.

## 3. Выбираем смотрителя из базы

С помощью `SelectList` создаём список вариантов из таблицы `Keepers`. После ошибки проверки загрузите список заново перед повторным показом формы.

## Изменения в коде

{: .box-note}
Замените `YourProject` на часть пространства имён перед `.Pages` в строке `namespace` файла `Pages/Index.cshtml.cs`. Оставьте строки на иврите, как на учебном сайте.

### `Models/Keeper.cs`

Создайте файл `Models/Keeper.cs` и вставьте в него следующий код.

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

Измените существующий файл. Знаки `+` и `-` обозначают изменения и не входят в код.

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

Измените существующий файл. Знаки `+` и `-` обозначают изменения и не входят в код.

````diff
 /// <summary>החיבור בין אובייקטי האתר לבין טבלאות מסד הנתונים.</summary>
 public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
 {
     public DbSet<Animal> Animals => Set<Animal>();
+    // Через свойство db.Keepers мы работаем со смотрителями.
+    // Set<Keeper>() возвращает набор сущностей для запросов и добавления смотрителей.
+    // Само обращение к свойству не загружает все строки из базы.
+    public DbSet<Keeper> Keepers => Set<Keeper>();
+
+    // С помощью override переопределяем метод DbContext. EF вызывает его при построении модели.
+    // По соглашениям EF распознаёт связь «один ко многим» и внешний ключ
+    // по свойствам Keeper и KeeperId класса Animal. EF учитывает и атрибуты вроде [Required].
+    // Здесь мы дополняем или переопределяем правила, которые EF вывел из классов.
+    // Например, разрешаем NULL и запрещаем автоматически удалять животных вместе со смотрителем.
+    // База данных начинает применять эти правила после выполнения миграции.
+    protected override void OnModelCreating(ModelBuilder modelBuilder)
+    {
+        // Выбираем класс Animal, потому что столбец находится в таблице Animals.
+        modelBuilder.Entity<Animal>()
+            // Для животного a выбираем числовое свойство с идентификатором смотрителя.
+            .Property(a => a.KeeperId)
+            // Разрешаем NULL, чтобы сохранить животных, которым ещё не назначили смотрителя.
+            // В модели EF эта настройка имеет приоритет над [Required].
+            // При проверке формы на сервере выбор по-прежнему обязателен.
+            .IsRequired(false);
+
+        // Описываем связь со стороны животного.
+        modelBuilder.Entity<Animal>()
+            // Свойство навигации Keeper указывает максимум на одного смотрителя.
+            .HasOne(a => a.Keeper)
+            // У одного смотрителя может быть много животных. Скобки пусты,
+            // поскольку в классе Keeper нет свойства с коллекцией животных.
+            .WithMany()
+            // Animals.KeeperId ссылается на первичный ключ Keepers.Id.
+            // Любое число в этом столбце должно указывать на существующего смотрителя.
+            .HasForeignKey(a => a.KeeperId)
+            // Миграция создаст правило ON DELETE RESTRICT. SQLite отклонит удаление,
+            // если в момент удаления на смотрителя ещё ссылается хотя бы одно животное.
+            .OnDelete(DeleteBehavior.Restrict);
+
+        // Выбираем сущность Keeper, чтобы задать начальные данные.
+        modelBuilder.Entity<Keeper>()
+            // Миграция добавит команду приюта с фиксированным идентификатором 1.
+            // Для уже имеющихся животных смотрителя нужно будет выбрать отдельно.
+            .HasData(new Keeper { Id = 1, Name = "צוות המקלט" });
+    }
 }
````

#### Кто проверяет выбор смотрителя для Майло?

Пусть в таблице есть только команда приюта с номером `1`. Что произойдёт, если в запросе для Майло придёт `KeeperId = 999`?

1. **В браузере** список показывает имена и отправляет выбранный номер. Запрос можно изменить перед отправкой, поэтому одного списка недостаточно для проверки номера.
2. **На сервере** атрибут `[Required]` проверяет наличие значения. Число `999` проходит эту проверку. В обработчике формы ниже метод `AnyAsync` спрашивает базу, есть ли такой смотритель. Если его нет, добавляем ошибку в `ModelState` и снова показываем форму до вызова `SaveChangesAsync`.
3. **В базе данных** после применения миграции SQLite проверяет внешний ключ при работе через подключение проекта. Даже если смотрителя успели удалить между проверкой на сервере и сохранением, база отклонит неверную ссылку.

{: .box-note}
`OnModelCreating` описывает модель EF Core. При создании миграции изменения превращаются в операции, например `AddForeignKey`. Файл `App.db` изменится при применении миграции. База допускает `NULL` для любого животного, даже нового, но каждое число должно указывать на существующего смотрителя. Обязательный выбор в форме — дополнительное правило сайта.

<details markdown="1"><summary>Зачем на уроке 20 проверять связь перед удалением смотрителя?</summary>

Правило `RESTRICT` проверяет ссылки, которые ещё существуют в момент выполнения команды удаления. Если EF уже отслеживает связанных животных, он может сначала записать `NULL` в их поле `KeeperId`, поскольку связь необязательна. Чтобы предотвратить и такую потерю связи, перед вызовом `Remove` мы проверим, есть ли у смотрителя животные.

</details>

### `Pages/Animals/Create.cshtml.cs`

Измените существующий файл. Знаки `+` и `-` обозначают изменения и не входят в код.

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

Измените существующий файл. Знаки `+` и `-` обозначают изменения и не входят в код.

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

Измените существующий файл. Знаки `+` и `-` обозначают изменения и не входят в код.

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

Измените существующий файл. Знаки `+` и `-` обозначают изменения и не входят в код.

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

Внутри `OnGetAsync` добавьте в запрос `.Include(a => a.Keeper)`, чтобы загрузить смотрителя каждого животного. Добавленный фрагмент выделен.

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

Измените существующий файл. Знаки `+` и `-` обозначают изменения и не входят в код.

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

## Обновляем базу перед назначением смотрителей

<div markdown="1" class="box-warning">

**Остановите сайт и сохраните код.** Выполните команды по порядку в папке проекта с файлом `.csproj`. Если в папке `Migrations` уже есть файл с окончанием `_AddKeepers.cs`, выполните только вторую команду.

```shell
dotnet ef migrations add AddKeepers
dotnet ef database update
```

Обновление создаёт таблицу `Keepers` с командой приюта и добавляет внешний ключ `KeeperId` в таблицу `Animals`.

</div>

## Запускаем и проверяем

Снова запустите сайт и откройте список животных.

1. Убедитесь, что после миграции ранее добавленное животное осталось в списке.
2. Откройте запись для редактирования, выберите צוות המקלט (команду приюта) и проверьте, что название появилось в списке.
3. Отправьте форму без смотрителя и проверьте сообщение об ошибке.
4. Назначьте одного смотрителя двум животным.

## Самостоятельная работа и проверка понимания

Нарисуйте двух смотрителей и трёх животных. Соедините их линиями и объясните, почему имя смотрителя не нужно хранить в описании животного.

{: .box-success}
После каждого существенного изменения проверьте diff, добавьте файлы в индекс, напишите содержательное сообщение коммита и выполните Push. Проверьте изменения на GitHub. За год сделайте не менее 50 содержательных коммитов, даже если работаете на одном ноутбуке.

{: .box-note}
ИИ может помочь разобраться в ошибке и найти её причину. Пишите, проверяйте и объясняйте код самостоятельно. Не поручайте агенту писать проект за вас.

<!-- teacher-notes:start
class_periods: 3
teacher-notes:end -->

<!-- lesson-next:start -->
---

## Дальше

- [Дальше: 20 — Управление смотрителями и существующими связями (на иврите)]({{ '/taba/20-keeper-crud/' | relative_url }})
- [22 — Поиск и фильтрация с готовым смотрителем (на иврите)]({{ '/taba/22-filtering/' | relative_url }})
<!-- lesson-next:end -->
