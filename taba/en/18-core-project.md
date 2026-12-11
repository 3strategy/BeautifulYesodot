---
layout: page
title: "18 — Peer review and learning together"
subtitle: "Check what the database stores, how animal descriptions appear and where the guide gets its article"
lang: en
language: en
translation_of: /taba/18-core-project/
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 19
track: core
published: true
companion_commit: 0c0c792177b8e55c202e007909d5ea5d0e856589
companion_previous: 5d8e9218600a868ac051cdf0034d25b3f189ebd2
---

{: .box-note}
Test each other’s sites in pairs. Point out one thing that worked well and suggest one improvement based on what you saw. Swap roles, then check the fix together.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Previous lesson: 17 — Edit and delete records]({{ '/taba/en/17-edit-delete/' | relative_url }}){: data-sequence-nav="prev"} · [Next lesson: 19 — Keepers and animals — one-to-many relationships (Hebrew)]({{ '/taba/19-keepers-animals/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/0c0c792177b8e55c202e007909d5ea5d0e856589) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/5d8e9218600a868ac051cdf0034d25b3f189ebd2...0c0c792177b8e55c202e007909d5ea5d0e856589)
-->

In each round, the person who built the site explains what should happen. Their partner performs each check and describes what actually happened. If your site has a different theme, use one of your own items for the same tests.

## 1. What appears in the full story?

Open **החיות** (Animals, `/Animals`) and click **הוספת חיה** (Add an animal). Paste the example below into the description field. Leave the name blank and try to save. Check that you see an error and that the description stays in the form.

```markdown
## הטיול של נמש

נמש אוהבת לטייל **בבוקר**.

- עוצרת ליד העץ
- חוזרת לשתות מים
```

1. Enter `נמש` (Nemesh) as the name and save. Check that exactly one new card with that name appears.
2. Click **לסיפור המלא** (Full story) on the card. Check that “הטיול של נמש” appears as a heading, **בבוקר** (in the morning) is bold and the list has two items.
3. Go back to the list and click **עריכה** (Edit). Find `##` and `**` in the description. Replace `**בבוקר**` with `**בערב**` (in the evening) and save.
4. Stop and restart the site. Open the same story and check that **בערב** appears in bold. What was saved between runs?

## 2. What is stored in the table?

On the details page (`Pages/Animals/Details.cshtml`), look at the number at the end of the URL. In `/Animals/Details/7`, for example, `7` is the animal’s `Id`. Yours may differ. The page uses that ID to find the row in `Animals` and passes the text from `Description` to `MarkdownRenderer` to display it as HTML.

**Optional database check.** Write down the animal’s ID and stop the site. Use one of the methods below to open the existing `App.db` next to `Program.cs`. Just view the data during this check.

<details markdown="1"><summary>Rider — open the table in the Database window</summary>

1. Choose **View → Tool Windows → Database**. If the window is missing, open **Settings → Plugins** and check that **Database Tools and SQL** is enabled.
2. Click **+** and choose **Connect to Database**. Select **Add data source manually**, click **Next** and choose **SQLite**.
3. In **File**, select `App.db`. If **Download** appears next to **Driver**, click it. Click **Test Connection** and confirm.
4. Expand the connection in **Database**, find **Tables** and double-click **Animals**.

[Rider’s SQLite connection guide](https://www.jetbrains.com/help/rider/SQLite.html)

</details>

<details markdown="1"><summary>Visual Studio or any other editor — open the table in DB Browser for SQLite</summary>

1. Open [DB Browser for SQLite](https://sqlitebrowser.org/dl/). This separate application can run alongside your editor.
2. Click **Open Database** and select your project’s `App.db`.
3. Open the **Browse Data** tab and select the **Animals** table.

</details>

Find the row by `Id` and look in `Description` for `**בערב**`, including the asterisks. Compare it with the edit form and the full story. Close the database connection and restart the site.

## 3. Where does the guide get its content?

Click **מדריך** (Guide, `/Guide`) in the menu. Check that your article from `Content/care.md` appears and the Mermaid code renders as a diagram. Pick one arrow and explain what it represents.

{: .box-note}
The guide always reads `Content/care.md`. The story page reads the selected animal’s description from the database. Both pages use the same `MarkdownRenderer`, and each loads its own text. What changed in the guide when you edited the animal’s story?

## 4. Test deletion and present the site

1. Create another animal named `בדיקת מחיקה` (Deletion test) with a short description. Click **מחיקה** (Delete), then **ביטול** (Cancel). Check that the card is still there.
2. Open the delete page again for that test animal and click **כן, למחוק** (Yes, delete). Check that its card disappears and the first animal’s story is still available.
3. Check that the home page introduces your theme and the images have alternative text. At phone width, check that the cards, forms, story and guide diagram are readable.
4. Show your teacher the description in the edit form and the result on the story page. Explain where the story and guide get their text. Show several Git commits that illustrate how the site developed over the year and explain one change you made independently.

## Individual task and reflection

Make one small fix based on your tests. Show the diff before committing. Avoid creating empty commits just to reach the target.

Once the site passes the checks, add features that fit your theme. If you continue to the extension lessons, start with the prerequisites. For example, managing keepers depends on the relationship between keepers and animals that you will add in the next lesson.

{: .box-success}
After each significant change, review the diff, stage the files, write a clear commit message and push. Check that the change reached GitHub. Everyone needs at least 50 meaningful commits over the year, even if you always use the same laptop.

{: .box-note}
AI can help you understand errors and debug. You are responsible for writing, testing and explaining your code. Do not use an agent to write the project for you.

<!-- teacher-notes:start
class_periods: 3

רשימת בדיקה ותשתית אימות למורה:
## Code changes

### `docs/core-assessment.md`

קובץ חדש. צרו את `docs/core-assessment.md` והדביקו את התוכן הבא:

````markdown
# בדיקת הגשת ליבה

- האתר אישי, קריא ונגיש ברוחב טלפון. עיצוב עשיר אינו תנאי להמשך בנתונים.
- יש מאמר Markdown ותרשים Mermaid שהתלמיד יכול להסביר ולתקן.
- יוצרים, מציגים, עורכים ומוחקים רשומה; קלט לא תקין אינו נשמר.
- מפעילים מחדש ובודקים שהרשומה נשמרה.
- התלמיד מבצע שינוי קטן בפני המורה ומסביר את זרימת GET/POST.
- בודקים לפחות 50 commits משמעותיים לאורך השנה, תאריכים ותוכן שינויים.
- אין חובה ל־Identity או פרסום באינטרנט בנקודת העצירה הזו.
- לפני שיעור Identity הפרויקט מיועד להדגמה מקומית בלבד: פעולות CRUD פתוחות.
````

<details open markdown="1"><summary>קבצים חדשים שנוספו או נוצרו בשלב</summary>

אלה הקבצים החדשים שנוספו או נוצרו בשלב הזה. קובצי מיגרציה או תשתית שנוצרים בפקודה אין להעתיק ידנית.

- [tests/http_smoke.py](https://github.com/3strategy/razortaba/blob/0c0c792177b8e55c202e007909d5ea5d0e856589/tests/http_smoke.py)
- [tests/requirements.txt](https://github.com/3strategy/razortaba/blob/0c0c792177b8e55c202e007909d5ea5d0e856589/tests/requirements.txt)

</details>
teacher-notes:end -->

<!-- lesson-next:start -->
---

## Next steps

- [Continue: 19 — Keepers and animals — one-to-many relationships (Hebrew)]({{ '/taba/19-keepers-animals/' | relative_url }})
- [Finish the core course and return to the roadmap (Hebrew)]({{ '/taba/00-student-roadmap/' | relative_url }})
<!-- lesson-next:end -->
