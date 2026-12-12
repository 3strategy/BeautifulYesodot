// Private rehearsal. The link fragment stays in the browser.
// For an approved release the include switches to the independent Render player.
;(() => {
  const host = document.querySelector('[data-lesson-review]')
  if (!host) return
  const { lessonReview: id, lang, title } = host.dataset
  const files = {
    'taba/razor': 'lesson-review-razor-b46be665b127.bin',
    'taba/ef': 'lesson-review-ef-684660ed7b3c.bin'
  }
  if (!Object.hasOwn(files, id) || !['he', 'en', 'ru'].includes(lang)) return
  const url = new URL('../' + files[id], document.currentScript.src)

  // Only the opt-in link remembers a non-exportable CryptoKey on this browser.
  // The marker avoids opening a database for students who never enabled review.
  const marker = 'taba-review-until'
  const week = 7 * 24 * 60 * 60 * 1000
  function storedKey(action, key) {
    return new Promise((resolve, reject) => {
      const open = indexedDB.open('taba-lesson-review', 1)
      open.onupgradeneeded = () => open.result.createObjectStore('access')
      open.onerror = open.onblocked = reject
      open.onsuccess = () => {
        const db = open.result
        try {
          const tx = db.transaction('access', action === 'get' ? 'readonly' : 'readwrite')
          const store = tx.objectStore('access')
          const request = action === 'put' ? store.put(key, 'review') : store[action]('review')
          tx.oncomplete = () => resolve(request.result)
          tx.onabort = reject
        } catch (error) { reject(error) } finally { db.close() }
      }
    })
  }

  function hideReview() {
    host.replaceChildren()
    host.hidden = true
    host.className = ''
  }

  function forget() {
    hideReview()
    try { localStorage.removeItem(marker) } catch { /* Storage disabled. */ }
    storedKey('delete').catch(() => {})
  }

  function controls() {
    const bar = document.createElement('div')
    bar.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:.5rem;flex-wrap:wrap;font-size:.94rem;margin-block:.5rem'
    const jump = document.createElement('a')
    const next = id === 'taba/razor' ? 15 : 12
    const slug = next === 15 ? '15-ef-sqlite' : '12-first-dynamic-page'
    const folder = lang === 'he' ? '' : lang + '/'
    jump.href = '/taba/' + folder + slug + '/?lang=' + lang + '&menu=taba#lesson-animation'
    jump.textContent = { he: 'לשיעור ', en: 'Go to lesson ', ru: 'К уроку ' }[lang] + next
    const exit = document.createElement('button')
    exit.type = 'button'
    exit.style.cssText = 'padding:.5rem;background:none;color:inherit;border:1px solid currentColor;border-radius:.5rem;cursor:pointer'
    exit.textContent = { he: 'סיום התצוגה המקדימה', en: 'Exit preview', ru: 'Выйти из просмотра' }[lang]
    exit.onclick = forget
    bar.append(jump, exit)
    return bar
  }

  async function unlock(key) {
    const response = await fetch(url, { credentials: 'omit' })
    if (!response.ok) throw new Error()
    const data = new Uint8Array(await response.arrayBuffer())
    const compressed = await crypto.subtle.decrypt(
      { name: 'AES-GCM', iv: data.subarray(0, 12) }, key, data.subarray(12)
    )
    const stream = new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'))
    const html = await new Response(stream).text()
    const frame = document.createElement('iframe')
    frame.title = title
    frame.setAttribute('sandbox', 'allow-scripts')
    frame.allowFullscreen = true
    // Leave room for wrapped captions and both language selectors on narrow screens.
    frame.style.cssText = 'display:block;width:100%;aspect-ratio:16/10;min-height:clamp(29rem,85vw,33rem);border:0;border-radius:1rem'
    frame.srcdoc = html.replace('__LANG__', lang).replace('__DIR__', lang === 'he' ? 'rtl' : 'ltr').replace('__ID__', id)
    return frame
  }

  async function openReview() {
    const params = new URLSearchParams(location.hash.slice(1))
    const token = params.get('review')
    let key
    if (token) {
      if (!/^[A-Za-z0-9_-]{43}$/.test(token)) return
      const bytes = Uint8Array.from(atob(token.replace(/-/g, '+').replace(/_/g, '/') + '='), c => c.charCodeAt(0))
      key = await crypto.subtle.importKey('raw', bytes, 'AES-GCM', false, ['decrypt'])
    } else {
      try {
        const until = localStorage.getItem(marker)
        if (!until) return
        if (!(Number(until) > Date.now())) return forget()
        key = await storedKey('get')
        if (!key) return forget()
      } catch { return }
    }
    host.hidden = false
    host.textContent = {
      he: 'טוענים את ההנפשה והקריינות באנגלית…',
      en: 'Loading the animation and English narration…',
      ru: 'Загрузка анимации и английской озвучки…'
    }[lang]
    try {
      const frame = await unlock(key)
      if (!token && !(Number(localStorage.getItem(marker)) > Date.now())) return hideReview()
      let remembered = !token
      if (token && params.get('remember') === '1') {
        try {
          await storedKey('put', key)
          localStorage.setItem(marker, String(Date.now() + week))
          remembered = true
          history.replaceState(history.state, '', location.pathname + location.search)
        } catch { /* A private link still works when browser storage is unavailable. */ }
      }
      host.className = 'lesson-player'
      host.replaceChildren(frame)
      if (remembered) host.append(controls())
    } catch {
      host.textContent = {
        he: 'לא ניתן לפתוח את ההנפשה. נסו לפתוח את קישור הצפייה המלא בדפדפן עדכני.',
        en: 'Cannot open the animation. Open the full review link in a current browser.',
        ru: 'Не удалось открыть анимацию. Откройте полную ссылку для просмотра в современном браузере.'
      }[lang]
    }
    if (token || location.hash === '#lesson-animation') host.scrollIntoView({ block: 'center' })
  }

  window.addEventListener('hashchange', () => {
    if (location.hash.startsWith('#review=')) openReview()
  })
  window.addEventListener('storage', event => {
    if (event.key === marker && !event.newValue) hideReview()
  })
  window.addEventListener('pageshow', event => {
    if (event.persisted && !location.hash.startsWith('#review=')) {
      hideReview()
      openReview()
    }
  })
  openReview()
})()
