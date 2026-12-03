---
layout: page
title: Восстановление SQL Server LocalDB
subtitle: SQL Server 2025 LocalDB на NVMe – Восстановление реестра и экземпляра
lang: ru
translation_of: /cs3e/fixLocalDB/
---

# Исправление сбоев при запуске SQL Server LocalDB (SQL Server 2025 LocalDB на NVMe)

## Scope
Используйте это на компьютерах Windows, где `MSSQLLocalDB` (или другие экземпляры LocalDB) не запускаются с ошибками, такими как:

- `SQL Server process failed to start`
- Ошибка журнала событий LocalDB с кодом `575`
- Журнал ошибок SQL показывает `misaligned log IOs`
- Журнал ошибок SQL показывает отсутствие файлов базы данных системы по поддельному пути, например, `F:\dbs\...\mkmastr.nativeproj\...`

Этот сценарий устраняет две проблемы, которые мы обнаружили вместе:

1. Проблема с отчетом размера сектора NVMe (`PhysicalBytesPerSectorForPerformance = 32768`), которая приводит к сбою LocalDB при запуске.
2. Устаревшая/некорректная информация о экземпляре LocalDB внутри старого `master.mdf` (пути к системным БД указывают на `F:\dbs\...`).

## Важно (Прочтите перед началом)
- Запустите шаги реестра и `fsutil` в **PowerShell от имени администратора**.
- Восстановление экземпляра LocalDB удаляет системные файлы LocalDB и любые базы данных, хранящиеся в папке этого экземпляра.
- Сделайте резервную копию данных LocalDB перед удалением экземпляров.
- **Необходимо перезагрузить систему после изменения реестра**, прежде чем повторно тестировать LocalDB.

## Шаг 0: Оптимизированная работа в классе (быстрая первая проходка)

При помощи множества студенческих ноутбуков, попробуйте это сначала, прежде чем проводить полное диагностирование.

### 0A) Сначала восстановите исходную версию (без изменения реестра, без перезагрузки)

```powershell
sqllocaldb stop MSSQLLocalDB -k
sqllocaldb delete MSSQLLocalDB
sqllocaldb create MSSQLLocalDB -s
```

Если это успешно, проверьте и остановитесь здесь:

```powershell
sqllocaldb i MSSQLLocalDB
```

Expected:

- `State: Running`

### 0B) Если 0A завершится неудачно, быстро классифицируйте из `error.log`

```powershell
Get-Content "$env:LOCALAPPDATA\Microsoft\Microsoft SQL Server Local DB\Instances\MSSQLLocalDB\error.log" -Tail 120
```

Interpretation:

- Если лог ссылается на `F:\dbs\...`, это устаревшие метаданные экземпляра. Продолжить с шагами по восстановлению экземпляра (Шаг 6), включая создание пользовательских экземпляров, если необходимо.
- Если журнал показывает `misaligned log IOs`, или ранний сбой при запуске, продолжайте с исправлением пути хранения (Шаг 1 -> Шаг 2 -> Шаг 3 -> Шаг 4).
- Если неясно, перейдите к шагу 1 для полного анализа.

## Шаг 1: Подтвердить наличие симптома (Админ PowerShell)

```powershell
sqllocaldb i
sqllocaldb start MSSQLLocalDB
```

Если произошла ошибка, проверьте информацию о секторе:

```powershell
fsutil fsinfo sectorinfo C:
```

Типичный проблемный вывод:

- `LogicalBytesPerSector : 512`
- `PhysicalBytesPerSectorForAtomicity : 4096`
- `PhysicalBytesPerSectorForPerformance : 32768`

Также подтвердите, что драйвер NVMe - это `stornvme` от Microsoft (ниже приведенная настройка реестра направлена на этот драйвер):

```powershell
Get-CimInstance Win32_PnPSignedDriver |
  Where-Object { $_.DeviceName -match 'NVMe|NVM Express' -or $_.FriendlyName -match 'NVMe|NVM Express' } |
  Select-Object DeviceName, DriverProviderName, DriverVersion, InfName
```

Ожидаемый драйвер контроллера для этого исправления: `stornvme.inf`.

## Шаг 2: Применить переопределение размера сектора NVMe (PowerShell с правами администратора)

Выполните это точно:

```powershell
New-ItemProperty `
  -Path "HKLM:\SYSTEM\CurrentControlSet\Services\stornvme\Parameters\Device" `
  -Name "ForcedPhysicalSectorSizeInBytes" `
  -PropertyType MultiString `
  -Value "* 4095" `
  -Force
```

Проверка существования значения:

```powershell
Get-ItemProperty -Path 'HKLM:\SYSTEM\CurrentControlSet\Services\stornvme\Parameters\Device' |
  Select-Object ForcedPhysicalSectorSizeInBytes
