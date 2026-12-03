---
layout: page
title: 7. Методы — продолжение
subtitle: Необязательные параметры, перегрузка и обобщённые методы
author: Гай Сидес
mathjax: true
lang: ru
translation_of: /cs2/Chapter7FullB/
---

На примере калькулятора вы увидите, как методы упрощают изменение программы. Затем познакомитесь с дополнительными возможностями C#: необязательными параметрами, перегрузкой и обобщёнными методами. Это поможет читать чужой код и примеры на [Stack Overflow](https://stackoverflow.com/).
{: .box-note}

[Предыдущая глава — 7. Методы, параметры и возвращаемые значения]({{ '/cs2/ru/Chapter7Full/' | relative_url }}){: data-sequence-nav="prev"}

Трудно поверить, что ИИ внес такую огромную перемену в нашу жизнь, и мы дошли до этого момента, но я никогда не упоминал о stack**overflow**. Это был сайт, который был центром для всех программистов, учителей и студентов, желающих узнать что-то в области информатики. Я надеюсь, что этот сайт найдет способ выжить. Это был очень важный инструмент - я учил, как им пользоваться. На сайте содержатся все вопросы и ответы, отсортированные по полезности.
{: .box-success}

## 7.4 Практическое занятие: Принцип DRY (Don't Repeat Yourself) {#id7.4}
Из-за длины кода, следующие разделы объединены в аккордеон. Открывайте и закрывайте по мере необходимости. Без контекста (вопрос и варианты решения) резюме не имеет смысла. Так представлен весь раздел.

