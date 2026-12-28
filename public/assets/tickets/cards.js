// Companion renderer for cards.css. Existing guides can also use its markup directly.
(() => {
  const base = new URL('.', document.currentScript.src)
  function tag(name, text) {
    const el = document.createElement(name)
    if (text != null) el.textContent = text
    return el
  }
  window.renderTickets = (host, groups) => {
    const list = document.createDocumentFragment()
    for (const {icon, title, items} of groups) {
      if (!items.length) continue
      const card = tag('article'), heading = tag('h4'), img = tag('img')
      img.src = new URL(encodeURIComponent(icon)+'.svg', base)
      img.alt = ''
      heading.append(img, title)
      card.append(heading)
      for (const [name, price, note, action] of items) {
        const row = tag('div'), label = tag(action ? 'button' : 'b', name)
        if (action) {
          label.type = 'button'
          label.addEventListener('click', action)
        }
        row.append(label,tag('strong',price))
        if (note) row.append(tag('small',note))
        card.append(row)
      }
      list.append(card)
    }
    host.classList.add('booking')
    host.replaceChildren(list)
  }
})()
