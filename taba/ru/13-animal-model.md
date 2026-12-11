---
layout: page
title: "13 — От HTML-карточки к объекту Animal"
subtitle: Задаём свойства животного и выводим каждый объект на отдельной карточке
lang: ru
language: ru
translation_of: /taba/13-animal-model/
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 14
track: core
published: true
companion_commit: fa36fed1fc7b6642eae874a816cf782b2577e68f
companion_previous: 98ed9acb039c2d584629f2f45eeb1b0660e931f2
---

{: .box-note}
Создадим класс `Animal` с именем, описанием и изображением. Затем создадим объекты этого класса и покажем на сайте карточку каждого животного.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Предыдущий урок: 12 — Первая динамическая страница]({{ '/taba/ru/12-first-dynamic-page/' | relative_url }}){: data-sequence-nav="prev"} · [Следующий урок: 14 — Лаборатория объектов (на иврите)]({{ '/taba/14-reserved/' | relative_url }}){: data-sequence-nav="next"}

На сенсорном экране проведите вправо для перехода к следующему уроку, влево — к предыдущему.
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/fa36fed1fc7b6642eae874a816cf782b2577e68f) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/98ed9acb039c2d584629f2f45eeb1b0660e931f2...fa36fed1fc7b6642eae874a816cf782b2577e68f)
-->

## Чему вы научитесь

- Определять свойства класса `Animal`.
- Создавать экземпляр класса и задавать начальные значения свойств.
- Выводить несколько свойств одного объекта.

## Какие данные относятся к одному животному?

Имя, описание и путь к изображению относятся к одному животному. Свойство `Id` служит идентификатором записи. Оно остаётся прежним, даже если позиция животного в списке меняется. С помощью `get` можно прочитать значение свойства, а с помощью `set` — изменить его. Мы задаём строкам начальные значения, чтобы в них не было `null`. Пока данные не сохраняются. При каждом запросе `OnGet` заново создаёт список животных.

## Где создать папки и файлы?

Создайте две папки. Для каждой щёлкните правой кнопкой мыши по нужному пункту в дереве проекта и выберите команду создания папки (в Visual Studio — **Add → New Folder**).

1. Щёлкните правой кнопкой по **названию проекта** и создайте папку `Models` в корне проекта, **на одном уровне с** `Pages`.
2. Щёлкните правой кнопкой по **`Pages`** и создайте **внутри неё** папку `Animals`.

Когда вы добавите файлы на следующих шагах, эта часть дерева проекта будет выглядеть так.

```text
YourProject/
├── Models/
│   └── Animal.cs
└── Pages/
    ├── Animals/
    │   ├── Index.cshtml
    │   └── Index.cshtml.cs
    ├── Shared/
    │   └── _Layout.cshtml
    ├── Index.cshtml
    └── Index.cshtml.cs
```

{: .box-warning}
Обратите внимание на две пары файлов `Index`. Меняйте только пару в `Pages/Animals`. Два файла непосредственно в `Pages` относятся к главной странице. Оставьте их без изменений.

## Изменения в коде

{: .box-note}
Замените `YourProject` в примерах на префикс пространства имён проекта. Найдите его перед `.Pages` в строке `namespace` файла `Pages/Index.cshtml.cs`.

### Создаём обычный класс C# в папке `Models`

