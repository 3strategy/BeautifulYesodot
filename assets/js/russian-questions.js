(async function () {
  const index = new URL(document.currentScript.dataset.questionIndex, document.baseURI);
  try {
    const response = await fetch(index);
    if (!response.ok) return;

    const available = new Set(await response.json());
    const basePath = index.pathname.replace(/\/bagruyot\/russian-questions\.json$/, '');
    for (const link of document.querySelectorAll('main table a[href]')) {
      const question = link.pathname.match(/^(\/bagruyot\/[^/]+)\/(q\d+\.pdf)$/);
      if (link.origin !== index.origin || !question) continue;

      const russianPath = question[1] + '/RUS/' + question[2];
      if (!available.has(russianPath)) continue;

      link.href = basePath + russianPath;
      link.hreflang = 'ru';
      link.append(' РУС');
    }
  } catch {
    // Keep the Hebrew links when the Russian PDF index cannot be loaded.
  }
}());
