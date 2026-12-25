(() => {
  const C = window.PORTFOLIO;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  };
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const pad = (n) => String(n).padStart(2, '0');
  // A project has one video, or a "videos" list (for example V2 and V1 of the same work).
  const videosOf = (p) => p.videos || (p.video ? [{ video: p.video, poster: p.poster, ratio: p.ratio, silent: p.silent }] : []);

  /* ---------- Intro ---------- */
  const displayName = C.name || 'Roblox UI Design';
  $('[data-brand]').textContent = displayName;
  $('[data-role]').textContent = C.role;
  $('[data-intro]').textContent = C.intro;
  $('[data-status]').textContent = C.status;
  $('[data-headline]').textContent = C.headline.join(' ');
  $('[data-foot-name]').textContent = `© ${new Date().getFullYear()} ${displayName}`;
  if (C.name) document.title = `${C.name} | ${C.role}`;

  /* ---------- Overview and projects ---------- */
  const index = $('[data-index]');
  const work = $('[data-work]');

  C.projects.forEach((p, i) => {
    const id = `project-${i + 1}`;
    const vids = videosOf(p);

    const tile = el('a', 'tile');
    tile.href = `#${id}`;
    const thumb = new Image();
    thumb.src = p.cover || (vids[0] && vids[0].poster) || p.photos[0].src;
    thumb.alt = '';
    const info = el('span', 'tile-info');
    info.append(el('b', '', p.title));
    if (p.style) info.append(el('em', '', p.style));
    tile.append(thumb, info);
    index.append(tile);

    const art = el('article', 'project');
    art.id = id;
    art.dataset.a1 = p.colors[0];
    art.dataset.a2 = p.colors[1];

    const head = el('header', 'p-head');
    const titleBox = el('div');
    const eyebrow = el('p', 'p-eyebrow');
    eyebrow.append(el('b', '', pad(i + 1)), el('span', '', p.style ? `${p.style} · ${p.label}` : p.label));
    titleBox.append(eyebrow, el('h2', 'p-title', p.title));
    const side = el('div', 'p-side');
    side.append(el('p', 'p-desc', p.description));
    const tags = el('ul', 'tags');
    p.tags.forEach((t) => tags.append(el('li', '', t)));
    side.append(tags);
    head.append(titleBox, side);
    art.append(head);

    if (vids.length) {
      const row = el('div', vids.length > 1 ? 'videos two' : 'videos');
      vids.forEach((v) => {
        const name = v.label ? `${p.title} ${v.label}` : p.title;
        const card = el('button', 'media-card card-main');
        card.type = 'button';
        card.setAttribute('aria-label', `Play ${name} video${v.silent ? '' : ' with sound'}`);
        card.dataset.view = 'video';
        card.dataset.src = v.video;
        card.dataset.poster = v.poster || '';
        card.style.setProperty('--ratio', v.ratio || 2.31);
        const video = document.createElement('video');
        video.dataset.src = v.video;
        if (v.poster) video.poster = v.poster;
        video.muted = true;
        video.loop = true;
        video.preload = 'none';
        video.setAttribute('playsinline', '');
        video.setAttribute('aria-hidden', 'true');
        card.append(video);
        if (v.label) card.append(el('span', 'ver-chip', v.label));
        card.append(el('span', 'play-chip', v.silent ? 'Watch' : 'Play with sound'));
        row.append(card);
      });
      art.append(row);
    }

    if (p.photos && p.photos.length) {
      const grid = el('div', 'stills');
      p.photos.forEach((ph) => {
        const card = el('button', 'media-card still');
        card.type = 'button';
        card.setAttribute('aria-label', `View full size: ${ph.alt}`);
        card.dataset.view = 'image';
        card.dataset.src = ph.src;
        card.dataset.alt = ph.alt;
        const img = new Image();
        img.src = ph.src;
        img.alt = ph.alt;
        card.append(img);
        grid.append(card);
      });
      art.append(grid);
    }
    work.append(art);
  });

  /* ---------- Contact ---------- */
  const toast = $('.toast');
  let toastTimer;
  const showToast = (msg) => {
    toast.textContent = msg;
    toast.classList.add('on');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('on'), 2200);
  };
  if (C.discord) {
    $('[data-contact]').hidden = false;
    $('[data-contact-link]').hidden = false;
    $('[data-copy-label]').textContent = `Copy Discord: ${C.discord}`;
    (C.links || []).forEach((l) => {
      const li = el('li');
      const a = el('a', '', l.label);
      a.href = l.url;
      a.target = '_blank';
      a.rel = 'noopener';
      li.append(a);
      $('[data-links]').append(li);
    });
  }
  $('[data-copy]').addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(C.discord);
      showToast('Discord username copied');
    } catch {
      showToast(`Discord: ${C.discord}`);
    }
  });

  /* ---------- Previews play only while on screen ---------- */
  let viewerOpen = false;
  const previews = $$('.card-main video');
  const load = (v) => { if (!v.getAttribute('src')) v.src = v.dataset.src; };
  if (!reduced) {
    const vis = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        e.target.dataset.visible = e.isIntersecting ? '1' : '';
        if (e.isIntersecting && !viewerOpen) { load(e.target); e.target.play().catch(() => {}); }
        else e.target.pause();
      });
    }, { threshold: 0.2 });
    previews.forEach((v) => vis.observe(v));
  }

  /* ---------- Page colour follows the project on screen ---------- */
  const root = document.documentElement;
  const colour = new IntersectionObserver((entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      root.style.setProperty('--a1', e.target.dataset.a1);
      root.style.setProperty('--a2', e.target.dataset.a2);
    });
  }, { rootMargin: '-45% 0px -45% 0px' });
  $$('.project').forEach((a) => colour.observe(a));

  /* ---------- Viewer: step through one project's videos and photos ---------- */
  const dialog = $('.lightbox');
  const stage = $('.lb-stage');
  let group = [];
  let at = 0;
  let origin = null;

  const clearStage = () => {
    const v = $('video', stage);
    if (v) { v.pause(); v.removeAttribute('src'); v.load(); }
    stage.replaceChildren();
  };
  const show = (i) => {
    at = (i + group.length) % group.length;
    const card = group[at];
    let media;
    if (card.dataset.view === 'video') {
      media = document.createElement('video');
      media.controls = true;
      media.playsInline = true;
      media.autoplay = true;
      if (card.dataset.poster) media.poster = card.dataset.poster;
    } else {
      media = new Image();
      media.alt = card.dataset.alt || '';
    }
    media.className = 'lb-media';
    media.src = card.dataset.src;
    clearStage();
    stage.append(media);
    $('.lb-count').textContent = `${at + 1} / ${group.length}`;
  };
  $$('[data-view]').forEach((card) => card.addEventListener('click', () => {
    origin = card;
    group = $$('[data-view]', card.closest('.project'));
    viewerOpen = true;
    previews.forEach((v) => v.pause());
    dialog.showModal();
    root.classList.add('locked');
    show(group.indexOf(card));
  }));
  dialog.addEventListener('close', () => {
    clearStage();
    viewerOpen = false;
    root.classList.remove('locked');
    if (!reduced) previews.forEach((v) => { if (v.dataset.visible === '1') v.play().catch(() => {}); });
    if (origin) origin.focus({ preventScroll: true });
  });
  $('.lb-close').addEventListener('click', () => dialog.close());
  $('.lb-prev').addEventListener('click', () => show(at - 1));
  $('.lb-next').addEventListener('click', () => show(at + 1));
  dialog.addEventListener('click', (e) => { if (e.target === dialog || e.target === stage) dialog.close(); });
  dialog.addEventListener('keydown', (e) => {
    // While a video has focus the arrow keys belong to it (seeking).
    if (e.target.tagName === 'VIDEO') return;
    if (e.key === 'ArrowLeft') show(at - 1);
    if (e.key === 'ArrowRight') show(at + 1);
  });
})();
