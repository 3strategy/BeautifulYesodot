---
layout: page
title: Один объект внутри другого
mathjax: true
lang: ru
translation_of: /interactive/nestedObjectsQuestionnaire/
full-width: true
---

<!-- interactive -->

{: .box-note}
Опрос основан на [Вопрос 5 на экзамене летом 2023 года - `MyTime / Parking`]({{ '/bagruyot/2023.6.371/q5.pdf' | relative_url }}).
Стоит сначала определить исходный вопрос и посмотреть, что именно называется: методы, такие как `Before`, `Diff`, `GetIn`, `GetOut`, `GetId` могут использоваться, даже если они не реализованы.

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
    title: "Вопрос 1: Какой объект вызывает метод `Before()`?",
    promptHe: "Что верно для следующей строки?",
    codeLang: "csharp",
    code: `if (p.GetIn().Before(bestCar.GetIn()))
    bestCar = p;`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Метод `Before()` вызывается для объекта `p` типа `Parking`" },
      { key: "B", text: "Метод `Before()` вызывается для объекта, возвращаемого из `p.GetIn()`, типа `MyTime`" },
      { key: "C", text: "Метод `Before()` вызывается для массива `cars`" },
      { key: "D", text: "Метод `Before()` вызывается для каждого идентификатора" },
    ],
    correctKey: "B",
    explanationHe: "`p.GetIn()` возвращает объект типа `MyTime`. На этом объекте вызывается метод `Before(...)`.",
    tags: ["nested calls", "MyTime", "Before"],
  },
  {
    id: 2,
    title: "Вопрос 2: Условие для `First`",
    promptHe: "Какой критерий должен присутствовать в пустом месте, чтобы выбрать автомобиль, который вошел первым?",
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
    explanationHe: "Если время входа `p` раньше, чем время входа `bestCar`, необходимо обновить `bestCar` на `p`.",
    tags: ["Parking", "First", "Before"],
  },
  {
    id: 3,
    title: "Вопрос 3: Что выводится в конце?",
    promptHe: "После того, как мы нашли первый автомобиль, что нужно вывести?",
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
    explanationHe: "В задании требуется вывести номерной знак первой машины, поэтому необходимо использовать `bestCar.GetId()`.",
    tags: ["Parking", "GetId"],
  },
  {
    id: 4,
    title: "Вопрос 4: Реализация `Total()` без взаимодействия с `MyTime`",
    promptHe: "Какой код может быть телом метода `Total()` в классе `Parking`?",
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
    explanationHe: "`GetOut()` и `GetIn()` возвращают объекты типа `MyTime`, и на одном из них можно вызвать `Diff(...)`. Метод возвращает разницу в минутах.",
    tags: ["Parking", "Total", "Diff"],
  },
  {
    id: 5,
    title: "Вопрос 5: Почему не нужно реализовывать `Before` и `Diff`?",
    promptHe: "Какой правильный способ доступа в такой ситуации?",
    codeLang: "csharp",
    code: `// במחלקה MyTime כבר קיימות:
// public bool Before(MyTime other)
// public int Diff(MyTime other)`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Необходимо сначала реализовать `Before` и `Diff`, а затем решить задачу `Parking`" },
      { key: "B", text: "Можно использовать `Before` и `Diff` напрямую, даже не зная, как они реализованы." },
      { key: "C", text: "Не следует использовать их, так как код для них отсутствует" },
      { key: "D", text: "Разрешено использовать только методы `GetIn()` и `GetOut()`" },
    ],
    correctKey: "B",
    explanationHe: "В задаче предоставляется готовый интерфейс. Цель состоит в том, чтобы использовать уже существующие методы, а не углубляться в их внутреннюю реализацию.",
    tags: ["interface", "abstraction", "methods"],
  },
  {
    id: 6,
    title: "Вопрос 6: Та же идея в другом классе",
    promptHe: "Есть массив курсов. Какой критерий выбирает курс, начинающийся раньше всего?",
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

// בתוך לולאה על lessons[i]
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
    explanationHe: "Это точно тот же шаблон, что и в `Parking`: мы получаем объект внутреннего типа `MyTime` и вызываем на нём метод `Before(...)`.",
    tags: ["transfer", "Lesson", "Before"],
  },
  {
    id: 7,
    title: "Вопрос 7: Что возвращает этот вызов?",
    promptHe: "Что представляет собой следующий оператор?",
    codeLang: "csharp",
    code: `p.GetOut().Diff(p.GetIn())`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Количество автомобилей, припаркованных на парковке" },
      { key: "B", text: "Количество минут, в течение которых автомобиль был припаркован" },
      { key: "C", text: "Входит ли машина первой?" },
      { key: "D", text: "Длина номера регистрации" },
    ],
    correctKey: "B",
    explanationHe: "`Diff(...)` возвращает разницу в минутах между двумя значениями `MyTime`, поэтому здесь получается продолжительность парковки автомобиля.",
    tags: ["Diff", "duration", "Parking"],
  },
];

window.QUIZ_LABELS = {
  title: "Объект \"самостоятельно\" внутри объекта - MyTime / Parking",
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
