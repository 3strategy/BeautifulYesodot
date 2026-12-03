---
layout: page
title: 9г. Типовые алгоритмы для массивов
subtitle: Перебор, поиск, сдвиг и сортировка
author: Гай Сидес
mathjax: true
lang: ru
translation_of: /cs2/Chapter9d/
---

{: .box-note}
Примеры написаны для массивов целых чисел (`int[]`), но те же приёмы работают и с другими типами элементов. Некоторые примеры показывают обобщённые методы и методы расширения. Это дополнительные возможности C#.

[Предыдущая глава — 9в. Массивы счётчиков]({{ '/cs2/ru/Chapter9c/' | relative_url }}){: data-sequence-nav="prev"}

**Обратите внимание:**
Если вы используете такой метод в решении экзаменационной задачи, приведите его реализацию.




<details markdown="1"><summary>Основные операции</summary>

#### Вывод массива

Перебор всех элементов массива

```csharp
        // Метод, принимающий массив и выводящий его на экран
        // Шаблон для итерации по элементам массива
        public static void Print(int[] arr)
        {
            foreach (int num in arr)
                Console.Write(num + ", ");

            Console.WriteLine();    // Перебор элементов массива
        }
```

#### Вывод массива в обратном порядке

Перебор элементов с конца массива к началу

```csharp
// Метод, принимающий массив и выводящий его в обратном порядке
// Шаблон для перебора элементов массива в обратном порядке
public static void PrintRev(int[] arr)
{
    for (int i = arr.Length - 1; i >= 0; i--)
    {
        Console.Write(arr[i] + ", ");
    }
    Console.WriteLine();    // Перебор элементов массива
}
```

#### Вывод элементов с чётными или нечётными индексами

```csharp
// Метод, принимающий массив и модуль (0 для четных, 1 для нечетных)
// Метод выводит элементы в указанных позициях
public static void PrintEvenOrOdd(int[] arr, int mod)
{
    for (int i = mod; i < arr.Length; i += 2)
        Console.Write(arr[i] + " ");
    Console.WriteLine();
}
```

#### Сумма элементов массива

```csharp
// Метод, принимающий массив и возвращающий сумму его элементов
public static int Sum(int[] arr)
{
    int sum = 0;
    for (int i = 0; i < arr.Length; i++)
    {
        sum += arr[i];
    }
    return sum;
}
```

#### Подсчёт вхождений числа в массив

```csharp
// Метод, принимающий массив и число, и возвращающий количество их вхождений в массиве
public static int Count(int[] arr, int num)
{
    int count = 0;
    foreach (int x in arr)
    {
        if (x == num)
            count++;
    }
    return count;
}
```
</details>

<details markdown="1"><summary>Заполнение и создание массивов</summary>

#### Ввод значений в существующий массив

```csharp
// Метод, принимающий массив и добавляющий в него значения
public static void Read(int[] arr)
{
    Console.WriteLine($"please enter {arr.Length} values");
    for (int i = 0; i < arr.Length; i++)
    {
        arr[i] = int.Parse(Console.ReadLine());
    }
}
```

#### Создание массива по данным пользователя

```csharp
// Метод, создающий массив и принимающий в него значения
public static int[] Build()
{
    Console.WriteLine("please enter the array size");
    int size = int.Parse(Console.ReadLine());
    int[] arr = new int[size];
    Console.WriteLine($"please enter {arr.Length} values");
    for (int i = 0; i < arr.Length; i++)
    {
        arr[i] = int.Parse(Console.ReadLine());
    }
    return arr;
}
```

#### Заполнение массива заданным значением

```csharp
// Метод, принимающий массив и число, и заполняющий массив этим значением
public static void Fill(int[] arr, int num)
{
    for (int i = 0; i < arr.Length; i++)
    {
        arr[i] = num;
    }
}
```

#### Заполнение массива случайными числами из диапазона

```csharp
public static Random rnd = new Random();
// Метод, принимающий массив, минимальное и максимальное значения, и заполняющий его случайными числами.
public static void FillRnd(int[] arr, int min, int max)
{
    for (int i = 0; i < arr.Length; i++)
    {
        arr[i] = rnd.Next(min, max);
    }
}
```

#### Создание массива нового размера

```csharp
// Метод, принимающий массив и размер, и возвращающий новый массив указанного размера
public static int[] Resize(int[] arr, int size)
{
    int[] newArr = new int[size];
    for (int i = 0; i < newArr.Length && i < arr.Length; i++)
        newArr[i] = arr[i];

    return newArr;
}
```

#### Циклический сдвиг влево

