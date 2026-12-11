---
layout: page
title: "11 — מבינים את Razor Pages ואת התבנית המשותפת"
subtitle: מסבירים את מבנה הפרויקט שבו כבר עובדים; Layout ותצוגת Markdown ו־Mermaid באמצעות רכיב מוכן; ללא EF או Identity
lang: he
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
menu_set: taba
---

{: .box-note}
נכיר את התבנית המשותפת של האתר ונציג בתוכה את מאמר ה־Markdown ואת תרשים ה־Mermaid שלנו. שינוי בקובץ התוכן יופיע בדף המדריך.

<!-- lesson-back:start -->
[הפרק הקודם: 10 — מציירים באמצעות טקסט: Mermaid]({{ '/taba/10-mermaid/' | relative_url }}){: data-sequence-nav="prev"} · [הפרק הבא: 12 — הדף הדינמי הראשון]({{ '/taba/12-first-dynamic-page/' | relative_url }}){: data-sequence-nav="next"}

במסך מגע אפשר להחליק ימינה לפרק הבא ושמאלה לפרק הקודם.
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/2307d2e1aa18db15dd9675c618ace510fe87528c) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/cb12bd589208363af709028b0a00a26769ff7a7d...2307d2e1aa18db15dd9675c618ace510fe87528c)
-->

## מה נלמד

- להבחין בין Layout, גוף דף וקובץ תוכן.
- להציג Markdown בתוך העיצוב הקיים.
- להבין שהמרת תוכן ל־HTML נעשית ברכיב ייעודי ולא בהדבקה לא מבוקרת.

## 1. מבינים את התבנית

`_Layout.cshtml` מכיל את הראש, התפריט והכותרת התחתונה. `RenderBody` הוא המקום שבו נכנס גוף הדף. `@page` הופך קובץ לדף שניתן לבקש מהשרת. כעת לא צריך להעתיק תפריט לכל מאמר.

## 2. מתקינים תשתית מוכנה

Mermaid היא ספרייה מוכנה שמציירת תרשימים בדפדפן. נוסיף אותה כקבצים מקומיים לפרויקט:

1. הורידו את <a href="{{ '/assets/downloads/taba/mermaid-11.17.2.zip' | relative_url }}" download>קובצי Mermaid לשיעור — גרסה 11.17.2 (ZIP)</a>.
2. חלצו את קובץ ה־ZIP: ב־Windows לחצו עליו בכפתור הימני ובחרו **Extract All / חלץ הכול**; ב־macOS לחצו עליו פעמיים. בתוך התיקייה שחולצה תמצאו תיקייה בשם `mermaid`.

ב־**Mac** פתחו ב־Finder את התיקייה שחילצתם. סמנו את התיקייה הפנימית `mermaid` ולחצו **⌘C**. בתיקיית הפרויקט שמכילה את `Program.cs` פתחו את `wwwroot` ואז את `lib` ולחצו **⌘V**. חזרו ל־Rider ובדקו את המבנה שמופיע מתחת לצילומים.

**העתקה דרך Visual Studio**

1. הרחיבו את `wwwroot` בחלון **Solution Explorer**. לחצו לחיצה ימנית על **`lib`** ובחרו **Open in File Explorer**. השאירו את הלשונית `lib` פתוחה.

   [![לחיצה ימנית על lib ובחירת Open in File Explorer]({{ '/assets/img/taba/visual-studio-mermaid-lib.png' | relative_url }})]({{ '/assets/img/taba/visual-studio-mermaid-lib.png' | relative_url }})

2. לחצו על **+** בסייר הקבצים כדי לפתוח לשונית נוספת. עברו בה ל־`Downloads` ופתחו את התיקייה שחילצתם, `mermaid-11.17.2`. סמנו בלחיצה אחת את התיקייה הפנימית **`mermaid`** ולחצו **Ctrl+C**.

   [![שתי לשוניות בסייר הקבצים. התיקייה mermaid מסומנת בלשונית mermaid-11.17.2 ולצדה פתוחה לשונית היעד lib]({{ '/assets/img/taba/visual-studio-mermaid-tabs.png' | relative_url }})]({{ '/assets/img/taba/visual-studio-mermaid-tabs.png' | relative_url }})

3. עברו ללשונית `lib` ולחצו **Ctrl+V**. העתיקו את התיקייה בשלמותה, כולל קובצי הרישיון והגרסה. אם התיקיות פתוחות בשני חלונות, עברו ביניהם באותו אופן.

בשני המסלולים, חזרו לעורך והרחיבו את `wwwroot/lib/mermaid`. כך אמור להיראות המבנה.

```text
wwwroot/
└── lib/
    └── mermaid/
        ├── LICENSE
        ├── VERSION.txt
        └── mermaid.min.js
```

