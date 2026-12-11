---
layout: page
title: "26 — כניסה עם Google — הרחבת רשות"
subtitle: חיבור ספק כניסה חיצוני לאחר חשבונות מקומיים; הגדרות Console אינן תנאי להשלמת הפרויקט
lang: he
full-width: true
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 27
track: extension
published: true
companion_commit: bd465fe90d280abfd3242908fe3d39b12b306c5a
companion_previous: e5a7ef42c23879040e8c0d2398ecbc722a33ad36
---

{: .box-note}
נוסיף לאתר אפשרות להיכנס עם חשבון Google. נגדיר את החיבור, נוסיף כפתור כניסה ונבדוק את החזרה מ־Google לאתר שלנו.

<!-- lesson-back:start -->
[הפרק הקודם: 25 — מי רשאי לערוך? בעלות והרשאות]({{ '/taba/25-authorization/' | relative_url }}){: data-sequence-nav="prev"} · [הפרק הבא: 27 — מקום לשיעור נוסף]({{ '/taba/27-reserved/' | relative_url }}){: data-sequence-nav="next"}

במסך מגע אפשר להחליק ימינה לפרק הבא ושמאלה לפרק הקודם.
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/bd465fe90d280abfd3242908fe3d39b12b306c5a) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/e5a7ef42c23879040e8c0d2398ecbc722a33ad36...bd465fe90d280abfd3242908fe3d39b12b306c5a)
-->

## מה נלמד

- להבחין בין קוד לבין סוד מקומי.
- להתאים כתובת callback לשרת המקומי.
- להוסיף ספק כניסה בלי לשבור את המסלול הקיים.

## 1. מכינים ספק חיצוני

עקבו אחר [הוראות Microsoft להגדרת Google](https://learn.microsoft.com/en-us/aspnet/core/security/authentication/social/google-logins?view=aspnetcore-10.0). צרו פרויקט ב־Google Cloud, הגדירו מסך הסכמה ולקוח OAuth מסוג Web application. במצב בדיקה הוסיפו את חשבונות התרגול כמשתמשי בדיקה בהתאם להגדרות החשבון.

כתובת ההפניה המקומית לפרויקט הזה היא בדיוק `https://localhost:7186/signin-google`. לפני ההרצה פתחו `Properties/launchSettings.json`, מצאו את פרופיל `https` ושנו רק את `applicationUrl` שלו ל־`https://localhost:7186;http://localhost:5186`. הפעילו את פרופיל https; הפורט והפרוטוקול חייבים להתאים להגדרה אצל Google. את Client ID ואת Client secret שומרים ב־User Secrets המקומי, לעולם לא ב־Git או בצילום מסך להגשה.

## 2. מחברים את הכפתור

AddDefaultIdentity כבר מספקת דפי תשתית באזור Identity. הכפתור שולח POST ל־ExternalLogin המוכן; לא כותבים בעצמנו טיפול בטוקנים. במסלול כניסה ראשון ייתכן מסך אישור מובנה באנגלית. בלי שני ערכי ההגדרה הכפתור מוסתר והכניסה המקומית פועלת כרגיל.

## 3. בודקים כניסה וחזרה לאתר

הפעילו את האתר, לחצו על כפתור Google והשלימו את הכניסה עם חשבון הבדיקה שהגדרתם. לאחר החזרה לאתר בדקו שהחשבון מופיע בתפריט. צאו מהחשבון ונסו להיכנס שוב.

### פקודות השלב

פתחו טרמינל בתיקיית הפרויקט שלכם, שבה נמצא קובץ ה־`.csproj`, והריצו משם את הפקודות.

```shell
dotnet add package Microsoft.AspNetCore.Authentication.Google --version 10.0.10
dotnet user-secrets init
dotnet user-secrets set "Authentication:Google:ClientId" "YOUR-CLIENT-ID"
dotnet user-secrets set "Authentication:Google:ClientSecret" "YOUR-CLIENT-SECRET"
dotnet dev-certs https --trust
```

אחרי שינויי הקוד והגדרת `launchSettings.json`, הפעילו את האתר מאותה תיקייה.

```shell
dotnet run --launch-profile https
```

## השינויים בקוד

{: .box-note}
בקטעי הקוד החליפו את `YourProject` בקידומת מרחב השמות של הפרויקט שלכם. תמצאו אותה לפני `.Pages` בשורת `namespace` שבקובץ `Pages/Index.cshtml.cs`.

### `Program.cs`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
     options.LoginPath = "/Account/Login";
     options.AccessDeniedPath = "/Account/Denied";
 });

