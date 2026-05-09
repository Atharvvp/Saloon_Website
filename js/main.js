/* ============================================================
   LUXE SALON - main.js
   Fully dynamic rendering from SALON_DATA
   ============================================================ */

const D = window.SALON_DATA;

/* ── THEME ── */
const savedTheme = localStorage.getItem('luxe_theme') || 'light';
document.documentElement.setAttribute('data-theme', savedTheme);

function setThemeIcon(theme) {
  const el = document.getElementById('themeToggle');
  if (el) el.querySelector('.toggle-icon').textContent = theme === 'dark' ? '☀️' : '🌙';
}
setThemeIcon(savedTheme);

document.getElementById('themeToggle')?.addEventListener('click', () => {
  const cur = document.documentElement.getAttribute('data-theme');
  const next = cur === 'dark' ? 'light' : 'dark';
  document.documentElement.setAttribute('data-theme', next);
  localStorage.setItem('luxe_theme', next);
  setThemeIcon(next);
});

/* ── PAGE LOADER ── */
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('pageLoader');
    if (loader) { loader.style.opacity = '0'; setTimeout(() => loader.remove(), 500); }
  }, 900);
});

/* ── PROMO STRIP ── */
const promoEl = document.getElementById('promoStrip');
if (promoEl) promoEl.textContent = D.site.promoText;

/* ── NAV ── */
document.getElementById('navLogo').textContent = '';
document.getElementById('navLogo').innerHTML = D.site.logo.replace('.', '<span>.</span>');

const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');
hamburger?.addEventListener('click', () => navLinks.classList.toggle('open'));

window.addEventListener('scroll', () => {
  const nav = document.getElementById('mainNav');
  if (nav) nav.classList.toggle('scrolled', window.scrollY > 50);
});

document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const t = document.querySelector(link.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); navLinks.classList.remove('open'); }
  });
});

/* ── HERO ── */
document.getElementById('heroBadge').textContent = `${D.site.established} · ${D.site.tagline}`;
document.getElementById('heroSubtitle').textContent = D.hero?.subtitle || "Step into a world of luxury where every detail is crafted for your comfort.";

const heroStats = document.getElementById('heroStats');
heroStats.innerHTML = D.heroStats.map(s =>
  `<div class="stat-item">
    <span class="stat-num">${s.num}</span>
    <span class="stat-label">${s.label}</span>
  </div>`
).join('');

/* ── SERVICES ── */
let activeGender = 'all';

