(() => {
  const network = navigator.connection;
  if (!/^https?:$/.test(location.protocol) ||
      network?.saveData || /2g/.test(network?.effectiveType || '') ||
      ['#overview','#north','#west'].includes(location.hash)) return;
  const seen = new Set();
  function warm(card) {
    if (seen.has(card.href) || document.hidden) return;
    const hint = document.createElement('link');
    hint.rel = 'prefetch';
    hint.as = 'document';
    hint.href = card.href;
    seen.add(card.href);
    document.head.append(hint);
  }
  const cards = document.querySelectorAll('a.post');
  for (const card of cards) {
    for (const event of ['pointerenter','focus','pointerdown']) {
      card.addEventListener(event, () => warm(card), {passive:true});
    }
  }
  if (cards.length === 1) window.addEventListener('load', () => {
    if (window.requestIdleCallback) requestIdleCallback(() => warm(cards[0]), {timeout:1200});
    else setTimeout(() => warm(cards[0]), 400);
  }, {once:true});
})();
