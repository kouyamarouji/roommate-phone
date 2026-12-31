'use strict';
const viewer = document.getElementById('viewer');
if (typeof viewer.showModal === 'function') {
  const image = viewer.querySelector('img');
  for (const link of document.querySelectorAll('.shots a')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      document.getElementById('shot-name').textContent = link.getAttribute('aria-label').replace(/を拡大$/, '');
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      viewer.showModal();
      viewer.scrollTop = 0;
    });
  }
  viewer.querySelector('button').onclick = () => viewer.close();
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
