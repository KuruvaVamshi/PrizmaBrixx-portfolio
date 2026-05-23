/* ═══════════════════════════════════════════════
   PRIZMABRIXX — INTERACTIVE ENHANCEMENTS JS
═══════════════════════════════════════════════ */

/* ── SERVICE DATA WITH PROJECT MAPPINGS ── */
const SERVICES = [
  {
    id: 'website', icon: '🌐', name: 'Website Development',
    sub: 'Digital Presence',
    desc: 'Stunning project-specific websites with interactive floor plans, real-time availability modules, lead capture systems, and mobile-first design. We build digital experiences that convert visitors into buyers.',
    features: ['Interactive Floor Plans', 'Lead Capture Forms', 'Mobile-First Design', 'SEO Optimized', 'Availability Dashboards', 'Analytics Integration'],
    projects: ['grandvista', 'azurepalms', 'metrocity', 'serenova'],
    filterCat: 'all'
  },
  {
    id: 'availability', icon: '🗺️', name: 'Availability Tools & Walkthroughs',
    sub: 'PropTech Solutions',
    desc: 'Real-time unit availability dashboards, interactive site plans, and digital walkthroughs for buyers. Reduce inbound calls by 40% while boosting buyer trust.',
    features: ['Real-Time Unit Status', 'Interactive Site Plans', 'Digital Walkthroughs', 'Buyer Portals', 'Admin Dashboards', 'CRM Integration'],
    projects: ['grandvista', 'metrocity'],
    filterCat: 'township'
  },
  {
    id: 'vr', icon: '🥽', name: 'Virtual Reality Centers',
    sub: 'Immersive Experience',
    desc: 'Immersive VR experience centers — let buyers walk through their future homes before construction begins. Proven to increase ticket size and accelerate booking decisions.',
    features: ['Full VR Environments', 'Interior Configurator', 'Pre-construction Tours', 'HMD Setup & Support', 'Cloud Streaming', 'Multi-unit Support'],
    projects: ['grandvista', 'royalcrest', 'serenova'],
    filterCat: 'villa'
  },
  {
    id: 'drone', icon: '🚁', name: 'Drone Shoots & Route Videos',
    sub: 'Cinematic Aerial',
    desc: 'Cinematic aerial footage, location route videos, and site documentation with professional drone work. Showcase your project\'s location and scale like never before.',
    features: ['4K Aerial Footage', 'Route Videos', 'Site Documentation', 'Time-lapse Construction', 'Night Shoots', 'Licensed Pilots'],
    projects: ['grandvista', 'royalcrest', 'metrocity'],
    filterCat: 'resort'
  },
  {
    id: 'renders', icon: '🏛️', name: 'Realistic 3D Renders',
    sub: 'Architectural Visualization',
    desc: 'Photorealistic exterior and interior renders, animation walkthroughs, and architectural visualizations indistinguishable from real photography.',
    features: ['Exterior Renders', 'Interior Renders', 'Animation Walkthroughs', 'Aerial CGI', 'Night Renders', 'Material Variants'],
    projects: ['grandvista', 'azurepalms', 'royalcrest', 'metrocity', 'serenova'],
    filterCat: 'all'
  },
  {
    id: 'planning', icon: '🏝️', name: 'Resort / Villa / Township Planning',
    sub: 'Master Planning Visuals',
    desc: 'Master planning visuals, township layout renders, and complete resort concept presentations. Transform blueprints into compelling investor-grade presentations.',
    features: ['Master Plan Renders', 'Township Layouts', 'Resort Concepts', 'Landscape Visuals', 'Investor Decks', 'Phase-wise Plans'],
    projects: ['grandvista', 'royalcrest', 'metrocity'],
    filterCat: 'resort'
  },
  {
    id: 'branding', icon: '✦', name: 'Branding & Digital Collaterals',
    sub: 'Brand Identity',
    desc: 'Logo, brand identity, brochures, hoardings, and complete digital marketing collateral kits. Build a brand that commands premium positioning in your market.',
    features: ['Logo & Identity', 'Brand Guidelines', 'Brochures & Print', 'Hoarding Designs', 'Digital Kits', 'Social Media Templates'],
    projects: ['azurepalms', 'emeraldpark', 'royalcrest', 'serenova'],
    filterCat: 'branding'
  },
  {
    id: 'crm', icon: '📈', name: 'CRM & Digital Marketing',
    sub: 'Performance Marketing',
    desc: 'Performance campaigns, CRM integration, and lead generation systems built specifically for real estate. 3x average lead growth across our client portfolio.',
    features: ['CRM Setup & Integration', 'Meta & Google Ads', 'Lead Nurturing', 'Performance Dashboards', 'Social Media', 'WhatsApp Automation'],
    projects: ['emeraldpark', 'azurepalms', 'metrocity'],
    filterCat: 'branding'
  }
];

