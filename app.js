(() => {
  const ISSUES = [
    {
      vol: 'VOL. 117',
      date: 'Weekly Digital Edition',
      headline: '내집장만 & Regional Housing Update',
      sub: 'Featured Issue · Full 24-Page Digital Paper',
      accent: '#C81E2B',
      bg: '#FFF8F6'
    },
    {
      vol: 'VOL. 116',
      date: 'Prior Weekly Edition',
      headline: 'Northern VA & MD Community Guide',
      sub: 'Business Directory · Local Market Columns',
      accent: '#10243E',
      bg: '#F4F7FB'
    },
    {
      vol: 'VOL. 115',
      date: 'Archive Edition',
      headline: 'Korean-American Home & Finance Special',
      sub: 'Mortgage Checklist · Small Business Tax Notes',
      accent: '#0F766E',
      bg: '#F2FBF9'
    },
    {
      vol: 'VOL. 114',
      date: 'Archive Edition',
      headline: 'Seasonal Remodeling & Living Guide',
      sub: 'Interior Columns · Local Contractor Listings',
      accent: '#9A3412',
      bg: '#FFF9F2'
    },
    {
      vol: 'VOL. 113',
      date: 'Archive Edition',
      headline: 'Local Business Spotlight & Classifieds',
      sub: 'Member Profiles · Community Events',
      accent: '#1D4ED8',
      bg: '#F4F7FF'
    }
  ];

  const COLUMNS = [
    {
      cat: 'market',
      catLabel: 'Market & Housing / 부동산',
      title: 'Column Slot 1: Regional Market Trends & Buyer Checklist',
      excerpt: 'Structured Gutenberg article slot ready for your weekly Korean/English housing commentary—zero automated filler or AgentFire IDX map.',
      meta: 'Editorial Column · Ready for Your Draft'
    },
    {
      cat: 'business',
      catLabel: 'Business & Tax / 비즈니스',
      title: 'Column Slot 2: Small Business & Tax Filing Notes',
      excerpt: 'Clean two-column digest format supporting embedded charts, PDF handouts, and bilingual Korean-English headlines.',
      meta: 'Editorial Column · Ready for Your Draft'
    },
    {
      cat: 'community',
      catLabel: 'Community / 지역 소식',
      title: 'Column Slot 3: Local Community & Events Bulletin',
      excerpt: 'Publish weekly notices, member spotlights, and regional announcements directly from your WordPress Dashboard.',
      meta: 'Editorial Column · Ready for Your Draft'
    },
    {
      cat: 'market',
      catLabel: 'Market & Housing / 인테리어',
      title: 'Column Slot 4: Home Maintenance & Renovation Guide',
      excerpt: 'Responsive card layout displays crisp typography on desktop, tablet, and mobile without bloated third-party scripts.',
      meta: 'Editorial Column · Ready for Your Draft'
    }
  ];

  let slideOffset = 0;
  let activeIssueIdx = 0;
  let activeCat = 'all';
  let autoPlayTimer = null;
  let regFiles = [];
  let readerPage = 1;

  const $ = (id) => document.getElementById(id);

  function showToast(msg) {
    const el = $('toast');
    el.textContent = msg;
    el.classList.add('show');
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => el.classList.remove('show'), 3200);
  }

  function switchView(name) {
    document.querySelectorAll('.nav-btn').forEach((b) => {
      const on = b.dataset.view === name;
      b.classList.toggle('active', on);
      b.setAttribute('aria-selected', String(on));
    });
    document.querySelectorAll('.view').forEach((v) => v.classList.toggle('active', v.id === `view-${name}`));
  }

  function buildCoverSvg(issue) {
    return `
      <svg viewBox="0 0 260 320" xmlns="http://www.w3.org/2000/svg">
        <rect width="260" height="320" fill="${issue.bg}"/>
        <rect x="0" y="0" width="260" height="58" fill="#10243E"/>
        <text x="16" y="25" fill="#FDE68A" font-family="Inter,sans-serif" font-weight="800" font-size="11" letter-spacing="1.2">TECHPULSE KOREA</text>
        <text x="16" y="45" fill="#FFFFFF" font-family="Noto Sans KR,Inter,sans-serif" font-weight="800" font-size="17">내집장만 ${issue.vol}</text>
        <rect x="192" y="14" width="54" height="22" rx="4" fill="${issue.accent}"/>
        <text x="219" y="29" text-anchor="middle" fill="#FFFFFF" font-family="Inter,sans-serif" font-weight="700" font-size="10.5">DIGITAL</text>

        <rect x="16" y="72" width="228" height="92" rx="6" fill="#FFFFFF" stroke="#DCE2EB"/>
        <rect x="26" y="84" width="130" height="10" rx="2" fill="${issue.accent}"/>
        <rect x="26" y="102" width="206" height="8" rx="2" fill="#CBD5E1"/>
        <rect x="26" y="116" width="184" height="8" rx="2" fill="#E2E8F0"/>
        <rect x="26" y="132" width="96" height="20" rx="4" fill="#10243E"/>
        <text x="74" y="146" text-anchor="middle" fill="#FFFFFF" font-family="Inter,sans-serif" font-weight="700" font-size="9.5">MAIN FEATURE</text>

        <rect x="16" y="176" width="108" height="94" rx="6" fill="#FFFFFF" stroke="#DCE2EB"/>
        <rect x="24" y="186" width="92" height="44" rx="4" fill="#E2E8F0"/>
        <rect x="24" y="238" width="84" height="7" rx="2" fill="#94A3B8"/>
        <rect x="24" y="251" width="68" height="7" rx="2" fill="#CBD5E1"/>

        <rect x="136" y="176" width="108" height="94" rx="6" fill="#FFFFFF" stroke="#DCE2EB"/>
        <rect x="144" y="186" width="92" height="8" rx="2" fill="#10243E"/>
        <rect x="144" y="201" width="86" height="7" rx="2" fill="#CBD5E1"/>
        <rect x="144" y="214" width="76" height="7" rx="2" fill="#CBD5E1"/>
        <rect x="144" y="227" width="82" height="7" rx="2" fill="#CBD5E1"/>
        <rect x="144" y="242" width="92" height="18" rx="4" fill="#FEF2F2" stroke="${issue.accent}"/>

        <text x="16" y="294" fill="#10243E" font-family="Noto Sans KR,Inter,sans-serif" font-weight="700" font-size="11.5">${issue.headline}</text>
        <text x="16" y="310" fill="#64748B" font-family="Inter,sans-serif" font-size="10">${issue.date}</text>
      </svg>
    `;
  }

  function renderSlideshow() {
    const visible = [];
    for (let i = 0; i < 4; i++) {
      visible.push({ idx: (slideOffset + i) % ISSUES.length, issue: ISSUES[(slideOffset + i) % ISSUES.length] });
    }
    $('slidesTrack').innerHTML = visible
      .map(({ idx, issue }) => `
        <div class="issue-card ${idx === activeIssueIdx ? 'active' : ''}" data-issue="${idx}">
          <div class="issue-cover">${buildCoverSvg(issue)}</div>
          <div class="issue-meta">
            <span class="issue-vol">${issue.vol}</span>
            <span class="issue-date">${issue.date}</span>
          </div>
          <button type="button" class="issue-open-btn" data-open-reader="${idx}">Read Digital Issue &rarr;</button>
        </div>
      `)
      .join('');

    $('slideDots').innerHTML = ISSUES
      .map((_, i) => `<button type="button" class="dot-btn ${i === slideOffset ? 'active' : ''}" data-dot="${i}" aria-label="Slide ${i + 1}"></button>`)
      .join('');

    const cur = ISSUES[activeIssueIdx];
    $('activeIssueInfo').innerHTML = `Selected Issue: <strong>${cur.vol}</strong> &mdash; ${cur.headline}`;

    document.querySelectorAll('.issue-card').forEach((card) => {
      card.addEventListener('click', (e) => {
        const idx = Number(card.dataset.issue);
        activeIssueIdx = idx;
        if (e.target.closest('[data-open-reader]')) {
          openReaderModal(idx);
        } else {
          renderSlideshow();
        }
      });
    });

    document.querySelectorAll('.dot-btn').forEach((d) => {
      d.addEventListener('click', () => {
        slideOffset = Number(d.dataset.dot);
        activeIssueIdx = slideOffset;
        renderSlideshow();
      });
    });

    $('issueArchiveList').innerHTML = ISSUES
      .map((iss, idx) => `
        <li class="archive-item" data-arch="${idx}">
          <span><strong>${iss.vol}</strong> &middot; ${iss.date}</span>
          <span style="color:#C81E2B;font-weight:700;">Open &rsaquo;</span>
        </li>
      `)
      .join('');
    document.querySelectorAll('.archive-item').forEach((li) => {
      li.addEventListener('click', () => openReaderModal(Number(li.dataset.arch)));
    });
  }

  function renderColumns() {
    const filtered = activeCat === 'all' ? COLUMNS : COLUMNS.filter((c) => c.cat === activeCat);
    $('columnsGrid').innerHTML = filtered
      .map((c) => `
        <article class="article-card">
          <div>
            <span class="article-cat">${c.catLabel}</span>
            <h3>${c.title}</h3>
            <p>${c.excerpt}</p>
          </div>
          <div class="article-foot">
            <span>${c.meta}</span>
            <strong style="color:#10243E;">WordPress Post Slot &rarr;</strong>
          </div>
        </article>
      `)
      .join('');
  }

  function openReaderModal(idx) {
    activeIssueIdx = idx;
    const iss = ISSUES[idx];
    $('readerTitle').textContent = `TechPulse Korea · 내집장만 ${iss.vol} — Digital Paper Spread`;
    readerPage = 1;
    renderSpreadPages(iss);
    $('readerModal').classList.remove('hidden');
  }

  function renderSpreadPages(iss) {
    const pLeft = readerPage * 2 - 1;
    const pRight = readerPage * 2;
    $('readerPageLabel').textContent = `Pages ${pLeft}–${pRight} / 24`;
    $('readerSpread').innerHTML = `
      <div class="spread-page">
        <span class="eyebrow">PAGE ${pLeft} &middot; ${iss.vol}</span>
        <h3 style="margin:4px 0 8px 0;color:#10243E;">${iss.headline}</h3>
        <p class="muted-sm" style="margin-bottom:14px;">${iss.sub}. Crisp embedded PDF spread viewer right inside your WordPress homepage—no external popup required.</p>
        <div style="height:220px;border-radius:8px;background:#F8FAFC;border:1px solid #DCE2EB;padding:16px;display:flex;flex-direction:column;justify-content:space-between;">
          <div style="font-weight:800;color:#C81E2B;font-size:15px;">내집장만 특집 기사 레이아웃 (${iss.vol})</div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
            <div style="background:#fff;border:1px solid #E2E8F0;padding:12px;border-radius:6px;font-size:12px;color:#475569;">Left column: Real Korean/English editorial story uploaded weekly from your WP Dashboard.</div>
            <div style="background:#fff;border:1px solid #E2E8F0;padding:12px;border-radius:6px;font-size:12px;color:#475569;">Right column: Print advertiser blocks &amp; regional guide directory.</div>
          </div>
        </div>
      </div>
      <div class="spread-page">
        <span class="eyebrow">PAGE ${pRight} &middot; DIRECTORY &amp; COLUMNS</span>
        <h3 style="margin:4px 0 8px 0;color:#10243E;">Korean-American Community &amp; Business Pages</h3>
        <p class="muted-sm" style="margin-bottom:14px;">Built with Real3D FlipBook / PDF Embedder on DreamHost so readers flip weekly papers smoothly on desktop and mobile.</p>
        <div style="background:#10243E;color:#fff;border-radius:8px;padding:16px;font-size:12.5px;line-height:1.6;">
          <strong style="color:#FDE68A;">Easy Weekly Upload:</strong><br/>
          Upload next week&rsquo;s PDF in WP Admin &rarr; both the Cover Slideshow and Page Reader update automatically.
        </div>
      </div>
    `;
  }

  // Registration form + Email preview
  function renderRegEmail(sent = false) {
    const company = $('regCompany').value.trim() || 'Seoul Realty & Homes LLC';
    const name = $('regName').value.trim() || 'Minjun Kim';
    const email = $('regEmail').value.trim() || 'minjun@seoulrealty.com';
    const phone = $('regPhone').value.trim() || '(703) 555-0194';
    const notes = $('regNotes').value.trim() || 'Weekly newspaper print ad & directory packet';
    const filesText = regFiles.length ? regFiles.map((f) => `${f.name} (${f.size})`).join(', ') : 'No file attached yet';

    const pill = $('regEmailStatus');
    pill.textContent = sent ? 'Email Notification Dispatched!' : 'Live Admin Email Preview';
    pill.classList.toggle('sent', sent);

    $('regEmailBody').innerHTML = `
      <div><strong>To:</strong> admin@techpulsekorea.com</div>
      <div><strong>From:</strong> wordpress@techpulsekorea.com (DreamHost SMTP)</div>
      <div><strong>Subject:</strong> [New Registration] ${escapeHtml(company)} — ${escapeHtml(name)}</div>
      <hr style="border:none;border-top:1px solid #DCE2EB;margin:10px 0;"/>
      <div><strong>Company Name:</strong> ${escapeHtml(company)}</div>
      <div><strong>Individual Name:</strong> ${escapeHtml(name)}</div>
      <div><strong>Email:</strong> ${escapeHtml(email)}</div>
      <div><strong>Phone:</strong> ${escapeHtml(phone)}</div>
      <div><strong>Notes:</strong> ${escapeHtml(notes)}</div>
      <div><strong>Uploaded Files:</strong> ${escapeHtml(filesText)}</div>
    `;
  }

  function renderSubEmail(sent = false) {
    const company = $('subCompany').value.trim() || 'K-Town Mortgage Group';
    const name = $('subName').value.trim() || 'Jisoo Park';
    const email = $('subEmail').value.trim() || 'jisoo@ktownmortgage.com';
    const format = $('subFormat').value;
    const addr = $('subAddress').value.trim() || '8100 Innovation Pkwy, McLean, VA 22102';

    const pill = $('subEmailStatus');
    pill.textContent = sent ? 'Subscription Email Dispatched!' : 'Live Admin Email Preview';
    pill.classList.toggle('sent', sent);

    $('subEmailBody').innerHTML = `
      <div><strong>To:</strong> admin@techpulsekorea.com</div>
      <div><strong>From:</strong> wordpress@techpulsekorea.com (DreamHost SMTP)</div>
      <div><strong>Subject:</strong> [Paper Subscription] ${escapeHtml(company)} — ${escapeHtml(name)}</div>
      <hr style="border:none;border-top:1px solid #DCE2EB;margin:10px 0;"/>
      <div><strong>Company Name:</strong> ${escapeHtml(company)}</div>
      <div><strong>Individual Name:</strong> ${escapeHtml(name)}</div>
      <div><strong>Email:</strong> ${escapeHtml(email)}</div>
      <div><strong>Subscription Plan:</strong> ${escapeHtml(format)}</div>
      <div><strong>Mailing Address:</strong> ${escapeHtml(addr)}</div>
    `;
  }

  function renderRegChips() {
    $('regFileList').innerHTML = regFiles
      .map((f) => `<span class="file-chip">&#10003; ${escapeHtml(f.name)} (${escapeHtml(f.size)})</span>`)
      .join('');
  }

  function escapeHtml(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  // Event Bindings
  document.querySelectorAll('.nav-btn').forEach((b) => {
    b.addEventListener('click', () => switchView(b.dataset.view));
  });
  document.querySelectorAll('[data-jump]').forEach((b) => {
    b.addEventListener('click', () => switchView(b.dataset.jump));
  });

  $('prevSlideBtn').addEventListener('click', () => {
    slideOffset = (slideOffset - 1 + ISSUES.length) % ISSUES.length;
    activeIssueIdx = slideOffset;
    renderSlideshow();
  });
  $('nextSlideBtn').addEventListener('click', () => {
    slideOffset = (slideOffset + 1) % ISSUES.length;
    activeIssueIdx = slideOffset;
    renderSlideshow();
  });
  $('autoPlayBtn').addEventListener('click', () => {
    if (autoPlayTimer) {
      clearInterval(autoPlayTimer);
      autoPlayTimer = null;
      $('autoPlayBtn').textContent = 'Auto-Play: Off';
      $('autoPlayBtn').setAttribute('aria-pressed', 'false');
    } else {
      $('autoPlayBtn').textContent = 'Auto-Play: On';
      $('autoPlayBtn').setAttribute('aria-pressed', 'true');
      autoPlayTimer = setInterval(() => {
        slideOffset = (slideOffset + 1) % ISSUES.length;
        activeIssueIdx = slideOffset;
        renderSlideshow();
      }, 2800);
    }
  });

  document.querySelectorAll('.cat-pill').forEach((p) => {
    p.addEventListener('click', () => {
      activeCat = p.dataset.cat;
      document.querySelectorAll('.cat-pill').forEach((x) => x.classList.toggle('active', x === p));
      renderColumns();
    });
  });

  $('readerCloseBtn').addEventListener('click', () => $('readerModal').classList.add('hidden'));
  $('readerPrevBtn').addEventListener('click', () => {
    readerPage = Math.max(1, readerPage - 1);
    renderSpreadPages(ISSUES[activeIssueIdx]);
  });
  $('readerNextBtn').addEventListener('click', () => {
    readerPage = Math.min(12, readerPage + 1);
    renderSpreadPages(ISSUES[activeIssueIdx]);
  });

  $('regFilesInput').addEventListener('change', (e) => {
    regFiles = Array.from(e.target.files || []).map((f) => ({
      name: f.name,
      size: `${(f.size / (1024 * 1024)).toFixed(2)} MB`
    }));
    renderRegChips();
    renderRegEmail(false);
  });

  $('loadSampleFilesBtn').addEventListener('click', () => {
    regFiles = [
      { name: 'Company_Ad_Artwork_2027.pdf', size: '3.20 MB' },
      { name: 'Business_Registration_Cert.jpg', size: '1.15 MB' }
    ];
    renderRegChips();
    renderRegEmail(false);
    showToast('Sample files attached & validated!');
  });

  ['regCompany', 'regName', 'regEmail', 'regPhone', 'regNotes'].forEach((id) => {
    $(id).addEventListener('input', () => renderRegEmail(false));
  });
  ['subCompany', 'subName', 'subEmail', 'subFormat', 'subAddress'].forEach((id) => {
    $(id).addEventListener('input', () => renderSubEmail(false));
  });

  $('registerForm').addEventListener('submit', (e) => {
    e.preventDefault();
    renderRegEmail(true);
    showToast('Registration submitted! Admin email alert sent.');
  });

  $('subscribeForm').addEventListener('submit', (e) => {
    e.preventDefault();
    renderSubEmail(true);
    showToast('Subscription confirmed! Admin email alert sent.');
  });

  // Init + Query Params for Automated Capture
  const params = new URLSearchParams(window.location.search);
  if (params.get('capture') === '1') {
    document.body.classList.add('capture-mode');
  }
  if (params.has('slide')) {
    slideOffset = Math.max(0, Math.min(ISSUES.length - 1, parseInt(params.get('slide'), 10) || 0));
    activeIssueIdx = slideOffset;
  }

  renderSlideshow();
  renderColumns();

  if (params.get('filled') === '1') {
    $('regCompany').value = 'Seoul Realty & Homes LLC';
    $('regName').value = 'Minjun Kim';
    $('regEmail').value = 'minjun@seoulrealty.com';
    $('regPhone').value = '(703) 555-0194';
    $('regNotes').value = 'Weekly newspaper ad + directory document upload';
    regFiles = [
      { name: 'Company_Ad_Artwork_2027.pdf', size: '3.20 MB' },
      { name: 'Business_Registration_Cert.jpg', size: '1.15 MB' }
    ];
    renderRegChips();
    renderRegEmail(true);

    $('subCompany').value = 'K-Town Mortgage Group';
    $('subName').value = 'Jisoo Park';
    $('subEmail').value = 'jisoo@ktownmortgage.com';
    $('subAddress').value = '8100 Innovation Pkwy, McLean, VA 22102';
    renderSubEmail(true);
  } else {
    renderRegEmail(false);
    renderSubEmail(false);
  }

  const viewParam = params.get('view');
  if (viewParam && ['home', 'register', 'subscribe', 'guides'].includes(viewParam)) {
    switchView(viewParam);
  }
  if (params.get('reader') === '1') {
    openReaderModal(activeIssueIdx);
  }
})();
