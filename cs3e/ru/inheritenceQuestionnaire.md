---
layout: page
title: Тест по наследованию
mathjax: true
lang: ru
translation_of: /interactive/inheritenceQuestionnaire/
full-width: true
---

<!-- interactive -->

<script crossorigin src="https://cdnjs.cloudflare.com/ajax/libs/react/18.2.0/umd/react.production.min.js"></script>
<script crossorigin src="https://cdnjs.cloudflare.com/ajax/libs/react-dom/18.2.0/umd/react-dom.production.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/babel-standalone/7.23.5/babel.min.js"></script>

<div id="quiz-root"></div>

<script>
window.QUIZ_QUESTIONS = [
  {
    id: 1,
    title: "Вопрос 1: Кто наследует от кого?",
    promptHe: "Что верно относительно следующего кода?",
    codeLang: "csharp",
    code: `public class Animal
{
}

public class Dog : Animal
{
}`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`Animal` наследуется от `Dog`" },
      { key: "B", text: "`Dog` наследуется от `Animal`" },
      { key: "C", text: "Две классы наследуются друг от друга" },
      { key: "D", text: "Здесь нет наследования" },
    ],
    correctKey: "B",
    explanationHe: "В C#, запись `class Dog : Animal` означает, что класс `Dog` наследуется от класса `Animal`.",
    tags: ["inheritance", "csharp"],
  },
  {
    id: 2,
    title: "Вопрос 2: Метод, который наследуется",
    promptHe: "Что произойдет при последнем чтении?",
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
      { key: "A", text: "Будет ошибка, так как `Eat()` принадлежит только классу `Animal`" },
      { key: "B", text: "Этот метод будет работать, потому что `Dog` наследует `Eat()`" },
      { key: "C", text: "Код будет работать только если добавим `Bark()`" },
      { key: "D", text: "`Dog` станет классом `Animal`" },
    ],
    correctKey: "B",
    explanationHe: "Когда класс наследуется от другого класса, он также получает методы этого родительского класса. Поэтому можно вызвать `d.Eat()`.",
    tags: ["methods", "inheritance"],
  },
  {
    id: 3,
    title: "Вопрос 3: Метод Get также наследуется",
    promptHe: "Что верно относительно последнего элемента?",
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
      { key: "A", text: "Будет ошибка, так как `GetName()` существует только в классе `Person`" },
      { key: "B", text: "Код валиден, поскольку `Student` наследует `GetName()`" },
      { key: "C", text: "Код действителен только в том случае, если добавим `SetName()`" },
      { key: "D", text: "Переменная `n` всегда будет содержать пустую строку" },
    ],
    correctKey: "B",
    explanationHe: "В классе мы пишем методы `Get...` и `Set...`. Эти методы также наследуются, поэтому `Student` может использовать `GetName()` из класса `Person`.",
    tags: ["getters", "inheritance"],
  },
  {
    id: 4,
    title: "Вопрос 4: Также можно добавлять новые элементы",
    promptHe: "Что верно относительно класса `Dog`?",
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
      { key: "A", text: "`Dog` теряет `Eat()`, потому что мы добавили `Bark()`" },
      { key: "B", text: "`Dog` не может добавлять новые методы" },
      { key: "C", text: "Класс `Dog` также наследует `Eat()` и добавляет `Bark()`" },
      { key: "D", text: "Код недействителен" },
    ],
    correctKey: "C",
    explanationHe: "Наследование не мешает подклассу добавлять новые вещи. Класс `Dog` наследует `Eat()` от класса `Animal`, а также имеет метод `Bark()`.",
    tags: ["methods", "subclass"],
  },
  {
    id: 5,
    title: "Вопрос 5: \"Это тип\"",
    promptHe: "Если написано `class Cat : Animal`, какое утверждение верно?",
    codeLang: "csharp",
    code: `public class Animal
{
}

public class Cat : Animal
{
}`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`Cat` - это тип, производный от `Animal`" },
      { key: "B", text: "`Animal` - это тип, производный от `Cat`" },
      { key: "C", text: "Нет никакой связи между `Cat` и `Animal`" },
      { key: "D", text: "Это верно только в том случае, если у них одинаковое количество полей." },
    ],
    correctKey: "A",
    explanationHe: "Значение наследования заключается в том, что класс дочернего элемента является особым типом класса родителя. Поэтому `Cat` является типом `Animal`.",
    tags: ["concept", "is-a"],
  },
  {
    id: 6,
    title: "Вопрос 6: Для чего используется наследование?",
    promptHe: "Каковы основные преимущества наследования в примере, где и `Dog`, и `Cat` должны иметь метод `Eat()`?",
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
      { key: "A", text: "Можно написать метод `Eat()` один раз в классе `Animal` и использовать его как в классе `Dog`, так и в классе `Cat`." },
      { key: "B", text: "Наследование заставляет программу всегда работать быстрее" },
      { key: "C", text: "Наследование отменяет необходимость создания объектов" },
      { key: "D", text: "Наследование делает все поля приватными" },
    ],
    correctKey: "A",
    explanationHe: "Наследование позволяет повторно использовать общий код. Вместо того, чтобы писать `Eat()` снова и снова в каждой классе, вы пишете его один раз в базовом классе.",
    tags: ["reuse", "inheritance"],
  },
];

window.QUIZ_LABELS = {
  title: "Базовый пример наследования",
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
    questions: window.QUIZ_QUESTIONS,
    labels: window.QUIZ_LABELS,
    revealDelayMs: 250,
    dir: "ltr"
  });
</script>
