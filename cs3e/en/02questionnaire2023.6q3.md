---
layout: page
title: "2023 exam — Cars and cameras"
lang: en
translation_of: /interactive/02questionnaire2023.6q3/
full-width: true
mathjax: true
---

{: .box-note}
Check traffic in a public transport lane. A private car or any vehicle exceeding the speed limit commits a violation. Several cameras can share a city code. Assume getters and setters are available.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

```csharp
public class CarInfo
{
    private string id;
    private bool privateCar;
    private int speed;
}

public class CameraInfo
{
    private int city;
    private int maxSpeed;
    private CarInfo[] cars;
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
[PDF]({{ '/bagruyot/2023.6.381/q3.pdf' | relative_url }}#page=1)

<object
  class="questionnaire-source-viewer"
  data="{{ '/bagruyot/2023.6.381/q3.pdf' | relative_url }}#page=1"
  type="application/pdf"
  aria-label="Summer 2023 exam, question 3">
  <p>
    If the document does not load, open
    <a href="{{ '/bagruyot/2023.6.381/q3.pdf' | relative_url }}#page=1">q3.pdf</a>.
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
    title: "1. A single vehicle",
    promptHe: "Which expression detects a violation?",
    codeLang: "csharp",
    code: `public bool Illegal(int maxSpeed)
{
    return ____;
}`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`GetPrivateCar() || GetSpeed() > maxSpeed`" },
      { key: "B", text: "`GetPrivateCar() && GetSpeed() > maxSpeed`" },
      { key: "C", text: "`!GetPrivateCar() && GetSpeed() <= maxSpeed`" },
      { key: "D", text: "`GetSpeed() == maxSpeed`" },
    ],
    correctKey: "A",
    explanationHe: "Either condition is sufficient. Use logical OR to include private cars and speeding vehicles.",
    tags: ["Illegal", "boolean", "CarInfo"],
  },
  {
    id: 2,
    title: "2. Within the limit",
    promptHe: "What happens if a private car stays within the limit?",
    codeLang: "csharp",
    code: `privateCar = true
speed = 60
maxSpeed = 90

car.Illegal(maxSpeed)`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "False because the speed is legal" },
      { key: "B", text: "True because a private car is in the restricted lane" },
      { key: "C", text: "True only at the speed limit" },
      { key: "D", text: "A compilation error" },
    ],
    correctKey: "B",
    explanationHe: "A private car in this lane already violates the rule, regardless of speed.",
    tags: ["Illegal", "private car", "traffic rule"],
  },
  {
    id: 3,
    title: "3. Public vehicle",
    promptHe: "What if a public vehicle exceeds the limit?",
    codeLang: "csharp",
    code: `privateCar = false
speed = 95
maxSpeed = 90