const PROJECT_META = {
  grandvista:  { label: 'Grand Vista Township', icon: '🏙️', cat: 'township' },
  azurepalms:  { label: 'Azure Palms Villas',   icon: '🏡', cat: 'villa'    },
  royalcrest:  { label: 'Royal Crest Retreat',  icon: '🏝️', cat: 'resort'   },
  emeraldpark: { label: 'Emerald Park Brand',   icon: '✦',  cat: 'branding' },
  metrocity:   { label: 'Metro City Phase II',  icon: '🏗️', cat: 'township' },
  serenova:    { label: 'Serenova Luxury Villas',icon:'🏠', cat: 'villa'    }
};

/* ── SCROLL PROGRESS BAR ── */
(function initScrollProgress() {
  const bar = document.createElement('div');
  bar.id = 'scroll-progress';
  document.body.prepend(bar);
  window.addEventListener('scroll', () => {
    const pct = (window.scrollY / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
    bar.style.width = pct + '%';
  }, { passive: true });
})();


/* ── ANIMATED COUNTERS ── */
function animateCounter(el) {
  const target = parseInt(el.dataset.count, 10);
  const suffix = el.dataset.suffix || '';
  const dur = 1600;
  const step = 16;
  const steps = dur / step;
  let current = 0;
  const inc = target / steps;
  const timer = setInterval(() => {
    current = Math.min(current + inc, target);
    el.textContent = Math.round(current) + suffix;
    if (current >= target) clearInterval(timer);
  }, step);
}
const counterObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.dataset.done) {
      e.target.dataset.done = '1';
      animateCounter(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.h-stat-num[data-count]').forEach(el => counterObs.observe(el));


/* ── SECTION INDICATOR DOTS ── */
(function initIndicator() {
  const sections = [
    { id: 'hero',         label: 'Home'       },
    { id: 'about',        label: 'About'      },
    { id: 'services',     label: 'Services'   },
    { id: 'what-we-do',   label: 'What We Do' },
    { id: 'portfolio',    label: 'Portfolio'  },
    { id: 'process',      label: 'Process'    },
    { id: 'testimonials', label: 'Testimonials'},
    { id: 'contact',      label: 'Contact'    }
  ].filter(s => document.getElementById(s.id));

  if (!sections.length) return;
  const wrap = document.createElement('nav');
  wrap.setAttribute('aria-label', 'Page sections');

  // Apply all positioning inline — guarantees correct placement regardless of CSS cascade
  wrap.style.cssText = [
    'position: fixed',
    'right: 20px',
    'top: 50%',
    'transform: translateY(-50%)',
    'display: flex',
    'flex-direction: column',
    'align-items: center',
    'gap: 10px',
    'z-index: 99999',
    'pointer-events: none',
    'margin: 0',
    'padding: 0',
    'left: auto',
    'bottom: auto',
    'width: auto'
  ].join(';');

  sections.forEach(s => {
    const btn = document.createElement('button');
    // Fully inline-styled dots — no CSS dependency
    btn.style.cssText = [
      'display: block',
      'width: 8px',
      'height: 8px',
      'border-radius: 50%',
      'background: rgba(255,255,255,0.25)',
      'border: none',
      'padding: 0',
      'cursor: pointer',
      'pointer-events: all',
      'transition: background 0.3s, transform 0.3s, box-shadow 0.3s',
      'position: relative'
    ].join(';');
    btn.dataset.label = s.label;
    btn.title = s.label;
    btn.setAttribute('aria-label', s.label);

    btn.addEventListener('mouseenter', () => {
      if (!btn.classList.contains('act')) {
        btn.style.background = 'rgba(255,255,255,0.55)';
        btn.style.transform = 'scale(1.4)';
      }
    });
    btn.addEventListener('mouseleave', () => {
      if (!btn.classList.contains('act')) {
        btn.style.background = 'rgba(255,255,255,0.25)';
        btn.style.transform = 'scale(1)';
        btn.style.boxShadow = 'none';
      }
    });
    btn.addEventListener('click', () => {
      document.getElementById(s.id).scrollIntoView({ behavior: 'smooth' });
    });
    wrap.appendChild(btn);
  });
  document.body.appendChild(wrap);

  // Override dots array reference for observer
  const dotEls = Array.from(wrap.querySelectorAll('button'));

  const sectEls = sections.map(s => document.getElementById(s.id));
  const obsI = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const idx = sectEls.indexOf(e.target);
        dotEls.forEach((d, i) => {
          if (i === idx) {
            d.classList.add('act');
            d.style.background = '#D4A830';
            d.style.transform = 'scale(1.7)';
            d.style.boxShadow = '0 0 8px rgba(212,168,48,0.7)';
          } else {
            d.classList.remove('act');
            d.style.background = 'rgba(255,255,255,0.25)';
            d.style.transform = 'scale(1)';
            d.style.boxShadow = 'none';
          }
        });
      }
    });
  }, { threshold: 0.35 });
  sectEls.forEach(el => obsI.observe(el));
})();


