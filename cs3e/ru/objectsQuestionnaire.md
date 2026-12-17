---
layout: page
title: Тест по инкапсуляции
mathjax: true
lang: ru
translation_of: /interactive/objectsQuestionnaire/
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
    title: "Задача 1: Ошибка доступа",
    promptHe: "Что произойдет в указанной строке?",
    codeLang: "csharp",
    code: `public class Player {
    private int score;
}

// В другом классе (Main):
Player p1 = new Player();
p1.score = 100; // <--- эта строка`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Код будет выполнен, и результат будет 100" },
      { key: "B", text: "Ошибка компиляции - доступ запрещён" },
      { key: "C", text: "Значение останется равным 0" },
      { key: "D", text: "Произошла ошибка выполнения" },
    ],
    correctKey: "B",
    explanationHe: "Поле `score` объявлено как `private`, поэтому к нему нельзя получить доступ напрямую из другого класса. Строка, помеченная как \"тег\", вызовет ошибку компиляции.",
    tags: ["private", "encapsulation", "fields"],
  },
  {
    id: 2,
    title: "Задача 2: Использование Setter",
    promptHe: "Каким будет значение `score` после выполнения этих двух строк?",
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
    explanationHe: "После `SetScore(80)` значение равно 80. Затем `GetScore()` возвращает 80, добавляет 10, и `SetScore(...)` обновляет `score` до 90.",
    tags: ["setters", "getters", "methods"],
  },
  {
    id: 3,
    title: "Задача 3: Конструктор",
    promptHe: "Какое значение будет возвращено, если сейчас выполнить `s.GetGrade()`?",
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
    explanationHe: "Конструктор принимает значение 95 и сохраняет его в поле `grade`, поэтому вызов `s.GetGrade()` вернет 95.",
    tags: ["constructors", "this", "getters"],
  },
  {
    id: 4,
    title: "Задача 4: Защита данных",
    promptHe: "Почему использовать `private` и метод `setAge(int a)` вместо прямого доступа к свойству?",
    codeLang: "csharp",
    code: `private int age;

public void setAge(int a) {
    if (a >= 0) {
        age = a;
    }
}`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Чтобы код выполнялся быстрее" },
      { key: "B", text: "Чтобы мы могли проверить валидность перед обновлением, например, чтобы возраст не был отрицательным" },
      { key: "C", text: "Потому что нельзя определить числа в private" },
      { key: "D", text: "Чтобы уменьшить объем памяти, используемый объектом" },
    ],
    correctKey: "B",
    explanationHe: "Сочетание `private` с сеттером позволяет контролировать обновление данных и проверять, является ли оно допустимым перед сохранением. Это позволяет предотвратить некорректные значения, такие как отрицательный возраст.",
    tags: ["encapsulation", "validation", "setters"],
  },
  {
    id: 5,
    title: "Задача 5: Копирование объектов",
    promptHe: "Что вернет `a1.GetBalance()` в конце кода?",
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
    explanationHe: "После `a1 = a2`, оба переменные ссылаются на один и тот же объект. Поэтому, когда `a2` обновляется до значения 1200, и `a1.GetBalance()` также возвращает 1200.",
    tags: ["objects", "references", "assignment"],
  },
];

window.QUIZ_LABELS = {
  title: "Задача инкапсуляции",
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
