(function () {
  const content = window.siteContent || {};
  const $ = (selector) => document.querySelector(selector);
  const safe = (value) => String(value || "").replace(/[&<>\"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[char]));
  const newsUrl = (value, slug) => {
    try {
      const url = new URL(value);
      if (url.protocol !== "http:" && url.protocol !== "https:") return "https://laredcientifica.com/";
      const articleSlug = String(slug || url.searchParams.get("slug") || url.pathname.split("/").filter(Boolean).pop() || "").trim();
      return articleSlug && articleSlug !== "articulo.html"
        ? `https://laredcientifica.com/articulo.html?slug=${encodeURIComponent(articleSlug)}`
        : "https://laredcientifica.com/";
    } catch {
      return "https://laredcientifica.com/";
    }
  };

  const photoRibbon = $(".hero-collage[data-photo-version]");
  if (photoRibbon) {
    const version = photoRibbon.dataset.photoVersion;
    photoRibbon.querySelectorAll("img").forEach((image) => {
      const source = image.getAttribute("src");
      if (source && !source.includes("?")) image.src = `${source}?v=${version}`;
    });
  }

  function thumbnailForBook(book, size = 500) {
    const driveId = String(book.url || "").match(/\/d\/([^/]+)/)?.[1];
    return book.thumbnail || (driveId ? `https://drive.google.com/thumbnail?id=${driveId}&sz=w${size}` : "");
  }

  function renderBookRibbon() {
    const ribbon = $(".hero-collage[data-book-ribbon]");
    if (!ribbon || !Array.isArray(content.books)) return;

    const candidates = content.books.filter((book) => bookFormat(book) === "PDF" && thumbnailForBook(book) && !/^pdf$/i.test(String(book.title || "").trim()));
    const limit = 28;
    const step = Math.max(1, Math.floor(candidates.length / limit));
    const selected = [];
    for (let index = 0; index < candidates.length && selected.length < limit; index += step) selected.push(candidates[index]);
    if (!selected.length) return;

    ribbon.innerHTML = [...selected, ...selected].map((book) => {
      const title = safe(book.title);
      return `<a class="collage-book" href="${safe(book.url)}" target="_blank" rel="noreferrer" aria-label="Abrir ${title}"><img class="collage-photo" src="${safe(thumbnailForBook(book, 500))}" alt="Portada de ${title}" loading="lazy"></a>`;
    }).join("");

    ribbon.querySelectorAll("img").forEach((image) => {
      image.addEventListener("error", () => image.closest(".collage-book")?.remove());
    });
  }

  function setLinks() {
    document.querySelectorAll("[data-instagram]").forEach((el) => el.href = content.teacher.instagramUrl);
    document.querySelectorAll("[data-instagram-handle]").forEach((el) => el.textContent = content.teacher.instagram);
    document.querySelectorAll("[data-linkedin]").forEach((el) => el.href = content.teacher.linkedinUrl);
    document.querySelectorAll("[data-linkedin-handle]").forEach((el) => el.textContent = content.teacher.linkedin);
    document.querySelectorAll("[data-facebook]").forEach((el) => el.href = content.teacher.facebookUrl);
    document.querySelectorAll("[data-facebook-handle]").forEach((el) => el.textContent = content.teacher.facebook);
    document.querySelectorAll("[data-reddit]").forEach((el) => el.href = content.teacher.redditUrl);
    document.querySelectorAll("[data-reddit-handle]").forEach((el) => el.textContent = content.teacher.reddit);
    document.querySelectorAll("[data-x]").forEach((el) => el.href = content.teacher.xUrl);
    document.querySelectorAll("[data-x-handle]").forEach((el) => el.textContent = content.teacher.x);
    document.querySelectorAll("[data-podcast]").forEach((el) => el.href = content.teacher.podcastUrl);
    document.querySelectorAll("[data-podcast-handle]").forEach((el) => el.textContent = content.teacher.podcast);
    document.querySelectorAll("[data-youtube]").forEach((el) => el.href = content.teacher.youtubeUrl);
    document.querySelectorAll("[data-youtube-handle]").forEach((el) => el.textContent = content.teacher.youtube);
    document.querySelectorAll("[data-radio]").forEach((el) => el.href = content.teacher.radioUrl);
    document.querySelectorAll("[data-radio-handle]").forEach((el) => el.textContent = content.teacher.radio);
    document.querySelectorAll("[data-donation]").forEach((el) => el.href = content.teacher.donationUrl);
    document.querySelectorAll(".brand > span:last-child").forEach((el) => el.innerHTML = `${safe(content.teacher.name)}<br><em>en la web</em>`);
  }

  function initLanguageSelector() {
    const nav = document.querySelector(".nav");
    const navLinks = nav?.querySelector(".nav-links");
    if (!navLinks || document.querySelector("#google_translate_element")) return;

    const languageControl = document.createElement("div");
    languageControl.className = "language-selector";
    languageControl.setAttribute("aria-label", "Seleccionar idioma");
    languageControl.innerHTML = '<span aria-hidden="true">文</span><div id="google_translate_element"></div>';
    navLinks.appendChild(languageControl);

    window.googleTranslateElementInit = () => {
      if (!window.google?.translate?.TranslateElement) return;
      new window.google.translate.TranslateElement({
        pageLanguage: "es",
        includedLanguages: "es,en,pt,fr,it,de",
        autoDisplay: false
      }, "google_translate_element");
    };

    const translatorScript = document.createElement("script");
    translatorScript.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    translatorScript.async = true;
    document.head.appendChild(translatorScript);
  }
  function initMobileDrawer() {
    const menu = $(".menu-toggle");
    const links = $(".nav-links");
    if (!menu || !links || links.dataset.drawerInitialized === "true") return;
    links.dataset.drawerInitialized = "true";

    let closeButton = links.querySelector(".drawer-close");
    if (!closeButton) {
      closeButton = document.createElement("button");
      closeButton.className = "drawer-close";
      closeButton.type = "button";
      closeButton.setAttribute("aria-label", "Cerrar menú");
      closeButton.innerHTML = '<span aria-hidden="true">×</span>';
      links.prepend(closeButton);
    }

    let backdrop = document.querySelector(".nav-drawer-backdrop");
    if (!backdrop) {
      backdrop = document.createElement("button");
      backdrop.className = "nav-drawer-backdrop";
      backdrop.type = "button";
      backdrop.setAttribute("aria-label", "Cerrar menú");
      document.body.appendChild(backdrop);
    }

    const setOpen = (open) => {
      links.classList.toggle("open", open);
      backdrop.classList.toggle("open", open);
      document.body.classList.toggle("drawer-open", open);
      menu.setAttribute("aria-expanded", String(open));
      menu.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
      if (open) closeButton.focus();
    };

    menu.addEventListener("click", () => setOpen(!links.classList.contains("open")));
    closeButton.addEventListener("click", () => setOpen(false));
    backdrop.addEventListener("click", () => setOpen(false));
    links.addEventListener("click", (event) => {
      if (event.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && links.classList.contains("open")) setOpen(false);
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && links.classList.contains("open")) setOpen(false);
    });
  }
  function hydrateSocialPreviews() {
    const networkName = (preview) => {
      if (preview.classList.contains("instagram-preview")) return "Instagram";
      if (preview.classList.contains("facebook-preview")) return "Facebook";
      if (preview.classList.contains("linkedin-preview")) return "LinkedIn";
      if (preview.classList.contains("x-preview")) return "X";
      if (preview.classList.contains("podcast-preview")) return "Podcast";
      return "Red social";
    };
    document.querySelectorAll(".instagram-card .instagram-preview,.network-card .network-preview").forEach((preview) => {
      if (preview.dataset.previewReady) return;
      const card = preview.closest(".instagram-card,.network-card");
      const copy = card && card.querySelector(".social-card-copy");
      if (!copy) return;
      const icon = preview.querySelector("img")?.getAttribute("src") || "";
      const handle = preview.querySelector("span")?.textContent.trim() || "";
      const label = preview.querySelector("strong")?.textContent.trim() || "Post destacado";
      const date = copy.querySelector(".topic-tag")?.textContent.trim() || "";
      const title = copy.querySelector("h3")?.textContent.trim() || label;
      const summary = copy.querySelector("p")?.textContent.trim() || "";
      const link = copy.querySelector("a")?.href || "";
      let host = networkName(preview);
      try { if (link) host = new URL(link).hostname.replace(/^www\./, ""); } catch {}
      preview.dataset.previewReady = "true";
      preview.classList.add("post-preview-panel");
      preview.innerHTML = `<div class="post-preview-card">
        <div class="post-preview-top">
          <img class="post-preview-icon" src="${safe(icon)}" alt="">
          <div><span>${safe(networkName(preview))}</span><b>${safe(handle)}</b></div>
        </div>
        <div class="post-preview-media">
          <small>${safe(date)}</small>
          <strong>${safe(title)}</strong>
        </div>
        <p>${safe(summary)}</p>
        <div class="post-preview-footer"><small>${safe(host)}</small><span>${safe(label)}</span></div>
      </div>`;
    });
  }
  function addShopFooterLink() {
    document.querySelectorAll(".footer-networks").forEach((networks) => {
      if (networks.querySelector(".footer-network-link-shop")) return;
      networks.insertAdjacentHTML("beforeend", `<a class="footer-network-link footer-network-link-shop" href="https://laredcientifica.fans/" target="_blank" rel="noopener noreferrer" aria-label="Abrir La Red Científica SHOP"><img class="footer-network-logo" src="assets/la-red-cientifica-shop.gif" alt="La Red Científica SHOP"></a>`);
    });
  }
  function bookFormat(book) { const explicit = String(book.format || "").toUpperCase(); if (/DOC|WORD/.test(explicit)) return "WORD"; if (explicit.includes("EPUB")) return "EPUB"; if (explicit.includes("PDF")) return "PDF"; const source = `${book.url || ""} ${book.title || ""}`.toLowerCase(); if (/\.docx?(\b|[?#])/.test(source)) return "WORD"; if (/\.epub(\b|[?#])/.test(source)) return "EPUB"; return "PDF"; }
  function subjectForBook(book) {
    const value = `${book.title || ""} ${book.category || ""}`.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    if (/informat|comput|program|software|hardware|redes|ciber|seguridad digital|hacking|kali|linux|devops|base de datos|inteligencia artificial|\bia\b|algoritm|sistema operativo|internet|itil|togaf/.test(value)) return "Informática";
    if (/matem|algebra|geometr|calculo|aritmet|estadistic|probabil|trigonometr|ecuacion|numer|funcion|logaritm|matriz|vector/.test(value)) return "Matemática";
    if (/fisica|mecanic|electric|electromagnet|termodinam|optica|energia|nuclear|radiacion|astronom|cuantic/.test(value)) return "Física";
    if (/quimic|elemento|molecul|atomo|reaccion|estequiometr|organica|inorganica|bioquim|haz.?mat|materiales peligrosos/.test(value)) return "Química";
    if (/biolog|biofisic|genetic|ecolog|botanic|zoolog|microbi|anatom|fisiolog|celul|evolucion|biodivers|ecosistem|biotecnolog/.test(value)) return "Biología";
    if (/educa|didact|pedagog|estudio|docente|aprendiz|ensenanza|escuela|universidad|curricul|evaluacion|aula|manual|guia|clase/.test(value)) return "Educación";
    return "Otros";
  }
  function bookCard(book, index) { const badge = `<span class="file-format file-format-${bookFormat(book).toLowerCase()}">${bookFormat(book)}</span>`; const content = `<span class="cover-type">${safe(book.category)}</span><h3>${safe(book.title)}</h3><span class="cover-author">${safe(book.author)}</span>`; const thumbnail = thumbnailForBook(book, 500); const coverContent = `${thumbnail ? `<img class="book-thumbnail" src="${safe(thumbnail)}" alt="" loading="lazy">` : content}${badge}`; const cover = book.url ? `<a class="book-cover ${safe(book.color)}${thumbnail ? " has-thumbnail" : ""}" href="${safe(book.url)}" target="_blank" rel="noreferrer">${coverContent}</a>` : `<button class="book-cover ${safe(book.color)}" data-book="${index}" type="button">${coverContent}</button>`; return `<article class="book">${cover}<div class="book-meta"><strong>${safe(book.title)}</strong><p>${safe(book.author)}</p></div></article>`; }
  function renderBooks() {
    const list = $("#books-list");
    if (!list) return;
    const subjectOrder = { "Informática": 0, "Matemática": 1, "Física": 2, "Química": 3, "Biología": 4, "Educación": 5, "Otros": 6 };
    const subjectIds = { "Informática": "informatica", "Matemática": "matematica", "Física": "fisica", "Química": "quimica", "Biología": "biologia", "Educación": "educacion", "Otros": "otros" };
    const allBooks = content.books.map((book, index) => ({ ...book, category: subjectForBook(book), index })).sort((first, second) => subjectOrder[first.category] - subjectOrder[second.category] || first.title.localeCompare(second.title, "es"));
    const formatter = new Intl.NumberFormat("es-AR");
    const total = $("#library-total");
    const menu = $("#subject-menu");
    const search = $("#library-search-input");
    const clear = $("#library-search-clear");
    const status = $("#library-search-status");
    const more = $("#show-all-books");
    const pageSize = 8;
    let visibleCount = pageSize;
    const normalize = (value) => String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
    const draw = () => {
      const query = normalize(search?.value).trim();
      const terms = query.split(/\s+/).filter(Boolean);
      const books = terms.length ? allBooks.filter((book) => {
        const searchable = normalize([book.title, book.author, book.category, book.description, book.excerpt, book.format].join(" "));
        return terms.every((term) => searchable.includes(term));
      }) : allBooks;
      const categories = books.reduce((groups, book) => { (groups[book.category] ||= []).push(book); return groups; }, {});
      const visibleBooks = books.slice(0, visibleCount);
      const visibleCategories = visibleBooks.reduce((groups, book) => { (groups[book.category] ||= []).push(book); return groups; }, {});
      if (total) total.textContent = formatter.format(books.length);
      if (menu) menu.innerHTML = Object.entries(visibleCategories).map(([category]) => `<a href="#materia-${subjectIds[category]}"><span>${safe(category)}</span><strong>${formatter.format(categories[category].length)}</strong></a>`).join("");
      list.innerHTML = visibleBooks.length ? Object.entries(visibleCategories).map(([category, items]) => `<section id="materia-${subjectIds[category]}" class="book-category"><h3>${safe(category)} <span>${formatter.format(categories[category].length)} artículos</span></h3><div class="book-grid">${items.map(({ index, ...book }) => bookCard(book, index)).join("")}</div></section>`).join("") : `<div class="library-empty"><h3>No encontramos coincidencias.</h3><p>Probá con otra palabra clave, un autor o una materia.</p></div>`;
      if (clear) clear.hidden = !query;
      if (more) {
        const remaining = books.length - visibleBooks.length;
        more.hidden = remaining <= 0;
        more.innerHTML = remaining > 0 ? `Ver m&aacute;s${remaining < pageSize ? ` (${formatter.format(remaining)})` : ""}` : "Ver m&aacute;s";
      }
      if (status) status.textContent = query ? `Mostrando ${formatter.format(visibleBooks.length)} de ${formatter.format(books.length)} ${books.length === 1 ? "publicación encontrada" : "publicaciones encontradas"} para “${search.value.trim()}”.` : `Mostrando ${formatter.format(visibleBooks.length)} de ${formatter.format(allBooks.length)} publicaciones indexadas.`;
    };
    search?.addEventListener("input", () => { visibleCount = pageSize; draw(); });
    clear?.addEventListener("click", () => { search.value = ""; visibleCount = pageSize; draw(); search.focus(); });
    $("#library-search")?.addEventListener("submit", (event) => event.preventDefault());
    more?.addEventListener("click", () => { visibleCount += pageSize; draw(); });
    draw();
    list.addEventListener("click", (event) => { const button = event.target.closest("[data-book]"); if (button) openBook(content.books[button.dataset.book]); });
  }
  function openBook(book) { const dialog = $("#book-dialog"), target = $("#book-dialog-content"); if (!dialog || !book) return; target.innerHTML = `<div class="dialog-book"><span class="cover-type">${safe(book.category)}</span><h2>${safe(book.title)}</h2><p class="author">${safe(book.author)}</p><blockquote>“${safe(book.excerpt)}”</blockquote><p>${safe(book.description)}</p><p><b>Lectura de muestra.</b> Podés sumar el enlace al material o la ficha completa editando <code>content.js</code>.</p></div>`; dialog.showModal(); }
  function renderTopics(target, limit) { const element = $(target); if (!element) return; const topics = limit ? content.forumTopics.slice(0, limit) : content.forumTopics; element.innerHTML = topics.map((topic) => `<article class="topic"><div><span class="topic-tag">${safe(topic.tag)}</span><h3>${safe(topic.title)}</h3><small>Inició ${safe(topic.author)}</small></div><span class="topic-replies">${safe(topic.replies)} respuestas</span><a class="text-link" href="redes.html#foro" aria-label="Abrir tema">↗</a></article>`).join(""); }
  function renderNews(items = content.news) { const list = $("#news-list"); if (!list || !items) return; list.innerHTML = items.map((item, index) => { const url = newsUrl(item.url); return `<article class="news-item"><span class="news-number">${String(index + 1).padStart(2, "0")}</span><a class="news-thumbnail-link" href="${safe(url)}" target="_blank" rel="noopener noreferrer" aria-label="Leer ${safe(item.title)}"><img class="news-thumbnail" src="${safe(item.image)}" alt="" loading="lazy"></a><div><span class="topic-tag">${safe(item.category)}</span><a class="news-title-link" href="${safe(url)}" target="_blank" rel="noopener noreferrer"><h2>${safe(item.title)}</h2></a><p>${safe(item.excerpt)}</p></div><div class="news-action"><time>${safe(item.date)}</time><a class="text-link" href="${safe(url)}" target="_blank" rel="noopener noreferrer">Leer nota <span>→</span></a></div></article>`; }).join(""); }
  let newsLoading = false;
  let newsRefreshStarted = false;
  async function loadLatestNews() {
    const list = $("#news-list"), updated = $("#news-updated");
    if (!list || !updated || newsLoading) return;
    if (!newsRefreshStarted) {
      newsRefreshStarted = true;
      renderNews();
      setInterval(() => { if (!document.hidden) loadLatestNews(); }, 5 * 60 * 1000);
      document.addEventListener("visibilitychange", () => { if (!document.hidden) loadLatestNews(); });
      window.addEventListener("online", loadLatestNews);
    }
    newsLoading = true;
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 15000);
    try {
      const response = await fetch("https://public-api.wordpress.com/rest/v1.1/sites/laredcientifica.wordpress.com/posts/?number=10&order=DESC&order_by=date&fields=title,URL,slug,date,excerpt,content,featured_image,categories", { cache: "no-store", signal: controller.signal });
      if (!response.ok) throw new Error("No se pudieron cargar las novedades.");
      const data = await response.json();
      const fallbackImages = (content.news || []).map((item) => item.image).filter(Boolean);
      const parser = new DOMParser();
      const plainText = (html) => parser.parseFromString(html || "", "text/html").body.textContent.replace(/\s+/g, " ").trim();
      const news = (data.posts || []).map((post, index) => {
        const category = Object.values(post.categories || {})[0];
        const entryImage = parser.parseFromString(post.content || "", "text/html").querySelector("img")?.src;
        const url = new URL(post.URL);
        if (url.protocol !== "https:" && url.protocol !== "http:") throw new Error("Enlace de publicaci?n inv?lido.");
        return {
          title: plainText(post.title),
          date: new Intl.DateTimeFormat("es-AR", { day: "numeric", month: "long", year: "numeric", timeZone: "America/Argentina/Buenos_Aires" }).format(new Date(post.date)),
          category: category && category.name !== "Sin categor?a" ? plainText(category.name) : "Ciencia",
          excerpt: plainText(post.excerpt).replace(/[?]+$/, "") || "Acced? a la nota completa en La Red Cient?fica.",
          url: newsUrl(url.href, post.slug),
          image: post.featured_image || entryImage || fallbackImages[index % fallbackImages.length] || "assets/la-red-cientifica-presentacion.gif"
        };
      });
      if (!news.length) throw new Error("No hay publicaciones disponibles.");
      renderNews(news);
      list.dataset.liveNews = "true";
      updated.textContent = "Actualizado a las " + new Intl.DateTimeFormat("es-AR", { hour: "2-digit", minute: "2-digit", timeZone: "America/Argentina/Buenos_Aires" }).format(new Date()) + " ? Actualizaci?n autom?tica cada 5 minutos.";
    } catch (error) {
      console.warn("No se pudieron actualizar las novedades.", error);
      updated.textContent = list.dataset.liveNews ? "Mostrando la ?ltima actualizaci?n. Reintentaremos autom?ticamente." : "Mostrando la selecci?n disponible. Reintentaremos autom?ticamente.";
    } finally {
      clearTimeout(timeout);
      newsLoading = false;
    }
  }
  function initForum() {
    const topicList = $("#forum-topic-list"), thread = $("#forum-thread");
    if (!topicList || !thread) return;

    const search = $("#forum-search"), filter = $("#forum-filter"), dialog = $("#forum-topic-dialog"), topicForm = $("#forum-topic-form"), feedback = $("#forum-feedback");
    const storageKey = "pg-forum-state-v2";
    const cloud = content.supabase;
    let selectedId = "";
    let cloudState = null;

    const readState = () => {
      try { return JSON.parse(localStorage.getItem(storageKey)) || { topics: [], replies: {} }; }
      catch { return { topics: [], replies: {} }; }
    };
    const writeState = (state) => localStorage.setItem(storageKey, JSON.stringify(state));
    const makeId = () => `topic-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    async function cloudRequest(path, options = {}) {
      const response = await fetch(`${cloud.url}/rest/v1/${path}`, {
        ...options,
        headers: { apikey: cloud.key, Authorization: `Bearer ${cloud.key}`, "Content-Type": "application/json", ...(options.headers || {}) }
      });
      if (!response.ok) throw new Error(`Supabase respondió ${response.status}`);
      return response.status === 204 ? null : response.json();
    }
    const starterTopics = () => content.forumTopics.map((topic, index) => ({
      ...topic,
      id: `starter-${index + 1}`,
      message: topic.message || "Una pregunta para compartir argumentos, fuentes y experiencias desde el respeto.",
      comments: topic.comments || []
    }));
    const allTopics = () => {
      const state = cloudState || readState();
      const replies = (state.replies || []).reduce ? (state.replies || []).reduce((grouped, reply) => { (grouped[reply.topic_id] ||= []).push(reply); return grouped; }, {}) : (state.replies || {});
      return [...(state.topics || []), ...starterTopics()].map((topic) => ({ ...topic, comments: [...(topic.comments || []), ...(replies[topic.id] || [])] }));
    };
    const visibleTopics = () => {
      const query = (search.value || "").trim().toLocaleLowerCase("es");
      const tag = filter.value;
      return allTopics().filter((topic) => (!tag || topic.tag === tag) && (!query || `${topic.title} ${topic.tag}`.toLocaleLowerCase("es").includes(query)));
    };
    const formatCount = (count) => `${count} ${count === 1 ? "respuesta" : "respuestas"}`;

    function renderFilter() {
      const current = filter.value;
      const tags = [...new Set(allTopics().map((topic) => topic.tag).filter(Boolean))].sort((a, b) => a.localeCompare(b, "es"));
      filter.innerHTML = `<option value="">Todas las categorías</option>${tags.map((tag) => `<option value="${safe(tag)}">${safe(tag)}</option>`).join("")}`;
      filter.value = tags.includes(current) ? current : "";
    }

    function renderTopics() {
      const topics = visibleTopics();
      if (!topics.some((topic) => topic.id === selectedId)) selectedId = topics[0] ? topics[0].id : "";
      $("#forum-topic-count").textContent = `${topics.length} temas`;
      topicList.innerHTML = topics.length ? topics.map((topic) => `<button class="forum-topic-item${topic.id === selectedId ? " is-selected" : ""}" type="button" role="listitem" data-topic-id="${safe(topic.id)}" aria-pressed="${topic.id === selectedId}"><span class="topic-tag">${safe(topic.tag)}</span><strong>${safe(topic.title)}</strong><small>${formatCount(topic.comments.length)}</small></button>`).join("") : `<p class="forum-empty">No encontramos debates con esos criterios.</p>`;
      renderThread(topics.find((topic) => topic.id === selectedId));
    }

    function renderThread(topic) {
      if (!topic) {
        thread.innerHTML = `<div class="forum-thread-empty"><h2>Elegí un tema</h2><p>Probá cambiar la búsqueda o el filtro para encontrar otra conversación.</p></div>`;
        return;
      }
      const replies = topic.comments.map((reply) => `<article class="forum-reply"><header><strong>${safe(reply.author || "Miembro de la comunidad")}</strong></header><p>${safe(reply.message)}</p></article>`).join("") || `<p class="forum-empty">Todavía no hay respuestas. Abrí la conversación con una idea o una fuente.</p>`;
      thread.innerHTML = `<header class="forum-thread-heading"><span class="topic-tag">${safe(topic.tag)}</span><h2>${safe(topic.title)}</h2><p class="post-meta">Inició ${safe(topic.author)} · ${formatCount(topic.comments.length)}</p></header><article class="forum-opening"><p>${safe(topic.message)}</p></article><section class="forum-reply-list" aria-label="Respuestas"><h3>Respuestas</h3>${replies}</section><form id="forum-reply-form" class="forum-reply-form"><h3>Sumá tu mirada</h3><label for="reply-message">Tu respuesta</label><textarea id="reply-message" minlength="3" maxlength="700" placeholder="Escribí un aporte respetuoso y fundamentado" required></textarea><p class="forum-privacy">No publiques información personal ni datos sensibles.</p><button class="button button-dark" type="submit">Publicar respuesta <span>→</span></button></form>`;
    }

    async function publishReply(message) {
      const reply = { author: "Miembro de la comunidad", message };
      try {
        if (cloudState) {
          const created = await cloudRequest("forum_replies", { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify({ topic_id: selectedId, ...reply }) });
          cloudState.replies.push(created[0] || { topic_id: selectedId, ...reply });
          feedback.textContent = "Tu respuesta se publicó para toda la comunidad.";
        } else {
          const state = readState();
          (state.replies ||= {});
          (state.replies[selectedId] ||= []).push(reply);
          writeState(state);
          feedback.textContent = "Tu respuesta se publicó en este navegador. Conectá las tablas de Supabase para compartirla.";
        }
        renderTopics();
      } catch (error) {
        console.error("No se pudo publicar la respuesta.", error);
        feedback.textContent = "No se pudo publicar la respuesta en la base de datos. Intentá nuevamente.";
      }
    }

    topicList.addEventListener("click", (event) => {
      const button = event.target.closest("[data-topic-id]");
      if (!button) return;
      selectedId = button.dataset.topicId;
      renderTopics();
    });
    thread.addEventListener("submit", async (event) => {
      if (event.target.id !== "forum-reply-form") return;
      event.preventDefault();
      const message = $("#reply-message").value.trim();
      if (!message || !event.target.checkValidity()) { event.target.reportValidity(); return; }
      await publishReply(message);
    });
    search.addEventListener("input", renderTopics);
    filter.addEventListener("change", renderTopics);
    $("#new-topic-button").addEventListener("click", () => dialog.showModal());
    document.querySelector("[data-close-dialog]").addEventListener("click", () => dialog.close());
    dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
    topicForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      const title = $("#topic-title").value.trim(), tag = $("#topic-tag").value.trim(), message = $("#topic-message").value.trim();
      if (!title || !tag || !message || !topicForm.checkValidity()) { topicForm.reportValidity(); return; }
      const topic = { id: makeId(), title, tag, message, author: "Miembro de la comunidad", comments: [] };
      try {
        if (cloudState) {
          const created = await cloudRequest("forum_topics", { method: "POST", headers: { Prefer: "return=representation" }, body: JSON.stringify({ title, tag, message, author: topic.author }) });
          topic.id = String(created[0].id);
          cloudState.topics.unshift(topic);
          feedback.textContent = "Tu debate se publicó para toda la comunidad.";
        } else {
          const state = readState();
          state.topics.unshift(topic);
          writeState(state);
          feedback.textContent = "Tu debate se publicó en este navegador. Conectá las tablas de Supabase para compartirlo.";
        }
        selectedId = topic.id;
        topicForm.reset();
        dialog.close();
        renderFilter();
        renderTopics();
      } catch (error) {
        console.error("No se pudo publicar el debate.", error);
        feedback.textContent = "No se pudo publicar el debate en la base de datos. Intentá nuevamente.";
      }
    });

    renderFilter();
    renderTopics();
    if (cloud && cloud.url && cloud.key) {
      Promise.all([
        cloudRequest("forum_topics?select=id,title,tag,message,author,created_at&order=created_at.desc"),
        cloudRequest("forum_replies?select=id,topic_id,message,author,created_at&order=created_at.asc")
      ]).then(([topics, replies]) => {
        cloudState = {
          topics: topics.map((topic) => ({ ...topic, id: String(topic.id) })),
          replies: replies.map((reply) => ({ ...reply, topic_id: String(reply.topic_id) }))
        };
        renderFilter();
        renderTopics();
        feedback.textContent = "Foro conectado a la base de datos.";
      }).catch((error) => {
        console.warn("No se encontraron las tablas del foro en Supabase.", error);
      });
    }
  }
  document.addEventListener("DOMContentLoaded", () => { setLinks(); addShopFooterLink(); hydrateSocialPreviews(); renderBookRibbon(); renderBooks(); renderTopics("#home-forum-list", 3); loadLatestNews(); initForum(); initLanguageSelector(); initMobileDrawer(); const dialog = $("#book-dialog"); if (dialog) { $(".dialog-close").addEventListener("click", () => dialog.close()); dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); }); } });
})();

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".nav-links").forEach((nav) => {
      if (nav.querySelector('a[href="mis-libros.html"]')) return;
      const forumLink = nav.querySelector('a[href="forum.html"]');
      const link = document.createElement("a");
      link.href = "mis-libros.html";
      link.textContent = "Mis libros";
      if (forumLink) nav.insertBefore(link, forumLink);
      else nav.appendChild(link);
    });
  });
})();

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".nav-links").forEach((nav) => {
      if (nav.querySelector('a[href="novedades.html"]')) return;
      const forumLink = nav.querySelector('a[href="forum.html"]');
      const link = document.createElement("a");
      link.href = "novedades.html";
      link.textContent = "Novedades";
      if (location.pathname.endsWith("novedades.html")) link.classList.add("active");
      if (forumLink) nav.insertBefore(link, forumLink);
      else nav.appendChild(link);
    });
  });
})();

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".nav-links").forEach((nav) => {
      const existing = [...nav.querySelectorAll('a[href="redes.html"],a[href="forum.html"]')];
      const link = existing[0] || document.createElement("a");
      link.href = "redes.html";
      link.textContent = "Temas de interés";
      link.classList.toggle("active", location.pathname.endsWith("redes.html") || location.pathname.endsWith("forum.html"));
      existing.slice(1).forEach((duplicate) => duplicate.remove());
      if (!link.parentElement) nav.appendChild(link);
    });
  });
})();

(function () {
  document.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll(".nav-links").forEach((nav) => {
      if (!nav.querySelector('a[href="sobre-mi.html"]')) {
        const aboutLink = document.createElement("a");
        aboutLink.href = "sobre-mi.html";
        aboutLink.textContent = "Sobre mí";
        const contactLink = nav.querySelector('a[href="contacto.html"]');
        nav.insertBefore(aboutLink, contactLink || null);
      }
      if (nav.querySelector('a[href="contacto.html"]')) return;
      const link = document.createElement("a");
      link.href = "contacto.html";
      link.textContent = "Contacto";
      nav.appendChild(link);
    });
  });
})();

(function () {
  const normalizeHref = (anchor) => {
    try {
      const url = new URL(anchor.getAttribute("href") || "", location.href);
      return `${url.pathname.replace(/\/+$/, "") || "/"}${url.hash}`.toLowerCase();
    } catch (_) {
      return (anchor.getAttribute("href") || "").trim().toLowerCase();
    }
  };

  const removeDuplicateNavigation = () => {
    document.querySelectorAll(".nav-links").forEach((nav) => {
      const destinations = new Set();
      nav.querySelectorAll(":scope > a[href]").forEach((anchor) => {
        const destination = normalizeHref(anchor);
        if (destinations.has(destination)) anchor.remove();
        else destinations.add(destination);
      });
    });

    document.querySelectorAll(".nav-drawer-backdrop").forEach((backdrop, index) => {
      if (index > 0) backdrop.remove();
    });
  };

  document.addEventListener("DOMContentLoaded", removeDuplicateNavigation);
  window.addEventListener("pageshow", removeDuplicateNavigation);
})();

(function () {
  const drive = window.siteContent && window.siteContent.googleDrive;
  if (!drive || !drive.apiKey || (!drive.rootFolderId && !drive.rootFolderIds)) return;

  const safe = (value) => String(value || "").replace(/[&<>\"]/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[char]));
  const palette = ["violet", "orange", "blue", "green"];

  function cleanTitle(name) {
    return name.replace(/\.(pdf|epub)$/i, "").replace(/\s*[. ]version\s*\d+$/i, "").replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim();
  }

  function categoryForFolder(name) {
    const normalized = String(name || "").toLowerCase();
    if (/matem|geometr|álgebra|algebra/.test(normalized)) return "Matematica";
    if (/ciber|kali|hacking|seguridad/.test(normalized)) return "Seguridad y emergencias";
    if (/estudio|habilidad|coaching|liderazgo|oratoria|empresarial|hábito|habito|lenguaje corporal/.test(normalized)) return "Educacion";
    if (/bibliograf/.test(normalized)) return "Narrativa";
    if (/ingl[eé]s/.test(normalized)) return "Recursos generales";
    return "Ciencia y tecnologia";
  }

  async function listFolder(folderId) {
    const files = [];
    let pageToken = "";
    do {
      const params = new URLSearchParams({
        key: drive.apiKey,
        q: `'${folderId}' in parents and trashed = false`,
        fields: "nextPageToken,files(id,name,mimeType,thumbnailLink)",
        orderBy: "name_natural",
        pageSize: "1000",
        spaces: "drive"
      });
      if (pageToken) params.set("pageToken", pageToken);
      const response = await fetch(`https://www.googleapis.com/drive/v3/files?${params}`);
      if (!response.ok) throw new Error("No se pudo consultar Google Drive.");
      const data = await response.json();
      files.push(...(data.files || []));
      pageToken = data.nextPageToken || "";
    } while (pageToken);
    return files;
  }

  async function loadDriveBooks() {
    const rootFolderIds = drive.rootFolderIds || [drive.rootFolderId];
    const queue = rootFolderIds.map((id) => ({ id, category: "Recursos generales", root: true }));
    const visited = new Set();
    const books = [];

    while (queue.length) {
      const folder = queue.shift();
      if (visited.has(folder.id)) continue;
      visited.add(folder.id);
      const files = await listFolder(folder.id);

      files.forEach((file) => {
        if (file.mimeType === "application/vnd.google-apps.folder") {
          queue.push({ id: file.id, category: folder.root ? categoryForFolder(file.name) : folder.category, root: false });
          return;
        }
        if (!/^(application\/pdf|application\/epub\+zip)$/.test(file.mimeType)) return;
        books.push({
          title: cleanTitle(file.name),
          author: "Material de consulta",
          category: folder.category,
          description: `Material de consulta de ${folder.category.toLowerCase()}.`,
          excerpt: "Recurso disponible en la biblioteca.",
          color: palette[books.length % palette.length],
          url: `https://drive.google.com/file/d/${file.id}/view`,
          thumbnail: file.thumbnailLink || "",
          format: file.mimeType === "application/epub+zip" ? "EPUB" : "PDF"
        });
      });
    }
    return books;
  }

  function renderDriveBooks(books) {
    const list = document.querySelector("#books-list");
    if (!list || !books.length) return;
    const groups = books.sort((a, b) => a.category.localeCompare(b.category, "es") || a.title.localeCompare(b.title, "es")).reduce((result, book) => {
      (result[book.category] ||= []).push(book);
      return result;
    }, {});
    list.innerHTML = Object.entries(groups).map(([category, items]) => `<section class="book-category"><h3>${safe(category)}</h3><div class="book-grid">${items.map((book) => { const format = book.format === "EPUB" ? "EPUB" : "PDF"; const badge = `<span class="file-format file-format-${format.toLowerCase()}">${format}</span>`; const thumbnail = book.thumbnail ? `<img class="book-thumbnail" src="${safe(book.thumbnail)}" alt="" loading="lazy">` : ""; const coverContent = `${thumbnail || `<span class="cover-type">${safe(book.category)}</span><h3>${safe(book.title)}</h3><span class="cover-author">${safe(book.author)}</span>`}${badge}`; return `<article class="book"><a class="book-cover ${safe(book.color)}${thumbnail ? " has-thumbnail" : ""}" href="${safe(book.url)}" target="_blank" rel="noreferrer">${coverContent}</a><div class="book-meta"><strong>${safe(book.title)}</strong><p>${safe(book.author)}</p></div></article>`; }).join("")}</div></section>`).join("");
  }

  document.addEventListener("DOMContentLoaded", async () => {
    const list = document.querySelector("#books-list");
    if (!list) return;
    try {
      const books = await loadDriveBooks();
      renderDriveBooks(books);
    } catch (error) {
      console.warn("No se pudo actualizar la biblioteca desde Google Drive.", error);
    }
  });
})();
