---
layout: page
title: 11.3в. Разбор урока 19 февраля
subtitle: Поле current, static, пример Sprite и разбор задач
lang: ru
translation_of: /cs3e/Objects_03c_19.2.26/
---

{: .box-note}
На примерах из занятия вы проследите, какой объект хранит данные, кто меняет его состояние и где удобнее разместить метод.

[Предыдущая глава — 11.3б. Как объект Sprite рисует себя]({{ '/cs3e/ru/Objects_03bSpriteDemo/' | relative_url }}){: data-sequence-nav="prev"}

## Итог урока (26.02.19)

[На записи](https://youtu.be/x9I7fFlODqc?t=4) четыре части: повторение current и static, программирование со Sprite, разбор отправленного решения и письменное решение экзаменационных задач.

### 1) Краткое описание: `current` и `static`

[Вспомните поле current](https://youtu.be/x9I7fFlODqc?t=18): оно [указывает на следующую свободную ячейку](https://youtu.be/x9I7fFlODqc?t=43), если элементы лежат [подряд без пропусков](https://youtu.be/x9I7fFlODqc?t=52). Затем разберите [смысл static](https://youtu.be/x9I7fFlODqc?t=72), [статическое поле](https://youtu.be/x9I7fFlODqc?t=82) и [выдачу порядковых номеров](https://youtu.be/x9I7fFlODqc?t=89). Проверьте [объявление метода](https://youtu.be/x9I7fFlODqc?t=127): статическое поле существует [в одном экземпляре для всего класса](https://youtu.be/x9I7fFlODqc?t=181); к нему обращаются [по имени класса](https://youtu.be/x9I7fFlODqc?t=532).

### 2) Не спрашивайте, говорите (Don't Ask, Tell) в контексте Live Coding (Sprite)

[Принцип Tell, Don’t Ask](https://youtu.be/x9I7fFlODqc?t=797) предлагает [поручить работу объекту, который хранит данные](https://youtu.be/x9I7fFlODqc?t=859). Размещайте [методы рядом с данными](https://youtu.be/x9I7fFlODqc?t=869), чтобы сократить число значений, передаваемых [между методами](https://youtu.be/x9I7fFlODqc?t=883).

В примере [Sprite](https://youtu.be/x9I7fFlODqc?t=919) из [главы о спрайтах](/cs3e/ru/Objects_03bSpriteDemo/) координаты x и y имеют [тип double для плавного движения](https://youtu.be/x9I7fFlODqc?t=961). Задайте [границы maxX и maxY](https://youtu.be/x9I7fFlODqc?t=1052) и [скорости dx и dy](https://youtu.be/x9I7fFlODqc?t=2188). На каждом шаге [обновляйте обе координаты](https://youtu.be/x9I7fFlODqc?t=2271), затем объедините движение и рисование [в одном методе](https://youtu.be/x9I7fFlODqc?t=2581). Проверьте случай [слишком большого dx](https://youtu.be/x9I7fFlODqc?t=2700) и вернитесь к [принципу распределения обязанностей](/cs3e/ru/Objects_03_DontAskTell/).

### 3) Отладка кода студента (из учебника)

В задании 11y4, вопрос 2 на [CodeClassroom](https://codeclassroom.io), [откройте отправленное решение](https://youtu.be/x9I7fFlODqc?t=4041). Проверьте [имя type и его тип](https://youtu.be/x9I7fFlODqc?t=4200), прочитайте [expected true but was false](https://youtu.be/x9I7fFlODqc?t=4560), затем найдите [пропущенный static](https://youtu.be/x9I7fFlODqc?t=4605). В коде осталась [вторая копия шаблона](https://youtu.be/x9I7fFlODqc?t=4639). Требуемые методы находятся [в главном классе, за пределами Bicycle](https://youtu.be/x9I7fFlODqc?t=4680). Соответственно, [объявите их статическими](https://youtu.be/x9I7fFlODqc?t=4742).

### 4) "Учитель решает задачу на доске" + 3 задачи из экзамена

Посмотрите, как [записывается решение на доске](https://youtu.be/x9I7fFlODqc?t=3818). Сравните [письменную работу с работой в среде разработки](https://youtu.be/x9I7fFlODqc?t=6287) и попробуйте [проверить свой код на бумаге или в Блокноте](https://youtu.be/x9I7fFlODqc?t=6308).

**Решенные задачи:**

1. Экзамен 2017, вариант 381, [задача 2](/bagruyot/2017.6.381/q2.pdf). [Прочитайте условие](https://youtu.be/x9I7fFlODqc?t=3970), [разделите задачу на шаги](https://youtu.be/x9I7fFlODqc?t=5117), затем запишите [объявления классов и конструкторы](https://youtu.be/x9I7fFlODqc?t=5162) и [сверьте ход решения](https://youtu.be/x9I7fFlODqc?t=6126).
2. Экзамен 2023, вариант 371, [задача 4](/bagruyot/2023.6.371/q4.pdf). [Откройте условие](https://youtu.be/x9I7fFlODqc?t=7466), определите, [в каком классе разместить метод](https://youtu.be/x9I7fFlODqc?t=7631), вычислите разности, проверив [границу цикла](https://youtu.be/x9I7fFlODqc?t=7975), и разберите, [почему нужен else if](https://youtu.be/x9I7fFlODqc?t=8284).
3. Экзамен 2023, вариант 371, [задача 5](/bagruyot/2023.6.371/q5.pdf). [Прочитайте условие](https://youtu.be/x9I7fFlODqc?t=8647), объявите [внешний статический метод](https://youtu.be/x9I7fFlODqc?t=8815) и используйте best, чтобы [найти того, кто вошёл первым](https://youtu.be/x9I7fFlODqc?t=8957). Разберите [вызов MyTime.Before по частям](https://youtu.be/x9I7fFlODqc?t=9303), [выведите результат](https://youtu.be/x9I7fFlODqc?t=9397) и [сверьте номер задачи](https://youtu.be/x9I7fFlODqc?t=9447).

**В итоге: Мы говорили о:**

- [Принцип Tell, Don’t Ask](https://youtu.be/x9I7fFlODqc?t=802)
- [Отладка отправленного решения](https://youtu.be/x9I7fFlODqc?t=4639)
- [Письменное решение экзаменационной задачи](https://youtu.be/x9I7fFlODqc?t=6126)

[Следующая глава — 11.4. Поля и свойства в C#]({{ '/cs3e/ru/Objects_04_in_csharp/' | relative_url }}){: data-sequence-nav="next"}