car.Illegal(maxSpeed)`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "False because it is public" },
      { key: "B", text: "True because speeding alone is enough" },
      { key: "C", text: "True only if it is also private" },
      { key: "D", text: "False because only the city matters" },
    ],
    correctKey: "B",
    explanationHe: "The speed limit applies to public vehicles too.",
    tags: ["Illegal", "speed", "or condition"],
  },
  {
    id: 4,
    title: "4. Check the camera",
    promptHe: "Which statement belongs inside the `AllGood()` loop?",
    codeLang: "csharp",
    code: `for (int i = 0; i < cars.Length; i++)
{
    if ( ____ )
        return false;
}
return true;`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`cars[i].Illegal(GetMaxSpeed())`" },
      { key: "B", text: "`GetMaxSpeed().Illegal(cars[i])`" },
      { key: "C", text: "`cars[i].GetSpeed() == GetCity()`" },
      { key: "D", text: "`cars[i].GetPrivateCar() == false`" },
    ],
    correctKey: "A",
    explanationHe: "Call each car’s `Illegal` method with the current camera’s speed limit.",
    tags: ["AllGood", "Illegal", "CameraInfo"],
  },
  {
    id: 5,
    title: "5. Early return",
    promptHe: "What is wrong with this version of `AllGood()`?",
    codeLang: "csharp",
    code: `for (int i = 0; i < cars.Length; i++)
{
    if (cars[i].Illegal(GetMaxSpeed()))
        return false;
    return true;
}`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "It checks all the vehicles correctly." },
      { key: "B", text: "A legal first vehicle makes it return true even if a later vehicle breaks the rule." },
      { key: "C", text: "It always returns false." },
      { key: "D", text: "It fails to compile." },
    ],
    correctKey: "B",
    explanationHe: "A single legal vehicle tells us nothing about the remaining vehicles.",
    tags: ["AllGood", "bug", "loop"],
  },
  {
    id: 6,
    title: "6. Check every vehicle",
    promptHe: "Which version handles all the vehicles correctly?",
    codeLang: "csharp",
    code: `public bool AllGood()
{
    ...
}`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`for (int i = 0; i < cars.Length; i++) { if (cars[i].Illegal(GetMaxSpeed())) return false; } return true;`" },
      { key: "B", text: "`for (int i = 0; i < cars.Length; i++) { if (!cars[i].Illegal(GetMaxSpeed())) return true; } return false;`" },
      { key: "C", text: "`return cars[0].Illegal(GetMaxSpeed());`" },
      { key: "D", text: "`return GetCity() >= 0;`" },
    ],
    correctKey: "A",
    explanationHe: "One violation is enough to return false. Return true only after completing the loop.",
    tags: ["AllGood", "fix", "array scan"],
  },
  {
    id: 7,
    title: "7. Multiple cameras",
    promptHe: "What should `LegalCities` count?",
    codeLang: "csharp",
    code: `public static int LegalCities(CameraInfo[] cameras)`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Cameras reporting no violations" },
      { key: "B", text: "Distinct monitored cities with no violations at any of their cameras" },
      { key: "C", text: "Public vehicles in the array" },
      { key: "D", text: "All 100 possible city codes" },
    ],
    correctKey: "B",
    explanationHe: "Count each monitored city once. Every camera in that city must pass.",
    tags: ["LegalCities", "unique cities", "aggregation"],
  },
  {
    id: 8,
    title: "8. Combine results",
    promptHe: "What does `LegalCities()` return here?",
    codeLang: "csharp",
    code: `camera A: city = 7, AllGood() == true
camera B: city = 7, AllGood() == false
camera C: city = 12, AllGood() == true`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`3`" },
      { key: "B", text: "`2`" },
      { key: "C", text: "`1`" },
      { key: "D", text: "`0`" },
    ],
    correctKey: "C",
    explanationHe: "One camera in city 7 recorded a violation. Only city 12 qualifies, so the result is 1.",
    tags: ["LegalCities", "duplicate city", "counting"],
  },
  {
    id: 9,
    title: "9. Index by city",
    promptHe: "Which line marks a city with a violation in a Boolean array of length 100?",
    codeLang: "csharp",
    code: `bool[] badCity = new bool[100];

for (int i = 0; i < cameras.Length; i++)
{
    if (!cameras[i].AllGood())
    {
        ____
    }
}`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`badCity[i] = true;`" },
      { key: "B", text: "`badCity[cameras[i].GetCity()] = true;`" },
      { key: "C", text: "`badCity[cameras[i].GetMaxSpeed()] = true;`" },
      { key: "D", text: "`badCity[cameras.Length] = true;`" },
    ],
    correctKey: "B",
    explanationHe: "Use the camera’s city code as the index. Cameras in the same city must update the same slot.",
    tags: ["LegalCities", "helper array", "city code"],
  },
  {
    id: 10,
    title: "10. Count once",
    promptHe: "What does `LegalCities()` return for these cameras?",
    codeLang: "csharp",
    code: `camera 0: city = 5, AllGood() == true
camera 1: city = 5, AllGood() == true
camera 2: city = 8, AllGood() == false
camera 3: city = 9, AllGood() == true`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`4`" },
      { key: "B", text: "`3`" },
      { key: "C", text: "`2`" },
      { key: "D", text: "`1`" },
    ],
    correctKey: "C",
    explanationHe: "City 5 counts once despite its two cameras. City 8 fails and city 9 passes, giving 2.",
    tags: ["summary", "LegalCities", "distinct count"],
  },
];

window.QUIZ_LABELS = {
  title: "2023 exam — Cars and cameras",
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
