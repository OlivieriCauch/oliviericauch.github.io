const year = document.querySelector('#year');
year.textContent = new Date().getFullYear();

const downloadLink = document.querySelector('#final-cut-download');
const downloadStatus = document.querySelector('.download-status');
const DOWNLOAD_NAME = downloadLink?.getAttribute('download') || 'FinalCut-Portfolio-Windows-2026-12-18-combat-fix.zip';
const PART_COUNT = Number(downloadLink?.dataset.parts || 0);
let downloading = false;

if (downloadLink && downloadStatus && PART_COUNT > 0 && window.fetch && window.Blob) {
  downloadLink.addEventListener('click', async (event) => {
    event.preventDefault();
    if (downloading) return;
    downloading = true;
    downloadLink.setAttribute('aria-disabled', 'true');
    try {
      const baseUrl = downloadLink.getAttribute('href');
      const chunks = [];
      for (let i = 1; i <= PART_COUNT; i += 1) {
        downloadStatus.textContent = `Descargando Final Cut… ${i}/${PART_COUNT}`;
        const response = await fetch(`${baseUrl}.part${i}`);
        if (!response.ok) throw new Error(`HTTP ${response.status}`);
        chunks.push(await response.arrayBuffer());
      }
      downloadStatus.textContent = 'Preparando el ZIP…';
      const blob = new Blob(chunks, { type: 'application/zip' });
      const url = URL.createObjectURL(blob);
      const tempLink = document.createElement('a');
      tempLink.href = url;
      tempLink.download = DOWNLOAD_NAME;
      document.body.appendChild(tempLink);
      tempLink.click();
      tempLink.remove();
      setTimeout(() => URL.revokeObjectURL(url), 60000);
      downloadStatus.textContent = '¡Descarga lista! Extrae el ZIP y abre FinalCut.exe.';
    } catch {
      downloadStatus.textContent = 'No se pudo preparar la descarga. Comprueba tu conexión e inténtalo de nuevo.';
    } finally {
      downloading = false;
      downloadLink.removeAttribute('aria-disabled');
    }
  });
}

const copyButton = document.querySelector('.copy-email');
const copyStatus = document.querySelector('.copy-status');
let statusTimeout;

const EMAIL = 'oliviericauch@gmail.com';

function copyWithSelection() {
  const field = document.createElement('textarea');
  field.value = EMAIL;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  document.body.appendChild(field);
  field.select();
  let copied = false;
  try {
    copied = document.execCommand('copy');
  } catch {
    copied = false;
  }
  field.remove();
  return copied;
}

copyButton.addEventListener('click', async () => {
  clearTimeout(statusTimeout);
  let copied = false;
  if (navigator.clipboard && window.isSecureContext) {
    try {
      await navigator.clipboard.writeText(EMAIL);
      copied = true;
    } catch {
      copied = false;
    }
  }
  if (!copied) copied = copyWithSelection();
  copyStatus.textContent = copied
    ? '¡Correo copiado!'
    : 'Puedes seleccionar y copiar el correo directamente.';
  statusTimeout = setTimeout(() => {
    copyStatus.textContent = '';
  }, 5000);
});

if ('IntersectionObserver' in window) {
  const navLinks = document.querySelectorAll('nav a');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((link) => {
        const active = link.hash === `#${entry.target.id}`;
        link.classList.toggle('active', active);
        if (active) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });
    });
  }, { rootMargin: '-15% 0px -65% 0px', threshold: 0 });
  document.querySelectorAll('main > section').forEach((section) => observer.observe(section));
}
