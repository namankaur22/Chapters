/* ============================================================
   script.js — Chapters: Complete JavaScript
============================================================ */

/* ============================================================
   1. TYPEWRITER
============================================================ */
const words = ['learner.', 'problem solver.', 'curious.', 'free.', 'human.'];
let wordIndex = 0, charIndex = 0, isDeleting = false;
const typewriterEl = document.getElementById('typewriterText');

function typeWriter() {
  if (!typewriterEl) return;
  const currentWord = words[wordIndex];
  if (!isDeleting) {
    typewriterEl.textContent = currentWord.slice(0, charIndex + 1);
    charIndex++;
    if (charIndex === currentWord.length) {
      isDeleting = true;
      setTimeout(typeWriter, 1400);
      return;
    }
  } else {
    typewriterEl.textContent = currentWord.slice(0, charIndex - 1);
    charIndex--;
    if (charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
    }
  }
  setTimeout(typeWriter, isDeleting ? 55 : 95);
}
typeWriter();

/* ============================================================
   2. SCROLL — progress bar + navbar shadow + active nav link
============================================================ */
const progressBar = document.getElementById('progressBar');
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', function () {
  if (progressBar) {
    const scrolled   = window.scrollY;
    const scrollable = document.body.scrollHeight - window.innerHeight;
    progressBar.style.width = ((scrolled / scrollable) * 100) + '%';
  }
  if (navbar) {
    navbar.classList.toggle('scrolled', window.scrollY > 10);
  }
  highlightActiveNavLink();
});

function highlightActiveNavLink() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-link');
  sections.forEach(function (section) {
    const rect = section.getBoundingClientRect();
    if (rect.top <= 120 && rect.bottom >= 120) {
      navLinks.forEach(function (link) {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + section.id) {
          link.classList.add('active');
        }
      });
    }
  });
}

/* ============================================================
   3. MOBILE HAMBURGER
============================================================ */
const hamburger  = document.getElementById('navHamburger');
const mobileMenu = document.getElementById('mobileMenu');
if (hamburger && mobileMenu) {
  hamburger.addEventListener('click', function () {
    mobileMenu.classList.toggle('open');
  });
  // close menu when any mobile link is clicked
  mobileMenu.querySelectorAll('.mobile-link').forEach(function (link) {
    link.addEventListener('click', function () {
      mobileMenu.classList.remove('open');
    });
  });
}

/* ============================================================
   4. TIMELINE YEAR SELECTOR
============================================================ */
const yearData = [
  {
    title: 'Year 1 — The Lost Beginning',
    tags: [
      { label: 'scared', style: 'amber' }, { label: 'clueless', style: 'coral' },
      { label: 'excited', style: 'amber' }, { label: 'confused', style: 'coral' },
      { label: 'curious', style: 'amber' }
    ],
    text: 'I walked into college filled with doubts about fitting in and keeping up. Little did I know, I was about to begin the most memorable four years of my life.',
    readLabel: 'Read Year 1 in depth'
  },
  {
    title: 'Year 2 — Confusion Core',
    tags: [
      { label: 'growth', style: 'amber' }, { label: 'chaos', style: 'coral' },
      { label: 'finding comfort', style: 'amber' }, { label: 'first ever failure', style: 'coral' }
    ],
    text: 'The year began with a new internship that changed how I viewed college. I built meaningful connections, found a sense of belonging, and learned that every high comes with its own lessons.',
    readLabel: 'Read Year 2 in depth'
  },
  {
    title: 'Year 3 — Finding Myself',
    tags: [
      { label: 'stability', style: 'amber' }, { label: 'introspection', style: 'coral' },
      { label: 'self realisation', style: 'amber' }, { label: 'stress', style: 'coral' },
      { label: 'more stress', style: 'amber' }
    ],
    text: 'I found my footing, grew into myself, and made progress on every front. Though setbacks returned, so did my determination to bounce back stronger.',
    readLabel: 'Read Year 3 in depth'
  },
  {
    title: 'Year 4 — The Full Picture',
    tags: [
      { label: 'uncertainty', style: 'amber' }, { label: 'even more stress', style: 'coral' },
      { label: 'goodbyes', style: 'amber' }, { label: 'endings', style: 'coral' }
    ],
    text: 'Four years of late nights, broken code, and breakthroughs. This website is my attempt to show all of it honestly — the mess and the growth.',
    readLabel: 'Read Year 4 in depth'
  }
];

