// ============================================================
// Typing effect for hero code block
// ============================================================
const codeLines = [
  'const developer = {',
  '  name: "Parasa Haritha",',
  '  role: "B.Tech CSE Student",',
  '  stack: ["Java", "Python", "JavaScript"],',
  '  focus: "Web Development",',
  '  exploring: "AI & Machine Learning",',
  '  goal: "Software Developer role"',
  '};'
];

const typedEl = document.getElementById('typedCode');
const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function typeCode() {
  if (!typedEl) return;

  if (prefersReducedMotion) {
    typedEl.textContent = codeLines.join('\n');
    return;
  }

  let lineIndex = 0;
  let charIndex = 0;
  let output = '';

  function step() {
    if (lineIndex >= codeLines.length) return;
    const currentLine = codeLines[lineIndex];

    if (charIndex < currentLine.length) {
      output += currentLine[charIndex];
      charIndex++;
      typedEl.textContent = output;
      setTimeout(step, 18 + Math.random() * 18);
    } else {
      output += '\n';
      lineIndex++;
      charIndex = 0;
      typedEl.textContent = output;
      setTimeout(step, 120);
    }
  }
  step();
}

typeCode();

// ============================================================
// Tab bar navigation + scrollspy
// ============================================================
const tabs = document.querySelectorAll('.tab');
const sections = document.querySelectorAll('.section');
const tabsContainer = document.getElementById('tabs');
const menuToggle = document.getElementById('menuToggle');

function scrollToSection(id) {
  const target = document.getElementById(id);
  if (target) {
    target.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  }
}

// Tab clicks
tabs.forEach(tab => {
  tab.addEventListener('click', () => {
    scrollToSection(tab.dataset.target);
    tabsContainer.classList.remove('open');
  });
});

// Buttons that also navigate (hero CTAs)
document.querySelectorAll('[data-target]').forEach(el => {
  if (!el.classList.contains('tab')) {
    el.addEventListener('click', () => scrollToSection(el.dataset.target));
  }
});

// Mobile menu toggle
if (menuToggle) {
  menuToggle.addEventListener('click', () => {
    tabsContainer.classList.toggle('open');
  });
}

// Scrollspy via IntersectionObserver
const spyObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      tabs.forEach(tab => {
        tab.classList.toggle('active', tab.dataset.target === id);
      });
    }
  });
}, { rootMargin: '-40% 0px -50% 0px', threshold: 0 });

sections.forEach(section => spyObserver.observe(section));

// ============================================================
// Reveal-on-scroll animations
// ============================================================
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealEls.forEach(el => revealObserver.observe(el));

// ============================================================
// Folder (skills) toggle
// ============================================================
document.querySelectorAll('[data-folder-toggle]').forEach(btn => {
  btn.addEventListener('click', () => {
    const folder = btn.closest('[data-folder]');
    folder.classList.toggle('open');
  });
});
