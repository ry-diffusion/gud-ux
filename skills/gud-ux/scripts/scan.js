// Paste into a page (console or browser tool). Returns facts to confirm on screen, not verdicts.
// shortcut: ignores iframes and shadow DOM, scan them separately if the page depends on them.
(globalThis.gudUxScan = () => {
  const all = (sel, root = document) => [...root.querySelectorAll(sel)]
  const text = el => (el?.innerText || el?.textContent || '').trim().replace(/\s+/g, ' ')
  const style = el => getComputedStyle(el)
  // offsetParent is null for position:fixed, so it would hide sticky bars and dialogs.
  const rendered = el => el.getClientRects().length > 0
  const invisible = el => style(el).visibility !== 'visible' || style(el).opacity === '0'
  const box = el => el.getBoundingClientRect()
  const name = el => (
    (el.getAttribute('aria-labelledby') || '').split(/\s+/).filter(Boolean).map(id => text(document.getElementById(id))).join(' ') ||
    el.getAttribute('aria-label') || [...(el.labels || [])].map(text).join(' ') || el.getAttribute('alt') ||
    (el.matches('input[type=submit],input[type=button],input[type=reset]') ? el.value : '') ||
    (el.matches('input,select,textarea') ? '' : text(el) || all('img[alt],svg title', el).map(x => x.alt || text(x)).join(' ')) ||
    el.title || '').trim()
  const where = el => {
    const label = (name(el) || el.getAttribute('placeholder') || text(el)).slice(0, 50)
    return el.tagName.toLowerCase() + (el.id ? '#' + el.id : el.name ? `[name=${el.name}]` : '') + (label ? ` "${label}"` : '')
  }

  const native = 'a[href],button,input:not([type=hidden]),select,textarea,summary'
  const roles = '[role=button],[role=link],[role=tab],[role=menuitem],[role=checkbox],[role=radio],[role=switch],[role=option]'
  const controls = all(`${native},${roles}`).filter(rendered)
  const fields = controls.filter(el => el.matches('input:not([type=submit],[type=button],[type=reset],[type=image]),select,textarea'))
  const target = el => el.matches('input[type=checkbox],input[type=radio]') && el.labels?.[0] ? el.labels[0] : el
  const inSentence = el => style(el).display === 'inline' && text(el.parentElement).length > text(el).length + 20
  const viewport = document.querySelector('meta[name=viewport]')?.content || ''

  return {
    page: {
      title: document.title, lang: document.documentElement.lang, viewport,
      blocksZoom: /user-scalable\s*=\s*(no|0)|maximum-scale\s*=\s*1(\.0*)?(?![\d.])/i.test(viewport),
      scrollsSideways: document.documentElement.scrollWidth > innerWidth,
    },
    headings: all('h1,h2,h3,h4,h5,h6').filter(rendered).map(h => `${h.tagName} ${text(h).slice(0, 80)}`),
    controls: controls.length,
    withoutName: controls.filter(el => !name(el)).map(where),
    placeholderAsLabel: fields.filter(el => !name(el) && el.getAttribute('placeholder')).map(where),
    clickableButNotControl: all('body *').filter(el => rendered(el) && !el.closest(`${native},${roles},label`) &&
      (el.hasAttribute('onclick') || (style(el).cursor === 'pointer' && style(el.parentElement).cursor !== 'pointer'))).map(where),
    invisibleControls: controls.filter(invisible).map(where),
    smallTargets: controls.filter(el => !invisible(el) && !inSentence(el)).map(el => [el, box(target(el))])
      .filter(([, r]) => r.width < 24 || r.height < 24).map(([el, r]) => `${where(el)} ${Math.round(r.width)}x${Math.round(r.height)}`),
    fieldsUnder16px: fields.filter(el => !el.matches('[type=checkbox],[type=radio],[type=range]') && parseFloat(style(el).fontSize) < 16).map(where),
    pinnedOverContent: all('body *').filter(el => rendered(el) && /fixed|sticky/.test(style(el).position))
      .map(el => `${where(el)} ${Math.round(box(el).width)}x${Math.round(box(el).height)}`),
    imagesWithoutAlt: all('img:not([alt])').map(i => i.getAttribute('src')),
  }
})()
