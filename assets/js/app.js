(() => {
  const WHATSAPP = '94762041031';
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const store = {
    get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
    set(key, value) { localStorage.setItem(key, JSON.stringify(value)); }
  };
  const keys = {
    craftUsers: 'ec_craft_users_v2',
    hubUsers: 'ec_hub_users_v2',
    craftVideos: 'ec_craft_videos_v2',
    hubVideos: 'ec_hub_videos_v2',
    jobs: 'ec_micro_jobs_v2',
    craftReq: 'ec_craft_video_requests_v2',
    hubReq: 'ec_hub_lifetime_requests_v2',
    craftSession: 'ec_craft_session_v2',
    hubSession: 'ec_hub_session_v2',
    contact: 'ec_contact_messages_v2'
  };

  const defaults = {
    craftVideos: [
      { id: 'cv-1', title: 'Data Entry ආරම්භක මාර්ගෝපදේශය', desc: 'online data entry වැඩ හඳුනා ගැනීම, අවශ්‍ය skills සහ වැරදි offers හඳුනාගැනීම.', price: 'LKR 1,500', level: 'ආරම්භක' },
      { id: 'cv-2', title: 'AI Content Creation මූලික දැනුම', desc: 'AI tools භාවිතයෙන් content ideas, captions සහ posts සකස් කරන professional workflow එක.', price: 'LKR 2,000', level: 'මූලික' },
      { id: 'cv-3', title: 'Freelancing ආරම්භක පාඩම', desc: 'profile, gig idea, proposal සහ client communication පිළිබඳ සරල මාර්ගෝපදේශය.', price: 'LKR 2,500', level: 'මූලික' },
      { id: 'cv-4', title: 'Social Media Page Management', desc: 'business page එකක් plan කිරීම, content calendar සහ customer replies සකස් කිරීම.', price: 'LKR 1,800', level: 'මූලික' },
      { id: 'cv-5', title: 'Website Business Starter Guide', desc: 'website සේවාවක් business එකක් ලෙස offer කිරීමට අවශ්‍ය ideas සහ package planning.', price: 'LKR 2,800', level: 'මධ්‍යම' },
      { id: 'cv-6', title: 'Digital Marketing මූලික දැනුම', desc: 'audience, content, simple ads ideas සහ reporting basics ගැන සරල පැහැදිලි කිරීම.', price: 'LKR 2,200', level: 'මූලික' }
    ],
    hubVideos: [
      { id: 'hv-1', title: 'Earn Money ආරම්භක මාර්ග සිතියම', desc: 'lifetime member කෙනෙක් ලෙස ඉගෙනීම plan කිරීම සහ weekly routine එක.', level: 'Earn Money සාමාජික' },
      { id: 'hv-2', title: 'කුඩා වැඩ සොයාගන්නා ආකාරය', desc: 'කුඩා වැඩ හඳුනා ගැනීම, skill matching සහ safe communication tips.', level: 'Earn Money සාමාජික' },
      { id: 'hv-3', title: 'Client Reply Template සහ Work Delivery', desc: 'client message එකට professional ලෙස reply කිරීම සහ delivery checklist.', level: 'Earn Money සාමාජික' }
    ],
    jobs: [
      { id: 'job-1', title: 'Product Data Typing Practice', desc: 'නිෂ්පාදන නම, මිල, category වැනි දත්ත table එකකට ඇතුළත් කිරීම.', pay: 'අභ්‍යාසය / LKR XXXX', skill: 'Typing' },
      { id: 'job-2', title: 'Sinhala Caption Ideas', desc: 'කුඩා ව්‍යාපාරයක් සඳහා social media captions 10ක් සකස් කිරීම.', pay: 'අභ්‍යාසය / LKR XXXX', skill: 'Content' },
      { id: 'job-3', title: 'Simple Canva Poster Plan', desc: 'offer poster එකක් සඳහා text, layout සහ color plan එක සකස් කිරීම.', pay: 'අභ්‍යාසය / LKR XXXX', skill: 'Design' },
      { id: 'job-4', title: 'Customer Reply Sheet', desc: 'WhatsApp customer questions 10කට polite reply set එකක් ලියීම.', pay: 'අභ්‍යාසය / LKR XXXX', skill: 'Support' }
    ]
  };

  function initData() {
    if (!localStorage.getItem(keys.craftVideos)) store.set(keys.craftVideos, defaults.craftVideos);
    if (!localStorage.getItem(keys.hubVideos)) store.set(keys.hubVideos, defaults.hubVideos);
    if (!localStorage.getItem(keys.jobs)) store.set(keys.jobs, defaults.jobs);
    if (!localStorage.getItem(keys.craftUsers)) store.set(keys.craftUsers, []);
    if (!localStorage.getItem(keys.hubUsers)) store.set(keys.hubUsers, []);
    if (!localStorage.getItem(keys.craftReq)) store.set(keys.craftReq, []);
    if (!localStorage.getItem(keys.hubReq)) store.set(keys.hubReq, []);
  }

  function safe(value) { return String(value ?? '').replace(/[<>]/g, ''); }
  function openWA(text) { window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener'); }
  function getCurrentCraftUser() {
    const email = store.get(keys.craftSession, null);
    return store.get(keys.craftUsers, []).find(u => u.email === email) || null;
  }
  function getCurrentHubUser() {
    const email = store.get(keys.hubSession, null);
    return store.get(keys.hubUsers, []).find(u => u.email === email) || null;
  }

  function setupNav() {
    const btn = $('#menuBtn'), links = $('#navLinks');
    if (!btn || !links) return;
    btn.addEventListener('click', () => {
      const active = links.classList.toggle('active');
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-expanded', String(active));
    });
    $$('#navLinks a').forEach(a => a.addEventListener('click', () => { links.classList.remove('active'); btn.classList.remove('active'); }));
  }

  function setupAuthTabs() {
    $$('.auth-card').forEach(card => {
      $$('.auth-tab', card).forEach(tab => {
        tab.addEventListener('click', () => {
          $$('.auth-tab', card).forEach(t => t.classList.remove('active'));
          $$('.auth-form', card).forEach(f => f.classList.remove('active'));
          tab.classList.add('active');
          const id = tab.dataset.authTab;
          if (id === 'craft-login') $('#craftLoginForm').classList.add('active');
          if (id === 'craft-register') $('#craftRegisterForm').classList.add('active');
          if (id === 'hub-login') $('#hubLoginForm').classList.add('active');
          if (id === 'hub-register') $('#hubRegisterForm').classList.add('active');
        });
      });
    });
  }

  function registerUser(type, name, email, password) {
    const key = type === 'craft' ? keys.craftUsers : keys.hubUsers;
    const users = store.get(key, []);
    if (users.some(u => u.email.toLowerCase() === email.toLowerCase())) return { ok: false, msg: 'මෙම ඊමේල් ලිපිනයෙන් ගිණුමක් දැනටමත් ඇත.' };
    users.push({ id: `${type}-${Date.now()}`, name: safe(name), email: safe(email).toLowerCase(), password, createdAt: new Date().toLocaleString('si-LK') });
    store.set(key, users);
    store.set(type === 'craft' ? keys.craftSession : keys.hubSession, email.toLowerCase());
    return { ok: true, msg: 'ලියාපදිංචිය සාර්ථකයි.' };
  }

  function loginUser(type, email, password) {
    const key = type === 'craft' ? keys.craftUsers : keys.hubUsers;
    const users = store.get(key, []);
    const user = users.find(u => u.email === email.toLowerCase() && u.password === password);
    if (!user) return { ok: false, msg: 'ඊමේල් ලිපිනය හෝ මුරපදය වැරදියි.' };
    store.set(type === 'craft' ? keys.craftSession : keys.hubSession, user.email);
    return { ok: true, msg: 'පිවිසීම සාර්ථකයි.' };
  }

  function setupForms() {
    $('#craftRegisterForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const res = registerUser('craft', $('#craftRegName').value, $('#craftRegEmail').value, $('#craftRegPassword').value);
      $('#craftAuthMessage').textContent = res.msg;
      renderCraftDashboard();
    });
    $('#craftLoginForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const res = loginUser('craft', $('#craftLoginEmail').value, $('#craftLoginPassword').value);
      $('#craftAuthMessage').textContent = res.msg;
      renderCraftDashboard();
    });
    $('#hubRegisterForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const res = registerUser('hub', $('#hubRegName').value, $('#hubRegEmail').value, $('#hubRegPassword').value);
      $('#hubAuthMessage').textContent = res.msg;
      renderHubDashboard();
    });
    $('#hubLoginForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const res = loginUser('hub', $('#hubLoginEmail').value, $('#hubLoginPassword').value);
      $('#hubAuthMessage').textContent = res.msg;
      renderHubDashboard();
    });
    $('#craftLogout')?.addEventListener('click', () => { localStorage.removeItem(keys.craftSession); renderCraftDashboard(); });
    $('#hubLogout')?.addEventListener('click', () => { localStorage.removeItem(keys.hubSession); renderHubDashboard(); });
    $('#contactForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const data = store.get(keys.contact, []);
      const form = e.currentTarget;
      data.push({ id: Date.now(), name: form[0].value, email: form[1].value, subject: form[2].value, message: form[3].value, date: new Date().toLocaleString('si-LK') });
      store.set(keys.contact, data);
      $('#contactMsg').textContent = 'පණිවිඩය demo ලෙස browser එකේ සුරක්ෂිත විය.';
      form.reset();
    });
  }

  function videoStatus(videoId, email) {
    const req = store.get(keys.craftReq, []).find(r => r.videoId === videoId && r.email === email);
    return req?.status || null;
  }

  function requestCraftVideo(videoId) {
    const user = getCurrentCraftUser();
    if (!user) { document.querySelector('#earn-craft').scrollIntoView({ behavior: 'smooth' }); $('#craftAuthMessage').textContent = 'පළමුව Earn Craft ගිණුමට පිවිසෙන්න.'; return; }
    const requests = store.get(keys.craftReq, []);
    if (requests.some(r => r.videoId === videoId && r.email === user.email)) { renderCraftDashboard(); return; }
    const video = store.get(keys.craftVideos, []).find(v => v.id === videoId);
    requests.push({ id: `cr-${Date.now()}`, videoId, videoTitle: video.title, name: user.name, email: user.email, status: 'pending', date: new Date().toLocaleString('si-LK') });
    store.set(keys.craftReq, requests);
    openWA(`ආයුබෝවන්, මට Earn Craft වීඩියෝ ප්‍රවේශය ඉල්ලීමට අවශ්‍යයි.\n\nනම: ${user.name}\nඊමේල්: ${user.email}\nවීඩියෝව: ${video.title}\nමිල: ${video.price}\nඉල්ලීම: පාලක අනුමැතිය ලබා දෙන්න.`);
    renderCraftDashboard();
  }

  function renderCraftDashboard() {
    const user = getCurrentCraftUser();
    const dash = $('#craftDashboard');
    const grid = $('#craftVideoGrid');
    if (!dash || !grid) return;
    dash.classList.toggle('active', !!user);
    if (!user) return;
    $('#craftWelcome').textContent = `${user.name} සඳහා වීඩියෝ ප්‍රවේශය`;
    const videos = store.get(keys.craftVideos, []);
    grid.innerHTML = videos.map(v => {
      const st = videoStatus(v.id, user.email);
      const statusPill = st === 'approved' ? '<span class="pill approved">අනුමතයි</span>' : st === 'pending' ? '<span class="pill pending">බලාපොරොත්තුවෙන්</span>' : st === 'rejected' ? '<span class="pill rejected">ප්‍රතික්ෂේපයි</span>' : '<span class="pill">Locked</span>';
      const button = st === 'approved' ? '<button class="btn secondary full" disabled>ප්‍රවේශය ලැබී ඇත</button>' : st === 'pending' ? '<button class="btn secondary full" disabled>ඉල්ලීම යවා ඇත</button>' : `<button class="btn primary full" data-request-video="${v.id}">ප්‍රවේශය ඉල්ලන්න</button>`;
      return `<article class="video-card"><div class="video-thumb"><span>${st === 'approved' ? '▶️' : '🔒'}</span><b>${safe(v.title)}</b></div><div class="video-body"><h3>${safe(v.title)}</h3><p>${safe(v.desc)}</p><div class="meta-row"><span class="pill price">${safe(v.price)}</span><span class="pill">${safe(v.level)}</span>${statusPill}</div>${button}</div></article>`;
    }).join('') || '<p>තවම වීඩියෝ නැත.</p>';
    $$('[data-request-video]').forEach(btn => btn.addEventListener('click', () => requestCraftVideo(btn.dataset.requestVideo)));
    const my = store.get(keys.craftReq, []).filter(r => r.email === user.email);
    $('#craftRequestList').innerHTML = my.length ? my.map(r => `<div class="request-item"><div><b>${safe(r.videoTitle)}</b><br><small>${safe(r.date)}</small></div><span class="pill ${r.status}">${labelStatus(r.status)}</span></div>`).join('') : '<p class="form-note">තවම ඉල්ලීම් නැත.</p>';
  }

  function labelStatus(s) { return s === 'approved' ? 'අනුමතයි' : s === 'rejected' ? 'ප්‍රතික්ෂේපයි' : 'බලාපොරොත්තුවෙන්'; }

  function hubAccessStatus(email) {
    const reqs = store.get(keys.hubReq, []).filter(r => r.email === email);
    return reqs[reqs.length - 1] || null;
  }

  function requestHubAccess() {
    const user = getCurrentHubUser();
    if (!user) return;
    const requests = store.get(keys.hubReq, []);
    const old = hubAccessStatus(user.email);
    if (old && old.status === 'pending') return;
    requests.push({ id: `hr-${Date.now()}`, name: user.name, email: user.email, status: 'pending', date: new Date().toLocaleString('si-LK'), plan: 'Earn Money ජීවිත කාලීන ප්‍රවේශය' });
    store.set(keys.hubReq, requests);
    openWA(`ආයුබෝවන්, මට Earn Money ජීවිත කාලීන ප්‍රවේශය ඉල්ලීමට අවශ්‍යයි.\n\nනම: ${user.name}\nඊමේල්: ${user.email}\nපැකේජය: ජීවිත කාලීන ප්‍රවේශය\nගෙවීම් තහවුරු කිරීම: පාලක අනුමැතිය ලබා දෙන්න.`);
    renderHubDashboard();
  }

  function renderHubDashboard() {
    const user = getCurrentHubUser();
    const dash = $('#hubDashboard');
    if (!dash) return;
    dash.classList.toggle('active', !!user);
    if (!user) return;
    $('#hubWelcome').textContent = `${user.name} සඳහා Earn Money ප්‍රවේශය`;
    const req = hubAccessStatus(user.email);
    const accessBox = $('#hubAccessBox');
    const unlocked = req?.status === 'approved';
    if (!req) {
      accessBox.innerHTML = `<div class="highlight-card"><div><small>ජීවිත කාලීන ප්‍රවේශය</small><h3>Earn Money Unlock කරන්න</h3><p>එක් ගෙවීමකින් ජීවිත කාලීන ප්‍රවේශය request කර Earn Money වීඩියෝ සහ micro jobs බලන්න.</p></div><button class="mini-btn" id="hubAccessBtn">ප්‍රවේශය ඉල්ලන්න</button></div>`;
    } else {
      accessBox.innerHTML = `<div class="request-item"><div><b>Earn Money ජීවිත කාලීන ප්‍රවේශය</b><br><small>${safe(req.date)}</small></div><span class="pill ${req.status}">${labelStatus(req.status)}</span></div>`;
    }
    $('#hubAccessBtn')?.addEventListener('click', requestHubAccess);
    $('#hubLockedContent').style.display = unlocked ? 'none' : 'block';
    $('#hubUnlockedContent').classList.toggle('active', unlocked);
    if (unlocked) renderHubUnlocked();
  }

  function renderHubUnlocked() {
    const hubVideos = store.get(keys.hubVideos, []);
    $('#hubVideoGrid').innerHTML = hubVideos.map(v => `<article class="video-card"><div class="video-thumb hub"><span>▶️</span><b>${safe(v.title)}</b></div><div class="video-body"><h3>${safe(v.title)}</h3><p>${safe(v.desc)}</p><div class="meta-row"><span class="pill approved">අනුමතයි</span><span class="pill">${safe(v.level || 'Earn Money')}</span></div><button class="btn hub full" type="button">වීඩියෝව බලන්න</button></div></article>`).join('') || '<p>තවම Earn Money වීඩියෝ නැත.</p>';
    const jobs = store.get(keys.jobs, []);
    $('#microJobGrid').innerHTML = jobs.map(j => `<article class="job-card"><span class="pill">${safe(j.skill)}</span><h3>${safe(j.title)}</h3><p>${safe(j.desc)}</p><div class="job-pay">${safe(j.pay)}</div></article>`).join('') || '<p>තවම කුඩා වැඩ නැත.</p>';
  }

  function renderCategories() {
    const cats = [
      ['⌨️', 'Data Entry මාර්ගෝපදේශ', 'data typing, accuracy සහ safe job checking ගැන මූලික දැනුම.', 'ආරම්භක'],
      ['✍️', 'Content Writing සහ AI Content', 'AI tools සමඟ captions, posts සහ article ideas සකස් කිරීම.', 'මූලික'],
      ['📱', 'Social Media Management', 'business page planning, content calendar සහ replies.', 'මධ්‍යම'],
      ['🎨', 'Graphic Design Basics', 'Canva poster ideas, layout සහ brand colors basics.', 'ආරම්භක'],
      ['💼', 'Freelancing Starter Guide', 'profile, proposal, gig idea සහ client communication.', 'මූලික'],
      ['🌐', 'Website සහ Digital Business', 'website service business ideas සහ customer packages.', 'මධ්‍යම'],
      ['🎧', 'Online Customer Support', 'customer reply templates සහ polite service workflow.', 'ආරම්භක'],
      ['📈', 'Digital Marketing Basics', 'audience, content plan සහ simple reporting basics.', 'මූලික']
    ];
    const grid = $('#categoryGrid');
    if (!grid) return;
    grid.innerHTML = cats.map(c => `<article class="category-card reveal"><div class="icon">${c[0]}</div><h3>${c[1]}</h3><p>${c[2]}</p><span class="level">මට්ටම: ${c[3]}</span></article>`).join('');
  }

  function setupChat() {
    const fab = $('#chatFab'), box = $('#chatbot'), close = $('#chatClose'), form = $('#chatForm'), body = $('#chatBody'), input = $('#chatInput');
    fab?.addEventListener('click', () => box.classList.toggle('active'));
    close?.addEventListener('click', () => box.classList.remove('active'));
    form?.addEventListener('submit', e => {
      e.preventDefault();
      const q = input.value.trim();
      if (!q) return;
      body.insertAdjacentHTML('beforeend', `<div class="user-msg">${safe(q)}</div>`);
      input.value = '';
      const a = botAnswer(q);
      setTimeout(() => { body.insertAdjacentHTML('beforeend', `<div class="bot-msg">${a}</div>`); body.scrollTop = body.scrollHeight; }, 250);
      body.scrollTop = body.scrollHeight;
    });
  }

  function botAnswer(q) {
    const s = q.toLowerCase();
    if (s.includes('hub') || s.includes('හබ්') || s.includes('lifetime') || s.includes('ජීවිත')) return 'Earn Money සඳහා වෙනම ගිණුමක් සාදා lifetime access request කරන්න. පාලක අනුමැතිය පසු Earn Money වීඩියෝ සහ කුඩා වැඩ unlock වේ.';
    if (s.includes('video') || s.includes('වීඩියෝ')) return 'Earn Craft වීඩියෝ එකෙන් එක access request කළ හැක. WhatsApp message එක යවා admin approve කළ පසු status එක “අනුමතයි” වේ.';
    if (s.includes('job') || s.includes('වැඩ') || s.includes('micro')) return 'කුඩා වැඩ Earn Money approved members සඳහා පමණක් පෙන්වයි. මෙය demo list එකක් වන අතර සැබෑ work system එකකට backend අවශ්‍ය වේ.';
    if (s.includes('income') || s.includes('ආදාය')) return 'ආදායමක් සහතික කර නොමැත. කුසලතා, උත්සාහය, කාලය සහ අවස්ථා මත ප්‍රතිඵල වෙනස් වේ.';
    if (s.includes('whatsapp') || s.includes('වට්ස්')) return 'මෙම demo එකේ සියලුම access confirmations WhatsApp හරහා admin වෙත යන message එකක් ලෙස සකස් වේ.';
    return 'ඔබට Earn Craft video access, Earn Money lifetime access, micro jobs, login හෝ admin approval ගැන ප්‍රශ්නයක් ඇසිය හැක.';
  }

  function updateStats() {
    $('#statVideos') && ($('#statVideos').textContent = store.get(keys.craftVideos, []).length);
    $('#statHubVideos') && ($('#statHubVideos').textContent = store.get(keys.hubVideos, []).length);
    $('#statJobs') && ($('#statJobs').textContent = store.get(keys.jobs, []).length);
    $('#year') && ($('#year').textContent = new Date().getFullYear());
    const wa = $('#mainWhatsapp');
    if (wa) wa.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent('ආයුබෝවන්, Earn Craft පිළිබඳ වැඩි විස්තර දැන ගැනීමට අවශ්‍යයි.')}`;
  }

  initData();
  setupNav();
  setupAuthTabs();
  setupForms();
  renderCategories();
  renderCraftDashboard();
  renderHubDashboard();
  setupChat();
  updateStats();
})();
