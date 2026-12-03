---
layout: page
title: "פרק 8 מחרוזות"
subtitle: "string דומה למערך"
author: גיא סידס
tags: [מערך, מערכים,מחרוזת, מחרוזות, IndexOf, foreach]
mathjax: true
lang: he
---


מחלקת טיפוס הנתונים מחרוזת (String) כוללת בתכנית הלימודים, אך מוגבלת לפעולות הבאות בלבד: myString[ind], .Contains(value), .IndexOf(char), .Length
{: .box-note}

[הפרק הקודם — פרק 7 - פונקציות (המשך)]({{ '/cs2/Chapter7FullB/' | relative_url }}){: data-sequence-nav="prev"}

{: .box-success}
משחק פתיחה לתרגול אינדקסים במחרוזת: [מגדל האינדקסים]({{ '/interactive/Chapter8StringIndexInteractive' | relative_url }})

<details markdown="1"><summary>הערה למורים</summary>
נובע, שאין הכרח ללמד את הכלים הנוחים שראינו שהם שימושיים ליום יום להדפסות, ולהקנייה של פעולות בשרשרת על עצמים, אבל פחות רלוונטית בהמשך בעבודה עם פונקציות שמטפלות במערכים ובעצמים: .Replace(), .Substring(), .Split(","). תלמידים במקרים רבים גם ישכחו את אופן השימוש הנכון ולכן עדיף להקדיש כמה שפחות זמן לדברים האלו. 
{: .box-note}

לטעמי גם הבנה ההתנהגות של מחרוזת בהיבט של מצביעים לכתובות זכרון הפניות, הבנת המושג immutable הם מיותרים, במיוחד בשלב זה של הלמידה. עדיף להבין לעומק מהו מצביע לאובייקט כשעובדים עם מערכים, ואחר כך מחלקות.

