document.querySelector('#info').addEventListener('click', (event) => {
  if (event.target.closest('#formosatReference')) document.querySelector('#formosatDetail').showModal();
});
const tree = document.querySelector('#tree');
const toggle = document.querySelector('#treeToggle');
const search = document.querySelector('#treeSearch');
const totalEl = document.querySelector('#treeTotal');
const emptyEl = document.querySelector('#treeEmpty');
const controlsPanel = document.querySelector('#controls');
const controlsToggle = document.querySelector('#controlsToggle');
const mobileControlsOpen = document.querySelector('#mobileControlsOpen');
const infoPanel = document.querySelector('#info');
const mobileMedia = matchMedia('(max-width: 760px)');
const groups = [...tree.querySelectorAll('.tree-scroll > details')];

function syncToggleLabel() {
  const collapsed = tree.classList.contains('collapsed');
  toggle.setAttribute('aria-expanded', String(!collapsed));
  toggle.textContent = mobileMedia.matches ? (collapsed ? '目錄 ▾' : '收合 ▴') : collapsed ? '»' : '«';
  toggle.setAttribute('aria-label', collapsed ? '展開側邊欄' : '收合側邊欄');
}

function setTreeCollapsed(collapsed) {
  tree.classList.toggle('collapsed', collapsed);
  syncToggleLabel();
  if (!collapsed && mobileMedia.matches) {
    setControlsCollapsed(true);
    infoPanel.classList.remove('mobile-open');
  }
}

function setControlsCollapsed(collapsed) {
  controlsPanel.classList.toggle('mobile-collapsed', collapsed);
  controlsToggle.setAttribute('aria-expanded', String(!collapsed));
  mobileControlsOpen.setAttribute('aria-expanded', String(!collapsed));
  if (!collapsed && mobileMedia.matches) {
    setTreeCollapsed(true);
    infoPanel.classList.remove('mobile-open');
  }
}

function syncMobileLayout(e) {
  if (e.matches) {
    tree.classList.add('collapsed');
    controlsPanel.classList.add('mobile-collapsed');
    infoPanel.classList.remove('mobile-open');
  } else {
    tree.classList.remove('collapsed');
    controlsPanel.classList.remove('mobile-collapsed');
  }
  syncToggleLabel();
}
syncMobileLayout(mobileMedia);
mobileMedia.addEventListener('change', syncMobileLayout);

let world = 'solar';
function inCurrentWorld(group) {
  return (group.dataset.worldGroup || 'solar') === world;
}
function syncCounts() {
  let total = 0;
  for (const group of groups) {
    const summary = group.querySelector('summary');
    let badge = summary.querySelector('.branch-count');
    if (!badge) {
      badge = document.createElement('span');
      badge.className = 'branch-count';
      summary.append(badge);
    }
    const count = group.querySelectorAll('.tree-item').length;
    badge.textContent = count;
    if (inCurrentWorld(group)) total += count;
  }
  totalEl.textContent = total + ' 項';
}

syncCounts();
const satList = document.querySelector('#naturalSatelliteList');
if (satList) new MutationObserver(syncCounts).observe(satList, { childList: true });

function openOnly(target) {
  for (const group of groups) {
    if (group !== target) group.open = false;
  }
}

for (const group of groups) {
  group.addEventListener('toggle', () => {
    if (group.open && !search.value.trim()) openOnly(group);
  });
}

toggle.addEventListener('click', () => setTreeCollapsed(!tree.classList.contains('collapsed')));
controlsToggle.addEventListener('click', () => setControlsCollapsed(true));
mobileControlsOpen.addEventListener('click', () => setControlsCollapsed(false));

// Auto-collapse mobile drawer after choosing any planet or spacecraft
tree.addEventListener('click', (event) => {
  if (mobileMedia.matches && event.target.closest('.tree-item')) {
    setTreeCollapsed(true);
  }
});

// Keep a close button on the info card for mobile and reveal it when updated
let infoReady = false;
function ensureInfoClose() {
  if (!infoPanel.querySelector('.info-close')) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'info-close';
    btn.setAttribute('aria-label', '關閉資訊卡');
    btn.textContent = '×';
    btn.addEventListener('click', () => infoPanel.classList.remove('mobile-open'));
    infoPanel.prepend(btn);
  }
}
ensureInfoClose();
new MutationObserver(() => {
  ensureInfoClose();
  if (infoReady && mobileMedia.matches) {
    setTreeCollapsed(true);
    setControlsCollapsed(true);
    infoPanel.classList.add('mobile-open');
  }
}).observe(infoPanel, { childList: true });
requestAnimationFrame(() => {
  infoReady = true;
});

// Tapping the 3D canvas on mobile closes open drawers so the scene stays clear
document.addEventListener('pointerdown', (event) => {
  if (!mobileMedia.matches) return;
  if (event.target.tagName === 'CANVAS') {
    if (!tree.classList.contains('collapsed')) setTreeCollapsed(true);
    if (!controlsPanel.classList.contains('mobile-collapsed')) setControlsCollapsed(true);
  }
});

function filterCatalog() {
  const q = search.value.trim().toLowerCase();
  let shown = 0;
  for (const group of groups) {
    if (!inCurrentWorld(group)) {
      group.hidden = true;
      continue;
    }
    let groupShown = 0;
    for (const item of group.querySelectorAll('.tree-item')) {
      const hay = (
        item.textContent +
        ' ' +
        (item.dataset.title || '') +
        ' ' +
        (item.dataset.en || '') +
        ' ' +
        (item.dataset.body || '')
      ).toLowerCase();
      const match = !q || hay.includes(q);
      item.hidden = !match;
      if (match) {
        groupShown++;
        shown++;
      }
    }
    group.hidden = groupShown === 0;
    if (q && groupShown > 0) group.open = true;
  }
  if (!q) {
    const activeGroup = groups.find(g => inCurrentWorld(g) && g.querySelector('.tree-item.active')) || groups.find(inCurrentWorld);
    if (activeGroup) {
      activeGroup.open = true;
      openOnly(activeGroup);
    }
  }
  emptyEl.hidden = shown > 0;
}
search.addEventListener('input', filterCatalog);

export function selectWorld(next, selectedItem) {
  world = next;
  tree.querySelectorAll('.tree-item.active').forEach(item => item.classList.remove('active'));
  selectedItem?.classList.add('active');
  tree.querySelectorAll('[data-world]').forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.world === world));
  });
  search.value = '';
  search.placeholder = world === 'solar' ? '搜尋行星、衛星、太空站或載具…' : '搜尋目前分類…';
  filterCatalog();
  syncCounts();
}
