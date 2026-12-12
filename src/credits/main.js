import { categories, names, uiText, creditTranslations, licenseMeta } from './translations.js';
import { buildCards } from './cards.js';
const languagePicker = document.querySelector('#language');
const sectionsContainer = document.querySelector('#sectionsContainer');
const filterTabs = document.querySelector('#filterTabs');
const searchInput = document.querySelector('#searchInput');
const statsRow = document.querySelector('#statsRow');
const emptyState = document.querySelector('#emptyState');
const lightbox = document.querySelector('#lightbox');
const lightboxTitle = document.querySelector('#lightboxTitle');
const lightboxImg = document.querySelector('#lightboxImg');
const lightboxRaw = document.querySelector('#lightboxRaw');
const lightboxClose = document.querySelector('#lightboxClose');
const { cards, sectionMap, totalModels, totalFiles } = buildCards({
  sectionsContainer,
  lightbox,
  lightboxTitle,
  lightboxImg,
  lightboxRaw,
});
lightboxClose.addEventListener('click', () => lightbox.close());
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) lightbox.close();
});

// Filter state
let activeFilter = 'all';

const filterButtons = [];
function buildFilterTabs() {
  filterTabs.innerHTML = '';
  filterButtons.length = 0;
  const defs = [
    { id: 'all', icon: null, count: cards.length },
    ...categories.map((c) => ({
      id: c.id,
      icon: c.icon,
      count: cards.filter((x) => x.catId === c.id).length,
    })),
    { id: '3d', icon: './assets/icons/cube-3d.svg', count: cards.filter((x) => x.hasModel).length },
  ];
  for (const def of defs) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'filter-tab';
    btn.dataset.filter = def.id;
    btn.setAttribute('aria-pressed', String(def.id === activeFilter));
    if (def.icon) {
      const ico = document.createElement('img');
      ico.className = 'tab-icon';
      ico.src = def.icon;
      ico.alt = '';
      ico.setAttribute('aria-hidden', 'true');
      btn.append(ico);
    }
    const label = document.createElement('span');
    label.className = 'tab-label';
    const count = document.createElement('span');
    count.className = 'tab-count';
    count.textContent = def.count;
    btn.append(label, count);
    btn.addEventListener('click', () => {
      activeFilter = def.id;
      for (const b of filterButtons) b.btn.setAttribute('aria-pressed', String(b.id === activeFilter));
      applyFilters();
    });
    filterTabs.append(btn);
    filterButtons.push({ id: def.id, btn, label });
  }
}
buildFilterTabs();

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleTotal = 0;

  for (const { sec, cat } of sectionMap.values()) {
    let visibleInSection = 0;
    for (const entry of cards) {
      if (entry.catId !== cat.id) continue;
      const matchTab =
        activeFilter === 'all' || (activeFilter === '3d' ? entry.hasModel : entry.catId === activeFilter);
      let matchSearch = true;
      if (query) {
        const haystack = [
          entry.englishName,
          ...(names[entry.englishName] || []),
          ...entry.filenames,
          entry.card.textContent,
        ]
          .join(' ')
          .toLowerCase();
        matchSearch = haystack.includes(query);
      }
      const show = matchTab && matchSearch;
      entry.card.hidden = !show;
      if (show) {
        visibleInSection++;
        visibleTotal++;
      }
    }
    sec.hidden = visibleInSection === 0;
  }
  emptyState.hidden = visibleTotal > 0;
}

searchInput.addEventListener('input', applyFilters);

function showLanguage(language) {
  const t = uiText[language];
  document.documentElement.lang = language;
  document.title = t.heading + '｜' + t.siteName;
  document.querySelector('#pageHeading').textContent = t.heading;
  document.querySelector('#backText').textContent = t.back;
  document.querySelector('#heroEyebrow').textContent = t.eyebrow;
  document.querySelector('#heroSub').textContent = t.sub;
  document.querySelector('#footerNote').textContent = t.footer;
  document.querySelector('#markdownLink').textContent = t.mdLink;
  searchInput.placeholder = t.searchPlaceholder;
  emptyState.textContent = t.empty;
  lightboxRaw.textContent = t.openRaw;
  lightboxClose.setAttribute('aria-label', t.close);
  languagePicker.value = language;
  languagePicker.setAttribute('aria-label', t.languageLabel);

  statsRow.innerHTML =
    `<span class="stat-pill"><strong>${totalFiles}</strong>${t.statFiles}</span>` +
    `<span class="stat-pill"><strong>${cards.length}</strong>${t.statSubjects}</span>` +
    `<span class="stat-pill"><strong>${totalModels}</strong>${t.statModels}</span>`;

  for (const { titleEl, cat } of sectionMap.values()) {
    titleEl.textContent = cat.titles[language];
  }

  for (const fb of filterButtons) {
    if (fb.id === 'all') fb.label.textContent = t.tabAll;
    else if (fb.id === '3d') fb.label.textContent = t.tab3d;
    else fb.label.textContent = sectionMap.get(fb.id).cat.titles[language];
  }

  for (const entry of cards) {
    const translatedNames = names[entry.englishName];
    const name =
      language === 'en'
        ? entry.englishName
        : (translatedNames?.[language === 'ja' ? 1 : 0] ?? entry.englishName);
    entry.nameNode.textContent = name;
    entry.licBadge.textContent = licenseMeta[entry.licKey].labels[language];
    if (entry.zoomHint) entry.zoomHint.textContent = t.zoomHint;
    const actionLabel = entry.isModelOnly ? t.downloadModel : t.viewImage;
    entry.preview.setAttribute('aria-label', actionLabel + ' · ' + name);
    for (const { node, original } of entry.creditText) {
      const translation = creditTranslations.get(original);
      node.textContent =
        language === 'zh-Hant' || !translation ? original : translation[language === 'en' ? 0 : 1];
    }
  }
  applyFilters();
}

const browserLanguage = (navigator.language || '').split('-')[0];
const supportedLanguages = { zh: 'zh-Hant', en: 'en', ja: 'ja' };
showLanguage(supportedLanguages[browserLanguage] || 'zh-Hant');
languagePicker.addEventListener('change', () => showLanguage(languagePicker.value));
