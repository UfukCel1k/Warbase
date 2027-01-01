const select = selector => document.querySelector(selector);
const gallery = [...document.querySelectorAll('.gallery button')];
const viewer = select('#viewer');
const clip = select('#flight');
const photo = select('#full-image');
viewer.addEventListener('close', () => clip.pause());
let active = 0;

function showImage(index) {
  active = (index + gallery.length) % gallery.length;
  const card = gallery[active];
  const video = Boolean(card.dataset.clip);
  clip.hidden = !video;
  photo.hidden = video;
  if (video) {
    if (clip.getAttribute('src') !== card.dataset.clip) clip.src = card.dataset.clip;
    clip.setAttribute('aria-label', card.getAttribute('aria-label'));
    clip.currentTime = 0;
    // Leave playback controls available if the browser requires a second tap.
    clip.play().catch(() => {});
  } else {
    clip.pause();
    photo.src = card.querySelector('img').src;
  }
  select('#caption').textContent = card.textContent.trim();
  select('#count').textContent = (active + 1) + ' / ' + gallery.length;
}

select('.guide').onclick = () => select('#setup').showModal();
gallery.forEach((button, index) => {
  button.onclick = () => {
    viewer.showModal();
    showImage(index);
  };
});
select('#next').onclick = () => showImage(active + 1);
select('#prev').onclick = () => showImage(active - 1);
viewer.onkeydown = event => {
  if (event.key === 'ArrowRight') showImage(active + 1);
  if (event.key === 'ArrowLeft') showImage(active - 1);
};

document.querySelectorAll('dialog').forEach(dialog => {
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = event => {
    if (event.target !== dialog) return;
    const rect = dialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right ||
        event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
  };
});
