const select = selector => document.querySelector(selector);
const gallery = [...document.querySelectorAll('.gallery button')];
const viewer = select('#viewer');
let active = 0;

function showImage(index) {
  active = (index + gallery.length) % gallery.length;
  const card = gallery[active];
  select('#full-image').src = card.querySelector('img').src;
  select('#caption').textContent = card.textContent.trim();
  select('#count').textContent = (active + 1) + ' / ' + gallery.length;
}

select('.guide').onclick = () => select('#setup').showModal();
gallery.forEach((button, index) => {
  button.onclick = () => {
    showImage(index);
    viewer.showModal();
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
