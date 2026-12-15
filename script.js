/* Centralny katalog treści. ID służą do łączenia materiałów między sekcjami. */
const portfolioData = {
  videos: [
    { id: 'video-competition-performance', title: 'Występ konkursowy', category: 'competition', provider: 'youtube', source: 'https://youtu.be/qOIu_mDq7So', thumbnail: 'https://i.ytimg.com/vi/qOIu_mDq7So/hqdefault.jpg', description: 'Nagranie prezentujące wykonanie podczas konkursu.', relatedAchievementIds: [] },
    { id: 'video-piano-performance', title: 'Wykonanie pianistyczne', category: 'concert', provider: 'youtube', source: 'https://www.youtube.com/watch?v=tyUT7_3k7fY', thumbnail: 'https://i.ytimg.com/vi/tyUT7_3k7fY/hqdefault.jpg', description: 'Prezentacja wykonania przy fortepianie.', relatedAchievementIds: [] }
  ],
  achievements: [
    { id: 'achievement-placeholder-01', title: 'I miejsce — turniej „Zakrzów” 2024', category: 'competition', summary: 'I miejsce · 2024', description: 'Armin Kocielnik zdobył I miejsce w I Ogólnopolskim Turnieju Wokalno-Instrumentalnym Dzieci „Zakrzów” w 2024 roku.', coverImage: 'files/images/valid/achivement1.jpg', coverAlt: 'Statuetka za I miejsce w turnieju „Zakrzów” 2024', relatedVideoIds: [], mediaIds: ['gallery-placeholder-03'] },
    { id: 'achievement-placeholder-02', title: 'Nagrody w konkursach wokalno-instrumentalnych', category: 'award', summary: 'Trzy konkursy muzyczne', description: 'Statuetki zdobyte w konkursach „Wolność”, „Zakręcone Nutki” oraz I Ogólnopolskim Konkursie Piosenki Refleksyjnej.', coverImage: 'files/images/valid/achivement2.jpg', coverAlt: 'Statuetki z konkursów „Wolność”, „Zakręcone Nutki” oraz I Ogólnopolskiego Konkursu Piosenki Refleksyjnej', relatedVideoIds: [], mediaIds: ['gallery-placeholder-04'] },
    { id: 'achievement-placeholder-05', title: 'Dwa wyróżnienia specjalne', category: 'award', summary: '„Wolność” i Konkurs Piosenki Refleksyjnej', description: 'Wyróżnienie specjalne w Ogólnopolskim Konkursie Wokalnym „Wolność” w kategorii I oraz w Ogólnopolskim Konkursie Piosenki Refleksyjnej w kategorii dzieci do 9. roku życia.', coverImage: 'files/images/valid/achivement5.jpg', coverAlt: 'Dwa dyplomy za wyróżnienia specjalne w konkursach „Wolność” i Piosenki Refleksyjnej', coverWidth: 1152, coverHeight: 1685, relatedVideoIds: [], mediaIds: ['gallery-placeholder-07'] },
    { id: 'achievement-placeholder-06', title: 'Międzynarodowy Konkurs „Summer Melody” 2026', category: 'award', summary: 'III miejsce · kategoria instrument', description: 'III miejsce w kategorii instrument w Międzynarodowym Konkursie Wokalno-Instrumentalnym „Summer Melody” 2026. Zielona Góra, listopad 2026 · Organizator: Fundacja Kultura Góra.', coverImage: 'files/images/valid/achivement6.jpg', coverAlt: 'Dyplom za III miejsce w kategorii instrument w konkursie „Summer Melody” 2026', coverWidth: 1024, coverHeight: 1510, relatedVideoIds: [], mediaIds: ['gallery-placeholder-08'] },
    { id: 'achievement-placeholder-03', title: 'Pamiątkowe zdjęcie z konkursu', category: 'other', summary: 'Konkurs Piosenki Refleksyjnej', description: 'Pamiątkowa fotografia po konkursie, dokumentująca zdobyte wyróżnienie.', coverImage: 'files/images/valid/achivement3.jpg', coverAlt: 'Pamiątkowe zdjęcie Armina z dyplomem i statuetką po konkursie', relatedVideoIds: [], mediaIds: ['gallery-placeholder-05'] },
    { id: 'achievement-placeholder-04', title: 'Uroczyste wręczenie nagrody', category: 'award', summary: 'Wyróżnienie konkursowe', description: 'Fotografia z uroczystości wręczenia nagród konkursowych.', coverImage: 'files/images/valid/achivement4.jpg', coverAlt: 'Armin podczas uroczystości wręczenia nagrody i dyplomu', relatedVideoIds: [], mediaIds: ['gallery-placeholder-06'] }
  ],
  gallery: Array.from({ length: 8 }, (_, index) => ({
    id: `gallery-placeholder-${String(index + 1).padStart(2, '0')}`,
    title: ['Występ przy fortepianie', 'Dyplom po wydarzeniu', 'I miejsce — turniej „Zakrzów” 2024', 'Statuetki z konkursów muzycznych', 'Wręczenie dyplomu', 'Odbiór nagrody', 'Wyróżnienia specjalne — „Wolność” i Konkurs Piosenki Refleksyjnej', 'III miejsce — „Summer Melody” 2026'][index],
    alt: ['Pianista występuje przy fortepianie na scenie', 'Pianista trzyma dyplom po wydarzeniu', 'Statuetka za I miejsce w turnieju „Zakrzów” 2024', 'Statuetki z festiwalu „Zakrecone Nutki” i konkursów „Wolność” oraz Piosenki Refleksyjnej', 'Wręczenie dyplomu podczas wydarzenia', 'Odbiór nagrody podczas wydarzenia', 'Dyplomy za wyróżnienia specjalne w konkursach „Wolność” i Piosenki Refleksyjnej', 'Dyplom za III miejsce w kategorii instrument w konkursie „Summer Melody” 2026'][index],
    category: ['concert', 'event', 'competition', 'award', 'other', 'award', 'award', 'award'][index],
    relatedAchievementId: index >= 2 ? `achievement-placeholder-${String(index - 1).padStart(2, '0')}` : '',
    src: ['files/images/valid/gallery1.jpg', 'files/images/valid/gallery2.jpg', 'files/images/valid/achivement1.jpg', 'files/images/valid/achivement2.jpg', 'files/images/valid/achivement3.jpg', 'files/images/valid/achivement4.jpg', 'files/images/valid/achivement5.jpg', 'files/images/valid/achivement6.jpg'][index],
    width: [1152, 732, 1004, 1152, 1058, 864, 1152, 1024][index],
    height: [1880, 1499, 1473, 1796, 1760, 1058, 1685, 1510][index]
  }))
};

