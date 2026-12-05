'use strict';

// =========================================================================
// 1. AUDITED GITHUB PROJECTS (github.com/AvengerNabil)
//    All repositories, stacks, previews, and live deployments verified.
// =========================================================================
const PROJECTS = [
  {
    title: 'AstraVital AI',
    category: 'ai',
    categoryLabel: 'AI & Research Web App',
    featured: true,
    description:
      'Astronaut health monitoring and 3D digital twin web platform built for NASA Space Apps Challenge 2026, integrating NASA OSDR, GeneLab, and NTRS datasets with live 10-parameter telemetry streaming, Three.js 3D organ stress visualization, and explainable AI clinical decision support.',
    tech: ['Node.js', 'Express', 'Three.js', 'Chart.js', 'Capacitor Android', 'NASA OSDR / NTRS'],
    github: 'https://github.com/AvengerNabil/astravital-ai',
    live: 'https://astravital-ai.vercel.app',
  },
  {
    title: 'MediCompare BD',
    category: 'web',
    categoryLabel: 'Full-Stack Web App',
    featured: true,
    description:
      'Bangladesh pharmaceutical intelligence and medicine price comparison web platform indexing 21,646+ DGDA-registered medicines with sub-5ms English & Bengali fuzzy search, bioequivalent generic matching, and prescription cost-savings insights.',
    tech: ['Next.js 14', 'TypeScript', 'FastAPI', 'Supabase PostgreSQL', 'Tailwind CSS', 'Framer Motion'],
    github: 'https://github.com/AvengerNabil/MEDICOMPARE-BD',
  },
  {
    title: 'Nabil AI Assistant (n8n)',
    category: 'ai',
    categoryLabel: 'AI & Web Automation',
    featured: true,
    description:
      'Omnichannel personal communication automation platform connecting Gmail OAuth 2.0 and WhatsApp Cloud API with n8n workflows, GPT-4o, Whisper ASR, Google Gemini, persistent PostgreSQL memory, and a React human-in-the-loop approval dashboard.',
    tech: ['n8n', 'OpenAI GPT-4o & Whisper', 'Google Gemini', 'React 18', 'TypeScript', 'Supabase PostgreSQL'],
    github: 'https://github.com/AvengerNabil/N8N',
  },
  {
    title: 'PEOPLECHAT',
    category: 'mobile',
    categoryLabel: 'Android App',
    featured: true,
    description:
      'Modern native Android real-time messaging application engineered in Kotlin with MVVM architecture, Material 3 Light/Dark UI, real-time presence and typing indicators, media attachments, and Firebase Cloud Messaging.',
    tech: ['Kotlin', 'Android Material 3', 'MVVM', 'Hilt', 'Coroutines & Flow', 'Firebase', 'Cloud Functions'],
    github: 'https://github.com/AvengerNabil/PEOPLECHAT',
  },
  {
    title: 'NMPLAYER',
    category: 'mobile',
    categoryLabel: 'Android App',
    featured: true,
    description:
      'Feature-rich native Android video player built on Google ExoPlayer / Media3 with automatic device storage scanning, folder browsing, gesture controls, subtitles, playback speed control, Picture-in-Picture, and Firebase-synced preferences.',
    tech: ['Kotlin', 'Android SDK 24–34', 'ExoPlayer / Media3', 'MVVM', 'Glide', 'Firebase'],
    github: 'https://github.com/AvengerNabil/APPS',
  },
  {
    title: 'AquaClass',
    category: 'web',
    categoryLabel: 'Full-Stack Web App',
    featured: true,
    preview: 'https://raw.githubusercontent.com/AvengerNabil/AquaClass/main/screenshots/01_landing_page.png',
    description:
      'Gamified marine educational web platform for Grade 1–3 learners combining interactive quizzes, dynamic question rotation, classroom leaderboards, teacher management portals, and an evolving virtual aquarium.',
    tech: ['Laravel 11', 'PHP 8.2+', 'Supabase PostgreSQL', 'Tailwind CSS', 'Alpine.js', 'Chart.js', 'Three.js'],
    github: 'https://github.com/AvengerNabil/AquaClass',
  },
  {
    title: 'HostelHub Pro',
    category: 'web',
    categoryLabel: 'Full-Stack Web SaaS',
    featured: true,
    description:
      'Smart hostel and meal management SaaS web application featuring live daily meal tracking, bazar cost logging, utility bill splitting, automated meal-rate billing, CSV audit ledger exports, and dual Admin/Resident dashboards.',
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase', 'PapaParse'],
    github: 'https://github.com/AvengerNabil/hostelhub-pro',
  },
  {
    title: '7 Years. Zero Distance.',
    category: 'web',
    categoryLabel: 'Interactive Website',
    featured: true,
    description:
      'Cinematic interactive tribute website featuring an animated starfield canvas, scroll-progress timeline, Polaroid & Masonry photo lightbox, interactive flight-path globe, and a custom Web Audio ambient soundscape.',
    tech: ['React 18', 'TypeScript', 'Vite 6', 'Tailwind CSS', 'Framer Motion', 'Web Audio API'],
    github: 'https://github.com/AvengerNabil/Friends',
    live: 'https://seven-years-zero-distance.vercel.app',
  },
  {
    title: 'Face Detection System',
    category: 'ai',
    categoryLabel: 'Computer Vision',
    featured: false,
    description:
      'Computer vision face-detection application built with Python and OpenCV, paired with a modular backend architecture and JWT authentication support.',
    tech: ['Python', 'OpenCV', 'Computer Vision', 'JWT'],
    github: 'https://github.com/AvengerNabil/Projectrs/tree/main/Face-Detection-OpenCV',
  },
  {
    title: 'Virtual Drawing Board',
    category: 'ai',
    categoryLabel: 'Computer Vision',
    featured: false,
    description:
      'Interactive virtual drawing canvas powered by Python and OpenCV for real-time visual input tracking and air-drawing functionality.',
    tech: ['Python', 'OpenCV', 'Real-Time Vision'],
    github: 'https://github.com/AvengerNabil/Projectrs/tree/main/virtual%20drawing%20board',
  },
  {
    title: 'AI Doctor Assistant',
    category: 'ai',
    categoryLabel: 'AI & HealthTech',
    featured: false,
    description:
      'AI-powered healthcare assistance application focused on processing user input and delivering structured health-related information and guided workflows.',
    tech: ['Python', 'AI Assistance', 'Healthcare UX'],
    github: 'https://github.com/AvengerNabil/Projectrs/tree/main/AI%20DOCTOR',
  },
  {
    title: 'E-Voting System (Web)',
    category: 'web',
    categoryLabel: 'Web Application',
    featured: false,
    description:
      'Digital voting web system designed to support organized election workflows, voter authentication, ballot submission, and structured vote handling.',
    tech: ['Python', 'Web Technologies', 'Authentication'],
    github: 'https://github.com/AvengerNabil/Projectrs/tree/main/e-voting-system',
  },
  {
    title: 'Hostel Management System (Web)',
    category: 'web',
    categoryLabel: 'Web Application',
    featured: false,
    description:
      'Web-based hostel administration platform with user management, room allocation, accommodation records, and SQLite database handling.',
    tech: ['Python', 'SQLite', 'HTML5', 'CSS3'],
    github: 'https://github.com/AvengerNabil/Projectrs/tree/main/hostel_web',
  },
  {
    title: 'Smart Study Monitor',
    category: 'software',
    categoryLabel: 'Productivity',
    featured: false,
    description:
      'Study-monitoring application built to support focused study sessions and track ongoing learning activities.',
    tech: ['Python', 'Activity Tracking'],
    github: 'https://github.com/AvengerNabil/Projectrs/tree/main/Smart_Study_Monitor',
  },
  {
    title: 'VogueVibe Clothing',
    category: 'web',
    categoryLabel: 'E-Commerce Website',
    featured: false,
    description:
      'Fashion-focused e-commerce website built for clean clothing product presentation and user-friendly online shopping experiences.',
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    github: 'https://github.com/AvengerNabil/Projectrs/tree/main/voguevibe-clothing',
  },
  {
    title: 'Electronic Shop Storefront',
    category: 'web',
    categoryLabel: 'E-Commerce Website',
    featured: false,
    description:
      'Interactive retail storefront website organizing electronics product listings with shopping cart management and persistent browser storage.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'LocalStorage'],
    github: 'https://github.com/AvengerNabil/Projectrs/tree/main/Electronic%20Shop(Shopnil)',
  },
  {
    title: 'Sudoku Solver (Java)',
    category: 'software',
    categoryLabel: 'Algorithms & GUI',
    featured: false,
    description:
      'Java-based automated Sudoku puzzle solver implementing backtracking search, recursive constraint validation, and a graphical interface.',
    tech: ['Java', 'Swing GUI', 'Backtracking'],
    github: 'https://github.com/AvengerNabil/sudoku_solver',
  },
  {
    title: 'Time Loop Dodge & Python Mini Games',
    category: 'software',
    categoryLabel: 'Games & Utilities',
    featured: false,
    description:
      'Interactive browser and desktop game suite including Time Loop Dodge (HTML), Scientific Calculator, Snake Game, Bubble Shooter, Pong, Tic-Tac-Toe, and Maramari Game.',
    tech: ['Python', 'Pygame', 'HTML5', 'Game Logic'],
    github: 'https://github.com/AvengerNabil/Projectrs',
  },
];

