(() => {
  "use strict";

  const script = document.currentScript;
  const mode = script.dataset.mode || "today";

  const DATA_URL = "https://yamagen.github.io/aeadj/aead.json";

  const AEAD_URL = "https://aead-search.onrender.com/";

  const host = document.createElement("div");
  script.after(host);

  const root = host.attachShadow({ mode: "open" });

  root.innerHTML = `
<style>
  .card {
    box-sizing: border-box;
    font-family: sans-serif;
    border: 1px solid #ccc;
    border-radius: 8px;
    padding: 16px;
    max-width: 480px;
    background: #fff;
    color: #222;
  }
  .header {
    font-size: 0.85em;
    color: #666;
  }
  .ja {
    font-size: 1.1em;
    margin: 16px 0 6px;
  }
  rt {
    font-size: 0.55em;
    position: relative;
    top: -1px;
  }
  .roman {
    font-size: 0.95em;
    color: #666;
  }
  .en {
    font-size: 1em;
    margin: 12px 0;
  }
  .footer {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-top: 16px;
    font-size: 0.85em;
  }
  button {
    cursor: pointer;
    font-size: 1.2em;
    background: none;
    border: 0;
  }
  a {
    color: #555;
  }
</style>
    <div class="card">
      <div class="header"></div>
      <div class="ja" lang="ja"></div>
      <div class="roman"></div>
      <div class="en"></div>
      <div class="footer">
        <span>
          <a class="entry-link" target="_blank" rel="noopener">[AEAD]</a>
          <a class="search-link" target="_blank" rel="noopener">[AEAD-Search]</a>
        </span>
        <button aria-label="Play Japanese audio">🔊</button>
      </div>

    </div>
  `;

  function today() {
    return new Intl.DateTimeFormat("ja-JP", {
      timeZone: "Asia/Tokyo",
      year: "numeric",
      month: "2-digit",
      day: "2-digit",
    })
      .format(new Date())
      .replaceAll("/", ".");
  }

  function selectEntry(data) {
    if (mode === "random") {
      return data[Math.floor(Math.random() * data.length)];
    }

    const date = today();

    return data.find((e) => e.date === date) || data.filter((e) => e.date <= date).sort((a, b) => b.date.localeCompare(a.date))[0];
  }

  function renderRuby(element, text) {
    const pattern = /\(([^():]+):([^()]+)\)/g;
    let offset = 0;

    for (const match of text.matchAll(pattern)) {
      element.append(text.slice(offset, match.index));

      const ruby = document.createElement("ruby");
      const rt = document.createElement("rt");

      ruby.append(match[1]);
      rt.textContent = match[2];
      ruby.append(rt);

      element.append(ruby);
      offset = match.index + match[0].length;
    }

    element.append(text.slice(offset));
  }

  async function init() {
    try {
      const response = await fetch(DATA_URL);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const entry = selectEntry(data);

      if (!entry) {
        throw new Error("No expression found");
      }

      root.querySelector(".header").textContent = `An Expression A Day — No.${entry.number} — ${entry.date}`;

      renderRuby(root.querySelector(".ja"), entry["expression-ja"]);

      root.querySelector(".roman").textContent = entry["roman-ja"] || "";

      root.querySelector(".en").textContent = entry["expression-en"] || "";

      const reading = entry["expression-ja"].replace(/\(([^():]+):([^()]+)\)/g, "$2");

      root.querySelector(".entry-link").href = AEAD_URL + "?entry=" + entry.number;

      root.querySelector(".search-link").href = AEAD_URL + "?q=" + encodeURIComponent(reading);

      const button = root.querySelector("button");
      const number = String(entry.number).padStart(4, "0");
      const audio = new Audio();

      const hasTTS = "speechSynthesis" in window;
      let mp3Ready = false;
      let japaneseVoice = null;

      function updateButton() {
        button.hidden = !(mp3Ready || japaneseVoice);
      }

      function updateVoice() {
        japaneseVoice = hasTTS ? speechSynthesis.getVoices().find((v) => /^ja(-|$)/i.test(v.lang)) || null : null;

        updateButton();
      }

      button.hidden = true;

      if (hasTTS) {
        speechSynthesis.addEventListener("voiceschanged", updateVoice);
        updateVoice();
      }

      audio.addEventListener("canplay", () => {
        mp3Ready = true;
        updateButton();
      });

      audio.addEventListener("error", () => {
        mp3Ready = false;
        updateButton();
      });

      audio.preload = "auto";
      audio.src = new URL(`mp3/${number}.mp3`, script.src).href;

      button.addEventListener("click", async () => {
        if (hasTTS) speechSynthesis.cancel();

        if (mp3Ready) {
          try {
            audio.currentTime = 0;
            await audio.play();
            return;
          } catch {
            mp3Ready = false;
            updateButton();
          }
        }

        if (japaneseVoice) {
          const speech = new SpeechSynthesisUtterance(entry["roman-ja"]);
          speech.lang = "ja-JP";
          speech.voice = japaneseVoice;
          speechSynthesis.speak(speech);
        }
      });
    } catch (error) {
      root.querySelector(".card").textContent = "AEAD: " + error.message;
    }
  }

  init();
})();
