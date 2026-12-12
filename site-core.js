/* ==========================================================================
   JOEL INTELLIGENCE SYSTEM — OS V3.0.1
   Shared Core Controller: Active Node Sync, Command Palette, Mobile Drawer & Modals
   ========================================================================== */
(function () {
  const NODES = [
    { file: 'index.html', label: 'Home', dirLabel: '01. Home', icon: 'fa-house', keywords: ['home', 'main', 'start', 'welcome'], answer: 'Welcome to the Command Center home page of Thummala Joel Ruthvik — Talent Acquisition Specialist & Web Designer.', action: 'Go Home' },
    { file: 'about.html', label: 'About Me', dirLabel: '02. About Me', icon: 'fa-user-tie', keywords: ['about', 'bio', 'who is', 'yourself', 'joel'], answer: 'Joel Ruthvik is a Talent Acquisition Specialist and Web Designer with 7+ years of experience in US IT staffing, recruitment operations, and modern web engineering.', action: 'View About Me' },
    { file: 'experience.html', label: 'Experience', dirLabel: '03. Experience', icon: 'fa-briefcase', keywords: ['experience', 'years', 'work', 'career', 'resume', 'infronex', 'ventleytech', 'teckwizcentric', 'softworld'], answer: 'Joel brings 7+ years across Infronex Digital Systems (VentleyTech LLC, PA), Teckwizcentric (OPC) Pvt. Ltd., and Softworld Technologies supporting Tata Elxsi, IBM, Capgemini, Barclays, and Comcast.', action: 'View Experience' },
    { file: 'skills.html', label: 'Skills', dirLabel: '04. Tech Stack', icon: 'fa-microchip', keywords: ['skills', 'expertise', 'tech stack', 'tools', 'stack'], answer: 'Core expertise spans US IT Staffing (C2C/W2), Technical Screening, Recruitment Operations, HR Compliance, and Modern Web Design.', action: 'View Skills' },
    { file: 'clients.html', label: 'Clients & Domains', dirLabel: '05. Clients', icon: 'fa-globe', keywords: ['clients', 'domains', 'industries', 'barclays', 'ibm', 'capgemini', 'comcast', 'tata elxsi'], answer: 'Supported enterprise hiring across Tata Elxsi, IBM, Capgemini, Barclays, and Comcast in Banking, Cloud, Telecom, and Enterprise IT.', action: 'View Clients' },
    { file: 'services.html', label: 'Services', dirLabel: '06. Services', icon: 'fa-handshake', keywords: ['services', 'hire', 'consulting', 'solutions'], answer: 'Delivering end-to-end US IT Staffing, Recruitment Operations Strategy, Candidate Coaching, and Bespoke Web Design.', action: 'View Services' },
    { file: 'portfolio.html', label: 'Web Portfolio', dirLabel: '07. Web Portfolio', icon: 'fa-laptop-code', keywords: ['portfolio', 'projects', 'web', 'websites', 'design', 'infronexsoft', 'tjrtech', 'mavijaykumar', 'anveshcreations', 'anilarch', 'joelruthvik', 'ventleytech', 'savyainfotech', 'deeltechnologies', 'adevents', 'justbelive'], answer: 'Explore live interactive official previews of all 11 web builds: Infronex Digital Systems, TJR TECH, MA Vijay Kumar, Anvesh Creations, Anil Arch, Joel Ruthvik OS, VentleyTech LLC, Savya Infotech, Deel Technologies, AD Events, and Just Believe.', action: 'View Web Portfolio' },
    { file: 'certifications.html', label: 'Certifications', dirLabel: '08. Certs', icon: 'fa-certificate', keywords: ['certifications', 'certs', 'certified', 'credentials'], answer: 'Verified credentials spanning HR Talent Acquisition, Cybersecurity, Google Android Fundamentals, EF SET, and Workplace Excellence.', action: 'View Certifications' },
    { file: 'education.html', label: 'Education', dirLabel: '09. Education', icon: 'fa-graduation-cap', keywords: ['education', 'degree', 'university', 'college', 'b.tech', 'psychology'], answer: 'Academic background combining a B.Tech. (Computer Science & Engineering) with a B.A. in Psychology.', action: 'View Education' },
    { file: 'achievements.html', label: 'Achievements', dirLabel: '10. Achievements', icon: 'fa-trophy', keywords: ['achievements', 'awards', 'success', 'recognition'], answer: 'Recognized top performer across bench sales, enterprise recruitment delivery, and team mentorship.', action: 'View Achievements' },
    { file: 'networking.html', label: 'Networking', dirLabel: '11. Networking', icon: 'fa-share-nodes', keywords: ['networking', 'social', 'linkedin', 'instagram', 'connect'], answer: 'Connect with Joel across LinkedIn, Instagram, and direct professional channels.', action: 'View Networking' },
    { file: 'updates.html', label: 'Updates', nodeLabel: 'Updates (Live Hiring Feed)', dirLabel: '12. Updates', icon: 'fa-briefcase', keywords: ['updates', 'hiring', 'jobs', 'roles', 'openings', 'linkedin', 'c2c', 'w2', 'feed', 'reqs', 'insights'], answer: 'Explore Joel Ruthvik’s Live LinkedIn Hiring Feed — 15 active US IT staffing openings across Data & AI, Cloud & DevOps, Full Stack & Enterprise, Architecture & Strategy, and QA & Security.', action: 'Open Live Hiring Feed' },
    { file: 'contact.html', label: 'Contact', dirLabel: '13. Contact', icon: 'fa-paper-plane', keywords: ['contact', 'email', 'reach', 'phone', 'schedule', 'meeting'], answer: 'Reach Joel directly via hello@joelruthvik.com, WhatsApp (+91 9666889775), or schedule a Calendly call.', action: 'Go to Contact' }
  ];

  const SUGGESTIONS = [
    'How many years of experience?',
    'Who are your enterprise clients?',
    'Show me your web portfolio',
    'Contact information'
  ];

  function getCurrentFile() {
    const raw = (window.location.pathname || '/').split('/').pop() || 'index.html';
    if (!raw || raw === '/') return 'index.html';
    return raw.includes('.') ? raw : `${raw}.html`;
  }

  function getCurrentNode() {
    const file = getCurrentFile().toLowerCase();
    return NODES.find((n) => n.file.toLowerCase() === file) || NODES[0];
  }

  // Shared modal scroll lock helper
  function syncBodyScrollLock() {
    const osEl = document.getElementById('joel-ai-os');
    const drawerEl = document.getElementById('mobile-nav-drawer');
    const isOsOpen = osEl && window.getComputedStyle(osEl).display !== 'none';
    const isDrawerOpen = drawerEl && drawerEl.classList.contains('open');
    const otherModals = ['testimonialModal', 'certificateModal', 'resumeModal', 'articleModal', 'livePreviewModal', 'hiringApplyModal', 'postUpdateModal'];
    const isOtherOpen = otherModals.some((id) => {
      const el = document.getElementById(id);
      return el && !el.classList.contains('hidden') && window.getComputedStyle(el).display !== 'none';
    });

    if (isOsOpen || isDrawerOpen || isOtherOpen) {
      document.body.classList.add('os-modal-open');
    } else {
      document.body.classList.remove('os-modal-open');
    }
  }

  window.syncBodyScrollLock = syncBodyScrollLock;

  // Shared Toast helper (replaces native window.alert)
  window.showSiteToast = function (message, type = 'info') {
    let toast = document.getElementById('site-inline-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'site-inline-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      document.body.appendChild(toast);
    }
    toast.className = `show ${type === 'error' ? 'toast-error' : type === 'success' ? 'toast-success' : ''}`;
    const icon = type === 'error' ? 'fa-circle-exclamation text-red-400' : type === 'success' ? 'fa-circle-check text-green-400' : 'fa-circle-info text-blue-400';
    toast.innerHTML = `<i class="fa-solid ${icon} text-lg flex-shrink-0"></i><span>${String(message)}</span>`;
    clearTimeout(window.__siteToastTimer);
    window.__siteToastTimer = setTimeout(() => {
      toast.classList.remove('show');
    }, 4500);
  };

  function initActiveNodeAndNav() {
    const current = getCurrentNode();

    // 1. Update OS V3.0.1 Active Node status bar
    const statusText = document.querySelector('#joel-ai-os .os-status-tag p');
    if (statusText) {
      statusText.textContent = `OS V3.0.1 // Active Node: ${current.nodeLabel || current.label}`;
    }

    // 2. Sync desktop & mobile horizontal nav bar + active link auto-scroll
    let activeNavLink = null;
    document.querySelectorAll('nav a.nav-link').forEach((link) => {
      const href = (link.getAttribute('href') || '').toLowerCase();
      if (href === current.file.toLowerCase()) {
        link.classList.add('active');
        link.setAttribute('aria-current', 'page');
        activeNavLink = link;
      } else {
        link.classList.remove('active');
        link.removeAttribute('aria-current');
      }
    });

    // Enhance horizontal nav scroller with minimal edge chevrons, mouse-wheel scrolling & active auto-center
    const navEl = document.querySelector('nav');
    const rawScroller = navEl ? (navEl.querySelector('.os-nav-scroller') || navEl.querySelector(':scope > .overflow-x-auto')) : null;
    if (rawScroller && !rawScroller.dataset.scrollEnhanced) {
      rawScroller.dataset.scrollEnhanced = 'true';
      rawScroller.classList.add('os-nav-scroller', 'no-scrollbar');
      rawScroller.setAttribute('aria-label', 'Primary navigation');

      const innerTrack = rawScroller.querySelector(':scope > div');
      if (innerTrack) {
        innerTrack.classList.add('os-nav-track');
      }

      // Wrap scroller inside .os-nav-scroll-shell with minimal 24px transparent glass chevrons
      const shell = document.createElement('div');
      shell.className = 'os-nav-scroll-shell';
      rawScroller.parentNode.insertBefore(shell, rawScroller);

      const leftBtn = document.createElement('button');
      leftBtn.type = 'button';
      leftBtn.className = 'os-nav-arrow os-nav-arrow-left';
      leftBtn.setAttribute('aria-label', 'Scroll navigation left');
      leftBtn.innerHTML = '<i class="fa-solid fa-chevron-left" aria-hidden="true"></i>';

      const rightBtn = document.createElement('button');
      rightBtn.type = 'button';
      rightBtn.className = 'os-nav-arrow os-nav-arrow-right';
      rightBtn.setAttribute('aria-label', 'Scroll navigation right');
      rightBtn.innerHTML = '<i class="fa-solid fa-chevron-right" aria-hidden="true"></i>';

      shell.appendChild(leftBtn);
      shell.appendChild(rawScroller);
      shell.appendChild(rightBtn);

      const updateNavArrows = () => {
        const maxScroll = Math.max(0, rawScroller.scrollWidth - rawScroller.clientWidth);
        const canScrollLeft = rawScroller.scrollLeft > 4;
        const canScrollRight = maxScroll > 4 && rawScroller.scrollLeft < maxScroll - 4;
        leftBtn.classList.toggle('is-visible', canScrollLeft);
        rightBtn.classList.toggle('is-visible', canScrollRight);
      };

      const scrollByStep = (dir) => {
        const step = Math.max(220, Math.round(rawScroller.clientWidth * 0.55));
        rawScroller.scrollBy({ left: dir * step, behavior: 'smooth' });
      };

      leftBtn.addEventListener('click', () => scrollByStep(-1));
      rightBtn.addEventListener('click', () => scrollByStep(1));

      // Translate vertical mouse wheel into smooth horizontal scrolling when hovering nav bar
      rawScroller.addEventListener('wheel', (e) => {
        const maxScroll = rawScroller.scrollWidth - rawScroller.clientWidth;
        if (maxScroll <= 2) return;
        if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
          e.preventDefault();
          rawScroller.scrollLeft += e.deltaY;
        }
      }, { passive: false });

      rawScroller.addEventListener('scroll', updateNavArrows, { passive: true });
      window.addEventListener('resize', updateNavArrows, { passive: true });
      if (typeof ResizeObserver !== 'undefined') {
        const navRO = new ResizeObserver(updateNavArrows);
        navRO.observe(rawScroller);
        if (innerTrack) navRO.observe(innerTrack);
      }

      // Auto-scroll currently active page link smoothly into center view
      const centerActiveLink = () => {
        if (activeNavLink && typeof activeNavLink.scrollIntoView === 'function') {
          activeNavLink.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
        updateNavArrows();
      };

      requestAnimationFrame(() => {
        centerActiveLink();
        setTimeout(updateNavArrows, 350);
      });
      window.addEventListener('load', () => {
        centerActiveLink();
        setTimeout(updateNavArrows, 350);
      }, { once: true });
    }

    // 3. Upgrade System Directory grid inside #joel-ai-os so active node is highlighted & icons are FA Free
    const osGrid = document.querySelector('#os-init-view .os-grid');
    if (osGrid) {
      osGrid.innerHTML = NODES.map((node) => {
        const isCurrent = node.file === current.file;
        return `<button type="button" class="os-card text-left ${isCurrent ? 'os-active' : ''}" data-os-file="${node.file}" onclick="handleOSCardSelect('${node.file}')"><i class="fa-solid ${node.icon}"></i><h4>${node.dirLabel}</h4></button>`;
      }).join('');
    }

    // Fix FA Pro sparkle icon in OS search input if present
    const osSparkle = document.querySelector('#joel-ai-os .fa-sparkles');
    if (osSparkle) {
      osSparkle.classList.remove('fa-sparkles');
      osSparkle.classList.add('fa-bolt');
    }

    // 4. Inject Mobile Menu Toggle & Drawer into <nav>
    const nav = document.querySelector('nav');
    if (nav && !document.getElementById('mobile-nav-drawer')) {
      const topRow = nav.querySelector(':scope > div:first-child');
      const osBtn = topRow ? topRow.querySelector('button[onclick*="openJoelOS"]') : null;

      if (topRow && osBtn) {
        // Wrap OS button + new mobile hamburger toggle in a clean flex group
        const actionsWrap = document.createElement('div');
        actionsWrap.className = 'os-nav-actions';
        osBtn.parentNode.insertBefore(actionsWrap, osBtn);
        actionsWrap.appendChild(osBtn);

        const toggleBtn = document.createElement('button');
        toggleBtn.id = 'mobile-nav-toggle';
        toggleBtn.type = 'button';
        toggleBtn.setAttribute('aria-label', 'Toggle navigation menu');
        toggleBtn.setAttribute('aria-expanded', 'false');
        toggleBtn.setAttribute('aria-controls', 'mobile-nav-drawer');
        toggleBtn.innerHTML = '<i class="fa-solid fa-bars text-base"></i>';
        toggleBtn.addEventListener('click', window.toggleMobileMenu);
        actionsWrap.appendChild(toggleBtn);
      }

      const drawer = document.createElement('div');
      drawer.id = 'mobile-nav-drawer';
      drawer.setAttribute('role', 'navigation');
      drawer.setAttribute('aria-label', 'Mobile navigation');
      drawer.innerHTML = `<div class="mobile-drawer-grid">${NODES.map((node) => {
        const isCurrent = node.file === current.file;
        return `<a href="${node.file}" class="mobile-drawer-link ${isCurrent ? 'active' : ''}" ${isCurrent ? 'aria-current="page"' : ''}>
          <span class="flex items-center gap-3"><i class="fa-solid ${node.icon} text-blue-500 w-4 text-center"></i><span>${node.label}</span></span>
          ${isCurrent ? '<span class="mobile-drawer-badge">ACTIVE</span>' : '<i class="fa-solid fa-chevron-right text-[10px] opacity-40"></i>'}
        </a>`;
      }).join('')}</div>`;
      nav.appendChild(drawer);
    }

    // 5. Backdrop click-to-close on #joel-ai-os
    const osOverlay = document.getElementById('joel-ai-os');
    if (osOverlay && !osOverlay.dataset.coreBound) {
      osOverlay.dataset.coreBound = 'true';
      osOverlay.addEventListener('click', (e) => {
        if (e.target === osOverlay) {
          window.closeJoelOS();
        }
      });
    }
  }

  // Unified Mobile Menu Toggle
  window.toggleMobileMenu = function () {
    const drawer = document.getElementById('mobile-nav-drawer') || document.getElementById('mobile-menu');
    const toggleBtn = document.getElementById('mobile-nav-toggle');
    if (!drawer) return;
    const willOpen = !drawer.classList.contains('open');
    drawer.classList.toggle('open', willOpen);
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', String(willOpen));
      toggleBtn.innerHTML = willOpen
        ? '<i class="fa-solid fa-xmark text-lg"></i>'
        : '<i class="fa-solid fa-bars text-base"></i>';
    }
    syncBodyScrollLock();
  };

  window.closeMobileMenu = function () {
    const drawer = document.getElementById('mobile-nav-drawer');
    const toggleBtn = document.getElementById('mobile-nav-toggle');
    if (!drawer || !drawer.classList.contains('open')) return;
    drawer.classList.remove('open');
    if (toggleBtn) {
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.innerHTML = '<i class="fa-solid fa-bars text-base"></i>';
    }
    syncBodyScrollLock();
  };

  // Unified Joel Intelligence OS Functions (overrides legacy page-level copies)
  window.openJoelOS = function () {
    window.closeMobileMenu();
    const os = document.getElementById('joel-ai-os');
    if (!os) return;
    os.style.display = 'flex';
    syncBodyScrollLock();
    if (typeof gsap !== 'undefined') {
      gsap.to(os, { opacity: 1, duration: 0.3 });
      gsap.fromTo('#os-modal', { scale: 0.94, y: 20, opacity: 0 }, { scale: 1, y: 0, opacity: 1, duration: 0.45, ease: 'expo.out' });
    } else {
      os.style.opacity = '1';
    }
    window.renderSuggestions();
    setTimeout(() => {
      const inp = document.getElementById('os-main-input');
      if (inp && window.innerWidth >= 768) inp.focus();
    }, 250);
  };

  window.closeJoelOS = function () {
    const os = document.getElementById('joel-ai-os');
    if (!os || window.getComputedStyle(os).display === 'none') return;
    if (typeof gsap !== 'undefined') {
      gsap.to('#os-modal', { scale: 0.96, y: 14, opacity: 0, duration: 0.22 });
      gsap.to(os, {
        opacity: 0,
        duration: 0.22,
        delay: 0.05,
        onComplete: () => {
          os.style.display = 'none';
          window.resetOS();
          syncBodyScrollLock();
        }
      });
    } else {
      os.style.display = 'none';
      window.resetOS();
      syncBodyScrollLock();
    }
  };

  window.renderSuggestions = function () {
    const el = document.getElementById('os-suggestions');
    if (!el) return;
    el.innerHTML = SUGGESTIONS.map((s) => `<button type="button" class="suggestion-pill" onclick="handleOSQuery('${s.replace(/'/g, "\\'")}')">${s}</button>`).join('');
  };

  window.handleOSCardSelect = function (file) {
    const current = getCurrentNode();
    if (file === current.file) {
      window.closeJoelOS();
      return;
    }
    window.location.href = file;
  };

  window.handleOSQuery = function (query) {
    const trimmed = String(query || '').trim();
    if (!trimmed) return;
    const inputEl = document.getElementById('os-main-input');
    if (inputEl) inputEl.value = trimmed;

    const loader = document.getElementById('os-loader');
    const textT = document.getElementById('os-text-target');
    const linksT = document.getElementById('os-action-links');
    const initV = document.getElementById('os-init-view');
    const respB = document.getElementById('os-response-block');
    if (!loader || !textT || !linksT || !initV || !respB) return;

    initV.style.display = 'none';
    respB.style.display = 'block';
    textT.textContent = '';
    linksT.innerHTML = '';
    loader.style.display = 'flex';

    setTimeout(() => {
      loader.style.display = 'none';
      const q = trimmed.toLowerCase();
      const current = getCurrentNode();
      const match = NODES.find(
        (n) =>
          q.includes(n.file.split('.')[0]) ||
          q.includes(n.label.toLowerCase()) ||
          n.keywords.some((k) => q.includes(k))
      );

      if (match) {
        const isHere = match.file === current.file;
        const message = isHere
          ? `You are currently on the ${match.label} node. ${match.answer}`
          : match.answer;

        if (typeof gsap !== 'undefined' && gsap.plugins && gsap.plugins.text) {
          gsap.to(textT, { duration: 0.7, text: message });
        } else {
          textT.textContent = message;
        }

        const primaryBtn = document.createElement('button');
        primaryBtn.type = 'button';
        primaryBtn.className = 'bg-blue-600 hover:bg-blue-500 text-white text-[10px] font-black px-6 py-3 min-h-[44px] rounded-xl transition uppercase tracking-widest mt-3';
        primaryBtn.innerHTML = isHere
          ? `<i class="fa-solid fa-check mr-2"></i> Stay on ${match.label}`
          : `<i class="fa-solid fa-arrow-right mr-2"></i> ${match.action}`;
        primaryBtn.onclick = () => {
          if (isHere) window.closeJoelOS();
          else window.location.href = match.file;
        };
        linksT.appendChild(primaryBtn);
      } else {
        textT.textContent = 'No exact node matched that query. Try asking about Experience, Enterprise Clients, Skills, Web Portfolio, Certifications, or Contact.';
      }

      const backBtn = document.createElement('button');
      backBtn.type = 'button';
      backBtn.className = 'glass hover:bg-white/10 text-gray-300 text-[10px] font-bold px-5 py-3 min-h-[44px] rounded-xl transition uppercase tracking-widest mt-3';
      backBtn.innerHTML = '<i class="fa-solid fa-table-cells mr-2"></i> Back to Directory';
      backBtn.onclick = () => window.resetOS();
      linksT.appendChild(backBtn);
    }, 350);
  };

  window.resetOS = function () {
    const inp = document.getElementById('os-main-input');
    const resp = document.getElementById('os-response-block');
    const init = document.getElementById('os-init-view');
    if (inp) inp.value = '';
    if (resp) resp.style.display = 'none';
    if (init) init.style.display = 'block';
  };

  // Unified Keyboard Shortcuts (avoid duplicate listeners)
  if (!window.__siteCoreKeyBound) {
    window.__siteCoreKeyBound = true;
    document.addEventListener('keydown', (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        const os = document.getElementById('joel-ai-os');
        if (os && window.getComputedStyle(os).display !== 'none') {
          window.closeJoelOS();
        } else {
          window.openJoelOS();
        }
      } else if (e.key === 'Escape') {
        window.closeJoelOS();
        window.closeMobileMenu();
        if (typeof window.closeTestimonial === 'function') window.closeTestimonial();
        if (typeof window.closeCertificate === 'function') window.closeCertificate();
        if (typeof window.closeResumeModal === 'function') window.closeResumeModal();
        if (typeof window.closeArticleModal === 'function') window.closeArticleModal();
        if (typeof window.closeLivePreviewModal === 'function') window.closeLivePreviewModal();
        if (typeof window.closeHiringApplyModal === 'function') window.closeHiringApplyModal();
        if (typeof window.closePostUpdateModal === 'function') window.closePostUpdateModal();
      } else if (e.key === 'Enter' && document.activeElement && document.activeElement.id === 'os-main-input') {
        e.preventDefault();
        window.handleOSQuery(document.activeElement.value);
      }
    });
  }

  // Close mobile drawer when resizing up to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 768) {
      window.closeMobileMenu();
    }
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initActiveNodeAndNav);
  } else {
    initActiveNodeAndNav();
  }
})();