// =========================================================================
// 2. RESEARCH & PUBLICATIONS (From Updated CV — Extensible Schema)
//    Supports: title, authors, venue, year, status, role, doiUrl
// =========================================================================
const PUBLICATIONS = [
  {
    title: 'A Real-Time Lightweight Intrusion Detection System for Smart City Networks Using Optimized Deep Learning',
    authors: 'S. M. Nabil Ausaf (Lead Researcher)',
    venue: 'Book Chapter',
    status: 'Accepted / Published',
    statusType: 'published',
    role: 'Lead Researcher',
  },
  {
    title: 'A Critical Review of AI in Threat Detection: Innovations, Challenges, and Future Directions',
    authors: 'S. M. Nabil Ausaf (Lead Researcher)',
    venue: 'Springer',
    status: 'Accepted / Published',
    statusType: 'published',
    role: 'Lead Researcher',
  },
  {
    title: 'VisioLock: Cross-Media Secure Image Transmission via Audio-Domain Encoding and Device-Bound Cryptography',
    authors: 'S. M. Nabil Ausaf et al.',
    venue: 'Taylor & Francis Books',
    status: 'Accepted',
    statusType: 'published',
  },
  {
    title: 'A Multimodal, Infrastructure-Free Offline Emergency Communication System for Mobile Devices',
    authors: 'S. M. Nabil Ausaf et al.',
    venue: 'ACSR (Atlantis Press, Springer Nature)',
    status: 'Accepted',
    statusType: 'published',
  },
  {
    title: 'Impact of Social Media Usage on Academic Performance: A Hybrid Machine Learning and SEM Approach',
    authors: 'S. M. Nabil Ausaf et al.',
    venue: 'Taylor & Francis Books',
    status: 'Accepted',
    statusType: 'published',
  },
  {
    title:
      'Toward an AI-Assisted Dyslexia Detection Framework for Bangla-Speaking Children: A Cross-Linguistic Conceptual Model Integrating Analytically Transparent Bayesian Attribution and Orthographic Complexity',
    authors: 'S. M. Nabil Ausaf et al.',
    venue: 'IEEE',
    status: 'Accepted',
    statusType: 'published',
  },
  {
    title:
      'ColorTrace: A Privacy-Preserving Client-Side Framework for Multi-Format Dominant Color Extraction and Visual Analytics',
    authors: 'S. M. Nabil Ausaf et al.',
    venue: 'IEEE',
    status: 'Accepted',
    statusType: 'published',
  },
];

