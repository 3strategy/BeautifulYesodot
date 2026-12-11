---
layout: page
title: "08 — Connect pages and build a form"
subtitle: Navigation and HTML fields in your running Razor project; labels and a form that does not yet save data; before adding C# logic
lang: en
language: en
translation_of: /taba/08-pages-and-forms/
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 9
track: core
published: true
companion_commit: 9e759fba10f1ec17fe4b851ed53e8703d06b644b
companion_previous: fd6683d2c183607a7a808b053c0887256179d66e
---

{: .box-note}
We will add a page to the website and link to it from the menu. We will build a form with fields and labels, and check how to use it.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Previous lesson: 07 — Space for another lesson]({{ '/taba/en/07-reserved/' | relative_url }}){: data-sequence-nav="prev"} · [Next lesson: 09 — Write content in Markdown]({{ '/taba/en/09-markdown/' | relative_url }}){: data-sequence-nav="next"}

On a touchscreen, swipe right for the next lesson and left for the previous lesson.
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/9e759fba10f1ec17fe4b851ed53e8703d06b644b) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/fd6683d2c183607a7a808b053c0887256179d66e...9e759fba10f1ec17fe4b851ed53e8703d06b644b)
-->

## What we will learn

- Link the website's pages.
- Connect a `label` to a field using `for` and `id`.
- Distinguish between a styled form and saving data.

{: .box-note}
Continue with the website you registered in [lesson 6]({{ '/taba/en/06-git-github/' | relative_url }}). Check that the teacher has confirmed access to your personal repository (`FirstNameLastNameRazor`). If registration or sharing is incomplete, finish it with the teacher before adding the page.

At the start of each session, check that your previous work is committed and that the **Commit** window in Rider or **Git Changes** in Visual Studio shows no pending changes. Run **Pull**. If Git reports a conflict, ask the teacher for help. Keep your work and avoid Force Push.

## Another page, the same website

The `@page` line makes the page available at `/Contact`. Edit the menu once in the Layout. For now, treat `asp-page` as a page address in the project; later, we will explain how Razor creates `href`. The `type="button"` button does not submit the form. Click it and check that the page stays where it is.

## Code changes

### Create a Razor Page named `Contact`
{: #razor-page}

Create **one Razor Page** in `Pages`. The template creates the page and its C# file together. Follow only the instructions for your editor.

<details markdown="1"><summary>How do I create the page in Visual Studio?</summary>

In **Solution Explorer**, right-click the `Pages` folder and choose **Add → Razor Page…**.

[![Razor Page in the Add menu for the Pages folder]({{ '/assets/img/taba/visual-studio-add-razor-page.png' | relative_url }})]({{ '/assets/img/taba/visual-studio-add-razor-page.png' | relative_url }})

In **Add New Scaffolded Item**, select **Razor Pages** on the left, choose **Razor Page - Empty** and click **Add**.

[![Razor Page - Empty selected under Razor Pages]({{ '/assets/img/taba/visual-studio-empty-razor-page.png' | relative_url }})]({{ '/assets/img/taba/visual-studio-empty-razor-page.png' | relative_url }})

In **Add New Item**, select **Razor Page - Empty**. Enter `Contact.cshtml` in **Name** and click **Add**. If you opened this dialog directly through **Add → New Item…**, this is the only step you need.

[![The empty Razor Page template with Contact.cshtml in the Name field]({{ '/assets/img/taba/visual-studio-contact-page-name.png' | relative_url }})]({{ '/assets/img/taba/visual-studio-contact-page-name.png' | relative_url }})

</details>

<details markdown="1"><summary>Rider — Add → Razor Page</summary>

In the **Solution** window, right-click `Pages` and choose **Add → Razor Page**. Enter `Contact` and confirm. If offered a **PageModel** / **Code-behind** option, leave it enabled.

</details>

Check that one action created **both files** in `Pages`, `Contact.cshtml` and `Contact.cshtml.cs`. If only the first is visible, expand the arrow beside it to reveal the C# file.

### `Pages/Contact.cshtml`

Leave `Contact.cshtml.cs` as generated. Open `Contact.cshtml`, keep the `@page` and `@model` lines and replace everything below them with the following code.

````cshtml
@{
    ViewData["Title"] = "נשארים בקשר";
}
<h1>נשארים בקשר</h1>
<p class="alert alert-info">זהו תרגול של טופס HTML. הפרטים עדיין אינם נשלחים או נשמרים.</p>
<form class="card p-4 col-lg-7">
    <label for="visitor" class="form-label">השם שלכם</label>
    <input id="visitor" class="form-control mb-3" required maxlength="50" />
    <label for="topic" class="form-label">על מה תרצו לקרוא?</label>
    <textarea id="topic" class="form-control mb-3" rows="4"></textarea>
    <button type="button" class="btn btn-primary">כפתור לדוגמה — עדיין לא שולח</button>
</form>
````

### `Pages/Shared/_Layout.cshtml`

Make the following change in the existing file. The `+` and `-` signs show changes and are not part of the code:

````diff
                         <li class="nav-item">
                             <a class="nav-link text-dark" asp-area="" asp-page="/Privacy">Privacy</a>
                         </li>
+                        <li class="nav-item">
+                            <a class="nav-link text-dark" asp-area="" asp-page="/Contact">קשר</a>
+                        </li>
                     </ul>
                 </div>
             </div>
````

## Run and check

1. The “קשר” (“Contact”) link leads to the new page.
2. Clicking the name label moves focus to the field.
3. Clicking the button sends no information.

## Personal task and understanding check

Add a field relevant to your topic with an appropriate label. Explain why an attractive form is not proof that the data is saved.

{: .box-success}
After a meaningful change: inspect the diff, Stage, write a commit message describing your change, Commit and Push. Check in GitHub that the change arrived. At least 50 meaningful commits are required throughout the year, even if you always work on the same laptop.

{: .box-note}
AI can help you understand an error message and troubleshoot a problem. You are responsible for writing, testing and explaining the code; do not run an agent to write the project for you.

<!-- teacher-notes:start
class_periods: 2
teacher-notes:end -->

<!-- lesson-next:start -->
---

## Next steps

- [Continue: 09 — Write content in Markdown]({{ '/taba/en/09-markdown/' | relative_url }})
<!-- lesson-next:end -->
