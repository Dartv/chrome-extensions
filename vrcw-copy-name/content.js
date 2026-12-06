// Thumbnail links are the /world/detail/ anchors that wrap an <img>; the title links don't.
document.addEventListener('click', (e) => {
  if (e.button !== 0 || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return; // modified clicks still open the page
  const link = e.target.closest('a[href*="/world/detail/"]');
  const img = link && link.querySelector('img[alt]');
  if (!img) return;
  e.preventDefault();
  navigator.clipboard.writeText(img.alt).then(
    () => toast(`Copied: ${img.alt}`),
    () => toast('Copy failed')
  );
}, true);

function toast(text) {
  const el = document.createElement('div');
  el.textContent = text;
  el.style.cssText = 'position:fixed;bottom:20px;left:50%;transform:translateX(-50%);z-index:99999;' +
    'background:#1f2937;color:#fff;padding:8px 14px;border-radius:6px;font:14px sans-serif;pointer-events:none';
  document.body.append(el);
  setTimeout(() => el.remove(), 1500);
}
