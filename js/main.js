function copyIP() {
  const ip = document.getElementById('serverIp')?.textContent?.trim() || 'play.cyanidenw.net';
  navigator.clipboard?.writeText(ip);
}

async function loadRecentUsers() {
  const totalEl = document.getElementById('totalUsers');
  const listEl = document.getElementById('recentUsers');
  if (!totalEl || !listEl) return;

  try {
    const res = await fetch('/api/recent-users');
    const data = await res.json();
    totalEl.textContent = `Sunucumuza ${data.total || 0} oyuncu kayıt oldu!`;
    if (!data.users?.length) return;

    listEl.innerHTML = data.users.map((user) => `
      <div class="recent-user">
        <img class="avatar" src="https://mc-heads.net/avatar/${encodeURIComponent(user.username)}/40" alt="">
        <div class="name">${user.username}</div>
        <div class="time">Yeni</div>
      </div>
    `).join('');
  } catch {
    // Recent users are optional; keep the static fallback on failure.
  }
}

function hydrateUser() {
  const user = getUser?.();
  const nameEl = document.getElementById('heroUsername');
  const avatarEl = document.querySelector('#heroUser .avatar');
  if (!user || !nameEl) return;

  nameEl.textContent = user.username;
  if (avatarEl) avatarEl.src = `https://mc-heads.net/avatar/${encodeURIComponent(user.username)}/32`;
}

document.addEventListener('DOMContentLoaded', () => {
  hydrateUser();
  loadRecentUsers();
  setupSupportPanel();
  setupPunishmentTabs();
  setupApplicationForm();
});

function setupSupportPanel() {
  const button = document.getElementById('openSupportBtn');
  const panel = document.getElementById('supportPanel');
  if (!button || !panel) return;

  button.addEventListener('click', () => {
    panel.hidden = false;
    panel.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
}

function setupPunishmentTabs() {
  const tabs = document.querySelectorAll('.punishment-tab');
  const title = document.getElementById('punishmentTitle');
  const empty = document.getElementById('punishmentEmpty');
  const rows = document.getElementById('punishmentRows');
  if (!tabs.length || !title || !empty || !rows) return;

  const labels = {
    ban: ['Banlar', 'Ban kaydı bulunamadı.'],
    mute: ['Susturulmalar', 'Susturulma kaydı bulunamadı.'],
    kick: ['Atılmalar', 'Atılma kaydı bulunamadı.'],
    warn: ['Uyarılar', 'Uyarı kaydı bulunamadı.']
  };

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((item) => item.classList.toggle('active', item === tab));
      const [nextTitle, nextEmpty] = labels[tab.dataset.punishment] || labels.ban;
      title.textContent = nextTitle;
      empty.textContent = nextEmpty;
      rows.innerHTML = '';
    });
  });
}

function setupApplicationForm() {
  const form = document.getElementById('applicationForm');
  const message = document.getElementById('applicationMessage');
  if (!form || !message) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    message.textContent = 'Başvurun alındı. Yetkili ekibimiz Discord üzerinden dönüş yapacaktır.';
    message.className = 'form-note success';
    form.reset();
  });
}
