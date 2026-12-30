'use strict';
(() => {
  const dialog = document.querySelector('.edition dialog');
  if (!dialog) return;
  const image = dialog.querySelector('img');
  for (const button of document.querySelectorAll('figure button')) {
    button.onclick = () => {
      const thumb = button.querySelector('img');
      image.src = thumb.src;
      image.alt = thumb.alt;
      image.classList.remove('big');
      dialog.showModal();
    };
  }
  image.onclick = () => image.classList.toggle('big');
  dialog.querySelector('button').onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
})();
