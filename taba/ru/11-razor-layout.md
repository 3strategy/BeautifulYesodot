---
layout: page
title: "11 — Разбираемся с Razor Pages и общим макетом"
subtitle: Разбираем структуру проекта, с которым уже работаем; Layout и отображение Markdown и Mermaid с помощью готового компонента; без EF и Identity
lang: ru
language: ru
translation_of: /taba/11-razor-layout/
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 12
track: core
published: true
companion_commit: 2307d2e1aa18db15dd9675c618ace510fe87528c
companion_previous: cb12bd589208363af709028b0a00a26769ff7a7d
---

{: .box-note}
Познакомимся с общим макетом сайта и покажем внутри него свою статью Markdown и схему Mermaid. Изменение файла содержимого появится на странице руководства.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Предыдущий урок: 10 — Рисуем с помощью текста: Mermaid]({{ '/taba/ru/10-mermaid/' | relative_url }}){: data-sequence-nav="prev"} · [Следующий урок: 12 — Первая динамическая страница]({{ '/taba/ru/12-first-dynamic-page/' | relative_url }}){: data-sequence-nav="next"}

На сенсорном экране проведите вправо для перехода к следующему уроку, влево — к предыдущему.
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/2307d2e1aa18db15dd9675c618ace510fe87528c) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/cb12bd589208363af709028b0a00a26769ff7a7d...2307d2e1aa18db15dd9675c618ace510fe87528c)
-->

## Чему научимся

- Различать Layout, содержимое страницы и файл контента.
- Отображать Markdown внутри существующего оформления.
- Понимать, что специальный компонент преобразует содержимое в HTML, а не просто вставляет непроверенный текст.

## 1. Разбираемся с макетом

`_Layout.cshtml` содержит секцию `head`, меню и нижнюю часть страницы. `RenderBody` — место, куда вставляется содержимое страницы. `@page` превращает файл в страницу, которую можно запросить у сервера. Теперь не нужно копировать меню в каждую статью.

## 2. Устанавливаем готовую основу

Mermaid — готовая библиотека, рисующая схемы в браузере. Добавим её в проект в виде локальных файлов:

1. Скачайте <a href="{{ '/assets/downloads/taba/mermaid-11.17.2.zip' | relative_url }}" download>файлы Mermaid для урока — версия 11.17.2 (ZIP)</a>.
2. Распакуйте ZIP: в Windows нажмите на него правой кнопкой и выберите **Extract All / Извлечь всё**; в macOS дважды щёлкните файл. В распакованной папке найдите папку `mermaid`.

На **Mac** откройте распакованную папку в Finder. Выделите вложенную папку `mermaid` и нажмите **⌘C**. В папке проекта с файлом `Program.cs` откройте `wwwroot`, затем `lib` и нажмите **⌘V**. Вернитесь в Rider и проверьте структуру папок под снимками экрана.

**Копирование папки через Visual Studio**

1. В окне **Solution Explorer** раскройте `wwwroot`. Щёлкните правой кнопкой мыши по **`lib`** и выберите **Open in File Explorer**. Оставьте вкладку `lib` открытой.

   [![Контекстное меню папки lib с командой Open in File Explorer]({{ '/assets/img/taba/visual-studio-mermaid-lib.png' | relative_url }})]({{ '/assets/img/taba/visual-studio-mermaid-lib.png' | relative_url }})

2. Нажмите **+** в Проводнике, чтобы открыть вторую вкладку. В ней перейдите в `Downloads` и откройте распакованную папку `mermaid-11.17.2`. Одним щелчком выделите вложенную папку **`mermaid`** и нажмите **Ctrl+C**.

   [![В Проводнике на вкладке mermaid-11.17.2 выделена папка mermaid, а на соседней вкладке открыта папка назначения lib]({{ '/assets/img/taba/visual-studio-mermaid-tabs.png' | relative_url }})]({{ '/assets/img/taba/visual-studio-mermaid-tabs.png' | relative_url }})

3. Перейдите на вкладку `lib` и нажмите **Ctrl+V**. Скопируйте папку целиком, включая файлы лицензии и версии. Если папки открыты в разных окнах, переключитесь между окнами.

В любом из редакторов раскройте `wwwroot/lib/mermaid` и проверьте структуру папки.

```text
wwwroot/
└── lib/
    └── mermaid/
        ├── LICENSE
        ├── VERSION.txt
        └── mermaid.min.js
```

{: .box-note}
Убедитесь, что файл находится точно по пути `wwwroot/lib/mermaid/mermaid.min.js`, без дополнительной вложенной папки `mermaid`. Копировать содержимое файла в редактор или редактировать его не нужно. В `VERSION.txt` указана версия `11.17.2`.

## 3. Устанавливаем пакеты NuGet