function renderServices(gender) {
  const grid = document.getElementById('servicesGrid');
  const filtered = gender === 'all' ? D.services : D.services.filter(s => s.gender === gender || s.gender === 'unisex');
  grid.innerHTML = filtered.map(svc => {
    const ts = D.timeSections[svc.timeSection];
    const genderBadge = svc.gender === 'men' ? '♂ Men' : svc.gender === 'women' ? '♀ Women' : '⚧ Unisex';
    const genderClass = svc.gender === 'men' ? 'badge-men' : svc.gender === 'women' ? 'badge-women' : 'badge-unisex';
    return `<div class="service-card fade-up" data-id="${svc.id}">
      <div class="service-media">
        <img src="${svc.image}" alt="${svc.name}" loading="lazy">
        ${svc.video ? `<video src="${svc.video}" muted loop playsinline></video>` : ''}
      </div>
      ${svc.badge ? `<div class="service-badge-top">${svc.badge}</div>` : ''}
      <div class="gender-tag ${genderClass}">${genderBadge}</div>
      <div class="service-info">
        <h3>${svc.name}</h3>
        <p>${svc.shortDesc}</p>
        <div class="service-time-tag">🕐 ${ts.label}: ${ts.range}</div>
        <div class="service-footer">
          <span class="service-price">₹${svc.price.toLocaleString('en-IN')}</span>
          <span class="service-dur">${svc.duration} min</span>
          <button class="btn-quick-book" data-id="${svc.id}">Book →</button>
        </div>
      </div>
    </div>`;
  }).join('');

  // Video hover
  grid.querySelectorAll('.service-card').forEach(card => {
    const video = card.querySelector('video');
    if (video) {
      card.addEventListener('mouseenter', () => video.play().catch(() => {}));
      card.addEventListener('mouseleave', () => { video.pause(); video.currentTime = 0; });
    }
    card.addEventListener('click', e => {
      if (!e.target.classList.contains('btn-quick-book')) openServiceModal(card.dataset.id);
    });
    card.querySelector('.btn-quick-book')?.addEventListener('click', e => {
      e.stopPropagation();
      selectServiceForBooking(card.dataset.id);
      document.getElementById('booking').scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Re-observe fade-up
  grid.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
}

document.getElementById('genderTabs').addEventListener('click', e => {
  const tab = e.target.closest('.gtab');
  if (!tab) return;
  document.querySelectorAll('.gtab').forEach(t => t.classList.remove('active'));
  tab.classList.add('active');
  activeGender = tab.dataset.gender;
  renderServices(activeGender);
});

/* ── SERVICE MODAL ── */
function openServiceModal(id) {
  const svc = D.services.find(s => s.id === id);
  if (!svc) return;
  const ts = D.timeSections[svc.timeSection];
  document.getElementById('serviceModalMedia').innerHTML = svc.video
    ? `<video src="${svc.video}" controls muted loop playsinline autoplay></video>`
    : `<img src="${svc.image}" alt="${svc.name}">`;
  document.getElementById('serviceModalBody').innerHTML = `
    <div class="modal-gender-tag">${svc.gender === 'men' ? '♂ Men' : svc.gender === 'women' ? '♀ Women' : '⚧ Unisex'}</div>
    <h3>${svc.name}</h3>
    <p>${svc.fullDesc}</p>
    <div class="modal-time-info">🕐 Recommended time: <strong>${ts.label} (${ts.range})</strong></div>
    <div class="modal-tags">
      <span>₹${svc.price.toLocaleString('en-IN')}</span>
      <span>${svc.duration} min</span>
    </div>
    <button class="btn btn-primary" onclick="selectServiceForBooking('${svc.id}'); closeModal('serviceModal'); document.getElementById('booking').scrollIntoView({behavior:'smooth'});">
      Book This Service
    </button>`;
  document.getElementById('serviceModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

document.getElementById('serviceModalClose')?.addEventListener('click', () => closeModal('serviceModal'));

/* ── BOOKING ── */
let selectedDate   = getTodayStr();
let selectedSlotId = null;
let selectedService = null;
let bookedSlots = {}; // { "date-slotId": true }

// Gender pills in booking
document.getElementById('bookGenderSelect').addEventListener('click', e => {
  const pill = e.target.closest('.gender-pill');
  if (!pill) return;
  document.querySelectorAll('.gender-pill').forEach(p => p.classList.remove('active'));
  pill.classList.add('active');
  populateServiceSelect(pill.dataset.g);
});

function populateServiceSelect(gender) {
  const sel = document.getElementById('bServiceSelect');
  const filtered = gender === 'all' ? D.services : D.services.filter(s => s.gender === gender || s.gender === 'unisex');
  sel.innerHTML = '<option value="">— Choose a Service —</option>' +
    filtered.map(s => `<option value="${s.id}">
      ${s.name} — ₹${s.price.toLocaleString('en-IN')} (${s.duration}min)
    </option>`).join('');
  selectedService = null;
  document.getElementById('serviceTimeHint').textContent = '';
  document.getElementById('formServiceDisplay').textContent = 'No service selected';
  renderSlots();
}

document.getElementById('bServiceSelect').addEventListener('change', e => {
  const svc = D.services.find(s => s.id === e.target.value);
  selectedService = svc || null;
  if (svc) {
    const ts = D.timeSections[svc.timeSection];
    document.getElementById('serviceTimeHint').innerHTML =
      `🕐 Recommended: <strong>${ts.label}</strong> — ${ts.range}`;
    document.getElementById('formServiceDisplay').innerHTML =
      `<strong>${svc.name}</strong> — ₹${svc.price.toLocaleString('en-IN')}`;
  } else {
    document.getElementById('serviceTimeHint').textContent = '';
    document.getElementById('formServiceDisplay').textContent = 'No service selected';
  }
  selectedSlotId = null;
  document.getElementById('selectedSlotDisplay').textContent = '';
  renderSlots();
});

function selectServiceForBooking(id) {
  const svc = D.services.find(s => s.id === id);
  if (!svc) return;
  selectedService = svc;

  // Set gender pill
  const gMap = { women: 'women', men: 'men', unisex: 'all' };
  const g = gMap[svc.gender] || 'all';
  document.querySelectorAll('.gender-pill').forEach(p => p.classList.toggle('active', p.dataset.g === g));
  populateServiceSelect(g);

  // Select in dropdown
  const sel = document.getElementById('bServiceSelect');
  sel.value = svc.id;
  sel.dispatchEvent(new Event('change'));
}

/* ── DATE PICKER ── */
function buildDatePicker() {
  const container = document.getElementById('datePicker');
  if (!container) return;
  container.innerHTML = '';
  const days = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
  for (let i = 0; i < 8; i++) {
    const d = new Date(); d.setDate(d.getDate() + i);
    const ds = d.toISOString().split('T')[0];
    const btn = document.createElement('button');
    btn.className = 'date-btn' + (ds === selectedDate ? ' active' : '');
    btn.innerHTML = `<span class="d-day">${days[d.getDay()]}</span><span class="d-num">${d.getDate()}</span><span class="d-mon">${d.toLocaleString('en-IN',{month:'short'})}</span>`;
    btn.addEventListener('click', () => {
      selectedDate = ds;
      document.querySelectorAll('.date-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      document.getElementById('bookingDate').value = ds;
      selectedSlotId = null;
      document.getElementById('selectedSlotDisplay').textContent = '';
      renderSlots();
    });
    container.appendChild(btn);
  }
}

/* ── SLOT RENDERING ── */
function renderSlots() {
  const grid = document.getElementById('slotsGrid');
  if (!selectedService) {
    grid.innerHTML = '<div class="slots-placeholder">Select a service above to see available slots</div>';
    return;
  }

  const ts = D.timeSections[selectedService.timeSection];
  const durationHours = selectedService.duration / 60;

  // Filter slots within the service's time window, ensuring enough time before window closes
  const validSlots = D.allSlots.filter(slot =>
    slot.hour >= ts.start && slot.hour + durationHours <= ts.end
  );

  // Simulate some booked slots (seeded by date + slot id)
  function isBooked(slot) {
    const key = `${selectedDate}-${slot.id}`;
    if (bookedSlots[key] !== undefined) return bookedSlots[key];
    // Pseudo-random from date+id
    const seed = slot.id + selectedDate.replace(/-/g,'') % 7;
    return seed % 4 === 0;
  }

  if (!validSlots.length) {
    grid.innerHTML = '<div class="slots-placeholder">No slots available for this time window</div>';
    return;
  }

  const sectionLabel = document.createElement('div');
  sectionLabel.className = 'slots-section-label';
  sectionLabel.innerHTML = `<span class="section-pill">${ts.label}</span> ${ts.range}`;

  grid.innerHTML = '';
  grid.appendChild(sectionLabel);

  validSlots.forEach(slot => {
    const booked = isBooked(slot);
    const btn = document.createElement('button');
    btn.className = 'slot-btn' + (booked ? ' booked' : '') + (selectedSlotId === slot.id ? ' selected' : '');
    btn.textContent = slot.label;
    btn.disabled = booked;
    if (!booked) {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.slot-btn').forEach(b => b.classList.remove('selected'));
        btn.classList.add('selected');
        selectedSlotId = slot.id;
        const display = document.getElementById('selectedSlotDisplay');
        display.innerHTML = `✓ <strong>${slot.label}</strong> on ${formatDate(selectedDate)}`;
        display.classList.add('visible');
      });
    }
    grid.appendChild(btn);
  });
}

/* ── BOOKING SUBMIT ── */
document.getElementById('bookingForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  if (!selectedService) { showToast('Please select a service.', 'error'); return; }
  if (!selectedSlotId)  { showToast('Please select a time slot.', 'error'); return; }

  const btn = document.getElementById('submitBtn');
  const orig = btn.innerHTML;
  btn.innerHTML = '<span class="spinner"></span> Confirming…';
  btn.disabled = true;

  const payload = {
    name:    document.getElementById('bName').value,
    phone:   document.getElementById('bPhone').value,
    email:   document.getElementById('bEmail').value,
    service: selectedService.id,
    slot_id: selectedSlotId,
    date:    selectedDate,
    notes:   document.getElementById('bNotes').value
  };

  try {
    const res  = await fetch('php/book.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const data = await res.json();
    if (data.success) {
      confirmBooking(payload);
    } else {
      showToast(data.error || 'Booking failed.', 'error');
    }
  } catch {
    // Demo mode
    confirmBooking(payload);
  }

  btn.innerHTML = orig;
  btn.disabled = false;
});

function confirmBooking(payload) {
  // Mark slot booked
  bookedSlots[`${selectedDate}-${selectedSlotId}`] = true;
  const slotLabel = D.allSlots.find(s => s.id === selectedSlotId)?.label || '';
  showToast(`Booking confirmed!\n${payload.name} · ${selectedService.name}\n${slotLabel} on ${formatDate(selectedDate)}`, 'success');
  document.getElementById('bookingForm').reset();
  document.getElementById('formServiceDisplay').textContent = 'No service selected';
  document.getElementById('serviceTimeHint').textContent = '';
  selectedSlotId = null;
  selectedService = null;
  document.getElementById('selectedSlotDisplay').classList.remove('visible');
  document.getElementById('selectedSlotDisplay').textContent = '';
  renderSlots();
}

/* ── PORTFOLIO ── */
const portfolioCategories = ['all', ...new Set(D.portfolio.map(p => p.category))];

function renderPortfolio(filter) {
  const grid = document.getElementById('portfolioGrid');
  const items = filter === 'all' ? D.portfolio : D.portfolio.filter(p => p.category === filter);
  grid.innerHTML = items.map(p => `
    <div class="portfolio-item fade-up" data-full="${p.full}" data-title="${p.title}">
      <img src="${p.image}" alt="${p.title}" loading="lazy">
      <div class="portfolio-overlay">
        <span class="p-title">${p.title}</span>
        <span class="p-icon">⊕</span>
      </div>
    </div>
  `).join('');

  grid.querySelectorAll('.portfolio-item').forEach(item => {
    observer.observe(item);
    item.addEventListener('click', () => {
      document.getElementById('portfolioModalContent').innerHTML =
        `<img src="${item.dataset.full}" alt="${item.dataset.title}" style="width:100%;border-radius:16px;max-height:85vh;object-fit:contain;">
         <p style="text-align:center;margin-top:1rem;font-family:'Playfair Display',serif;font-size:1.1rem;">${item.dataset.title}</p>`;
      document.getElementById('portfolioModal').classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });
}

const filtersEl = document.getElementById('portfolioFilters');
filtersEl.innerHTML = portfolioCategories.map((c, i) =>
  `<button class="filter-btn${i===0?' active':''}" data-filter="${c}">${c.charAt(0).toUpperCase()+c.slice(1)}</button>`
).join('');

filtersEl.addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderPortfolio(btn.dataset.filter);
});

document.getElementById('portfolioModalClose')?.addEventListener('click', () => closeModal('portfolioModal'));

/* ── ABOUT ── */
document.getElementById('aboutBadge').innerHTML = `
  <span class="badge-num">${D.about.badgeNum}</span>
  <span class="badge-text">${D.about.badgeText.replace('\n','<br>')}</span>`;

document.getElementById('aboutContent').innerHTML = `
  <div class="section-label">Our Story</div>
  <h2>${D.about.heading}</h2>
  ${D.about.paragraphs.map(p => `<p>${p}</p>`).join('')}
  <div class="about-stats">
    ${D.about.stats.map(s => `
      <div class="about-stat">
        <div class="about-stat-num">${s.num}</div>
        <div class="about-stat-label">${s.label}</div>
      </div>`).join('')}
  </div>`;

/* ── TEAM ── */
document.getElementById('teamGrid').innerHTML = D.team.map(m => `
  <div class="team-card fade-up">
    <div class="team-img-wrap">
      <img src="${m.image}" alt="${m.name}" loading="lazy">
      <div class="team-gender-dot team-${m.gender}"></div>
    </div>
    <div class="team-info">
      <h4>${m.name}</h4>
      <span class="team-role">${m.role}</span>
      <span class="team-spec">${m.speciality}</span>
    </div>
  </div>`).join('');

/* ── TESTIMONIALS ── */
let tIdx = 0;
const tTrack = document.getElementById('tTrack');
const tDots  = document.getElementById('tDots');

tTrack.innerHTML = D.testimonials.map(t => `
  <div class="testimonial-card">
    <div class="t-stars">${'★'.repeat(t.stars)}</div>
    <p class="t-text">"${t.text}"</p>
    <div class="t-author">
      <div class="t-avatar">${t.initial}</div>
      <div>
        <div class="t-name">${t.name}</div>
        <div class="t-service">${t.service}</div>
      </div>
    </div>
  </div>`).join('');

tDots.innerHTML = D.testimonials.map((_,i) =>
  `<span class="t-dot${i===0?' active':''}" data-i="${i}"></span>`).join('');

function slideTo(n) {
  const cards = tTrack.querySelectorAll('.testimonial-card');
  const perView = window.innerWidth < 768 ? 1 : window.innerWidth < 1024 ? 2 : 3;
  const max = Math.max(0, cards.length - perView);
  tIdx = Math.min(max, Math.max(0, n));
  const w = tTrack.querySelector('.testimonial-card')?.offsetWidth + 24 || 0;
  tTrack.style.transform = `translateX(-${tIdx * w}px)`;
  document.querySelectorAll('.t-dot').forEach((d,i) => d.classList.toggle('active', i === tIdx));
}

document.getElementById('tPrev')?.addEventListener('click', () => slideTo(tIdx - 1));
document.getElementById('tNext')?.addEventListener('click', () => slideTo(tIdx + 1));
tDots.addEventListener('click', e => { const d = e.target.closest('.t-dot'); if (d) slideTo(+d.dataset.i); });
setInterval(() => {
  const cards = tTrack.querySelectorAll('.testimonial-card');
  const perView = window.innerWidth < 768 ? 1 : 3;
  slideTo(tIdx >= cards.length - perView ? 0 : tIdx + 1);
}, 5000);

/* ── CTA BAND ── */
document.getElementById('ctaBand').innerHTML = `
  <div class="container" style="text-align:center;">
    <div class="section-label" style="color:var(--accent);">Ready to Transform?</div>
    <h2>Your Best Self Awaits</h2>
    <p>Join thousands of happy clients who trust ${D.site.name} for their beauty journey.</p>
    <a href="#booking" class="btn btn-accent">Book Your Appointment →</a>
  </div>`;

/* ── FOOTER ── */
document.getElementById('mainFooter').innerHTML = `
  <div class="footer-grid container">
    <div class="footer-brand">
      <a href="#" class="logo">${D.site.logo.replace('.', '<span>.</span>')}</a>
      <p>${D.site.description}</p>
      <div class="footer-social">
        <a href="${D.site.social.facebook}" class="soc-link">f</a>
        <a href="${D.site.social.instagram}" class="soc-link">in</a>
        <a href="${D.site.social.youtube}" class="soc-link">yt</a>
      </div>
    </div>
    <div class="footer-col">
      <h4>Services</h4>
      <ul>${D.footerLinks.services.map(s => `<li><a href="#booking">${s}</a></li>`).join('')}</ul>
    </div>
    <div class="footer-col">
      <h4>Quick Links</h4>
      <ul>${D.footerLinks.quickLinks.map(l => `<li><a href="${l.href}">${l.label}</a></li>`).join('')}</ul>
    </div>
    <div class="footer-col">
      <h4>Contact</h4>
      <ul>
        <li><a href="#">📍 ${D.site.address}</a></li>
        <li><a href="tel:${D.site.phone.replace(/\s/g,'')}">📞 ${D.site.phone}</a></li>
        <li><a href="mailto:${D.site.email}">✉ ${D.site.email}</a></li>
        <li>${D.site.hours.weekdays}</li>
        <li>${D.site.hours.sunday}</li>
      </ul>
    </div>
  </div>
  <div class="footer-bottom">
    <span>© ${new Date().getFullYear()} ${D.site.name} Salon & Spa. All rights reserved.</span>
    <span>Crafted with ♥ for beauty lovers</span>
  </div>`;

/* ── MODAL HELPERS ── */
function closeModal(id) {
  const m = document.getElementById(id);
  if (!m) return;
  m.classList.remove('open');
  document.body.style.overflow = '';
  m.querySelectorAll('video').forEach(v => { v.pause(); v.currentTime = 0; });
}

document.querySelectorAll('.modal-backdrop').forEach(m => {
  m.addEventListener('click', e => { if (e.target === m) closeModal(m.id); });
});

/* ── FADE OBSERVER ── */
const observer = new IntersectionObserver(entries => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      setTimeout(() => { entry.target.classList.add('visible'); observer.unobserve(entry.target); }, i * 80);
    }
  });
}, { threshold: 0.08 });

document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));

/* ── TOAST ── */
function showToast(msg, type = 'success') {
  const t = document.getElementById('toast');
  if (!t) return;
  const parts = msg.split('\n');
  t.className = `toast ${type} show`;
  t.innerHTML = `<div class="toast-title">${type === 'success' ? '✓ ' : '⚠ '}${parts[0]}</div>
    ${parts.slice(1).map(p => `<div class="toast-sub">${p}</div>`).join('')}`;
  setTimeout(() => t.classList.remove('show'), 4500);
}

/* ── HELPERS ── */
function getTodayStr() { return new Date().toISOString().split('T')[0]; }
function formatDate(str) {
  return new Date(str).toLocaleDateString('en-IN', { weekday: 'short', month: 'short', day: 'numeric' });
}

/* ── INIT ── */
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('siteTitle').textContent = `${D.site.name} — ${D.site.tagline}`;
  renderServices('all');
  populateServiceSelect('all');
  buildDatePicker();
  document.getElementById('bookingDate').value = selectedDate;
  renderPortfolio('all');
  // observe existing fade-up elements
  document.querySelectorAll('.fade-up').forEach(el => observer.observe(el));
});