+// Google הוא תוספת בלבד: בלי הגדרות מקומיות, הכניסה הרגילה ממשיכה לעבוד.
+string? googleId = builder.Configuration["Authentication:Google:ClientId"];
+string? googleSecret = builder.Configuration["Authentication:Google:ClientSecret"];
+if (!string.IsNullOrWhiteSpace(googleId) && !string.IsNullOrWhiteSpace(googleSecret))
+{
+    builder.Services.AddAuthentication().AddGoogle(options =>
+    {
+        options.ClientId = googleId;
+        options.ClientSecret = googleSecret;
+    });
+}
+
 var app = builder.Build();
 if (!app.Environment.IsDevelopment())
 {
     app.UseExceptionHandler("/Error");
````

### קובץ ה־`.csproj` שלכם

הפקודה `dotnet add package` מוסיפה לקובץ את `PackageReference` של Google. הפקודה `dotnet user-secrets init` מוסיפה `UserSecretsId` ייחודי אם עדיין אין לפרויקט שלכם כזה. המזהה מקשר את הפרויקט לסודות שנשמרו במחשב שלכם.

### `Pages/Account/Login.cshtml.cs`

הוסיפו לבנאי של `LoginModel` את הפרמטר `IConfiguration configuration`, לצד `signIn` הקיים. בתוך המחלקה הוסיפו את `GoogleEnabled`, שבודק אם שני ערכי ההגדרה מולאו:

{% code_diff %}

 namespace YourProject.Pages.Account;

 /// <summary>מאמת סיסמה באמצעות Identity ומאפשר רק חזרה לכתובת מקומית.</summary>
-public class LoginModel(SignInManager<AppUser> signIn) : PageModel
+public class LoginModel(SignInManager<AppUser> signIn, IConfiguration configuration) : PageModel
 {
+    public bool GoogleEnabled =>
+        !string.IsNullOrWhiteSpace(configuration["Authentication:Google:ClientId"]) &&
+        !string.IsNullOrWhiteSpace(configuration["Authentication:Google:ClientSecret"]);
+
     [BindProperty, Required, EmailAddress]
     public string Email { get; set; } = "";
     [BindProperty, Required, DataType(DataType.Password)]
     public string Password { get; set; } = "";
{% endcode_diff %}

### `Pages/Account/Login.cshtml`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
     <label asp-for="Password">סיסמה</label><input asp-for="Password" class="form-control mb-3" autocomplete="current-password" dir="ltr" />
     <button class="btn btn-primary">כניסה</button>
 </form>
 <a asp-page="Register">עדיין אין לכם חשבון?</a>
+
+@if (Model.GoogleEnabled)
+{
+    <form asp-area="Identity" asp-page="/Account/ExternalLogin" asp-route-returnUrl="/" method="post" class="mt-4">
+        <button class="btn btn-outline-primary" name="provider" value="Google">כניסה עם Google</button>
+    </form>
+}
````

### `Areas/Identity/Pages/_ViewStart.cshtml`

בעץ הפרויקט צרו את התיקיות לפי הסדר. אם אחת מהן כבר קיימת במקום הנכון, פתחו אותה והמשיכו לתיקייה הבאה. ב־Visual Studio בוחרים **Add → New Folder** אחרי לחיצה ימנית על הפריט שבו רוצים ליצור את התיקייה.

1. לחצו על **שם הפרויקט** וצרו את `Areas` לצד `Pages` הקיימת.
2. בתוך `Areas` צרו את `Identity`.
3. בתוך `Identity` צרו תיקייה בשם `Pages`.

```text
YourProject/
├── Areas/
│   └── Identity/
│       └── Pages/
│           └── _ViewStart.cshtml
├── Pages/
│   └── Shared/
│       └── _Layout.cshtml
└── Program.cs
```

בתוך `Areas/Identity/Pages` צרו קובץ יחיד בשם `_ViewStart.cshtml` והדביקו בו את הקוד הבא.

````cshtml
@{
    Layout = "/Pages/Shared/_Layout.cshtml";
}
````

## מריצים ובודקים

1. ללא סודות: הכפתור אינו מוצג וכניסה מקומית עובדת.
2. לאחר הגדרה מקומית והפעלה מחדש: הכפתור מוצג.
3. בדקו שכתובת ההפניה ל־Google כוללת את callback המדויק.
4. עם חשבון בדיקה אמיתי: השלימו כניסה, יציאה וכניסה חוזרת.
5. ודאו ש־Git אינו כולל סודות.

## משימה אישית ובדיקת הבנה

תעדו אילו הגדרות נדרשות בכל מחשב, בלי לצלם או להדביק את הסוד. בדקו גם שהכניסה המקומית עדיין פועלת.

{: .box-success}
בסיום שינוי משמעותי: בדקו את ה־diff, בצעו Stage, כתבו הודעת commit שמתארת מה שיניתם, ובצעו Push. ודאו ב־GitHub שהשינוי הגיע. נדרשים לפחות 50 commits משמעותיים לאורך השנה, גם למי שעובד תמיד באותו מחשב נייד.

{: .box-note}
AI יכול לעזור להבין הודעת שגיאה ולנפות תקלה. אתם אחראים לכתוב, לבדוק ולהסביר את הקוד; אין להפעיל סוכן שיכתוב את הפרויקט.

<!-- teacher-notes:start
אימות הפיתוח כלל OAuth challenge עם ערכי דמה. כניסת Google מלאה לא נבדקה; נדרשת בדיקה עם חשבון ואישורים אמיתיים.
teacher-notes:end -->

<!-- lesson-next:start -->
---

## המשך

- [חזרה למפת הדרך]({{ '/taba/00-student-roadmap/' | relative_url }})

- [המשך: 27 — מקום לשיעור נוסף]({{ '/taba/27-reserved/' | relative_url }})
<!-- lesson-next:end -->
