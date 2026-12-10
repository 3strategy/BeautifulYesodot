---
layout: page
title: "09 — Write content in Markdown"
subtitle: Headings, lists, links, images, tables and code fences; your own article in an md file and a preview
lang: en
language: en
translation_of: /taba/09-markdown/
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 10
track: core
published: true
companion_commit: ac696838547401ac23a50a09097079f44d97d6a6
companion_previous: 9e759fba10f1ec17fe4b851ed53e8703d06b644b
---

{: .box-note}
We will write a Markdown article with headings, lists, an image and a table. We will open a preview and see how text markers become a structured document.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Previous lesson: 08 — Connect pages and build a form]({{ '/taba/en/08-pages-and-forms/' | relative_url }}){: data-sequence-nav="prev"} · [Next lesson: 10 — Draw with text: Mermaid]({{ '/taba/en/10-mermaid/' | relative_url }}){: data-sequence-nav="next"}

On a touchscreen, swipe right for the next lesson and left for the previous lesson.
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/ac696838547401ac23a50a09097079f44d97d6a6) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/9e759fba10f1ec17fe4b851ed53e8703d06b644b...ac696838547401ac23a50a09097079f44d97d6a6)
-->

## What we will learn

- Write headings, lists, links and an image.
- Build a table and identify the source file.
- Separate the meaning of the content from the page's styling.

## Start in sync

Open the correct project folder. Make sure your work from the previous session is saved both in the files and in a Commit, and that there are no pending changes in Source Control or Git Changes. Now **Pull**. If Git reports a conflict, ask the teacher; do not delete work or Force Push.

## Where does the new folder go?

In the last lesson you added `Contact.cshtml` to the `Pages` folder. This time you will write an article in a text file named `care.md`. The `.md` extension tells the editor that the text is written in Markdown.

Find `Program.cs` and the `Pages` and `wwwroot` folders in the file tree. All three are directly inside the **project folder**. To add `Content`, right-click **the project that contains `Program.cs`**. The new folder belongs **alongside** `Pages` and `wwwroot`. You will create `care.md` inside it.

<details markdown="1"><summary>How do I read the file tree? What goes in each folder?</summary>

Click the arrow beside `Pages` to collapse it. The file `Contact.cshtml` disappears from view because it is inside that folder. Expand it again and notice how the file is indented. The indentation shows what belongs inside each folder.

- `Pages` contains the pages of your website. For example, `Pages/Contact.cshtml` is the page you opened at `/Contact`.
- `wwwroot` contains files the browser can request directly. The `images` folder holds pictures and `css` contains the stylesheet `site.css`.
- `Content` will hold your article. In lesson 11 the `/Guide` page will read the file from here and display the article on the website.
- `Program.cs` contains the code that starts the website. It helps you identify the project folder even when two folders have the same name.

This Visual Studio screenshot shows the project before you add `Content`.

[![The file tree before adding Content. The wwwroot and Pages folders and Program.cs are at the same level.]({{ '/assets/img/taba/visual-studio-project-tree.png' | relative_url }})]({{ '/assets/img/taba/visual-studio-project-tree.png' | relative_url }})

</details>

## Create the folder, then the file

Open the instructions for your editor. If `Content` already exists alongside `Pages`, skip to creating the file inside it.

<details markdown="1"><summary>Visual Studio — create the folder and file</summary>

1. Choose **View → Solution Explorer**. Find `Pages` and `wwwroot` as shown in the screenshot. Scroll up until you see the project that contains them.
2. Right-click **the project name** below the **Solution** row. If both names are the same, choose the lower row containing `Program.cs`. The project in the screenshot is named `GuysRazor1`. Click your own project name.
3. Choose **Add → New Folder**, type `Content` and press **Enter**.

   [![Right-clicking the GuysRazor1 project and choosing Add, then New Folder]({{ '/assets/img/taba/visual-studio-add-content-folder.png' | relative_url }})]({{ '/assets/img/taba/visual-studio-add-content-folder.png' | relative_url }})

4. Right-click `Content` and choose **Add → New Item…**. If you see a list of templates, click **Show Compact View** to enter a file name directly.
5. Select the entire suggested name, including the extension, type `care.md` and click **Add**.

</details>

<details markdown="1"><summary>VS Code — create the folder and file</summary>