/* ── NAV DROPDOWN BUILD ── */
(function buildNavDropdown() {
  const navLinks = document.querySelector('.nav-links');
  if (!navLinks) return;

  // Remove existing static "Services" link
  const existingServices = navLinks.querySelector('a[href="#services"]');
  if (existingServices) existingServices.remove();

  const wrap = document.createElement('div');
  wrap.className = 'nav-services-wrap';

  const trigger = document.createElement('button');
  trigger.className = 'nav-services-trigger';
  trigger.setAttribute('aria-haspopup', 'true');
  trigger.innerHTML = `Services <svg class="nav-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>`;
  wrap.appendChild(trigger);

  const dd = document.createElement('div');
  dd.className = 'nav-dropdown';
  dd.setAttribute('role', 'menu');

  SERVICES.forEach(svc => {
    const item = document.createElement('a');
    item.className = 'dd-item';
    item.href = '#services';
    item.setAttribute('role', 'menuitem');
    item.innerHTML = `
      <div class="dd-ico">${svc.icon}</div>
      <div>
        <div class="dd-name">${svc.name}</div>
        <div class="dd-sub">${svc.sub}</div>
      </div>`;
    item.addEventListener('click', e => {
      e.preventDefault();
      selectService(svc.id);
    });
    dd.appendChild(item);
  });

  const footer = document.createElement('div');
  footer.className = 'dd-footer';
  footer.innerHTML = `
    <a href="#services" class="dd-all">View All Services →</a>
    <span class="dd-tagline">8 Core Offerings</span>`;
  dd.appendChild(footer);
  wrap.appendChild(dd);

  // Insert before Portfolio link
  const portLink = navLinks.querySelector('a[href="#portfolio"]');
  navLinks.insertBefore(wrap, portLink || navLinks.firstChild);
})();


/* ── SERVICES SECTION — MAKE CARDS CLICKABLE ── */
(function enhanceSvcCards() {
  const cards = document.querySelectorAll('.svc-card');
  cards.forEach((card, i) => {
    const svc = SERVICES[i];
    if (!svc) return;
    card.dataset.svcId = svc.id;

    // Add arrow hint
    const arrow = document.createElement('div');
    arrow.className = 'svc-arrow';
    arrow.textContent = 'See Projects →';
    card.appendChild(arrow);

    card.addEventListener('click', () => selectService(svc.id));
  });
})();