```

Expected:

- `ForcedPhysicalSectorSizeInBytes : {* 4095}`

## Step 3: Reboot (Required)

**Перезагрузите компьютер сейчас. Не пропускайте этот шаг.**

Переопределение реестра на уровне драйвера не вступает в силу до перезагрузки.

## Шаг 4: Протестировать LocalDB после перезагрузки

Откройте PowerShell (не требуется права администратора) и протестируйте:

```powershell
sqllocaldb start MSSQLLocalDB
```

Если это все равно не удается, проверьте журнал ошибок SQL LocalDB:

```powershell
Get-Content "$env:LOCALAPPDATA\Microsoft\Microsoft SQL Server Local DB\Instances\MSSQLLocalDB\error.log" -Tail 120
```

Interpretation:

- Если вы все еще видите `misaligned log IOs`, за которыми следует немедленный сбой, то исправление сектора не сработало. Повторно проверьте шаг 2 и убедитесь, что машина была перезагружена.
- Если LocalDB становится значительно более сложным (например, `SQL Server is now ready for client connections` готов к подключению клиентов), но затем возникает ошибка при попытке открыть `model`/`msdb` под `F:\dbs\...`, то метаданные экземпляра устарели/неверны и их необходимо пересоздать (следующие шаги).

## Шаг 5: Создайте резервную копию данных LocalDB перед удалением экземпляров (Рекомендуется)

Вывести все экземпляры:

```powershell
sqllocaldb i
```

Необязательно: найти несистемные файлы базы данных внутри папок экземпляров LocalDB:

```powershell
Get-ChildItem "$env:LOCALAPPDATA\Microsoft\Microsoft SQL Server Local DB\Instances" -Recurse -File -Include *.mdf,*.ldf |
  Where-Object {
    $_.Name -notin @(
      'master.mdf','mastlog.ldf',
      'model.mdf','modellog.ldf',
      'msdbdata.mdf','msdblog.ldf',
      'tempdb.mdf','templog.ldf'
    )
  } |
  Select-Object FullName, Length, LastWriteTime
```

Необязательно: создать резервную копию всей папки экземпляра LocalDB:

```powershell
$src = "$env:LOCALAPPDATA\Microsoft\Microsoft SQL Server Local DB\Instances"
$dst = "$env:USERPROFILE\Desktop\LocalDB-Instances-Backup-$(Get-Date -Format yyyyMMdd-HHmmss)"
Copy-Item $src $dst -Recurse -Force
```

## Шаг 6: Восстановить поврежденные экземпляры LocalDB (перезагрузка не требуется)

### Значение по умолчанию (`MSSQLLocalDB`)

```powershell
sqllocaldb stop MSSQLLocalDB -k
sqllocaldb delete MSSQLLocalDB
sqllocaldb create MSSQLLocalDB -s
```

Ожидаемый результат:

- `LocalDB instance "MSSQLLocalDB" created ...`
- `LocalDB instance "MSSQLLocalDB" started.`

### Пример пользовательского экземпляра (`ProjectModels`)

```powershell
sqllocaldb stop ProjectModels -k
sqllocaldb delete ProjectModels
sqllocaldb create ProjectModels
sqllocaldb start ProjectModels
```

Notes:

- Используйте `-s` в команде `create`, чтобы запустить её немедленно.
- Повторить для каждого экземпляра LocalDB, созданного на машине.

## Шаг 7: Проверка успешности

```powershell
sqllocaldb i MSSQLLocalDB
sqllocaldb i ProjectModels
```

Expected:

- `State: Running` для экземпляров, которые были запущены

Необязательное SQL-уровневое тестирование (по умолчанию):

```powershell
sqlcmd -S "(localdb)\MSSQLLocalDB" -Q "select @@version"
```

Если `sqlcmd` не установлен, проверка состояния `sqllocaldb` достаточна для базовой проверки.

## Шаг 8: Если после всех шагов всё ещё не удалось

Проверьте журнал ошибок ещё раз и классифицируйте сбой:

### A) Все еще падает на ранних этапах при использовании `misaligned log IOs`
Выполните следующие действия:

- Проверьте значение реестра `ForcedPhysicalSectorSizeInBytes` (`* 4095`) повторно.
- Подтвердить, что контроллер NVMe использует файл `stornvme.inf`
- Подтвердите, что машина была перезагружена после шага 2
- Повторно выполнить `fsutil fsinfo sectorinfo C:`

### B) Не работает после `SQL Server is now ready for client connections` и ссылается на `F:\dbs\...`
Выполните следующие действия:

- Удалить/пересоздать все затронутые экземпляры LocalDB (Шаг 6)
- Не используйте старую копию `master.mdf`

### C) Новая инстанция LocalDB по-прежнему не удается запустить по пути `F:\dbs\...`
Это предполагает проблему с локальной базой данных (LocalDB) на уровне установки для этой машины.

Try:

1. Установка/обновление SQL Server 2025 LocalDB из более новой сборки (Cumulative Update).
2. Пересоздать экземпляры LocalDB.

## Шаг 9: Откат (если необходимо)

Если вам нужно удалить переопределение NVMe позже (через PowerShell администратора):

```powershell
Remove-ItemProperty `
  -Path "HKLM:\SYSTEM\CurrentControlSet\Services\stornvme\Parameters\Device" `
  -Name "ForcedPhysicalSectorSizeInBytes"
```

Затем перезагрузить.

## Быстрая проверка состояния (для каждого компьютера)

1. (Быстрая установка) Восстановить `MSSQLLocalDB` (`stop/delete/create -s`). Если всё работает, остановитесь здесь.
2. Открыть **PowerShell с правами администратора**.
3. Выполните команду `fsutil fsinfo sectorinfo C:` и обратите внимание, является ли значение `PhysicalBytesPerSectorForPerformance` равным `32768`.
4. Apply `ForcedPhysicalSectorSizeInBytes = "* 4095"` under `stornvme`.
5. **Reboot**.
6. Запустить `sqllocaldb start MSSQLLocalDB`.
7. Если при неудаче возникает ошибка `F:\dbs\...` в файле `error.log`, удалите/пересоздайте затронутые экземпляры LocalDB.
8. Validate `sqllocaldb i <instance>` shows `State: Running`.
