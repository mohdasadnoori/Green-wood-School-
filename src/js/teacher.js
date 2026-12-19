import { requireRolePage, signOut } from './router.js';
import { renderHeader, renderBottomNav, renderStateBanner, renderProfileCard, registerServiceWorker } from './common.js';

registerServiceWorker();

const ROLE = 'teacher';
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
    mainEl.innerHTML = `<div class="card"><h2 class="card-title">Notifications</h2><p class="muted">No unread notices for your classes.</p></div>`;
    return;
  }

  if (tab === 'activity') {
    mainEl.innerHTML = `<div class="card"><h2 class="card-title">My Classes</h2><p class="muted">Assigned classes and one-tap attendance activate in Phase 4.</p></div>`;
    return;
  }

  mainEl.innerHTML = `
    <div class="stack-lg">
      <div class="card">
        <h2 class="card-title">Teacher Workspace</h2>
        <p class="muted">Only approved teachers with active class assignments can access classroom records.</p>
      </div>
      <div class="modules-grid">
        <button class="module-tile" type="button" data-tab="activity"><strong>My Classes</strong><span>Phase 4</span></button>
        <button class="module-tile" type="button" data-tab="notifications"><strong>Notices</strong><span>Phase 7</span></button>
        <button class="module-tile" type="button" data-tab="profile"><strong>Profile</strong><span>Account & sign out</span></button>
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
  currentProfile = state.profile || { full_name: 'Teacher', role: ROLE, account_status: 'active' };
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
