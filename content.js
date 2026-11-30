// Kana, kanji, JP punctuation and fullwidth forms. Kanji also matches Chinese text; there's no way to tell them apart per character.
const RE = /[\p{Script=Hiragana}\p{Script=Katakana}\p{Script=Han}　-〿！-ﾟ]+/gu;
const SKIP = 'script,style,noscript,textarea,title,.jp-big,[contenteditable]';

function wrap(node) {
  const parent = node.parentElement;
  if (!parent || parent.closest(SKIP)) return;
  const text = node.nodeValue;
  const matches = [...text.matchAll(RE)];
  if (!matches.length) return;
  const frag = document.createDocumentFragment();
  let last = 0;
  for (const m of matches) {
    if (m.index > last) frag.append(text.slice(last, m.index));
    const span = document.createElement('span');
    span.className = 'jp-big';
    span.textContent = m[0];
    frag.append(span);
    last = m.index + m[0].length;
  }
  if (last < text.length) frag.append(text.slice(last));
  node.replaceWith(frag);
}

function scan(root) {
  if (root.nodeType === Node.TEXT_NODE) return wrap(root);
  if (root.nodeType !== Node.ELEMENT_NODE) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(wrap);
}

const applyScale = (scale) => document.documentElement.style.setProperty('--jp-big-scale', scale + 'em');
chrome.storage.sync.get({ scale: 1.3 }, ({ scale }) => applyScale(scale));
chrome.storage.onChanged.addListener((c) => c.scale && applyScale(c.scale.newValue));

scan(document.body);
// Our own inserted spans are skipped by SKIP, so this doesn't loop.
new MutationObserver((muts) => {
  for (const m of muts) {
    if (m.type === 'characterData') wrap(m.target);
    else m.addedNodes.forEach(scan);
  }
}).observe(document.body, { childList: true, subtree: true, characterData: true });
