---
layout: page
title: 11.3б. Как объект Sprite рисует себя
subtitle: Принцип Tell, Don’t Ask на примере консольного спрайта
chapter: 11.3b
lang: ru
translation_of: /cs3e/Objects_03bSpriteDemo/
---

{: .box-note}
Вы будете постепенно менять консольный класс Sprite, чтобы объект сам рисовал себя, перемещался и обрабатывал границы окна.

[Предыдущая глава — 11.3. Поручайте действия объекту]({{ '/cs3e/ru/Objects_03_DontAskTell/' | relative_url }}){: data-sequence-nav="prev"}

<style>
html {
  direction: ltr !important;
}
body {
  text-align: left !important;
}
</style>

## Основное сообщение

- `Program` не должен запрашивать внутреннюю информацию и отрисовывать графику самостоятельно.
- `Program` должен сообщить объекту: `sprite.MoveNDraw();`

## Этап 1 - Первый проход (стиль GS Snippet)

Первый проход намеренно простой:

- Сначала все поля типа `private`
- конструктор второй
- Java-стиль "vanilla" (без дополнительных библиотек) для получения/установки значений: третий

```csharp
public class Sprite
{
    private double x, y; // later make gs private setters with if
    // just fields:
    private double dX,dY; // just fields
    private string shape; // just field
    private ConsoleColor color; // just field
    private int maxX, maxY; // just field

    public Sprite(double x, double y, string shape, ConsoleColor color, double dx = 0.2, double dy = 0.2)
    {
        this.shape = shape;
        this.color = color;
        this.maxX = Console.WindowWidth - 1;
        this.maxY = Console.WindowHeight - 1;
        dX = dx;
        dY = dy;
        SetX(x);
        SetY(y);
    }

    public double GetY() => y;
    public void SetY(double value) => y = value;
    public double GetX() => x;
    public void SetX(double value) => x = value;
}
```

Пример неправильного использования (Программа запрашивает внутренние данные и рисует самостоятельно):

```csharp
Sprite s = new Sprite(10, 5, "O", ConsoleColor.Green, 0.2, 0.2);
Console.ForegroundColor = ConsoleColor.Green;
Console.SetCursorPosition((int)Math.Round(s.GetX()), (int)Math.Round(s.GetY()));
Console.Write("O");
```

Учитель:

- Это работает, но `Program` выполняет задачу отрисовки спрайта.

## Этап 2 - Добавить отрисовку/удаление в один метод

Теперь назначьте объекту собственное поведение консоли.

```diff
+private int GetXInt() => (int)Math.Round(x);
+private int GetYInt() => (int)Math.Round(y);
+
+/// <summary>
+/// Draws in the given color.
+/// Call without color to erase (default black).
+/// </summary>
+public void DrawErase(ConsoleColor drawColor = ConsoleColor.Black)
+{
+    Console.ForegroundColor = drawColor;
+    Console.SetCursorPosition(GetXInt(), GetYInt());
+    Console.Write(shape);
+}
```

Как использовать сейчас:

```diff
+Sprite s = new Sprite(10, 5, "O", ConsoleColor.Green,0.2,0.2);
+s.DrawErase(ConsoleColor.Green);
```

Учитель:

- Значение по умолчанию - черный, поэтому один и тот же метод может очистить.

## Этап 3 - Добавить MoveNDraw (Не спрашивайте, просто делайте)

Основное поведение: удалять старый, перемещать по `dX`/`dY`, рисовать новый.

```diff
-    public double GetY() => y;  // ==BREAKING Change==
-    public double GetX() => x;  // ==BREAKING Change==
+
+public void MoveNDraw()
+{
+    DrawErase();
+    SetX(x + dX);
+    SetY(y + dY);
+    DrawErase(color);
+}
```

Учитель:

- Программа больше не вычисляет положение курсора или детали отрисовки.
- Программа сообщает спрайту о выполнении его задачи.
- Старый код `Program`, который зависел от `GetX/GetY`, теперь должен перестать работать, намеренно.


## Этап 4 - Измените исходный код для правил игры (защита от выхода за границы массива)

Редактируйте сгенерированные конструкторы/геттеры/сеттеры (не переписывайте их заново).
На данном этапе, сохраняйте обновления перемещения внутри и добавьте защиту от выхода за границы в `SetX/SetY`.

```diff


-public void SetX(double value) => x = value;
+private void SetX(double value)
+ {
+    if (value < 0) x = 0;
+    else if (value > maxX) x = maxX;
+    else x = value;
+ }
 
-public void SetY(double value) => y = value;
+private void SetY(double value)
+{
+    if (value < 0) y = 0;
+    else if (value > maxY) y = maxY;
+    else y = value;
+}
```

Учитель:

- Мы используем `double` для точности движения, но для отрисовки в консоли требуются округленные целые числа.
- `Program` больше не может напрямую устанавливать значения `x/y`; ему нужно сказать спрайту, что делать.


