---
layout: page
title: Экзамен 2018 — аэропорт и рейсы
share-description: שאלון אינטראקטיבי על Time, Flight ו-Airport מבגרות קיץ תשע"ח שאלה 3, עם תרגול על עצם בתוך עצם, מערך עצמים ולולאת חיפוש.
full-width: true
mathjax: true
lang: ru
translation_of: /interactive/02questionnaire2018.6q3/
---

<!-- interactive -->

{: .box-note}
Этот опрос основан на экзамене "Time / Flight / Airport" (лет, полёты, аэропорт) из летнего семестра 2018 года, но здесь цель...
Практиковать в основном три концепции:
- Объект внутри объекта: у каждого `Flight` есть `Time`
- Массив объектов: у класса `Airport` есть `Flight[]`
- Поиск в массиве, чтобы избежать преждевременного возврата ошибки `return`

Предположения:
- У каждой свойство есть `Get` и `Set`
- `Time` принимает час и минуту, и если какое-либо значение недействительно, оно заменяется на `0`
- В классе `Airport` нет элементов `null` в массиве `flights`

Вопросы 1 и 2 фокусируются на конструкторе `Time`.
Вопросы 3-4 фокусируются на структуре `Flight` и вложенных вызовах.
Вопросы 5-8 посвящены ошибке и исправлению `IsFly()`.
Вопросы 9-10 суммируют структуру объектов и доступ к данным.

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
Источник вопроса:
[PDF]({{ '/bagruyot/2018.6.381/q3.pdf' | relative_url }}#page=1)

<object
  class="questionnaire-source-viewer"
  data="{{ '/bagruyot/2018.6.381/q3.pdf' | relative_url }}#page=1"
  type="application/pdf"
  aria-label="Вопрос 3, экзамен "Летняя сессия 2018", 2018":
  <p>
    Если PDF не загружен на странице, откройте...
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
    title: "Вопрос 1: Недопустимое значение часа",
    promptHe: "Что нужно сделать в конструкторе `Time` при вызове `new Time(25, 10)`?",
    codeLang: "csharp",
    code: `Time t = new Time(25, 10);`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Объект будет сохранен со значениями `hour = 25`, `minute = 10`" },
      { key: "B", text: "Объект будет инициализирован со значениями `hour = 0`, `minute = 10`" },
      { key: "C", text: "Объект будет инициализирован со значениями `hour = 0`, `minute = 0`" },
      { key: "D", text: "Будет выдана ошибка компиляции" },
    ],
    correctKey: "B",
    explanationHe: "Значение 25 недействительно, поэтому только `hour` заменяется на `0`. Значение 10 действительно, поэтому остается 10.",
    tags: ["Time", "constructor", "validation"],
  },
  {
    id: 2,
    title: "Вопрос 2: Недопустимое значение минуты",
    promptHe: "Что нужно сделать в конструкторе `Time` при вызове `new Time(14, 75)`?",
    codeLang: "csharp",
    code: `Time t = new Time(14, 75);`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Объект будет инициализирован со значениями `hour = 14`, `minute = 0`" },
      { key: "B", text: "Объект будет инициализирован со значениями `hour = 0`, `minute = 75`" },
      { key: "C", text: "Объект будет инициализирован со значениями `hour = 0`, `minute = 0`" },
      { key: "D", text: "Объект будет сохранен со значениями `hour = 14`, `minute = 75`" },
    ],
    correctKey: "A",
    explanationHe: "Минута 75 не является допустимой, поэтому заменяется на `0`. Час 14 является допустимым, поэтому остается 14.",
    tags: ["Time", "constructor", "minute"],
  },
  {
    id: 3,
    title: "Вопрос 3: Какой поле представляет собой внутренний объект?",
    promptHe: "Какое свойство в классе `Flight` является объектом другого типа, а не числом или строкой?",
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
    explanationHe: "Каждому экземпляру типа `Time` соответствует время полета, то есть `Flight` содержит внутренний объект.",
    tags: ["Flight", "nested object", "Time"],
  },
  {
    id: 4,
    title: "Вопрос 4: Какой объект вызывает метод `GetMinute()`?",
    promptHe: "Что верно для вызова `flights[2].GetFlightTime().GetMinute()`?",
    codeLang: "csharp",
    code: `flights[2].GetFlightTime().GetMinute()`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`GetMinute()` вызывается для объекта `Airport`" },
      { key: "B", text: "`GetMinute()` вызывается для объекта `Flight`, находящегося в `flights[2]`" },
      { key: "C", text: "`GetMinute()` вызывается для объекта `Time`, возвращаемого функцией `GetFlightTime()`" },
      { key: "D", text: "`GetMinute()` вызывается для массива `flights`" },
    ],
    correctKey: "C",
    explanationHe: "Вызов `GetFlightTime()` возвращает объект типа `Time`, и на нём вызывается метод `GetMinute()`.",
    tags: ["nested calls", "Flight", "Time"],
  },
  {
    id: 5,
    title: "Вопрос 5: Что вернет неправильная функция?",
    promptHe: "Что вернет указанный метод для массива, где имена элементов: `Cloud`, затем `Air`, затем `Sky`, затем `Travel`?",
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
      { key: "C", text: "Зависит только от третьего полета" },
      { key: "D", text: "Ошибка времени выполнения" },
    ],
    correctKey: "B",
    explanationHe: "Первый проход: `Cloud`, а не `Sky`. Поэтому, уже в первой итерации, выполняется `return false`, и дальнейший поиск в массиве не продолжается.",
    tags: ["IsFly", "bug", "loop"],
  },
  {
    id: 6,
    title: "Вопрос 6: Что именно является ошибкой?",
    promptHe: "Почему метод `IsFly()` неправильный?",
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
      { key: "A", text: "Запрещено использовать цикл `for` для массива объектов" },
      { key: "B", text: "Сравнение с \"\\<Sky\\>\" должно происходить вне цикла" },
      { key: "C", text: "`return false` находится внутри цикла, поэтому операция прекращается после первого неудачного теста." },
      { key: "D", text: "Необходимо проверять `destination`, а не `name`" },
    ],
    correctKey: "C",
    explanationHe: "Чтобы искать во всем массиве, можно вернуть `true`, когда найдена совпадение, но `false` нужно возвращать только после того, как мы закончили проверку всех элементов.",
    tags: ["IsFly", "control flow", "bug"],
  },
  {
    id: 7,
    title: "Вопрос 7: Правильный исправление",
    promptHe: "Какая версия исправляет метод, чтобы он проверял все рейсы?",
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
    explanationHe: "Таким образом, мы продолжаем перебирать все полеты, пока не найдем `Sky`. Если мы завершили цикл и не нашли, только тогда возвращаем `false`.",
    tags: ["IsFly", "fix", "array scan"],
  },
  {
    id: 8,
    title: "Вопрос 8: Когда неправильный метод успешно выполняется?",
    promptHe: "В каком случае метод, возвращающий неверное значение, всё же вернёт `true`?",
    codeLang: "csharp",
    code: `if (this.flights[i].GetName() == "Sky")
    return true;
return false;`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Если в каком-то месте массива есть `Sky`" },
      { key: "B", text: "Только если `Sky` находится в первом элементе массива" },
      { key: "C", text: "Только если `Sky` находится в последнем элементе" },
      { key: "D", text: "Никогда" },
    ],
    correctKey: "B",
    explanationHe: "Метод фактически проверяет только первый элемент. Если в этом элементе есть `Sky`, он возвращает `true`; в противном случае возвращает `false` сразу.",
    tags: ["IsFly", "first element", "bug"],
  },
  {
    id: 9,
    title: "Вопрос 9: Доступ к вложенным данным",
    promptHe: "Какой оператор проверяет, является ли текущий объект экземпляром класса `Sky`, и имеет ли он время полета ровно `08:30`?",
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
    explanationHe: "Час и минута находятся внутри объекта `Time`, поэтому нужно получить к ним доступ через метод `GetFlightTime()`.",
    tags: ["nested calls", "Flight", "Time access"],
  },
  {
    id: 10,
    title: "Вопрос 10: Полная структура изображения",
    promptHe: "Какое утверждение правильно описывает структуру объектов в вопросе?",
    codeLang: "csharp",
    code: `Airport -> flights[]
Flight -> flightTime`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`Airport` содержит массив объектов типа `Flight`, и каждый `Flight` содержит один объект типа `Time`." },
      { key: "B", text: "`Airport` содержит один объект типа `Time`, и каждый `Time` содержит массив объектов типа `Flight`" },
      { key: "C", text: "`Flight` содержит массив объектов `Airport`, и каждый `Airport` содержит объект `Time`." },
      { key: "D", text: "`Time` - это единственная класс, у которой есть внутренние объекты." },
    ],
    correctKey: "A",
    explanationHe: "Это именно тот шаблон контейнера объектов: `Airport` хранит массив `Flight[]`, и каждый `Flight` содержит внутренний объект `Time`.",
    tags: ["summary", "composition", "array of objects"],
  },
];

window.QUIZ_LABELS = {
  title: "Опрос Time / Flight / Airport - экзамен 2018-6/3",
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