/* ── SELECT SERVICE (main interaction) ── */
let activeServiceId = null;

function selectService(svcId) {
  activeServiceId = svcId;
  const svc = SERVICES.find(s => s.id === svcId);
  if (!svc) return;

  // 1. Update active svc card highlight
  document.querySelectorAll('.svc-card').forEach(c => {
    c.classList.toggle('selected', c.dataset.svcId === svcId);
  });

  // 2. Show active banner above portfolio
  const banner = document.getElementById('svc-active-banner');
  if (banner) {
    banner.classList.add('show');
    document.getElementById('banner-icon').textContent = svc.icon;
    document.getElementById('banner-name').textContent = svc.name;
    document.getElementById('banner-desc').textContent = `Showing projects related to ${svc.name}`;
  }

  // 3. Filter portfolio cards to matching projects
  document.querySelectorAll('.p-card').forEach(card => {
    const id = card.dataset.projectId;
    const visible = svc.projects.includes(id);
    card.style.display = visible ? '' : 'none';
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    if (visible) {
      setTimeout(() => {
        card.style.transition = 'opacity .5s ease, transform .5s ease';
        card.style.opacity = '1';
        card.style.transform = 'translateY(0)';
      }, 50);
    }
  });

  // 4. Reset the category filter buttons to "All" state
  document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('on'));
  const allBtn = document.querySelector('.f-btn');
  if (allBtn) allBtn.classList.add('on');

  // 5. Sync the WWD panel
  activateWWDTab(svcId);

  // 6. Scroll to portfolio
  setTimeout(() => {
    document.getElementById('portfolio').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, 100);
}

function clearServiceFilter() {
  activeServiceId = null;
  document.querySelectorAll('.svc-card').forEach(c => c.classList.remove('selected'));
  const banner = document.getElementById('svc-active-banner');
  if (banner) banner.classList.remove('show');
  document.querySelectorAll('.p-card').forEach(card => {
    card.style.display = '';
    card.style.opacity = '1';
    card.style.transform = '';
  });
  document.querySelectorAll('.f-btn').forEach(b => b.classList.remove('on'));
  const allBtn = document.querySelector('.f-btn');
  if (allBtn) allBtn.classList.add('on');
}


/* ── WHAT WE DO — INTERACTIVE SECTION ── */
function buildWWD() {
  const target = document.getElementById('what-we-do');
  if (!target) return;

  target.innerHTML = `
    <div class="stag rv">
      <div class="stag-bar"></div>
      <span class="stag-txt">What We Do</span>
    </div>
    <h2 class="sec-h rv d1">Our <span class="acc">Services</span> — In Depth</h2>
    <p class="sec-p rv d2" style="margin-bottom:0">Click any service to explore capabilities and see related projects.</p>
    <div class="wwd-layout rv d2">
      <div class="wwd-tabs" id="wwd-tabs"></div>
      <div id="wwd-panel" class="wwd-panel"></div>
    </div>`;

  const tabsEl = document.getElementById('wwd-tabs');

  SERVICES.forEach((svc, i) => {
    const tab = document.createElement('div');
    tab.className = 'wwd-tab' + (i === 0 ? ' active' : '');
    tab.dataset.svcId = svc.id;
    tab.innerHTML = `
      <div class="wwd-tab-ico">${svc.icon}</div>
      <div class="wwd-tab-name">${svc.name}</div>
      <div class="wwd-tab-num">0${i + 1}</div>`;
    tab.addEventListener('click', () => activateWWDTab(svc.id));
    tabsEl.appendChild(tab);
  });

  renderWWDPanel(SERVICES[0]);
}

function activateWWDTab(svcId) {
  const svc = SERVICES.find(s => s.id === svcId);
  if (!svc) return;
  document.querySelectorAll('.wwd-tab').forEach(t => {
    t.classList.toggle('active', t.dataset.svcId === svcId);
  });
  renderWWDPanel(svc);
  // scroll tab into view on mobile
  const activeTab = document.querySelector('.wwd-tab.active');
  if (activeTab) activeTab.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
}