<details markdown="1">
<summary>Изучение на примере: Принцип DRY (Don't Repeat Yourself)</summary>

Рассмотрим, например, следующую задачу, которую мы уже решали:
Вам нужно написать программу, которая принимает от пользователя два целых числа и завершает работу.
Программа **выведет математическое выражение и результат вычисления**, в соответствии с введенной строкой.
Например: 
- Для чисел 2 и 3 и знака `+` программа выведет $$2+3=5$$. 
- Для чисел 2 и 3 и знака `^` программа выведет $$2^3=8$$.
- Решение этой задачи выглядит следующим образом:
    <details open markdown="1">
    <summary>Решение:</summary>
    ```csharp
    public static void MainCalc()
    {
        int num1, num2;
        char oprtr;

        Console.Write("Enter first number ");
        num1 = int.Parse(Console.ReadLine());
        Console.Write("Enter second number ");
        num2 = int.Parse(Console.ReadLine());
        Console.Write("Enter operator ");
        oprtr = char.Parse(Console.ReadLine());

        if (oprtr == '+')
            Console.WriteLine($"{num1} + {num2} = {num1 + num2} ");
        else if (oprtr == '-')
            Console.WriteLine($"{num1} - {num2} = {num1 - num2} ");
        else if (oprtr == '*')
            Console.WriteLine($"{num1} * {num2} = {num1 * num2} ");
        else if (oprtr == '/')
            Console.WriteLine($"{num1} / {num2} = {Math.Round(((double)num1 / num2), 2)} ");
        else if (oprtr == '^')
            Console.WriteLine($" {num1} ^ {num2} = {Math.Pow(num1, num2)}");
    }
    ```
    </details>

### Предположим, что вопрос становится немного сложнее **и добавляются требования:**

Вам нужно написать программу, которая принимает от пользователя два целых числа и завершает работу.
Программа выведет математическое выражение и результат вычисления, в соответствии с оператором, введенным пользователем. 

**Необходимо также соответствовать следующим требованиям:**
- При получении ввода, текст выводится определенным цветом. <span style="color:green">зелёным</span>.
- Пока пользователь вводит данные, цвет текста должен быть <span style="color:yellow">жёлтым</span>.
- Если данные введены неверно, выведите сообщение об ошибке <span style="color:red">красным</span> Давайте **переопределим** (или **перезапишем**).

    Решение задачи **без использования функций может выглядеть следующим образом**:

    <details open markdown="1"><summary>Решение:</summary>
    ```csharp
    static void MainCalc1()
    {
        int num1;
        while (true)
        {

            Console.ForegroundColor = ConsoleColor.Green; // prompt in green
            Console.Write("Please enter an integer: ");
            Console.ForegroundColor = ConsoleColor.Yellow;                 // user types in yellow
            string input1 = Console.ReadLine();
            Console.ForegroundColor = ConsoleColor.White;

            if (int.TryParse(input1, out num1))
            {
                break; // valid, exit loop
            }
            else
            {
                Console.ForegroundColor = ConsoleColor.Red; // error in red, then retry
                Console.WriteLine("Invalid integer. Please try again.");
            }
        }

        double num2;
        while (true) // --- Read second number (double) ---
        {
            Console.ForegroundColor = ConsoleColor.Green;
            Console.Write("Please enter a double: ");
            Console.ForegroundColor = ConsoleColor.Yellow;
            string input2 = Console.ReadLine();
            Console.ForegroundColor = ConsoleColor.White;

            if (double.TryParse(input2, out num2))
            {
                break;
            }
            else
            {
                Console.ForegroundColor = ConsoleColor.Red;
                Console.WriteLine("Invalid double. Please try again.");
            }
        }

        // --- Read operator ---
        char oprtr;
        while (true)
        {
            Console.ForegroundColor = ConsoleColor.Green;
            Console.Write("Please enter operation (+, -, *, /): ");
            Console.ForegroundColor = ConsoleColor.Yellow;
            string opInput = Console.ReadLine();
            Console.ForegroundColor = ConsoleColor.White;

            if (char.TryParse(opInput, out oprtr) &&
                (oprtr == '+' || oprtr == '-' || oprtr == '*' || oprtr == '/'))
            {
                break;
            }
            else
            {
                Console.ForegroundColor = ConsoleColor.Red;
                Console.WriteLine("Invalid operator. Must be +, -, * or /.");
            }
        }

        // --- Do the calculation inline ---
        Console.ForegroundColor = ConsoleColor.White;
        if (oprtr == '+')
            Console.WriteLine($"{num1} + {num2} = {num1 + num2}");
        else if (oprtr == '-')
            Console.WriteLine($"{num1} - {num2} = {num1 - num2}");
        else if (oprtr == '*')
            Console.WriteLine($"{num1} * {num2} = {num1 * num2}");
        else if (oprtr == '/')
        {
            if (num2 != 0)
                Console.WriteLine($"{num1} / {num2} = {Math.Round((double)num1 / num2, 2)}");
            else
                Console.WriteLine("Cannot divide by zero.");
        }
        //Около 80 строк с 3 массивными секциями, которые повторяются и выполняют точно одну и ту же операцию.
        Console.ResetColor(); // restore default colours
    }
    ```
    </details>

    <div markdown="1" class="box-warning">
    **Необычные симптомы:** 
    - Три отдельных блока, содержащие цикл `while(true)`, по одному для каждого ввода.
    - Распределение множества изменений цвета вокруг каждой операции ввода, чтение ввода и обработка ошибок.
    - Анализ данных внутри кода (встраиваемый анализ) с использованием `TryParse` и отображение сообщений об ошибках.
    - Вся логика вычислений реализована внутри метода `Main`, а не в отдельной, многократно используемой функции.
    - Длинный и громоздкий код, который возникает при повторном использовании, **наглядно демонстрирует преимущества использования функций**, а еще лучше – **обобщенных функций**, таких как `>Input<T`, – для уменьшения дублирования кода и повышения его читаемости.
    </div>


### Вот, как будет выглядеть вопрос, представленный в виде разделения на функции:

<details open markdown="1">
<summary>Решение:</summary>

```csharp
public static void MainCalc2()
{
    // Кажется, решение написано в виде тезисов
    int n1 = Input<int>();       //  Вызов универсальной функции ввода
    double n2 = Input<double>(); // Позволяет принимать различные типы данных
    // Позволяет задать конкретное указание пользователю, если это необходимо. Опциональный параметр функции.
    char action = Input<char>("Please enter operation + - / * : "); // Конкретное указание
    Console.WriteLine($"{n1} {action} {n2} = {Calc(n1, action, n2)}");
}

public static double Calc(double num1, char oprtr = '+', double num2 = 0)
{
    // Функция принимает два числа и другую функцию, и возвращает результат.
    // Она не занимается вопросами ввода/вывода
    if (oprtr == '+')
        return num1 + num2;
    else if (oprtr == '-')
        return num1 - num2;
    else if (oprtr == '*')
        return num1 * num2;
    else if (oprtr == '/')
        return Math.Round(num1 / num2, 3);
    WriteInColor("\ninvalid opertaion", ConsoleColor.Red);
    return 0;
}

// Функция, которая умеет принимать входные данные, включая запрос ввода и сообщения об ошибках
public static T Input<T>(string inputRequest = "Please enter a", string invalidFeedback = null)
{
    try
    {
        if (inputRequest == "Please enter a")
            inputRequest = $"Please enter {typeof(T).ToString().Substring(7)}: ";

        WriteInColor(inputRequest, ConsoleColor.Green, ConsoleColor.Yellow);
        string s = Console.ReadLine();
        Console.ForegroundColor = ConsoleColor.White;
        return (T)Convert.ChangeType(s, typeof(T)); // may throw an exception
    }
    catch (Exception)
    {
        if (invalidFeedback == null)
            invalidFeedback = $"Your input type was not a valid {typeof(T)}\n";
        WriteInColor(invalidFeedback, ConsoleColor.Red);
        return Input<T>(inputRequest, invalidFeedback);
    }
}

// Функция, которая печатает цветом
public static void WriteInColor(string str, ConsoleColor color, ConsoleColor? nextColor = null)
{
    if (nextColor == null)
        nextColor = Console.ForegroundColor; // use current color if not specified
    Console.ForegroundColor = color;
    Console.Write(str);
    Console.ForegroundColor = (ConsoleColor)nextColor;
}
```



</details>



</details>


<details markdown="1"><summary>Опциональные параметры и типы `Nullable`</summary>

Опциональные параметры принимают значение по умолчанию (`value =`), поэтому при вызове функции они не обязательно должны передаваться.
- Они должны находиться в конце списка параметров, чтобы было понятно, какие значения соответствуют каким параметрам: в противном случае, без использования именованных аргументов, мы не сможем отличить параметры друг от друга.
- **Альтернативный вариант:** Можно пропустить необязательный параметр в середине списка, используя именованные аргументы.
    Например, при вызове функции `;double res = Calc(3, num2: 5)`, функция (см. выше) использует оператор `oprtr='+'` по умолчанию. Мы предоставили второй параметр, указав его явно.
- C# позволяет указывать❓тип, которому разрешено иметь значение `null` (значение **Null**, в отличие от состояния "не определено", когда значение не было задано). Использование типа `Nullable<ConsoleColor>` в приведенной ниже функции позволяет установить `null` в качестве значения по умолчанию, тем самым проверяя, был ли параметр пропущен пользователем.
    Если значение равно `null` – мы можем определить значение по умолчанию внутри функции (в данном случае, текущий цвет). Динамическое определение значения по умолчанию таким образом, внутри списка параметров, невозможно.
    ```csharp
    public static void WriteInColor(string str, ConsoleColor color, ConsoleColor? nextColor = null)
    {
        if (nextColor == null)
            nextColor = Console.ForegroundColor; // Используется текущий цвет, если не указано иное
        Console.ForegroundColor = color;
        Console.Write(str);
        Console.ForegroundColor = (ConsoleColor)nextColor;
    }
    ```
</details>


### Итоговый урок 4: Анализ кода, необязательные параметры, типы nullable

- Сравнение между простым решением без функций (около 80 строк, двойные циклы `while`, изменение цвета и логическое распределение в `Main`) и более сложным решением, разделенным на функции.
- Функция `>Input<T` является обобщенной и собирает всю логику обработки ввода, передачу параметров запроса (`inputRequest`), обработку ошибок и возвращает только корректное значение.
- Функция `Calc(num1, oprtr, num2)` разделяет логику вычисления, что улучшает читаемость и позволяет проводить отдельные проверки.
- Опциональные параметры (`char oprtr = '+'`, `double num2 = 0`): значения по умолчанию в конце списка, позволяют использовать более короткие и понятные выражения.
- Использование именованных аргументов для пропуска необязательных параметров в середине списка аргументов.
- Типы с нулевым значением (`ConsoleColor? nextColor = null`) позволяют задавать динамический значение по умолчанию внутри функции (например, использовать текущий цвет `Console.ForegroundColor`, если не указан другой цвет).





## 7.5 Передача параметров в `Main`. Функции в сокращенной форме {#id7.5}

<details markdown="1"><summary>Принимает ли также функция `Main(int[] args)` параметры?</summary>

Да. Это именно то, что означает текст в скобках. Если вы запустите исполняемый файл вашего проекта, вы сможете передавать параметры в метод `Main`.
Самый простой способ сделать это:
1. Откройте проводник (файловый менеджер) и перейдите в папку проекта. Напоминание: для этого щелкните правой кнопкой мыши по проекту и выберите... <span style="display:inline-block; transform: rotate(180deg);">
  ↩
</span>Открыть папку в проводнике Windows из меню.
1. Чтобы войти в подкаталог `bin\debug\net9.0`, вам должен находиться исполняемый файл с расширением `.exe`. Это и будет исполняемый файл, соответствующий последнему скомпилированному проекту, который вы запустили.
1. Теперь вам необходимо открыть командную строку (Command Prompt) именно в этой папке. Есть простой способ: просто введите `cmd` в адресной строке проводника (explorer).
1. Теперь вы можете запустить проект, введя его имя в появившееся чёрное окно. Если вы хотите передать параметры, просто введите их по очереди, например, `ConsoleApp.exe 3 * 8`.
</details>

<details markdown="1"><summary>Как написать функцию в одну строку, например, `f(x) = x^2`?</summary>

```csharp
// Написание функции в одной строке
static double F(double x) => x*x;
```

- Вместо выполнения вычислений и завершения с помощью `;return num`, **если возможно, можно записать вычисление в одну строку, используя сокращенную запись с помощью стрелки**, и указать значение, которое нужно вернуть, или команду, которую нужно выполнить, непосредственно в сокращенном синтаксисе без скобок.
- Получаем функцию, похожую на математическое выражение. 
- Имена методов в C# начинайте с **прописной буквы**. В Java и в именах переменных принято начинать со строчной.

</details>


### Итоговый урок 5: Передача параметров в `Main` и сокращенное написание

- Функции `Main(string[] args)` (или `Main(int[] args)`) можно передавать параметры при запуске через командную строку, например: `ConsoleApp.exe 3 * 8`.
- Чтобы запустить исполняемый файл (`.exe`) с параметрами, необходимо перейти в папку `bin\debug\net9.0`, открыть командную строку (`cmd`) и ввести имя файла, за которым следуют нужные значения.
- Написание функции с использованием оператора "arrow" (`=>`) позволяет сжать вычисление в одну строку и немедленно вернуть результат, например:
  ```csharp
  static double F(double x) => x * x;
  ```
- Краткая нотация упрощает чтение и напоминает математическое выражение.





## 7.6 Generics {#id7.6}

<details markdown="1"><summary>Объяснение обо *обобщенных* функциях</summary>
## 7.6: Функция `Input` в детальном рассмотрении и обработка исключений с помощью `try/catch` {#id7.6}

Разберём обобщённый метод ввода `Input<T>` из примера 7.4 и посмотрим, как он обрабатывает ошибки.

```csharp
// Функция, которая умеет принимать входные данные, включая запрос ввода и сообщения об ошибках
public static T Input<T>(string inputRequest = "Please enter a", string invalidFeedback = null)
{
    try
    {
        if (inputRequest == "Please enter a")
            inputRequest = $"Please enter {typeof(T).ToString().Substring(7)}: ";

        WriteInColor(inputRequest, ConsoleColor.Green, ConsoleColor.Yellow);
        string s = Console.ReadLine();
        
        Console.ForegroundColor = ConsoleColor.White;
        return (T)Convert.ChangeType(s, typeof(T)); // may throw an exception
    }
    catch (Exception)
    {
        if (invalidFeedback == null)
            invalidFeedback = $"Your input type was not a valid {typeof(T)}\n";
        WriteInColor(invalidFeedback, ConsoleColor.Red);
        return Input<T>(inputRequest, invalidFeedback);
    }
}
```

**Объяснения и выводы:**

- Функция принимает два параметра со значениями по умолчанию:
  - `inputRequest`: Строка запроса для отображения начального сообщения.
  - `invalidFeedback`: Внутренное сообщение об ошибке, используемое только при рекурсивном чтении.
- Структура `try/catch`:
  - **try**: Динамическое преобразование типов (`Convert.ChangeType`) и возврат значения типа `T`.
  - **catch**: Обработка исключений при неудачной конвертации, отображение сообщения об ошибке и повторное выполнение функции (рекурсия) до получения корректных данных.
  - Обратите внимание: **Обработка исключений с помощью try/catch – продвинутая тема** и не является частью учебной программы для 10-го класса.
- Примеры чтения из файла:
  - `int x = Input<int>();`
  - `double d = Input<double>("Enter value: ");`
  - `char op = Input<char>("Enter operator (+,-,*,/): ");`


</details>

### Резюме для среднего уровня 6: Generics и try/catch
- Два темы не входят в базовую программу, но использование генераторных функций необходимо в C#.
- `>Input<T` – это **общая** (генеральная) функция, которая гарантирует получение допустимого ввода для любого типа посредством динамического преобразования типов.
- Использование значений по умолчанию для параметров позволяет пользователю легко передавать данные, при этом сохраняя возможность внутренней обработки ошибок.
- Структура `try/catch` в сочетании с рекурсивным вызовом (вызовом функции самой себе) гарантирует повторный поиск, пока не будет получен корректный ввод.
- Важно помнить: обработка исключений (`try/catch`) считается продвинутой темой, выходящей за рамки учебной программы 10-го класса.







---

## 7.7 Перегрузка методов {#id7.7}
Иногда одна и та же операция может быть полезна для разных типов входных данных. Например, метод `Sum` может складывать два числа, принимать два числа, представленных в виде строк, или вычислять сумму цифр одного числа.

Можно присвоить одной и той же функции одинаковое имя, при условии, что **списки их параметров различаются**. Это называется перегрузкой функций (method overloading).

```csharp
static void Main(string[] args)
{
    int n = 5;
    int m = 7;

    // Console.WriteLine(Sum(n, m));     // 12
    Console.WriteLine(Sum("5", "77"));  // 82
    // Console.WriteLine(Sum(123));      // 6
}

public static int Sum(int n, int m)
{
    return n + m;
}

public static int Sum(string s1, string s2)
{
    // Можно было вернуть напрямую: int.Parse(s1) + int.Parse(s2)
    // Лучше использовать версию, которая уже умеет складывать два числа:
    return Sum(int.Parse(s1), int.Parse(s2));
}

public static int Sum(int n)
{
    int sum = 0;

    // Сумма цифр
    while (n > 0)
    {
        sum += n % 10;
        n /= 10;
    }

    return sum;
}
```

При вызове `Sum("5", "77")` компилятор выбирает версию, которая принимает два строковых параметра. Эта версия преобразует их в числа и вызывает метод `Sum(int, int)`. Таким образом, не нужно повторно писать операцию сложения.

{: .box-note}
Компилятор выбирает подходящую версию в зависимости от количества параметров и их типов. Тип возвращаемого значения недостаточно, чтобы отличить две функции: нельзя определить две функции с одинаковыми параметрами и разным типом возвращаемого значения.

### Промежуточный уровень 7: Перегрузка методов

- Функция `Sum` определена в трех версиях: `Sum(int, int)`, `Sum(string, string)` и `Sum(int)`.
- Компилятор автоматически выбирает подходящую версию на основе списка параметров при вызове.
- Можно использовать одну версию функции из другой, чтобы избежать дублирования кода.




## Ссылки
  
[⬅ Перейти к важным моментам в видео урока 7b](/cs2/ru/VideoLinks/Chapter7VidLinks/)


## Практика

[⬅ Переходим к практическому упражнению 7.1: Функции `void`: Операции без параметров](/cs2/ru/Chapter7Ex7.1/)

[⬅ Переходим к практическому упражнению 7.2 - Функции, принимающие параметры](/cs2/ru/Chapter7Ex7.2/)

[⬅ Переходим к практическому упражнению 7.3: Функции, принимающие и возвращающие значения](/cs2/ru/Chapter7Ex7.3/)

## Видеоуроки
[Урок 7: Операции](https://www.youtube.com/playlist?list=PLw4P_RdfuzSh3nsdxq7oMeTbxZtADUsuv){:target="_blank"}

[Следующая глава — 8. Строки]({{ '/cs2/ru/Chapter8/' | relative_url }}){: data-sequence-nav="next"}
