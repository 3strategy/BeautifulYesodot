---
layout: page
title: "19 — Смотрители и животные: связь «один ко многим»"
subtitle: "Как два класса превращаются в связанные таблицы и кто будет заботиться о животных, уже записанных в базе?"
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
companion_previous: 0c0c792177b8e55c202e007909d5ea5d0e856589
---

{: .box-note}
Назначьте каждому животному одного смотрителя. Опишите связь в классах `Animal` и `Keeper`, поручите уже добавленных животных команде приюта и покажите имя смотрителя рядом с каждым животным.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Предыдущий урок: 18 — Взаимная проверка и обмен опытом]({{ '/taba/ru/18-core-project/' | relative_url }}){: data-sequence-nav="prev"} · [Следующий урок: 20 — Управление смотрителями и существующими связями (на иврите)]({{ '/taba/20-keeper-crud/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

## Кто заботится о Луне, Майло и Нале?

У каждого животного в таблице `Animals` свой номер. Проследите, как стрелки от Луны (לונה), Майло (מילו) и Налы (נלה) ведут к одной строке в `Keepers`.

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

[![Диаграмма базы в Rider со стрелкой от Animals к Keepers]({{ '/assets/img/taba/rider-animals-keepers.png' | relative_url }})]({{ '/assets/img/taba/rider-animals-keepers.png' | relative_url }})

На снимке из Rider подпись на стрелке показывает, что `Animals.KeeperId` ссылается на `Keepers.Id`.

**Откройте диаграмму после применения миграции**

1. В Rider откройте окно **Database**, обновите `App.db` и разверните сначала `main`, затем `tables`.
2. Выберите `Animals`. Удерживая **Ctrl** (в macOS — **⌘**), щёлкните по `Keepers`, чтобы выделить обе таблицы.
3. Щёлкните правой кнопкой мыши по любой из выделенных таблиц. В меню **Diagrams** выберите **Show Diagram** и найдите на стрелке подпись `KeeperId:Id`.

</div>
</div>

### Первичный ключ (Primary Key, PK)

В обеих таблицах первичный ключ — `Id`. У каждой строки должно быть значение ключа, **уникальное** (Unique) в пределах таблицы. У двух строк одной таблицы не может быть одинакового идентификатора.

У Луны `Id = 12`. База отклонит попытку добавить ещё одно животное с `Id = 12`. У смотрителя может быть `Id = 12`, потому что он записан в другой таблице.

### Внешний ключ (Foreign Key, FK)

Внешний ключ `Animals.KeeperId` ссылается на первичный ключ `Keepers.Id`. У всех трёх животных `KeeperId = 1`. За ними ухаживает одна команда приюта (צוות המקלט). Это **связь «один ко многим»**.

Чтобы сохранить животное с `KeeperId = 2`, в `Keepers` уже должна быть строка с `Id = 2`. Иначе база отклонит вставку. Сначала добавьте смотрителя. То же правило действует при смене смотрителя.

Что произойдёт, если попробовать сохранить животное, не выбрав смотрителя? В этом уроке смотритель должен быть у каждого животного, включая тех, кого добавили на прошлых занятиях.

{: .box-note}
**Целостность базы данных (Database Integrity)** означает, что данные соответствуют правилам, которые обеспечивают их корректность и согласованность. Одно из правил — уникальность первичного ключа. **Ссылочная целостность (Referential Integrity)** означает, что каждая ссылка ведёт к существующей строке. Запретим удалять смотрителя, пока на него ссылаются животные.

{: .box-success}
Майло переходит к смотрителю с номером `2`. Что вы сначала проверите в `Keepers`? Какое поле изменится в строке Майло? Какое значение сохранится в `Animals.Id`?

## 1. Описываем связь в двух классах

У каждого животного один смотритель, а у смотрителя может быть много животных. В каком классе стоит хранить номер смотрителя? Ответьте, прежде чем смотреть код.

{: .box-note}
Замените `YourProject` на часть пространства имён перед `.Pages` в строке `namespace` файла `Pages/Index.cshtml.cs`. При изменении существующих файлов знаки `+` и `-` показывают изменения. Вводите код без этих знаков.

### `Models/Keeper.cs`

Смотрителем может быть человек или команда. Пока достаточно номера и имени для показа на сайте. Несколько животных могут ссылаться на одного смотрителя, поэтому хранить здесь список номеров животных не требуется.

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

Вернёмся к Майло. В его строке сохраним число `1`. Чтобы показать название «команда приюта», попросим EF загрузить объект смотрителя. Добавьте следующие два свойства.

````diff
 using System.ComponentModel.DataAnnotations;
+using Microsoft.EntityFrameworkCore;

 namespace YourProject.Models;

 /// <summary>חיה אחת באתר, הנשמרת כרשומה בטבלת Animals.</summary>
 public class Animal
 {
     public int Id { get; set; }
+
+    // В таблице хранится внешний ключ. У каждого животного должен быть номер смотрителя.
+    [Display(Name = "מטפל")]
+    [Range(1, int.MaxValue, ErrorMessage = "בחרו מטפל")]
+    public int KeeperId { get; set; }
+
+    // Свойство навигации даёт доступ к смотрителю после загрузки его данных.
+    // База отклонит удаление смотрителя, пока на него ссылается животное.
+    [DeleteBehavior(DeleteBehavior.Restrict)]
+    public Keeper? Keeper { get; set; }
+
     [Required(ErrorMessage = "כתבו שם לחיה"), StringLength(60)]
     [Display(Name = "שם")]
     public string Name { get; set; } = "";
````

### Как EF распознаёт связь «один ко многим»?

| Что записано в классах | Что EF определяет по соглашениям |
| :--- | :--- |
| В каждом классе есть `Id` | Это первичный ключ его таблицы. |
| У `Animal` есть свойство, которое ссылается на один объект типа `Keeper` | У животного один смотритель. На него могут ссылаться сразу несколько животных. |
| Числовое свойство называется `KeeperId` | Имя составлено из `Keeper` и `Id`. Это внешний ключ, который ссылается на `Keepers.Id`. |
| Тип `KeeperId` — `int` | Столбец базы требует значения. |

{: .box-note}
**Почему знак вопроса стоит только у `Keeper`?** Номер смотрителя `1` можно узнать ещё до загрузки его данных. В базе значение `KeeperId` обязательно. В памяти свойство `Keeper` может быть равно `null`, пока объект не загружен. Для связи в таблице хранится один столбец — `KeeperId`.

Мы добавили два правила. `Range` проверяет, что в форме выбрано положительное число. `DeleteBehavior.Restrict` меняет стандартное поведение EF для обязательной связи. База отклонит удаление смотрителя, за которым ещё числятся животные. Так животные сохранятся, даже если кто-то попробует удалить команду приюта.

{: .box-note .object-lab-note}
В [лаборатории объектов]({{ '/labs/object-lab/' | relative_url }}#navigation) попробуйте предсказать значения `KeeperId` и `Keeper`, если загрузить животное с `Include` и без него.

## 2. Кто будет заботиться о животных, уже записанных в базе?

У Майло уже есть строка в `Animals`. Какое число записать в новый обязательный столбец? Создадим первого смотрителя — команду приюта (צוות המקלט) с `Id = 1`. При обновлении базы все существующие животные будут закреплены за командой. Позже смотрителя можно будет сменить.

### `Data/AppDbContext.cs`

````diff
 public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
 {
     public DbSet<Animal> Animals => Set<Animal>();
+
+    // Через db.Keepers можно находить смотрителей и добавлять новых.
+    public DbSet<Keeper> Keepers => Set<Keeper>();
+
+    // EF определяет таблицы и связь по классам и их атрибутам.
+    // В OnModelCreating можно добавить правила или изменить настройки по умолчанию.
+    // Здесь задаём команду приюта и назначаем её смотрителем по умолчанию.
+    protected override void OnModelCreating(ModelBuilder modelBuilder)
+    {
+        // Миграция добавит смотрителя с фиксированным номером.
+        modelBuilder.Entity<Keeper>().HasData(new Keeper { Id = 1, Name = "צוות המקלט" });
+
+        // HasData добавляет команду. Это значение по умолчанию закрепляет за ней уже записанных животных.
+        // Без него старые строки получили бы 0. Смотрителя с таким номером нет, и миграция завершилась бы ошибкой.
+        modelBuilder.Entity<Animal>().Property(a => a.KeeperId).HasDefaultValue(1);
+    }
 }
````

{: .box-success}
Проследите, что произойдёт со строкой Майло. `HasData` добавляет команду приюта в таблицу смотрителей. `HasDefaultValue` задаёт номер, который появится в строке Майло при добавлении столбца внешнего ключа.

## 3. Выбираем смотрителя в форме

Список показывает название «команда приюта» и отправляет значение `1`. Варианту «Выберите смотрителя» присвоим значение `0`. Так форма определит, что смотритель ещё не выбран.

1. **В браузере** покажите варианты, загруженные из `Keepers`. После ошибки проверки снова загрузите список перед показом формы.
2. **На сервере** `Range` отклонит `0`. Число `999` входит в допустимый диапазон, поэтому через `AnyAsync` проверяем, существует ли смотритель с таким номером.
3. **В базе данных** внешний ключ защищает связь, даже если смотрителя успеют удалить между проверкой на сервере и сохранением.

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

## 4. Показываем имя смотрителя рядом с животным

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

## 5. Назначаем команду приюта уже добавленным животным

<div markdown="1" class="box-warning">

**Остановите сайт и сохраните код.** Откройте терминал в папке проекта с файлом `.csproj`. Выполните команды по порядку, дожидаясь успешного завершения каждой.

```shell
dotnet ef migrations add AddKeepers
dotnet ef database update
```

</div>

## 6. Запускаем и проверяем

Снова запустите сайт и откройте список животных.

1. Найдите животное, добавленное на прошлом уроке. Проверьте его имя и описание. Рядом должна быть указана команда приюта.
2. Откройте запись для редактирования. Убедитесь, что команда уже выбрана в списке.
3. Попробуйте добавить животное, оставив в списке вариант «Выберите смотрителя». Форма должна показать ошибку.
4. Выберите команду приюта и сохраните запись. Найдите в списке двух разных животных с одним смотрителем.

## Самостоятельная работа и проверка понимания

Майло уже был в базе до добавления смотрителей. Как у него появился смотритель, если форму редактирования никто не открывал? Объясните с помощью `HasData` и `HasDefaultValue`.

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