## Этап 5 - Цикл программы

Очень маленький пример цикла для класса.

```diff
+Sprite s1 = new Sprite(10, 5, "O", ConsoleColor.Yellow, 0.35, 0.18);
+Sprite s2 = new Sprite(10, 5, "O", ConsoleColor.Yellow, 0.35, -0.18);
+
+while (!Console.KeyAvailable)
+{
+    s1.MoveNDraw();
+    s2.MoveNDraw();
+    Thread.Sleep(30);
+}
```

Необязательная клавиша быстрого выхода:

```csharp
Console.ReadKey(true);
```

<details markdown="1"><summary>Поздняя стадия (необязательно): конструктор + цикл while (только)</summary>

Используйте это в последующем уроке, чтобы каждый спрайт мог владеть своим собственным отображением управления и поведением клавиатуры.
По умолчанию, сопоставление осуществляется с помощью стрелок из базового конструктора; перегружайте только в том случае, если требуется пользовательские ключи.

```diff
+private ConsoleKey leftKey;
+private ConsoleKey rightKey;
+private ConsoleKey upKey;
+private ConsoleKey downKey;
+
+public Sprite(double x, double y, string shape, ConsoleColor color)
+{
+    this.shape = shape;
+    this.color = color;
+    this.maxX = Console.WindowWidth - 1;
+    this.maxY = Console.WindowHeight - 1;
+    this.leftKey = ConsoleKey.LeftArrow;
+    this.rightKey = ConsoleKey.RightArrow;
+    this.upKey = ConsoleKey.UpArrow;
+    this.downKey = ConsoleKey.DownArrow;
+    SetX(x);
+    SetY(y);
+}
+
+public Sprite(double x, double y, string shape, ConsoleColor color, ConsoleKey leftKey, ConsoleKey rightKey, ConsoleKey upKey, ConsoleKey downKey)
+    : this(x, y, shape, color)
+{
+    this.leftKey = leftKey;
+    this.rightKey = rightKey;
+    this.upKey = upKey;
+    this.downKey = downKey;
+}
+
+public void HandleKey(ConsoleKey key)
+{
+    if (key == leftKey) SetDX(-Math.Abs(dX) - 0.1);
+    else if (key == rightKey) SetDX(Math.Abs(dX) + 0.1);
+    else if (key == upKey) SetDY(-Math.Abs(dY) - 0.1);
+    else if (key == downKey) SetDY(Math.Abs(dY) + 0.1);
+}
```

Примечание: Этот необязательный фрагмент кода `HandleKey` предполагает, что существуют методы `SetDX/SetDY` (показаны в конечном состоянии ниже).

Учитель:

- Это всё ещё соответствует принципу "Не спрашивай, говори": `sprite.HandleKey(key)` вместо реализации логики для обработки клавиш в `Program`.

Шаблон игрового цикла, использующий только цикл `while` (без `do-while`):

```csharp
bool running = true;
while (running)
{
    while (!Console.KeyAvailable)
    {
        s.MoveNDraw();
        Thread.Sleep(30);
    }

    ConsoleKey key = Console.ReadKey(true).Key;
    if (key == ConsoleKey.Escape)
        running = false;
    else
        s.HandleKey(key);
}
```

</details>

## Финальная спрайт.cs (простая версия)

{% highlight csharp linenos %}
public class Sprite
{
    private double x, y; // gs private setters
    //just fields
    private double dX, dY; // just fields
    private string shape; // just field
    private ConsoleColor color; // just field
    private int maxX, maxY; // just field
    public Sprite(double x, double y, string shape, ConsoleColor color, double dx = 0.2, double dy = 0.2)
    {
        this.shape = shape;
        this.color = color;
        this.maxX = Console.WindowWidth - 1;
        this.maxY = Console.WindowHeight - 1;
        dX = dx;
        dY = dy;
        SetX(x);
        SetY(y);
    }
    private void SetX(double value)
    {
        if (value < 0) x = 0;
        else if (value > maxX) x = maxX;
        else x = value;
    }
    private void SetY(double value)
    {
        if (value < 0)
            y = 0;
        else if (value > maxY) y = maxY;
        else y = value;
    }
    private int GetXInt() => (int)Math.Round(x);
    private int GetYInt() => (int)Math.Round(y);

    /// <summary>
    /// Draws in the given color.
    /// Call without color to erase (default black).
    /// </summary>
    public void DrawErase(ConsoleColor drawColor = ConsoleColor.Black)
    {
        Console.ForegroundColor = drawColor;
        Console.SetCursorPosition(GetXInt(), GetYInt());
        Console.Write(shape);
    }
    public void MoveNDraw()
    {
        DrawErase();
        SetX(x + dX);
        SetY(y + dY);
        DrawErase(color);
    }
}
{% endhighlight %}

## Финальный файл Program.cs (Простой пример)

{% highlight csharp linenos %}
Console.OutputEncoding = System.Text.Encoding.UTF8;
Console.CursorVisible = false;