1. Choose **View → Explorer**. Find the folder that directly contains `Program.cs`, `Pages` and `wwwroot`.
2. Right-click **the folder that contains `Program.cs`**. If you already opened that folder as the root in VS Code and its name is the heading above the file list, right-click the empty space below the files in **Explorer**.
3. Choose **New Folder…**, type `Content` and press **Enter**.
4. Right-click `Content` and choose **New File…**. Type `care.md` and press **Enter**.

</details>

### Check the location

Use the arrows to collapse `Pages` and `wwwroot` and expand `Content`. This is the part of the project you should see. The example project is called `GuysRazor1`.

```text
GuysRazor1/
├── wwwroot/
├── Pages/
├── Content/
│   └── care.md
└── Program.cs
```

{: .box-success}
Check that `Content` is at the same level as `Pages` and that `care.md` is inside it. If `Content` disappeared when you collapsed `Pages` or `wwwroot`, drag it onto the project name and check again. The path `Content/care.md` means a file named `care.md` inside a folder named `Content`.

## Write the article

The shared Hebrew article is about learning before adopting an animal. Its questions ask whether we have time for daily care, what the animal needs to eat and who can help when we are away. Its table lists a safe environment and a responsible regular keeper. Keep this example or write the personal article requested below.

Open the `care.md` file you just created. Paste in the example and save with **Ctrl+S**. Start a main heading with `#`, a subheading with `##` and a numbered list with `1.`. Leave a space after each marker. A blank line separates paragraphs, so you can write them without `<div>` tags.

````markdown
# לפני שמאמצים, לומדים

בעל חיים צריך **טיפול קבוע**, סביבה מתאימה ותשומת לב.

## שלוש שאלות חשובות

1. האם יש לנו זמן לטפל בכל יום?
2. מה החיה צריכה לאכול?
3. מי יכול לעזור לנו כשאנחנו לא בבית?

| צורך | מה בודקים? |
| ---: | ---: |
| סביבה | מקום בטוח ומתאים |
| טיפול | מטפל אחראי וקבוע |

![איור של שועל](/images/fox.svg)

[חזרה לדף הבית](/)
````

## Preview the article beside the source text

- **Visual Studio** — With `care.md` open, look for **Split preview** in the editor toolbar. If the preview is already beside your text, start checking it. If the option is missing, open the same file in VS Code.

  ![Split preview button for care.md in Visual Studio]({{ '/assets/img/taba/visual-studio-split-preview.png' | relative_url }})

- **VS Code** — With `care.md` open, press **Ctrl+Shift+P**, type **Markdown: Open Preview to the Side** and press **Enter**.

Change a word in the first heading and save. Look for the change in the preview.

{: .box-note}
**Is the fox missing from the preview?** Keep `/images/fox.svg` as written. The leading `/` refers to the root of the website. The editor previews a file on your computer, so the image and the link to the home page may fail there.

## Run and check

1. The preview contains headings, a list and a table.
2. Bold text appears without the asterisk markers.
3. The source file is readable even without a preview.

## Personal task and understanding check

Write your own article with two subheadings, a list and a link to a source. Add an image with alternative text. Explain what belongs to content and what belongs to styling.

{: .box-success}
After a meaningful change: inspect the diff, Stage, write a commit message describing your change, Commit and Push. Check in GitHub that the change arrived. At least 50 meaningful commits are required throughout the year, even if you always work on the same laptop.

{: .box-note}
AI can help you understand an error message and troubleshoot a problem. You are responsible for writing, testing and explaining the code; do not run an agent to write the project for you.

**When will the article appear on the website?** In lesson 9, read the article in the editor preview. `Content/care.md` tells you where the file is stored in your project. Opening `/Content/care` in the browser gives a 404 error because there is no page at that address.

In lesson 10 we will add a diagram to the same file. **At the end of [lesson 11]({{ '/taba/en/11-razor-layout/' | relative_url }})**, run the website and click **מדריך** (Guide) in the menu. The `/Guide` page will read `care.md` and display the article with the image and diagram. Try changing a word in the file, saving and refreshing the page to see the change on the website.

<!-- teacher-notes:start
class_periods: 1
teacher-notes:end -->

<!-- lesson-next:start -->
---

## Next steps

- [Continue: 10 — Draw with text: Mermaid]({{ '/taba/en/10-mermaid/' | relative_url }})
<!-- lesson-next:end -->