const labels = {
  videos: { all: 'Wszystkie', concert: 'Występy', competition: 'Konkursy', other: 'Pozostałe' },
  achievements: { all: 'Wszystkie', competition: 'Konkursy', award: 'Nagrody i wyróżnienia', concert: 'Koncerty', other: 'Inne wydarzenia' },
  gallery: { all: 'Wszystkie', concert: 'Koncerty', competition: 'Konkursy', award: 'Nagrody i wyróżnienia', practice: 'Próby', event: 'Wydarzenia', behind: 'Za kulisami' }
};
const state = { videos: { filter: 'all', shown: 3 }, achievements: { filter: 'all', shown: 4 }, gallery: { filter: 'all', shown: portfolioData.gallery.length } };
const categoryNames = { concert: 'Występy', competition: 'Konkursy', other: 'Pozostałe', award: 'Nagrody i wyróżnienia', event: 'Wydarzenia', behind: 'Za kulisami' };
const byId = (list, id) => list.find(item => item.id === id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[char]));
const counts = { videos: 3, achievements: 4, gallery: 8 };

function renderFilters(type) {
  const target = document.getElementById(`${type === 'achievements' ? 'achievement' : type === 'gallery' ? 'gallery' : 'video'}-filters`);
  const available = new Set((type === 'videos' ? portfolioData.videos : type === 'achievements' ? portfolioData.achievements : portfolioData.gallery).map(item => item.category));
  target.innerHTML = Object.entries(labels[type]).filter(([key]) => key === 'all' || available.has(key)).map(([key, label]) => `<button class="filter-button" type="button" data-filter="${key}" aria-pressed="${state[type].filter === key}">${label}</button>`).join('');
  target.addEventListener('click', event => {
    const button = event.target.closest('[data-filter]'); if (!button) return;
    state[type].filter = button.dataset.filter; state[type].shown = type === 'gallery' ? portfolioData.gallery.length : counts[type];
    target.querySelectorAll('[data-filter]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    renderCollection(type);
  });
}
function filtered(type) {
  const data = type === 'videos' ? portfolioData.videos : type === 'achievements' ? portfolioData.achievements : portfolioData.gallery;
  return data.filter(item => state[type].filter === 'all' || item.category === state[type].filter);
}
function animateCardsOpen(grid, cards) {
  if (!cards.length) return;
  cards.forEach(card => {
    card.classList.remove('card-enter');
    card.classList.remove('card-collapse');
    card.removeAttribute('aria-hidden');
    card.inert = false;
    card.style.height = '';
    card.style.minHeight = '';
    card.style.overflow = '';
    card.style.opacity = '';
    card.style.borderWidth = '';
    card.style.padding = '';
    card.style.visibility = 'hidden';
  });
  const measuredHeights = cards.map(card => card.getBoundingClientRect().height);
  const columnCount = Math.max(1, getComputedStyle(grid).gridTemplateColumns.split(' ').length);
  const rowHeights = new Map();
  cards.forEach((card, index) => {
    const row = Math.floor([...grid.children].indexOf(card) / columnCount);
    rowHeights.set(row, Math.max(rowHeights.get(row) || 0, measuredHeights[index]));
  });
  const heights = cards.map(card => rowHeights.get(Math.floor([...grid.children].indexOf(card) / columnCount)));
  cards.forEach(card => {
    card.style.visibility = '';
    card.style.height = '0px';
    card.style.minHeight = '0';
    card.style.overflow = 'hidden';
    card.classList.add('card-expand');
  });
  grid.offsetHeight;
  requestAnimationFrame(() => cards.forEach((card, index) => {
    card.style.height = `${heights[index]}px`;
  }));
  const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500;
  window.setTimeout(() => cards.forEach(card => {
    card.classList.remove('card-expand');
    // Keep the animated row's minimum at zero so content padding cannot
    // trigger a second intrinsic-height adjustment when the animation ends.
    card.style.minHeight = '0';
    card.style.overflow = '';
  }), duration + 40);
}
function videoSurface(video, featured = false) {
  const canPlay = Boolean(video.source);
  const thumbnail = video.thumbnail ? `<img class="media-thumbnail" src="${esc(video.thumbnail)}" alt="" loading="eager" fetchpriority="${featured ? 'high' : 'auto'}" decoding="async">` : '';
  return `<div class="media-frame" data-video-frame="${esc(video.id)}">${thumbnail}<span class="media-label">${canPlay ? 'NAGRANIE' : 'NIEDOSTĘPNE'}</span><button class="play-button" type="button" data-play-video="${esc(video.id)}" aria-label="${canPlay ? 'Odtwórz' : 'Nagranie niedostępne'}: ${esc(video.title)}" ${canPlay ? '' : 'disabled'}>${canPlay ? '▶' : '·'}</button></div>`;
}
function card(type, item, index) {
  if (type === 'videos') return `<article class="media-card card-enter" style="--card-index:${index}">${videoSurface(item)}<div class="card-body"><div class="card-kicker"><span>${esc(categoryNames[item.category])}</span><span>${item.source ? 'NAGRANIE' : 'NIEDOSTĘPNE'}</span></div><h3>${esc(item.title)}</h3><p>${esc(item.description)}</p></div></article>`;
  if (type === 'achievements') {
    const cover = item.coverImage
      ? `<img class="achievement-photo" src="${esc(item.coverImage)}" alt="${esc(item.coverAlt)}" width="${item.coverWidth || 1004}" height="${item.coverHeight || 1473}" loading="lazy">`
      : `<span class="cover-word">DOKUMENTACJA</span>`;
    return `<article class="achievement-card card-enter" style="--card-index:${index}"><span class="abstract-cover alt-${index % 3}${item.coverImage ? ' has-photo' : ''}">${cover}</span><span class="card-body"><span class="card-kicker">${esc(categoryNames[item.category])}<span>${item.coverImage ? 'MATERIAŁ' : 'BRAK ZDJĘCIA'}</span></span><span class="card-title h3">${esc(item.title)}</span><span class="card-summary">${esc(item.summary)}</span><button class="card-arrow achievement-detail-trigger" type="button" data-open-detail="achievement:${esc(item.id)}">Otwórz szczegóły <span>↗</span></button></span></article>`;
  }
  const image = `<img src="${esc(item.src)}" alt="${esc(item.alt)}" width="${item.width}" height="${item.height}" loading="lazy">`;
  return `<figure class="gallery-item card-enter${item.src ? ' has-photo' : ''}" style="--card-index:${index};--tile-ratio:${item.width} / ${item.height}">${image}</figure>`;
}
function layoutGalleryGrid(grid) {
  if (!grid || !grid.children.length || !grid.clientWidth) {
    if (grid) grid.style.height = '0px';
    return;
  }
  const cards = [...grid.children];
  const gridStyle = getComputedStyle(grid);
  const columns = Math.max(1, gridStyle.gridTemplateColumns.split(/\s+/).filter(Boolean).length);
  const columnGap = parseFloat(gridStyle.columnGap) || 0;
  const rowGap = parseFloat(gridStyle.rowGap) || columnGap;
  const columnWidth = (grid.clientWidth - columnGap * (columns - 1)) / columns;
  const columnHeights = Array(columns).fill(0);

  cards.forEach(item => {
    item.style.width = `${columnWidth}px`;
    item.style.left = '0px';
    item.style.top = '0px';
  });
  grid.offsetHeight;

  cards.forEach((item, index) => {
    const column = index < columns ? index : columnHeights.indexOf(Math.min(...columnHeights));
    const top = columnHeights[column];
    item.style.left = `${column * (columnWidth + columnGap)}px`;
    item.style.top = `${top}px`;
    columnHeights[column] = top + item.getBoundingClientRect().height + rowGap;
  });
  grid.style.height = `${Math.max(0, ...columnHeights) - rowGap}px`;
}
function renderCollection(type, append = false, animateItems = true) {
  const dataset = type === 'videos' ? filtered(type).filter(item => item.id !== portfolioData.videos[0]?.id) : filtered(type); const visible = dataset.slice(0, state[type].shown);
  const gridId = type === 'videos' ? 'video-grid' : type === 'achievements' ? 'achievement-grid' : 'gallery-grid';
  const grid = document.getElementById(gridId); const empty = document.getElementById(`${type === 'videos' ? 'video' : type === 'achievements' ? 'achievement' : 'gallery'}-empty`);
  const collapsedCards = append ? [...grid.querySelectorAll('.card-collapse')] : [];
  if (animateItems && collapsedCards.length) animateCardsOpen(grid, collapsedCards);
  const firstIndex = append ? grid.children.length : 0;
  const itemsToRender = append ? visible.slice(firstIndex) : visible;
  const markup = itemsToRender.map((item, index) => card(type, item, firstIndex + index)).join('');
  if (append) grid.insertAdjacentHTML('beforeend', markup);
  else grid.innerHTML = markup;
  if (type === 'gallery') layoutGalleryGrid(grid);
  if (append && animateItems && type !== 'gallery' && itemsToRender.length) {
    animateCardsOpen(grid, [...grid.children].slice(firstIndex));
  }
  empty.hidden = dataset.length > 0;
  const more = document.querySelector(`[data-more="${type}"]`);
  if (more) {
    more.hidden = dataset.length <= counts[type];
    more.textContent = state[type].shown > counts[type] && visible.length >= dataset.length ? 'Pokaż mniej' : 'Pokaż więcej';
    more.setAttribute('aria-expanded', String(state[type].shown > counts[type]));
  }
}
function renderFeatured() {
  const video = portfolioData.videos[0];
  document.getElementById('featured-video').innerHTML = `<article class="featured-card">${videoSurface(video, true)}<div class="card-body"><span class="feature-tag">WYRÓŻNIONE NAGRANIE</span><h3>${esc(video.title)}</h3><p>${esc(video.description)}</p></div></article>`;
}
function relatedMaterials(ids, type) {
  return (ids || []).map(id => byId(type === 'videos' ? portfolioData.videos : portfolioData.gallery, id)).filter(Boolean);
}
function openDetail(kind, id, opener) {
  const item = byId(portfolioData.achievements, id); if (!item) return;
  const videos = relatedMaterials(item.relatedVideoIds, 'videos');
  const dialog = document.getElementById('detail-dialog'); dialog.dataset.opener = '';
  window.lastDialogOpener = opener;
  document.getElementById('dialog-content').innerHTML = `<div class="dialog-content"><p class="eyebrow">OSIĄGNIĘCIE / WYDARZENIE</p><h2 id="dialog-title">${esc(item.title)}</h2><p>${esc(item.description)}</p>${videos.length ? `<div class="dialog-related"><h3>Powiązane materiały</h3><div class="related-list">${videos.map(video => `<a class="related-chip" href="#wykonania" data-close-dialog>▶ ${esc(video.title)}</a>`).join('')}</div></div>` : '<div class="dialog-related" aria-hidden="true"></div>'}</div>`;
  dialog.showModal(); document.body.classList.add('dialog-open'); dialog.querySelector('.dialog-close').focus();
}
function closeDialog(dialog) { if (dialog.open) dialog.close(); document.body.classList.remove('dialog-open'); }
function activatePlayer(id) {
  const video = byId(portfolioData.videos, id); const frame = document.querySelector(`[data-video-frame="${CSS.escape(id)}"]`); if (!video || !video.source || !frame) return;
  document.querySelectorAll('.media-frame video').forEach(player => { if (!frame.contains(player)) player.pause(); });
  let content = '';
  if (video.provider === 'local') content = `<video controls playsinline preload="metadata" src="${esc(video.source)}" aria-label="${esc(video.title)}"></video>`;
  else {
    let url = '';
    if (video.provider === 'youtube') { const match = video.source.match(/(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?v=|embed\/|shorts\/))([\w-]{11})/); if (match) url = `https://www.youtube.com/embed/${match[1]}?autoplay=1`; }
    if (video.provider === 'vimeo') { const match = video.source.match(/vimeo\.com\/(?:video\/)?(\d+)/); if (match) url = `https://player.vimeo.com/video/${match[1]}?autoplay=1`; }
    if (!url) return;
    content = `<iframe src="${url}" title="${esc(video.title)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
  }
  frame.innerHTML = content;
  const localPlayer = frame.querySelector('video');
  if (localPlayer) {
    localPlayer.volume = 0.75;
    localPlayer.play().catch(() => {});
  }
}
document.addEventListener('click', event => {
  const detail = event.target.closest('[data-open-detail]'); if (detail) { const [kind, id] = detail.dataset.openDetail.split(':'); openDetail(kind, id, detail); return; }
  const play = event.target.closest('[data-play-video]'); if (play) activatePlayer(play.dataset.playVideo);
  if (event.target.closest('[data-close-dialog]')) closeDialog(document.getElementById('detail-dialog'));
});
document.querySelectorAll('[data-more]').forEach(button => button.addEventListener('click', () => {
  const type = button.dataset.more;
  const gridId = type === 'videos' ? 'video-grid' : 'achievement-grid';
  const grid = document.getElementById(gridId);
  const collapsing = state[type].shown > counts[type];
  const galleryAnimationToken = type === 'gallery' ? (grid._galleryAnimationToken || 0) + 1 : 0;
  if (type === 'gallery') {
    grid._galleryAnimationToken = galleryAnimationToken;
    grid._galleryHeightAnimation?.cancel();
    grid._galleryHeightAnimation = null;
  }
  if (collapsing) {
    const extraCards = [...grid.children].slice(counts[type]);
    if (type === 'videos') {
      extraCards.forEach(card => card.querySelectorAll('video').forEach(player => player.pause()));
    }
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500;
    button.disabled = true;
    state[type].shown = counts[type];
    button.textContent = 'Pokaż więcej';
    button.setAttribute('aria-expanded', 'false');
    if (type === 'gallery') {
      const startHeight = grid.getBoundingClientRect().height;
      const gridBounds = grid.getBoundingClientRect();
      const measurementGrid = grid.cloneNode(true);
      [...measurementGrid.children].slice(counts[type]).forEach(card => card.remove());
      measurementGrid.removeAttribute('id');
      measurementGrid.style.cssText += `;position:fixed;left:-10000px;top:0;width:${gridBounds.width}px;height:auto;overflow:visible;visibility:hidden`;
      document.body.append(measurementGrid);
      layoutGalleryGrid(measurementGrid);
      const endHeight = measurementGrid.getBoundingClientRect().height;
      measurementGrid.remove();
      grid.style.height = `${startHeight}px`;
      grid.style.overflow = 'hidden';
      extraCards.forEach(card => {
        card.setAttribute('aria-hidden', 'true');
        card.inert = true;
      });
      grid.offsetHeight;
      const animation = grid.animate(
        [{ height: `${startHeight}px` }, { height: `${endHeight}px` }],
        { duration, easing: 'ease', fill: 'forwards' }
      );
      grid._galleryHeightAnimation = animation;
      const cardAnimations = extraCards.map(card => card.animate(
        [
          { clipPath: 'inset(0 0 0 0)', transform: 'scaleY(1)', transformOrigin: 'top', opacity: 1 },
          { clipPath: 'inset(0 0 100% 0)', transform: 'scaleY(0)', transformOrigin: 'top', opacity: 0 }
        ],
        { duration, easing: 'ease', fill: 'forwards' }
      ));
      let collapseFinished = false;
      const finishCollapse = () => {
        if (collapseFinished) return;
        collapseFinished = true;
        if (grid._galleryAnimationToken !== galleryAnimationToken) {
          animation.cancel();
          cardAnimations.forEach(cardAnimation => cardAnimation.cancel());
          return;
        }
        extraCards.forEach(card => card.remove());
        animation.cancel();
        cardAnimations.forEach(cardAnimation => cardAnimation.cancel());
        grid._galleryHeightAnimation = null;
        grid.style.height = '';
        grid.style.overflow = '';
        layoutGalleryGrid(grid);
      };
      animation.onfinish = finishCollapse;
      window.setTimeout(finishCollapse, duration + 80);
      window.setTimeout(() => { button.disabled = false; }, duration + 120);
      return;
    }
    extraCards.forEach(card => {
      card.style.height = `${card.getBoundingClientRect().height}px`;
      card.style.minHeight = '0';
      card.style.overflow = 'hidden';
    });
    grid.offsetHeight;
    requestAnimationFrame(() => extraCards.forEach(card => {
      card.classList.add('card-collapse');
      card.style.height = '0px';
      card.style.opacity = '0';
      card.style.borderWidth = '0';
      card.style.padding = '0';
      card.setAttribute('aria-hidden', 'true');
      card.inert = true;
    }));
    window.setTimeout(() => { button.disabled = false; }, duration + 40);
  } else {
    state[type].shown += counts[type];
    button.disabled = true;
    const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500;
    if (type === 'gallery') {
      const startHeight = grid.getBoundingClientRect().height;
      grid.style.height = `${startHeight}px`;
      grid.style.overflow = 'hidden';
      renderCollection(type, true, false);
      const bounds = grid.getBoundingClientRect();
      const measure = grid.cloneNode(true);
      measure.removeAttribute('id');
      measure.style.cssText += `;position:fixed;left:-10000px;top:0;width:${bounds.width}px;height:auto;overflow:visible;visibility:hidden`;
      document.body.append(measure);
      layoutGalleryGrid(measure);
      const endHeight = measure.getBoundingClientRect().height;
      measure.remove();
      grid.offsetHeight;
      requestAnimationFrame(() => {
        const animation = grid.animate(
          [{ height: `${startHeight}px` }, { height: `${endHeight}px` }],
          { duration, easing: 'ease', fill: 'forwards' }
        );
        grid._galleryHeightAnimation = animation;
        let expansionFinished = false;
        const finishExpansion = () => {
          if (expansionFinished) return;
          expansionFinished = true;
          animation.cancel();
          if (grid._galleryAnimationToken !== galleryAnimationToken) return;
          grid._galleryHeightAnimation = null;
          grid.style.height = '';
          grid.style.overflow = '';
        };
        animation.onfinish = finishExpansion;
        window.setTimeout(finishExpansion, duration + 50);
      });
      window.setTimeout(() => { button.disabled = false; }, duration + 120);
      return;
    }
    const buttonStartTop = type === 'videos' ? null : button.getBoundingClientRect().top;
    renderCollection(type, true);
    if (buttonStartTop !== null) {
      const buttonEndTop = button.getBoundingClientRect().top;
      const travel = buttonStartTop - buttonEndTop;
      if (travel) {
        const buttonAnimation = button.animate(
          [
            { transform: `translateY(${travel}px)` },
            { transform: 'translateY(0)' }
          ],
          { duration, easing: 'ease', fill: 'both' }
        );
        buttonAnimation.onfinish = () => buttonAnimation.cancel();
      }
    }
    window.setTimeout(() => { button.disabled = false; }, duration + 40);
  }
}));
document.querySelector('.dialog-close').addEventListener('click', () => closeDialog(document.getElementById('detail-dialog')));
for (const dialog of document.querySelectorAll('dialog')) {
  dialog.addEventListener('click', event => { if (event.target === dialog) closeDialog(dialog); });
  dialog.addEventListener('close', () => { document.body.classList.remove('dialog-open'); window.lastDialogOpener?.focus?.(); });
}
document.addEventListener('keydown', event => {
  if (event.key === 'Tab') {
    const dialog = document.querySelector('dialog[open]'); if (!dialog) return;
    const focusables = [...dialog.querySelectorAll('button:not(:disabled),a[href],iframe,[tabindex]:not([tabindex="-1"])')]; if (!focusables.length) return;
    const first = focusables[0], last = focusables[focusables.length - 1];
    if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
    else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
  }
});
const menuToggle = document.querySelector('.menu-toggle'); const nav = document.getElementById('primary-nav');
menuToggle.addEventListener('click', () => { const open = menuToggle.getAttribute('aria-expanded') !== 'true'; menuToggle.setAttribute('aria-expanded', String(open)); menuToggle.setAttribute('aria-label', open ? 'Zamknij menu' : 'Otwórz menu'); nav.classList.toggle('is-open', open); });
nav.addEventListener('click', event => { if (event.target.closest('a')) { nav.classList.remove('is-open'); menuToggle.setAttribute('aria-expanded', 'false'); menuToggle.setAttribute('aria-label', 'Otwórz menu'); } });
document.getElementById('year').textContent = new Date().getFullYear();
window.addEventListener('resize', () => {
  document.querySelectorAll('.achievement-card:not(.card-collapse):not(.card-expand), .media-card:not(.card-collapse):not(.card-expand)').forEach(card => {
    card.style.height = '';
  });
  requestAnimationFrame(() => layoutGalleryGrid(document.getElementById('gallery-grid')));
});
document.getElementById('gallery-grid').addEventListener('load', event => {
  if (event.target instanceof HTMLImageElement) {
    const grid = event.currentTarget;
    requestAnimationFrame(() => layoutGalleryGrid(grid));
  }
}, true);
for (const type of ['videos', 'achievements', 'gallery']) { renderFilters(type); renderCollection(type); }
renderFeatured();