Sprite s = new Sprite(10, 5, "O", ConsoleColor.Yellow, 0.35, 0.18);

while (!Console.KeyAvailable)
{
    s.MoveNDraw();
    Thread.Sleep(30);
}

Console.ReadKey(true);
{% endhighlight %}

## Обсуждение в классе

- Не спрашивайте, говорите: `Program` сообщает спрайту, что делать.
- Инкапсуляция: логика отрисовки/перемещения остается внутри спрайта.
- К 4-му этапу, `x/y` больше не являются публичными (`GetX/GetY` удалены на 3-м этапе, `SetX/SetY` становятся приватными на 4-м этапе).
- Точность: физические значения представлены как `double`, а отрисовка использует округленные целые числа.
- В более поздней необязательной версии, представленной ниже, границы по умолчанию соответствуют текущему размеру консоли, но их можно переопределить в конструкторе.
- KIS: отсутствие наследования, один класс, один объект, один цикл поведения.

<details markdown="1"><summary>Конественное состояние (Копировать/Вставить): Клавиши со стрелками, значение по умолчанию + ESC, цикл</summary>

`Sprite.cs`

{% highlight csharp linenos %}
public class Sprite
{
    private double x;
    private double y;
    private double dX;
    private double dY;
    private string shape;
    private ConsoleColor color;
    private int maxX;
    private int maxY;
    private ConsoleKey leftKey;
    private ConsoleKey rightKey;
    private ConsoleKey upKey;
    private ConsoleKey downKey;

    // Default controls: arrow keys
    public Sprite(double x, double y, string shape, ConsoleColor color, int maxX = -1, int maxY = -1)
    {
        this.shape = shape;
        this.color = color;
        this.maxX = maxX >= 0 ? maxX : Console.WindowWidth - 1;
        this.maxY = maxY >= 0 ? maxY : Console.WindowHeight - 1;
        this.leftKey = ConsoleKey.LeftArrow;
        this.rightKey = ConsoleKey.RightArrow;
        this.upKey = ConsoleKey.UpArrow;
        this.downKey = ConsoleKey.DownArrow;
        SetX(x);
        SetY(y);
    }

    // Optional custom controls
    public Sprite(
        double x, double y, string shape, ConsoleColor color,
        ConsoleKey leftKey, ConsoleKey rightKey, ConsoleKey upKey, ConsoleKey downKey,
        int maxX = -1, int maxY = -1)
        : this(x, y, shape, color, maxX, maxY)
    {
        this.leftKey = leftKey;
        this.rightKey = rightKey;
        this.upKey = upKey;
        this.downKey = downKey;
    }

    private void SetX(double value)
    {
        if (value < 0) x = 0;
        else if (value > maxX) x = maxX;
        else x = value;
    }

    private void SetY(double value)
    {
        if (value < 0) y = 0;
        else if (value > maxY) y = maxY;
        else y = value;
    }

    private int GetXInt() => (int)Math.Round(x);
    private int GetYInt() => (int)Math.Round(y);

    public void SetDX(double value) => dX = value;
    public void SetDY(double value) => dY = value;

    public void DrawErase(ConsoleColor drawColor = ConsoleColor.Black)
    {
        Console.ForegroundColor = drawColor;
        Console.SetCursorPosition(GetXInt(), GetYInt());
        Console.Write(shape);
    }

    public void MoveNDraw()
    {
        DrawErase();
        SetX(x + dX);
        SetY(y + dY);
        DrawErase(color);
    }

    public void HandleKey(ConsoleKey key)
    {
        if (key == leftKey) SetDX(-Math.Abs(dX) - 0.1);
        else if (key == rightKey) SetDX(Math.Abs(dX) + 0.1);
        else if (key == upKey) SetDY(-Math.Abs(dY) - 0.1);
        else if (key == downKey) SetDY(Math.Abs(dY) + 0.1);
    }
}
{% endhighlight %}

`Program.cs`

{% highlight csharp linenos %}
Console.OutputEncoding = System.Text.Encoding.UTF8;
Console.CursorVisible = false;
Console.Clear();

Sprite s = new Sprite(10, 5, "O", ConsoleColor.Yellow); // Arrow keys by default
s.SetDX(0.20);
s.SetDY(0.08);

bool running = true;
while (running)
{
    while (!Console.KeyAvailable)
    {
        s.MoveNDraw();
        Thread.Sleep(30);
    }

    ConsoleKey key = Console.ReadKey(true).Key;
    if (key == ConsoleKey.Escape)
        running = false;
    else
        s.HandleKey(key);
}

Console.ResetColor();
Console.SetCursorPosition(0, Console.WindowHeight - 1);
{% endhighlight %}

</details>

[Следующая глава — 11.3в. Разбор урока 19 февраля]({{ '/cs3e/ru/Objects_03c_19.2.26/' | relative_url }}){: data-sequence-nav="next"}