function renderWWDPanel(svc) {
  const panel = document.getElementById('wwd-panel');
  if (!panel) return;

  const projChips = svc.projects.map(pid => {
    const pm = PROJECT_META[pid];
    if (!pm) return '';
    return `<div class="wwd-proj-chip" onclick="openM('${pid}')" role="button" tabindex="0" aria-label="View ${pm.label}">
      <span class="wwd-proj-chip-icon">${pm.icon}</span>
      <div>
        <div class="wwd-proj-chip-name">${pm.label}</div>
        <div class="wwd-proj-chip-cat">${pm.cat}</div>
      </div>
    </div>`;
  }).join('');

  const feats = svc.features.map(f => `<div class="wwd-feat">${f}</div>`).join('');

  panel.innerHTML = `
    <div class="wwd-panel-head">
      <div class="wwd-panel-ico">${svc.icon}</div>
      <div>
        <div class="wwd-panel-sub">${svc.sub}</div>
        <div class="wwd-panel-title">${svc.name}</div>
      </div>
    </div>
    <p class="wwd-panel-desc">${svc.desc}</p>
    <div class="wwd-features">${feats}</div>
    <div class="wwd-projects-h">Related Projects</div>
    <div class="wwd-proj-row">${projChips}</div>
    <a class="wwd-cta" href="#portfolio" onclick="selectService('${svc.id}');return false;">
      View All ${svc.name} Projects →
    </a>`;

  // re-observe new rv elements
  panel.querySelectorAll('.wwd-proj-chip').forEach(el => {
    el.addEventListener('keydown', e => { if (e.key === 'Enter') el.click(); });
  });
}

/* ── ADD PROJECT IDs TO PORTFOLIO CARDS ── */
(function tagProjectCards() {
  const idMap = {
    'grandvista':  'grandvista',
    'azurepalms':  'azurepalms',
    'royalcrest':  'royalcrest',
    'emeraldpark': 'emeraldpark',
    'metrocity':   'metrocity',
    'serenova':    'serenova'
  };
  document.querySelectorAll('.p-card').forEach(card => {
    // Detect by onclick attribute
    const oc = card.getAttribute('onclick') || '';
    const match = oc.match(/openM\('(\w+)'\)/);
    if (match && idMap[match[1]]) {
      card.dataset.projectId = match[1];
    }
  });
})();


/* ── MAGNETIC BUTTON EFFECT ── */
(function initMagnetic() {
  document.querySelectorAll('.btn-prime, .btn-ghost').forEach(btn => {
    btn.addEventListener('mousemove', e => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width  / 2)) * 0.25;
      const dy = (e.clientY - (r.top  + r.height / 2)) * 0.25;
      btn.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
})();


/* ── TILT EFFECT ON SERVICE CARDS ── */
(function initTilt() {
  document.querySelectorAll('.svc-card, .t-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width  - 0.5;
      const y = (e.clientY - r.top)  / r.height - 0.5;
      card.style.transform = `translateY(-7px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
})();


/* ── GLITTER TRAIL ON CURSOR ── */
(function initGlitter() {
  if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;
  const colors = ['#B5261E','#D4621A','#C89420','#D4A830'];
  document.addEventListener('mousemove', e => {
    if (Math.random() > 0.35) return; // sparse
    const p = document.createElement('div');
    p.style.cssText = `
      position:fixed;left:${e.clientX}px;top:${e.clientY}px;
      width:4px;height:4px;border-radius:50%;pointer-events:none;
      z-index:99990;transform:translate(-50%,-50%);
      background:${colors[Math.floor(Math.random()*colors.length)]};
      transition:all .6s ease;
    `;
    document.body.appendChild(p);
    setTimeout(() => {
      p.style.transform = `translate(${(Math.random()-0.5)*40}px, ${(Math.random()-0.5)*40-20}px) scale(0)`;
      p.style.opacity = '0';
    }, 30);
    setTimeout(() => p.remove(), 680);
  });
})();


/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  buildWWD();

  // Re-observe rv elements in new section
  const io = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('vis'); });
  }, { threshold: 0.05 });
  document.querySelectorAll('#what-we-do .rv').forEach(el => io.observe(el));
});
