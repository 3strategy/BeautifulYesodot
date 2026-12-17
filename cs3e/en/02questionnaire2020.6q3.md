---
layout: page
title: "2020 exam — Hostel and rooms"
lang: en
translation_of: /interactive/02questionnaire2020.6q3/
full-width: true
mathjax: true
---

{: .box-note}
Trace reservations in an unsorted array of rooms. A single room (type 1) costs 100 per night and a double (type 2) costs 50. Zero reserved nights means the room is free. Assume getters and setters are available.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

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
Original exam question (Hebrew)
[PDF]({{ '/bagruyot/2020.6.381/q3.pdf' | relative_url }}#page=1)

<object
  class="questionnaire-source-viewer"
  data="{{ '/bagruyot/2020.6.381/q3.pdf' | relative_url }}#page=1"
  type="application/pdf"
  aria-label="Summer 2020 exam, question 3">
  <p>
    If the document does not load, open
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
    title: "1. Room income",
    promptHe: "Which implementation calculates the income from one room?",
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
    explanationHe: "Multiply the nights reserved by 100 for type 1 or 50 for type 2.",
    tags: ["Income", "Room", "pricing"],
  },
  {
    id: 2,
    title: "2. Calculate the bill",
    promptHe: "Room 231 is type 2 and reserved for four nights. What does `room.Income()` return?",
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
    explanationHe: "Four nights at 50 each give 200.",
    tags: ["Income", "calculation", "double room"],
  },
  {
    id: 3,
    title: "3. Find a room",
    promptHe: "Which condition requires both the requested type and a free room?",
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
    explanationHe: "Both conditions must hold. Combine them with `&&`.",
    tags: ["OrderRoom", "condition", "array of objects"],
  },
  {
    id: 4,
    title: "4. Record the booking",
    promptHe: "Which option updates the number of nights and returns the room number?",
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
    explanationHe: "Save the requested stay in the matching room before returning its number.",
    tags: ["OrderRoom", "setter", "return value"],
  },
  {
    id: 5,
    title: "5. Failed search",
    promptHe: "When should the search return `-1`?",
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
      { key: "A", text: "As soon as the first room fails the test" },
      { key: "B", text: "At the end of every iteration" },
      { key: "C", text: "After examining all rooms without finding a match" },
      { key: "D", text: "In place of returning the matching room number" },
    ],
    correctKey: "C",
    explanationHe: "A match can appear anywhere in the unsorted array, including the last slot.",
    tags: ["OrderRoom", "search", "not sorted"],
  },
  {
    id: 6,
    title: "6. First match",
    promptHe: "What happens when you call `OrderRoom(2, 3)`?",
    codeLang: "csharp",
    code: `allRooms[0]: roomNum = 231, roomType = 2, nightsReserved = 0
allRooms[1]: roomNum = 145, roomType = 2, nightsReserved = 0
allRooms[2]: roomNum = 111, roomType = 1, nightsReserved = 0`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "It returns 231 and reserves room 231 for three nights." },
      { key: "B", text: "It returns 145 because it is the smaller number." },
      { key: "C", text: "It returns the requested type, 2." },
      { key: "D", text: "It returns -1 because several rooms qualify." },
    ],
    correctKey: "A",
    explanationHe: "Take the first match in array order. Room 231 is at index zero.",
    tags: ["OrderRoom", "first match", "array order"],
  },
  {
    id: 7,
    title: "7. Floor index",
    promptHe: "The hundreds digit gives the floor. Which expression maps floors 1–3 to indices 0–2?",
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
    explanationHe: "Integer division gives `145 / 100 == 1`. Subtract one to get index zero.",
    tags: ["FloorIncome", "floor index", "roomNum"],
  },
  {
    id: 8,
    title: "8. Accumulate income",
    promptHe: "Which loop statement uses `Income()` to update the floor total?",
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
    explanationHe: "Add the current room’s income to the running total at its floor index.",
    tags: ["FloorIncome", "Income", "accumulation"],
  },
  {
    id: 9,
    title: "9. Floor totals",
    promptHe: "What totals do these rooms produce?",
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
    explanationHe: "Room 145 contributes 200 and room 231 contributes 150. Rooms 317 and 302 contribute 0 and 200 on floor three.",
    tags: ["FloorIncome", "array result", "calculation"],
  },
  {
    id: 10,
    title: "10. Book and recalculate",
    promptHe: "What are `ordered` and `sums` after both calls?",
    codeLang: "csharp",
    code: `allRooms[0]: roomNum = 111, roomType = 1, nightsReserved = 0
allRooms[1]: roomNum = 213, roomType = 2, nightsReserved = 2
allRooms[2]: roomNum = 145, roomType = 1, nightsReserved = 1

int ordered = OrderRoom(1, 3);
int[] sums = FloorIncome();`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "111 and [400, 100, 0]" },
      { key: "B", text: "145 and [100, 100, 0]" },
      { key: "C", text: "111 and [300, 100, 0]" },
      { key: "D", text: "-1 and [100, 100, 0]" },
    ],
    correctKey: "A",
    explanationHe: "Room 111 adds 300 to the existing 100 on floor one. Room 213 contributes 100 on floor two. Floor three earns zero.",
    tags: ["summary", "OrderRoom", "FloorIncome"],
  },
];

window.QUIZ_LABELS = {
  title: "2020 exam — Hostel and rooms",
  progressAnswered: "Answered",
  progressCorrect: "Correct",
  questionLabel: "Question",
  ofLabel: "of",
  resetLabel: "Start over",
  prevLabel: "Previous",
  nextLabel: "Next",
  explanationTitle: "Explanation",
  emptyMessage: "No questions yet.",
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

[11.9. Object topics](/cs3e/en/Objects_09_Links/)
