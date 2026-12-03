(function () {
    const local = (original, russian) => document.documentElement.lang === "ru" ? russian : original;

    const SUCCESS = 'is-good';
    const ERROR = 'is-bad';
    const NOTE = 'is-note';

    const gameData = {
        strings: [
            {
                kind: 'pick-char',
                title: local('שלב 1: התא הראשון הוא אינדקס 0', "Уровень 1. Индекс первого символа"),
                story: local('המחרוזת מוצגת כתאים בזיכרון. המספר מעל כל תא הוא האינדקס שלו.', "Строка показана как ряд ячеек. Над каждой ячейкой указан её индекс."),
                task: local('לחצו על התא ש־s[0] קורא.', "Нажмите на ячейку, которую читает s[0]."),
                code: 'string s = "CODE";\nConsole.WriteLine(s[0]);',
                value: 'CODE',
                targetIndex: 0,
                good: local('נכון. התא הראשון נמצא באינדקס 0.', "Верно. Первый символ имеет индекс 0."),
                bad: local('כמעט. ב־C# האינדקס הראשון הוא 0.', "Попробуйте ещё раз. В C# первый индекс равен 0.")
            },
            {
                kind: 'pick-char',
                title: local('שלב 2: סופרים מ־0, לא מ־1', "Уровень 2. Счёт начинается с нуля"),
                story: local('האינדקס הוא מיקום, אבל הספירה מתחילה מאפס.', "Индекс указывает позицию символа. Отсчёт начинается с нуля."),
                task: local('לחצו על התא ש־word[3] קורא.', "Нажмите на ячейку, которую читает word[3]."),
                code: 'string word = "array";\nConsole.WriteLine(word[3]);',
                value: 'array',
                targetIndex: 3,
                good: local('נכון. word[3] הוא התו הרביעי.', "Верно. word[3] — четвёртый символ."),
                bad: local('בדקו את המספר שמעל התא. אינדקס 3 הוא התו הרביעי.', "Посмотрите на номера ячеек. Индекс 3 соответствует четвёртому символу.")
            },
            {
                kind: 'pick-char',
                title: local('שלב 3: האינדקס האחרון', "Уровень 3. Последний индекс"),
                story: local('Length הוא מספר התווים. האינדקס האחרון קטן ממנו באחד.', "Length показывает число символов. Последний индекс на единицу меньше."),
                task: local('לחצו על התא ש־name[name.Length - 1] קורא.', "Нажмите на ячейку, которую читает name[name.Length - 1]."),
                code: 'string name = "Tamar";\nConsole.WriteLine(name[name.Length - 1]);',
                value: 'Tamar',
                targetIndex: 4,
                good: local('בדיוק. Length הוא 5, ולכן האינדקס האחרון הוא 4.', "Верно. Длина равна 5, поэтому последний индекс равен 4."),
                bad: local('האינדקס האחרון הוא Length - 1.', "Последний индекс равен Length - 1.")
            },
            {
                kind: 'choice',
                title: local('שלב 4: הגבול הימני', "Уровень 4. Правая граница"),
                story: local('אפשר לגשת רק לאינדקסים הקיימים.', "Обратиться можно только к существующему индексу."),
                task: local('מה יקרה בשורה שמנסה לקרוא s[s.Length]?', "Что произойдёт при чтении s[s.Length]?"),
                code: 'string s = "debug";\nConsole.WriteLine(s[s.Length]);',
                value: 'debug',
                choices: [
                    { label: local('יודפס g', "Выведется g"), correct: false },
                    { label: local('יודפס רווח', "Выведется пробел"), correct: false },
                    { label: local('שגיאת זמן ריצה: IndexOutOfRangeException', "Ошибка во время выполнения: IndexOutOfRangeException"), correct: true }
                ],
                good: local('נכון. s.Length הוא 5, אבל האינדקסים החוקיים הם 0 עד 4.', "Верно. s.Length равно 5, а допустимые индексы — от 0 до 4."),
                bad: local('לא. s.Length הוא כבר מחוץ למחרוזת.', "Индекс s.Length уже за пределами строки.")
            },
            {
                kind: 'choice',
                title: local('שלב 5: מחרוזת היא לקריאה לפי אינדקס', "Уровень 5. Чтение символа по индексу"),
                story: local('מחרוזת דומה למערך כאשר קוראים ממנה, אבל לא כאשר כותבים לתוכה.', "Из строки можно читать по индексу, как из массива. Но заменить один её символ присваиванием нельзя."),
                task: local('מה הבעיה בקוד?', "В чём ошибка?"),
                code: 'string s = "cat";\ns[1] = \'u\';',
                value: 'cat',
                choices: [
                    { label: local('הקוד משנה את cat ל־cut', "Строка cat изменится на cut"), correct: false },
                    { label: local('שגיאת קומפילציה: אי אפשר להשמות לתו במחרוזת', "Ошибка компиляции: символу строки нельзя присвоить значение"), correct: true },
                    { label: local('השורה מדפיסה u', "Выведется u"), correct: false }
                ],
                good: local('נכון. string מאפשר s[i] לקריאה, לא לכתיבה.', "Верно. С помощью s[i] можно прочитать символ строки."),
                bad: local('במחרוזת לא ניתן לבצע s[1] = ...', "Запись s[1] = ... для строки недопустима.")
            },
            {
                kind: 'sequence',
                title: local('שלב 6: בונים פלט מכמה גישות ישירות', "Уровень 6. Собираем вывод по символам"),
                story: local('כל Write קורא תו אחד לפי אינדקס. יחד הם יוצרים פלט.', "Каждый вызов Write выводит один символ по его индексу."),
                task: local('לחצו על התאים לפי סדר ההדפסה וצרו את הפלט.', "Нажимайте на ячейки в том порядке, в котором программа выводит символы."),
                code: 'string s = "LOOPS";\nConsole.Write(s[4]);\nConsole.Write(s[1]);\nConsole.Write(s[4]);',
                value: 'LOOPS',
                sequence: [4, 1, 4],
                targetWord: 'SOS',
                good: local('נכון. שלוש קריאות ישירות יצרו SOS.', "Верно. Три обращения дали SOS."),
                bad: local('הסדר חשוב. קראו את שורות ה־Write מלמעלה למטה.', "Порядок важен. Читайте команды Write сверху вниз.")
            },
            {
                kind: 'mark-all',
                title: local('שלב 7: התחלה של IndexOf ידני', "Уровень 7. Поиск символа"),
                story: local('לפני שמשתמשים בפעולות מוכנות, אפשר לסרוק אינדקסים ולבדוק s[i].', "Можно перебрать индексы и проверить s[i] для каждого из них."),
                task: local('סמנו את כל התאים שבהם s[i] == \'a\'.', "Отметьте все ячейки, для которых s[i] == 'a'."),
                code: 'string s = "banana";\nfor (int i = 0; i < s.Length; i++)\n{\n    if (s[i] == \'a\')\n        Console.WriteLine(i);\n}',
                value: 'banana',
                targetIndexes: [1, 3, 5],
                good: local('נכון. זה בדיוק הרעיון שמאחורי חיפוש ידני.', "Верно. Так работает поиск перебором."),
                bad: local('צריך לסמן את כל המקומות שבהם התו הוא a, ורק אותם.', "Отметьте все позиции символа a и только их.")
            }
        ],
        arrays: [
            {
                kind: 'pick-array',
                title: local('שלב 1: מערך הוא שורת תאים', "Уровень 1. Элементы массива"),
                story: local('כל איבר במערך נמצא בתא עם אינדקס משלו.', "У каждого элемента массива есть свой индекс."),
                task: local('לחצו על התא ש־cars[1] קורא.', "Нажмите на ячейку, которую читает cars[1]."),
                code: 'string[] cars = { "BMW", "Ford", "Kia" };\nConsole.WriteLine(cars[1]);',
                values: ['BMW', 'Ford', 'Kia'],
                targetIndex: 1,
                good: local('נכון. cars[1] הוא Ford.', "Верно. cars[1] содержит Ford."),
                bad: local('בדקו את המספר מעל התא במערך.', "Проверьте номер над ячейкой массива.")
            },
            {
                kind: 'nested-char',
                title: local('שלב 2: מערך של מחרוזות', "Уровень 2. Массив строк"),
                story: local('ביטוי כמו cars[0][1] נקרא בשני צעדים.', "Выражение cars[0][1] вычисляется в два шага."),
                task: local('קודם בחרו את cars[0], ואז את התו [1] בתוך המחרוזת שנבחרה.', "Сначала выберите cars[0], затем символ с индексом 1 в этой строке."),
                code: 'string[] cars = { "BMW", "Ford", "Kia" };\nConsole.WriteLine(cars[0][1]);',
                values: ['BMW', 'Ford', 'Kia'],
                arrayIndex: 0,
                charIndex: 1,
                good: local('נכון. cars[0] הוא BMW, והתו באינדקס 1 הוא M.', "Верно. cars[0] содержит BMW, а символ с индексом 1 — M."),
                bad: local('קראו משמאל לימין בתוך הביטוי: קודם cars[0], אחר כך [1].', "Читайте выражение слева направо: сначала cars[0], затем [1].")
            },
            {
                kind: 'assignment',
                title: local('שלב 3: במערך אפשר לכתוב לתא', "Уровень 3. Запись в массив"),
                story: local('בניגוד למחרוזת, תא במערך ניתן לשינוי.', "Значение в ячейке массива можно изменить."),
                task: local('לחצו על התא שישתנה בעקבות ההשמה.', "Нажмите на ячейку, которая изменится после присваивания."),
                code: 'int[] scores = { 70, 80, 60, 90 };\nscores[2] = 100;',
                values: [70, 80, 60, 90],
                targetIndex: 2,
                newValue: 100,
                good: local('נכון. רק scores[2] השתנה ל־100.', "Верно. Только scores[2] изменилось на 100."),
                bad: local('בצד שמאל של ההשמה נמצא האינדקס של התא המשתנה.', "Индекс изменяемой ячейки указан слева от знака присваивания.")
            },
            {
                kind: 'choice',
                title: local('שלב 4: גם במערך יש גבול', "Уровень 4. Границы массива"),
                story: local('Length הוא מספר האיברים, לא אינדקס חוקי.', "Length показывает число элементов. Такой индекс уже выходит за пределы массива."),
                task: local('מה יקרה בקריאה nums[nums.Length]?', "Что произойдёт при чтении nums[nums.Length]?"),
                code: 'int[] nums = { 4, 8, 15 };\nConsole.WriteLine(nums[nums.Length]);',
                values: [4, 8, 15],
                choices: [
                    { label: local('יודפס 15', "Выведется 15"), correct: false },
                    { label: local('שגיאת זמן ריצה: IndexOutOfRangeException', "Ошибка во время выполнения: IndexOutOfRangeException"), correct: true },
                    { label: local('יודפס 0 כי אין תא כזה', "Выведется 0, так как такой ячейки нет"), correct: false }
                ],
                good: local('נכון. nums.Length הוא 3, והאינדקסים החוקיים הם 0, 1, 2.', "Верно. nums.Length равно 3, а допустимые индексы — 0, 1 и 2."),
                bad: local('האינדקס האחרון הוא nums.Length - 1.', "Последний индекс равен nums.Length - 1.")
            },
            {
                kind: 'mark-all-array',
                title: local('שלב 5: for עובר על אינדקסים', "Уровень 5. Перебор индексов с for"),
                story: local('לולאת for נותנת לנו את i, ולכן אפשר לדעת באיזה תא אנחנו.', "Переменная i показывает, с какой ячейкой работает цикл."),
                task: local('סמנו את התאים שיודפסו.', "Отметьте ячейки, значения которых будут выведены."),
                code: 'int[] nums = { 5, 12, 7, 20, 3 };\nfor (int i = 0; i < nums.Length; i++)\n{\n    if (nums[i] > 10)\n        Console.WriteLine(nums[i]);\n}',
                values: [5, 12, 7, 20, 3],
                targetIndexes: [1, 3],
                good: local('נכון. רק הערכים הגדולים מ־10 הודפסו.', "Верно. Программа выводит только значения больше 10."),
                bad: local('עברו תא תא ובדקו את התנאי nums[i] > 10.', "Проверьте условие nums[i] > 10 для каждой ячейки.")
            },
            {
                kind: 'mode-choice',
                title: local('שלב 6: for או foreach', "Уровень 6. Выбор между for и foreach"),
                story: local('שני הכלים עוברים על מערך, אבל הם לא נותנים לנו אותו מידע.', "Оба цикла перебирают элементы массива. Подумайте, где вам понадобится индекс."),
                task: local('בחרו את הכלי המתאים למשימה: להחליף כל ערך שלילי ב־0.', "Выберите цикл для замены каждого отрицательного значения на 0."),
                code: local('int[] nums = { 4, -2, 7, -5 };\n// צריך לשנות את המערך עצמו', "int[] nums = { 4, -2, 7, -5 };\n// Нужно изменить элементы массива"),
                values: [4, -2, 7, -5],
                correctMode: 'for',
                good: local('נכון. כדי לכתוב לתאים צריך אינדקס, ולכן for מתאים.', "Верно. Для записи в nums[i] нужен индекс, поэтому подходит for."),
                bad: local('foreach נוח לקריאה של ערכים, אבל כאן צריך להשמות לתוך nums[i].', "foreach удобен для чтения значений, а здесь нужно присваивать значения nums[i].")
            },
            {
                kind: 'mode-choice',
                title: local('שלב 7: כשצריך רק ערכים', "Уровень 7. Когда нужны только значения"),
                story: local('כאשר לא צריך אינדקס ולא משנים תאים, foreach מקצר את הרעש.', "Если индекс не нужен и значения не меняются, можно использовать foreach."),
                task: local('בחרו את הכלי המתאים למשימה: להדפיס את כל המכוניות.', "Выберите цикл для вывода всех названий автомобилей."),
                code: local('string[] cars = { "BMW", "Ford", "Kia" };\n// צריך רק לעבור על הערכים ולהדפיס', "string[] cars = { \"BMW\", \"Ford\", \"Kia\" };\n// Нужно только прочитать и вывести значения"),
                values: ['BMW', 'Ford', 'Kia'],
                correctMode: 'foreach',
                good: local('נכון. foreach מתאים כאשר צריך כל ערך, בלי מיקום ובלי השמה לתא.', "Верно. foreach даёт каждое значение, а индекс здесь не нужен."),
                bad: local('for יעבוד, אבל כאן אין צורך באינדקס. foreach הוא הכלי הנקי יותר.', "for тоже сработает. Но для этой задачи достаточно foreach.")
            }
        ]
    };

    function initAllGames() {
        document.querySelectorAll('.index-game[data-game]').forEach((root) => {
            const type = root.getAttribute('data-game');
            if (!gameData[type]) {
                return;
            }
            initGame(root, type, gameData[type]);
        });
    }

    function initGame(root, type, levels) {
        const storeKey = `index-intuition-game:${type}:${window.location.pathname}`;
        const state = loadState(storeKey, levels.length);
        const ctx = {
            root,
            levels,
            storeKey,
            current: state.current,
            solved: state.solved,
            selected: [],
            selectedArrayIndex: null,
            completedCurrent: false
        };

        root.querySelector('[data-action="prev"]').addEventListener('click', () => setLevel(ctx, ctx.current - 1));
        root.querySelector('[data-action="next"]').addEventListener('click', () => setLevel(ctx, ctx.current + 1));
        root.querySelector('[data-action="reset"]').addEventListener('click', () => {
            ctx.solved = {};
            ctx.current = 0;
            saveState(ctx);
            render(ctx);
        });
        root.querySelector('[data-action="check"]').addEventListener('click', () => checkCurrent(ctx));

        render(ctx);
    }

    function render(ctx) {
        const level = ctx.levels[ctx.current];
        ctx.selected = [];
        ctx.selectedArrayIndex = null;
        ctx.completedCurrent = Boolean(ctx.solved[String(ctx.current)]);

        text(ctx, 'score', local(`שלב ${ctx.current + 1} מתוך ${ctx.levels.length}`, `Этап ${ctx.current + 1} из ${ctx.levels.length}`));
        text(ctx, 'story', level.story || '');
        text(ctx, 'task', level.task || level.title);
        text(ctx, 'code', level.code || '');
        setMessage(ctx, ctx.completedCurrent ? local('השלב הזה כבר נפתר. אפשר להמשיך או לנסות שוב.', "Этот этап уже пройден. Можно продолжить или попробовать ещё раз.") : '', NOTE);

        const choices = role(ctx, 'choices');
        choices.innerHTML = '';

        const visual = role(ctx, 'visual');
        visual.innerHTML = '';

        if (level.kind === 'pick-char' || level.kind === 'sequence' || level.kind === 'mark-all') {
            renderStringVisual(ctx, visual, level);
        } else if (level.kind === 'choice') {
            renderChoiceVisual(ctx, visual, choices, level);
        } else if (level.kind === 'pick-array' || level.kind === 'assignment' || level.kind === 'mark-all-array') {
            renderArrayVisual(ctx, visual, level);
        } else if (level.kind === 'nested-char') {
            renderNestedVisual(ctx, visual, level);
        } else if (level.kind === 'mode-choice') {
            renderModeChoice(ctx, visual, choices, level);
        }

        updateButtons(ctx);
    }

    function renderStringVisual(ctx, visual, level) {
        const strip = make('div', 'index-game__strip');
        Array.from(level.value).forEach((char, index) => {
            strip.appendChild(makeCell({
                index,
                value: char,
                onClick: (cell) => handleStringCell(ctx, level, index, cell)
            }));
        });
        visual.appendChild(strip);
        visual.appendChild(lengthLine(`${variableName(level.code)}.Length == ${level.value.length}`));

        if (level.kind === 'sequence') {
            visual.appendChild(make('div', 'index-game__sequence', '', { role: 'sequence' }));
            visual.appendChild(make('div', 'index-game__subline', local(`יעד: ${level.targetWord}`, `Цель: ${level.targetWord}`)));
        }

        if (level.kind === 'mark-all') {
            visual.appendChild(legend());
        }
    }

    function renderChoiceVisual(ctx, visual, choices, level) {
        if (level.value) {
            const strip = make('div', 'index-game__strip');
            Array.from(level.value).forEach((char, index) => {
                strip.appendChild(makeCell({ index, value: char, disabled: true }));
            });
            visual.appendChild(strip);
            visual.appendChild(lengthLine(`Length == ${level.value.length}`));
        } else if (level.values) {
            const strip = make('div', 'index-game__strip');
            level.values.forEach((value, index) => {
                strip.appendChild(makeCell({ index, value, arrayCell: true, disabled: true }));
            });
            visual.appendChild(strip);
            visual.appendChild(lengthLine(`Length == ${level.values.length}`));
        }

        level.choices.forEach((choice) => {
            const button = makeButton(choice.label, '');
            button.addEventListener('click', () => {
                if (choice.correct) {
                    finishLevel(ctx, level.good);
                } else {
                    setMessage(ctx, level.bad, ERROR);
                }
            });
            choices.appendChild(button);
        });
    }

    function renderArrayVisual(ctx, visual, level) {
        const strip = make('div', 'index-game__strip');
        level.values.forEach((value, index) => {
            strip.appendChild(makeCell({
                index,
                value,
                arrayCell: true,
                onClick: (cell) => handleArrayCell(ctx, level, index, cell)
            }));
        });
        visual.appendChild(strip);
        visual.appendChild(lengthLine(`arr.Length == ${level.values.length}`));

        if (level.kind === 'mark-all-array') {
            visual.appendChild(legend());
        }
    }

    function renderNestedVisual(ctx, visual, level) {
        const arrayStrip = make('div', 'index-game__strip');
        level.values.forEach((value, index) => {
            arrayStrip.appendChild(makeCell({
                index,
                value,
                arrayCell: true,
                onClick: (cell) => {
                    ctx.selectedArrayIndex = index;
                    arrayStrip.querySelectorAll('.index-game__cell').forEach((item) => item.classList.remove('is-selected', 'is-wrong'));
                    cell.classList.add(index === level.arrayIndex ? 'is-selected' : 'is-wrong');
                    renderNestedString(ctx, visual, level);
                    if (index !== level.arrayIndex) {
                        setMessage(ctx, level.bad, ERROR);
                    } else {
                        setMessage(ctx, local('נכון. עכשיו בחרו תו בתוך המחרוזת.', "Верно. Теперь выберите символ строки."), NOTE);
                    }
                }
            }));
        });
        visual.appendChild(arrayStrip);
        visual.appendChild(lengthLine(`cars.Length == ${level.values.length}`));
        visual.appendChild(make('div', 'index-game__subline', local('בחרו קודם תא במערך.', "Сначала выберите ячейку массива.")));
        visual.appendChild(make('div', '', '', { role: 'nested-string-host' }));
    }

    function renderNestedString(ctx, visual, level) {
        const host = visual.querySelector('[role="nested-string-host"]');
        host.innerHTML = '';
        const picked = ctx.selectedArrayIndex;
        if (picked === null || picked === undefined) {
            return;
        }

        const word = level.values[picked];
        const strip = make('div', 'index-game__strip');
        Array.from(word).forEach((char, index) => {
            strip.appendChild(makeCell({
                index,
                value: char,
                onClick: (cell) => {
                    if (picked === level.arrayIndex && index === level.charIndex) {
                        cell.classList.add('is-correct');
                        finishLevel(ctx, level.good);
                    } else {
                        cell.classList.add('is-wrong');
                        setMessage(ctx, level.bad, ERROR);
                    }
                }
            }));
        });
        host.appendChild(make('div', 'index-game__subline', local(`המחרוזת שנבחרה: "${word}"`, `Выбранная строка: "${word}"`)));
        host.appendChild(strip);
        host.appendChild(lengthLine(`cars[${picked}].Length == ${word.length}`));
    }

    function renderModeChoice(ctx, visual, choices, level) {
        const strip = make('div', 'index-game__strip');
        level.values.forEach((value, index) => {
            strip.appendChild(makeCell({ index, value, arrayCell: true, disabled: true }));
        });
        visual.appendChild(strip);
        visual.appendChild(make('div', 'index-game__loop-panel', [
            local('<div class="index-game__loop-mode"><h4>for</h4><p>יש i.</p><p>אפשר לקרוא arr[i] וגם לכתוב arr[i] = ...</p></div>', "<div class=\"index-game__loop-mode\"><h4>for</h4><p>Доступен индекс i.</p><p>Можно читать arr[i] и выполнять присваивание arr[i] = ...</p></div>"),
            local('<div class="index-game__loop-mode"><h4>foreach</h4><p>יש ערך נוכחי.</p><p>נוח להדפסה או חישוב, בלי מיקום.</p></div>', "<div class=\"index-game__loop-mode\"><h4>foreach</h4><p>Доступно текущее значение.</p><p>Удобно для вывода и вычислений, когда индекс не нужен.</p></div>")
        ].join('')));

        [
            { mode: 'for', label: local('להשתמש ב־for', "Использовать for") },
            { mode: 'foreach', label: local('להשתמש ב־foreach', "Использовать foreach") }
        ].forEach((item) => {
            const button = makeButton(item.label, '');
            button.addEventListener('click', () => {
                if (item.mode === level.correctMode) {
                    finishLevel(ctx, level.good);
                } else {
                    setMessage(ctx, level.bad, ERROR);
                }
            });
            choices.appendChild(button);
        });
    }

    function handleStringCell(ctx, level, index, cell) {
        if (level.kind === 'pick-char') {
            if (index === level.targetIndex) {
                cell.classList.add('is-correct');
                finishLevel(ctx, level.good);
            } else {
                cell.classList.add('is-wrong');
                setMessage(ctx, level.bad, ERROR);
            }
            return;
        }

        if (level.kind === 'sequence') {
            ctx.selected.push(index);
            cell.classList.add(index === level.sequence[ctx.selected.length - 1] ? 'is-correct' : 'is-wrong');
            updateSequence(ctx, level);
            if (ctx.selected.length === level.sequence.length) {
                checkSequence(ctx, level);
            }
            return;
        }

        if (level.kind === 'mark-all') {
            toggleMark(cell, index, ctx);
        }
    }

    function handleArrayCell(ctx, level, index, cell) {
        if (level.kind === 'pick-array') {
            if (index === level.targetIndex) {
                cell.classList.add('is-correct');
                finishLevel(ctx, level.good);
            } else {
                cell.classList.add('is-wrong');
                setMessage(ctx, level.bad, ERROR);
            }
            return;
        }

        if (level.kind === 'assignment') {
            if (index === level.targetIndex) {
                const valueNode = cell.querySelector('.index-game__value');
                valueNode.textContent = String(level.newValue);
                cell.classList.add('is-correct');
                finishLevel(ctx, level.good);
            } else {
                cell.classList.add('is-wrong');
                setMessage(ctx, level.bad, ERROR);
            }
            return;
        }

        if (level.kind === 'mark-all-array') {
            toggleMark(cell, index, ctx);
        }
    }

    function toggleMark(cell, index, ctx) {
        const exists = ctx.selected.indexOf(index);
        if (exists === -1) {
            ctx.selected.push(index);
            cell.classList.add('is-selected');
        } else {
            ctx.selected.splice(exists, 1);
            cell.classList.remove('is-selected');
        }
    }

    function checkCurrent(ctx) {
        const level = ctx.levels[ctx.current];
        if (level.kind === 'mark-all' || level.kind === 'mark-all-array') {
            const selected = ctx.selected.slice().sort((a, b) => a - b).join(',');
            const target = level.targetIndexes.slice().sort((a, b) => a - b).join(',');
            markCellsAfterCheck(ctx, level.targetIndexes);
            if (selected === target) {
                finishLevel(ctx, level.good);
            } else {
                setMessage(ctx, level.bad, ERROR);
            }
            return;
        }

        if (level.kind === 'sequence') {
            checkSequence(ctx, level);
            return;
        }

        setMessage(ctx, local('בשלב הזה בודקים באמצעות לחיצה על הלוח או על אפשרות.', "На этом этапе нажмите на ячейку или выберите вариант ответа."), NOTE);
    }

    function checkSequence(ctx, level) {
        const ok = level.sequence.length === ctx.selected.length &&
            level.sequence.every((expected, index) => expected === ctx.selected[index]);
        if (ok) {
            finishLevel(ctx, level.good);
        } else {
            setMessage(ctx, level.bad, ERROR);
        }
    }

    function updateSequence(ctx, level) {
        const host = ctx.root.querySelector('[role="sequence"]');
        if (!host) {
            return;
        }
        host.innerHTML = '';
        ctx.selected.forEach((index) => {
            host.appendChild(make('span', 'index-game__token', `${level.value[index]} [${index}]`));
        });
    }

    function markCellsAfterCheck(ctx, targetIndexes) {
        ctx.root.querySelectorAll('.index-game__cell').forEach((cell) => {
            const index = Number(cell.getAttribute('data-index'));
            if (targetIndexes.indexOf(index) !== -1) {
                cell.classList.add('is-correct');
            } else if (cell.classList.contains('is-selected')) {
                cell.classList.add('is-wrong');
            }
        });
    }

    function finishLevel(ctx, message) {
        ctx.solved[String(ctx.current)] = true;
        ctx.completedCurrent = true;
        saveState(ctx);
        setMessage(ctx, message, SUCCESS);
        updateButtons(ctx);
    }

    function setLevel(ctx, nextIndex) {
        ctx.current = Math.min(Math.max(nextIndex, 0), ctx.levels.length - 1);
        saveState(ctx);
        render(ctx);
        ctx.root.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }

    function updateButtons(ctx) {
        const prev = ctx.root.querySelector('[data-action="prev"]');
        const next = ctx.root.querySelector('[data-action="next"]');
        prev.disabled = ctx.current === 0;
        next.disabled = ctx.current === ctx.levels.length - 1;
    }

    function makeCell(options) {
        const button = make('button', `index-game__cell${options.arrayCell ? ' index-game__cell--array' : ''}${String(options.value).length > 4 ? ' index-game__cell--wide' : ''}`);
        button.type = 'button';
        button.setAttribute('data-index', String(options.index));
        button.innerHTML = `<span class="index-game__index">${escapeHtml(String(options.index))}</span><span class="index-game__value">${escapeHtml(String(options.value))}</span>`;
        if (options.disabled) {
            button.disabled = true;
        }
        if (options.onClick) {
            button.addEventListener('click', () => options.onClick(button));
        }
        return button;
    }

    function makeButton(label, variant) {
        const button = make('button', `index-game__btn${variant ? ` index-game__btn--${variant}` : ''}`, label);
        button.type = 'button';
        return button;
    }

    function lengthLine(textValue) {
        return make('div', 'index-game__length-line', textValue);
    }

    function legend() {
        const node = make('div', 'index-game__legend');
        node.innerHTML = [
            local('<span><span class="index-game__swatch index-game__swatch--selected"></span> מסומן</span>', "<span><span class=\"index-game__swatch index-game__swatch--selected\"></span> Выбрано</span>"),
            local('<span><span class="index-game__swatch index-game__swatch--correct"></span> נכון אחרי בדיקה</span>', "<span><span class=\"index-game__swatch index-game__swatch--correct\"></span> Верно после проверки</span>")
        ].join('');
        return node;
    }

    function variableName(code) {
        const match = String(code || '').match(/\bstring\s+([A-Za-z_]\w*)\s*=/);
        return match ? match[1] : 's';
    }

    function role(ctx, name) {
        return ctx.root.querySelector(`[data-role="${name}"]`);
    }

    function text(ctx, name, value) {
        const node = role(ctx, name);
        if (node) {
            node.textContent = value;
        }
    }

    function setMessage(ctx, message, className) {
        const node = role(ctx, 'message');
        node.classList.remove(SUCCESS, ERROR, NOTE);
        if (className) {
            node.classList.add(className);
        }
        node.textContent = message || '';
    }

    function make(tag, className, content, attrs) {
        const node = document.createElement(tag);
        if (className) {
            node.className = className;
        }
        if (content !== undefined) {
            node.innerHTML = content;
        }
        if (attrs) {
            Object.keys(attrs).forEach((key) => node.setAttribute(key, attrs[key]));
        }
        return node;
    }

    function loadState(key, length) {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) {
                return { current: 0, solved: {} };
            }
            const parsed = JSON.parse(raw);
            const current = Number.isInteger(parsed.current) ? parsed.current : 0;
            return {
                current: Math.min(Math.max(current, 0), length - 1),
                solved: parsed.solved && typeof parsed.solved === 'object' ? parsed.solved : {}
            };
        } catch (error) {
            return { current: 0, solved: {} };
        }
    }

    function saveState(ctx) {
        try {
            localStorage.setItem(ctx.storeKey, JSON.stringify({
                current: ctx.current,
                solved: ctx.solved
            }));
        } catch (error) {
            return;
        }
    }

    function escapeHtml(value) {
        return String(value)
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#039;');
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', initAllGames);
    } else {
        initAllGames();
    }
})();
