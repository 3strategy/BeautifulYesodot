---
name: export-lesson-pdf
description: Export or regenerate printable A4 PDFs from BeautifulYesodot Markdown lessons. Use when asked to convert a lesson, print a reference sheet or refresh its PDF after edits.
---

# Export a BeautifulYesodot lesson

Follow the [shared export instructions](../../../../BeautifulMivney/.agents/skills/export-lesson-pdf/SKILL.md) for lesson selection, output options and PDF checks. Resolve lesson names in BeautifulYesodot first.

From the BeautifulYesodot root, call the [shared exporter](../../../../BeautifulMivney/scripts/Export-LessonPdf.ps1) in Windows PowerShell with the requested local Markdown path.

```powershell
powershell.exe -NoProfile -ExecutionPolicy Bypass -File ..\BeautifulMivney\scripts\Export-LessonPdf.ps1 ".\cs2\Chapter7Ex7.2.md"
```

This writes `cs2/Chapter7Ex7.2.pdf` beside the lesson. Keep the script and its Playwright dependency in the sibling BeautifulMivney checkout.