Markdig преобразует Markdown в HTML, компонент очищает его, а браузер рисует Mermaid. `Html.Raw` получает только очищенный результат; не применяйте его к тексту, полученному напрямую из формы. Схемы получают собственное направление LTR внутри страницы на иврите. При ошибке в схеме остаются исходный текст и сообщение о необходимости исправления рядом с ним.

Откройте терминал в редакторе. Если терминал открылся в папке Solution, перейдите в нём во вложенную папку проекта. Выполните следующие команды в папке с файлом `.csproj`, чтобы они нашли ваш проект.

```shell
dotnet add package Markdig --version 1.3.2
dotnet add package HtmlSanitizer --version 9.2.1039
```

## Изменения в коде

### `Services/MarkdownRenderer.cs`

Откройте `Pages/Index.cshtml.cs` и посмотрите, что написано между `namespace` и `.Pages`. В нашем примере это `GuysRazor1`.

Если папки `Services` ещё нет, щёлкните правой кнопкой мыши по **имени проекта** и создайте её **рядом с** `Pages` и `Content`. В Visual Studio выберите **Add → New Folder**.

Вот где в дереве проекта появятся два новых файла.

```text
YourProject/
├── Content/
├── Pages/
├── Services/
│   └── MarkdownRenderer.cs
└── wwwroot/
    └── js/
        └── markdown.js
```

В папке `Services` создайте класс C# с именем `MarkdownRenderer` и замените содержимое файла кодом ниже. В строке `namespace` замените `YourProject` на найденное имя.

````csharp
using Ganss.Xss;
using Markdig;

namespace YourProject.Services;

/// <summary>ממיר תוכן Markdown ל־HTML בטוח להצגה. זוהי תשתית מוכנה לתלמידים.</summary>
public class MarkdownRenderer
{
    private readonly MarkdownPipeline pipeline = new MarkdownPipelineBuilder()
        .UsePipeTables().DisableHtml().Build();

    /// <summary>מרנדר טקסט בלבד; HTML גולמי וקישורים מסוכנים אינם מורשים.</summary>
    public string Render(string source)
    {
        var sanitizer = new HtmlSanitizer();
        sanitizer.AllowedTags.Clear();
        foreach (string tag in new[] { "p", "h1", "h2", "h3", "h4", "ul", "ol", "li",
            "strong", "em", "a", "img", "pre", "code", "blockquote", "hr", "br",
            "table", "thead", "tbody", "tr", "th", "td" })
            sanitizer.AllowedTags.Add(tag);
        sanitizer.AllowedAttributes.Clear();
        foreach (string attribute in new[] { "href", "src", "alt", "title", "class" })
            sanitizer.AllowedAttributes.Add(attribute);
        sanitizer.AllowedSchemes.Clear();
        sanitizer.AllowedSchemes.Add("https");
        sanitizer.AllowedSchemes.Add("http");
        return sanitizer.Sanitize(Markdown.ToHtml(source, pipeline));
    }
}
````

### `Program.cs`

Зарегистрируем `MarkdownRenderer`, чтобы сайт мог передать его модели страницы Guide. Сразу после `builder.Services.AddRazorPages();` добавьте строку со знаком `+`, опустив сам знак. Замените `YourProject` тем же именем, что и в строке `namespace` файла `MarkdownRenderer.cs`.

````diff

 // Add services to the container.
 builder.Services.AddRazorPages();
+builder.Services.AddSingleton<YourProject.Services.MarkdownRenderer>();

 var app = builder.Build();

````

### Создаём страницу Guide

Создайте в `Pages` одну страницу **Razor Page** с именем `Guide`. Выберите способ для своего редактора.

<details markdown="1"><summary>Visual Studio — Add → Razor Page…</summary>

