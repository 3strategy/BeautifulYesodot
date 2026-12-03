---
layout: page
title: Экзамен 2020 — гостиница и комнаты
share-description: שאלון אינטראקטיבי על Room ו-Hostel מבגרות קיץ תש"ף שאלה 3, עם PDF ותרגול על מערך עצמים, הזמנת חדרים והכנסה לפי קומות.
full-width: true
mathjax: true
lang: ru
translation_of: /interactive/02questionnaire2020.6q3/
---

<!-- interactive -->

{: .box-note}
Этот тест основан на экзамене "Summer 2020" вопрос 3 ("Room / Hostel"), но он разработан в основном для практики
Массив объектов, например, вызовы типа `allRooms[i].Income()` и преобразование количества комнат в соответствующий номер этажа в массиве результатов.

Предположения:
- `roomType == 1` означает одноместный номер, `roomType == 2` означает двухместный номер
- `nightsReserved == 0` означает, что номер свободен
- У каждой свойство есть методы `Get` и `Set`
- Внутри `FloorIncome()` необходимо использовать метод `Income()` из раздела A

Вопросы 1 и 2 фокусируются на разделе A: `Income()`.
Вопросы 3-6 фокусируются на разделе (1): `OrderRoom(...)`.
Вопросы 7-9 касаются раздела (2): `FloorIncome()`.
Вопрос 10 обобщает всю картину.

```csharp
public class Room
{
    private int roomNum;
    private int roomType;        // 1 = single, 2 = double
    private int nightsReserved;  // 0 means free
}

public class Hostel
{
    private Room[] allRooms;     // size 200
}
```

<div id="quiz-header-root"></div>
<div id="quiz-root"></div>

<!-- In the site's RTL layout, the first column renders on the right and the second on the left. -->
<div class="two-columns questionnaire-source-layout">
  <div markdown="1" class="column">
<div id="quiz-main-root"></div>
  </div>

  <div markdown="1" class="column">

