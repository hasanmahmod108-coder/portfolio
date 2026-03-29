// ============================================
//   MAHMOUD ELSONNI — PORTFOLIO JAVASCRIPT
// ============================================

// ===== PROJECTS DATA =====
// Each project = a card on the page. Click it → opens gallery with all images inside.
// To add a new project: copy the block below and fill in your info.
const projects = [
  {
    id: 'afcon-2025',
    cover: 'images/afcon_cover.png',
    title: 'AFCON 2025',
    desc: 'Africa Cup of Nations 2025 design series',
    category: 'sports',
    images: [
      { src: 'images/afcon_cover.png',            caption: 'AFCON 2025 Cover' },
      { src: 'images/afcon_marmoush.jpg',         caption: 'Omar Marmoush — the dream is approaching' },
      { src: 'images/afcon_senegal_champ.jpg',    caption: 'Senegal — The Champions' },
      { src: 'images/afcon_final_day.jpg',        caption: 'Final Day — Morocco vs Senegal' },
      { src: 'images/afcon_egyptian_king.jpg',    caption: 'The Egyptian King — Mo Salah' },
      { src: 'images/afcon_semi_finals.jpg',      caption: 'Road to Semi Finals — Egypt' },
      { src: 'images/afcon_egypt_senegal.jpg',    caption: 'Match Day — Egypt vs Senegal' },
      { src: 'images/afcon_egypt_ivory.jpg',      caption: 'Match Day — Egypt vs Côte d’Ivoire' },
      { src: 'images/afcon_to_the_final.jpg',     caption: 'To the Final — Egyptian National Team' },
      { src: 'images/afcon_adel_boulbina.jpg',    caption: 'Adel Boulbina — Algeria' },
      { src: 'images/afcon_egypt_qualified.jpg',  caption: 'Egypt — Qualified to Quarter Finals' },
      { src: 'images/afcon_egypt_sa.jpg',         caption: 'Match Day — Egypt vs South Africa' },
      { src: 'images/afcon_egypt_benin.jpg',      caption: 'Match Day — Egypt vs Benin' },
      { src: 'images/afcon_quarter_finals.jpg',   caption: 'Quarter Finals — Top Stars' },
      { src: 'images/afcon_ibrahim_diaz.jpg',     caption: 'Ibrahim Diaz — Morocco' },
      { src: 'images/afcon_arab_stars.jpg',       caption: 'Arab Stars Shine — AFCON' },
      { src: 'images/afcon_riyad_mahrez.jpg',     caption: 'Riyad Mahrez — Algeria' },
      { src: 'images/afcon_egypt_matchday.jpg',   caption: 'Match Day — Egypt vs Zimbabwe' },
      { src: 'images/afcon_morocco_matchday.jpg', caption: 'Match Day — Morocco' },
      { src: 'images/sports_rayan_cherki.jpg',    caption: 'Rayan Cherki — Man City' },
      { src: 'images/sports_karim_benzema.jpg',   caption: 'Karim Benzema — Al-Hilal' },
      { src: 'images/sports_abo_trika.jpg',       caption: 'Abo Trika — Al-Ahly' },
      { src: 'images/sports_matchday_alahly.jpg', caption: 'Match Day — Al-Ahly vs Espérance' },
      { src: 'images/sports_lamine_yamal.jpg',    caption: 'Lamine Yamal — Barcelona' },
    ]
  },
  // ====== أضف بروجيكت جديد هنا ======
  // {
  //   id: 'social-content',
  //   cover: 'social_cover.jpg',
  //   title: 'Social Media Content',
  //   desc: 'Instagram & TikTok designs',
  //   category: 'social',
  //   images: [
  //     { src: 'social1.jpg', caption: 'Post 1' },
  //     { src: 'social2.jpg', caption: 'Post 2' },
  //   ]
  // },
];

// ===== GALLERY STATE =====
let galleryProject = null;
let galleryIndex = 0;

// ===== RENDER PROJECTS =====
function renderProjects(filter = 'all') {
  const grid = document.getElementById('portfolio-grid');
  const note = document.getElementById('portfolio-note');
  const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);

  grid.innerHTML = '';

  if (filtered.length === 0) {
    note.style.display = 'flex';
    return;
  }
  note.style.display = 'none';

  filtered.forEach((project, idx) => {
    const card = document.createElement('div');
    card.className = 'portfolio-item project-card';
    card.style.animationDelay = (idx * 0.1) + 's';
    card.setAttribute('data-id', project.id);
    card.innerHTML = `
      <div class="portfolio-img-wrap">
        <img src="${project.cover}" alt="${project.title}" loading="lazy" />
        <div class="portfolio-overlay">
          <button class="overlay-view" onclick="openGallery('${project.id}')">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/></svg>
            View Project
          </button>
        </div>
        <div class="project-count-badge">${project.images.length} designs</div>
      </div>
      <div class="portfolio-caption">
        <div>
          <h4>${project.title}</h4>
          <p class="project-desc-small">${project.desc}</p>
        </div>
        <span class="port-tag">${project.category}</span>
      </div>
    `;
    grid.appendChild(card);
  });
}