```csharp
// Метод, принимающий массив и перемещающий его элементы влево по кругу
public static void CircleLeft(int[] arr)
{
    int tmp = arr[0];
    for (int i = 0; i < arr.Length - 1; i++)
    {
        arr[i] = arr[i + 1];
    }
    arr[arr.Length - 1] = tmp;
}
```

#### Циклический сдвиг вправо

```csharp
// Метод, принимающий массив и сдвигающий его элементы циклически вправо
public static void CircleRight(int[] arr)
{
    int tmp = arr[arr.Length - 1];
    for (int i = arr.Length - 1; i > 0; i--)
    {
        arr[i] = arr[i - 1];
    }
    arr[0] = tmp;
}
```

</details>

<details markdown="1"><summary>Проверка условий в массиве</summary>

#### Есть ли в массиве заданное значение?

```csharp
// Метод, принимающий массив и число, и возвращающий true, если элемент с таким индексом существует
public static bool IsExist(int[] arr, int num)
{
    foreach (int x in arr)
    {
        if (x == num)
            return true;
    }
    return false;
}
```

#### Индекс первого вхождения

```csharp
// Метод, принимающий массив и число, и возвращающий индекс первого элемента или -1
public static int Position(int[] arr, int num)
{
    int pos = -1;
    for (int i = 0; i < arr.Length && pos < 0; i++)
    {
        if (arr[i] == num)
            pos = i;
    }
    return pos;
}
```

#### Упорядочен ли массив по возрастанию?

```csharp
// Метод, принимающий массив и возвращающий `true`, если он отсортирован по возрастанию
public static bool IsOle(int[] arr)
{
    bool isOle = true;
    for (int i = 0; i < arr.Length - 1 && isOle; i++)
    {
        isOle = (arr[i] <= arr[i + 1]);
    }
    return isOle;
}
```

#### Все ли элементы массива кратны трём?

```csharp
// Метод, принимающий массив и возвращающий `true`, если все его элементы кратные 3
public static bool IsAllTrio(int[] arr)
{
    bool isAll = true;
    for (int i = 0; i < arr.Length && isAll; i++)
    {
        isAll = (arr[i] % 3 == 0);
    }
    return isAll;
}
```

```csharp
// foreach: Метод, принимающий массив и возвращающий true, если все элементы умножены на 3
public static bool IsAllTrioForEach(int[] arr)
{
    foreach (int x in arr)
    {
        if (x % 3 != 0)
            return false;
    }
    return true;
}
```

#### Общие значения двух массивов

```csharp
// Метод, принимающий два массива и возвращающий массив общих значений
public static int[] CommonValues(int[] arr1, int[] arr2)
{
    int[] arr = new int[Math.Min(arr1.Length, arr2.Length)];
    int count = 0;
    for (int i = 0; i < arr1.Length; i++)
    {
        if (!IsExist(arr, arr1[i]) && IsExist(arr2, arr1[i]))
        {
            arr[count++] = arr1[i];
        }
    }
    return Resize(arr, count);
}
```

#### Различающиеся значения в двух массивах

```csharp
// Метод, принимающий два массива и возвращающий новый массив, содержащий только уникальные значения
public static int[] UnCommonValues(int[] arr1, int[] arr2)
{
    int[] arr = new int[arr1.Length + arr2.Length];
    int count = 0;
    for (int i = 0; i < arr1.Length; i++)
    {
        if (!IsExist(arr, arr1[i]) && !IsExist(arr2, arr1[i]))
            arr[count++] = arr1[i];
    }
    for (int i = 0; i < arr2.Length; i++)
    {
        if (!IsExist(arr, arr2[i]) && !IsExist(arr1, arr2[i]))
            arr[count++] = arr2[i];
    }
    return Resize(arr, count);
}
```
</details>

<details markdown="1"><summary>Максимальное и минимальное значения</summary>

#### Максимум

```csharp
// Метод, принимающий массив и возвращающий максимальное значение
public static int Max(int[] arr)
{
    int max = arr[0];
    for (int i = 1; i < arr.Length; i++)
        max = Math.Max(max, arr[i]);
    return max;
}
```

#### Индекс максимального элемента

```csharp
// Метод, принимающий массив и возвращающий индекс максимального значения
public static int IMax(int[] arr)
{
    int imax = 0;
    for (int i = 1; i < arr.Length; i++)
        if (arr[i] > arr[imax]) imax = i;
    return imax;
}
```

#### Минимум

```csharp
// Метод, принимающий массив и возвращающий минимальное значение
public static int Min(int[] arr)
{
    int min = arr[0];
    for (int i = 1; i < arr.Length; i++)
        min = Math.Min(min, arr[i]);
    return min;
}
```

#### Индекс минимального элемента

