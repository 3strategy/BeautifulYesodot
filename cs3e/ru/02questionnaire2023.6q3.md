---
layout: page
title: Экзамен 2023 — автомобили и камеры
share-description: שאלון אינטראקטיבי על CarInfo ו-CameraInfo מבגרות קיץ תשפ"ג שאלה 3, עם תרגול על מערך עצמים, פעולות בוליאניות וספירת ערים ייחודיות.
full-width: true
mathjax: true
lang: ru
translation_of: /interactive/02questionnaire2023.6q3/
---

<!-- interactive -->

{: .box-note}
Этот опрос основан на экзамене "Summer 2023" вопрос 3 (`CarInfo / CameraInfo`), но он разработан в основном для...
Практикуйте переход от мышления об одном объекте к мышлению об массиве объектов:
- На уровне `CarInfo`: Произошло ли какое-либо нарушение для данного автомобиля?
- На уровне `CameraInfo`: Все ли автомобили, сфотографированные на этой камере, исправны?
- На уровне `LegalCities`: Как подсчитывать уникальные города, когда в них установлено несколько камер?

Предположения:
- У каждой свойство есть `Get` и `Set`
- `privateCar == true` означает, что это автомобиль
- Автомобиль совершил нарушение, если он был частным и/или если он превысил разрешенную скорость.
- В массиве `cameras` могут быть несколько элементов с одинаковым кодом города.

