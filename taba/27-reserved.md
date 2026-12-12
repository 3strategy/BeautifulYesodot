---
layout: page
title: '27 — חוזרים ל־Railway עם שני מסדי נתונים'
subtitle: 'שיעור רשות • שומרים חשבונות, פרופילים וחיות בין פריסות'
full-width: true
lang: he
tags: [CSharp, Web, Taba]
sequence: 28
track: extension
published: true
---

{: .box-note}
נחבר את מסד החשבונות לתיקיית האחסון של האתר ונחדש את הפריסה מ־GitHub. אחרי פריסה נוספת נבדוק שאפשר להיכנס באותו חשבון, לראות את הפרופיל ולערוך את החיה שיצרנו.

<!-- lesson-back:start -->
[הפרק הקודם: 26 — כניסה עם Google — הרחבת רשות]({{ '/taba/26-google-login/' | relative_url }}){: data-sequence-nav="prev"}
<!-- lesson-back:end -->

## 1. בודקים שהאתר מוכן

אפשר להגיע לכאן ישירות אחרי [שיעור 25 — בעלות והרשאות]({{ '/taba/25-authorization/' | relative_url }}). נשתמש בהרשמה עם דוא״ל וסיסמה. אם ביצעתם את שיעור 26, השאירו את הגדרות Google ב־User Secrets במחשב. בלי ההגדרות האלה בשרת, כפתור Google יישאר מוסתר.

{: .box-warning}
זהו אתר תרגול ציבורי. המשיכו רק אם אתם עומדים [בתנאי השימוש והגיל משיעור 21]({{ '/taba/21-reserved/' | relative_url }}). השתמשו בנתונים בדויים ובסיסמה ייחודית לתרגול. אם דילגתם על הפרסום, אפשר להמשיך לעבוד במחשב ולחזור למפת הדרך.