// =========================================================================
// 3. HELPERS & RENDERING
// =========================================================================
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderProjects(filter = 'all', query = '') {
  const grid = document.getElementById('projectsGrid');
  const countEl = document.getElementById('projectCount');
  const emptyEl = document.getElementById('projectsEmpty');
  if (!grid) return;

  const q = query.trim().toLowerCase();
  const matched = PROJECTS.filter((p) => {
    const matchesCat =
      filter === 'all' ||
      (filter === 'flagship' ? p.featured : p.category === filter);
    if (!matchesCat) return false;
    if (!q) return true;
    const haystack = `${p.title} ${p.description} ${p.categoryLabel} ${p.tech.join(' ')}`.toLowerCase();
    return haystack.includes(q);
  });

  if (countEl) {
    countEl.textContent = `${matched.length} of ${PROJECTS.length}`;
  }

  if (matched.length === 0) {
    grid.innerHTML = '';
    if (emptyEl) emptyEl.hidden = false;
    return;
  }

  if (emptyEl) emptyEl.hidden = true;

  grid.innerHTML = matched
    .map((p) => {
      const previewHtml = p.preview
        ? `<div class="project-preview">
             <img src="${escapeHtml(p.preview)}" alt="${escapeHtml(p.title)} preview screenshot" loading="lazy" onerror="this.parentElement.remove()" />
           </div>`
        : '';

      const featuredBadge = p.featured
        ? `<span class="project-badge-featured">Featured</span>`
        : '';

      const liveBtn = p.live
        ? `<a class="btn btn-primary btn-compact" href="${escapeHtml(p.live)}" target="_blank" rel="noopener noreferrer">Live Demo</a>`
        : '';

      const tagsHtml = p.tech.map((t) => `<span>${escapeHtml(t)}</span>`).join('');

      return `
        <article class="project-card card glass ${p.featured ? 'is-flagship' : ''}">
          <div class="project-top"></div>
          ${previewHtml}
          <div class="project-meta">
            <div class="project-badges">
              ${featuredBadge}
              <span class="project-cat">${escapeHtml(p.categoryLabel)}</span>
            </div>
          </div>
          <h3>${escapeHtml(p.title)}</h3>
          <p>${escapeHtml(p.description)}</p>
          <div class="project-tags">${tagsHtml}</div>
          <div class="project-actions">
            ${liveBtn}
            <a class="btn btn-secondary btn-compact" href="${escapeHtml(p.github)}" target="_blank" rel="noopener noreferrer">GitHub Repo</a>
          </div>
        </article>
      `;
    })
    .join('');
}