Вопросы 1-3 касаются `Illegal(maxSpeed)`.
Вопросы 4-6 сосредоточены на `AllGood()`.
Вопросы 7-10 посвящены `LegalCities(...)` и подсчету уникальных городов.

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
Источник вопроса:
[PDF]({{ '/bagruyot/2023.6.381/q3.pdf' | relative_url }}#page=1)

<object
  class="questionnaire-source-viewer"
  data="{{ '/bagruyot/2023.6.381/q3.pdf' | relative_url }}#page=1"
  type="application/pdf"
  aria-label="Олимпиада 2023, лето, вопрос 3">
  <p>
    Если PDF не загружен на странице, откройте...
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
    title: "Вопрос 1: Условие `Illegal()`",
    promptHe: "Какой оператор подходит для определения передачи в вопросе?",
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
    explanationHe: "Согласно вопросу, достаточно, чтобы выполнялось хотя бы одно из двух условий: наличие приватного члена или превышение его скорости.",
    tags: ["Illegal", "boolean", "CarInfo"],
  },
  {
    id: 2,
    title: "Вопрос 2: Автомобиль, движущийся с нормальной скоростью",
    promptHe: "Что вернет запрос, если автомобиль не превысил разрешенную скорость?",
    codeLang: "csharp",
    code: `privateCar = true
speed = 60
maxSpeed = 90

car.Illegal(maxSpeed)`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`false`, так как скорость нормальная" },
      { key: "B", text: "`true`, поскольку наличие автомобиля на общественном транспорте уже считается нарушением" },
      { key: "C", text: "`true` только если `speed == maxSpeed`" },
      { key: "D", text: "Ошибка компиляции" },
    ],
    correctKey: "B",
    explanationHe: "В этом вопросе автомобиль, движущийся по маршруту общественного транспорта, считается нарушением, даже если он движется с нормальной скоростью.",
    tags: ["Illegal", "private car", "traffic rule"],
  },
  {
    id: 3,
    title: "Вопрос 3: Автобус высокой скорости",
    promptHe: "Что вернет запрос, если автомобиль был общественным, но превысил разрешенную скорость?",
    codeLang: "csharp",
    code: `privateCar = false
speed = 95
maxSpeed = 90

car.Illegal(maxSpeed)`,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "`false`, потому что он не является приватным" },
      { key: "B", text: "`true`, поскольку даже исключение из-за скорости само по себе достаточно" },
      { key: "C", text: "`true` только если он также является приватным" },
      { key: "D", text: "`false`, так как нужно проверять только город" },
    ],
    correctKey: "B",
    explanationHe: "Также, если общественный транспорт превышает разрешенную скорость, он будет считаться виновником нарушения.",
    tags: ["Illegal", "speed", "or condition"],
  },
  {
    id: 4,
    title: "Вопрос 4: Что проверяется внутри `AllGood()`?",
    promptHe: "Какая строка подходит внутри цикла `AllGood()`?",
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
    explanationHe: "Необходимо спросить о каждом автомобиле, не нарушал ли он скоростной режим, установленный для текущей камеры.",
    tags: ["AllGood", "Illegal", "CameraInfo"],
  },
  {
    id: 5,
    title: "Вопрос 5: Что вернет неправильная версия?",
    promptHe: "Предположим, что вы случайно написали `AllGood()` следующим образом:",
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
      { key: "A", text: "Метод проверит правильность всех компонентов" },
      { key: "B", text: "Метод вернет `true`, если первый элемент валиден, даже если за ним следует недействительный элемент." },
      { key: "C", text: "Этот метод всегда возвращает `false`" },
      { key: "D", text: "Этот метод не будет скомпилирован" },
    ],
    correctKey: "B",
    explanationHe: "Это та же ошибка `return` в начале: если первый элемент валиден, возвращаем `true` сразу, не проверяя остальные элементы.",
    tags: ["AllGood", "bug", "loop"],
  },
  {
    id: 6,
    title: "Вопрос 6: Правильный исправление для `AllGood()`",
    promptHe: "Какая версия исправляет метод так, чтобы он проверял все компоненты камеры?",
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
    explanationHe: "Таким образом, возвращается `false` сразу, как только обнаружена одна ошибка, и только если все элементы успешно прошли проверку, возвращается `true`.",
    tags: ["AllGood", "fix", "array scan"],
  },
  {
    id: 7,
    title: "Вопрос 7: Что на самом деле подсчитывается в `LegalCities()`?",
    promptHe: "Есть несколько камер, и может быть, в одном городе их больше одной. Какую функцию нужно вернуть?",
    codeLang: "csharp",
    code: `public static int LegalCities(CameraInfo[] cameras)`,
    answerColumns: 1,
    choicesDir: "ltr",
    choices: [
      { key: "A", text: "Возвращает количество камер, для которых `AllGood()` возвращает `true`" },
      { key: "B", text: "Количество различных городов, в которых ни одна из камер в этом городе не зафиксировала нарушения" },
      { key: "C", text: "Количество общедоступных автомобилей во всем массиве" },
      { key: "D", text: "Всегда 100, потому что есть 100 кодов городов" },
    ],
    correctKey: "B",
    explanationHe: "Счёт ведётся для уникальных городов, а не для камер. Если в каком-то городе несколько камер, город будет посчитан только один раз, и только если ни одна из камер в этом городе не зафиксировала нарушение.",
    tags: ["LegalCities", "unique cities", "aggregation"],
  },
  {
    id: 8,
    title: "Вопрос 8: Пример с двумя камерами в одном городе",
    promptHe: "Что вернет `LegalCities()` в следующем случае?",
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
    explanationHe: "Город 7 не считается законным, так как в одной из его камер была зафиксирована незаконная деятельность. Город 12 считается законным, поэтому результат - 1.",
    tags: ["LegalCities", "duplicate city", "counting"],
  },
  {
    id: 9,
    title: "Вопрос 9: Обозначение проблемного города",
    promptHe: "Если используется булев массив размером 100, какая строка подходит для обозначения города, где была совершена преступность?",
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
    explanationHe: "Необходимо указывать по коду города камеры, а не по её местоположению в массиве.",
    tags: ["LegalCities", "helper array", "city code"],
  },
  {
    id: 10,
    title: "Вопрос 10: Полное изображение",
    promptHe: "Что вернет `LegalCities()` для следующих камер?",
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
    explanationHe: "Город 5 является допустимым и подсчитывается только один раз, несмотря на то, что в нем две камеры. Город 8 недопустим. Город 9 допустим. Следовательно, результат равен 2.",
    tags: ["summary", "LegalCities", "distinct count"],
  },
];

window.QUIZ_LABELS = {
  title: "Опрос CarInfo / CameraInfo - экзамен 2023-6/3",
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
