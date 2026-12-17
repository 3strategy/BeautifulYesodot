---
layout: page
title: "Nested objects quiz"
lang: en
translation_of: /interactive/nestedObjectsQuestionnaire/
full-width: true
mathjax: true
---

{: .box-note}
Read [question 5 from the 2023 exam](/bagruyot/2023.6.371/q5.pdf). Use the supplied MyTime and Parking methods to follow calls from one object to another.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
}
</style>

<style>
#quiz-root .quiz-answers-grid {
    grid-template-columns: repeat(2, minmax(0, 1fr));
}

#quiz-root .quiz-answer-btn {
    align-items: stretch;
    justify-content: flex-start;
}

#quiz-root .quiz-answer-letter {
    align-self: center;
}

#quiz-root .quiz-answer-text {
    text-align: right;
}

@media (max-width: 560px) {
    #quiz-root .quiz-answers-grid {
        grid-template-columns: 1fr;
    }
}
</style>

<script crossorigin src="https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js"></script>
<script crossorigin src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.5/babel.min.js"></script>

<div id="quiz-root"></div>

<script>
window.QUIZ_QUESTIONS = [
  {
    id: 1,
    title: "1. The receiver",
    promptHe: "Which object receives the call to `Before()`?",
    codeLang: "csharp",
    code: `if (p.GetIn().Before(bestCar.GetIn()))
    bestCar = p;`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "The Parking object p" },
      { key: "B", text: "The MyTime object returned by p.GetIn()" },
      { key: "C", text: "The cars array" },
      { key: "D", text: "Each car ID" },
    ],
    correctKey: "B",
    explanationHe: "Evaluate `p.GetIn()` first. The returned time receives the call to `Before`.",
    tags: ["nested calls", "MyTime", "Before"],
  },
  {
    id: 2,
    title: "2. First arrival",
    promptHe: "Which condition selects the car that arrived earliest?",
    codeLang: "csharp",
    code: `public static void First(Parking[] cars)
{
    Parking bestCar = cars[0];
    foreach (Parking p in cars)
    {
        if ( ____ )
            bestCar = p;
    }
    Console.WriteLine(bestCar.GetId());
}`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`p.GetIn().Before(bestCar.GetIn())`" },
      { key: "B", text: "`bestCar.GetIn().Before(p.GetIn())`" },
      { key: "C", text: "`p.Before(bestCar)`" },
      { key: "D", text: "`p.GetId().Before(bestCar.GetId())`" },
    ],
    correctKey: "A",
    explanationHe: "Replace `bestCar` when the arrival time of `p` precedes its arrival time.",
    tags: ["Parking", "First", "Before"],
  },
  {
    id: 3,
    title: "3. Required output",
    promptHe: "What should you print after finding the first car?",
    codeLang: "csharp",
    code: `Console.WriteLine( ____ );`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`bestCar.GetId()`" },
      { key: "B", text: "`bestCar.GetIn()`" },
      { key: "C", text: "`cars[0].GetId()`" },
      { key: "D", text: "`bestCar.Before()`" },
    ],
    correctKey: "A",
    explanationHe: "The question asks for the registration number. Read it with `bestCar.GetId()`.",
    tags: ["Parking", "GetId"],
  },
  {
    id: 4,
    title: "4. Duration",
    promptHe: "Which code implements `Total()` in Parking?",
    codeLang: "csharp",
    code: `public int Total()
{
    return ____;
}`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`GetOut().Diff(GetIn())`" },
      { key: "B", text: "`GetOut().Before(GetIn())`" },
      { key: "C", text: "`GetOut() - GetIn()`" },
      { key: "D", text: "`Diff(GetOut(), GetIn())`" },
    ],
    correctKey: "A",
    explanationHe: "The entry and exit times are MyTime objects. Use `Diff` to calculate the minutes between them.",
    tags: ["Parking", "Total", "Diff"],
  },
  {
    id: 5,
    title: "5. Using an interface",
    promptHe: "How should you use the given methods?",
    codeLang: "csharp",
    code: `// Already defined in MyTime:
// public bool Before(MyTime other)
// public int Diff(MyTime other)`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Implement Before and Diff before solving Parking." },
      { key: "B", text: "Call Before and Diff using their documented behavior." },
      { key: "C", text: "Avoid both because their bodies are missing." },
      { key: "D", text: "Use only GetIn() and GetOut()." },
    ],
    correctKey: "B",
    explanationHe: "The supplied interface tells you how to call the methods and what they return.",
    tags: ["interface", "abstraction", "methods"],
  },
  {
    id: 6,
    title: "6. Lesson times",
    promptHe: "Which condition selects the earliest starting lesson?",
    codeLang: "csharp",
    code: `public class Lesson
{
    private MyTime start;

    public MyTime GetStart()
    {
        return start;
    }
}

Lesson firstLesson = lessons[0];

// Inside a loop over lessons[i]
if ( ____ )
    firstLesson = lessons[i];`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`lessons[i].GetStart().Before(firstLesson.GetStart())`" },
      { key: "B", text: "`firstLesson.Before(lessons[i])`" },
      { key: "C", text: "`lessons[i].GetStart() < firstLesson.GetStart()`" },
      { key: "D", text: "`lessons[i].Diff(firstLesson)`" },
    ],
    correctKey: "A",
    explanationHe: "Retrieve each start time, then call `Before` on the resulting MyTime object.",
    tags: ["transfer", "Lesson", "Before"],
  },
  {
    id: 7,
    title: "7. Interpreting a call",
    promptHe: "What does this expression calculate?",
    codeLang: "csharp",
    code: `p.GetOut().Diff(p.GetIn())`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "The number of parked cars" },
      { key: "B", text: "The number of minutes the car was parked" },
      { key: "C", text: "Whether the car arrived first" },
      { key: "D", text: "The length of the registration number" },
    ],
    correctKey: "B",
    explanationHe: "The difference between the entry and exit times is the parking duration in minutes.",
    tags: ["Diff", "duration", "Parking"],
  },
];

window.QUIZ_LABELS = {
  title: "Nested objects quiz",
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
    questions: window.QUIZ_QUESTIONS,
    labels: window.QUIZ_LABELS,
    revealDelayMs: 250,
    dir: "ltr"
  });
</script>

[11.9. Object topics](/cs3e/en/Objects_09_Links/)