const semYearMap = ['y1', 'y2', 'y3', 'y4'];

function selectYear(index) {
  document.querySelectorAll('.year-node').forEach(function (node, i) {
    node.classList.toggle('active', i === index);
  });
  const data = yearData[index];
  const yearTitle   = document.getElementById('yearTitle');
  const yearTags    = document.getElementById('yearTags');
  const yearText    = document.getElementById('yearText');
  const yearDetail  = document.getElementById('yearDetail');
  const yearReadMore = document.getElementById('yearReadMore');

  if (yearTitle)  yearTitle.textContent = data.title;
  if (yearText)   yearText.textContent  = data.text;
  if (yearReadMore) yearReadMore.textContent = data.readLabel + ' ↓';

  if (yearTags) {
    yearTags.innerHTML = '';
    data.tags.forEach(function (tag) {
      const span = document.createElement('span');
      span.className   = 'tag ' + tag.style;
      span.textContent = tag.label;
      yearTags.appendChild(span);
    });
  }

  // auto-switch the semester section to match
  const matchTab = document.querySelector('.sem-tab[data-for="' + semYearMap[index] + '"]');
  if (matchTab) switchSemYear(matchTab, semYearMap[index]);

  // re-trigger fade animation
  if (yearDetail) {
    yearDetail.style.animation = 'none';
    setTimeout(function () { yearDetail.style.animation = ''; }, 10);
  }
}

if (document.getElementById('yearTitle')) selectYear(0);

/* ============================================================
   5. GALLERY FILTER + LIGHTBOX
============================================================ */
const galleryData = [
  { title: 'Hostel Family',   year: 'Year 1', src: 'photos/y11.jpg'  },
  { title: 'DASA',            year: 'Year 1', src: 'photos/y12.jpg'  },
  { title: 'Best of Sphinx',     year: 'Year 2', src: 'photos/y26.jpg' },
  { title: 'My Best Friend',  year: 'Year 2', src: 'photos/y23.jpg'  },
  { title: 'Team Meetings',   year: 'Year 3', src: 'photos/y31.jpg' },
  { title: 'Reunited',        year: 'Year 3', src: 'photos/y32.jpg'  },
  { title: 'Family away from home',      year: 'Year 4', src: 'photos/y41.jpeg'  },
  { title: 'Did not realise but our last Onam together!',        year: 'Year 4', src: 'photos/y45.jpeg'  },
];

let currentLightboxIndex = 0;

function filterGallery(btn, year) {
  document.querySelectorAll('.g-filter').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');

  document.querySelectorAll('.g-item').forEach(function (item, i) {
    const matches = year === 'all' || item.dataset.year === year;
    item.classList.remove('g-visible', 'g-hidden');
    if (matches) {
      item.classList.remove('g-hidden');
      // staggered re-entrance
      setTimeout(function () { item.classList.add('g-visible'); }, i * 60);
    } else {
      item.classList.add('g-hidden');
    }
  });
}

function openLightbox(index) {
  currentLightboxIndex = index;
  renderLightbox(index);
  document.getElementById('lightbox').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

function renderLightbox(index) {
  const data    = galleryData[index];
  const content = document.getElementById('lightboxContent');
  content.innerHTML = `
    <img src="${data.src}" alt="${data.title}" />
    <p class="lightbox-caption">${data.title} · ${data.year}</p>`;
}

function lightboxNav(e, direction) {
  e.stopPropagation(); // don't close lightbox when clicking prev/next
  currentLightboxIndex = (currentLightboxIndex + direction + galleryData.length) % galleryData.length;
  renderLightbox(currentLightboxIndex);
}

// close lightbox with Escape key
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowRight') lightboxNav(e, 1);
  if (e.key === 'ArrowLeft')  lightboxNav(e, -1);
});

// initialise gallery
document.querySelectorAll('.g-item').forEach(function (item, i) {
  setTimeout(function () { item.classList.add('g-visible'); }, i * 80);
});