// ===== OPEN PROJECT GALLERY =====
function openGallery(projectId) {
  galleryProject = projects.find(p => p.id === projectId);
  if (!galleryProject) return;
  galleryIndex = 0;

  // Build modal
  const modal = document.getElementById('project-gallery');
  const title = document.getElementById('gallery-title');
  const desc = document.getElementById('gallery-desc');
  const mainImg = document.getElementById('gallery-main-img');
  const caption = document.getElementById('gallery-caption');
  const counter = document.getElementById('gallery-counter');
  const thumbsWrap = document.getElementById('gallery-thumbs');

  title.textContent = galleryProject.title;
  desc.textContent = galleryProject.desc;

  // Thumbnails
  thumbsWrap.innerHTML = '';
  galleryProject.images.forEach((img, i) => {
    const thumb = document.createElement('div');
    thumb.className = 'gallery-thumb' + (i === 0 ? ' active' : '');
    thumb.onclick = () => goToImage(i);
    thumb.innerHTML = `<img src="${img.src}" alt="${img.caption}" loading="lazy" />`;
    thumbsWrap.appendChild(thumb);
  });

  showImage(0);
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function showImage(idx) {
  if (!galleryProject) return;
  galleryIndex = idx;
  const img = galleryProject.images[idx];
  const mainImg = document.getElementById('gallery-main-img');
  const caption = document.getElementById('gallery-caption');
  const counter = document.getElementById('gallery-counter');

  mainImg.style.opacity = '0';
  setTimeout(() => {
    mainImg.src = img.src;
    mainImg.alt = img.caption;
    mainImg.onload = () => { mainImg.style.opacity = '1'; };
    caption.textContent = img.caption;
    counter.textContent = `${idx + 1} / ${galleryProject.images.length}`;
  }, 150);

  // Update active thumbnail
  document.querySelectorAll('.gallery-thumb').forEach((t, i) => {
    t.classList.toggle('active', i === idx);
  });
}

function goToImage(idx) {
  if (!galleryProject) return;
  const total = galleryProject.images.length;
  showImage((idx + total) % total);
}

function galleryPrev() { goToImage(galleryIndex - 1); }
function galleryNext() { goToImage(galleryIndex + 1); }

function closeGallery() {
  document.getElementById('project-gallery').classList.remove('active');
  document.body.style.overflow = '';
  galleryProject = null;
}

// Keyboard navigation
document.addEventListener('keydown', e => {
  if (!document.getElementById('project-gallery').classList.contains('active')) return;
  if (e.key === 'ArrowRight') galleryNext();
  if (e.key === 'ArrowLeft') galleryPrev();
  if (e.key === 'Escape') closeGallery();
});

// Click outside to close
document.getElementById('project-gallery').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeGallery();
});

// ===== PORTFOLIO FILTERS =====
let currentFilter = 'all';
document.getElementById('portfolio-filters').addEventListener('click', e => {
  if (!e.target.classList.contains('filter-btn')) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  e.target.classList.add('active');
  currentFilter = e.target.dataset.filter;
  renderProjects(currentFilter);
});

// ===== NAV SCROLL EFFECT =====
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});

// ===== MOBILE NAV TOGGLE =====
document.getElementById('nav-toggle').addEventListener('click', () => {
  document.querySelector('.nav-links').classList.toggle('open');
});

document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.querySelector('.nav-links').classList.remove('open');
  });
});

// ===== SKILL BAR ANIMATION =====
const skillObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.querySelectorAll('.skill-fill').forEach(bar => {
        bar.style.width = bar.style.getPropertyValue('--pct');
      });
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('#skills').forEach(el => skillObserver.observe(el));

// ===== SECTION REVEAL ON SCROLL =====
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) e.target.classList.add('revealed');
  });
}, { threshold: 0.1 });

document.querySelectorAll('section, .skill-card, .exp-card').forEach(el => {
  el.classList.add('reveal');
  revealObserver.observe(el);
});

// ===== CONTACT FORM =====
function handleFormSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('form-submit');
  btn.textContent = 'Sending...';
  btn.disabled = true;
  setTimeout(() => {
    document.getElementById('form-success').style.display = 'block';
    btn.textContent = 'Send Message 🚀';
    btn.disabled = false;
    e.target.reset();
  }, 1200);
}

// ===== INIT =====
renderProjects();
