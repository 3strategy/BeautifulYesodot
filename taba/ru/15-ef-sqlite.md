---
layout: page
title: "15 — Сохраняем данные с помощью EF Core и SQLite"
subtitle: "От класса к таблице. Как сохранить данные о животных после перезапуска"
lang: ru
language: ru
translation_of: /taba/15-ef-sqlite/
tags:
- CSharp
- HTML
- Web
- Taba
sequence: 16
track: core
published: true
companion_commit: b5f18f08235b92724f86fba55cff23d9749b2818
companion_previous: fa36fed1fc7b6642eae874a816cf782b2577e68f
---

{: .box-note}
Свяжите класс `Animal` с базой данных SQLite с помощью EF Core. Создайте таблицу и покажите на сайте записи из неё.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<!-- lesson-back:start -->
[Предыдущий урок: 14 — Лаборатория объектов (на иврите)]({{ '/taba/14-reserved/' | relative_url }}){: data-sequence-nav="prev"} · [Следующий урок: 16 — Добавляем животное и проверяем ввод]({{ '/taba/ru/16-create-validation/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-back:end -->

{% include lesson-player.html id="taba/ef" lang=page.lang %}

<!--
[קוד השלב](https://github.com/3strategy/razortaba/tree/b5f18f08235b92724f86fba55cff23d9749b2818) · [השינוי מהשלב הקודם](https://github.com/3strategy/razortaba/compare/fa36fed1fc7b6642eae874a816cf782b2577e68f...b5f18f08235b92724f86fba55cff23d9749b2818)
-->

## Чему вы научитесь

- Объяснять, как в таблице хранятся данные о животных и как создать таблицу с помощью миграции.
- Создавать базу данных без установки SQL-сервера.
- Читать записи и отличать пустой список от ошибки.

## Как в базе хранятся данные о животных?

База данных сохраняет информацию даже после остановки сайта. Представьте таблицу `Animals` как лист электронной таблицы. Каждая строка описывает одно животное и называется **записью**. В каждом **столбце** хранится один вид данных, например имя, описание или путь к картинке. SQLite хранит нашу базу в файле `App.db`.

## Что такое миграция?
{: #what-is-a-migration}

Структура базы данных, или **схема**, определяет, какие в ней есть таблицы и столбцы. **Миграция** — это файл с кодом, который описывает, как изменить структуру базы. Наша первая миграция `InitialAnimals` создаёт таблицу `Animals` и её столбцы. Сначала таблица будет пустой. На следующем уроке вы добавите строки через форму.

Изменения схемы могут затронуть сохранённые данные. Например, при удалении столбца исчезают все его значения.

## Как код читает записи?

Класс `Animal` описывает одну запись. `AppDbContext` связывает код с базой через EF Core. На странице `db.Animals` — это `DbSet`, через который можно читать записи таблицы `Animals`. Благодаря `await` страница ждёт завершения чтения перед выводом результата. Проследите путь данных от строки, где они читаются, до цикла на странице.

## Настраиваем проект по шагам

{: .box-note .object-lab-note}
Перед началом откройте [упражнение по сохранению в лаборатории объектов (на иврите)]({{ '/labs/object-lab/' | relative_url }}#ef). Создайте таблицу, измените объект и проверьте, на каком шаге изменится запись в базе.

### Открываем окно команд

В **Visual Studio** выберите **Tools → NuGet Package Manager → Package Manager Console**.

![Открытие Package Manager Console из меню Tools в Visual Studio]({{ '/assets/img/taba/visual-studio-package-manager-console.png' | relative_url }})

Приглашение `PM>` означает, что консоль готова. Введите после него только саму команду и нажмите **Enter**.

В **Rider** выберите **View → Tool Windows → Terminal**. Вводите команды в открывшемся окне и после каждой нажимайте **Enter**.

![Значок Terminal внизу левой панели Rider и сочетание Alt+F12]({{ '/assets/img/taba/rider-terminal-shortcut.png' | relative_url }})

Можно также нажать значок **Terminal** внизу левой панели или воспользоваться сочетанием **Alt+F12** в Windows.

### Находим папку проекта

1. Введите `dir` в Windows или `ls` на Mac (строчные латинские L и S). Нажмите **Enter**, чтобы увидеть файлы и папки в текущей папке.
2. Найдите файл с расширением `.csproj`, например `RazorPractice.csproj`. Если он есть, вы уже в папке проекта. Переходите к установке пакетов.
3. Если видны файл решения (`.sln` или `.slnx`) и папка проекта, а файла `.csproj` нет, вы в папке решения. В нашем примере обе папки называются `RazorPractice`. Чтобы войти во внутреннюю, введите `cd RazorPractice` и нажмите **Enter**. Команда `cd` означает *change directory* (сменить папку). После пробела напишите имя папки из списка. Если в имени есть пробелы, заключите его в кавычки, например `cd "My Project"`.
4. Снова выведите список файлов, как в шаге 1. Проверьте, что рядом с `Program.cs` есть файл `.csproj`.

### Устанавливаем пакеты NuGet в папке проекта

Выполняйте по одной строке. Дождитесь завершения каждой команды, прежде чем вводить следующую.

```shell
dotnet add package Microsoft.EntityFrameworkCore.Sqlite --version 10.0.10
dotnet add package Microsoft.EntityFrameworkCore.Design --version 10.0.10
dotnet add package SQLitePCLRaw.bundle_e_sqlite3 --version 3.0.5
```

### Устанавливаем инструмент EF в корне репозитория

Установите инструмент в папке, где находится `.git`. Чтобы увидеть скрытые папки, введите `dir -Force` в Windows или `ls -a` на Mac. Если видите `.git`, оставайтесь здесь. Если вы перешли во внутреннюю папку проекта из примера, введите `cd ..` и нажмите **Enter**, чтобы вернуться в папку решения. Две точки обозначают родительскую папку, на уровень выше. Снова покажите скрытые папки и найдите `.git`.

Выполните обе команды один раз. Включите созданный файл `.config/dotnet-tools.json` в коммит.

```shell
dotnet new tool-manifest --output .config
dotnet tool install dotnet-ef --version 10.0.10
```

## Изменения в коде

{: .box-note}
Замените `YourProject` в примерах на начало пространства имён своего проекта. Оно стоит перед `.Pages` в строке `namespace` файла `Pages/Index.cshtml.cs`.

### Где создать папку `Data`?

Щёлкните правой кнопкой мыши по **имени проекта** и создайте папку `Data`. В Visual Studio выберите **Add → New Folder**. Папка должна появиться **на одном уровне** с `Models` и `Pages`.

После добавления класса на следующем шаге эта часть дерева проекта будет выглядеть так.

```text
YourProject/
├── Data/
│   └── AppDbContext.cs
├── Models/
│   └── Animal.cs
├── Pages/
│   └── Animals/
│       └── Index.cshtml.cs
└── Program.cs
```

### Создаём класс C# в папке `Data`

Щёлкните правой кнопкой мыши по `Data`, выберите **Add → Class** и назовите класс `AppDbContext`. Откройте созданный файл `Data/AppDbContext.cs` и замените его содержимое следующим кодом.

````csharp
using Microsoft.EntityFrameworkCore;
using YourProject.Models;

namespace YourProject.Data;

/// <summary>החיבור בין אובייקטי האתר לבין טבלאות מסד הנתונים.</summary>
public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<Animal> Animals => Set<Animal>();
}
````

### `Program.cs`

Внесите изменения в существующий файл. При копировании кода пропускайте знаки `+` и `-` в начале строк.

````diff
+using Microsoft.EntityFrameworkCore;
+using YourProject.Data;
+
 var builder = WebApplication.CreateBuilder(args);

 // Add services to the container.
 builder.Services.AddRazorPages();
 builder.Services.AddSingleton<YourProject.Services.MarkdownRenderer>();
+
+// נתיב יחסי מחושב תמיד מתיקיית הפרויקט, גם כשמריצים פקודה משורש המאגר.
+string databasePath = Path.Combine(builder.Environment.ContentRootPath, "App.db");
+builder.Services.AddDbContext<AppDbContext>(options => options.UseSqlite($"Data Source={databasePath}"));

 var app = builder.Build();

````

### `Pages/Animals/Index.cshtml.cs`

Внесите изменения в существующий файл. При копировании кода пропускайте знаки `+` и `-` в начале строк.

````diff
 using Microsoft.AspNetCore.Mvc.RazorPages;
+using Microsoft.EntityFrameworkCore;
+using YourProject.Data;
 using YourProject.Models;

 namespace YourProject.Pages.Animals;

-/// <summary>מציג כרטיסים מתוך אובייקטים של Animal.</summary>
-public class IndexModel : PageModel
+/// <summary>קורא חיות מהמסד בלי לשנות אותן.</summary>
+public class IndexModel(AppDbContext db) : PageModel
 {
     public List<Animal> Animals { get; private set; } = new();

-    /// <summary>יוצר רשימה של חיות לדוגמה בכל בקשה, ללא שמירה.</summary>
-    public void OnGet()
+    /// <summary>טוען את הרשומות לפי שם לצורך תצוגה.</summary>
+    public async Task OnGetAsync()
     {
-        Animals = new List<Animal>
-        {
-            new Animal { Id = 1, Name = "נורי", Description = "שועל סקרן שאוהב ללמוד." },
-            new Animal { Id = 2, Name = "לונה", Description = "שועלה שאוהבת לטייל בלילה." },
-            new Animal { Id = 3, Name = "פז", Description = "שועל שאוהב לשחק בעלים." }
-        };
+        Animals = await db.Animals.AsNoTracking().OrderBy(a => a.Name).ToListAsync();
     }
 }
````

### `Models/Animal.cs`

Внесите изменения в существующий файл. При копировании кода пропускайте знаки `+` и `-` в начале строк.

````diff
 namespace YourProject.Models;

-/// <summary>חיה אחת באתר. בשלב זה האובייקטים קיימים רק בזיכרון.</summary>
+/// <summary>חיה אחת באתר, הנשמרת כרשומה בטבלת Animals.</summary>
 public class Animal
 {
     public int Id { get; set; }
     public string Name { get; set; } = "";
````

<!--
<details open markdown="1"><summary>קבצים חדשים שנוספו או נוצרו בשלב</summary>

אלה הקבצים החדשים שנוספו או נוצרו בשלב הזה. קובצי מיגרציה או תשתית שנוצרים בפקודה אין להעתיק ידנית.

- [RazorTaba/Migrations/20260905065453_InitialAnimals.Designer.cs](https://github.com/3strategy/razortaba/blob/b5f18f08235b92724f86fba55cff23d9749b2818/RazorTaba/Migrations/20260905065453_InitialAnimals.Designer.cs)
- [RazorTaba/Migrations/20260905065453_InitialAnimals.cs](https://github.com/3strategy/razortaba/blob/b5f18f08235b92724f86fba55cff23d9749b2818/RazorTaba/Migrations/20260905065453_InitialAnimals.cs)
- [RazorTaba/Migrations/AppDbContextModelSnapshot.cs](https://github.com/3strategy/razortaba/blob/b5f18f08235b92724f86fba55cff23d9749b2818/RazorTaba/Migrations/AppDbContextModelSnapshot.cs)
- [RazorTaba/RazorTaba.csproj](https://github.com/3strategy/razortaba/blob/b5f18f08235b92724f86fba55cff23d9749b2818/RazorTaba/RazorTaba.csproj)
- [dotnet-tools.json](https://github.com/3strategy/razortaba/blob/b5f18f08235b92724f86fba55cff23d9749b2818/dotnet-tools.json)

</details>
-->

## Создаём миграцию и обновляем базу данных

<div markdown="1" class="box-note">

Откройте `.gitignore` в корне репозитория рядом с файлом решения. Добавьте в конец две отмеченные строки без знаков `+` и сохраните файл.

```diff
+*.db
+*.db-*
```

</div>

<div markdown="1" class="box-warning">

Перед выполнением команд миграции остановите сайт кнопкой **Stop** в редакторе. Если вы запустили его в терминале, нажмите там `Ctrl+C`. Работающий сайт может заблокировать файл, который EF нужно пересобрать.

Сохраните код, вернитесь в окно команд и введите `dir` в Windows или `ls` на Mac. Если вы всё ещё в папке решения, снова перейдите в папку проекта (в примере `cd RazorPractice`). Выведите список файлов, убедитесь, что видите файл `.csproj`, и выполните следующие команды.

Выполняйте команды по очереди. Первая создаёт миграцию на основе вашей модели. Вторая применяет к локальной базе все ожидающие миграции.

Если вы получили файлы миграции на другом компьютере через Pull, сначала выполните `dotnet tool restore` в корне репозитория. Вернитесь в папку проекта и выполните только вторую команду, чтобы обновить локальную базу `App.db`.

```shell
dotnet ef migrations add InitialAnimals
dotnet ef database update
```

</div>

{: .box-note}
Первая команда создаёт в папке `Migrations` два файла. Их имена начинаются с даты и времени и заканчиваются на `_InitialAnimals.cs` и `_InitialAnimals.Designer.cs`. У вас будут свои дата и время. Сохраните имена и идентификатор миграции, которые создал EF. Файл `AppDbContextModelSnapshot.cs` описывает текущее состояние модели.

Когда вторая команда создаст базу данных, найдите `App.db` рядом с `Program.cs` в папке проекта. Пока сайт работает, рядом могут появиться `App.db-shm` и `App.db-wal`. Все три файла относятся к локальной базе.

## Запускаем и проверяем

1. Убедитесь, что база обновилась без ошибок, и запустите сайт.
2. Откройте `/Animals`. Должно появиться сообщение о пустом списке без ошибки сервера.
3. Убедитесь, что `App.db`, `App.db-shm` и `App.db-wal` не отображаются в окне **Commit** в Rider или **Git Changes** в Visual Studio.
4. Включите в коммит файлы C# из `Migrations`, а также `.config/dotnet-tools.json` и `.gitignore`.

## Самостоятельная работа и проверка понимания

Покажите на диаграмме Mermaid путь от класса к таблице и странице. Объясните, какие файлы попадают в Git, а какие создаются на каждом компьютере отдельно.

{: .box-success}
После каждого значимого изменения просмотрите diff, добавьте файлы в Stage, напишите понятное сообщение коммита и выполните Push. Проверьте результат на GitHub. За год нужно сделать минимум 50 содержательных коммитов, даже если вы всегда работаете на одном ноутбуке.

{: .box-note}
ИИ может помочь разобраться в сообщении об ошибке и найти причину сбоя. Вы сами пишете, проверяете и объясняете свой код. Не поручайте агенту написание проекта.

<!-- teacher-notes:start
class_periods: 4
teacher-notes:end -->

<!-- lesson-next:start -->
---

## Дальше

- [Дальше: 16 — Добавляем животное и проверяем ввод]({{ '/taba/ru/16-create-validation/' | relative_url }})
<!-- lesson-next:end -->
