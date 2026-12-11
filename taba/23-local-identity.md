---
layout: page
title: "23 — הרשמה וכניסה עם Microsoft Identity"
subtitle: חשבונות מקומיים לאחר CRUD; ללא תלות בחשבון Google או בהגדרות OAuth
lang: he
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 24
track: extension
published: true
companion_commit: 244fcb9eb927473b464314b49eee37651b9f10a9
companion_previous: 5558a52e9c7eda905a0d375f9b8dc6ab135d0df3
---

{: .box-note}
נוסיף הרשמה, כניסה ויציאה באמצעות Microsoft Identity. ניצור חשבון ונראה איך התפריט משתנה כשאנחנו מחוברים.

<!-- lesson-back:start -->
[הפרק הקודם: 22 — מחפשים ומסננים נתונים]({{ '/taba/22-filtering/' | relative_url }}){: data-sequence-nav="prev"} · [הפרק הבא: 24 — מרחיבים את פרופיל המשתמש]({{ '/taba/24-user-profile/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/244fcb9eb927473b464314b49eee37651b9f10a9) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/5558a52e9c7eda905a0d375f9b8dc6ab135d0df3...244fcb9eb927473b464314b49eee37651b9f10a9)
-->

## מה נלמד

- להבדיל בין אימות זהות להרשאה.
- להשתמש ב־UserManager וב־SignInManager.
- להכיר מסד חשבונות נפרד ותהליך כניסה מקומי.

## 1. שני תחומי נתונים

AppDbContext ממשיך לנהל חיות ומטפלים ב־App.db. AuthDbContext מנהל חשבונות ב־Accounts.db. מעכשיו מציינים `--context` בכל פקודת EF.

## 2. משתמשים בתשתית Identity

UserManager יוצר משתמש ושומר גיבוב סיסמה. SignInManager בודק סיסמה ומנהל עוגיית כניסה. לא כותבים אלגוריתם הצפנת סיסמאות ולא שומרים סיסמה בעצמנו. לתרגול המקומי אין דרישת אישור דוא״ל.

## 3. בודקים מצבים שונים

אחרי כניסה התפריט מציג את שם החשבון ואת כפתור היציאה. הכניסה מזהה את המשתמש; ההחלטה אילו רשומות מותר לו לערוך תתווסף בשיעור ההרשאות. יציאה מתבצעת ב־POST. כתובת ReturnUrl נבדקת כדי לא להפנות לאתר חיצוני.

### מתקינים את חבילות Identity

פתחו טרמינל בתיקיית הפרויקט שלכם, שבה נמצא קובץ ה־`.csproj`, והריצו משם את הפקודות.

```shell
dotnet add package Microsoft.AspNetCore.Identity.EntityFrameworkCore --version 10.0.10
dotnet add package Microsoft.AspNetCore.Identity.UI --version 10.0.10
```

## השינויים בקוד

{: .box-note}
בקטעי הקוד החליפו את `YourProject` בקידומת מרחב השמות של הפרויקט שלכם. תמצאו אותה לפני `.Pages` בשורת `namespace` שבקובץ `Pages/Index.cshtml.cs`.

### `Data/AuthDbContext.cs`

קובץ חדש. צרו את `Data/AuthDbContext.cs` והדביקו את התוכן הבא:

````csharp
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;

namespace YourProject.Data;

/// <summary>מסד החשבונות נפרד ממסד החיות, כדי להוסיף כניסה בלי לשכתב את הליבה.</summary>
public class AuthDbContext(DbContextOptions<AuthDbContext> options) : IdentityDbContext<IdentityUser>(options)
{
}
````

### `Program.cs`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
 using Microsoft.EntityFrameworkCore;
+using Microsoft.AspNetCore.Identity;
 using YourProject.Data;

 var builder = WebApplication.CreateBuilder(args);
 ⁞
 // נתיב יחסי מחושב תמיד מתיקיית הפרויקט, גם כשמריצים פקודה משורש המאגר.
 string databasePath = Path.Combine(builder.Environment.ContentRootPath, "App.db");
 builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlite($"Data Source={databasePath}"));
+
+string accountsPath = Path.Combine(builder.Environment.ContentRootPath, "Accounts.db");
+builder.Services.AddDbContext<AuthDbContext>(options => options.UseSqlite($"Data Source={accountsPath}"));
+builder.Services.AddDefaultIdentity<IdentityUser>(options =>
+{
+    // תרגול מקומי: אין דרישה לשליחת דוא"ל או לספק חיצוני.
+    options.SignIn.RequireConfirmedAccount = false;
+    options.User.RequireUniqueEmail = true;
+    options.Password.RequiredLength = 8;
+}).AddEntityFrameworkStores<AuthDbContext>();
+builder.Services.ConfigureApplicationCookie(options =>
+{
+    options.LoginPath = "/Account/Login";
+    options.AccessDeniedPath = "/Account/Denied";
+});

 var app = builder.Build();

 ⁞

 app.UseRouting();

+app.UseAuthentication();
 app.UseAuthorization();

 app.MapStaticAssets();
````

### יוצרים דפי Razor בתיקייה `Pages/Account`

לחצו לחיצה ימנית על `Pages` וצרו בתוכה תיקייה בשם `Account`. ב־Visual Studio בחרו **Add → New Folder**. `Account` תופיע **לצד** `Animals` ו־`Shared` בתוך `Pages`.

כך ייראה החלק הרלוונטי בעץ הפרויקט אחרי שתוסיפו את ארבעת הדפים.

```text
YourProject/
└── Pages/
    ├── Account/
    │   ├── Denied.cshtml
    │   ├── Denied.cshtml.cs
    │   ├── Login.cshtml
    │   ├── Login.cshtml.cs
    │   ├── Logout.cshtml
    │   ├── Logout.cshtml.cs
    │   ├── Register.cshtml
    │   └── Register.cshtml.cs
    ├── Animals/
    └── Shared/
```

בתיקייה `Account` צרו **Razor Page** נפרד לכל אחד מהשמות `Register`, `Login`, `Logout` ו־`Denied` [כמו בשיעור 8]({{ '/taba/08-pages-and-forms/' | relative_url }}#razor-page). לכל דף נוצרים יחד `.cshtml` ו־`.cshtml.cs`. התחילו בקובץ ה־C# של כל דף. בדף `Denied` נשאיר אותו כפי שנוצר.

### `Pages/Account/Register.cshtml.cs`

החליפו את תוכן הקובץ שנוצר בקוד הבא ושמרו.

````csharp
using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace YourProject.Pages.Account;

/// <summary>יוצר חשבון דרך Identity; לא שומר סיסמה בטבלת חיות או בקוד.</summary>
public class RegisterModel(UserManager<IdentityUser> users, SignInManager<IdentityUser> signIn) : PageModel
{
    [BindProperty, Required, EmailAddress]
    public string Email { get; set; } = "";
    [BindProperty, Required, DataType(DataType.Password)]
    public string Password { get; set; } = "";
    [BindProperty, Compare(nameof(Password), ErrorMessage = "הסיסמאות אינן זהות"), DataType(DataType.Password)]
    public string ConfirmPassword { get; set; } = "";

    public async Task<IActionResult> OnPostAsync()
    {
        if (!ModelState.IsValid) return Page();
        var user = new IdentityUser { UserName = Email, Email = Email };
        var result = await users.CreateAsync(user, Password);
        if (!result.Succeeded)
        {
            foreach (var error in result.Errors) ModelState.AddModelError("", error.Description);
            return Page();
        }
        await signIn.SignInAsync(user, isPersistent: false);
        return RedirectToPage("/Index");
    }
}
````

### `Pages/Account/Register.cshtml`

עברו לקובץ התצוגה של אותו דף והחליפו את תוכנו בקוד הבא.

````cshtml
@page
@model YourProject.Pages.Account.RegisterModel
@{ ViewData["Title"] = "הרשמה"; }
<h1>יוצרים חשבון</h1>
<p>בחרו סיסמה עם לפחות שמונה תווים, אות גדולה, אות קטנה, ספרה וסימן.</p>
<form method="post" class="card p-4 col-lg-6">
    <div asp-validation-summary="All" class="text-danger" role="alert"></div>
    <label asp-for="Email">דוא״ל</label><input asp-for="Email" class="form-control mb-3" autocomplete="username" dir="ltr" />
    <label asp-for="Password">סיסמה</label><input asp-for="Password" class="form-control mb-3" autocomplete="new-password" dir="ltr" />
    <label asp-for="ConfirmPassword">אימות סיסמה</label><input asp-for="ConfirmPassword" class="form-control mb-3" autocomplete="new-password" dir="ltr" />
    <button class="btn btn-primary">הרשמה</button>
</form>
````

### `Pages/Account/Login.cshtml.cs`

החליפו את תוכן הקובץ שנוצר בקוד הבא ושמרו.

````csharp
using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace YourProject.Pages.Account;

/// <summary>מאמת סיסמה באמצעות Identity ומאפשר רק חזרה לכתובת מקומית.</summary>
public class LoginModel(SignInManager<IdentityUser> signIn) : PageModel
{
    [BindProperty, Required, EmailAddress]
    public string Email { get; set; } = "";
    [BindProperty, Required, DataType(DataType.Password)]
    public string Password { get; set; } = "";
    [BindProperty(SupportsGet = true)]
    public string? ReturnUrl { get; set; }

    public async Task<IActionResult> OnPostAsync()
    {
        if (!ModelState.IsValid) return Page();
        var result = await signIn.PasswordSignInAsync(Email, Password, isPersistent: false, lockoutOnFailure: true);
        if (!result.Succeeded)
        {
            ModelState.AddModelError("", "הכניסה לא הצליחה. בדקו את הפרטים או נסו שוב מאוחר יותר.");
            return Page();
        }
        return LocalRedirect(Url.IsLocalUrl(ReturnUrl) ? ReturnUrl! : "/");
    }
}
````

### `Pages/Account/Login.cshtml`

עברו לקובץ התצוגה של אותו דף והחליפו את תוכנו בקוד הבא.

````cshtml
@page
@model YourProject.Pages.Account.LoginModel
@{ ViewData["Title"] = "כניסה"; }
<h1>טוב שחזרתם</h1>
<form method="post" class="card p-4 col-lg-6">
    <div asp-validation-summary="All" class="text-danger" role="alert"></div>
    <input asp-for="ReturnUrl" type="hidden" />
    <label asp-for="Email">דוא״ל</label><input asp-for="Email" class="form-control mb-3" autocomplete="username" dir="ltr" />
    <label asp-for="Password">סיסמה</label><input asp-for="Password" class="form-control mb-3" autocomplete="current-password" dir="ltr" />
    <button class="btn btn-primary">כניסה</button>
</form>
<a asp-page="Register">עדיין אין לכם חשבון?</a>
````

### `Pages/Account/Logout.cshtml.cs`

החליפו את תוכן הקובץ שנוצר בקוד הבא ושמרו.

````csharp
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;

namespace YourProject.Pages.Account;

/// <summary>יציאה מתבצעת באמצעות POST, לא באמצעות קישור GET.</summary>
public class LogoutModel(SignInManager<IdentityUser> signIn) : PageModel
{
    public IActionResult OnGet() => RedirectToPage("/Index");
    public async Task<IActionResult> OnPostAsync()
    {
        await signIn.SignOutAsync();
        return RedirectToPage("/Index");
    }
}
````

### `Pages/Account/Logout.cshtml`

עברו לקובץ התצוגה של אותו דף והחליפו את תוכנו בקוד הבא.

````cshtml
@page
@model YourProject.Pages.Account.LogoutModel
````

### `Pages/Account/Denied.cshtml`

בדף הזה מציגים הודעה קבועה. השאירו את `Denied.cshtml.cs` ואת השורות `@page` ו־`@model` כפי שנוצרו. החליפו את כל מה שמתחת לשתי השורות בקוד הבא.

````cshtml
@{ ViewData["Title"] = "אין הרשאה"; Response.StatusCode = 403; }
<h1>אין הרשאה לשינוי הזה</h1>
<p>אפשר לחזור לרשימה ולבחור רשומה שיצרתם בעצמכם.</p>
<a asp-page="/Animals/Index">חזרה לחיות</a>
````

### `Pages/Shared/_LoginPartial.cshtml`

זהו קטע תצוגה משותף (Partial View) שמשולב בתפריט. בתיקייה `Pages/Shared` צרו את `_LoginPartial.cshtml` כקובץ בודד, בלי `@page` ובלי קובץ C# נלווה. הדביקו בו את הקוד הבא.

````cshtml
@if (User.Identity?.IsAuthenticated == true)
{
    <span class="small">שלום, @User.Identity.Name</span>
    <form method="post" asp-page="/Account/Logout" class="m-0">
        <button class="btn btn-sm btn-outline-secondary">יציאה</button>
    </form>
}
else
{
    <a asp-page="/Account/Login">כניסה</a>
    <a asp-page="/Account/Register">הרשמה</a>
}
````

### `Pages/Shared/_Layout.cshtml`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
                             <a class="nav-link text-dark" asp-area="" asp-page="/Keepers/Index">מטפלים</a>
                         </li>
                     </ul>
+                    <div class="d-flex gap-2 align-items-center">
+                        <partial name="_LoginPartial" />
+                    </div>
                 </div>
             </div>
         </nav>
````

<!--
<details open markdown="1"><summary>קבצים חדשים שנוספו או נוצרו בשלב</summary>

אלה הקבצים החדשים שנוספו או נוצרו בשלב הזה. קובצי מיגרציה או תשתית שנוצרים בפקודה אין להעתיק ידנית.

- [RazorTaba/Migrations/Auth/20260905070549_InitialIdentity.Designer.cs](https://github.com/3strategy/razortaba/blob/244fcb9eb927473b464314b49eee37651b9f10a9/RazorTaba/Migrations/Auth/20260905070549_InitialIdentity.Designer.cs)
- [RazorTaba/Migrations/Auth/20260905070549_InitialIdentity.cs](https://github.com/3strategy/razortaba/blob/244fcb9eb927473b464314b49eee37651b9f10a9/RazorTaba/Migrations/Auth/20260905070549_InitialIdentity.cs)
- [RazorTaba/Migrations/Auth/AuthDbContextModelSnapshot.cs](https://github.com/3strategy/razortaba/blob/244fcb9eb927473b464314b49eee37651b9f10a9/RazorTaba/Migrations/Auth/AuthDbContextModelSnapshot.cs)
- [RazorTaba/RazorTaba.csproj](https://github.com/3strategy/razortaba/blob/244fcb9eb927473b464314b49eee37651b9f10a9/RazorTaba/RazorTaba.csproj)

</details>
-->

## יוצרים את מסד החשבונות

<div markdown="1" class="box-warning">

**עצרו את האתר ושמרו את הקוד.** ליצירת טבלאות הכניסה ב־`Accounts.db` בחרו ב־`AuthDbContext`. הריצו את הפקודות לפי הסדר בתיקיית הפרויקט שמכילה את קובץ ה־`.csproj`.

```shell
dotnet ef migrations add InitialIdentity --context AuthDbContext --output-dir Migrations/Auth
dotnet ef database update --context AuthDbContext
```

</div>

## מריצים ובודקים

ודאו שבתיקיית הפרויקט מופיעים `App.db` ו־`Accounts.db`, ואז הפעילו שוב את האתר.

1. הרשמה עם סיסמה תקינה מציגה משתמש בתפריט.
2. הרשמה עם סיסמה חלשה מציגה שגיאה.
3. יציאה ולאחריה כניסה עם הסיסמה עובדות.
4. סיסמה שגויה אינה מכניסה.
5. החיות הקיימות נשארו במסד היישום.

## משימה אישית ובדיקת הבנה

הסבירו איזה מסד מחזיק את שם החיה ואיזה את החשבון. הסבירו מדוע כניסה מוצלחת עדיין אינה הרשאה לערוך כל רשומה.

{: .box-success}
בסיום שינוי משמעותי: בדקו את ה־diff, בצעו Stage, כתבו הודעת commit שמתארת מה שיניתם, ובצעו Push. ודאו ב־GitHub שהשינוי הגיע. נדרשים לפחות 50 commits משמעותיים לאורך השנה, גם למי שעובד תמיד באותו מחשב נייד.

{: .box-note}
AI יכול לעזור להבין הודעת שגיאה ולנפות תקלה. אתם אחראים לכתוב, לבדוק ולהסביר את הקוד; אין להפעיל סוכן שיכתוב את הפרויקט.

<!-- lesson-next:start -->
---

## המשך

- [המשך: 24 — מרחיבים את פרופיל המשתמש]({{ '/taba/24-user-profile/' | relative_url }})
<!-- lesson-next:end -->
