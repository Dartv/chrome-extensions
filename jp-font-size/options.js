const input = document.getElementById('scale');
const val = document.getElementById('val');
const show = () => (val.value = Math.round(input.value * 100) + '%');

chrome.storage.sync.get({ scale: 1.3 }, ({ scale }) => { input.value = scale; show(); });
input.addEventListener('input', () => { show(); chrome.storage.sync.set({ scale: +input.value }); });
