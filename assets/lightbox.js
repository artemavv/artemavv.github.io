// Click on a project screenshot -> full-size image in a modal popup.
// Without JavaScript the link simply opens the image.
(function () {
  var links = document.querySelectorAll('a.shot');
  if (!links.length || !window.HTMLDialogElement) return;

  var dialog = document.createElement('dialog');
  dialog.className = 'lightbox';
  var close = document.createElement('button');
  close.type = 'button';
  close.textContent = '×';
  close.setAttribute('aria-label', { it: 'Chiudi', de: 'Schließen', es: 'Cerrar' }[document.documentElement.lang] || 'Close');
  var image = document.createElement('img');
  dialog.append(close, image);
  document.body.append(dialog);

  links.forEach(function (link) {
    link.addEventListener('click', function (event) {
      // keep "open in new tab / window" working
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      dialog.setAttribute('aria-label', image.alt);
      dialog.showModal();
    });
  });

  close.addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (event) {
    if (event.target === dialog) dialog.close();   // click outside the picture
  });
  dialog.addEventListener('close', function () { image.removeAttribute('src'); });
})();
