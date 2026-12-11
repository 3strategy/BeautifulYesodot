---
layout: page
title: "17 — Изменяем и удаляем записи"
subtitle: "Ищем запись по идентификатору, редактируем её, подтверждаем удаление и обрабатываем случай, когда запись не найдена"
lang: ru
language: ru
translation_of: /taba/17-edit-delete/
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 18
track: core
published: true
companion_commit: 5d8e9218600a868ac051cdf0034d25b3f189ebd2
companion_previous: 74695cb50e2a89e83e455430447e06233becc92d
---

{: .box-note}
Добавьте для каждого животного страницу с подробностями, форму редактирования и страницу подтверждения удаления. Покажите описание как статью в формате Markdown с диаграммой Mermaid.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Предыдущий урок: 16 — Добавляем животное и проверяем ввод]({{ '/taba/ru/16-create-validation/' | relative_url }}){: data-sequence-nav="prev"} · [Следующий урок: 18 — Взаимная проверка и обмен опытом]({{ '/taba/ru/18-core-project/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

## Что такое CRUD?

**CRUD** — это первые буквы английских названий четырёх действий с записями. Вы уже умеете добавлять животных и читать записи из базы. На этом уроке вы освоите ещё два действия — редактирование и удаление.

| По-английски | Значение | Пример на сайте о животных |
| :--- | :--- | :--- |
| **C**reate | Создание | Сохраните новое животное через форму **הוספת חיה** (Добавить животное). В таблице появится новая строка. |
| **R**ead | Чтение | Нажмите **לסיפור המלא** (Полная история), чтобы увидеть сохранённое описание. |
| **U**pdate | Обновление | Нажмите **עריכה** (Изменить), измените описание и сохраните его в той же строке. |
| **D**elete | Удаление | Подтвердите действие кнопкой **כן, למחוק** (Да, удалить). Строка животного исчезнет из таблицы. |

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/5d8e9218600a868ac051cdf0034d25b3f189ebd2) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/74695cb50e2a89e83e455430447e06233becc92d...5d8e9218600a868ac051cdf0034d25b3f189ebd2)
-->

## Чему вы научитесь

- Находить запись по `Id`.
- Обновлять объект, изменения которого уже отслеживает EF Core.
- Показывать страницу подтверждения перед удалением записи.

## Проследим путь одной записи

`asp-route-id` добавляет идентификатор в адрес страницы. При запросе GET страница `Edit` загружает запись и показывает её значения в форме. При POST она снова находит запись, проверяет ввод и копирует разрешённые поля. Для редактирования достаточно обновить найденную запись без вызова `Add`.

При GET страница `Delete` просит подтвердить удаление. Только при POST вызываются `Remove` и `SaveChangesAsync`. Если записи с указанным в адресе идентификатором нет, страница возвращает ошибку 404. На странице `Details` используется тот же `MarkdownRenderer`, что и в руководстве.

## Изменения в коде

{: .box-note}
Замените `YourProject` в примерах на начало пространства имён своего проекта. Оно стоит перед `.Pages` в строке `namespace` файла `Pages/Index.cshtml.cs`.

### Создаём страницы Razor в папке `Pages/Animals`

В папке `Animals` создайте три отдельные страницы **Razor Page** с именами `Delete`, `Details` и `Edit` [как на уроке 8]({{ '/taba/ru/08-pages-and-forms/' | relative_url }}#razor-page). Для каждой страницы появятся два файла, `.cshtml` и `.cshtml.cs`. Начните с файла C#.

### `Pages/Animals/Delete.cshtml.cs`

Замените содержимое созданного файла следующим кодом и сохраните его.

````csharp
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using YourProject.Data;
using YourProject.Models;

namespace YourProject.Pages.Animals;

/// <summary>מציג אישור ב־GET ומוחק רק ב־POST.</summary>
public class DeleteModel(AppDbContext db) : PageModel
{
    public Animal Animal { get; private set; } = new();

    public async Task<IActionResult> OnGetAsync(int id)
    {
        var existing = await db.Animals.FindAsync(id);
        if (existing is null) return NotFound();
        Animal = existing;
        return Page();
    }

    public async Task<IActionResult> OnPostAsync(int id)
    {
        var existing = await db.Animals.FindAsync(id);
        if (existing is null) return NotFound();
        db.Animals.Remove(existing);
        await db.SaveChangesAsync();
        return RedirectToPage("Index");
    }
}
````

### `Pages/Animals/Delete.cshtml`

Откройте файл представления той же страницы и замените его содержимое следующим кодом.

````cshtml
@page "{id:int}"
@model YourProject.Pages.Animals.DeleteModel
@{
    ViewData["Title"] = "מחיקת חיה";
}
<h1>למחוק את @Model.Animal.Name?</h1>
<p>המחיקה מתבצעת רק לאחר אישור. היא אינה מוחקת קובצי תמונה.</p>
<form method="post">
    <button class="btn btn-danger" type="submit">כן, למחוק</button>
    <a asp-page="Index" class="btn btn-outline-secondary">ביטול</a>
</form>
````

### `Pages/Animals/Details.cshtml.cs`

Замените содержимое созданного файла следующим кодом и сохраните его.

````csharp
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using YourProject.Data;
using YourProject.Models;
using YourProject.Services;

namespace YourProject.Pages.Animals;

/// <summary>מציג רשומה ותוכן Markdown באמצעות אותו רכיב ששימש למאמר.</summary>
public class DetailsModel(AppDbContext db, MarkdownRenderer renderer) : PageModel
{
    public Animal Animal { get; private set; } = new();
    public string DescriptionHtml { get; private set; } = "";

    public async Task<IActionResult> OnGetAsync(int id)
    {
        var existing = await db.Animals.FindAsync(id);
        if (existing is null) return NotFound();
        Animal = existing;
        DescriptionHtml = renderer.Render(Animal.Description);
        return Page();
    }
}
````

### `Pages/Animals/Details.cshtml`

Откройте файл представления той же страницы и замените его содержимое следующим кодом.

````cshtml
@page "{id:int}"
@model YourProject.Pages.Animals.DetailsModel
@{
    ViewData["Title"] = Model.Animal.Name;
}
<article class="markdown-content card p-4">
    <h1>@Model.Animal.Name</h1>
    <img src="@Model.Animal.ImagePath" alt="איור של @Model.Animal.Name" />
    @Html.Raw(Model.DescriptionHtml)
</article>
<a asp-page="Index">חזרה לחיות</a>
````

### `Pages/Animals/Edit.cshtml.cs`

Замените содержимое созданного файла следующим кодом и сохраните его.

````csharp
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using YourProject.Data;
using YourProject.Models;

namespace YourProject.Pages.Animals;

/// <summary>טוען רשומה קיימת ומעדכן רק את שדות התוכן שלה.</summary>
public class EditModel(AppDbContext db) : PageModel
{
    [BindProperty]
    public Animal Animal { get; set; } = new();

    public async Task<IActionResult> OnGetAsync(int id)
    {
        var existing = await db.Animals.FindAsync(id);
        if (existing is null) return NotFound();
        Animal = existing;
        return Page();
    }

    /// <summary>מחפש מחדש לפי הכתובת; Id שהגיע בטופס אינו משנה את הרשומה שנבחרה.</summary>
    public async Task<IActionResult> OnPostAsync(int id)
    {
        var existing = await db.Animals.FindAsync(id);
        if (existing is null) return NotFound();
        if (!ModelState.IsValid) return Page();
        existing.Name = Animal.Name;
        existing.Description = Animal.Description;
        existing.ImagePath = Animal.ImagePath;
        await db.SaveChangesAsync();
        return RedirectToPage("Index");
    }
}
````

### `Pages/Animals/Edit.cshtml`

Откройте файл представления той же страницы и замените его содержимое следующим кодом.

````cshtml
@page "{id:int}"
@model YourProject.Pages.Animals.EditModel
@{
    ViewData["Title"] = "שמירת שינויים";
}
<h1>שמירת שינויים</h1>
<form method="post" class="card p-4 col-lg-8">
    <div asp-validation-summary="All" class="text-danger" role="alert"></div>
    <label asp-for="Animal.Name" class="form-label"></label>
    <input asp-for="Animal.Name" class="form-control mb-3" />
    <label asp-for="Animal.Description" class="form-label"></label>
    <textarea asp-for="Animal.Description" class="form-control mb-3" rows="7"></textarea>
    <label asp-for="Animal.ImagePath" class="form-label"></label>
    <input asp-for="Animal.ImagePath" class="form-control mb-3" dir="ltr" />
    <button class="btn btn-primary" type="submit">שמירת שינויים</button>
    <a asp-page="Index" class="mt-3">חזרה לרשימה</a>
</form>
````

### `Pages/Animals/Index.cshtml`

Внесите изменения в существующий файл. При копировании кода пропускайте знаки `+` и `-` в начале строк.

````diff
         <article class="card h-100">
             <img src="@animal.ImagePath" alt="איור של @animal.Name" class="card-img-top" />
             <div class="card-body">
                 <h2 class="h4">@animal.Name</h2>
-                <p>@animal.Description</p>
+                <a asp-page="Details" asp-route-id="@animal.Id">לסיפור המלא</a>
+                <div class="d-flex gap-3 mt-3">
+                    <a asp-page="Edit" asp-route-id="@animal.Id">עריכה</a>
+                    <a asp-page="Delete" asp-route-id="@animal.Id">מחיקה</a>
+                </div>
             </div>
         </article>
     </div>
 }
````

## Запускаем и проверяем

1. Измените имя животного и убедитесь, что его `Id` сохранился.
2. Напишите описание в формате Markdown с диаграммой и нажмите **לסיפור המלא** (Полная история).
3. Отмените удаление и убедитесь, что запись осталась.
4. Подтвердите удаление тестовой записи и убедитесь, что она исчезла.
5. Проверьте, что адрес `/Animals/Edit/999999` возвращает ошибку 404, если такого идентификатора нет.

## Самостоятельная работа и проверка понимания

Отредактируйте свой объект. Объясните, почему при переходе по ссылке удаления запись остаётся в базе. Проверьте, что при редактировании форма тоже отклоняет пустое имя.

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

- [Дальше: 18 — Взаимная проверка и обмен опытом]({{ '/taba/ru/18-core-project/' | relative_url }})
<!-- lesson-next:end -->