למי שרוצה להתעמק בהבנה הנושא כבר בשלב זה, ניתן להיעזר [בפרוייקט שהכנתי כאן](https://github.com/3strategy/ConsApp4ObjectAddresses). לא נראה זאת בשיעור (למניעת בלבול מיותר). מומלץ לחזור לפרוייקט הזה לאחר לימוד עצמים (הדוגמא מכילה שני פרוייקטים - אחד לעצמים ואחד למחרוזות. יתכן שבהמשך אוסיף גרסה לשלמים)

</details>

## וכעת, השאלה היא מה נותר ללמד? {#id8strings}
כיוון שאנחנו לא בתחילת הלמידה - ניגע ישר בעצם העניין. מחרוזת היא טיפוס שדומה במקצת למערך בכך שניתן לגשת לתו לפי מיקום:

מחרוזת מתנהגת *לצורכי **קריאה** (שליפת נתון)* **כמו** מערך של תווים, ונראה זאת בדוגמא הפשוטה הבאה הממחישה את הנקודה
```csharp
string s = "Great";
Console.WriteLine(s[1]); // r ידפיס 
Console.WriteLine(s[5]); // Exception: index out of range  : שגיאת זמן ריצה
// האינדקס האחרון כאן הוא 4, כי האינדקס מתחיל מ-0

```

אולם מחרוזת אינה באמת מערך מפני שהיא **immutable**, כלומר, **לא ניתן לשנות אותה** - לכתוב בתוכה.

```csharp
s[1] = 'G'; // Property or indexr cannot be assigned to -- it is read only 

```

<details markdown="1"><summary>הגדרות קצרות: IndexOf / Contains / Substring / string.Join</summary>
- `IndexOf` - מחזירה את המיקום (אינדקס) הראשון של תו/מחרוזת בתוך המחרוזת; אם לא נמצא מחזירה -1.
- `Contains` - מחזירה `true` אם המחרוזת מכילה תו/מחרוזת; אחרת `false`.
- `Substring(start, length)` - מחזירה תת-מחרוזת החל ממיקום `start` ובאורך `length`.
- `string.Join(" ", arr)` - מחברת את איברי המערך עם רווחים ביניהם; מומלץ להימנע בשאלות בגרות (יכול להיות שלא יקבלו בבגרות).
</details>

**דוגמאות קצרות:**

שאלה: עבור כל מילה במערך, הדפס את מיקום האות 'a'.  
<details markdown="1"><summary>פתרון (הזדמנות טובה ללמוד foreach)</summary>
```csharp
string[] words = { "cat", "dog", "banana" };

foreach (string word in words)
{
    int index = word.IndexOf('a');
    Console.WriteLine(index);
}
```
</details>

שאלה: הדפס רק את המילים שמכילות את הרצף "car".  
<details markdown="1"><summary>פתרון (הזדמנות טובה ללמוד foreach)</summary>
```csharp
string[] words = { "car", "cartoon", "dog", "scar" };

foreach (string word in words)
{
    if (word.Contains("car"))
    {
        Console.WriteLine(word);
    }
}
```
</details>

שאלה: הדפס את שלושת התווים הראשונים מכל מילה (אם האורך מספיק).  
<details markdown="1"><summary>פתרון (הזדמנות טובה ללמוד foreach)</summary>
```csharp
string[] words = { "hello", "to", "world" };

foreach (string word in words)
{
    if (word.Length >= 3)
    {
        Console.WriteLine(word.Substring(0, 3));
    }
}
```
</details>

שאלה: חבר את כל המילים במערך למשפט עם רווחים.  
<details markdown="1"><summary>פתרון (הזדמנות טובה ללמוד foreach)</summary>
```csharp
string[] arr = { "I", "love", "C#" };
string result = "";

foreach (string word in arr)
{
    if (result != "")
    {
        result += " ";
    }
    result += word;
}

Console.WriteLine(result);
// אפשר גם: string.Join(" ", arr) אבל מומלץ להימנע (יכול להיות שלא יקבלו בבגרות)
```
</details>

**מיון לקסיקוגרפי:**

```csharp
string s1 = "Goat";
string s2 = "great";
string s3 = "car";
string s4 = "Car";

Console.WriteLine(s1.CompareTo(s2)); // -1 meaning s2 comes before
Console.WriteLine(s4.CompareTo(s2)); // -1 meaning car comes before
Console.WriteLine(s4.CompareTo(s3)); // 1 meaning Car comes after car
Console.WriteLine(s4.CompareTo(s4)); // 0 meaning same position
```

## תרגילים להתנסות


```csharp
st1 = "Take a fake pen";
n = st1.LastIndexOf("ake");
// n = ?

st1 = "Keep it simple";
st2 = "it";
n = st1.IndexOf(st2);   // n = ?

s1 = "Think about jumping";
s2 = s1.Remove(5,11);
// s2 = ?

st = "Dont say hello";
s1 = st.Substring(5, 8);
// s1 = ?

s1 = "You are OK";
s2 = "OK";
st = s1.Replace(s2, "awesome");
// st = ?

s1 = "Jish";
s2 = "beri";
st = s1.Insert(2, s2);
// st = ?
```

## השוואה בין Java ל-\#C

{: .table-heeh}

| פעולה | Java | C# | הערות חשובות |
|------|------|----|---------------|
| גישה לתו במיקום מסוים | `str.charAt(i)` | `str[i]` | ב-C# המחרוזת מתנהגת כמו מערך לקריאה בלבד |
| SubString | `str.substring(start, end)` | `str.Substring(start, length)` | Java: ‎end‎ לא כלול • C#: מציינים אורך |
| IndexOf | `str.indexOf("abc")` | `str.IndexOf("abc")` | מחזיר ‎-1‎ אם לא נמצא |
| IndexOf עם התחלה | `str.indexOf("a", fromIndex)` | `str.IndexOf("a", startIndex)` | חיפוש החל ממיקום נתון |
| אורך מחרוזת | `()str.length` | `str.Length` | ב-C# זהו property ולא פעולה |



## תרגול

[⬅ עִבְרוּ לתרגול 8.1 - מחרוזות](/cs2/Chapter8Ex8.1)




## סרטונים

[סרטוני פרק 8: מחרוזות](https://www.youtube.com/playlist?list=PLnVUJu2KuoA22PXymfu7FrV3hrYIinEb7){:target="_blank"}

[הפרק הבא — פרק 9 מערך חד ממדי]({{ '/cs2/Chapter9/' | relative_url }}){: data-sequence-nav="next"}
