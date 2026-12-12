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

  async function unlock(token) {
    const bytes = Uint8Array.from(atob(token.replace(/-/g, '+').replace(/_/g, '/') + '='), c => c.charCodeAt(0))
    const key = await crypto.subtle.importKey('raw', bytes, 'AES-GCM', false, ['decrypt'])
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
    const token = new URLSearchParams(location.hash.slice(1)).get('review')
    if (!/^[A-Za-z0-9_-]{43}$/.test(token || '')) return
    host.hidden = false
    host.textContent = {
      he: 'טוענים את ההנפשה והקריינות באנגלית…',
      en: 'Loading the animation and English narration…',
      ru: 'Загрузка анимации и английской озвучки…'
    }[lang]
    try {
      const frame = await unlock(token)
      host.className = 'lesson-player'
      host.replaceChildren(frame)
    } catch {
      host.textContent = {
        he: 'לא ניתן לפתוח את ההנפשה. נסו לפתוח את קישור הצפייה המלא בדפדפן עדכני.',
        en: 'Cannot open the animation. Open the full review link in a current browser.',
        ru: 'Не удалось открыть анимацию. Откройте полную ссылку для просмотра в современном браузере.'
      }[lang]
    }
    host.scrollIntoView({ block: 'center' })
  }

  window.addEventListener('hashchange', openReview)
  openReview()
})()
