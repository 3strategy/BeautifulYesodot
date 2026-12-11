---
layout: page
title: "12 — Первая динамическая страница"
subtitle: Отображаем данные с условиями и циклами в Razor
lang: ru
language: ru
translation_of: /taba/12-first-dynamic-page/
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 13
track: core
published: true
companion_commit: 98ed9acb039c2d584629f2f45eeb1b0660e931f2
companion_previous: 2307d2e1aa18db15dd9675c618ace510fe87528c
---

{: .box-note}
Покажем на странице текст и список имён из C#. Используем условие для обработки пустого списка и цикл для создания строки для каждого имени.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Предыдущий урок: 11 — Разбираемся с Razor Pages и общим макетом]({{ '/taba/ru/11-razor-layout/' | relative_url }}){: data-sequence-nav="prev"} · [Следующий урок: 13 — От HTML-карточки к объекту Animal (на иврите)]({{ '/taba/13-animal-model/' | relative_url }}){: data-sequence-nav="next"}

На сенсорном экране проведите вправо для перехода к следующему уроку, влево — к предыдущему.
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/98ed9acb039c2d584629f2f45eeb1b0660e931f2) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/2307d2e1aa18db15dd9675c618ace510fe87528c...98ed9acb039c2d584629f2f45eeb1b0660e931f2)
-->

## Чему научимся

- Отображать значение через `Model`.
- Использовать `if` и `foreach` в Razor.
- Различать данные в памяти и сохранённые данные.

{: .box-note}
В примерах кода замените `YourProject` началом пространства имён вашего проекта. Его можно найти перед `.Pages` в строке `namespace` файла `Pages/Index.cshtml.cs`.
## Что готовит модель и что показывает страница?

На прошлом уроке `GuideModel` готовила одну статью. Теперь нам нужны приветствие и список имён. Начнём с модели `DiscoverModel` и создадим в ней два свойства, которые сможет прочитать страница.

Каждый раз, когда браузер запрашивает `/Discover`, метод `OnGet` записывает приветствие в `Greeting` и создаёт в `Names` новый список строк (`List<string>`). Список хранится в памяти и при каждом запросе создаётся заново по коду.

## Изменения в коде

### Создаём страницу Razor с именем `Discover`

Создайте **одну страницу Razor** в `Pages`. В **Visual Studio** щёлкните правой кнопкой мыши по `Pages`, выберите **Add → Razor Page… → Razor Page - Empty**, введите `Discover.cshtml` и нажмите **Add**. В **Rider** выберите **Add → Razor Page** с файлом C# и введите `Discover`.

Проверьте, что в `Pages` за один шаг появились **два файла**, `Discover.cshtml` и `Discover.cshtml.cs`. Если виден только первый, нажмите стрелку рядом с ним, чтобы увидеть файл C#.

### `Pages/Discover.cshtml.cs`

Замените всё содержимое файла кодом ниже, подставьте имя проекта вместо `YourProject` в строке `namespace` и сохраните файл.

````csharp
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace YourProject.Pages;

/// <summary>דוגמה ראשונה להעברת נתונים מ־C# לדף; אין כאן מסד נתונים.</summary>
public class DiscoverModel : PageModel
{
    public string Greeting { get; private set; } = "";
    public List<string> Names { get; private set; } = new();

    /// <summary>מכין נתונים לכל בקשת GET.</summary>
    public void OnGet()
    {
        Greeting = "יש לנו חברים חדשים להכיר";
        Names = new List<string> { "נורי", "תום", "לונה" };
    }
}
````

### `Pages/Discover.cshtml`

Откройте файл `Discover.cshtml`, созданный вместе с моделью. Замените всё содержимое кодом ниже. В строке `@model` замените `YourProject` тем же именем, что и в файле C#.

Попробуйте набрать заголовок сами. Сначала введите строки над ним, затем наберите `<h1>@Model.` и остановитесь после точки. Какие два свойства из сохранённого файла вы узнаёте в подсказках? Выберите `Greeting`, закройте заголовок тегом `</h1>` и допишите страницу по образцу.

````cshtml
@page
@model YourProject.Pages.DiscoverModel
@{
    ViewData["Title"] = "מגלים";
}
<h1>@Model.Greeting</h1>
@if (Model.Names.Count == 0)
{
    <p>עדיין אין חיות ברשימה.</p>
}
else
{
    <ul class="list-group">
    @foreach (string name in Model.Names)
    {
        <li class="list-group-item">@name</li>
    }
    </ul>
}
````

Обратите внимание на регистр. Строка `@model` со строчной буквы задаёт тип модели `DiscoverModel`. Через `Model` с заглавной буквы страница читает значения, которые подготовил метод `OnGet`. Если список `Names` пуст, появляется сообщение. Иначе цикл `foreach` создаёт по одному элементу `<li>` для каждого имени.

### `Pages/Shared/_Layout.cshtml`

Внесите следующее изменение в существующий файл. Знаки `+` и `-` обозначают изменения и не являются частью кода:

````diff
                         <li class="nav-item">
                             <a class="nav-link text-dark" asp-area="" asp-page="/Guide">מדריך</a>
                         </li>
+                        <li class="nav-item">
+                            <a class="nav-link text-dark" asp-area="" asp-page="/Discover">מגלים</a>
+                        </li>
                     </ul>
                 </div>
             </div>
````

## Запускаем и проверяем

1. Нажмите **מגלים** в меню. Проверьте, что приветствие появилось в заголовке, а второе имя из `Names` стоит вторым в списке на странице.
2. Добавьте имя в `Names` внутри `OnGet` в файле `Discover.cshtml.cs`. Сохраните файл, снова запустите проект и откройте `/Discover`. Сколько строк добавилось без изменений в HTML?
3. Временно удалите все имена между фигурными скобками, оставив `Names = new List<string> { };`. Запустите проект ещё раз и проверьте, что вместо списка появилось сообщение. Верните имена.

## Самостоятельное задание и проверка понимания

Сколько раз выполнилось тело цикла после добавления имени? Какая строка кода определила, что появится вместо пустого списка? Объясните, откуда берутся имена при каждом обновлении страницы.

{: .box-success}
После существенного изменения проверьте Diff, выполните Stage, напишите сообщение Commit о сделанных изменениях и выполните Push. Убедитесь на GitHub, что изменение появилось. За год требуется не менее 50 содержательных коммитов, в том числе если всегда работаете на одном ноутбуке.

{: .box-note}
ИИ может помочь разобраться в сообщении об ошибке и найти неисправность. Вы отвечаете за написание, проверку и объяснение кода; не поручайте агенту писать проект.

<!-- teacher-notes:start
class_periods: 3

לתזמן לאחר תנאים ולולאות ב־C#. PageModel ותשתית האתחול מסופקים בדוגמה.
teacher-notes:end -->

<!-- lesson-next:start -->
---

## Дальше

- [Дальше: 13 — От HTML-карточки к объекту Animal (на иврите)]({{ '/taba/13-animal-model/' | relative_url }})
<!-- lesson-next:end -->
