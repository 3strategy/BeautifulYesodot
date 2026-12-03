---
layout: page
title: '14 — מעבדת האובייקטים'
lang: he
tags: [CSharp, Web, Taba]
sequence: 15
track: core
published: true
---

{: .box-note}
[פתחו את מעבדת האובייקטים]({{ '/labs/object-lab/' | relative_url }}). בחמש תחנות תחקרו מה משתנה כששתי הפניות מצביעות על אותה חיה, איך קוראים ומשנים את הגיל שלה ומתי השינוי נשמר במסד הנתונים.

<!-- lesson-back:start -->
[הפרק הקודם: 13 — מכרטיס HTML לאובייקט Animal]({{ '/taba/13-animal-model/' | relative_url }}){: data-sequence-nav="prev"} · [הפרק הבא: 15 — הנתונים נשמרים עם EF Core ו־SQLite]({{ '/taba/15-ef-sqlite/' | relative_url }}){: data-sequence-nav="next"}

במסך מגע אפשר להחליק ימינה לפרק הבא ושמאלה לפרק הקודם.
<!-- lesson-back:end -->

## תחנות המעבדה

1. [עצמים והפניות]({{ '/labs/object-lab/' | relative_url }}#objects) — נבאו אילו הפניות יציגו גיל חדש אחרי קריאה ל־`SetAge`, ואז בדקו.
2. [פעולות Get ו־Set]({{ '/labs/object-lab/' | relative_url }}#gs) — השלימו את הפעולות בעצמכם ואז תרגלו את הקיצור `gs`.
3. [תכונות]({{ '/labs/object-lab/' | relative_url }}#properties) — נסו להזין גיל שלילי ובדקו איך תנאי בתוך `set` משפיע על הערך שנשמר.
4. [שמירה במסד נתונים]({{ '/labs/object-lab/' | relative_url }}#ef) — שנו שם של חיה ובדקו מתי השם החדש מופיע בטבלת החיות.
5. [קשרים בין עצמים]({{ '/labs/object-lab/' | relative_url }}#navigation) — בדקו מה נטען כשמבקשים חיה יחד עם המטפל שלה בעזרת `Include`.

בסיום התחנות עברו ל[תרגיל המסכם]({{ '/labs/object-lab/' | relative_url }}#transfer) וכתבו בעצמכם מחלקה עם שדה אנרגיה.

<!-- lesson-next:start -->
[המשך: 15 — הנתונים נשמרים עם EF Core ו־SQLite]({{ '/taba/15-ef-sqlite/' | relative_url }})
<!-- lesson-next:end -->
