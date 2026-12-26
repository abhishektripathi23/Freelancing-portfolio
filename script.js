const menu = document.getElementById('menu');
const nav = document.getElementById('nav');
const themeToggle = document.getElementById('themeToggle');
const themeIcon = themeToggle?.querySelector('.theme-icon');
const themeLabel = themeToggle?.querySelector('.theme-label');

menu?.addEventListener('click', () => {
  nav.classList.toggle('open');
  menu.textContent = nav.classList.contains('open') ? '✕' : '☰';
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  if (menu) menu.textContent = '☰';
}));

function applyTheme(theme) {
  const isDark = theme === 'dark';
  document.body.dataset.theme = isDark ? 'dark' : 'light';
  if (themeIcon) themeIcon.textContent = isDark ? '☀' : '☾';
  if (themeLabel) themeLabel.textContent = isDark ? 'LIGHT' : 'DARK';
  themeToggle?.setAttribute('aria-label', isDark ? 'Switch to light theme' : 'Switch to dark theme');
  themeToggle?.setAttribute('title', isDark ? 'Switch to light theme' : 'Switch to dark theme');
}

let savedTheme = 'light';
try { savedTheme = localStorage.getItem('at-portfolio-theme') || 'light'; } catch (_) {}
applyTheme(savedTheme);
themeToggle?.addEventListener('click', () => {
  const nextTheme = document.body.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);
  try { localStorage.setItem('at-portfolio-theme', nextTheme); } catch (_) {}
});

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();

document.getElementById('contactForm')?.addEventListener('submit', event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;
  const data = new FormData(form);
  const subject = encodeURIComponent('Project enquiry — ' + data.get('type'));
  const body = encodeURIComponent(`Name: ${data.get('name')}\nEmail: ${data.get('email')}\nProject type: ${data.get('type')}\n\nDetails:\n${data.get('message')}`);
  document.getElementById('formNote').textContent = 'Opening your email application with your enquiry…';
  window.location.href = `mailto:abhishektripathi0205@gmail.com?subject=${subject}&body=${body}`;
});