{: .box-note}
ודאו שהקובץ נמצא בדיוק ב־`wwwroot/lib/mermaid/mermaid.min.js`, בלי תיקיית `mermaid` נוספת בתוכו. אין צורך להעתיק את תוכן הקובץ לעורך או לערוך אותו. ב־`VERSION.txt` מופיעה הגרסה `11.17.2`.

## 3. מתקינים את חבילות NuGet

Markdig ממיר Markdown ל־HTML, הרכיב מנקה אותו, והדפדפן מצייר את Mermaid. `Html.Raw` מקבל רק את התוצאה הנקייה; אין להפעיל אותו על טקסט שהגיע ישירות מטופס. התרשימים מקבלים כיוון LTR משלהם בתוך הדף העברי. תקלה בתרשים משאירה את המקור והודעת תיקון מקומית.

פתחו טרמינל בעורך. אם הטרמינל נפתח בתיקיית ה־Solution, עברו בתוכו לתיקיית הפרויקט הפנימית. הריצו את הפקודות הבאות בתיקייה שבה נמצא קובץ ה־`.csproj` שלכם, כדי שיזהו את הפרויקט לפי המיקום.

```shell
dotnet add package Markdig --version 1.3.2
dotnet add package HtmlSanitizer --version 9.2.1039
```

## השינויים בקוד

### `Services/MarkdownRenderer.cs`

פתחו את `Pages/Index.cshtml.cs` ובדקו מה כתוב בין `namespace` ל־`.Pages`. בדוגמה שלנו זה `GuysRazor1`.

אם התיקייה `Services` עדיין חסרה, לחצו לחיצה ימנית על **שם הפרויקט** וצרו אותה **לצד** `Pages` ו־`Content`. ב־Visual Studio בחרו **Add → New Folder**.

כך ייראו שני הקבצים שתוסיפו בשיעור הזה בעץ הפרויקט.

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

בתוך `Services` צרו מחלקת C# בשם `MarkdownRenderer` והחליפו את תוכן הקובץ בקוד הבא. בשורת `namespace` החליפו את `YourProject` בשם שמצאתם.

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

נרשום את `MarkdownRenderer` כדי שהאתר יוכל לספק אותו למודל של דף המדריך. מיד אחרי `builder.Services.AddRazorPages();` הוסיפו את השורה המסומנת ב־`+`, בלי הסימן עצמו. החליפו גם כאן את `YourProject` באותו שם שבחרתם בשורת ה־`namespace` של `MarkdownRenderer.cs`.

````diff

 // Add services to the container.
 builder.Services.AddRazorPages();
+builder.Services.AddSingleton<YourProject.Services.MarkdownRenderer>();

 var app = builder.Build();

````

### יוצרים את דף המדריך

צרו ב־`Pages` דף **Razor Page** בשם `Guide`. בחרו דרך אחת לפי העורך שלכם.

<details markdown="1"><summary>Visual Studio — Add → Razor Page…</summary>

