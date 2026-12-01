---
layout: page
title: "קיצורים ב-VS"
subtitle: "טבלאות קיצורים"
tags: [קיצורים]
author: גיא סידס
lang: he
---

{: .box-note}
נכיר קיצורים ב־Visual Studio, נתקין קיצורים משלנו ונתרגל יצירה ועריכה של קוד בעזרת המקלדת.

<!-- lesson-back:start -->
[הקודם: עבודה במערכת ההגשות]({{ '/cs/Chapter1Hagashot/' | relative_url }}){: data-sequence-nav="prev"}
<!-- lesson-back:end -->

## קיצורים לפקודות נפוצות

{: .table-eh}

| קיצור        | פעולה                             |
|--------------|-----------------------------------|
| `cw`         | `Console.WriteLine`               |
| `if`         | בלוק תנאי `if`                    |
| `el`         | בלוק `else`                       |
| `fo`         | בלוק `for`                        |
| `forr`       | בלוק `for` מהסוף להתחלה          |
| `wh`         | בלוק `while`                      |
| `fore`       | בלוק `foreach`                    |
| `cr`         | ביצוע קלט. דורש snippet          |
| `ip`         | קולט מספר שלם. דורש snippet      |


{: .box-success}
כעת נוסיף קובץ קיצורים משלנו כדי ליעל את העבודה. 

## שילוב snippet שהוכן מראש
נוסיף כעת קובץ קיצורים שימושי. יש לעקוב אחר השלבים הבאים. הקובץ יוסיף את הקיצורים ip לביצוע קלט ו- `int.Parse`, את הקיצור  cr עבור `()Console.ReadLine` ואת הקיצור main לכתיבת הכותרת של תכנית ראשית.

1. [לחצו על הקישור להורדת קובץ קיצורים מעודכן](/cs/rl.snippet)
2. פתחו את **סייר הקבצים** ע"י הקלדת explorer בשורת החיפוש
3. דפדפו למסמכים ⟶ Visual Studio 18 ⟶ Code Snippets ⟶ Visual C# ⟶ My Code Snippets
4. שימו את הקובץ שם
5. [למחלקות - ניתן להוריד גם את הקובץ הבא ולשים באותה תיקייה](/cs/gs.snippet)
    
    documents\Visual Studio 18\Code Snippets\Visual C#\My Code Snippets
    
    או

    מסמכים\Visual Studio 18\Code Snippets\Visual C#\My Code Snippets
    
    או

    %USERPROFILE%\Documents\Visual Studio 18\Code Snippets\Visual C#\My Code Snippets

    או, שתכנסו באופן ידני מתוך המסמכים שלכם, לתתי התיקיות הרשומות כאן עד שתגיעו

4.העתיקו את הקובץ שהורדתם לתיקייה שנפתחה. במידת הצורך ניתן לפתוח עוד explorer

אם הקיצורים עובדים, הקלדת `ip ⟶⟶` תוסיף את הקוד הבא:
```csharp
Console.Write("Enter a number: ");
int num1 = int.Parse(Console.ReadLine());
```


## `gs` — שדה ופעולות Get / Set מלאות

{: .box-note .object-lab-note}
הקובץ [gs.snippet]({{ '/cs/gs.snippet' | relative_url }}) יוצר גופים מלאים עם סוגריים מסולסלים ו־`return`. אם מותקנת אצלכם גרסה שמייצרת `=>`, הורידו את הקובץ הזה והחליפו את גרסת `gs` הישנה בתיקיית הקיצורים. ב־**Tools → Code Snippets Manager** תוכלו לבדוק את המיקום שבו Visual Studio מחפש קיצורי C#.

1. מקמו את הסמן **בתוך מחלקה, מחוץ לכל פעולה**.
2. הקלידו `gs`, ואז לחצו **Tab פעמיים**.
3. השדה הראשון הוא הטיפוס: למשל `int`.
4. לחצו Tab והחליפו את שם השדה ל־`age`.
5. לחצו Tab והחליפו את סיומת שמות הפעולות ל־`Age`. יש להקליד את האות הגדולה בעצמכם.
6. לחצו Enter לסיום. שינוי שדה מסומן מעדכן את כל ההופעות המקושרות שלו.

```csharp
private int age;
public int GetAge()
{
    return age;
}
public void SetAge(int value)
{
    age = value;
}
```

ה־getter מחזיר את השדה; ה־setter מקבל ערך בפרמטר ומשנה את השדה, ללא ערך מוחזר. הכיתוב `gs` מזכיר גם **Get / Set** וגם את **Guy Siedes**, יוצר הקיצור.

{: .box-success .object-lab-note}
תרגלו את רצף המקשים ואת ההסבר של הקוד ב[תחנת gs במעבדת האובייקטים]({{ '/labs/object-lab/' | relative_url }}#gs). בהמשך המעבדה תכירו גם `propfull` לתכונה עם שדה מפורש ו־`prop` לתכונה אוטומטית.

## קיצורי מקשים (קיימים), לעריכת קוד

| קיצור מקשים     | פעולה                                      |
|------------------|--------------------------------------------|
| `Ctrl + K, C`      | הפוך לשורת הערה (comment)                |
| `Ctrl + K, U`     | הסר שורת הערה (uncomment)                |
| `/ + Ctrl`     | צור / בטל שורת הערה, תואם pycharm, inteliJ  |
| `Ctrl + K, D`     | יישור קוד (format/align)                  |
| `F12`             | קפיצה להגדרת משתנה/פונקציה              |
| `Ctrl + Z`        | ביטול פעולה (Undo)                        |
| `Ctrl + Y`        | חזרה על פעולה (Redo)                      |
| `Ctrl + D`        | שכפול שורה. (מצריך הגדרה ידנית)       |
| `. + Ctrl + Shift`        | זום אין. מגדיל טקסט       |
| `, + Ctrl + Shift`        | זום אאוט. מגדיל טקסט       |
| `גלגלת + Ctrl`        | זום אין/אוט       |

<!-- lesson-next:start -->
[הבא: תרגול 1.1: אלגוריתמים]({{ '/cs/Chapter1Ex1.1/' | relative_url }}){: data-sequence-nav="next"}
<!-- lesson-next:end -->
