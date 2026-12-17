---
layout: page
title: "2018 exam — Airport and flights"
lang: en
translation_of: /interactive/02questionnaire2018.6q3/
full-width: true
mathjax: true
---

{: .box-note}
Follow a flight’s departure time and search the airport’s flight array. The Time constructor replaces each invalid component with zero independently. Assume getters and setters exist and every array entry holds a flight.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

```csharp
public class Time
{
    private int hour;
    private int minute;
}

public class Flight
{
    private string name;
    private string flightCode;
    private string destination;
    private Time flightTime;
}

public class Airport
{
    private Flight[] flights;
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
[PDF]({{ '/bagruyot/2018.6.381/q3.pdf' | relative_url }}#page=1)

<object
  class="questionnaire-source-viewer"
  data="{{ '/bagruyot/2018.6.381/q3.pdf' | relative_url }}#page=1"
  type="application/pdf"
  aria-label="Summer 2018 exam, question 3">
  <p>
    If the document does not load, open
    <a href="{{ '/bagruyot/2018.6.381/q3.pdf' | relative_url }}#page=1">q3.pdf</a>.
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
    title: "1. Invalid hour",
    promptHe: "What does `new Time(25, 10)` store?",
    codeLang: "csharp",
    code: `Time t = new Time(25, 10);`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "hour = 25, minute = 10" },
      { key: "B", text: "hour = 0, minute = 10" },
      { key: "C", text: "hour = 0, minute = 0" },
      { key: "D", text: "Compilation fails" },
    ],
    correctKey: "B",
    explanationHe: "25 is outside the hour range. The valid minute stays 10.",
    tags: ["Time", "constructor", "validation"],
  },
  {
    id: 2,
    title: "2. Invalid minute",
    promptHe: "What does `new Time(14, 75)` store?",
    codeLang: "csharp",
    code: `Time t = new Time(14, 75);`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "hour = 14, minute = 0" },
      { key: "B", text: "hour = 0, minute = 75" },
      { key: "C", text: "hour = 0, minute = 0" },
      { key: "D", text: "hour = 14, minute = 75" },
    ],
    correctKey: "A",
    explanationHe: "75 is outside the minute range. The valid hour stays 14.",
    tags: ["Time", "constructor", "minute"],
  },
  {
    id: 3,
    title: "3. Nested object",
    promptHe: "Which field of Flight stores a Time object?",
    codeLang: "csharp",
    code: `public class Flight
{
    private string name;
    private string flightCode;
    private string destination;
    private ____;
}`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`private string flightTime;`" },
      { key: "B", text: "`private int flightTime;`" },
      { key: "C", text: "`private Time flightTime;`" },
      { key: "D", text: "`private Airport flightTime;`" },
    ],
    correctKey: "C",
    explanationHe: "Each Flight holds its departure time in `flightTime`.",
    tags: ["Flight", "nested object", "Time"],
  },
  {
    id: 4,
    title: "4. Follow the call",
    promptHe: "Who receives `GetMinute()` in `flights[2].GetFlightTime().GetMinute()`?",
    codeLang: "csharp",
    code: `flights[2].GetFlightTime().GetMinute()`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "The airport" },
      { key: "B", text: "The flight at index 2" },
      { key: "C", text: "The time returned by GetFlightTime()" },
      { key: "D", text: "The flights array" },
    ],
    correctKey: "C",
    explanationHe: "The first call returns a Time. The second reads its minute.",
    tags: ["nested calls", "Flight", "Time"],
  },
  {
    id: 5,
    title: "5. Trace the search",
    promptHe: "What does the method return for Cloud, Air, Sky and Travel, in that order?",
    codeLang: "csharp",
    code: `public bool IsFly()
{
    for (int i = 0; i < this.flights.Length; i++)
    {
        if (this.flights[i].GetName() == "Sky")
            return true;
        return false;
    }
}`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`true`" },
      { key: "B", text: "`false`" },
      { key: "C", text: "It depends only on the third flight." },
      { key: "D", text: "A runtime error occurs." },
    ],
    correctKey: "B",
    explanationHe: "Cloud fails the first comparison. The method immediately returns false before reaching Sky.",
    tags: ["IsFly", "bug", "loop"],
  },
  {
    id: 6,
    title: "6. Identify the bug",
    promptHe: "Why is `IsFly()` incorrect?",
    codeLang: "csharp",
    code: `for (int i = 0; i < this.flights.Length; i++)
{
    if (this.flights[i].GetName() == "Sky")
        return true;
    return false;
}`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "A for loop cannot traverse objects." },
      { key: "B", text: "The comparison with Sky belongs outside the loop." },
      { key: "C", text: "The loop returns false on the first mismatch." },
      { key: "D", text: "It should compare destination instead of name." },
    ],
    correctKey: "C",
    explanationHe: "A match proves success immediately. Failure requires checking the entire array.",
    tags: ["IsFly", "control flow", "bug"],
  },
  {
    id: 7,
    title: "7. Repair the search",
    promptHe: "Which version checks every flight if necessary?",
    codeLang: "csharp",
    code: `public bool IsFly()
{
    ...
}`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`for (int i = 0; i < flights.Length; i++) { if (flights[i].GetName() == \"Sky\") return true; } return false;`" },
      { key: "B", text: "`for (int i = 0; i < flights.Length; i++) { if (flights[i].GetName() != \"Sky\") return false; } return true;`" },
      { key: "C", text: "`if (flights[0].GetName() == \"Sky\") return true; else return false;`" },
      { key: "D", text: "`return flights.Length > 0;`" },
    ],
    correctKey: "A",
    explanationHe: "Continue until you find Sky. Only return false after the loop finishes without a match.",
    tags: ["IsFly", "fix", "array scan"],
  },
  {
    id: 8,
    title: "8. Accidental success",
    promptHe: "When does the incorrect method still return true?",
    codeLang: "csharp",
    code: `if (this.flights[i].GetName() == "Sky")
    return true;
return false;`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Whenever Sky appears" },
      { key: "B", text: "Only when Sky is first" },
      { key: "C", text: "Only when Sky is last" },
      { key: "D", text: "Never" },
    ],
    correctKey: "B",
    explanationHe: "The first comparison determines the entire result.",
    tags: ["IsFly", "first element", "bug"],
  },
  {
    id: 9,
    title: "9. Read nested data",
    promptHe: "Which condition checks that the flight name is Sky and its departure time is exactly 08:30?",
    codeLang: "csharp",
    code: `Flight f = flights[i];
if ( ____ )`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`f.GetName() == \"Sky\" && f.GetFlightTime().GetHour() == 8 && f.GetFlightTime().GetMinute() == 30`" },
      { key: "B", text: "`f.GetFlightTime() == 830 && f.GetName() == \"Sky\"`" },
      { key: "C", text: "`f.GetHour() == 8 && f.GetMinute() == 30`" },
      { key: "D", text: "`f.GetName() == \"Sky\" && flights.GetHour() == 8`" },
    ],
    correctKey: "A",
    explanationHe: "Use `GetFlightTime()` to reach the Time object before reading its hour and minute.",
    tags: ["nested calls", "Flight", "Time access"],
  },
  {
    id: 10,
    title: "10. Object structure",
    promptHe: "Which description matches the declarations?",
    codeLang: "csharp",
    code: `Airport -> flights[]
Flight -> flightTime`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "An Airport has an array of flights and each Flight has a Time." },
      { key: "B", text: "An Airport has one Time and each Time has an array of flights." },
      { key: "C", text: "A Flight has an array of airports and each Airport has a Time." },
      { key: "D", text: "Only Time holds nested objects." },
    ],
    correctKey: "A",
    explanationHe: "Start at Airport, select one Flight in its array and follow that flight’s reference to Time.",
    tags: ["summary", "composition", "array of objects"],
  },
];

window.QUIZ_LABELS = {
  title: "2018 exam — Airport and flights",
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