1. ב־**Solution Explorer** לחצו לחיצה ימנית על `Pages` ובחרו **Add → Razor Page…**.
2. בחלון **Add New Scaffolded Item** בחרו **Razor Pages → Razor Page - Empty** ולחצו **Add**.
3. בחלון **Add New Item** בחרו **Razor Page - Empty**, הזינו `Guide.cshtml` ולחצו **Add**. ב[צילומים משיעור 8]({{ '/taba/08-pages-and-forms/' | relative_url }}#razor-page) מוצג אותו תהליך עם השם `Contact`.

</details>

<details markdown="1"><summary>Rider — Add → Razor Page</summary>

בחלון **Solution** לחצו לחיצה ימנית על `Pages` ובחרו **Add → Razor Page**. הזינו `Guide` ואשרו. אם מוצגת אפשרות ליצירת **PageModel** / **Code-behind**, השאירו אותה מסומנת.

</details>

בדקו שבתיקייה `Pages` נוצרו **שני קבצים** באותה פעולה, `Guide.cshtml` ו־`Guide.cshtml.cs`. אם רואים רק את הראשון, לחצו על החץ לידו כדי לחשוף את קובץ ה־C#. פתחו קודם את `Guide.cshtml.cs`.

### `Pages/Guide.cshtml.cs`

קודם נכין את המאמר ב־C#. כשהדפדפן מבקש את `/Guide`, הפעולה `OnGet` קוראת את `Content/care.md`. הרכיב `MarkdownRenderer` ממיר את הטקסט ל־HTML ומנקה אותו. המודל שומר את התוצאה בתכונה `ArticleHtml` כדי שהדף יוכל להציג אותה.

החליפו את **כל התוכן של `Guide.cshtml.cs`** בקוד הבא. בשתי השורות המסומנות בהערה החליפו את `GuysRazor1` בשם שבו השתמשתם ב־`MarkdownRenderer.cs`. שמרו את הקובץ.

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

השאירו בראש הקובץ את `@page` ואת `@model`. השורה `@model` קובעת שהמודל של הדף הוא `GuideModel`. החליפו את מה שמתחת לשתי השורות בקטע הבא.

נסו להקליד את השורה האחרונה בתוך `<article>` בעצמכם. עצרו אחרי הנקודה ב־`@Html.Raw(Model.` וחפשו בהשלמה האוטומטית את `ArticleHtml` שהגדרתם זה עתה. השלימו את השורה כמו בדוגמה.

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

פתחו את `wwwroot` ומצאו בתוכה את `js`. אם `js` חסרה, צרו אותה בתוך `wwwroot` לפי העץ שלמעלה. בתוך `js` צרו קובץ בשם `markdown.js` והדביקו בו את הקוד הבא.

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

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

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

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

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

### קובץ ה־`.csproj` שלכם

פקודות NuGet כבר הוסיפו לקובץ את שתי השורות מסוג `PackageReference`. כעת נוסיף גם הגדרה שתעתיק את קובצי ה־Markdown עם האתר. כדי לקבל את התוצאה הבאה אחרי הפקודות, פתחו את קובץ ה־`.csproj` של הפרויקט שלכם ו**החליפו את כל תוכנו** בקוד המלא הבא. אין להדביק אותו בנוסף לתוכן הקיים.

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
בדקו שיש בקובץ שני מקטעי `ItemGroup`: הראשון מכיל את שתי החבילות, והשני את שורת `Content`. ודאו ששני המקטעים נמצאים בתוך `Project`, שכל מקטע נסגר באמצעות `</ItemGroup>`, ושבסוף מופיע `</Project>`. שמרו את הקובץ והריצו את הפרויקט.

<!--
<details open markdown="1"><summary>קבצים חדשים שנוספו או נוצרו בשלב</summary>

אלה הקבצים החדשים שנוספו או נוצרו בשלב הזה. קובצי מיגרציה או תשתית שנוצרים בפקודה אין להעתיק ידנית.

- [RazorTaba/wwwroot/lib/mermaid/LICENSE](https://github.com/3strategy/razortaba/blob/2307d2e1aa18db15dd9675c618ace510fe87528c/RazorTaba/wwwroot/lib/mermaid/LICENSE)
- [RazorTaba/wwwroot/lib/mermaid/VERSION.txt](https://github.com/3strategy/razortaba/blob/2307d2e1aa18db15dd9675c618ace510fe87528c/RazorTaba/wwwroot/lib/mermaid/VERSION.txt)
- [RazorTaba/wwwroot/lib/mermaid/mermaid.min.js](https://github.com/3strategy/razortaba/blob/2307d2e1aa18db15dd9675c618ace510fe87528c/RazorTaba/wwwroot/lib/mermaid/mermaid.min.js)

</details>
-->

## מריצים ובודקים

1. לחצו על **מדריך** בתפריט ובדקו שבדף `/Guide` מופיעים המאמר והתמונה. שנו מילה ב־`Content/care.md`, שמרו ורעננו את הדף כדי לראות את השינוי.
2. התרשים מוצג כ־SVG ולא כגדר קוד.
3. שברו חץ בתרשים: המאמר נשאר מוצג ומתקבלת הודעת תיקון. החזירו את המקור התקין.
4. בדקו ברוחב טלפון וודאו שהטבלה והתרשים אינם שוברים את פריסת הדף.

## משימה אישית ובדיקת הבנה

הציגו באתר את המאמר האישי שלכם. הסבירו למורה היכן עורכים תוכן, היכן עיצוב, והיכן נמצאת התשתית שמחברת ביניהם.

{: .box-success}
בסיום שינוי משמעותי: בדקו את ה־diff, בצעו Stage, כתבו הודעת commit שמתארת מה שיניתם, ובצעו Push. ודאו ב־GitHub שהשינוי הגיע. נדרשים לפחות 50 commits משמעותיים לאורך השנה, גם למי שעובד תמיד באותו מחשב נייד.

{: .box-note}
AI יכול לעזור להבין הודעת שגיאה ולנפות תקלה. אתם אחראים לכתוב, לבדוק ולהסביר את הקוד; אין להפעיל סוכן שיכתוב את הפרויקט.

<!-- teacher-notes:start
class_periods: 3

רכיבי Markdown/Mermaid מסופקים כתשתית. אין צורך ללמד כתיבת parser או JavaScript אסינכרוני בשלב זה.
teacher-notes:end -->

<!-- lesson-next:start -->
---

## המשך

- [המשך: 12 — הדף הדינמי הראשון]({{ '/taba/12-first-dynamic-page/' | relative_url }})
<!-- lesson-next:end -->
