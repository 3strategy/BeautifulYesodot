---
layout: page
title: "24 — מרחיבים את פרופיל המשתמש"
subtitle: שדות אישיים ועריכת פרופיל; הרחבה קטנה באמצעות Code First
lang: he
full-width: true
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 25
track: extension
published: true
companion_commit: c764eefcddcd4ac804fae73eb1ba835df63aeb2b
companion_previous: 244fcb9eb927473b464314b49eee37651b9f10a9
---

{: .box-note}
נוסיף לחשבון שלנו שם לתצוגה, עיר ותחביב. נבנה טופס לעריכת הפרופיל ונבדוק שהפרטים נשמרים גם אחרי יציאה וכניסה מחדש.

<!-- lesson-back:start -->
[הפרק הקודם: 23 — הרשמה וכניסה עם Microsoft Identity]({{ '/taba/23-local-identity/' | relative_url }}){: data-sequence-nav="prev"} · [הפרק הבא: 25 — מי רשאי לערוך? בעלות והרשאות]({{ '/taba/25-authorization/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/c764eefcddcd4ac804fae73eb1ba835df63aeb2b) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/244fcb9eb927473b464314b49eee37651b9f10a9...c764eefcddcd4ac804fae73eb1ba835df63aeb2b)
-->

## מה נלמד

- להרחיב מחלקה קיימת בתכונות.
- לעדכן פרופיל באמצעות UserManager.
- לבחור משתמש לפי הכניסה, ולא לפי מזהה שהגולש שולח.

## מוסיפים מעט מידע

AppUser יורשת מ־IdentityUser. מחליפים את הטיפוס באותם מקומות שבהם נרשמה תשתית Identity ומוסיפים מיגרציה למסד החשבונות בלבד. פרופיל קורא את המשתמש המחובר באמצעות GetUserAsync(User). אין שדה UserId בטופס. `[Authorize]` דורש כניסה לפני פתיחת הפרופיל.

TempData משמשת להודעת הצלחה אחרי הפניה; היא אינה המקום שבו הפרופיל נשמר. השדות נשמרים במסד דרך UpdateAsync.

## השינויים בקוד

{: .box-note}
בקטעי הקוד החליפו את `YourProject` בקידומת מרחב השמות של הפרויקט שלכם. תמצאו אותה לפני `.Pages` בשורת `namespace` שבקובץ `Pages/Index.cshtml.cs`.

### `Models/AppUser.cs`

קובץ חדש. צרו את `Models/AppUser.cs` והדביקו את התוכן הבא:

````csharp
using Microsoft.AspNetCore.Identity;

namespace YourProject.Models;

/// <summary>חשבון Identity עם תוספת קטנה של פרטי פרופיל.</summary>
public class AppUser : IdentityUser
{
    public string DisplayName { get; set; } = "";
    public string City { get; set; } = "";
    public bool LikesNature { get; set; }
}
````

### `Data/AuthDbContext.cs`

הוסיפו בראש הקובץ `using YourProject.Models;` והחליפו את `IdentityUser` ב־`AppUser` בתוך `IdentityDbContext`. כך מסד החשבונות מכיר את המחלקה שהרחבנו:

{% code_diff %}
+using YourProject.Models;
 using Microsoft.AspNetCore.Identity;
 using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
 using Microsoft.EntityFrameworkCore;

 namespace YourProject.Data;

 /// <summary>מסד החשבונות נפרד ממסד החיות, כדי להוסיף כניסה בלי לשכתב את הליבה.</summary>
-public class AuthDbContext(DbContextOptions<AuthDbContext> options) : IdentityDbContext<IdentityUser>(options)
+public class AuthDbContext(DbContextOptions<AuthDbContext> options) : IdentityDbContext<AppUser>(options)
 {
 }
{% endcode_diff %}

### `Program.cs`

הוסיפו בראש הקובץ `using YourProject.Models;`. בקריאה ל־`AddDefaultIdentity` החליפו רק את טיפוס המשתמש מ־`IdentityUser` ל־`AppUser`; הגדרות הכניסה נשארות כפי שהיו:

{% code_diff %}
+using YourProject.Models;
 using Microsoft.EntityFrameworkCore;
 using Microsoft.AspNetCore.Identity;
 using YourProject.Data;

 ⁞
 builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlite($"Data Source={databasePath}"));

 string accountsPath = Path.Combine(builder.Environment.ContentRootPath, "Accounts.db");
 builder.Services.AddDbContext<AuthDbContext>(options => options.UseSqlite($"Data Source={accountsPath}"));
-builder.Services.AddDefaultIdentity<IdentityUser>(options =>
+builder.Services.AddDefaultIdentity<AppUser>(options =>
 {
     // תרגול מקומי: אין דרישה לשליחת דוא"ל או לספק חיצוני.
     options.SignIn.RequireConfirmedAccount = false;
     options.User.RequireUniqueEmail = true;
{% endcode_diff %}

### `Pages/Account/Register.cshtml.cs`

הוסיפו בראש הקובץ `using YourProject.Models;` והחליפו את `IdentityUser` ב־`AppUser` בשלושת המקומות המודגשים: בשני המנהלים וביצירת המשתמש החדש. שמות המשתנים ושאר פעולת ההרשמה נשארים כפי שהיו:

{% code_diff %}
+using YourProject.Models;
 using System.ComponentModel.DataAnnotations;
 using Microsoft.AspNetCore.Identity;
 using Microsoft.AspNetCore.Mvc;
 using Microsoft.AspNetCore.Mvc.RazorPages;

 namespace YourProject.Pages.Account;

 /// <summary>יוצר חשבון דרך Identity; לא שומר סיסמה בטבלת חיות או בקוד.</summary>
-public class RegisterModel(UserManager<IdentityUser> users, SignInManager<IdentityUser> signIn) : PageModel
+public class RegisterModel(UserManager<AppUser> users, SignInManager<AppUser> signIn) : PageModel
 {
     [BindProperty, Required, EmailAddress]
     public string Email { get; set; } = "";
     [BindProperty, Required, DataType(DataType.Password)]
 ⁞

     public async Task<IActionResult> OnPostAsync()
     {
         if (!ModelState.IsValid) return Page();
-        var user = new IdentityUser { UserName = Email, Email = Email };
+        var user = new AppUser { UserName = Email, Email = Email };
         var result = await users.CreateAsync(user, Password);
         if (!result.Succeeded)
         {
             foreach (var error in result.Errors) ModelState.AddModelError("", error.Description);
{% endcode_diff %}

### `Pages/Account/Login.cshtml.cs`

הוסיפו בראש הקובץ `using YourProject.Models;` והחליפו את `IdentityUser` ב־`AppUser` בתוך `SignInManager`. שאר תהליך הכניסה נשאר כפי שהיה:

{% code_diff %}
+using YourProject.Models;
 using System.ComponentModel.DataAnnotations;
 using Microsoft.AspNetCore.Identity;
 using Microsoft.AspNetCore.Mvc;
 using Microsoft.AspNetCore.Mvc.RazorPages;

 namespace YourProject.Pages.Account;

 /// <summary>מאמת סיסמה באמצעות Identity ומאפשר רק חזרה לכתובת מקומית.</summary>
-public class LoginModel(SignInManager<IdentityUser> signIn) : PageModel
+public class LoginModel(SignInManager<AppUser> signIn) : PageModel
 {
     [BindProperty, Required, EmailAddress]
     public string Email { get; set; } = "";
     [BindProperty, Required, DataType(DataType.Password)]
{% endcode_diff %}

### `Pages/Account/Logout.cshtml.cs`

גם בקובץ היציאה הוסיפו `using YourProject.Models;` והחליפו את `IdentityUser` ב־`AppUser` בתוך `SignInManager`. פעולת היציאה עצמה נשארת כפי שהייתה:

{% code_diff %}
+using YourProject.Models;
 using Microsoft.AspNetCore.Identity;
 using Microsoft.AspNetCore.Mvc;
 using Microsoft.AspNetCore.Mvc.RazorPages;

 namespace YourProject.Pages.Account;

 /// <summary>יציאה מתבצעת באמצעות POST, לא באמצעות קישור GET.</summary>
-public class LogoutModel(SignInManager<IdentityUser> signIn) : PageModel
+public class LogoutModel(SignInManager<AppUser> signIn) : PageModel
 {
     public IActionResult OnGet() => RedirectToPage("/Index");
     public async Task<IActionResult> OnPostAsync()
     {
{% endcode_diff %}

### יוצרים דף Razor בתיקייה `Pages/Account`

בתיקייה `Account` צרו **Razor Page** בשם `Profile` [כמו בשיעור 8]({{ '/taba/08-pages-and-forms/' | relative_url }}#razor-page). פתחו קודם את `Profile.cshtml.cs` שנוצר עם הדף.

### `Pages/Account/Profile.cshtml.cs`

החליפו את תוכן הקובץ שנוצר בקוד הבא ושמרו.

````csharp
using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.RazorPages;
using YourProject.Models;

namespace YourProject.Pages.Account;

/// <summary>עריכת הפרופיל של המשתמש המחובר בלבד.</summary>
[Authorize]
public class ProfileModel(UserManager<AppUser> users) : PageModel
{
    [BindProperty, Required(ErrorMessage = "כתבו שם לתצוגה"), StringLength(60)]
    public string DisplayName { get; set; } = "";
    [BindProperty, StringLength(60)]
    public string? City { get; set; }
    [BindProperty]
    public bool LikesNature { get; set; }
    [TempData]
    public string? Message { get; set; }

    public async Task<IActionResult> OnGetAsync()
    {
        var user = await users.GetUserAsync(User);
        if (user is null) return Challenge();
        DisplayName = user.DisplayName;
        City = user.City;
        LikesNature = user.LikesNature;
        return Page();
    }

    public async Task<IActionResult> OnPostAsync()
    {
        if (!ModelState.IsValid) return Page();
        var user = await users.GetUserAsync(User);
        if (user is null) return Challenge();
        user.DisplayName = DisplayName;
        user.City = City ?? "";
        user.LikesNature = LikesNature;
        var result = await users.UpdateAsync(user);
        if (!result.Succeeded)
        {
            foreach (var error in result.Errors) ModelState.AddModelError("", error.Description);
            return Page();
        }
        Message = "הפרופיל נשמר";
        return RedirectToPage();
    }
}
````

### `Pages/Account/Profile.cshtml`

עברו לקובץ התצוגה של אותו דף והחליפו את תוכנו בקוד הבא.

````cshtml
@page
@model YourProject.Pages.Account.ProfileModel
@{ ViewData["Title"] = "הפרופיל שלי"; }
<h1>הפרופיל שלי</h1>
@if (Model.Message is not null) { <p class="alert alert-success">@Model.Message</p> }
<form method="post" class="card p-4 col-lg-6">
    <div asp-validation-summary="All" class="text-danger" role="alert"></div>
    <label asp-for="DisplayName">שם לתצוגה</label><input asp-for="DisplayName" class="form-control mb-3" />
    <label asp-for="City">עיר</label><input asp-for="City" class="form-control mb-3" />
    <label class="mb-3"><input asp-for="LikesNature" /> אוהבים טבע</label>
    <button class="btn btn-primary">שמירת פרופיל</button>
</form>
````

### `Pages/Shared/_LoginPartial.cshtml`

בקובץ הקיים בצעו את השינוי הבא. סימני `+` ו־`-` מציינים שינוי ואינם חלק מהקוד:

````diff
 @if (User.Identity?.IsAuthenticated == true)
 {
+    <a asp-page="/Account/Profile">הפרופיל שלי</a>
     <span class="small">שלום, @User.Identity.Name</span>
     <form method="post" asp-page="/Account/Logout" class="m-0">
         <button class="btn btn-sm btn-outline-secondary">יציאה</button>
     </form>
````

<!--
<details open markdown="1"><summary>קבצים חדשים שנוספו או נוצרו בשלב</summary>

אלה הקבצים החדשים שנוספו או נוצרו בשלב הזה. קובצי מיגרציה או תשתית שנוצרים בפקודה אין להעתיק ידנית.

- [RazorTaba/Migrations/Auth/20260905070601_ExtendProfile.Designer.cs](https://github.com/3strategy/razortaba/blob/c764eefcddcd4ac804fae73eb1ba835df63aeb2b/RazorTaba/Migrations/Auth/20260905070601_ExtendProfile.Designer.cs)
- [RazorTaba/Migrations/Auth/20260905070601_ExtendProfile.cs](https://github.com/3strategy/razortaba/blob/c764eefcddcd4ac804fae73eb1ba835df63aeb2b/RazorTaba/Migrations/Auth/20260905070601_ExtendProfile.cs)
- [RazorTaba/Migrations/Auth/AuthDbContextModelSnapshot.cs](https://github.com/3strategy/razortaba/blob/c764eefcddcd4ac804fae73eb1ba835df63aeb2b/RazorTaba/Migrations/Auth/AuthDbContextModelSnapshot.cs)

</details>
-->

## מעדכנים את מסד החשבונות

<div markdown="1" class="box-warning">

**עצרו את האתר ושמרו את הקוד.** שדות הפרופיל שייכים למסד החשבונות `Accounts.db`, ולכן נשתמש ב־`AuthDbContext`. הריצו את הפקודות לפי הסדר בתיקיית הפרויקט שמכילה את קובץ ה־`.csproj`.

```shell
dotnet ef migrations add ExtendProfile --context AuthDbContext --output-dir Migrations/Auth
dotnet ef database update --context AuthDbContext
```

</div>

## מריצים ובודקים

הפעילו שוב את האתר.

1. משתמש לא מחובר מופנה לכניסה בפתיחת הפרופיל.
2. שנו שם, עיר וסימון תחביב; צאו והיכנסו וודאו שנשמרו.
3. שם ריק אינו נשמר.
4. חשבון אחר אינו מקבל את פרטי הפרופיל הראשון.

## משימה אישית ובדיקת הבנה

התאימו את כותרת התחביב לנושא שלכם. הסבירו מדוע אין צורך לשאול בטופס איזה משתמש רוצים לערוך.

{: .box-success}
בסיום שינוי משמעותי: בדקו את ה־diff, בצעו Stage, כתבו הודעת commit שמתארת מה שיניתם, ובצעו Push. ודאו ב־GitHub שהשינוי הגיע. נדרשים לפחות 50 commits משמעותיים לאורך השנה, גם למי שעובד תמיד באותו מחשב נייד.

{: .box-note}
AI יכול לעזור להבין הודעת שגיאה ולנפות תקלה. אתם אחראים לכתוב, לבדוק ולהסביר את הקוד; אין להפעיל סוכן שיכתוב את הפרויקט.

<!-- lesson-next:start -->
---

## המשך

- [המשך: 25 — מי רשאי לערוך? בעלות והרשאות]({{ '/taba/25-authorization/' | relative_url }})
<!-- lesson-next:end -->