function renderPublications() {
  const list = document.getElementById('publicationsList');
  if (!list) return;

  list.innerHTML = PUBLICATIONS.map((pub, idx) => {
    const num = String(idx + 1).padStart(2, '0');
    const statusClass = pub.statusType === 'published' ? 'status-published' : 'status-review';
    const statusLabel = pub.venue ? `${pub.status} · ${pub.venue}` : pub.status;
    const rolePill = pub.role ? `<span class="role-pill">${escapeHtml(pub.role)}</span>` : '';
    const metaParts = [pub.authors, pub.year].filter(Boolean).join(' · ');
    const doiHtml = pub.doiUrl
      ? `<a class="pub-link" href="${escapeHtml(pub.doiUrl)}" target="_blank" rel="noopener noreferrer">View Publication / DOI →</a>`
      : '';

    return `
      <article class="pub-card card glass">
        <div class="pub-index">${num}</div>
        <div class="pub-body">
          <div class="pub-badges">
            <span class="status-pill ${statusClass}">${escapeHtml(statusLabel)}</span>
            ${rolePill}
          </div>
          <h3 class="pub-title">${escapeHtml(pub.title)}</h3>
          ${metaParts ? `<div class="pub-meta">${escapeHtml(metaParts)}</div>` : ''}
          ${doiHtml}
        </div>
      </article>
    `;
  }).join('');
}

