---
layout: page
title: "16 — Добавляем животное и проверяем ввод"
subtitle: "Создаём форму, проверяем и сохраняем данные, пишем описание в Markdown"
lang: ru
language: ru
translation_of: /taba/16-create-validation/
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 17
track: core
published: true
companion_commit: 74695cb50e2a89e83e455430447e06233becc92d
companion_previous: b5f18f08235b92724f86fba55cff23d9749b2818
---

{: .box-note}
Создайте форму для добавления животного в базу. Покажите сообщение с подсказкой, если не хватает имени или описания либо неверно указан путь к картинке.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Предыдущий урок: 15 — Сохраняем данные с помощью EF Core и SQLite]({{ '/taba/ru/15-ef-sqlite/' | relative_url }}){: data-sequence-nav="prev"} · [Следующий урок: 17 — Изменяем и удаляем записи]({{ '/taba/ru/17-edit-delete/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/74695cb50e2a89e83e455430447e06233becc92d) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/b5f18f08235b92724f86fba55cff23d9749b2818...74695cb50e2a89e83e455430447e06233becc92d)
-->

## Чему вы научитесь

- Проследить путь от GET к форме, затем через POST и сохранение обратно к списку.
- Использовать `Required` и `ModelState`.
- Сохранить описание в формате Markdown как текст.

## 1. Задаём правила ввода

Атрибуты над свойствами задают правила проверки. `Required` требует заполнить поле, а `StringLength` ограничивает длину. `ImagePath` указывает на картинку в `wwwroot/images`. Путь должен начинаться с `/images/` и заканчиваться допустимым расширением изображения. Сравните `/images/fox.svg` с неверным путём и прочитайте сообщение об ошибке.

## 2. Связываем форму с моделью

`asp-for` создаёт имена полей по свойствам `Animal`. `BindProperty` получает значения после POST. При ошибке возвращаем `Page()`, чтобы показать сообщения и сохранить введённые значения в форме. Если данные верны, создаём объект и копируем только разрешённые поля. Значение `Id` назначает сама база.

## 3. Сохраняем один раз

`Add` готовит запись к добавлению, а `SaveChangesAsync` сохраняет её. `RedirectToPage` возвращает вас к списку, поэтому обновление страницы не отправляет форму повторно. Сохраните встроенную защиту формы Razor от подделки запросов. Сервер проверяет ввод, даже если браузер не показывает проверку на месте.

## Изменения в коде

{: .box-note}
Замените `YourProject` в примерах на начало пространства имён своего проекта. Оно стоит перед `.Pages` в строке `namespace` файла `Pages/Index.cshtml.cs`.

### `Models/Animal.cs`

Внесите изменения в существующий файл. При копировании кода пропускайте знаки `+` и `-` в начале строк.

````diff
+using System.ComponentModel.DataAnnotations;
+
 namespace YourProject.Models;

 /// <summary>חיה אחת באתר, הנשמרת כרשומה בטבלת Animals.</summary>
 public class Animal
 {
     public int Id { get; set; }
+    [Required(ErrorMessage = "כתבו שם לחיה"), StringLength(60)]
+    [Display(Name = "שם")]
     public string Name { get; set; } = "";
+    [Required(ErrorMessage = "כתבו תיאור"), StringLength(6000)]
+    [Display(Name = "תיאור ב־Markdown")]
     public string Description { get; set; } = "";
+    [Required, RegularExpression(@"^/images/[A-Za-z0-9_-]+\.(svg|png|jpg|jpeg|webp)$",
+        ErrorMessage = "בחרו קובץ תמונה מקומי, לדוגמה /images/fox.svg")]
+    [Display(Name = "נתיב תמונה")]
     public string ImagePath { get; set; } = "/images/fox.svg";
 }
````

### Создаём страницу Razor в папке `Pages/Animals`

В папке `Animals` создайте **Razor Page** с именем `Create` [как на уроке 8]({{ '/taba/ru/08-pages-and-forms/' | relative_url }}#razor-page). Сначала откройте созданный вместе со страницей файл `Create.cshtml.cs`.

### `Pages/Animals/Create.cshtml.cs`

Замените содержимое созданного файла следующим кодом и сохраните его.

````csharp
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using YourProject.Data;
using YourProject.Models;

namespace YourProject.Pages.Animals;

/// <summary>מציג טופס ומוסיף רשומה תקינה למסד.</summary>
public class CreateModel(AppDbContext db) : PageModel
{
    [BindProperty]
    public Animal Animal { get; set; } = new();

    public void OnGet() { }

    /// <summary>מקבל את הטופס. מעתיקים רק שדות שהתלמיד רשאי לערוך.</summary>
    public async Task<IActionResult> OnPostAsync()
    {
        if (!ModelState.IsValid) return Page();

        var animal = new Animal
        {
            Name = Animal.Name,
            Description = Animal.Description,
            ImagePath = Animal.ImagePath
        };
        db.Animals.Add(animal);
        await db.SaveChangesAsync();
        return RedirectToPage("Index");
    }
}
````

### `Pages/Animals/Create.cshtml`

Откройте файл представления той же страницы и замените его содержимое следующим кодом.

````cshtml
@page
@model YourProject.Pages.Animals.CreateModel
@{
    ViewData["Title"] = "הוספת חיה";
}
<h1>הוספת חיה</h1>
<form method="post" class="card p-4 col-lg-8">
    <div asp-validation-summary="All" class="text-danger" role="alert"></div>
    <label asp-for="Animal.Name" class="form-label"></label>
    <input asp-for="Animal.Name" class="form-control mb-3" />
    <label asp-for="Animal.Description" class="form-label"></label>
    <textarea asp-for="Animal.Description" class="form-control mb-3" rows="7"></textarea>
    <label asp-for="Animal.ImagePath" class="form-label"></label>
    <input asp-for="Animal.ImagePath" class="form-control mb-3" dir="ltr" />
    <button class="btn btn-primary" type="submit">הוספת חיה</button>
    <a asp-page="Index" class="mt-3">חזרה לרשימה</a>
</form>
````

### `Pages/Animals/Index.cshtml`

Внесите изменения в существующий файл. При копировании кода пропускайте знаки `+` и `-` в начале строк.

````diff
 @{
     ViewData["Title"] = "החיות";
 }
 <h1>החיות שלנו</h1>
+<a asp-page="Create" class="btn btn-primary mb-4">הוספת חיה</a>
 @if (Model.Animals.Count == 0)
 {
-    <p class="alert alert-info">עוד אין חיות. בקרוב נוסיף את הראשונה.</p>
+    <p class="alert alert-info">עוד אין חיות. הוסיפו את הראשונה באמצעות הכפתור.</p>
 }
 <div class="row g-4">
 @foreach (var animal in Model.Animals)
 {
````

<!--
<details open markdown="1"><summary>קבצים חדשים שנוספו או נוצרו בשלב</summary>

אלה הקבצים החדשים שנוספו או נוצרו בשלב הזה. קובצי מיגרציה או תשתית שנוצרים בפקודה אין להעתיק ידנית.

- [RazorTaba/Migrations/20260905065718_AnimalValidation.Designer.cs](https://github.com/3strategy/razortaba/blob/74695cb50e2a89e83e455430447e06233becc92d/RazorTaba/Migrations/20260905065718_AnimalValidation.Designer.cs)
- [RazorTaba/Migrations/20260905065718_AnimalValidation.cs](https://github.com/3strategy/razortaba/blob/74695cb50e2a89e83e455430447e06233becc92d/RazorTaba/Migrations/20260905065718_AnimalValidation.cs)
- [RazorTaba/Migrations/AppDbContextModelSnapshot.cs](https://github.com/3strategy/razortaba/blob/74695cb50e2a89e83e455430447e06233becc92d/RazorTaba/Migrations/AppDbContextModelSnapshot.cs)

</details>
-->

## Обновляем базу перед добавлением животных

<div markdown="1" class="box-warning">

**Остановите сайт перед выполнением команд миграции.** Нажмите **Stop** в редакторе или `Ctrl+C` в терминале, где работает сайт. После обновления запустите сайт снова, проверьте форму и сделайте коммит.

Как и на [уроке 15]({{ '/taba/ru/15-ef-sqlite/' | relative_url }}#what-is-a-migration), первая команда создаёт файлы миграции, а вторая применяет её к локальной базе. Миграция может оказаться пустой, если правила проверки не требуют изменений в таблице SQLite. Даже в этом случае примените миграцию и включите её в коммит.

Сохраните код и откройте терминал в папке проекта с файлом `.csproj`. Выполняйте команды по одной и каждый раз дожидайтесь успешного завершения.

Если в папке `Migrations` уже есть файл с окончанием `_AnimalValidation.cs`, выполните только вторую команду.

```shell
dotnet ef migrations add AnimalValidation
dotnet ef database update
```

</div>

### Уже пробовали добавлять животных?

1. Нажмите **Stop** в редакторе или `Ctrl+C` в терминале, где работает сайт. Если EF сообщил `Build failed` из-за занятого файла `.exe`, остановка сайта освободит файл. Если сборка снова завершится с ошибкой, выполните `dotnet build` в той же папке и исправьте указанную ошибку.
2. Завершите миграцию по инструкции выше. Оставьте `App.db` на месте, чтобы сохранить введённые данные.
3. Запустите сайт и откройте список животных. Если животное есть в списке, запись сохранилась. Если его нет, заполните и отправьте форму ещё раз.

## Запускаем и проверяем

1. Добавьте животное с допустимым именем и описанием. Проверьте, что оно появилось в списке.
2. Отправьте форму с пустым именем. Убедитесь, что появилась ошибка и новая запись не добавилась.
3. Введите внешний адрес картинки и убедитесь, что форма просит исправить его.
4. Перезапустите сайт и убедитесь, что животное осталось в списке.
5. Включите в коммит файлы миграции и `AppDbContextModelSnapshot.cs` из папки `Migrations`.

## Самостоятельная работа и проверка понимания

Добавьте два объекта по теме своего сайта. Объясните своими словами разницу между `Add` и `SaveChangesAsync`. Если вы изучали модель и форму отдельно, сделайте для каждой части свой коммит.

{: .box-success}
После каждого значимого изменения просмотрите diff, добавьте файлы в Stage, напишите понятное сообщение коммита и выполните Push. Проверьте результат на GitHub. За год нужно сделать минимум 50 содержательных коммитов, даже если вы всегда работаете на одном ноутбуке.

{: .box-note}
ИИ может помочь разобраться в сообщении об ошибке и найти причину сбоя. Вы сами пишете, проверяете и объясняете свой код. Не поручайте агенту написание проекта.

<!-- teacher-notes:start
class_periods: 3
teacher-notes:end -->

<!-- lesson-next:start -->
---

## Дальше

- [Дальше: 17 — Изменяем и удаляем записи]({{ '/taba/ru/17-edit-delete/' | relative_url }})
<!-- lesson-next:end -->
