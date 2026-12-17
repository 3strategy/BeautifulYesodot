---
layout: page
title: "Inheritance quiz"
lang: en
translation_of: /interactive/inheritenceQuestionnaire/
full-width: true
mathjax: true
---

{: .box-note}
Read each class declaration and predict which public methods a derived object can use.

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
    title: "1. Base and derived classes",
    promptHe: "Which statement describes this code?",
    codeLang: "csharp",
    code: `public class Animal
{
}

public class Dog : Animal
{
}`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Animal inherits from Dog." },
      { key: "B", text: "Dog inherits from Animal." },
      { key: "C", text: "Both classes inherit from each other." },
      { key: "D", text: "There is no inheritance." },
    ],
    correctKey: "B",
    explanationHe: "In `class Dog : Animal`, the base class appears after the colon.",
    tags: ["inheritance", "csharp"],
  },
  {
    id: 2,
    title: "2. Using a base method",
    promptHe: "What happens at the final call?",
    codeLang: "csharp",
    code: `public class Animal
{
    public void Eat()
    {
        Console.WriteLine("eating");
    }
}

public class Dog : Animal
{
}

Dog d = new Dog();
d.Eat();`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "It fails because only Animal can call Eat()." },
      { key: "B", text: "It works because Dog inherits Eat()." },
      { key: "C", text: "It works only if we add Bark()." },
      { key: "D", text: "Dog becomes the Animal class." },
    ],
    correctKey: "B",
    explanationHe: "The public method `Eat()` is available through a Dog instance.",
    tags: ["methods", "inheritance"],
  },
  {
    id: 3,
    title: "3. Inherited accessors",
    promptHe: "What happens on the last line?",
    codeLang: "csharp",
    code: `public class Person
{
    private string name = "Dana";

    public string GetName()
    {
        return name;
    }
}

public class Student : Person
{
}

Student s = new Student();
string n = s.GetName();`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "It fails because only Person has GetName()." },
      { key: "B", text: "It works because Student inherits GetName()." },
      { key: "C", text: "It requires SetName()." },
      { key: "D", text: "The variable n always holds an empty string." },
    ],
    correctKey: "B",
    explanationHe: "Student inherits the public getter declared by Person.",
    tags: ["getters", "inheritance"],
  },
  {
    id: 4,
    title: "4. Adding behavior",
    promptHe: "Which statement describes Dog?",
    codeLang: "csharp",
    code: `public class Animal
{
    public void Eat()
    {
    }
}

public class Dog : Animal
{
    public void Bark()
    {
    }
}`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Adding Bark() removes Eat()." },
      { key: "B", text: "Dog cannot add methods." },
      { key: "C", text: "Dog inherits Eat() and adds Bark()." },
      { key: "D", text: "The declaration is invalid." },
    ],
    correctKey: "C",
    explanationHe: "A derived class can add its own behavior while keeping inherited public methods.",
    tags: ["methods", "subclass"],
  },
  {
    id: 5,
    title: "5. Type relationships",
    promptHe: "What does `class Cat : Animal` tell us?",
    codeLang: "csharp",
    code: `public class Animal
{
}

public class Cat : Animal
{
}`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Cat derives from Animal." },
      { key: "B", text: "Animal derives from Cat." },
      { key: "C", text: "The types are unrelated." },
      { key: "D", text: "They must have the same number of fields." },
    ],
    correctKey: "A",
    explanationHe: "Each Cat is an Animal, so Cat is the more specific type.",
    tags: ["concept", "is-a"],
  },
  {
    id: 6,
    title: "6. Sharing code",
    promptHe: "Why use inheritance if both Dog and Cat need Eat()?",
    codeLang: "csharp",
    code: `public class Animal
{
    public void Eat()
    {
        Console.WriteLine("eating");
    }
}

public class Dog : Animal
{
}

public class Cat : Animal
{
}`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Define Eat() once in Animal and reuse it in both classes." },
      { key: "B", text: "Inheritance always speeds up execution." },
      { key: "C", text: "Objects are no longer needed." },
      { key: "D", text: "All fields automatically become private." },
    ],
    correctKey: "A",
    explanationHe: "Both derived classes can share one implementation in the base class.",
    tags: ["reuse", "inheritance"],
  },
];

window.QUIZ_LABELS = {
  title: "Inheritance quiz",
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
