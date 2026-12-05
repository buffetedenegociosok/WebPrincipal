/* Superposición de columnas: ?grid la muestra; la tecla G la prende y apaga. */
const overlay = document.getElementById('grid-overlay');
if (overlay) {
  if (/[?&]grid(=|&|$)/.test(location.search)) overlay.hidden = false;
  addEventListener('keydown', (e) => {
    const t = e.target as HTMLElement;
    if (e.key.toLowerCase() !== 'g' || e.metaKey || e.ctrlKey || e.altKey || t.closest('input, textarea, [contenteditable]')) return;
    overlay.hidden = !overlay.hidden;
  });
}