1. פתחו ב־Railway את השירות משיעור 21. ודאו שאותו [Volume](https://docs.railway.com/volumes) עדיין מחובר אליו בנתיב `/data`. אם הוא חסר, עצרו ובדקו מה קרה לתיקייה המקורית לפני שתמשיכו. תיקייה ריקה לא תחזיר את החיות הישנות.
2. ב־**Settings → Source** השאירו בינתיים את הפריסה האוטומטית כבויה. אם מופיע **Disable**, [כבו אותה עכשיו]({{ '/taba/22-filtering/' | relative_url }}#railway-autodeploy). אם הענף מנותק, המתינו עם החיבור עד שלב 4.
3. ב־Rider או ב־Visual Studio פתחו את `Program.cs`. ודאו שנשארו בו `onRailway` ו־`dataFolder` משיעור 21 ושמופיעות בו שתי הקריאות ל־`AddDbContext`.

## 2. שומרים את שני הקבצים באותה תיקייה

בשיעור 23 יצרנו את `Accounts.db` ליד `Program.cs`. בשרת התיקייה הזאת מתחלפת בפריסה. חפשו את השורה שמגדירה את `accountsPath` והחליפו בה רק את שם התיקייה.

{% code_diff %}
 string databasePath = Path.Combine(dataFolder, "App.db");
 builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlite($"Data Source={databasePath}"));

-string accountsPath = Path.Combine(builder.Environment.ContentRootPath, "Accounts.db");
+string accountsPath = Path.Combine(dataFolder, "Accounts.db");
 builder.Services.AddDbContext<AuthDbContext>(options => options.UseSqlite($"Data Source={accountsPath}"));
{% endcode_diff %}

במחשב `dataFolder` עדיין מצביע לתיקיית הפרויקט. בשרת נקבל שני קבצים נפרדים באותו Volume.

| מה שומרים? | מי מנהל את הנתונים? | הנתיב בשרת |
| ---: | :--- | :--- |
| חיות, מטפלים ומזהה הבעלים | `AppDbContext` | `/data/App.db` |
| חשבונות ופרופילים | `AuthDbContext` | `/data/Accounts.db` |

שינוי הנתיב אינו מעתיק חשבונות שכבר נוצרו במחשב או בתיקייה זמנית בשרת. ניצור חשבון תרגול חדש באתר הציבורי.

## 3. מעדכנים את הטבלאות כשהאתר עולה

<div markdown="1" class="box-warning">

באותו קובץ מצאו את הבלוק שמופיע מיד לפני `app.Run();`. הוסיפו בתוכו את שתי השורות המסומנות ב־`+`. הפעם לא שינינו את מבנה הטבלאות, ולכן אין צורך ליצור מיגרציה חדשה.

```diff
 if (onRailway)
 {
     using var scope = app.Services.CreateScope();
     var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
     db.Database.Migrate();
+    var authDb = scope.ServiceProvider.GetRequiredService<AuthDbContext>();
+    authDb.Database.Migrate();
 }
 app.Run();
```

כל קריאה ל־`Migrate()` מחילה את המיגרציות החסרות במסד שלה. הראשונה מוסיפה בעלות לרשומות משיעור 25. השנייה יוצרת את טבלאות החשבונות והפרופילים משיעורים 23 ו־24. השאירו את הקוד בהפעלת האתר בעותק יחיד, כשכבר יש גישה ל־Volume. אין צורך לשנות את ה־Dockerfile או להוסיף פקודת **Pre-deploy**.

</div>

הריצו במחשב. היכנסו לחשבון מקומי, בדקו שהפרופיל נשמר ונסו לערוך חיה שיצרתם בחשבון הזה. עצרו את ההרצה.

בצעו **Commit** ו־**Push** כשהפריסה עדיין כבויה. ב־GitHub פתחו את הענף שתפרסמו ובדקו ששני השינויים ב־`Program.cs` הגיעו. ודאו שיש בו גם את `RecordOwnership` בתיקיית `Migrations` ואת `InitialIdentity` ו־`ExtendProfile` בתיקיית `Migrations/Auth`. קובצי המסד והסודות נשארים במחשב.

## 4. מחברים מחדש את הפריסה {#reconnect}

רק אחרי שבדקתם את הקוד ב־GitHub, פתחו בכרטיס השירות את **Settings → Source** וחפשו את **Branch connected to production**.

**אם שם הענף מופיע**, בדקו שזה הענף שאליו שלחתם את הקוד. לחצו על [Enable](https://docs.railway.com/deployments/github-autodeploys) בשורת הפריסה האוטומטית. אם כבר מופיע **Disable**, הפריסה האוטומטית פעילה.

<div class="two-columns">
<div markdown="1" class="column">

**אם במקום שם הענף מופיע הכפתור שבתמונה**, לחצו על **Connect Environment to Branch**. בחרו את הענף שבדקתם ב־GitHub, למשל `main` או `master`. ודאו ששמו מופיע כעת. אם מופיע **Enable**, לחצו עליו.

</div>
<div markdown="1" class="column">

![חיבור סביבה לענף באמצעות Connect Environment to Branch ב־Railway]({{ '/assets/img/taba/railway-connect-branch.png' | relative_url }})

</div>
</div>

פתחו **Deployments** והשוו את ה־Commit האחרון לזה שב־GitHub. אם עדיין לא התחילה פריסה של השינוי, פתחו את תפריט הפקודות ב־**Ctrl+K** ובחרו **Deploy Latest Commit**. המתינו שהגרסה החדשה תסומן **Active**.

## 5. בודקים מה נשמר אחרי פריסה נוספת

1. פתחו את כתובת ה־HTTPS הציבורית. ודאו שהחיות הישנות עדיין מופיעות. רשומות שנוצרו לפני שיעור 25 נשארות ללא בעלים.
2. הירשמו עם כתובת בדויה, שמרו שם לתצוגה בפרופיל וצרו מטפל וחיה. ודאו שאפשר לערוך את החיה.
3. בחלון פרטי הירשמו בחשבון שני. בדקו שאפשר לראות את החיה של החשבון הראשון ושהאתר מונע מכם לערוך אותה.
4. שנו כותרת ב־`Pages/Index.cshtml`, בצעו Commit ו־Push והמתינו לפריסה החדשה. רעננו ובדקו שהכותרת השתנתה.
5. היכנסו שוב בחשבון הראשון. בדקו את שם התצוגה וערכו את החיה שיצרתם. אם התבקשתם להיכנס מחדש, נסו את אותם פרטי כניסה לפני שתיצרו חשבון נוסף.

{: .box-success}
הצלחתם להיכנס שוב, לקרוא את הפרופיל ולערוך את אותה חיה? הראיתם ששני המסדים נשמרו ושמזהה הבעלים של החיה עדיין מתאים לחשבון שלכם.

<!-- lesson-next:start -->
[חזרה למפת הדרך]({{ '/taba/00-student-roadmap/' | relative_url }})
<!-- lesson-next:end -->
