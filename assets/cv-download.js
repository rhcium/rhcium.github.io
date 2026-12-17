'use strict';
(() => {
  const status = document.getElementById('status');
  const open = document.getElementById('open');
  if (window.self !== window.top) {
    status.textContent = 'Open this page in a new tab to start the download.';
    open.hidden = false;
    document.getElementById('save').before(open);
    return;
  }
  const url = new URL(location.href);
  if (url.searchParams.get('auto') !== '1') return;
  // Refreshing the confirmation page should not start a second download.
  url.searchParams.delete('auto');
  try { history.replaceState(null, '', url); } catch {}
  status.textContent = 'Your download should start automatically. If it doesn’t, select Download PDF below.';
  document.getElementById('save').click();
})();