```csharp
// Метод, принимающий массив и возвращающий индекс минимального значения
public static int IMin(int[] arr)
{
    int imin = 0;
    for (int i = 1; i < arr.Length; i++)
        if (arr[i] < arr[imin]) imin = i;
    return imin;
}
```

#### Возвращаем индекс и значение из одного метода
```csharp
/// <summary>
/// Метод, принимающий массив и возвращающий индекс минимального значения
/// и минимальное значение
/// </summary>
/// <param name="arr"></param>
/// <returns>кортеж, содержащий индекс минимального элемента и его значение</returns>
public static (int, int) MinTup(int[] arr)
{
    int iMin = 0;
    for (int i = 1; i < arr.Length; i++)
        if (arr[i] < arr[iMin]) iMin = i;
    return (iMin, arr[iMin]);
}
```

</details>

<details markdown="1"><summary>Обработка серий элементов</summary>

#### Длина самой длинной серии

```csharp
// Метод, принимающий массив и возвращающий длину самого длинного подмассива
public static int MaxSequence(int[] arr)
{
    int len = 1, max = 0;
    for (int i = 0; i < arr.Length - 1; i++)
    {
        if (arr[i] == arr[i + 1]) len++;
        else { max = Math.Max(max, len); len = 1; }
    }
    return Math.Max(max, len);
}
```

#### Сортировка по сериям со вспомогательным методом

```csharp
// Метод, сортирующий массив по последовательности значений (версия 1)
public static void SequenceOrder(int[] arr)
{
    for (int i = 0; i < arr.Length - 1; i++)
    {
        int j = FindValue(arr, arr[i], i + 1);
        if (j > 0)
        {
            (arr[i + 1], arr[j]) = (arr[j], arr[i + 1]);
        }
    }
}

// Вспомогательная функция для поиска значения в массиве, начиная с определенного индекса
public static int FindValue(int[] arr, int value, int start)
{
    int pos = -1;
    for (int i = start; i < arr.Length && pos < 0; i++)
        if (arr[i] == value) pos = i;
    return pos;
}
```

#### Сортировка по сериям без вспомогательного метода

```csharp
// Метод, сортирующий массив на основе последовательности значений (версия 2)
public static void SequenceOrder2(int[] arr)
{
    for (int i = 0; i < arr.Length - 1; i++)
        for (int j = i + 1; j < arr.Length; j++)
            if (arr[i] == arr[j])
            {
                (arr[i + 1], arr[j]) = (arr[j], arr[i + 1]); // swap
                i++; // Counters MISRA well formed loops
            }
}
```

#### Сжатие серий одинаковых значений (zip)


```csharp
// Метод, принимающий непустой массив и возвращающий массив, в котором каждый парный элемент находятся в последовательности, и указан их порядок.
public static int[] Zip(int[] arr)
{
    int[] tmp = new int[arr.Length * 2];
    int p = 0, len = 1;
    for (int i = 0; i < arr.Length - 1; i++)
    {
        if (arr[i] == arr[i + 1]) len++;
        else
        {
            tmp[p] = arr[i];
            tmp[p + 1] = len;
            p += 2;
            len = 1;
        }
    }
    // Обработка последнего элемента
    tmp[p] = arr[arr.Length - 1]; tmp[p + 1] = len;
    return Resize(tmp, p + 2);
}
```

#### Восстановление массива после сжатия (unzip)

```csharp
// Метод, принимающий сжатый массив и возвращающий массив, представляющий его расширенную версию
public static int[] UnZip(int[] arr)
{
    int[] tmp = new int[SumOdd(arr)];
    int value, j = 0;
    for (int i = 0; i < arr.Length - 1; i += 2)
    {
        value = arr[i];
        for (int n = 0; n < arr[i + 1]; n++)
            tmp[j + n] = value;
        j += arr[i + 1];
    }
    return tmp;
}

// Вспомогательная функция для суммирования элементов массива по нечетным индексам
public static int SumOdd(int[] arr)
{
    int sum = 0;
    for (int i = 1; i < arr.Length; i += 2)
        sum += arr[i];
    return sum;
}
```
</details>

<details markdown="1"><summary>Сортировка</summary>

#### Пузырьковая сортировка

```csharp
// Сортировка пузырьком: проходим по массиву и выполняем один проход в каждой итерации
public static void BubbleSort(int[] arr)
{
    for (int i = arr.Length - 1; i >= 0; i--)
        for (int j = 0; j < i; j++)
            if (arr[j] > arr[j + 1])
                (arr[j], arr[j + 1]) = (arr[j + 1], arr[j]);
}
```

