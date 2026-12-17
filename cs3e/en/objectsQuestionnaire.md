---
layout: page
title: "Encapsulation quiz"
lang: en
translation_of: /interactive/objectsQuestionnaire/
full-width: true
mathjax: true
---

{: .box-note}
Trace the code and decide which operations a caller can perform on each object.

<style>
main {
  direction: ltr !important;
  text-align: left !important;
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
    title: "1. Access control",
    promptHe: "What happens at the marked line?",
    codeLang: "csharp",
    code: `public class Player {
    private int score;
}

// In another class (Main):
Player p1 = new Player();
p1.score = 100; // <--- this line`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "The program runs and stores 100." },
      { key: "B", text: "Compilation fails because access is denied." },
      { key: "C", text: "The value stays at zero and the program continues." },
      { key: "D", text: "A runtime error occurs." },
    ],
    correctKey: "B",
    explanationHe: "The field `score` is private. Code in another class cannot assign to it directly.",
    tags: ["private", "encapsulation", "fields"],
  },
  {
    id: 2,
    title: "2. Updating a score",
    promptHe: "What is `score` after these two statements?",
    codeLang: "csharp",
    code: `p1.SetScore(80);
p1.SetScore(p1.GetScore() + 10);`,
    choices: [
      { key: "A", text: "70" },
      { key: "B", text: "80" },
      { key: "C", text: "90" },
      { key: "D", text: "100" },
    ],
    correctKey: "C",
    explanationHe: "The first call stores 80. The getter returns 80, so the second call stores 90.",
    tags: ["setters", "getters", "methods"],
  },
  {
    id: 3,
    title: "3. Initial state",
    promptHe: "What does `s.GetGrade()` return?",
    codeLang: "csharp",
    code: `public Student(String name, int grade) {
    this.name = name;
    this.grade = grade;
}

Student s = new Student("Gal", 95);`,
    choices: [
      { key: "A", text: "0" },
      { key: "B", text: "90" },
      { key: "C", text: "95" },
      { key: "D", text: "100" },
    ],
    correctKey: "C",
    explanationHe: "The constructor stores the supplied grade of 95 in the field.",
    tags: ["constructors", "this", "getters"],
  },
  {
    id: 4,
    title: "4. Validation",
    promptHe: "Why give a private field a setter?",
    codeLang: "csharp",
    code: `private int age;

public void setAge(int a) {
    if (a >= 0) {
        age = a;
    }
}`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "To run the code faster" },
      { key: "B", text: "To check the input before accepting it" },
      { key: "C", text: "Because numbers cannot be private" },
      { key: "D", text: "To reduce memory use" },
    ],
    correctKey: "B",
    explanationHe: "The setter can reject a negative age before changing the field.",
    tags: ["encapsulation", "validation", "setters"],
  },
  {
    id: 5,
    title: "5. References",
    promptHe: "What does `a1.GetBalance()` return at the end?",
    codeLang: "csharp",
    code: `Account a1 = new Account(500);
Account a2 = new Account(1000);
a1 = a2;
a2.SetBalance(a2.GetBalance() + 200);`,
    choices: [
      { key: "A", text: "500" },
      { key: "B", text: "1000" },
      { key: "C", text: "1200" },
      { key: "D", text: "1500" },
    ],
    correctKey: "C",
    explanationHe: "After `a1 = a2`, both references point to the same account. Updating it through `a2` makes the balance 1200 through either reference.",
    tags: ["objects", "references", "assignment"],
  },
];

window.QUIZ_LABELS = {
  title: "Encapsulation quiz",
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