{: .box-success .object-lab-note}
Хотите увидеть, что происходит внутри объекта? Откройте [лабораторию объектов — объекты, `gs` и свойства]({{ '/labs/object-lab/' | relative_url }}#objects). Сначала напишите методы целиком, а затем изучите, как работают `get` и `set`.

Щёлкните правой кнопкой по `Models`, выберите **Add → Class** и введите `Animal` (в единственном числе). Класс описывает одно животное. Здесь **не выбирайте Razor Page**. Появится только один файл, `Models/Animal.cs`. Замените его содержимое следующим кодом.

````csharp
namespace YourProject.Models;

/// <summary>חיה אחת באתר. בשלב זה האובייקטים קיימים רק בזיכרון.</summary>
public class Animal
{
    public int Id { get; set; }
    public string Name { get; set; } = "";
    public string Description { get; set; } = "";
    public string ImagePath { get; set; } = "/images/fox.svg";
}
````

### Создаём страницу Razor с именем Index в папке `Pages/Animals`

Теперь создайте страницу для показа животных. Выберите папку `Animals` (во множественном числе) внутри `Pages`.

В Visual Studio или Rider щёлкните правой кнопкой по `Animals` и выберите **Add → Razor Page**, как на [уроке 8]({{ '/taba/ru/08-pages-and-forms/' | relative_url }}#razor-page). В Visual Studio выберите **Razor Page - Empty**. Назовите страницу `Index`. Оба файла появятся сразу. Отдельно создавать класс не нужно. Сначала откройте `Index.cshtml.cs`.

### `Pages/Animals/Index.cshtml.cs`

Замените содержимое созданного файла следующим кодом и сохраните его.

````csharp
using Microsoft.AspNetCore.Mvc.RazorPages;
using YourProject.Models;

namespace YourProject.Pages.Animals;

/// <summary>מציג כרטיסים מתוך אובייקטים של Animal.</summary>
public class IndexModel : PageModel
{
    public List<Animal> Animals { get; private set; } = new();

    /// <summary>יוצר רשימה של חיות לדוגמה בכל בקשה, ללא שמירה.</summary>
    public void OnGet()
    {
        Animals = new List<Animal>
        {
            new Animal { Id = 1, Name = "נורי", Description = "שועל סקרן שאוהב ללמוד." },
            new Animal { Id = 2, Name = "לונה", Description = "שועלה שאוהבת לטייל בלילה." },
            new Animal { Id = 3, Name = "פז", Description = "שועל שאוהב לשחק בעלים." }
        };
    }
}
````

{: .box-note}
Каждое выражение `new Animal` создаёт отдельный объект со своим идентификатором, именем и описанием. У всех трёх животных одна и та же картинка, потому что для каждого мы оставили значение `ImagePath` по умолчанию. Сколько раз выполнится тело цикла `foreach` в файле разметки?

### `Pages/Animals/Index.cshtml`

Откройте файл разметки той же страницы и замените его содержимое следующим кодом.

````cshtml
@page
@model YourProject.Pages.Animals.IndexModel
@{
    ViewData["Title"] = "החיות";
}
<h1>החיות שלנו</h1>
@if (Model.Animals.Count == 0)
{
    <p class="alert alert-info">עוד אין חיות. בקרוב נוסיף את הראשונה.</p>
}
<div class="row g-4">
@foreach (var animal in Model.Animals)
{
    <div class="col-md-6 col-lg-4">
        <article class="card h-100">
            <img src="@animal.ImagePath" alt="איור של @animal.Name" class="card-img-top" />
            <div class="card-body">
                <h2 class="h4">@animal.Name</h2>
                <p>@animal.Description</p>
            </div>
        </article>
    </div>
}
</div>
````

### `Pages/Shared/_Layout.cshtml`

Откройте существующий файл макета. В меню навигации сразу после **מגלים** («Знакомимся») добавьте ссылку **החיות** («Животные»). Скопируйте только три строки с пометкой `+`, без самих знаков плюса.

````diff
                         <li class="nav-item">
                             <a class="nav-link text-dark" asp-area="" asp-page="/Discover">מגלים</a>
                         </li>
+                        <li class="nav-item">
+                            <a class="nav-link text-dark" asp-area="" asp-page="/Animals/Index">החיות</a>
+                        </li>
                     </ul>
                 </div>
             </div>
````

## Запускаем и проверяем

1. Запустите сайт и нажмите **החיות** в меню. Убедитесь, что по адресу `/Animals` появились три карточки — נורי (Нури), לונה (Луна) и פז (Паз).
2. Измените в `OnGet` только описание Луны. Снова запустите сайт и проверьте, какая карточка изменилась.
3. Добавьте в список четвёртое животное с новым значением `Id`. Убедитесь, что ещё одна карточка появилась без изменений в HTML.
4. Объясните разницу между `Animal` и переменной `animal` в цикле `foreach`.

## Самостоятельное задание и проверка понимания

Измените имя и описание в соответствии с темой своего сайта. Пока сохраните все четыре свойства, чтобы использовать ту же структуру при переходе к базе данных.

{: .box-success}
После существенного изменения проверьте Diff, выполните Stage, напишите сообщение Commit о сделанных изменениях и выполните Push. Убедитесь на GitHub, что изменение появилось. За год требуется не менее 50 содержательных коммитов, в том числе если всегда работаете на одном ноутбуке.

{: .box-note}
ИИ может помочь разобраться в сообщении об ошибке и найти неисправность. Вы отвечаете за написание, проверку и объяснение кода; не поручайте агенту писать проект.

<!-- teacher-notes:start
class_periods: 3

לתזמן לאחר היכרות עם מחלקות ותכונות ב־C#.
teacher-notes:end -->

<!-- lesson-next:start -->
---

## Дальше

- [Дальше: 14 — Лаборатория объектов (на иврите)]({{ '/taba/14-reserved/' | relative_url }})
<!-- lesson-next:end -->