// =========================================================================
// 4. INTERACTIVITY & BOOTSTRAP
// =========================================================================
document.addEventListener('DOMContentLoaded', () => {
  // Dynamic footer year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Render projects & publications
  let activeFilter = 'all';
  let searchQuery = '';
  renderProjects(activeFilter, searchQuery);
  renderPublications();

  // Project filters
  const filterBtns = document.querySelectorAll('#projectFilters .filter-btn');
  const searchInput = document.getElementById('projectSearch');
  const resetBtn = document.getElementById('resetProjects');

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      activeFilter = btn.dataset.filter || 'all';
      filterBtns.forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle('active', isActive);
        b.setAttribute('aria-selected', String(isActive));
      });
      renderProjects(activeFilter, searchQuery);
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      searchQuery = e.target.value;
      renderProjects(activeFilter, searchQuery);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      activeFilter = 'all';
      searchQuery = '';
      if (searchInput) searchInput.value = '';
      filterBtns.forEach((b) => {
        const isAll = b.dataset.filter === 'all';
        b.classList.toggle('active', isAll);
        b.setAttribute('aria-selected', String(isAll));
      });
      renderProjects('all', '');
    });
  }

  // Dynamic role rotator in hero (respects reduced motion)
  const roleEl = document.getElementById('roleRotator');
  const roles = [
    'Full-Stack Web Developer',
    'Android & Mobile App Developer',
    'AI/ML & Cybersecurity Researcher',
    'Computer Science Researcher',
  ];
  const prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (roleEl && !prefersReduced) {
    let roleIdx = 0;
    setInterval(() => {
      roleEl.classList.add('fading');
      setTimeout(() => {
        roleIdx = (roleIdx + 1) % roles.length;
        roleEl.textContent = roles[roleIdx];
        roleEl.classList.remove('fading');
      }, 240);
    }, 3200);
  }

  // Subtle one-time reveal for section headers (does not touch navbar)
  if (!prefersReduced && 'IntersectionObserver' in window) {
    const headers = document.querySelectorAll('.section-header');
    const revealObs = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    headers.forEach((h) => {
      h.classList.add('reveal-ready');
      revealObs.observe(h);
    });
  }

  // Mobile menu toggle (normal flow header, no scroll listeners)
  const navToggle = document.getElementById('navToggle');
  const siteNav = document.getElementById('siteNav');
  if (navToggle && siteNav) {
    navToggle.addEventListener('click', () => {
      const isOpen = siteNav.classList.toggle('open');
      navToggle.classList.toggle('open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });
    siteNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        siteNav.classList.remove('open');
        navToggle.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Contact form mailto handler
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const rawName = contactForm.name.value.trim();
      const rawFrom = contactForm.email.value.trim();
      const rawSubj = (contactForm.subject && contactForm.subject.value.trim()) || `Portfolio Inquiry from ${rawName}`;
      const rawMsg = contactForm.message.value.trim();
      const subject = encodeURIComponent(rawSubj);
      const body = encodeURIComponent(`From: ${rawName} (${rawFrom})\n\n${rawMsg}`);
      window.location.href = `mailto:nabilausaf0@gmail.com?subject=${subject}&body=${body}`;
    });
  }

  // Copy email helper
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText('nabilausaf0@gmail.com');
        const original = copyBtn.textContent;
        copyBtn.textContent = 'Email Copied!';
        setTimeout(() => { copyBtn.textContent = original; }, 2200);
      } catch {
        window.location.href = 'mailto:nabilausaf0@gmail.com';
      }
    });
  }
});