/* ============================================================
   8. SCROLL REVEAL (IntersectionObserver)
============================================================ */
const revealObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.reveal-section').forEach(el => revealObserver.observe(el));

/* ============================================================
   9. SKILL BAR ANIMATION
   Triggered when the connect section scrolls into view
============================================================ */
const skillObserver = new IntersectionObserver(function (entries) {
  entries.forEach(function (entry) {
    if (entry.isIntersecting) {
      entry.target.querySelectorAll('.skill-bar-fill').forEach(function (bar) {
        bar.style.width = bar.dataset.width + '%';
      });
      skillObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });

const connectSection = document.getElementById('connect');
if (connectSection) skillObserver.observe(connectSection);

/* ============================================================
   CURSOR TRAIL
   Creates a falling leaf on every mouse move
============================================================ */
const leafColors = ['#97C459', '#639922', '#3B6D11', '#C0DD97', '#EF9F27'];

document.addEventListener('mousemove', function (e) {
  const leaf = document.createElement('div');
  leaf.className = 'cursor-leaf';

  // random colour from our green/amber palette
  leaf.style.background = leafColors[Math.floor(Math.random() * leafColors.length)];

  // place it at cursor position
  leaf.style.left = e.clientX + 'px';
  leaf.style.top  = e.clientY + 'px';

  document.body.appendChild(leaf);

  // trigger the fall animation on next frame
  requestAnimationFrame(function () {
    leaf.style.transform = 'translate('
      + (Math.random() * 40 - 20) + 'px, '
      + (30 + Math.random() * 20) + 'px) rotate(180deg)';
    leaf.style.opacity = '0';
  });

  // remove from DOM after animation completes
  setTimeout(function () { leaf.remove(); }, 620);
});

/* ============================================================
   GALLERY PAGE — paste at the END of script.js
============================================================ */

/* Video support for the existing lightbox (photos work as before) */
renderLightbox = function (index) {
  const d = galleryData[index];
  const media = d.type === 'video'
    ? `<video src="${d.src}" controls autoplay playsinline onclick="event.stopPropagation()"></video>`
    : `<img src="${d.src}" alt="${d.title}" />`;
  document.getElementById('lightboxContent').innerHTML =
    `${media}<p class="lightbox-caption">${d.title} · ${d.year}</p>`;
};

const baseCloseLightbox = closeLightbox;
closeLightbox = function () {
  const video = document.querySelector('#lightboxContent video');
  if (video) video.pause();
  baseCloseLightbox();
};

/* Stops arrow keys from loading (and playing) media while closed */
const baseLightboxNav = lightboxNav;
lightboxNav = function (e, direction) {
  const box = document.getElementById('lightbox');
  if (box && box.classList.contains('open')) baseLightboxNav(e, direction);
};

/* Curved carousel (runs only on gallery.html) */
const carousel = document.getElementById('carousel');

if (carousel) {
  const files = [
    ['y11.jpg', 'Hostel Family', 1],
    ['y12.jpg', 'DASA', 1],
    ['y13.jpeg', 'Cutest Lunch Date Ever', 1],
    ['y14.jpeg', 'Our First Dinner Out', 1],
    ['y15.jpeg', 'The First Event I Anchored', 1],
    ['y16.mp4', 'Trying out pottery', 1],
    ['y17.mp4', 'Anchored Once Again!', 1],
    ['y21.jpg', 'My Birthday', 2],
    ['y22.jpeg', 'Onam!', 2],
    ['y23.jpeg', 'Blitzschalg 2025', 2],
    ['y24.jpeg', 'Swetha and Sam Boss: Family I Never Needed', 2],
    ['y25.jpeg', 'Red Bull Team Meeting', 2],
    ['y26.jpeg', 'The Sphinx Fam', 2],
    ['y27.mp4', 'My Fav Red Bull Event', 2],
    ['y28.mp4', 'Sphinx Team at Work', 2],
    ['y31.jpg', 'Team Meetings', 3],
    ['y32.jpg', 'Reunited', 3],
    ['y33.jpeg', 'Two people who never failed to make me laugh', 3],
    ['y34.jpeg', 'This is what going to class looked like', 3],
    ['y35.jpeg', 'And thats my birthday again', 3],
    ['y36.jpeg', 'Happy Holi!', 3],
    ['y37.jpeg', 'The trek where my friends realised im unathletic', 3],
    ['y38.jpeg', 'A phone cover my best friend painted for me', 3],
    ['y39.mp4', 'The Best Dinner Ever.', 3],
    ['y310.jpeg', 'Sphinx Again!', 3],
    ['y311.jpeg', 'Traditionals?', 3],
    ['y312.mp4', 'Sphinx never leaves.', 3],
    ['y313.mp4', 'Attended my favourite artists concert!', 3],
    ['y314.jpeg', 'Another one from holi!', 3],
    ['y315.mp4', 'Sphinx at work again!', 3],
    ['y316.jpeg', 'Sphinx', 3],
    ['y317.jpeg', 'The one where we all dressed up', 3],
    ['y318.jpeg', 'We finally played garba together!', 3],
    ['y319.jpeg', 'My Girls!', 3],
    ['y320.jpeg', 'Onam Again!', 3],
    ['y41.jpeg', 'Girl Dinner', 4],
    ['y42.jpeg', 'Girl Dinner Again!', 4],
    ['y43.mp4', 'My Marathi side I never knew about', 4],
    ['y43.jpeg', 'Me and My 2 biggest cheerleaders', 4],
    ['y45.jpeg', 'And Onam Again!', 4],
  ];

  const allMedia = files.map(([file, title, year]) => ({
    src: 'photos/' + file,
    title: title,
    yearNum: String(year),
    year: 'Year ' + year,
    type: /\.(mp4|webm)$/i.test(file) ? 'video' : 'image'
  }));

  const count = document.getElementById('cCount');

  function updateCarousel() {
    const items = [...carousel.children];
    const half = carousel.clientWidth / 2;
    const flat = window.innerWidth <= 768;
    const depth = 44; // bigger number = deeper curve
    const inset = x => Math.round(depth * (1 - Math.min(1, Math.abs(x - half) / half) ** 2));
    const visible = [];

    items.forEach(function (item, i) {
      const left = item.offsetLeft - carousel.scrollLeft;
      const width = item.offsetWidth;
      const mid = left + width / 2;
      if (mid > 0 && mid < half * 2) visible.push(i + 1);
      const a = inset(left), m = inset(mid), b = inset(left + width);
      item.style.clipPath = flat ? 'none' :
        `polygon(0 ${a}px, 50% ${m}px, 100% ${b}px, 100% calc(100% - ${b}px), 50% calc(100% - ${m}px), 0 calc(100% - ${a}px))`;
    });

    count.textContent = visible.length
      ? `${visible[0]}–${visible[visible.length - 1]} of ${items.length}`
      : 'Nothing here yet';
  }

  function showYear(filter) {
    const list = allMedia.filter(d => filter === 'all' || d.yearNum === filter);
    /* the lightbox steps through whatever is currently shown */
    galleryData.length = 0;
    galleryData.push(...list);

    carousel.innerHTML = list.map((d, i) => `
      <button class="c-item" onclick="openLightbox(${i})" aria-label="${d.title}, ${d.year}">
        ${d.type === 'video'
          ? `<video src="${d.src}#t=0.1" preload="metadata" muted playsinline></video><span class="c-play"><i class="ti ti-player-play"></i></span>`
          : `<img src="${d.src}" alt="" loading="lazy" />`}
      </button>`).join('');

    carousel.scrollLeft = 0;
    updateCarousel();
  }

  document.querySelectorAll('.gp-filters .g-filter').forEach(function (btn) {
    btn.addEventListener('click', function () {
      document.querySelectorAll('.gp-filters .g-filter').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      showYear(btn.dataset.filter);
    });
  });

  const step = dir => carousel.scrollBy({ left: dir * carousel.clientWidth * 0.7, behavior: 'smooth' });
  document.getElementById('cPrev').addEventListener('click', () => step(-1));
  document.getElementById('cNext').addEventListener('click', () => step(1));
  carousel.addEventListener('scroll', updateCarousel);
  window.addEventListener('resize', updateCarousel);

  showYear('all');
}