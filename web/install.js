// Safari puede separar los datos de la pestaña y los de la app instalada.
// Confirmar la descarga dentro de la app, incluso si ya se abrió en Safari.
(() => {
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) ||
    (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  const standalone = navigator.standalone || matchMedia('(display-mode: standalone)').matches;
  if (!ios && !standalone) return;

  const notice = document.createElement('aside');
  notice.style.cssText = 'position:fixed;z-index:9999;top:calc(env(safe-area-inset-top,0px) + 10px);left:50%;transform:translateX(-50%);width:min(92%,420px);padding:14px 16px;display:flex;align-items:center;gap:12px;border:1px solid #d5b56d;border-radius:16px;background:white;color:#0f172a;box-shadow:0 5px 20px #0f172a26;font:14px/1.4 system-ui';
  const message = document.createElement('p');
  message.setAttribute('role', 'status');
  message.style.flex = '1';
  const close = document.createElement('button');
  close.textContent = 'Cerrar';
  close.style.cssText = 'color:#87500e;font-weight:600;min-height:44px';
  close.onclick = () => notice.remove();
  notice.append(message, close);
  document.body.append(notice);

  if (!standalone) {
    message.textContent = 'Para instalar VerboVivo en Safari, toca Compartir → Añadir a pantalla de inicio. Abre el icono con internet la primera vez.';
    return;
  }
  const failed = 'No se confirmó la descarga. Comprueba la conexión y el espacio libre, cierra la app y vuelve a abrirla.';
  if (!('serviceWorker' in navigator)) {
    message.textContent = failed;
    return;
  }
  if (navigator.serviceWorker.controller) {
    notice.remove();
    return;
  }
  message.textContent = 'Preparando VerboVivo para usar sin conexión. Mantén la app abierta.';
  const timeout = setTimeout(() => { message.textContent = failed; }, 90000);
  navigator.serviceWorker.ready.then(() => {
    clearTimeout(timeout);
    message.textContent = 'VerboVivo está listo para usar sin conexión. Los modelos de IA son descargas opcionales.';
    navigator.storage?.persist?.().catch(() => {});
    setTimeout(() => notice.remove(), 6500);
  });
})();
