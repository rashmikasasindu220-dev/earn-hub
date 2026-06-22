(() => {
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
    adminSession: 'ec_admin_session_v2'
  };
  const defaults = {
    craftVideos: [
      { id: 'cv-1', title: 'Data Entry ආරම්භක මාර්ගෝපදේශය', desc: 'online data entry වැඩ හඳුනා ගැනීම, අවශ්‍ය skills සහ වැරදි offers හඳුනාගැනීම.', price: 'LKR 1,500', level: 'ආරම්භක' },
      { id: 'cv-2', title: 'AI Content Creation මූලික දැනුම', desc: 'AI tools භාවිතයෙන් content ideas, captions සහ posts සකස් කරන professional workflow එක.', price: 'LKR 2,000', level: 'මූලික' },
      { id: 'cv-3', title: 'Freelancing ආරම්භක පාඩම', desc: 'profile, gig idea, proposal සහ client communication පිළිබඳ සරල මාර්ගෝපදේශය.', price: 'LKR 2,500', level: 'මූලික' }
    ],
    hubVideos: [
      { id: 'hv-1', title: 'Earn Money ආරම්භක මාර්ග සිතියම', desc: 'lifetime member කෙනෙක් ලෙස ඉගෙනීම plan කිරීම සහ weekly routine එක.', level: 'Earn Money සාමාජික' },
      { id: 'hv-2', title: 'කුඩා වැඩ සොයාගන්නා ආකාරය', desc: 'කුඩා වැඩ හඳුනා ගැනීම, skill matching සහ safe communication tips.', level: 'Earn Money සාමාජික' }
    ],
    jobs: [
      { id: 'job-1', title: 'Product Data Typing Practice', desc: 'නිෂ්පාදන නම, මිල, category වැනි දත්ත table එකකට ඇතුළත් කිරීම.', pay: 'අභ්‍යාසය / LKR XXXX', skill: 'Typing' },
      { id: 'job-2', title: 'Sinhala Caption Ideas', desc: 'කුඩා ව්‍යාපාරයක් සඳහා social media captions 10ක් සකස් කිරීම.', pay: 'අභ්‍යාසය / LKR XXXX', skill: 'Content' }
    ]
  };
  function seed() {
    if (!localStorage.getItem(keys.craftVideos)) store.set(keys.craftVideos, defaults.craftVideos);
    if (!localStorage.getItem(keys.hubVideos)) store.set(keys.hubVideos, defaults.hubVideos);
    if (!localStorage.getItem(keys.jobs)) store.set(keys.jobs, defaults.jobs);
    if (!localStorage.getItem(keys.craftUsers)) store.set(keys.craftUsers, []);
    if (!localStorage.getItem(keys.hubUsers)) store.set(keys.hubUsers, []);
    if (!localStorage.getItem(keys.craftReq)) store.set(keys.craftReq, []);
    if (!localStorage.getItem(keys.hubReq)) store.set(keys.hubReq, []);
  }
  function safe(v) { return String(v ?? '').replace(/[<>]/g, ''); }
  function statusLabel(s) { return s === 'approved' ? 'අනුමතයි' : s === 'rejected' ? 'ප්‍රතික්ෂේපයි' : 'බලාපොරොත්තුවෙන්'; }
  function showPanel(logged) {
    $('#adminLoginBox').style.display = logged ? 'none' : 'block';
    $('#adminPanel').classList.toggle('active', logged);
    if (logged) renderAll();
  }
  function loginSetup() {
    $('#adminLoginForm')?.addEventListener('submit', e => {
      e.preventDefault();
      if ($('#adminEmail').value.trim() === 'admin@earncraft.lk' && $('#adminCode').value.trim() === '1234') {
        store.set(keys.adminSession, true); showPanel(true);
      } else {
        $('#adminLoginMsg').textContent = 'Admin details වැරදියි.';
      }
    });
    $('#adminLogout')?.addEventListener('click', () => { localStorage.removeItem(keys.adminSession); showPanel(false); });
  }
  function setupTabs() {
    $$('.admin-tab').forEach(btn => btn.addEventListener('click', () => {
      $$('.admin-tab').forEach(b => b.classList.remove('active'));
      $$('.admin-section').forEach(s => s.classList.remove('active'));
      btn.classList.add('active');
      $('#' + btn.dataset.panel).classList.add('active');
    }));
  }
  function renderStats() {
    const craftVideos = store.get(keys.craftVideos, []), hubVideos = store.get(keys.hubVideos, []), jobs = store.get(keys.jobs, []), craftReq = store.get(keys.craftReq, []), hubReq = store.get(keys.hubReq, []);
    $('#adminStats').innerHTML = `
      <div><b>${craftVideos.length}</b><span>Earn Craft වීඩියෝ</span></div>
      <div><b>${hubVideos.length}</b><span>Earn Money වීඩියෝ</span></div>
      <div><b>${jobs.length}</b><span>කුඩා වැඩ</span></div>
      <div><b>${craftReq.filter(r => r.status === 'pending').length + hubReq.filter(r => r.status === 'pending').length}</b><span>Pending ඉල්ලීම්</span></div>`;
  }
  function renderCraft() {
    const videos = store.get(keys.craftVideos, []);
    $('#craftVideosList').innerHTML = videos.length ? videos.map(v => `<div class="admin-item"><b>${safe(v.title)}</b><small>${safe(v.desc)}</small><div><span class="pill price">${safe(v.price)}</span> <span class="pill">${safe(v.level)}</span></div><div class="admin-actions"><button class="small-btn delete" data-del-craft-video="${v.id}">මකන්න</button></div></div>`).join('') : '<p>තවම වීඩියෝ නැත.</p>';
    const req = store.get(keys.craftReq, []);
    $('#craftRequestsList').innerHTML = req.length ? req.map(r => `<div class="admin-item"><b>${safe(r.videoTitle)}</b><small>${safe(r.name)} • ${safe(r.email)} • ${safe(r.date)}</small><span class="status-text ${r.status}">${statusLabel(r.status)}</span><div class="admin-actions"><button class="small-btn approve" data-craft-approve="${r.id}">අනුමත කරන්න</button><button class="small-btn reject" data-craft-reject="${r.id}">ප්‍රතික්ෂේප කරන්න</button></div></div>`).join('') : '<p>තවම ඉල්ලීම් නැත.</p>';
    const users = store.get(keys.craftUsers, []);
    $('#craftUsersList').innerHTML = users.length ? users.map(u => `<div class="admin-item"><b>${safe(u.name)}</b><small>${safe(u.email)}</small></div>`).join('') : '<p>තවම users නැත.</p>';
    bindCraftActions();
  }
  function bindCraftActions() {
    $$('[data-del-craft-video]').forEach(b => b.addEventListener('click', () => { store.set(keys.craftVideos, store.get(keys.craftVideos, []).filter(v => v.id !== b.dataset.delCraftVideo)); renderAll(); }));
    $$('[data-craft-approve]').forEach(b => b.addEventListener('click', () => updateReq(keys.craftReq, b.dataset.craftApprove, 'approved')));
    $$('[data-craft-reject]').forEach(b => b.addEventListener('click', () => updateReq(keys.craftReq, b.dataset.craftReject, 'rejected')));
  }
  function renderHub() {
    const hVideos = store.get(keys.hubVideos, []);
    $('#hubVideosList').innerHTML = hVideos.length ? hVideos.map(v => `<div class="admin-item"><b>${safe(v.title)}</b><small>${safe(v.desc)}</small><span class="pill">${safe(v.level)}</span><div class="admin-actions"><button class="small-btn delete" data-del-hub-video="${v.id}">මකන්න</button></div></div>`).join('') : '<p>තවම Earn Money වීඩියෝ නැත.</p>';
    const jobs = store.get(keys.jobs, []);
    $('#jobsList').innerHTML = jobs.length ? jobs.map(j => `<div class="admin-item"><b>${safe(j.title)}</b><small>${safe(j.desc)}</small><div><span class="pill">${safe(j.skill)}</span> <span class="pill price">${safe(j.pay)}</span></div><div class="admin-actions"><button class="small-btn delete" data-del-job="${j.id}">මකන්න</button></div></div>`).join('') : '<p>තවම කුඩා වැඩ නැත.</p>';
    const req = store.get(keys.hubReq, []);
    $('#hubRequestsList').innerHTML = req.length ? req.map(r => `<div class="admin-item"><b>${safe(r.plan)}</b><small>${safe(r.name)} • ${safe(r.email)} • ${safe(r.date)}</small><span class="status-text ${r.status}">${statusLabel(r.status)}</span><div class="admin-actions"><button class="small-btn approve" data-hub-approve="${r.id}">අනුමත කරන්න</button><button class="small-btn reject" data-hub-reject="${r.id}">ප්‍රතික්ෂේප කරන්න</button></div></div>`).join('') : '<p>තවම lifetime access ඉල්ලීම් නැත.</p>';
    const users = store.get(keys.hubUsers, []);
    $('#hubUsersList').innerHTML = users.length ? users.map(u => `<div class="admin-item"><b>${safe(u.name)}</b><small>${safe(u.email)}</small></div>`).join('') : '<p>තවම users නැත.</p>';
    bindHubActions();
  }
  function bindHubActions() {
    $$('[data-del-hub-video]').forEach(b => b.addEventListener('click', () => { store.set(keys.hubVideos, store.get(keys.hubVideos, []).filter(v => v.id !== b.dataset.delHubVideo)); renderAll(); }));
    $$('[data-del-job]').forEach(b => b.addEventListener('click', () => { store.set(keys.jobs, store.get(keys.jobs, []).filter(j => j.id !== b.dataset.delJob)); renderAll(); }));
    $$('[data-hub-approve]').forEach(b => b.addEventListener('click', () => updateReq(keys.hubReq, b.dataset.hubApprove, 'approved')));
    $$('[data-hub-reject]').forEach(b => b.addEventListener('click', () => updateReq(keys.hubReq, b.dataset.hubReject, 'rejected')));
  }
  function updateReq(key, id, status) {
    const list = store.get(key, []);
    const item = list.find(x => x.id === id);
    if (item) item.status = status;
    store.set(key, list); renderAll();
  }
  function setupForms() {
    $('#addCraftVideoForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const list = store.get(keys.craftVideos, []);
      list.push({ id: 'cv-' + Date.now(), title: $('#craftVideoTitle').value, desc: $('#craftVideoDesc').value, price: $('#craftVideoPrice').value, level: $('#craftVideoLevel').value });
      store.set(keys.craftVideos, list); e.currentTarget.reset(); renderAll();
    });
    $('#addHubVideoForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const list = store.get(keys.hubVideos, []);
      list.push({ id: 'hv-' + Date.now(), title: $('#hubVideoTitle').value, desc: $('#hubVideoDesc').value, level: $('#hubVideoLevel').value });
      store.set(keys.hubVideos, list); e.currentTarget.reset(); renderAll();
    });
    $('#addJobForm')?.addEventListener('submit', e => {
      e.preventDefault();
      const list = store.get(keys.jobs, []);
      list.push({ id: 'job-' + Date.now(), title: $('#jobTitle').value, desc: $('#jobDesc').value, skill: $('#jobSkill').value, pay: $('#jobPay').value });
      store.set(keys.jobs, list); e.currentTarget.reset(); renderAll();
    });
    $('#resetDemo')?.addEventListener('click', () => {
      if (!confirm('Demo data නැවත සකස් කිරීම කරන්නද?')) return;
      Object.values(keys).forEach(k => { if (k !== keys.adminSession) localStorage.removeItem(k); });
      seed(); renderAll();
    });
  }
  function renderAll() { renderStats(); renderCraft(); renderHub(); }
  seed(); loginSetup(); setupTabs(); setupForms(); showPanel(store.get(keys.adminSession, false));
})();
