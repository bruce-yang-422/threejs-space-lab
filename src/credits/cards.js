import { categories, licenseMeta } from './translations.js';
import { assets } from './asset-catalog.js';
export function buildCards({ sectionsContainer, lightbox, lightboxTitle, lightboxImg, lightboxRaw }) {
  const modelIcon = './assets/icons/model-3d.svg';
  function makeModelIcon() {
    const img = document.createElement('img');
    img.src = modelIcon;
    img.alt = '';
    return img;
  }

  // Build category sections
  const sectionMap = new Map();
  for (const cat of categories) {
    const sec = document.createElement('section');
    sec.className = 'category-section';
    sec.dataset.cat = cat.id;

    const header = document.createElement('div');
    header.className = 'category-header';
    const icon = document.createElement('span');
    icon.className = 'category-icon';
    icon.setAttribute('aria-hidden', 'true');
    const iconImg = document.createElement('img');
    iconImg.src = cat.icon;
    iconImg.alt = '';
    icon.append(iconImg);
    const titleEl = document.createElement('h2');
    titleEl.className = 'category-title';
    const subEl = document.createElement('span');
    subEl.className = 'category-sub';
    subEl.textContent = cat.code;
    header.append(icon, titleEl, subEl);

    const grid = document.createElement('dl');
    grid.className = 'card-grid';
    sec.append(header, grid);
    sectionsContainer.append(sec);
    sectionMap.set(cat.id, { sec, titleEl, grid, cat });
  }

  // Keep the image and model credits for the same subject on one card.
  const cards = [];
  const cardsByName = new Map();

  let totalModels = 0;

  for (const { name: englishName, category: catId, license: licKey, file: filename, credit } of assets) {
    const title = document.createElement('dt');
    const nameNode = document.createTextNode(englishName);
    const fileLabel = document.createElement('code');
    fileLabel.textContent = filename;
    title.append(nameNode, fileLabel);
    const description = document.createElement('dd');
    description.innerHTML = credit;
    const isModel = filename.endsWith('.glb');

    if (isModel) totalModels++;

    const creditText = [];
    const walker = document.createTreeWalker(description, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      creditText.push({ node, original: node.textContent });
    }

    const existing = cardsByName.get(englishName);
    if (existing && isModel) {
      const download = document.createElement('a');
      download.className = 'model-download';
      download.href = './assets/' + filename.split('/').map(encodeURIComponent).join('/');
      download.download = '';
      download.append(makeModelIcon(), fileLabel);

      const details = document.createElement('div');
      details.append(...description.childNodes);
      description.classList.add('related-model');
      description.append(download, details);
      existing.card.append(description);
      existing.creditText.push(...creditText);
      existing.hasModel = true;
      existing.filenames.push(filename);

      if (!existing.glbBadge) {
        const glbBadge = document.createElement('span');
        glbBadge.className = 'badge badge-glb';
        glbBadge.textContent = '3D GLB';
        existing.badgeRow.append(glbBadge);
        existing.glbBadge = glbBadge;
      }
      continue;
    }

    const standardName = document.createElement('span');
    standardName.className = 'standard-name';
    standardName.lang = 'en';
    standardName.textContent = englishName;
    fileLabel.before(standardName);

    const badgeRow = document.createElement('div');
    badgeRow.className = 'badge-row';
    const licBadge = document.createElement('span');
    licBadge.className = 'badge ' + (licenseMeta[licKey]?.cls || 'badge-pd');
    badgeRow.append(licBadge);

    let glbBadge = null;
    if (isModel) {
      glbBadge = document.createElement('span');
      glbBadge.className = 'badge badge-glb';
      glbBadge.textContent = '3D GLB';
      badgeRow.append(glbBadge);
    }

    const head = document.createElement('div');
    head.className = 'card-head';
    head.append(title, badgeRow);

    const preview = document.createElement('a');
    preview.className = 'thumbnail';
    const assetHref = './assets/' + filename.split('/').map(encodeURIComponent).join('/');
    preview.href = assetHref;
    let zoomHint = null;
    if (isModel) {
      preview.classList.add('model-file');
      preview.download = '';
      preview.append(makeModelIcon());
    } else {
      const image = document.createElement('img');
      image.src = assetHref;
      image.alt = '';
      image.loading = 'lazy';
      image.decoding = 'async';
      zoomHint = document.createElement('span');
      zoomHint.className = 'thumbnail-zoom-hint';
      preview.append(image, zoomHint);
      preview.addEventListener('click', (e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        lightboxTitle.textContent = nameNode.textContent + ' — ' + filename;
        lightboxImg.src = assetHref;
        lightboxImg.alt = nameNode.textContent;
        lightboxRaw.href = assetHref;
        lightbox.showModal();
      });
    }

    const cardTop = document.createElement('div');
    cardTop.className = 'card-top';
    cardTop.append(preview, head);

    const card = document.createElement('div');
    card.className = 'credit-card';
    card.append(cardTop, description);

    sectionMap.get(catId).grid.append(card);

    const entry = {
      card,
      catId,
      licKey,
      licBadge,
      glbBadge,
      badgeRow,
      nameNode,
      englishName,
      preview,
      zoomHint,
      isModelOnly: isModel,
      hasModel: isModel,
      filenames: [filename],
      creditText,
    };
    cards.push(entry);
    cardsByName.set(englishName, entry);
  }

  return { cards, sectionMap, totalModels, totalFiles: assets.length };
}
