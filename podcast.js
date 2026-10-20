(function () {
  const container = document.querySelector('.podcast-episodes');
  if (!container) return;
  const destination = 'https://gutixchannel.site';
  const dateFormat = new Intl.DateTimeFormat('es-AR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  let pending = false;

  function element(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function render(feed) {
    const seen = new Set();
    const episodes = (Array.isArray(feed?.episodes) ? feed.episodes : [])
      .filter((episode) => episode && typeof episode.title === 'string' && episode.title.trim() && /^\d{4}-\d{2}-\d{2}$/.test(episode.date) && Number.isFinite(Date.parse(episode.date)))
      .sort((a, b) => b.date.localeCompare(a.date))
      .filter((episode) => {
        const key = episode.id || `${episode.date}:${episode.title}`;
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
      }).slice(0, 3);
    if (!episodes.length) throw new Error('No hay episodios disponibles');
    container.replaceChildren(...episodes.map((episode) => {
      const card = element('article', '', 'podcast-episode-card');
      const meta = element('p', '', 'topic-tag');
      const date = element('time', dateFormat.format(new Date(`${episode.date}T00:00:00Z`)));
      date.dateTime = episode.date;
      meta.append(date);
      const seconds = Number(episode.seconds);
      if (Number.isFinite(seconds) && seconds > 0) meta.append(` · ${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, '0')}`);
      const link = element('a', 'Escuchar en GutixChannel →', 'text-link');
      link.href = destination;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      card.append(meta, element('h3', episode.title), element('p', [episode.category, episode.media].filter(Boolean).join(' · ')), link);
      return card;
    }));
  }

  function refresh() {
    if (pending || document.hidden) return;
    pending = true;
    const script = document.createElement('script');
    let finished = false;
    const finish = (failed) => {
      if (finished) return;
      finished = true;
      clearTimeout(timeout);
      script.remove();
      pending = false;
      try {
        if (failed) throw new Error('No se pudo cargar el podcast');
        render(window.GUTIX_SPOTIFY_FEED);
      } catch {
        const message = element('p', 'No se pudieron actualizar los episodios. ');
        const link = element('a', 'Ver los últimos podcasts en GutixChannel');
        link.href = destination;
        link.target = '_blank';
        link.rel = 'noopener noreferrer';
        message.append(link);
        container.replaceChildren(message);
      }
    };
    const timeout = setTimeout(() => finish(true), 15000);
    script.onload = () => finish(false);
    script.onerror = () => finish(true);
    script.src = `${destination}/data/spotify-episodes.js?v=${Date.now()}`;
    document.head.append(script);
  }

  refresh();
  setInterval(refresh, 5 * 60 * 1000);
  document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(); });
})();
