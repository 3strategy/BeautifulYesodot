---
layout: page
title: '21 — מפרסמים את האתר ב־Railway'
subtitle: 'שיעור רשות • מאגר פרטי, אתר ציבורי ומסד SQLite שנשמר בין פריסות'
lang: he
tags: [CSharp, Web, Taba]
sequence: 22
track: extension
full-width: true
published: true
---

{: .box-note}
נפתח את האתר בטלפון כשההרצה במחשב כבויה ונוסיף מטפל. אחר כך נשנה כותרת ב־Rider או ב־Visual Studio, נשלח את השינוי ל־GitHub ונבדוק שהכותרת התעדכנה ושהמטפל שלנו נשאר במסד.

<!-- lesson-back:start -->
[הפרק הקודם: 20 — מנהלים מטפלים: CRUD וקשר קיים]({{ '/taba/20-keeper-crud/' | relative_url }}){: data-sequence-nav="prev"} · [דילוג לשיעור 22 — מחפשים ומסננים נתונים]({{ '/taba/22-filtering/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

## למי מתאים השיעור?

{: .box-warning}
לפי [תנאי Railway](https://railway.com/legal/terms), השימוש מותר מגיל 16. קטינים צריכים גם אישור מהורה או מאפוטרופוס שמסכים לתנאים בשמם. אם עדיין לא מלאו לכם 16 או שאין לכם אישור, המשיכו לעבוד מקומית ועברו [לשיעור 22]({{ '/taba/22-filtering/' | relative_url }}). כל המשך הקורס עובד גם בלי פרסום.

<div class="two-columns">
<div markdown="1" class="column">

### מה קורה אחרי 30 יום?

בחשבון חדש מופיע **30 days or $5.00 left**. זו יתרת הניסיון, שמסתיים אחרי 30 יום או עם ניצול הקרדיט, לפי המוקדם.

**בסיום הניסיון השירותים נעצרים.** לפי [ההנחיות של Railway](https://docs.railway.com/pricing/free-plan), פתחו את [Plans](https://railway.com/workspace/plans), בחרו **Free** ובצעו **Redeploy** לשירות. בדקו שהאתר חזר ושנתוני התרגול שהשארתם במסד נשמרו.

במסלול **Free** מקבלים בכל חודש שימוש בשווי 5 דולר ללא תשלום. כשהמכסה נגמרת השירות נעצר עד לחידוש שלה. האתר עשוי להירדם בין ביקורים, ולכן הפתיחה הראשונה יכולה לקחת זמן.

{: .box-success}
נשארים במסלול החינמי. אין צורך ללחוץ על **Upgrade**, לבחור **Hobby** או להזין כרטיס אשראי. אם התנאים ב[מחירון](https://railway.com/pricing) השתנו, עצרו ובדקו עם המורה.

</div>
<div markdown="1" class="column">

![מסלול Free במחיר אפס, תקופת הניסיון והמכסה החודשית]({{ '/assets/img/taba/railway-free.jpg' | relative_url }})

</div>
</div>

{: .box-warning}
[Railway מזהירה](https://docs.railway.com/pricing/free-plan) שתיקיות אחסון שנוצרו בתקופת הניסיון נמחקות 30 יום אחרי פקיעת הקרדיט. אין הבטחה שהמעבר ל־Free ישמור על תיקיית הניסיון. שמרו את העבודה המקורית במחשב והשתמשו בשרת רק בנתוני תרגול שאפשר ליצור מחדש. אם התיקייה נמחקה, חזרו לשלב 5 במסלול Free. תקבלו מסד חדש בלי הנתונים הקודמים.

## מה עובר מהמחשב לשרת?

בפריסה (Deploy) השרת מקבל את הקוד ששלחנו ל־GitHub, בונה אותו ומריץ את האתר. מאגר הקוד נשאר פרטי. כל מי שיקבל את כתובת האתר יוכל לראות את התוכן המוצג בו.

| מה בדקנו בשיעור 20? | מה יקרה בשרת? |
| ---: | ---: |
| דפי Razor, תמונות וקובצי עיצוב | יגיעו מהגרסה ששלחנו ב־Push |
| הקובץ המקומי `App.db` | יישאר במחשב בזכות `.gitignore` משיעור 06 |
| הקבצים בתיקיית `Migrations` | יבנו את הטבלאות במסד חדש בשרת |
| הוספה, עריכה ומחיקה | יעבדו גם באתר הציבורי. כל מבקר יוכל לשנות את נתוני התרגול |

{: .box-error}
לפני החיבור פתחו את המאגר ב־GitHub. ודאו שהוא **Private**, שתיקיית `Migrations` קיימת ושאין במאגר קובצי מסד, סיסמאות או מפתחות. עברו גם על התמונות, דף הקשר והכותרת התחתונה. פרסמו רק תוכן שמותר להציג לכולם ונתוני דוגמה בדויים. אם מידע פרטי כבר נכנס להיסטוריה, עצרו ופנו למורה.

## 1. מכינים את האתר לשתי סביבות

עצרו את ההרצה ופתחו את `Program.cs`. גם אם אצלכם הקוד נמצא בתוך `Main`, חפשו את אותן שורות ועבדו בתוכו. השאירו את הוראות ה־`using` משיעור 15, כולל `Microsoft.EntityFrameworkCore` ומרחב השמות של `Data`.

### איפה נשמר המסד?

תיקיית ההרצה של האתר מתחלפת בפריסה. נחבר לשירות תיקייה קבועה בשם `/data`, שנקראת **Volume**. Railway מספקת לקוד [משתני סביבה](https://docs.railway.com/variables/reference) שמספרים לו היכן הוא רץ ואיפה התיקייה מחוברת.

החליפו את ההערה ואת הגדרת `databasePath` שמעל `AddDbContext`. בשורות ההשוואה מסירים את השורות שמתחילות במינוס ומוסיפים את השורות שמתחילות בפלוס, בלי סימני השינוי עצמם.

```diff
-// נתיב יחסי מחושב תמיד מתיקיית הפרויקט, גם כשמריצים פקודה משורש המאגר.
-string databasePath = Path.Combine(builder.Environment.ContentRootPath, "App.db");
+bool onRailway = builder.Configuration["RAILWAY_ENVIRONMENT_ID"] != null;
+string dataFolder = builder.Environment.ContentRootPath;
+if (onRailway)
+{
+    dataFolder = builder.Configuration["RAILWAY_VOLUME_MOUNT_PATH"]
+        ?? throw new InvalidOperationException("Attach a Railway volume at /data");
+}
+string databasePath = Path.Combine(dataFolder, "App.db");
 builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlite($"Data Source={databasePath}"));
```

במחשב ממשיכים להשתמש באותו קובץ ליד `Program.cs`. בשרת, אם חסר החיבור לתיקייה הקבועה, הביטוי `?? throw` עוצר את ההרצה עם הודעה ברורה. כך לא נתחיל לשמור רשומות בתיקייה שתיעלם בפריסה הבאה.

## 2. מגדירים איך לבנות את האתר

פתחו ב־GitHub את הדף הראשי של המאגר. מצאו את הקובץ שמסתיים ב־`.csproj` ורשמו את הנתיב אליו משורש המאגר. בדוגמה שלנו הוא `GuysRazor1/GuysRazor1.csproj`.

חזרו ל־Rider או ל־Visual Studio. בשורש המאגר, ליד `.gitignore`, צרו קובץ טקסט בשם המדויק `Dockerfile` ללא סיומת. אם השורש לא מופיע בחלון הפרויקט, פתחו את תיקיית המאגר דרך **File → Open → Folder**. ודאו שהקובץ נשמר בדיסק באותה תיקייה כמו `.gitignore`.

```dockerfile
FROM mcr.microsoft.com/dotnet/sdk:10.0 AS build
WORKDIR /src
COPY . .
RUN dotnet publish "GuysRazor1/GuysRazor1.csproj" -c Release -o /out

FROM mcr.microsoft.com/dotnet/aspnet:10.0
WORKDIR /app
COPY --from=build /out .
ENV ASPNETCORE_HTTP_PORTS=8080
ENTRYPOINT ["dotnet", "GuysRazor1.dll"]
```

1. בשורת `RUN` רשמו את הנתיב שמצאתם. אם הקובץ נמצא בשורש המאגר, רשמו רק את שמו, למשל `MyZoo.csproj`.
2. בשורה האחרונה רשמו את שם הקובץ ללא התיקיות והחליפו את הסיומת ב־`.dll`, למשל `MyZoo.dll`. הקפידו על אותיות גדולות וקטנות.
3. השאירו את **Root Directory** ב־Railway בשורש המאגר. [Railway מזהה את Dockerfile](https://docs.railway.com/builds/dockerfiles) שם באופן אוטומטי.

החלק הראשון בונה את האתר. החלק השני מעתיק את תוצאת הבנייה ומפעיל אותה בפורט `8080`. הבנייה מתבצעת ב־Railway, כך שאין צורך להתקין Docker במחשב.

## 3. מכינים את המסד להרצה הראשונה

<div markdown="1" class="box-warning">

בשיעור הזה מבנה הטבלאות נשאר כפי שהיה בשיעור 20. אין צורך ליצור מיגרציה חדשה. נריץ בשרת את המיגרציות הקיימות כשהאתר עולה וה־Volume כבר מחובר. בשלב הבנייה ובשלב **Pre-deploy** התיקייה עדיין אינה זמינה.

ב־`Program.cs`, מיד לפני `app.Run();`, הוסיפו את הקוד הבא. הוא מתאים לאתר התרגול שלנו שרץ בעותק יחיד.

```diff
+if (onRailway)
+{
+    using var scope = app.Services.CreateScope();
+    var db = scope.ServiceProvider.GetRequiredService<AppDbContext>();
+    db.Database.Migrate();
+}
 app.Run();
```

בכל הפעלה בשרת, `Migrate()` בודקת אילו מיגרציות כבר בוצעו ומחילה רק את החסרות. בפריסה הבאה הרשומות שהוספתם יישארו במסד.

</div>

הריצו במחשב. פתחו את רשימת המטפלים ובדקו שאתם רואים את הנתונים שלכם ושאפשר לשמור מטפל בדוי. עצרו את האתר. בצעו **Commit** ל־`Program.cs` ול־`Dockerfile` ואז **Push**. פתחו את GitHub וודאו ששני השינויים מופיעים בענף שבו אתם עובדים.

## 4. מחברים את המאגר הפרטי

<div class="two-columns">
<div markdown="1" class="column">

פתחו את [Railway](https://railway.com/dashboard) ובחרו **Continue with GitHub**. ודאו שזה החשבון שבו שמרתם את הפרויקט בשיעור 06. אם אתם כבר מחוברים, עברו ישירות ללוח הפרויקטים.

</div>
<div markdown="1" class="column">

![כניסה ל־Railway באמצעות GitHub]({{ '/assets/img/taba/railway-login.jpg' | relative_url }})

</div>
</div>

<div class="two-columns">
<div markdown="1" class="column">

לחצו על **New** או **Create a New Project** ובחרו **GitHub Repository**. האתר שלנו צריך להריץ קוד C# בכל בקשה, ולכן ניצור שירות שמריץ את הפרויקט.

אם המאגר שלכם חסר ברשימה, לחצו על **Configure GitHub App**.

![תיבת החיפוש והכפתורים Configure GitHub App ו־Refresh]({{ '/assets/img/taba/railway-configure.jpg' | relative_url }})

</div>
<div markdown="1" class="column">

![יצירת פרויקט ובחירת GitHub Repository]({{ '/assets/img/taba/railway-new.jpg' | relative_url }})

</div>
</div>

<div class="two-columns">
<div markdown="1" class="column">

ב־GitHub בחרו בחשבון האישי. סמנו **Only select repositories** ובחרו ב־**Select repositories** את המאגר של הקורס בלבד. בתמונה הוא נקרא `GuysRazor1`.

בדקו שמופיע **Selected 1 repository**. קראו את ההרשאות, כולל גישה לכתיבה בקוד ובהגדרות המאגר. אם אתם מסכימים, לחצו על **Install & Authorize**. אם היישום כבר מותקן, עדכנו רק את בחירת המאגר בלי להסיר גישה מפרויקטים אחרים.

</div>
<div markdown="1" class="column">

![ב־GitHub נבחר מאגר פרטי אחד וניתן לראות את ההרשאות המבוקשות]({{ '/assets/img/taba/railway-authorize.png' | relative_url }})

</div>
</div>

<div class="two-columns">
<div markdown="1" class="column">

חזרו ל־Railway. אם חזרתם ללוח הפרויקטים, בחרו שוב **New → GitHub Repository**. לחצו על **Refresh** אם צריך. הקלידו את שם המאגר ולחצו על השורה עם סמל GitHub ושם החשבון שלכם. אם מופיעה גם האפשרות **Build with Agent**, אל תבחרו בה. בחירת המאגר יכולה להתחיל את הבנייה מיד.

![בחירת שורת המאגר במקום Build with Agent]({{ '/assets/img/taba/railway-repo.jpg' | relative_url }})

</div>
<div markdown="1" class="column">

פתחו את כרטיס השירות ובדקו ב־**Settings → Source** את **Branch connected to production**. בתמונה זהו `master`. אם אצלכם הענף הוא `main`, השאירו אותו. ודאו שזה הענף שאליו ביצעתם Push. כאשר מופיע **Disable** בשורה **Auto deploys when pushed to GitHub**, הפריסה האוטומטית פעילה.

![הענף המחובר והפריסה האוטומטית]({{ '/assets/img/taba/railway-branch.jpg' | relative_url }})

</div>
</div>

## 5. מחברים מקום קבוע למסד

{: .box-note}
אם מופיעה ההודעה `Attach a Railway volume at /data` לפני שחיברתם את ה־Volume, הבנייה הצליחה והאתר עצר בדיוק בבדיקה שהוספנו. המשיכו לחיבור התיקייה. אין צורך ליצור פרויקט נוסף.

<div class="two-columns">
<div markdown="1" class="column">

### א. בוחרים את השירות

פתחו את **Architecture**, לחצו על **Add** והקלידו `Volume` בתיבת החיפוש. בחרו [Volume](https://docs.railway.com/volumes).

![חיפוש Volume בתפריט Add]({{ '/assets/img/taba/railway-volume.jpg' | relative_url }})

בחלון **Attach volume to service** בחרו בכרטיס עם שם המאגר שלכם.

</div>
<div markdown="1" class="column">

![בחירת השירות שאליו מחברים את האחסון]({{ '/assets/img/taba/railway-attach.jpg' | relative_url }})

</div>
</div>

<div class="two-columns">
<div markdown="1" class="column">

### ב. מחברים את התיקייה

בשדה **Volume mount path** הקלידו בדיוק `/data` ולחצו Enter. זהו שם תיקייה. הקוד יוסיף בעצמו את שם הקובץ `App.db`.

![הנתיב /data כפי שמקלידים אותו ב־Railway]({{ '/assets/img/taba/railway-mount.jpg' | relative_url }})

אם מוצג **Apply changes**, לחצו על **Details**. בדקו שבשורת **Mount Path** הערך החדש הוא `/data` ושהשירות הנכון מופיע למעלה. לחצו **Deploy Changes**. שם ה־Volume והאזור עשויים להיות שונים אצלכם.

</div>
<div markdown="1" class="column">

![ביקורת השינויים לפני פריסה עם התיקייה הקבועה]({{ '/assets/img/taba/railway-deploy.jpg' | relative_url }})

</div>
</div>

### ג. בודקים שהאתר עלה

<div class="two-columns">
<div markdown="1" class="column">

פתחו **Deployments** ובדקו את הפריסה האחרונה. אם היא נעצרה לפני חיבור התיקייה ולא התחילה פריסה חדשה, בחרו **Redeploy** בתפריט שלה. המתינו למצב **Active** ובדקו ב־**Deploy Logs** שהאתר מאזין בפורט `8080`. אם מופיע **View logs**, לחצו עליו ובחרו **Deploy Logs**.

</div>
<div markdown="1" class="column">

![השירות במצב Online עם האחסון המחובר]({{ '/assets/img/taba/railway-online.jpg' | relative_url }})

</div>
</div>

![פריסה מוצלחת מ־GitHub ומעבר ליומנים דרך View logs]({{ '/assets/img/taba/railway-crud.jpg' | relative_url }})

## 6. פותחים את האתר בטלפון

<div class="two-columns">
<div markdown="1" class="column">

פתחו את כרטיס השירות ובחרו **Settings → Networking → Public Networking → Generate Domain**. בחלון **Generate Service Domain** הקלידו בשדה **Target port** את המספר `8080` ולחצו שוב **Generate Domain**. אם כבר נוצרה כתובת, בדקו שהיא מפנה לפורט הזה. השתמשו ב[כתובת החינמית של Railway](https://docs.railway.com/networking/public-networking) שמסתיימת ב־`.up.railway.app`.

</div>
<div markdown="1" class="column">

![יצירת כתובת ציבורית באמצעות Generate Domain]({{ '/assets/img/taba/railway-network.jpg' | relative_url }})

![הזנת פורט היעד 8080 ואישור יצירת הכתובת]({{ '/assets/img/taba/railway-port.jpg' | relative_url }})

</div>
</div>

{: .box-warning}
לפני שיתוף הקישור בדקו גם את שם המתחם. אם הוא מכיל את שמכם המלא, שנו את החלק הניתן לעריכה לכינוי ניטרלי. אל תשתפו קישור ללוח הניהול.

1. ודאו שההרצה ב־Rider או ב־Visual Studio כבויה. פתחו בטלפון את כתובת ה־HTTPS שקיבלתם.
2. פתחו את רשימת המטפלים ב־`/Keepers`. חפשו את ״צוות המקלט״ משיעור 19. מדוע המטפל שיצרתם במחשב חסר?
3. לחצו על **הוספת מטפל**, הקלידו שם בדוי, למשל ״נוגה״, ולחצו על **שמירה**.
4. פתחו במחשב את אותה כתובת ציבורית. לחצו על **עריכה** ליד הרשומה שהוספתם ושנו את השם ל״נוגה מהצפון״. שמרו ורעננו בטלפון. מה השתנה?

![רשימת המטפלים אחרי עריכת השם באתר הציבורי]({{ '/assets/img/taba/railway-keeper.jpg' | relative_url }})

## 7. האם ה־Push הבא שומר על הנתונים?

שנו כותרת גלויה ב־`Pages/Index.cshtml` למשהו שקל לזהות בטלפון. שמרו ובצעו **Commit**. רעננו בטלפון. האם הכותרת השתנתה?

כעת בצעו **Push**. ב־**Deployments** חפשו פריסה חדשה עם הודעת ה־Commit שלכם. [הפריסה האוטומטית](https://docs.railway.com/deployments/github-autodeploys) מתחילה כששינוי מגיע לענף המחובר. כשהפריסה פעילה, רעננו **באותה כתובת** ופתחו שוב את רשימת המטפלים.

{: .box-success}
הכותרת השתנתה והשם ״נוגה מהצפון״ נשמר. הראיתם שהקוד התחלף ושהנתונים נשמרו.

לסיום, לחצו על **מחיקה** ליד המטפל שהוספתם, בחרו **אישור מחיקה** ורעננו במכשיר השני. בדקו שרק הרשומה שלכם נעלמה.

<details markdown="1"><summary>מה בודקים אם משהו השתבש?</summary>

| מה רואים? | מה בודקים? |
| ---: | ---: |
| המאגר חסר | חזרו ל־**Configure GitHub App**, בדקו את החשבון ואת בחירת המאגר ולחצו **Refresh**. השאירו את המאגר פרטי. |
| מופיעה הודעת `Railpack failed to prepare the build` | פתחו את הענף המחובר ב־GitHub. אם ליד קובץ ה־Solution רואים רק את תיקיית הפרויקט בלי `Dockerfile`, חזרו לשלב 2 ובצעו Commit ו־Push לקובץ שבשורש המאגר. |
| הבנייה נכשלה | פתחו **Build Logs**. השוו את הנתיב בשורת `RUN` לאותיות ולתיקיות ב־GitHub ובדקו שהקובץ נקרא `Dockerfile` בלי `.txt`. |
| האתר מחזיר `502` | בדקו ב־**Deploy Logs** שהיישום עלה, את שם ה־DLL ואת ההתאמה בין הפורט ביומן ל־**Target Port**. |
| אין טבלת מטפלים | בדקו שקובצי המיגרציות משיעור 19 הגיעו ל־GitHub ושחיבור ה־Volume קדם להרצת האתר. |
| המטפל שהוספנו נעלם אחרי הפריסה | בדקו שחזרתם לאותו שירות ולאותו Volume. אל תמחקו את התיקייה בניסיון לתקן את הבעיה. |
| לא הופיעה פריסה אחרי Push | השוו בין הענף ב־GitHub לענף ב־**Settings → Source** ובדקו שהפריסה האוטומטית מופעלת ושנותרה מכסת שימוש. |

</details>

<details markdown="1"><summary>איך חוזרים על בדיקת השמירה בלי לשנות קוד?</summary>

ב־**Deployments** פתחו את תפריט שלוש הנקודות של הפריסה המסומנת **Active**. בחרו **Redeploy** ואשרו. Railway תבנה מחדש את אותה גרסה. המתינו עד שהפריסה החדשה פעילה ורעננו את `/Keepers`. אם עדיין לא מחקתם את המטפל, בדקו ששמו נשמר.

</details>

<!-- lesson-next:start -->
[המשך: 22 — מחפשים ומסננים נתונים]({{ '/taba/22-filtering/' | relative_url }})
<!-- lesson-next:end -->
