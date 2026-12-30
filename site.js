'use strict';

const nav = document.querySelector('#navigation');
const menu = document.querySelector('.menu-toggle');
const header = document.querySelector('.masthead');
const links = Array.from(nav.querySelectorAll('a'));
const sections = links.map(link => document.querySelector(link.hash));

function setMenu(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
}

menu.addEventListener('click', event => {
  const opening = !nav.classList.contains('open');
  setMenu(opening);
  if (opening && event.detail === 0) links[0].focus();
});
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) setMenu(false);
});
document.addEventListener('focusin', event => {
  if (!header.contains(event.target)) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setMenu(false);
    menu.focus();
  }
});
matchMedia('(max-width: 830px)').addEventListener('change', () => setMenu(false));

let currentLink = nav.querySelector('[aria-current]');
function trackPosition() {
  const point = header.offsetHeight + 0.2 * window.innerHeight;
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  const index = sections.findLastIndex(section => section.getBoundingClientRect().top <= point);
  const next = atBottom ? null : links[index];
  if (currentLink === next) return;
  currentLink?.removeAttribute('aria-current');
  next?.setAttribute('aria-current', 'location');
  currentLink = next;
}
window.addEventListener('scroll', trackPosition, { passive: true });
window.addEventListener('resize', trackPosition);
window.addEventListener('pageshow', trackPosition);

// A single set of skill descriptions serves both the desktop selector and native
// mobile disclosures. With scripting off, every description is still accessible.
const book = document.querySelector('.skill-book');
const skillSections = Array.from(book.querySelectorAll('details[name="skill"]'));
const skillMenu = document.createElement('div');
skillMenu.className = 'skill-menu';
skillMenu.setAttribute('role', 'group');
skillMenu.setAttribute('aria-label', 'Skill category');
const pages = skillSections.map(section => section.querySelector('.skill-page'));
const skillButtons = skillSections.map((section, index) => {
  const button = document.createElement('button');
  button.innerHTML = section.querySelector('summary').innerHTML;
  button.addEventListener('click', () => showSkill(index));
  skillMenu.append(button);
  return button;
});

function showSkill(active) {
  pages.forEach((page, index) => {
    skillButtons[index].setAttribute('aria-pressed', String(index === active));
    page.hidden = index !== active;
  });
}
const wideSkills = matchMedia('(min-width: 901px)');
function layoutSkills() {
  if (wideSkills.matches) {
    book.prepend(skillMenu);
    book.append(...pages);
    showSkill(Math.max(0, skillSections.findIndex(section => section.open)));
  } else {
    skillMenu.remove();
    pages.forEach((page, index) => {
      const active = skillButtons[index].getAttribute('aria-pressed');
      if (active !== null) skillSections[index].open = active === 'true';
      skillSections[index].append(page);
      page.hidden = false;
    });
  }
  book.classList.toggle('enhanced', wideSkills.matches);
}
layoutSkills();
wideSkills.addEventListener('change', layoutSkills);

const blogSwitch = document.querySelector('.blog-switch');
const groups = blogSwitch.querySelectorAll('button');
function showPosts(topic) {
  groups.forEach(button => {
    const selected = topic === button.dataset.group;
    button.setAttribute('aria-pressed', String(selected));
    document.getElementById(button.dataset.group).hidden = !selected;
  });
}
groups.forEach(button => button.addEventListener('click', () => showPosts(button.dataset.group)));
blogSwitch.hidden = false;
showPosts('ai-notes');

const viewer = document.querySelector('.portrait');
const portrait = document.querySelector('[data-portrait]');
if (viewer.showModal) {
  portrait.addEventListener('click', event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    viewer.showModal();
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}

document.querySelector('#year').textContent = new Date().getFullYear();
