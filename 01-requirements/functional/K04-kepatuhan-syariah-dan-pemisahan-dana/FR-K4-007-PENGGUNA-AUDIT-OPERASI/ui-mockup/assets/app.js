/* Shell bersama mockup FR-K4-007. Semua data fiktif. */
(function () {
  const ROLES = {
    staf:      { label: 'Staf keuangan',           code: 'STAF_KEUANGAN',     name: 'Siti Rahma',   email: 'siti.rahma@bmtz.example' },
    penyetuju: { label: 'Pejabat penyetuju',       code: 'PEJABAT_PENYETUJU', name: 'Ahmad Fauzi',  email: 'ahmad.fauzi@bmtz.example' },
    dps:       { label: 'Perwakilan DPS',          code: 'PERWAKILAN_DPS',    name: 'Ust. Hasan',   email: 'hasan.dps@bmtz.example' },
    admin:     { label: 'Administrator subsistem', code: 'ADMIN_SUBSISTEM',   name: 'Rina Wulandari', email: 'rina.admin@bmtz.example' },
    auditor:   { label: 'Auditor / pimpinan',      code: 'AUDITOR_PIMPINAN',  name: 'Dedi Kurniawan', email: 'dedi.auditor@bmtz.example' }
  };
  const ALL = Object.keys(ROLES);
  const q = new URLSearchParams(location.search);
  let role = q.get('role'); if (!ROLES[role]) role = 'admin';

  const ico = {
    home: 'M3 11l9-8 9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z',
    users: 'M16 11a4 4 0 1 0-8 0 4 4 0 0 0 8 0zM4 21a8 8 0 0 1 16 0',
    grid: 'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
    log: 'M5 3h14v18H5zM9 8h6M9 12h6M9 16h4',
    pulse: 'M3 12h4l3-8 4 16 3-8h4',
    dot: 'M12 12m-3 0a3 3 0 1 0 6 0a3 3 0 1 0-6 0'
  };
  const svg = p => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${p}"/></svg>`;

  const MENU = [
    { id: 'home',   href: '02-beranda.html',            label: 'Beranda',                icon: 'home',  roles: ALL },
    { id: 'users',  href: '03-manajemen-pengguna.html', label: 'Pengguna & peran',       icon: 'users', roles: ['admin', 'auditor'] },
    { id: 'matrix', href: '04-matriks-hak-akses.html',  label: 'Matriks hak akses',      icon: 'grid',  roles: ['admin', 'auditor'] },
    { id: 'audit',  href: '05-audit-trail.html',        label: 'Audit trail',            icon: 'log',   roles: ALL },
    { id: 'ops',    href: '06-dashboard-operasi.html',  label: 'Dashboard operasi',      icon: 'pulse', roles: ['admin', 'auditor'] }
  ];
  const OTHER = ['Referensi peruntukan (FR-01)', 'Posisi & saldo dana (FR-02)', 'Hak amil (FR-03)', 'Perpindahan dana (FR-04)', 'Keputusan DPS (FR-05)', 'Penyerahan posisi (FR-06)'];

  const withRole = h => h + (h.includes('?') ? '&' : '?') + 'role=' + role;
  const page = document.body.dataset.page;
  const cur = MENU.find(m => m.id === page);

  // RBAC guard (SEC-02): akses langsung ke halaman tanpa izin -> Akses Ditolak
  if (cur && !cur.roles.includes(role)) {
    location.replace('07-akses-ditolak.html?role=' + role + '&from=' + encodeURIComponent(cur.label));
    return;
  }

  const r = ROLES[role];
  const nav = MENU.filter(m => m.roles.includes(role)).map(m =>
    `<a href="${withRole(m.href)}" class="${m.id === page ? 'on' : ''}">${svg(ico[m.icon])}${m.label}</a>`).join('');
  const other = OTHER.map(t => `<span class="dis" title="Di luar cakupan FR-07">${svg(ico.dot)}${t}</span>`).join('');
  const opts = ALL.map(k => `<option value="${k}" ${k === role ? 'selected' : ''}>${ROLES[k].label}</option>`).join('');

  const main = document.getElementById('main');
  const shell = document.createElement('div');
  shell.className = 'shell';
  shell.innerHTML = `
    <aside class="side">
      <div class="brand"><div class="logo">B</div><div><b>BMTZ Kepatuhan Syariah</b><span>Pemisahan Dana · Kelompok 4</span></div></div>
      <nav class="nav">
        <div class="nav-h">Pengguna, Audit &amp; Operasi</div>${nav}
        <div class="nav-h">Modul lain</div>${other}
      </nav>
    </aside>
    <div class="main-col">
      <header class="top">
        <div class="who"><div class="avatar">${r.name[0]}</div><div><b>${r.name}</b><br><span class="muted small">${r.email} · ${r.label}</span></div></div>
        <div class="demo"><span>Lihat sebagai (demo):</span><select id="roleSel" aria-label="Lihat sebagai">${opts}</select>
          <a class="btn sm" href="01-login.html">Keluar</a></div>
      </header>
      <div id="slot"></div>
      <div class="foot">Mockup FR-K4-007 · data fiktif · bukan sistem sebenarnya · status draf (belum baseline)</div>
    </div>`;
  document.body.prepend(shell);
  shell.querySelector('#slot').appendChild(main);
  shell.querySelector('#roleSel').addEventListener('change', e => {
    q.set('role', e.target.value); location.search = q.toString();
  });

  /* util global */
  window.APP = {
    role, ROLES, withRole,
    toast(msg) {
      let t = document.getElementById('toast');
      if (!t) { t = document.createElement('div'); t.id = 'toast'; t.className = 'toast'; t.setAttribute('role', 'status'); document.body.appendChild(t); }
      t.textContent = msg; t.style.display = 'block'; clearTimeout(t._h); t._h = setTimeout(() => t.style.display = 'none', 3800);
    },
    esc: s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]))
  };
})();
