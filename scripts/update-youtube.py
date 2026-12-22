"""Refresh the four latest channel uploads without browser API keys or proxies."""
from html import escape
from pathlib import Path
import re
from urllib.request import Request, urlopen
import xml.etree.ElementTree as ET

CHANNEL_ID = "UCPgTUapYS_TR8BY-wai1OWg"
PAGE = Path(__file__).resolve().parents[1] / "redes.html"
START = "        <!-- youtube-latest:start -->"
END = "        <!-- youtube-latest:end -->"


def render(feed):
    ns = {"atom": "http://www.w3.org/2005/Atom", "yt": "http://www.youtube.com/xml/schemas/2015"}
    entries = ET.fromstring(feed).findall("atom:entry", ns)
    entries.sort(key=lambda entry: entry.findtext("atom:published", default="", namespaces=ns), reverse=True)
    cards = []
    seen = set()
    for entry in entries:
        video_id = entry.findtext("yt:videoId", default="", namespaces=ns)
        title = entry.findtext("atom:title", default="", namespaces=ns).strip()
        if not re.fullmatch(r"[A-Za-z0-9_-]{11}", video_id) or not title or video_id in seen:
            continue
        seen.add(video_id)
        cards.append(f'''          <article class="video-card">
            <div class="video-frame">
              <iframe src="https://www.youtube-nocookie.com/embed/{video_id}?rel=0&amp;playsinline=1" title="{escape(title, quote=True)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
            </div>
            <div class="social-card-copy">
              <span class="topic-tag">GutixChannel</span>
              <h3>{escape(title)}</h3>
              <a class="text-link" href="https://www.youtube.com/watch?v={video_id}" target="_blank" rel="noopener noreferrer">Ver en YouTube <span aria-hidden="true">&#8599;</span></a>
            </div>
          </article>''')
        if len(cards) == 4:
            break
    if len(cards) != 4:
        raise ValueError("Expected four valid uploads; preserving the existing mosaic")
    return START + '\n        <div class="video-grid">\n' + "\n".join(cards) + '\n        </div>\n' + END


def main():
    request = Request(f"https://www.youtube.com/feeds/videos.xml?channel_id={CHANNEL_ID}", headers={"User-Agent": "GutixChannel-Website/1.0"})
    with urlopen(request, timeout=30) as response:
        mosaic = render(response.read())
    source = PAGE.read_text(encoding="utf-8")
    start = source.index(START)
    end = source.index(END, start) + len(END)
    updated = source[:start] + mosaic + source[end:]
    if updated != source:
        PAGE.write_text(updated, encoding="utf-8", newline="\n")


if __name__ == "__main__":
    main()