1. В **Solution Explorer** щёлкните правой кнопкой мыши по `Pages` и выберите **Add → Razor Page…**.
2. В окне **Add New Scaffolded Item** выберите **Razor Pages → Razor Page - Empty** и нажмите **Add**.
3. В окне **Add New Item** выберите **Razor Page - Empty**, введите `Guide.cshtml` и нажмите **Add**. На [снимках из урока 8]({{ '/taba/ru/08-pages-and-forms/' | relative_url }}#razor-page) показаны те же действия с именем `Contact`.

</details>

<details markdown="1"><summary>Rider — Add → Razor Page</summary>

В окне **Solution** щёлкните правой кнопкой мыши по `Pages` и выберите **Add → Razor Page**. Введите `Guide` и подтвердите. Если есть флажок создания **PageModel** / **Code-behind**, оставьте его включённым.

</details>

Проверьте, что в `Pages` за один шаг появились **два файла**, `Guide.cshtml` и `Guide.cshtml.cs`. Если виден только первый, нажмите стрелку рядом с ним, чтобы увидеть файл C#. Сначала откройте `Guide.cshtml.cs`.

### `Pages/Guide.cshtml.cs`

Сначала подготовим статью в C#. Когда браузер запрашивает `/Guide`, метод `OnGet` читает `Content/care.md`. Компонент `MarkdownRenderer` преобразует текст в HTML и очищает его. Модель сохраняет результат в свойстве `ArticleHtml` для вывода на странице.

Замените **всё содержимое `Guide.cshtml.cs`** кодом ниже. В двух строках с комментариями замените `GuysRazor1` на имя из `MarkdownRenderer.cs`. Сохраните файл.

````csharp
using Microsoft.AspNetCore.Mvc.RazorPages;
using GuysRazor1.Services;  // Use your project name here

namespace GuysRazor1.Pages  // Use the same name here
{
    /// <summary>טוען מאמר מקובץ ידוע. כתובת הבקשה אינה בוחרת נתיב במחשב.</summary>
    public class GuideModel(IWebHostEnvironment environment, MarkdownRenderer renderer) : PageModel
    {
        public string ArticleHtml { get; private set; } = "";

        /// <summary>מכין את התוכן כאשר הדפדפן מבקש את הדף.</summary>
        public void OnGet()
        {
            string path = Path.Combine(environment.ContentRootPath, "Content", "care.md");
            ArticleHtml = renderer.Render(System.IO.File.ReadAllText(path));
        }
    }
}
````

### `Pages/Guide.cshtml`

Оставьте в начале файла строки `@page` и `@model`. Строка `@model` задаёт тип модели страницы — `GuideModel`. Замените всё, что идёт после этих двух строк, следующим кодом.

Попробуйте сами набрать последнюю строку внутри `<article>`. Остановитесь после точки в `@Html.Raw(Model.` и найдите в подсказках свойство `ArticleHtml`, которое вы только что создали. Допишите строку по образцу.

````cshtml
@{
    ViewData["Title"] = "מדריך הטיפול";
}
<article class="markdown-content card p-4 p-md-5">
    @* מציגים רק את התוצאה שעברה ניקוי ב־MarkdownRenderer. *@
    @Html.Raw(Model.ArticleHtml)
</article>
````

### `wwwroot/js/markdown.js`

Откройте `wwwroot` и найдите в ней папку `js`. Если её ещё нет, создайте её внутри `wwwroot`, как показано на дереве выше. В папке `js` создайте файл `markdown.js` и вставьте код ниже.

````javascript
// תשתית מוכנה: שומרים את מקור התרשים כטקסט ומציגים שגיאה מקומית במקרה הצורך.
document.addEventListener("DOMContentLoaded", async () => {
    if (!window.mermaid) return;
    mermaid.initialize({ startOnLoad: false, securityLevel: "strict", suppressErrorRendering: true });
    let diagramId = 0;
    for (const code of document.querySelectorAll("pre > code.language-mermaid")) {
        const pre = code.parentElement;
        const source = code.textContent;
        const diagram = document.createElement("div");
        diagram.className = "mermaid-diagram";
        diagram.dir = "ltr";
        try {
            // מונעים מתוכן מאמר לשנות את הגדרות הרכיב שסיפק המורה.
            if (/%%\s*\{|^\s*---/m.test(source)) throw new Error("Configuration is not allowed");
            const result = await mermaid.render(`article-diagram-${diagramId++}`, source);
            diagram.innerHTML = result.svg;
            pre.replaceWith(diagram);
        } catch {
            const note = document.createElement("p");
            note.className = "alert alert-warning diagram-error";
            note.textContent = "התרשים לא הוצג. בדקו סוגריים, חצים ותוויות במקור שלמטה.";
            pre.before(note);
        }
    }
});
````

### `wwwroot/css/site.css`

Внесите следующее изменение в существующий файл. Знаки `+` и `-` обозначают изменения и не являются частью кода:

````diff
 /* הכפתור הבהיר זקוק לטקסט כהה, גם כשהוא נמצא בתוך אזור הפתיחה. */
 .intro .btn-light { color: var(--forest); }
+
+.markdown-content { max-width: 58rem; margin-inline: auto; }
+.markdown-content img { max-width: min(100%, 20rem); height: auto; border-radius: 1rem; }
+.markdown-content table { width: 100%; margin-block: 1rem; }
+.markdown-content th, .markdown-content td { padding: .6rem; border-bottom: 1px solid #d8dfd3; text-align: right; }
+pre { direction: ltr; text-align: left; background: #eef1e9; padding: 1rem; overflow: auto; }
+.mermaid-diagram { overflow-x: auto; text-align: center; margin-block: 1.5rem; }
+.mermaid-diagram svg { max-width: 100%; height: auto; }
````

### `Pages/Shared/_Layout.cshtml`

Внесите следующее изменение в существующий файл. Знаки `+` и `-` обозначают изменения и не являются частью кода:

````diff
                         <li class="nav-item">
                             <a class="nav-link text-dark" asp-area="" asp-page="/Contact">קשר</a>
                         </li>
+                        <li class="nav-item">
+                            <a class="nav-link text-dark" asp-area="" asp-page="/Guide">מדריך</a>
+                        </li>
                     </ul>
                 </div>
             </div>
 ⁞

     <script src="~/lib/jquery/dist/jquery.min.js"></script>
     <script src="~/lib/bootstrap/dist/js/bootstrap.bundle.min.js"></script>
+    <script src="~/lib/mermaid/mermaid.min.js"></script>
+    <script src="~/js/markdown.js" defer></script>
     <script src="~/js/site.js" asp-append-version="true"></script>

     @await RenderSectionAsync("Scripts", required: false)
````

### Файл `.csproj` вашего проекта

Команды NuGet уже добавили две строки `PackageReference`. Теперь добавим настройку копирования Markdown-файлов вместе с сайтом. Чтобы получить следующий результат после команд, откройте файл `.csproj` своего проекта и **замените всё его содержимое** следующим полным кодом. Не вставляйте его в дополнение к существующему содержимому.

````xml
<Project Sdk="Microsoft.NET.Sdk.Web">

  <PropertyGroup>
    <TargetFramework>net10.0</TargetFramework>
    <Nullable>enable</Nullable>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>

  <ItemGroup>
    <PackageReference Include="HtmlSanitizer" Version="9.2.1039" />
    <PackageReference Include="Markdig" Version="1.3.2" />
  </ItemGroup>

  <ItemGroup>
    <Content Include="Content/**/*.md" CopyToOutputDirectory="PreserveNewest" CopyToPublishDirectory="PreserveNewest" />
  </ItemGroup>
</Project>
````

{: .box-success}
Проверьте, что в файле два раздела `ItemGroup`: первый содержит два пакета, второй — строку `Content`. Убедитесь, что оба раздела находятся внутри `Project`, каждый закрыт тегом `</ItemGroup>`, а в конце стоит `</Project>`. Сохраните файл и запустите проект.

<!--
<details open markdown="1"><summary>קבצים חדשים שנוספו או נוצרו בשלב</summary>

אלה הקבצים החדשים שנוספו או נוצרו בשלב הזה. קובצי מיגרציה או תשתית שנוצרים בפקודה אין להעתיק ידנית.

- [RazorTaba/wwwroot/lib/mermaid/LICENSE](https://github.com/3strategy/razortaba/blob/2307d2e1aa18db15dd9675c618ace510fe87528c/RazorTaba/wwwroot/lib/mermaid/LICENSE)
- [RazorTaba/wwwroot/lib/mermaid/VERSION.txt](https://github.com/3strategy/razortaba/blob/2307d2e1aa18db15dd9675c618ace510fe87528c/RazorTaba/wwwroot/lib/mermaid/VERSION.txt)
- [RazorTaba/wwwroot/lib/mermaid/mermaid.min.js](https://github.com/3strategy/razortaba/blob/2307d2e1aa18db15dd9675c618ace510fe87528c/RazorTaba/wwwroot/lib/mermaid/mermaid.min.js)

</details>
-->

## Запускаем и проверяем

1. Нажмите **מדריך** («Руководство») в меню и убедитесь, что на странице `/Guide` появились статья и картинка. Измените слово в `Content/care.md`, сохраните файл и обновите страницу, чтобы увидеть изменение.
2. Схема отображается как SVG, а не блок кода.
3. Нарушьте запись стрелки в схеме: статья остаётся видимой, появляется сообщение об исправлении. Верните правильный исходный текст.
4. Проверьте при ширине телефона, что таблица и схема не нарушают расположение страницы.

## Самостоятельное задание и проверка понимания

Покажите на сайте свою статью. Объясните учителю, где редактируется содержимое, где оформление и где находится связывающая их основа.

{: .box-success}
После существенного изменения проверьте Diff, выполните Stage, напишите сообщение Commit о сделанных изменениях и выполните Push. Убедитесь на GitHub, что изменение появилось. За год требуется не менее 50 содержательных коммитов, в том числе если всегда работаете на одном ноутбуке.

{: .box-note}
ИИ может помочь разобраться в сообщении об ошибке и найти неисправность. Вы отвечаете за написание, проверку и объяснение кода; не поручайте агенту писать проект.

<!-- teacher-notes:start
class_periods: 3

רכיבי Markdown/Mermaid מסופקים כתשתית. אין צורך ללמד כתיבת parser או JavaScript אסינכרוני בשלב זה.
teacher-notes:end -->

<!-- lesson-next:start -->
---

## Дальше

- [Дальше: 12 — Первая динамическая страница]({{ '/taba/ru/12-first-dynamic-page/' | relative_url }})
<!-- lesson-next:end -->
