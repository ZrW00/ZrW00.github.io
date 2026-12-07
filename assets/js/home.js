const nav = document.getElementById('nav');
const links = [...nav.querySelectorAll('a')];
const headings = links.map(link => document.getElementById(link.hash.slice(1)));

let current;
function markSection() {
  const index = headings.reduce((last, h, i) => h.getBoundingClientRect().top <= 130 ? i : last, 0);
  if (current === links[index]) return;
  if (current) current.removeAttribute('aria-current');
  current = links[index];
  current.setAttribute('aria-current', 'location');
}
window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('resize', markSection);
markSection();

const viewer = document.querySelector('.zoom');
if (typeof viewer.showModal === 'function') {
  const image = viewer.querySelector('img');
  const title = viewer.querySelector('strong');
  document.querySelectorAll('.figure').forEach(link => {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      title.textContent = link.closest('article').querySelector('h4').textContent;
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      viewer.showModal();
    });
  });
  viewer.querySelector('button').addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