```csharp
// Вспомогательная функция для замены значений в массиве
private static void Swap(int[] arr, int inx1, int inx2)
{   // Также возможно
    //(arr[inx1], arr[inx2]) = (arr[inx2], arr[inx1]);
    int tmp = arr[inx1];
    arr[inx1] = arr[inx2];
    arr[inx2] = tmp;
}
```

```csharp
public static void BubbleSortClaude(int[] arr)
{
    if (arr == null || arr.Length <= 1)
        return;

    int n = arr.Length;

    for (int i = 0; i < n - 1; i++)
    {
        bool swapped = false;

        // Last i elements are already in place
        for (int j = 0; j < n - i - 1; j++)
        {
            if (arr[j] > arr[j + 1])
            {
                (arr[j], arr[j + 1]) = (arr[j + 1], arr[j]);
                swapped = true;
            }
        }

        // If no swapping occurred, array is already sorted
        if (!swapped)
            break;
    }
}
```

```csharp
// Сортировка вставками (Insertion Sort)
public static void InsertionSort(int[] arr)
{
    // В случае сортировки, основанной на добавлении – мы помещаем каждый элемент в правильное место внутри отсортированного подмассива.
    for (int i = 1; i < arr.Length; i++)
    {
        int key = arr[i];
        int j = i - 1;
        // Перемещение больших элементов вправо на одну позицию
        while (j >= 0 && arr[j] > key)
        {
            arr[j + 1] = arr[j];
            j--;
        }
        arr[j + 1] = key; // Вставка элемента в правильное место
    }
}
```

```csharp
// Сортировка выбором (Selection Sort)
public static void SelectionSort(int[] arr)
{
    // Алгоритм, основанный на выборе – выбирается наименьшее значение на каждой итерации
    for (int i = 0; i < arr.Length - 1; i++)
    {
        int minIndex = i;
        for (int j = i + 1; j < arr.Length; j++)
        {
            if (arr[j] < arr[minIndex])
                minIndex = j;
        }
        // Замена значения на минимальное значение на текущее значение
        (arr[i], arr[minIndex]) = (arr[minIndex], arr[i]);
    }
}
```
</details>



<details markdown="1"><summary>Обобщённые вспомогательные методы</summary>

```csharp
// Generic methods
public static void Print<T>(T[] arr)
{
    foreach (T item in arr)
        Console.Write(item + ", ");
    Console.WriteLine();
}
```

```csharp
public static int Count<T>(T[] arr, T value)
{
    int count = 0;
    foreach (T item in arr)
        if (EqualityComparer<T>.Default.Equals(item, value))
            count++;
    return count;
}
```

```csharp
public static bool Exists<T>(T[] arr, T value)
{
    foreach (T item in arr)
        if (EqualityComparer<T>.Default.Equals(item, value))
            return true;
    return false;
}
```

<details markdown="1"><summary>Обобщённый метод поиска минимума (дополнительный материал)</summary>

```csharp
/// <summary>
/// и возвращает индекс минимального элемента, реализующего интерфейс IComparable, метод, принимающий массив любого объекта, реализующего IComparable.
/// Минимальное значение или объект, у которого свойство имеет минимальное значение
/// Generic version supporting any comparable type
/// Если ученик может изменять класс - он может позаботиться о том, чтобы он был подходящим для такого использования
/// Returns index -1 and default(T) when array is empty or null.
/// </summary>
public static (int Index, T MinValue) Min<T>(T[] arr) where T : IComparable<T>
{
    if (arr == null || arr.Length == 0)
        return (-1, default(T));

    int minIndex = 0;
    T minValue = arr[0];
    for (int i = 1; i < arr.Length; i++)
    {
        if (arr[i].CompareTo(minValue) < 0)
        {
            minIndex = i;
            minValue = arr[i];
        }
    }
    return (minIndex, minValue);
}
//// Example usage:
// var cars = new Car[] { new Car("Toyota", 20000), new Car("Honda", 18000), new Car("Ford", 22000) };
// var (minIndex, minCar) = Min(cars);
// Console.WriteLine($"Cheapest: {minCar.GetModel()} at {minCar.GetPrice()} (index {minIndex})");

public class Car : IComparable<Car>
{
    private string model;
    private double price;

    public Car(string model, double price)
    {
        this.model = model;
        this.price = price;
    }

    public string GetModel() { return model; }
    public void SetModel(string model) { this.model = model; }

    public double GetPrice() { return price; }
    public void SetPrice(double price) { this.price = price; }

    public int CompareTo(Car other)
    {
        if (other == null) return 1;
        return this.price.CompareTo(other.price);
    }
}

```


</details>

</details>

[Следующая глава — Повторение частей A и B]({{ '/cs3e/ru/ChapterGimelOpening/' | relative_url }}){: data-sequence-nav="next"}