{: .box-note}
Источник вопроса:
[PDF]({{ '/bagruyot/2020.6.381/q3.pdf' | relative_url }}#page=1)

<object
  class="questionnaire-source-viewer"
  data="{{ '/bagruyot/2020.6.381/q3.pdf' | relative_url }}#page=1"
  type="application/pdf"
  aria-label="Вопрос 3, экзамен "Летняя сессия 2020", 2020":
  <p>
    Если PDF не загружен на странице, откройте...
    <a href="{{ '/bagruyot/2020.6.381/q3.pdf' | relative_url }}#page=1">q3.pdf</a>.
  </p>
</object>

  </div>
</div>

<script crossorigin src="https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js"></script>
<script crossorigin src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.5/babel.min.js"></script>

<script>
window.QUIZ_QUESTIONS = [
  {
    id: 1,
    title: "Вопрос 1: Реализация `Income()`",
    promptHe: "Какой метод подходит для вычисления дохода из комнаты?",
    codeLang: "csharp",
    code: `public int Income()
{
    ...
}`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`if (GetRoomType() == 1) return GetNightsReserved() * 100; else return GetNightsReserved() * 50;`" },
      { key: "B", text: "`if (GetRoomType() == 1) return 50; else return 100;`" },
      { key: "C", text: "`return GetRoomNum() * GetNightsReserved();`" },
      { key: "D", text: "`return GetRoomType() * GetNightsReserved();`" },
    ],
    correctKey: "A",
    explanationHe: "Стоимость рассчитывается как количество ночей, умноженное на цену за ночь. Одноместный номер стоит 100 шекелей за ночь, а двухместный - 50 шекелей за ночь.",
    tags: ["Income", "Room", "pricing"],
  },
  {
    id: 2,
    title: "Вопрос 2: Какое значение возвращает метод?",
    promptHe: "У комнаты есть `roomNum = 231`, `roomType = 2`, `nightsReserved = 4`. Что вернет вызов `room.Income()`?",
    codeLang: "csharp",
    code: `roomType = 2
nightsReserved = 4

room.Income()`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`4`" },
      { key: "B", text: "`50`" },
      { key: "C", text: "`200`" },
      { key: "D", text: "`400`" },
    ],
    correctKey: "C",
    explanationHe: "Это двухместная комната, поэтому цена за ночь составляет 50. Четыре ночи дают `4 * 50 = 200`.",
    tags: ["Income", "calculation", "double room"],
  },
  {
    id: 3,
    title: "Вопрос 3: Правильное условие в `OrderRoom`",
    promptHe: "Какой критерий выбирает комната, если она должна быть и того типа, который требуется, и свободной?",
    codeLang: "csharp",
    code: `for (int i = 0; i < allRooms.Length; i++)
{
    Room room = allRooms[i];
    if ( ____ )
    {
        ...
    }
}`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`room.GetRoomType() == type && room.GetNightsReserved() == 0`" },
      { key: "B", text: "`room.GetRoomType() == nights && room.GetNightsReserved() == type`" },
      { key: "C", text: "`room.Income() == 0 && room.GetRoomNum() == type`" },
      { key: "D", text: "`room.GetRoomType() == type || room.GetNightsReserved() == 0`" },
    ],
    correctKey: "A",
    explanationHe: "Необходимо проверить два условия одновременно: и то, что место (room) является того типа, который был запрошен, и то, что оно свободно. Поэтому нужно использовать `&&`, а не `||`.",
    tags: ["OrderRoom", "condition", "array of objects"],
  },
  {
    id: 4,
    title: "Вопрос 4: Что делать, когда мы нашли подходящую комнату?",
    promptHe: "Метод должен обновить количество ночей и вернуть номер комнаты. Какой вариант правильный?",
    codeLang: "csharp",
    code: `if (room.GetRoomType() == type && room.GetNightsReserved() == 0)
{
    ____
}`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`room.SetNightsReserved(nights); return room.GetRoomNum();`" },
      { key: "B", text: "`return room.Income();`" },
      { key: "C", text: "`return i;`" },
      { key: "D", text: "`room.SetNightsReserved(0); return nights;`" },
    ],
    correctKey: "A",
    explanationHe: "Согласно вопросу, когда мы нашли подходящую комнату, нам нужно сохранить в ней количество запрошенных ночей, а затем вернуть сам номер комнаты.",
    tags: ["OrderRoom", "setter", "return value"],
  },
  {
    id: 5,
    title: "Вопрос 5: Где писать `return -1`?",
    promptHe: "Массив не отсортирован. Когда возвращать `-1`?",
    codeLang: "csharp",
    code: `public int OrderRoom(int type, int nights)
{
    for (int i = 0; i < allRooms.Length; i++)
    {
        ...
    }

    ____
}`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Немедленно, если `allRooms[0]` не соответствует" },
      { key: "B", text: "В конце каждой итерации цикла" },
      { key: "C", text: "Только после того, как мы прошли по всему массиву и не нашли ни одного подходящего помещения" },
      { key: "D", text: "Вместо `return room.GetRoomNum()`" },
    ],
    correctKey: "C",
    explanationHe: "Поскольку комнаты не упорядочены, подходящая комната может появиться в любом месте массива. Поэтому возвращается `-1` только после того, как поиск завершен.",
    tags: ["OrderRoom", "search", "not sorted"],
  },
  {
    id: 6,
    title: "Вопрос 6: Первый элемент массива, а не самый маленький элемент",
    promptHe: "Что произойдет при вызове `OrderRoom(2, 3)` для следующего массива?",
    codeLang: "csharp",
    code: `allRooms[0]: roomNum = 231, roomType = 2, nightsReserved = 0
allRooms[1]: roomNum = 145, roomType = 2, nightsReserved = 0
allRooms[2]: roomNum = 111, roomType = 1, nightsReserved = 0`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Будет возвращено значение `231`, и в комнате `231` будет обновлено значение `nightsReserved` до `3`" },
      { key: "B", text: "Вернется `145`, так как это число меньшей комнаты" },
      { key: "C", text: "Вернётся `2`, так как это тип комнаты, которую запросили" },
      { key: "D", text: "Вернётся `-1`, так как есть больше одного подходящего элемента" },
    ],
    correctKey: "A",
    explanationHe: "Вопрос требует первый номер комнаты в массиве, соответствующий заданным условиям, а не наименьший номер. Поэтому выбирается `allRooms[0]`.",
    tags: ["OrderRoom", "first match", "array order"],
  },
  {
    id: 7,
    title: "Вопрос 7: Какой индекс соответствует номеру этажа?",
    promptHe: "Левая цифра в номере комнаты представляет этаж, но массив доходов использует индексы `0..2`. Какая строка подходит?",
    codeLang: "csharp",
    code: `Room room = allRooms[i];
int floorIndex = ____;`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`room.GetRoomNum() / 100 - 1`" },
      { key: "B", text: "`room.GetRoomNum() % 100`" },
      { key: "C", text: "`room.GetRoomNum() / 10 - 1`" },
      { key: "D", text: "`room.GetRoomNum() / 100`" },
    ],
    correctKey: "A",
    explanationHe: "При делении числа, состоящего из трех цифр, на 100, получается первая цифра. Например, `145 / 100 = 1`, но цифру 1 нужно сохранить в индексе 0, поэтому вычитаем 1.",
    tags: ["FloorIncome", "floor index", "roomNum"],
  },
  {
    id: 8,
    title: "Вопрос 8: Суммирование доходов по этажам",
    promptHe: "В разделе (2) необходимо использовать `Income()` из раздела (1). Какой из следующих фрагментов кода правильный внутри цикла?",
    codeLang: "csharp",
    code: `int[] sums = new int[3];

for (int i = 0; i < allRooms.Length; i++)
{
    Room room = allRooms[i];
    int floorIndex = room.GetRoomNum() / 100 - 1;
    ____
}`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`sums[floorIndex] += room.Income();`" },
      { key: "B", text: "`sums[i] += room.GetNightsReserved();`" },
      { key: "C", text: "`sums[floorIndex] = room.GetRoomType();`" },
      { key: "D", text: "`room.SetNightsReserved(sums[floorIndex]);`" },
    ],
    correctKey: "A",
    explanationHe: "Необходимо добавить доход текущей комнаты к сумме этажа. Поэтому используются и индекс этажа, и вызывается метод `room.Income()`.",
    tags: ["FloorIncome", "Income", "accumulation"],
  },
  {
    id: 9,
    title: "Вопрос 9: Что возвращает `FloorIncome()`?",
    promptHe: "Каким будет массив сумм для следующих комнат?",
    codeLang: "csharp",
    code: `room 145: roomType = 1, nightsReserved = 2
room 231: roomType = 2, nightsReserved = 3
room 317: roomType = 1, nightsReserved = 0
room 302: roomType = 2, nightsReserved = 4`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`[200, 150, 200]`" },
      { key: "B", text: "`[350, 0, 200]`" },
      { key: "C", text: "`[200, 200, 150]`" },
      { key: "D", text: "`[2, 3, 4]`" },
    ],
    correctKey: "A",
    explanationHe: "Первый этаж получает `2 * 100 = 200` из комнаты `145`. Второй этаж получает `3 * 50 = 150` из комнаты `231`. Третий этаж получает `0` из комнаты `317` и `4 * 50 = 200` из комнаты `302`.",
    tags: ["FloorIncome", "array result", "calculation"],
  },
  {
    id: 10,
    title: "Вопрос 10: Полное изображение",
    promptHe: "Каковы будут значения `ordered` и `sums` после выполнения этих двух вызовов?",
    codeLang: "csharp",
    code: `allRooms[0]: roomNum = 111, roomType = 1, nightsReserved = 0
allRooms[1]: roomNum = 213, roomType = 2, nightsReserved = 2
allRooms[2]: roomNum = 145, roomType = 1, nightsReserved = 1

int ordered = OrderRoom(1, 3);
int[] sums = FloorIncome();`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`ordered == 111` и `sums == [400, 100, 0]`" },
      { key: "B", text: "`ordered == 145` и `sums == [100, 100, 0]`" },
      { key: "C", text: "`ordered == 111` и `sums == [300, 100, 0]`" },
      { key: "D", text: "`ordered == -1` и `sums == [100, 100, 0]`" },
    ],
    correctKey: "A",
    explanationHe: "Первая доступная комната типа 1 - это `111`, поэтому ей выделяется 3 ночи и возвращается результат. Затем, на 1 этаже есть `111` с оплатой 300 и `145` с оплатой 100, поэтому получается 400. На 2 этаже есть `213` с оплатой 2 * 50 = 100, и на 3 этаже нет оплаты.",
    tags: ["summary", "OrderRoom", "FloorIncome"],
  },
];

window.QUIZ_LABELS = {
  title: "Опрос \"Room / Hostel\" - экзамен 2020-6/3",
  progressAnswered: "Ответов",
  progressCorrect: "Верно",
  questionLabel: "Вопрос",
  ofLabel: "из",
  resetLabel: "Начать заново",
  prevLabel: "Назад",
  nextLabel: "Далее",
  explanationTitle: "Объяснение",
  emptyMessage: "Вопросов пока нет.",
};
</script>

<script type="text/babel" src="{{ '/assets/js/questionnaire.js' | relative_url }}"></script>
<script type="text/babel">
  window.renderQuestionnaire({
    mountId: "quiz-root",
    headerMountId: "quiz-header-root",
    mainMountId: "quiz-main-root",
    questions: window.QUIZ_QUESTIONS,
    labels: window.QUIZ_LABELS,
    revealDelayMs: 250,
    dir: "ltr"
  });
</script>
