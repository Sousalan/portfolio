// Resume button: add the PDF to assets/ and write its file name here, e.g. 'resume.pdf'.
// While it is empty, the button stays hidden.
const RESUME_FILE = 'Alan_Sousa_Silva_Resume.pdf';

const root = document.documentElement;
root.classList.add('js');

const resume = document.querySelector('[data-resume]');
if (resume && RESUME_FILE) {
  resume.href = `assets/${RESUME_FILE}`;
  resume.hidden = false;
}

const menu = document.querySelector('.menu');
const nav = document.querySelector('.nav');
const toggle = (open) => {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
};
menu.addEventListener('click', () => toggle(!nav.classList.contains('open')));
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) toggle(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    toggle(false);
    menu.focus();
  }
});

if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  root.classList.add('motion');
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -6% 0px' });
  document.querySelectorAll('.reveal').forEach((element) => observer.observe(element));
}
