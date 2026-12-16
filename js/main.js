/* ==========================================================================
   KB - TKIT Ulul Albab | Main Interactive Engine
   Menangani: Navbar, Data Binding, Scroll Reveal, Counter, Galeri + Lightbox,
   Carousel Testimoni, Struktur Organisasi, Rutinitas, dan FAQ Accordion.
   ========================================================================== */

(function () {
  'use strict';

  const DATA = window.SCHOOL_DATA;
  if (!DATA) return;

  /* === Helper: Build WhatsApp URL === */
  window.buildWaUrl = function (message) {
    const phone = (DATA.identity.whatsappNumber || '').replace(/\D/g, '');
    const defaultMsg =
      "Assalamu'alaikum Wr. Wb. Admin " +
      DATA.identity.shortName +
      ', saya ingin bertanya informasi mengenai pendaftaran PPDB (KB / TK A / TK B) tahun ajaran ' +
      DATA.ppdb.academicYear +
      '. Terima kasih.';
    return 'https://wa.me/' + phone + '?text=' + encodeURIComponent(message || defaultMsg);
  };

  /* === Helper: Toast Notification === */
  window.showToast = function (msg) {
    let toast = document.getElementById('app-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'app-toast';
      toast.className = 'toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add('is-show');
    clearTimeout(toast._timer);
    toast._timer = setTimeout(function () {
      toast.classList.remove('is-show');
    }, 3200);
  };

  /* === 1. Hydrate Dynamic School Info & Links === */
  function hydrateSchoolInfo() {
    document.querySelectorAll('[data-school]').forEach(function (el) {
      const key = el.getAttribute('data-school');
      const parts = key.split('.');
      let val = DATA;
      for (let i = 0; i < parts.length; i++) {
        val = val ? val[parts[i]] : '';
      }
      if (typeof val === 'string') {
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-wa-link]').forEach(function (link) {
      const customMsg = link.getAttribute('data-wa-msg') || '';
      link.setAttribute('href', window.buildWaUrl(customMsg));
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    });

    const mapFrame = document.getElementById('school-map-frame');
    if (mapFrame && DATA.identity.mapQuery) {
      const q = encodeURIComponent(DATA.identity.mapQuery);
      mapFrame.src = 'https://maps.google.com/maps?q=' + q + '&t=&z=15&ie=UTF8&iwloc=&output=embed';
    }
  }

  /* === 2. Sticky Navbar, Mobile Menu & Section Scroll-Spy === */
  function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const toggle = document.getElementById('nav-toggle');
    const mobileMenu = document.getElementById('nav-mobile');

    if (navbar) {
      const onScroll = function () {
        navbar.classList.toggle('is-scrolled', window.scrollY > 18);
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    if (toggle && mobileMenu) {
      toggle.addEventListener('click', function () {
        const isOpen = mobileMenu.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(isOpen));
        if (navbar) navbar.classList.toggle('is-menu-open', isOpen);
      });

      mobileMenu.querySelectorAll('a').forEach(function (a) {
        a.addEventListener('click', function () {
          mobileMenu.classList.remove('is-open');
          toggle.setAttribute('aria-expanded', 'false');
          if (navbar) navbar.classList.remove('is-menu-open');
        });
      });
    }

    // Scroll-spy for section links on Landing Page
    const sectionNavLinks = document.querySelectorAll('[data-nav-section]');
    if (sectionNavLinks.length) {
      const sections = ['beranda', 'program', 'galeri', 'kontak']
        .map(function (id) { return document.getElementById(id); })
        .filter(Boolean);

      const updateActiveSection = function () {
        const scrollPos = window.scrollY + 180;
        let currentId = 'beranda';
        sections.forEach(function (sec) {
          if (scrollPos >= sec.offsetTop) {
            currentId = sec.id;
          }
        });
        sectionNavLinks.forEach(function (link) {
          link.classList.toggle('is-active', link.getAttribute('data-nav-section') === currentId);
        });
      };

      window.addEventListener('scroll', updateActiveSection, { passive: true });
      updateActiveSection();
    }
  }

  /* === 3. Scroll Reveal & Number Counters === */
  function initScrollReveal() {
    const revealEls = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-visible'); });
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
    );

    revealEls.forEach(function (el) { observer.observe(el); });
  }

  function initCounters() {
    const counters = document.querySelectorAll('[data-counter]');
    if (!counters.length) return;

    const animateCounter = function (el) {
      const target = parseInt(el.getAttribute('data-counter'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const prefix = el.getAttribute('data-prefix') || '';
      if (isNaN(target)) return;

      const duration = 1100;
      const start = performance.now();

      function tick(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);
        el.textContent = prefix + current + suffix;
        if (progress < 1) {
          requestAnimationFrame(tick);
        }
      }
      requestAnimationFrame(tick);
    };

    if (!('IntersectionObserver' in window)) {
      counters.forEach(animateCounter);
      return;
    }

    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.4 }
    );

    counters.forEach(function (el) { observer.observe(el); });
  }

  /* === 4. Render Classes (Index & PPDB) === */
  function renderClasses() {
    const containers = document.querySelectorAll('[data-render="classes"]');
    if (!containers.length) return;

    const html = DATA.classes
      .map(function (item, idx) {
        return (
          '<article class="class-card ' + item.styleClass + ' reveal delay-' + (idx + 1) + '">' +
            '<div class="class-card__head">' +
              '<span class="class-card__tag">' + item.badge + '</span>' +
              '<span class="class-card__age">' + item.age + '</span>' +
            '</div>' +
            '<h3 class="class-card__title">' + item.title + '</h3>' +
            '<p class="class-card__desc">' + item.desc + '</p>' +
            '<div class="class-card__meta">' +
              '<span>&#9200; ' + item.schedule + '</span>' +
              '<span>&#10024; ' + item.mode + '</span>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');

    containers.forEach(function (c) { c.innerHTML = html; });
  }

  /* === 5. Render Facilities === */
  function renderFacilities() {
    const container = document.getElementById('facilities-grid');
    if (!container) return;

    container.innerHTML = DATA.facilities
      .map(function (fac, idx) {
        return (
          '<article class="facility-card reveal delay-' + ((idx % 4) + 1) + '">' +
            '<div class="facility-card__media">' +
              '<img src="' + fac.image + '" alt="' + fac.title + '" loading="lazy">' +
            '</div>' +
            '<div class="facility-card__body">' +
              '<h3 class="facility-card__title">' + fac.title + '</h3>' +
              '<p class="facility-card__desc">' + fac.desc + '</p>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');
  }

  /* === 6. Render Gallery + Filter + Lightbox === */
  function initGallery() {
    const grid = document.getElementById('gallery-grid');
    const tabsWrap = document.getElementById('gallery-tabs');
    const lightbox = document.getElementById('gallery-lightbox');
    if (!grid) return;

    let activeCategory = 'Semua';
    let filteredItems = DATA.gallery.slice();
    let currentLightboxIndex = 0;

    function renderGrid() {
      filteredItems =
        activeCategory === 'Semua'
          ? DATA.gallery.slice()
          : DATA.gallery.filter(function (g) { return g.category === activeCategory; });

      grid.innerHTML = filteredItems
        .map(function (item, idx) {
          return (
            '<figure class="gallery-item" role="button" tabindex="0" data-g-index="' + idx + '" aria-label="Buka foto ' + item.title + '">' +
              '<img src="' + item.image + '" alt="' + item.title + '" loading="lazy">' +
              '<figcaption class="gallery-item__overlay">' +
                '<span class="gallery-item__cat">' + item.category + '</span>' +
                '<span class="gallery-item__title">' + item.title + '</span>' +
              '</figcaption>' +
            '</figure>'
          );
        })
        .join('');

      grid.querySelectorAll('.gallery-item').forEach(function (el) {
        const openFn = function () {
          const idx = parseInt(el.getAttribute('data-g-index'), 10);
          openLightbox(idx);
        };
        el.addEventListener('click', openFn);
        el.addEventListener('keydown', function (e) {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            openFn();
          }
        });
      });
    }

    if (tabsWrap) {
      const categories = ['Semua'].concat(
        Array.from(new Set(DATA.gallery.map(function (g) { return g.category; })))
      );

      tabsWrap.innerHTML = categories
        .map(function (cat) {
          return (
            '<button type="button" class="filter-tab' + (cat === activeCategory ? ' is-active' : '') + '" data-cat="' + cat + '">' +
              cat +
            '</button>'
          );
        })
        .join('');

      tabsWrap.addEventListener('click', function (e) {
        const btn = e.target.closest('.filter-tab');
        if (!btn) return;
        activeCategory = btn.getAttribute('data-cat');
        tabsWrap.querySelectorAll('.filter-tab').forEach(function (b) {
          b.classList.toggle('is-active', b === btn);
        });
        renderGrid();
      });
    }

    function openLightbox(idx) {
      if (!lightbox || !filteredItems.length) return;
      currentLightboxIndex = (idx + filteredItems.length) % filteredItems.length;
      const item = filteredItems[currentLightboxIndex];
      document.getElementById('lightbox-img').src = item.image;
      document.getElementById('lightbox-img').alt = item.title;
      document.getElementById('lightbox-title').textContent = item.title;
      document.getElementById('lightbox-desc').textContent = item.desc;
      lightbox.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
      if (!lightbox) return;
      lightbox.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    if (lightbox) {
      document.getElementById('lightbox-close').addEventListener('click', closeLightbox);
      document.getElementById('lightbox-prev').addEventListener('click', function () {
        openLightbox(currentLightboxIndex - 1);
      });
      document.getElementById('lightbox-next').addEventListener('click', function () {
        openLightbox(currentLightboxIndex + 1);
      });
      lightbox.addEventListener('click', function (e) {
        if (e.target === lightbox) closeLightbox();
      });
      document.addEventListener('keydown', function (e) {
        if (!lightbox.classList.contains('is-open')) return;
        if (e.key === 'Escape') closeLightbox();
        if (e.key === 'ArrowLeft') openLightbox(currentLightboxIndex - 1);
        if (e.key === 'ArrowRight') openLightbox(currentLightboxIndex + 1);
      });
    }

    renderGrid();
  }

  /* === 7. Testimonial Carousel === */
  function initTestimonials() {
    const track = document.getElementById('testimonial-track');
    const dotsWrap = document.getElementById('testimonial-dots');
    const prevBtn = document.getElementById('testi-prev');
    const nextBtn = document.getElementById('testi-next');
    if (!track || !DATA.testimonials.length) return;

    let current = 0;

    track.innerHTML = DATA.testimonials
      .map(function (t) {
        return (
          '<div class="testimonial-slide">' +
            '<article class="testimonial-card">' +
              '<div class="testimonial-card__quote-mark" aria-hidden="true">&ldquo;</div>' +
              '<p class="testimonial-card__text">&ldquo;' + t.quote + '&rdquo;</p>' +
              '<div class="testimonial-card__author">' +
                '<img class="testimonial-card__avatar" src="' + t.avatar + '" alt="' + t.name + '" loading="lazy">' +
                '<div>' +
                  '<div class="testimonial-card__name">' + t.name + '</div>' +
                  '<div class="testimonial-card__role">' + t.role + '</div>' +
                '</div>' +
              '</div>' +
            '</article>' +
          '</div>'
        );
      })
      .join('');

    if (dotsWrap) {
      dotsWrap.innerHTML = DATA.testimonials
        .map(function (_, i) {
          return '<button type="button" class="carousel-dot' + (i === 0 ? ' is-active' : '') + '" aria-label="Testimoni ' + (i + 1) + '" data-slide="' + i + '"></button>';
        })
        .join('');
    }

    function goTo(index) {
      current = (index + DATA.testimonials.length) % DATA.testimonials.length;
      track.style.transform = 'translateX(-' + current * 100 + '%)';
      if (dotsWrap) {
        dotsWrap.querySelectorAll('.carousel-dot').forEach(function (dot, i) {
          dot.classList.toggle('is-active', i === current);
        });
      }
    }

    if (prevBtn) prevBtn.addEventListener('click', function () { goTo(current - 1); });
    if (nextBtn) nextBtn.addEventListener('click', function () { goTo(current + 1); });
    if (dotsWrap) {
      dotsWrap.addEventListener('click', function (e) {
        const dot = e.target.closest('.carousel-dot');
        if (!dot) return;
        goTo(parseInt(dot.getAttribute('data-slide'), 10));
      });
    }

    // Auto-slide gentle every 6.5s
    let timer = setInterval(function () { goTo(current + 1); }, 6500);
    track.addEventListener('mouseenter', function () { clearInterval(timer); });
    track.addEventListener('mouseleave', function () {
      timer = setInterval(function () { goTo(current + 1); }, 6500);
    });
  }

  /* === 8. Render Org Structure & Daily Routine (Tentang Page) === */
  function renderOrgStructure() {
    const container = document.getElementById('org-chart-container');
    if (!container) return;

    const org = DATA.orgStructure;
    const card = function (person, extraClass) {
      return (
        '<div class="org-node ' + (extraClass || '') + '">' +
          '<img class="org-node__avatar" src="' + person.avatar + '" alt="' + person.name + '" loading="lazy">' +
          '<div>' +
            '<span class="org-node__role">' + person.role + '</span>' +
            '<div class="org-node__name">' + person.name + '</div>' +
            '<span class="org-node__unit">' + person.unit + '</span>' +
          '</div>' +
        '</div>'
      );
    };

    container.innerHTML =
      '<div class="org-tier reveal">' +
        '<div class="org-row">' + card(org.yayasan, 'org-node--yayasan') + '</div>' +
        '<div class="org-connector" aria-hidden="true"></div>' +
      '</div>' +
      '<div class="org-tier reveal delay-1">' +
        '<div class="org-row">' + card(org.kepalaSekolah, 'org-node--kepsek') + '</div>' +
        '<div class="org-connector" aria-hidden="true"></div>' +
      '</div>' +
      '<div class="org-tier reveal delay-2">' +
        '<div class="org-row org-row--branch">' +
          org.administrasi.map(function (p) { return card(p, 'org-node--staff'); }).join('') +
        '</div>' +
        '<div class="org-connector" aria-hidden="true"></div>' +
      '</div>' +
      '<div class="org-tier reveal delay-3">' +
        '<div class="org-row org-row--branch">' +
          org.guru.map(function (p) { return card(p, ''); }).join('') +
        '</div>' +
      '</div>';
  }

  function renderDailyRoutine() {
    const container = document.getElementById('daily-routine-grid');
    if (!container) return;

    container.innerHTML = DATA.dailyRoutine
      .map(function (slot, idx) {
        return (
          '<article class="timeline-card reveal delay-' + ((idx % 3) + 1) + '">' +
            '<span class="timeline-card__time">' + slot.time + '</span>' +
            '<h3 class="timeline-card__title">' + slot.title + '</h3>' +
            '<p class="timeline-card__desc">' + slot.desc + '</p>' +
          '</article>'
        );
      })
      .join('');
  }

  /* === 9. Render PPDB Waves, Requirements & FAQ Accordion === */
  function renderPpdbExtras() {
    const wavesEl = document.getElementById('ppdb-waves-grid');
    if (wavesEl) {
      wavesEl.innerHTML = DATA.ppdb.waves
        .map(function (w, idx) {
          return (
            '<article class="wave-card ' + (w.isOpen ? 'wave-card--open' : '') + ' reveal delay-' + (idx + 1) + '">' +
              '<span class="status-pill ' + (w.isOpen ? 'status-pill--open' : 'status-pill--soon') + '">' +
                (w.isOpen ? '&#9679; ' : '&#9203; ') + w.status +
              '</span>' +
              '<h3 style="font-size:1.45rem;margin-bottom:0.4rem;">' + w.name + '</h3>' +
              '<p style="font-weight:700;color:var(--color-green-deep);margin-bottom:0.55rem;">&#128197; ' + w.period + '</p>' +
              '<p style="font-size:0.93rem;color:var(--color-ink);font-weight:600;margin-bottom:0.4rem;">' + w.quota + '</p>' +
              '<p style="font-size:0.9rem;color:var(--color-ink-muted);">' + w.benefit + '</p>' +
            '</article>'
          );
        })
        .join('');
    }

    const reqEl = document.getElementById('ppdb-requirements-list');
    if (reqEl) {
      reqEl.innerHTML = DATA.ppdb.requirements
        .map(function (req) {
          return (
            '<li style="display:flex;align-items:flex-start;gap:0.7rem;">' +
              '<span class="check-dot">&#10003;</span>' +
              '<span>' + req + '</span>' +
            '</li>'
          );
        })
        .join('');
    }

    const faqEl = document.getElementById('faq-accordion');
    if (faqEl) {
      faqEl.innerHTML = DATA.faqs
        .map(function (item, i) {
          const open = i === 0;
          return (
            '<div class="faq-item' + (open ? ' is-open' : '') + '">' +
              '<button type="button" class="faq-trigger" aria-expanded="' + open + '">' +
                '<span>' + item.q + '</span>' +
                '<span class="faq-icon" aria-hidden="true">+</span>' +
              '</button>' +
              '<div class="faq-panel" style="' + (open ? 'max-height:320px;' : '') + '">' +
                '<div class="faq-panel__inner">' + item.a + '</div>' +
              '</div>' +
            '</div>'
          );
        })
        .join('');

      faqEl.addEventListener('click', function (e) {
        const trigger = e.target.closest('.faq-trigger');
        if (!trigger) return;
        const item = trigger.parentElement;
        const panel = item.querySelector('.faq-panel');
        const willOpen = !item.classList.contains('is-open');

        faqEl.querySelectorAll('.faq-item').forEach(function (other) {
          other.classList.remove('is-open');
          other.querySelector('.faq-trigger').setAttribute('aria-expanded', 'false');
          other.querySelector('.faq-panel').style.maxHeight = null;
        });

        if (willOpen) {
          item.classList.add('is-open');
          trigger.setAttribute('aria-expanded', 'true');
          panel.style.maxHeight = panel.scrollHeight + 'px';
        }
      });
    }
  }

  /* === Boot === */
  document.addEventListener('DOMContentLoaded', function () {
    hydrateSchoolInfo();
    initNavbar();
    renderClasses();
    renderFacilities();
    initGallery();
    initTestimonials();
    renderOrgStructure();
    renderDailyRoutine();
    renderPpdbExtras();
    initScrollReveal();
    initCounters();
  });
})();
