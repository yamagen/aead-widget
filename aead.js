(() => {
  "use strict";

  const script = document.currentScript;
  const mode = script.dataset.mode || "today";

  const DATA_URL = location.hostname === "localhost" ? new URL("../aeadj/aead.json", location.href).href : "https://yamagen.github.io/aeadj/aead.json";

  const AEAD_URL = "https://aead-search.onrender.com/";

  const base = new URL(".", script.src);
  const jlpt = Number(script.dataset.jlpt || 0);
  const kanjiURL = new URL("kanji-jlpt.json", base);
  const converterURL = new URL("js/rom2hil.js", base);
  let quizMode = "browse";
  function loadConverter() {
    if (typeof window.roman2hiragana === "function") {
      return Promise.resolve();
    }

    if (!window.__aqadConverterPromise) {
      window.__aqadConverterPromise = new Promise((resolve, reject) => {
        const s = document.createElement("script");

        s.src = converterURL.href;
        s.onload = resolve;
        s.onerror = reject;

        document.head.append(s);
      });
    }

    return window.__aqadConverterPromise;
  }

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
    top: -2px;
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
.modes {
  display: flex;
  gap: 8px;
  margin-top: 12px;
}

.modes button {
  font-size: 0.85em;
  padding: 4px 12px;
  border: 1px solid #aaa;
  border-radius: 4px;
}

.quiz {
  margin-top: 16px;
}

.quiz-input {
  font-family: "Noto Sans Mono CJK JP", monospace;
  font-size: 16px;
  letter-spacing: 0;
  width: 100%;
  box-sizing: border-box;
  padding: 4px 8px;
  border: 0;
  border-bottom: 1px solid #aaa;
  background: transparent;
  color: inherit;
}

.quiz-input::placeholder {
  font-size: 0.8em;
}

.feedback {
  font-family: "Noto Sans Mono CJK JP", monospace;
  font-size: 16px;
  letter-spacing: 0;
  margin-top: 0;
  padding: 0 8px;
}

.feedback span:not(.ok) {
  display: inline-block;
  width: 1em;
  text-align: center;
}

.fbgreen {
  color: #287d45;
}

.fbblue {
  color: #35669a;
}

.choices {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.choice-item {
  font-size: 1.0em;
  padding: 6px 16px;
  border: 1px solid #aaa;
  border-radius: 4px;
  color: inherit;
}

.choice-item:disabled {
  cursor: default;
}

.ok {
  color: #287d45;
  font-weight: bold;
}


.dialogue-ja {font-size:1.2em;line-height:2;margin-top:12px;white-space:pre-line}
.dialogue-roman,.dialogue-en {white-space:pre-line}
.spot {text-decoration:underline;text-underline-offset:4px}
.notes {border-top:1px solid #ddd;margin-top:16px;padding-top:12px;font-size:.95em}
[hidden] {display:none!important}
.heading-line { margin: 16px 0 6px; }
.heading-line .ja { margin: 0; }
.dialogue-line { margin-top: 12px; }
.dialogue-line .dialogue-ja { margin: 0; }
.heading-speaker, .conversation-speaker { display: inline-block; vertical-align: baseline; white-space: nowrap; }
</style>
    <div class="card">
      <div class="header"></div>
      <div class="heading-line"><span class="ja" lang="ja"></span> <button class="heading-speaker" aria-label="Play Japanese audio">🔊</button></div>
      <div class="roman"></div>
      <div class="en"></div>
      <div class="modes" hidden><button class="browse-button">Browse</button><button class="type-button">Type</button><button class="choice-button">Choice</button></div>
      <div class="dialogue-line"><span class="dialogue-ja"></span> <button class="conversation-speaker" aria-label="Play conversation" hidden>🔊</button></div><div class="dialogue-roman roman"></div><div class="dialogue-en en"></div><div class="quiz"></div><div class="feedback" aria-live="polite"></div><div class="notes" hidden></div>
      <div class="footer">
        <span>
          <a class="entry-link" target="_blank" rel="noopener">[AEAD]</a>
          <a class="search-link" target="_blank" rel="noopener">[AEAD-Search]</a>
        </span>
        
        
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

  async function filterJLPT(data) {
    if (jlpt === 0) {
      return data;
    }

    const response = await fetch(kanjiURL);

    if (!response.ok) {
      throw new Error(`HTTP ${response.status}`);
    }

    const kanji = await response.json();

    return data.filter((entry) => {
      if (typeof entry?.["expression-ja"] !== "string" || !entry["expression-ja"].trim()) return false;

      const chars = Array.from(entry["expression-ja"].replace(/\(([^():]+):([^()]+)\)/g, "$1")).filter((c) => /\p{Script=Han}/u.test(c));

      return chars.every((c) => kanji[c] >= jlpt);
    });
  }

  function selectEntry(data) {
    const debug = new URLSearchParams(location.search).get("debug");

    if (debug !== null) {
      const entry = data.find((entry) => entry.number === Number(debug));
      if (entry) return entry;
    }

    const date = today();
    const available = data.filter((entry) => entry.date <= date);

    if (mode === "random") {
      return available[Math.floor(Math.random() * available.length)];
    }

    return available.find((e) => e.date === date) || available.sort((a, b) => b.date.localeCompare(a.date))[0];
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

  function renderText(target, text) {
    text = (text || "").replace(/(?:\s+|(?<=」))([A-Z])(?=「|:)/g, "\n$1");
    const pattern = /\(([^():]+):([^()]+)\)|\*([^*]+)\*/g;

    let pos = 0;

    target.replaceChildren();

    for (const match of text.matchAll(pattern)) {
      target.append(document.createTextNode(text.slice(pos, match.index)));

      if (match[1] !== undefined) {
        const ruby = document.createElement("ruby");
        const rt = document.createElement("rt");

        ruby.append(document.createTextNode(match[1]));
        rt.textContent = match[2];
        ruby.append(rt);

        target.append(ruby);
      } else {
        const span = document.createElement("span");

        span.className = "spot";
        renderText(span, match[3]);

        target.append(span);
      }

      pos = match.index + match[0].length;
    }

    target.append(document.createTextNode(text.slice(pos)));
  }

  function checkStrings(user, answer, target) {
    const u = Array.from(user);
    const a = Array.from(answer);
    const len = Math.max(u.length, a.length);
    const correct = user === answer;

    target.replaceChildren();

    for (let i = 0; i < len; i++) {
      const span = document.createElement("span");

      if (u[i] !== undefined && u[i] === a[i]) {
        span.className = "fbred";
        span.textContent = "○";
      } else if (u[i] !== undefined && a.includes(u[i])) {
        span.className = "fbgreen";
        span.textContent = "△";
      } else {
        span.className = "fbblue";
        span.textContent = "×";
      }

      target.append(span);
    }

    if (correct) {
      const span = document.createElement("span");

      span.className = "ok";
      span.textContent = " OK!";
      target.append(span);
    }

    return correct;
  }

  async function renderType(entry) {
    await loadConverter();
    if (quizMode !== "type") return;

    const ja = root.querySelector(".dialogue-ja");
    const roman = root.querySelector(".dialogue-roman");
    const notes = root.querySelector(".notes");
    const feedback = root.querySelector(".feedback");

    renderText(ja, entry["example-ja"]);

    roman.hidden = true;
    notes.hidden = true;
    feedback.replaceChildren();
    feedback.style.marginLeft = "";

    const spot = ja.querySelector(".spot");

    if (!spot) {
      feedback.textContent = "No quiz spot found.";
      return;
    }

    let kanaType = "H";

    const input = document.createElement("input");

    input.type = "text";
    input.inputMode = "latin";
    input.lang = "en";
    input.style.imeMode = "disabled";
    input.className = "quiz-input";
    input.autocomplete = "off";
    input.autocapitalize = "off";
    input.spellcheck = false;
    input.placeholder = "Type in romaji and press Enter";
    input.style.flex = "1";
    input.style.minWidth = "0";

    const toggle = document.createElement("button");

    toggle.type = "button";
    toggle.textContent = "H";
    toggle.style.width = "2em";
    toggle.style.flex = "0 0 2em";
    toggle.style.padding = "0";
    toggle.style.textAlign = "center";
    toggle.style.fontWeight = "bold";
    toggle.style.color = "blue";
    toggle.style.cursor = "pointer";
    toggle.setAttribute("aria-label", "Toggle hiragana and katakana");

    function convertInput() {
      const pos = input.selectionStart;
      const before = window.roman2hiragana(input.value.slice(0, pos), kanaType);
      const after = window.roman2hiragana(input.value.slice(pos), kanaType);

      input.value = before + after;
      input.setSelectionRange(before.length, before.length);
    }

    function toggleKana() {
      if (input.readOnly) return;

      convertInput();

      const pos = input.selectionStart;

      if (input.value.slice(0, pos).endsWith("n")) {
        input.value = input.value.slice(0, pos - 1) + (kanaType === "H" ? "ん" : "ン") + input.value.slice(pos);

        input.setSelectionRange(pos, pos);
      }

      kanaType = kanaType === "H" ? "K" : "H";
      toggle.textContent = kanaType;
      toggle.style.color = kanaType === "H" ? "blue" : "red";

      input.focus();
    }

    toggle.addEventListener("click", toggleKana);

    const row = document.createElement("div");

    row.style.display = "flex";
    row.style.gap = "0.3em";
    row.style.alignItems = "stretch";
    row.append(toggle, input);

    spot.textContent = "＿＿＿＿";

    const hint = document.createElement("div");

    hint.textContent = "IME off. Space or H/K to switch kana.";
    hint.style.fontSize = "0.85rem";
    hint.style.color = "#666";

    root.querySelector(".quiz").replaceChildren(hint, row);

    feedback.style.marginLeft = `${toggle.getBoundingClientRect().width + parseFloat(getComputedStyle(row).columnGap)}px`;

    hint.style.marginLeft = feedback.style.marginLeft;
    hint.style.paddingLeft = "8px";

    input.addEventListener("input", () => {
      convertInput();
      feedback.replaceChildren();
    });

    input.addEventListener("keydown", (event) => {
      if (event.isComposing) return;

      if (event.key === " ") {
        event.preventDefault();
        if (!event.repeat) toggleKana();
        return;
      }

      if (event.key !== "Enter") return;

      event.preventDefault();

      input.value = window.roman2hiragana(input.value, kanaType).replace(/n$/, kanaType === "H" ? "ん" : "ン");

      const correct = checkStrings(input.value, entry.quizKana, feedback);

      if (correct) {
        input.readOnly = true;
        toggle.disabled = true;

        renderText(ja, entry["example-ja"]);

        roman.hidden = false;
        notes.hidden = false;
      }
    });

    input.focus();
  }

  function shuffle(array) {
    const result = [...array];

    for (let i = result.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));

      [result[i], result[j]] = [result[j], result[i]];
    }

    return result;
  }

  function renderChoice(entry) {
    const ja = root.querySelector(".dialogue-ja");
    const roman = root.querySelector(".dialogue-roman");
    const notes = root.querySelector(".notes");
    const quiz = root.querySelector(".quiz");
    const feedback = root.querySelector(".feedback");

    renderText(ja, entry["example-ja"]);

    roman.hidden = true;
    notes.hidden = true;

    quiz.replaceChildren();
    feedback.replaceChildren();

    const spot = ja.querySelector(".spot");

    if (!spot) {
      feedback.textContent = "No quiz spot found.";
      return;
    }

    spot.textContent = "＿＿＿＿";

    const answer = entry.quizAnswer;

    const choices = shuffle([...new Set([answer, ...entry["distractors"]])]);

    const container = document.createElement("div");

    container.className = "choices";

    for (const word of choices) {
      const button = document.createElement("button");

      button.className = "choice-item";
      renderText(button, word);
      button.querySelectorAll("rt").forEach((rt) => {
        rt.style.visibility = "hidden";
      });

      button.addEventListener("click", () => {
        feedback.replaceChildren();

        container.querySelectorAll("rt").forEach((rt) => {
          rt.style.visibility = "visible";
        });

        const span = document.createElement("span");

        if (word === answer) {
          span.className = "ok";
          span.textContent = "○ OK!";

          renderText(ja, entry["example-ja"]);

          roman.hidden = false;
          notes.hidden = false;

          for (const b of container.querySelectorAll("button")) {
            b.disabled = true;
          }
        } else {
          span.className = "fbblue";
          span.textContent = "×";
        }

        feedback.append(span);
      });

      container.append(button);
    }

    quiz.append(container);
  }

  function setupQuiz(entry, number) {
    if (!entry["example-ja"]) return;
    const ja = root.querySelector(".dialogue-ja");
    const roman = root.querySelector(".dialogue-roman");
    const notes = root.querySelector(".notes");
    const modes = root.querySelector(".modes");
    const type = root.querySelector(".type-button");
    const choice = root.querySelector(".choice-button");
    const heading = [".heading-line", ".card > .roman", ".card > .en"].map((sel) => root.querySelector(sel));
    const jp = [...entry["example-ja"].matchAll(/\*([^*]+)\*/g)];
    const ro = [...(entry["example-roman"] || "").matchAll(/\*([^*]+)\*/g)];
    entry.quizAnswer = jp.length === 1 ? jp[0][1] : "";
    const browse = () => {
      quizMode = "browse";
      heading.forEach((el) => (el.hidden = false));
      renderText(ja, entry["example-ja"]);
      roman.hidden = false;
      notes.hidden = !entry["notes-en"];
      root.querySelector(".quiz").replaceChildren();
      root.querySelector(".feedback").replaceChildren();
    };
    const start = (mode) => {
      quizMode = mode;
      heading.forEach((el) => (el.hidden = true));
      root.querySelector(".quiz").replaceChildren();
      root.querySelector(".feedback").replaceChildren();
    };
    renderText(roman, entry["example-roman"]);
    root.querySelector(".dialogue-en").textContent = (entry["example-en"] || "").replace(/\s+([A-Z])(?=:)/g, "\n$1");
    notes.textContent = entry["notes-en"] || "";
    browse();
    type.hidden = true;
    choice.hidden = !entry.quizAnswer || !Array.isArray(entry.distractors) || !entry.distractors.length;
    modes.hidden = choice.hidden && !(entry.quizAnswer && ro.length === 1);
    if (entry.quizAnswer && ro.length === 1) {
      loadConverter()
        .then(() => {
          entry.quizKana = entry["kana-ja"] || window.roman2hiragana(ro[0][1].toLowerCase().replace(/\s+/g, ""), "H").replace(/n$/, "ん");
          type.hidden = !entry.quizKana;
        })
        .catch(console.error);
    }
    root.querySelector(".browse-button").addEventListener("click", browse);
    type.addEventListener("click", () => {
      start("type");
      renderType(entry).catch(console.error);
    });
    choice.addEventListener("click", () => {
      start("choice");
      renderChoice(entry);
    });
    const speaker = root.querySelector(".conversation-speaker");
    const audio = new Audio();
    audio.addEventListener("canplay", () => (speaker.hidden = false));
    audio.addEventListener("error", () => (speaker.hidden = true));
    audio.preload = "auto";
    audio.src = new URL("mp3/" + number + "c.mp3", base).href;
    speaker.addEventListener("click", () => {
      audio.currentTime = 0;
      audio.play().catch(console.error);
    });
  }

  async function init() {
    try {
      const response = await fetch(DATA_URL);

      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const debug = new URLSearchParams(location.search).has("debug");
      const entry = selectEntry(debug ? data : await filterJLPT(data));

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

      const button = root.querySelector(".heading-speaker");
      const number = String(entry.number).padStart(4, "0");
      setupQuiz(entry, number);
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
