/* Centralny katalog treści. ID służą do łączenia materiałów między sekcjami. */
const portfolioData = {
  videos: [
    { id: 'video-competition-performance', title: 'Występ konkursowy', category: 'competition', provider: 'youtube', source: 'https://youtu.be/qOIu_mDq7So', thumbnail: 'https://i.ytimg.com/vi/qOIu_mDq7So/hqdefault.jpg', relatedAchievementIds: [] },
    { id: 'video-piano-performance', title: 'Wykonanie pianistyczne', category: 'concert', provider: 'youtube', source: 'https://www.youtube.com/watch?v=tyUT7_3k7fY', thumbnail: 'https://i.ytimg.com/vi/tyUT7_3k7fY/hqdefault.jpg', relatedAchievementIds: [] },
    { id: 'video-performance-3', title: 'Występ na osiemnastce', tag: 'Występ', category: 'concert', provider: 'youtube', source: 'https://youtu.be/Mj1j3X8XbYI', thumbnail: 'https://i.ytimg.com/vi/Mj1j3X8XbYI/hqdefault.jpg', relatedAchievementIds: [] },
    { id: 'video-carol-contest', title: 'Konkurs kolędniczy', category: 'competition', provider: 'youtube', source: 'https://youtu.be/-5liyWhmd0w', thumbnail: 'https://i.ytimg.com/vi/-5liyWhmd0w/hqdefault.jpg', relatedAchievementIds: [] },
    { id: 'video-home-performance-vocal-backing', title: 'Wykonanie domowe z podkładem wokalnym', category: 'concert', provider: 'youtube', source: 'https://youtu.be/qLAaPGnoTZA', thumbnail: 'https://i.ytimg.com/vi/qLAaPGnoTZA/hqdefault.jpg', relatedAchievementIds: [] },
    { id: 'video-artistic-performance', title: 'Występ artystyczny', category: 'concert', provider: 'youtube', source: 'https://youtu.be/z418sbvo_nc', thumbnail: 'https://i.ytimg.com/vi/z418sbvo_nc/hqdefault.jpg', relatedAchievementIds: [] },
    { id: 'video-piano-performance-7', title: 'Występ na Jarmarku Świątecznym', category: 'concert', provider: 'youtube', source: 'https://youtu.be/pJX7rxrMZtE', thumbnail: 'https://i.ytimg.com/vi/pJX7rxrMZtE/hqdefault.jpg', relatedAchievementIds: [] },
    { id: 'video-piano-performance-8', title: 'Konkurs Bolesław', category: 'concert', provider: 'youtube', source: 'https://youtu.be/3p0NoxlRRRU', thumbnail: 'https://i.ytimg.com/vi/3p0NoxlRRRU/hqdefault.jpg', relatedAchievementIds: [] },
    { id: 'video-piano-performance-short-9', title: 'Wykonanie w domu', category: 'concert', provider: 'youtube', source: 'https://youtube.com/shorts/6QV5CKdwn5s', thumbnail: 'https://i.ytimg.com/vi/6QV5CKdwn5s/hqdefault.jpg', relatedAchievementIds: [] }
  ],
  achievements: [
    { id: 'achievement-placeholder-01', title: 'Turniej „Zakrzów” 2026', category: 'competition', summary: 'I miejsce', description: 'Armin Kocielnik zdobył I miejsce w I Ogólnopolskim Turnieju Wokalno-Instrumentalnym Dzieci „Zakrzów”.', coverImage: 'files/images/valid/achivement1.jpg', coverAlt: 'Statuetka za I miejsce w turnieju „Zakrzów” 2024', relatedVideoIds: [], mediaIds: ['gallery-placeholder-03'] },
    { id: 'achievement-placeholder-02', title: 'Statuetki z konkursów muzycznych', category: 'award', summary: 'Trzy statuetki konkursowe', description: 'Statuetki zdobyte w Ogólnopolskim Konkursie Piosenki Patriotycznej „Wolność”, I Ogólnopolskim Festiwalu Wokalno-Instrumentalnym „Zakręcone Nutki” (2026) oraz I Ogólnopolskim Konkursie Piosenki Refleksyjnej.', coverImage: 'files/images/valid/achivement2.jpg', coverAlt: 'Statuetki z konkursów „Wolność”, „Zakręcone Nutki” oraz I Ogólnopolskiego Konkursu Piosenki Refleksyjnej', relatedVideoIds: [], mediaIds: ['gallery-placeholder-04'] },
    { id: 'achievement-placeholder-05', title: 'Dwa wyróżnienia specjalne', category: 'award', summary: '„Wolność” · Piosenka Refleksyjna', description: 'Wyróżnienie specjalne w Ogólnopolskim Konkursie Wokalnym „Wolność” (kategoria I) oraz w Ogólnopolskim Konkursie Piosenki Refleksyjnej (kategoria „dzieci do 9. roku życia”).', coverImage: 'files/images/valid/achivement5.jpg', coverAlt: 'Dwa dyplomy za wyróżnienia specjalne w konkursach „Wolność” i Piosenki Refleksyjnej', coverWidth: 1152, coverHeight: 1685, relatedVideoIds: [], mediaIds: ['gallery-placeholder-07'] },
    { id: 'achievement-placeholder-06', title: 'Międzynarodowy Konkurs Wokalno-Instrumentalny „Summer Melody” 2026', category: 'award', summary: 'III miejsce · kategoria instrument', description: 'Konkurs odbył się w Zielonej Górze w listopadzie 2026 roku. Organizatorem była Fundacja Kultura Góra.', coverImage: 'files/images/valid/achivement6.jpg', coverAlt: 'Dyplom za III miejsce w kategorii instrument w konkursie „Summer Melody” 2026', coverWidth: 1024, coverHeight: 1510, relatedVideoIds: [], mediaIds: ['gallery-placeholder-08'] },
    { id: 'achievement-placeholder-03', title: 'Pamiątkowe zdjęcie po konkursie', category: 'other', summary: 'Konkurs Piosenki Refleksyjnej', description: 'Armin z dyplomem po konkursie.', coverImage: 'files/images/valid/achivement3.jpg', coverAlt: 'Pamiątkowe zdjęcie Armina z dyplomem i statuetką po konkursie', relatedVideoIds: [], mediaIds: ['gallery-placeholder-05'] },
    { id: 'achievement-placeholder-04', title: 'Armin z nagrodą konkursową', category: 'award', summary: 'Uroczystość wręczenia nagród', description: 'Fotografia przedstawiająca Armina z nagrodą podczas uroczystości konkursowej.', coverImage: 'files/images/valid/achivement4.jpg', coverAlt: 'Armin prezentuje nagrodę podczas uroczystości konkursowej', relatedVideoIds: [], mediaIds: ['gallery-placeholder-06'] },
    { id: 'achievement-event-kalinowy-dwor', title: 'Występ w domu seniora Kalinowy Dwór', category: 'other', summary: 'Występ muzyczny', description: 'Występ w domu seniora Kalinowy Dwór.', coverImage: 'files/images/valid/event2.jpg', coverAlt: 'Armin grający na keyboardzie podczas występu w domu seniora Kalinowy Dwór', coverWidth: 962, coverHeight: 1388, relatedVideoIds: [], mediaIds: ['gallery-placeholder-09'] },
    { id: 'achievement-concert-senior-day-2026', title: 'Podziękowanie za koncert z okazji Dnia Seniora', category: 'concert', summary: 'Koncert uczniów · Bolesław, 2026', description: 'Podziękowanie dla Armina Kocielnika za udział w Koncercie Uczniów Studia Muzyki Rozrywkowej i Filmowej Janusza Cyzio, przygotowanym we współpracy z Centrum Kultury im. Marii Płonowskiej w Bolesławiu z okazji Dnia Seniora. Bolesław, 12 listopada 2026 roku.', coverImage: 'files/images/valid/achivement7.jpg', coverAlt: 'Podziękowanie dla Armina za udział w koncercie uczniów z okazji Dnia Seniora w Bolesławiu, 12 listopada 2026 roku', coverWidth: 1080, coverHeight: 1920, relatedVideoIds: [], mediaIds: ['gallery-placeholder-10'] },
    { id: 'achievement-digi-form-art-xxii-2026', title: 'XXII Online International Contest Digi-Form-Art Poland', category: 'award', summary: 'III Laureate · fortepian · 2026', description: 'Tytuł „III Laureate” w kategorii wiekowej 7–9 lat (Junior I), w konkurencji solo instrumental music, piano. Wykonany utwór: „Children” Roberta Milesa. XXII Online International Contest Digi-Form-Art Poland, listopad 2026.', coverImage: 'files/images/valid/achivement8.jpg', coverAlt: 'Dyplom Armina Kocielnika: III Laureate w XXII Online International Contest Digi-Form-Art Poland, fortepian, utwór „Children” Roberta Milesa, listopad 2026', coverWidth: 1080, coverHeight: 1920, relatedVideoIds: [], mediaIds: ['gallery-placeholder-11'] },
    { id: 'achievement-art-contest-xxv-2026', title: 'XXV International Art-Contest Online', category: 'award', summary: 'III Laureate · fortepian · 2026', description: 'Tytuł „III Laureate” w kategorii wiekowej 7–9 lat (Junior I), w konkurencji solo instrumental music, piano. Wykonany utwór: „Für Elise” Ludwiga van Beethovena. XXV International Art-Contest Online, listopad 2026.', coverImage: 'files/images/valid/achivement9.jpg', coverAlt: 'Dyplom Armina Kocielnika: III Laureate w XXV International Art-Contest Online, fortepian, utwór „Für Elise” Ludwiga van Beethovena, listopad 2026', coverWidth: 1080, coverHeight: 1920, relatedVideoIds: [], mediaIds: ['gallery-placeholder-12'] },
    { id: 'achievement-song-medal-november-2026', title: 'Wyróżnienie w Ogólnopolskim Wyzwaniu Wokalnym „Piosenka na medal”', category: 'award', summary: 'Kategoria I · edycja listopadowa · 2026', description: 'Dyplom potwierdza wyróżnienie Armina Kocielnika w Ogólnopolskim Wyzwaniu Wokalnym „Piosenka na medal”, kategoria I, edycja listopadowa. Data na dyplomie: 1 grudnia 2026 roku.', coverImage: 'files/images/valid/achivement10.jpg', coverAlt: 'Dyplom potwierdzający wyróżnienie Armina Kocielnika w Ogólnopolskim Wyzwaniu Wokalnym „Piosenka na medal”, kategoria I, edycja listopadowa, 1 grudnia 2026 roku', coverWidth: 2481, coverHeight: 3509, relatedVideoIds: [], mediaIds: ['gallery-placeholder-13'] },
    { id: 'achievement-song-as-a-gift-2026', title: 'Wyróżnienie specjalne — „Piosenka na prezent”', category: 'award', summary: 'Ogólnopolski Konkurs Wokalny · kategoria I · 2026', description: 'Wyróżnienie specjalne w Ogólnopolskim Konkursie Wokalnym „Piosenka na prezent”, kategoria I. Data na dyplomie: 6 grudnia 2026 roku.', coverImage: 'files/images/valid/achivement11.jpg', coverAlt: 'Dyplom Armina Kocielnika za wyróżnienie specjalne w Ogólnopolskim Konkursie Wokalnym „Piosenka na prezent”, kategoria I, 6 grudnia 2026 roku', coverWidth: 1241, coverHeight: 1755, relatedVideoIds: [], mediaIds: ['gallery-placeholder-14'] }
  ],
  gallery: Array.from({ length: 14 }, (_, index) => ({
    id: `gallery-placeholder-${String(index + 1).padStart(2, '0')}`,
    title: ['Konkurs Kolęd i Pastorałek „Kolędujmy Razem”', 'Dyplom za udział w zajęciach gry na pianinie', 'I miejsce — turniej „Zakrzów” 2024', 'Statuetki z konkursów muzycznych', 'Pamiątkowe zdjęcie po konkursie', 'Armin z nagrodą podczas uroczystości', 'Dwa wyróżnienia specjalne', 'III miejsce — „Summer Melody” 2026', 'Występ w domu seniora Kalinowy Dwór', 'Koncert uczniów z okazji Dnia Seniora', 'III Laureate — Digi-Form-Art Poland 2026', 'III Laureate — XXV International Art-Contest 2026', 'Wyróżnienie — „Piosenka na medal”', 'Wyróżnienie specjalne — „Piosenka na prezent”'][index],
    alt: ['Armin podczas Konkursu Kolęd i Pastorałek „Kolędujmy Razem”', 'Dyplom za udział w zajęciach gry na pianinie w roku szkolnym 2025/26', 'Armin prezentuje statuetkę za I miejsce w turnieju „Zakrzów” 2024.', 'Statuetki zdobyte w konkursach muzycznych, w tym „Zakręcone Nutki”.', 'Armin pozuje z dyplomem po konkursie.', 'Armin prezentuje nagrodę podczas uroczystości konkursowej.', 'Dyplomy za wyróżnienia specjalne w konkursach „Wolność” i Piosenki Refleksyjnej', 'Dyplom za III miejsce w kategorii instrument w konkursie „Summer Melody” 2026', 'Armin grający na keyboardzie podczas występu w domu seniora Kalinowy Dwór', 'Podziękowanie za udział Armina w koncercie uczniów z okazji Dnia Seniora w Bolesławiu', 'Dyplom Armina za tytuł III Laureate w konkursie Digi-Form-Art Poland 2026 za wykonanie utworu „Children”', 'Dyplom Armina za tytuł III Laureate w XXV International Art-Contest Online za wykonanie „Für Elise”', 'Dyplom Armina za wyróżnienie w Ogólnopolskim Wyzwaniu Wokalnym „Piosenka na medal”, kategoria I, edycja listopadowa', 'Dyplom Armina za wyróżnienie specjalne w Ogólnopolskim Konkursie Wokalnym „Piosenka na prezent”, kategoria I'][index],
    category: ['concert', 'event', 'competition', 'award', 'other', 'award', 'award', 'award', 'event', 'concert', 'award', 'award', 'award', 'award'][index],
    relatedAchievementId: ['', '', 'achievement-placeholder-01', 'achievement-placeholder-02', 'achievement-placeholder-03', 'achievement-placeholder-04', 'achievement-placeholder-05', 'achievement-placeholder-06', 'achievement-event-kalinowy-dwor', 'achievement-concert-senior-day-2026', 'achievement-digi-form-art-xxii-2026', 'achievement-art-contest-xxv-2026', 'achievement-song-medal-november-2026', 'achievement-song-as-a-gift-2026'][index],
    src: ['files/images/valid/gallery1.jpg', 'files/images/valid/gallery2.jpg', 'files/images/valid/achivement1.jpg', 'files/images/valid/achivement2.jpg', 'files/images/valid/achivement3.jpg', 'files/images/valid/achivement4.jpg', 'files/images/valid/achivement5.jpg', 'files/images/valid/achivement6.jpg', 'files/images/valid/event2.jpg', 'files/images/valid/achivement7.jpg', 'files/images/valid/achivement8.jpg', 'files/images/valid/achivement9.jpg', 'files/images/valid/achivement10.jpg', 'files/images/valid/achivement11.jpg'][index],
    width: [1152, 732, 1004, 1152, 1058, 864, 1152, 1024, 962, 1080, 1080, 1080, 2481, 1241][index],
    height: [1880, 1499, 1473, 1796, 1760, 1058, 1685, 1510, 1388, 1920, 1920, 1920, 3509, 1755][index]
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
    card.classList.remove('card-expand');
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
  });
  grid.offsetHeight;
  const duration = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 500;
  const animations = cards.map((card, index) => card.animate(
    [{ height: '0px' }, { height: `${heights[index]}px` }],
    { duration, easing: 'ease', fill: 'both' }
  ));
  const finish = () => cards.forEach((card, index) => {
    card.style.height = `${heights[index]}px`;
    // Keep the expanded row's minimum at zero to avoid an intrinsic-height
    // adjustment after the animation finishes.
    card.style.minHeight = '0';
    card.style.overflow = '';
    animations[index].cancel();
  });
  if (duration === 0) finish();
  else window.setTimeout(finish, duration + 40);
}
function videoSurface(video, featured = false) {
  const canPlay = Boolean(video.source);
  const thumbnail = video.thumbnail ? `<img class="media-thumbnail" src="${esc(video.thumbnail)}" alt="" loading="eager" fetchpriority="${featured ? 'high' : 'auto'}" decoding="async">` : '';
  return `<div class="media-frame" data-video-frame="${esc(video.id)}">${thumbnail}<span class="media-label">${canPlay ? 'NAGRANIE' : 'NIEDOSTĘPNE'}</span><button class="play-button" type="button" data-play-video="${esc(video.id)}" aria-label="${canPlay ? 'Odtwórz' : 'Nagranie niedostępne'}: ${esc(video.title)}" ${canPlay ? '' : 'disabled'}>${canPlay ? '▶' : '·'}</button></div>`;
}
function card(type, item, index) {
  if (type === 'videos') return `<article class="media-card card-enter" style="--card-index:${index}">${videoSurface(item)}<div class="card-body"><div class="card-kicker"><span>${esc(item.tag || categoryNames[item.category])}</span><span>${item.source ? 'NAGRANIE' : 'NIEDOSTĘPNE'}</span></div><h3>${esc(item.title)}</h3>${item.description ? `<p>${esc(item.description)}</p>` : ''}</div></article>`;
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
  document.getElementById('featured-video').innerHTML = `<article class="featured-card">${videoSurface(video, true)}<div class="card-body"><span class="feature-tag">WYRÓŻNIONE NAGRANIE</span><h3>${esc(video.title)}</h3></div></article>`;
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
    content = `<iframe src="${url}" title="${esc(video.title)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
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
    if (type === 'videos') {
      const startHeight = grid.getBoundingClientRect().height;
      const gridBounds = grid.getBoundingClientRect();
      const measurementGrid = grid.cloneNode(true);
      [...measurementGrid.children].slice(counts[type]).forEach(card => card.remove());
      measurementGrid.querySelectorAll('iframe, video').forEach(player => player.remove());
      measurementGrid.removeAttribute('id');
      measurementGrid.style.cssText += `;position:fixed;left:-10000px;top:0;width:${gridBounds.width}px;height:auto;overflow:visible;visibility:hidden`;
      document.body.append(measurementGrid);
      const endHeight = measurementGrid.getBoundingClientRect().height;
      measurementGrid.remove();

      grid.style.height = `${startHeight}px`;
      grid.style.overflow = 'hidden';
      extraCards.forEach(card => {
        card.setAttribute('aria-hidden', 'true');
        card.inert = true;
      });
      grid.offsetHeight;
      const gridAnimation = grid.animate(
        [{ height: `${startHeight}px` }, { height: `${endHeight}px` }],
        { duration, easing: 'ease', fill: 'forwards' }
      );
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
        extraCards.forEach(card => card.remove());
        gridAnimation.cancel();
        cardAnimations.forEach(animation => animation.cancel());
        grid.style.height = '';
        grid.style.overflow = '';
        button.disabled = false;
      };
      gridAnimation.onfinish = finishCollapse;
      window.setTimeout(finishCollapse, duration + 80);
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
    const expandableItems = type === 'videos'
      ? filtered(type).filter(item => item.id !== portfolioData.videos[0]?.id)
      : filtered(type);
    state[type].shown = expandableItems.length;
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
    const buttonStartTop = button.getBoundingClientRect().top;
    renderCollection(type, true);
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


