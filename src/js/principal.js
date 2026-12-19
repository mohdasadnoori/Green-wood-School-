import { requireRolePage, signOut } from './router.js';
import { renderHeader, renderBottomNav, renderStateBanner, renderProfileCard, registerServiceWorker } from './common.js';

registerServiceWorker();

const ROLE = 'principal';
const mainEl = document.getElementById('main-content');
let currentProfile = null;
let currentTab = 'home';

function renderTab(tab) {
  currentTab = tab;
  if (tab === 'profile') {
    mainEl.innerHTML = renderProfileCard(currentProfile);
    document.getElementById('sign-out-btn')?.addEventListener('click', () => signOut());
    return;
  }

  if (tab === 'notifications') {
    mainEl.innerHTML = `<div class="card"><h2 class="card-title">Notifications</h2><p class="muted">No unread alerts right now.</p></div>`;
    return;
  }

  if (tab === 'activity') {
    mainEl.innerHTML = `<div class="card"><h2 class="card-title">Teacher Approvals</h2><p class="muted">Pending teacher registration workflow activates in Phase 3.</p></div>`;
    return;
  }

  mainEl.innerHTML = `
    <div class="stack-lg">
      <div class="stats-grid">
        <div class="stat-card"><div class="stat-label">Students</div><div class="stat-value">—</div></div>
        <div class="stat-card"><div class="stat-label">Teachers</div><div class="stat-value">—</div></div>
        <div class="stat-card"><div class="stat-label">Pending Approvals</div><div class="stat-value">—</div></div>
        <div class="stat-card"><div class="stat-label">Pending Fees</div><div class="stat-value">—</div></div>
      </div>
      <div class="modules-grid">
        <button class="module-tile" type="button" data-tab="activity"><strong>Teacher Approvals</strong><span>Phase 3</span></button>
        <button class="module-tile" type="button" data-tab="notifications"><strong>Notices & Events</strong><span>Phase 7</span></button>
        <button class="module-tile" type="button" data-tab="profile"><strong>Principal Profile</strong><span>Account & sign out</span></button>
      </div>
    </div>
  `;

  mainEl.querySelectorAll('.module-tile[data-tab]').forEach((el) => {
    el.addEventListener('click', () => {
      renderTab(el.dataset.tab);
      renderBottomNav(ROLE, el.dataset.tab, renderTab);
    });
  });
}

requireRolePage(ROLE, (state) => {
  currentProfile = state.profile || { full_name: 'Principal', role: ROLE, account_status: 'active' };
  renderHeader({
    role: ROLE,
    profile: currentProfile,
    unreadCount: 0,
    onBellClick: () => {
      renderTab('notifications');
      renderBottomNav(ROLE, 'notifications', renderTab);
    }
  });

  if (state.mode !== 'authorized' && state.mode !== 'unconfigured') {
    renderStateBanner(mainEl, { ...state, role: ROLE });
    return;
  }

  renderTab(currentTab);
  if (state.mode === 'unconfigured') {
    const banner = document.createElement('div');
    renderStateBanner(banner, { ...state, role: ROLE });
    mainEl.prepend(banner);
  }
  renderBottomNav(ROLE, currentTab, renderTab);
});
