import { curriculum } from "./data/coreVerbCurriculum.js";

const state = {
  selectedDayId: curriculum.days[0]?.id ?? null,
  selectedWordId: curriculum.days[0]?.words[0]?.id ?? null,
  learnedWords: loadLearnedWords(),
  voices: [],
  selectedVoiceURI: loadSelectedVoiceURI()
};

const heroStatsEl = document.querySelector("#hero-stats");
const dayListEl = document.querySelector("#day-list");
const planListEl = document.querySelector("#plan-list");
const lessonTitleEl = document.querySelector("#lesson-title");
const lessonSummaryEl = document.querySelector("#lesson-summary");
const lessonProgressEl = document.querySelector("#lesson-progress");
const wordGridEl = document.querySelector("#word-grid");
const detailPanelEl = document.querySelector("#detail-panel");

function loadLearnedWords() {
  try {
    const raw = window.localStorage.getItem("speak-everyday-progress");
    return raw ? new Set(JSON.parse(raw)) : new Set();
  } catch {
    return new Set();
  }
}

function loadSelectedVoiceURI() {
  try {
    return window.localStorage.getItem("speak-everyday-voice") ?? "";
  } catch {
    return "";
  }
}

function saveLearnedWords() {
  window.localStorage.setItem(
    "speak-everyday-progress",
    JSON.stringify(Array.from(state.learnedWords))
  );
}

function saveSelectedVoiceURI() {
  window.localStorage.setItem("speak-everyday-voice", state.selectedVoiceURI);
}

function buildGeneratedExample(chunk, zh, index) {
  const specialExamples = {
    "have a problem": { en: "I have a problem with my phone.", zh: "我的手机出了点问题。" },
    "have a good day": { en: "Have a good day at work.", zh: "祝你工作顺利。" },
    "have fun": { en: "We have fun together after class.", zh: "我们下课后一起玩得很开心。" },
    "have time": { en: "I have time this afternoon.", zh: "我今天下午有时间。" },
    "come from": { en: "I come from Shanghai.", zh: "我来自上海。" },
    "go well": { en: "I hope everything goes well.", zh: "我希望一切顺利。" },
    "look forward to": { en: "I look forward to the trip.", zh: "我期待这次旅行。" },
    "make sure": { en: "Please make sure the door is closed.", zh: "请确认门关好了。" },
    "make friends": { en: "It is easy to make friends here.", zh: "在这里交朋友很容易。" },
    "work on": { en: "I am working on it now.", zh: "我现在正在处理这件事。" },
    "work well": { en: "This plan works well for me.", zh: "这个办法对我很管用。" },
    "deal with": { en: "We need to deal with it today.", zh: "我们今天需要处理这件事。" },
    "follow up": { en: "I will follow up tomorrow.", zh: "我明天会继续跟进。" },
    "grow up": { en: "Kids grow up very fast.", zh: "孩子们长得很快。" },
    "run late": { en: "Sorry, I am running late.", zh: "不好意思，我要迟到了。" },
    "show up": { en: "Please show up on time.", zh: "请准时出现。" },
    "have a good day": { en: "Have a good day at work.", zh: "祝你工作顺利。" },
    "pay attention": { en: "Please pay attention in class.", zh: "请上课注意听。" },
    "hope so": { en: "I hope so too.", zh: "我也希望如此。" },
    "believe it or not": { en: "Believe it or not, it is true.", zh: "信不信由你，这是真的。" },
    "save the date": { en: "Please save the date for our dinner.", zh: "请记下我们聚餐的日期。" },
    "call it a day": { en: "Let's call it a day.", zh: "我们今天就到这里吧。" },
    "hold on a second": { en: "Hold on a second, please.", zh: "请稍等一下。" },
    "find out": { en: "Let's find out together.", zh: "我们一起弄清楚吧。" },
    "come with me": { en: "Please come with me.", zh: "请跟我来。" },
    "take care": { en: "Take care on your way home.", zh: "你回家路上小心。" },
    "help yourself": { en: "Please help yourself to some fruit.", zh: "请随便吃点水果。" },
    "keep the change": { en: "Keep the change, please.", zh: "零钱不用找了。" },
    "search online": { en: "I usually search online first.", zh: "我通常先上网查一下。" },
    "remain on the line": { en: "Please remain on the line.", zh: "请不要挂断电话。" },
    "sleep through the night": { en: "I want to sleep through the night.", zh: "我想一觉睡到天亮。" },
    "point out the mistake": { en: "Please point out the mistake.", zh: "请指出这个错误。" },
    "cross at the light": { en: "Please cross at the light.", zh: "请看信号灯过马路。" },
    "offer to pay": { en: "He always offers to pay.", zh: "他总是主动付款。" },
    "return to normal": { en: "Things will return to normal soon.", zh: "事情很快会恢复正常。" },
    "open on weekends": { en: "The store opens on weekends.", zh: "这家店周末营业。" },
    "call in sick": { en: "I called in sick this morning.", zh: "我今天早上打电话请病假了。" },
    "feel the same": { en: "I feel the same way.", zh: "我也有同样的感觉。" },
    "pay by card": { en: "I usually pay by card.", zh: "我通常刷卡付款。" },
    "search online": { en: "I usually search online first.", zh: "我通常先上网查一下。" }
  };

  if (specialExamples[chunk]) {
    return specialExamples[chunk];
  }

  const frames = [
    {
      en: (text) => `I ${text}.`,
      zh: (text) => `我${text}。`
    },
    {
      en: (text) => `We often ${text}.`,
      zh: (text) => `我们经常${text}。`
    },
    {
      en: (text) => `I usually ${text}.`,
      zh: (text) => `我通常${text}。`
    }
  ];

  const frame = frames[index % frames.length];
  return {
    en: frame.en(chunk),
    zh: frame.zh(zh)
  };
}

function getExamplesForWord(word) {
  if (Array.isArray(word.examples) && word.examples.length) {
    return word.examples;
  }

  return word.collocations.slice(0, 10).map((item, index) => {
    return buildGeneratedExample(item.en, item.zh, index);
  });
}

function getDay(dayId) {
  return curriculum.days.find((day) => day.id === dayId) ?? curriculum.days[0];
}

function getWord(day, wordId) {
  return day.words.find((word) => word.id === wordId) ?? day.words[0];
}

function getWordKey(dayId, wordId) {
  return `${dayId}:${wordId}`;
}

function updateHash() {
  const day = getDay(state.selectedDayId);
  const word = getWord(day, state.selectedWordId);
  const hash = `day=${day.id}&word=${word.id}`;
  if (window.location.hash.slice(1) !== hash) {
    window.location.hash = hash;
  }
}

function readHash() {
  const params = new URLSearchParams(window.location.hash.slice(1));
  const dayId = params.get("day");
  const wordId = params.get("word");
  const day = getDay(dayId);
  const word = getWord(day, wordId);
  state.selectedDayId = day.id;
  state.selectedWordId = word.id;
}

function scoreVoice(voice) {
  const normalizedName = voice.name.toLowerCase();
  const normalizedLang = voice.lang.toLowerCase();

  let score = 0;

  if (normalizedLang.startsWith("en-us")) {
    score += 80;
  } else if (normalizedLang.startsWith("en-gb")) {
    score += 70;
  } else if (normalizedLang.startsWith("en")) {
    score += 60;
  }

  if (voice.default) {
    score += 20;
  }

  const preferredNames = [
    "samantha",
    "alex",
    "daniel",
    "fred",
    "serena",
    "karen",
    "moira",
    "tessa",
    "rishi",
    "google us english",
    "google uk english",
    "microsoft aria",
    "microsoft guy",
    "ava",
    "allison"
  ];

  for (const name of preferredNames) {
    if (normalizedName.includes(name)) {
      score += 40;
      break;
    }
  }

  if (
    normalizedName.includes("chinese") ||
    normalizedName.includes("mandarin") ||
    normalizedName.includes("cantonese")
  ) {
    score -= 200;
  }

  return score;
}

function getPreferredVoice() {
  if (!state.voices.length) {
    return null;
  }

  if (state.selectedVoiceURI) {
    const savedVoice = state.voices.find((voice) => voice.voiceURI === state.selectedVoiceURI);
    if (savedVoice) {
      return savedVoice;
    }
  }

  const sortedVoices = [...state.voices].sort((a, b) => scoreVoice(b) - scoreVoice(a));
  return sortedVoices[0] ?? null;
}

function refreshVoices({ rerenderDetail = false } = {}) {
  const voices = window.speechSynthesis?.getVoices?.() ?? [];
  state.voices = voices.filter((voice) => voice.lang.toLowerCase().startsWith("en"));

  if (!state.voices.length) {
    if (rerenderDetail) {
      renderDetail();
    }
    return;
  }

  if (!state.selectedVoiceURI || !state.voices.some((voice) => voice.voiceURI === state.selectedVoiceURI)) {
    state.selectedVoiceURI = getPreferredVoice()?.voiceURI ?? "";
    saveSelectedVoiceURI();
  }

  if (rerenderDetail) {
    renderDetail();
  }
}

function speak(text, mode = "line") {
  if (!("speechSynthesis" in window)) {
    window.alert("当前浏览器不支持朗读功能。");
    return;
  }

  if (!state.voices.length) {
    refreshVoices();
  }

  const preferredVoice = getPreferredVoice();
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.voice = preferredVoice;
  utterance.lang = preferredVoice?.lang ?? "en-US";
  utterance.rate = mode === "word" ? 0.82 : 0.9;
  utterance.pitch = 1;
  window.speechSynthesis.speak(utterance);
}

function renderHeroStats() {
  heroStatsEl.innerHTML = `
    <div class="stat-pill"><strong>${curriculum.totalCoreItems}</strong><span>最终核心内容</span></div>
    <div class="stat-pill"><strong>${curriculum.totalVerbs}</strong><span>核心动词</span></div>
    <div class="stat-pill"><strong>${curriculum.totalChunks}</strong><span>高频 Chunks</span></div>
    <div class="stat-pill"><strong>${curriculum.dailyMinutes}</strong><span>分钟学习</span></div>
  `;
}

function renderPlanList() {
  planListEl.innerHTML = curriculum.coursePlan
    .map(
      (item) => `
        <article class="plan-item">
          <div class="plan-item-head">
            <span class="plan-item-title">${item.title}</span>
            <span class="plan-item-count">${item.count}</span>
          </div>
          <div class="plan-item-note">${item.note}</div>
        </article>
      `
    )
    .join("");
}

function renderDayList() {
  dayListEl.innerHTML = curriculum.days
    .map((day) => {
      const learnedCount = day.words.filter((word) =>
        state.learnedWords.has(getWordKey(day.id, word.id))
      ).length;

      return `
        <button
          class="day-button ${day.id === state.selectedDayId ? "active" : ""}"
          data-day-id="${day.id}"
          type="button"
        >
          <div class="day-button-title">
            <span>${day.title}</span>
            <span>${learnedCount}/${day.words.length}</span>
          </div>
          <div class="day-button-meta">
            <div>第 ${day.dayNumber} 天</div>
            <div>${day.summary}</div>
          </div>
        </button>
      `;
    })
    .join("");
}

function renderLesson() {
  const day = getDay(state.selectedDayId);
  const learnedCount = day.words.filter((word) =>
    state.learnedWords.has(getWordKey(day.id, word.id))
  ).length;

  lessonTitleEl.textContent = day.title;
  lessonSummaryEl.textContent = day.summary;
  lessonProgressEl.textContent = `已掌握 ${learnedCount} / ${day.words.length}`;

  wordGridEl.innerHTML = day.words
    .map((word) => {
      const isLearned = state.learnedWords.has(getWordKey(day.id, word.id));
      return `
        <article
          class="word-card ${word.id === state.selectedWordId ? "active" : ""}"
          data-word-id="${word.id}"
          tabindex="0"
          role="button"
          aria-label="查看 ${word.word} 详情"
        >
          <div class="word-card-header">
                <h3>${word.word}</h3>
                <span class="mini-tag">${word.collocations.length} 个 Chunks</span>
              </div>
          <div class="word-card-ipa">${word.ipa}</div>
          <div class="word-card-meaning">${word.meanings.join(" / ")}</div>
          <div class="word-card-footer">
            <button class="play-line" type="button" data-speak="${word.word}" aria-label="朗读 ${word.word}">
              ▶
            </button>
            <label class="check-label">
              <input
                type="checkbox"
                data-complete-word="${word.id}"
                ${isLearned ? "checked" : ""}
              />
              今日已掌握
            </label>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderDetail() {
  const day = getDay(state.selectedDayId);
  const word = getWord(day, state.selectedWordId);
  const activeVoice = getPreferredVoice();
  const examples = getExamplesForWord(word);
  const voiceOptions = state.voices.length
    ? state.voices
        .sort((a, b) => scoreVoice(b) - scoreVoice(a))
        .map(
          (voice) => `
            <option value="${voice.voiceURI}" ${voice.voiceURI === activeVoice?.voiceURI ? "selected" : ""}>
              ${voice.name} (${voice.lang})
            </option>
          `
        )
        .join("")
    : '<option value="">浏览器还没加载到英文语音</option>';
  const supportNote = activeVoice
    ? `当前使用语音：${activeVoice.name}（${activeVoice.lang}）。如果发音还是怪，可以切换下方 voice。`
    : "浏览器语音还没准备好，等一两秒后再试，或刷新页面。";
  const examplesSection = `
      <section class="detail-section">
        <h3>高频例句</h3>
        <div class="line-list">
          ${examples
            .map(
              (item) => `
                <div class="line-item">
                  <div>
                    <div class="line-en">${item.en}</div>
                    <div class="line-zh">${item.zh}</div>
                  </div>
                  <button class="play-line" type="button" data-speak="${item.en}" aria-label="朗读 ${item.en}">
                    ▶
                  </button>
                </div>
              `
            )
            .join("")}
        </div>
      </section>
    `;

  detailPanelEl.innerHTML = `
    <div class="detail-head">
      <div>
        <p class="eyebrow">${day.title}</p>
        <h2 class="detail-word">${word.word}</h2>
        <p class="detail-ipa">${word.ipa}</p>
      </div>
      <div class="detail-actions">
        <button class="audio-button" type="button" id="speak-word-button">朗读单词</button>
        <label class="voice-picker">
          <span>English Voice</span>
          <select id="voice-select">
            ${voiceOptions}
          </select>
        </label>
      </div>
    </div>

    <section class="detail-section">
      <h3>中文意思</h3>
      <div class="meaning-list">
        ${word.meanings
          .map(
            (meaning, index) => `
              <div class="meaning-item">
                <span class="meaning-index">${index + 1}</span>
                <span>${meaning}</span>
              </div>
            `
          )
          .join("")}
      </div>
    </section>

    <section class="detail-section">
      <h3>高频 Chunks</h3>
      <div class="line-list">
        ${word.collocations
          .map(
            (item) => `
              <div class="line-item">
                <div>
                  <div class="line-en">${item.en}</div>
                  <div class="line-zh">${item.zh}</div>
                </div>
                <button class="play-line" type="button" data-speak="${item.en}" aria-label="朗读 ${item.en}">
                  ▶
                </button>
              </div>
            `
          )
          .join("")}
      </div>
    </section>

    ${examplesSection}

    <p class="support-note">${supportNote}</p>
  `;

  detailPanelEl.querySelector("#speak-word-button")?.addEventListener("click", () => {
    speak(word.word, "word");
  });

  detailPanelEl.querySelector("#voice-select")?.addEventListener("change", (event) => {
    state.selectedVoiceURI = event.target.value;
    saveSelectedVoiceURI();
    renderDetail();
    speak(word.word, "word");
  });
}

function rerender() {
  renderHeroStats();
  renderPlanList();
  renderDayList();
  renderLesson();
  renderDetail();
  updateHash();
}

dayListEl.addEventListener("click", (event) => {
  const target = event.target.closest("[data-day-id]");
  if (!target) {
    return;
  }

  state.selectedDayId = target.dataset.dayId;
  state.selectedWordId = getDay(state.selectedDayId).words[0].id;
  rerender();
});

wordGridEl.addEventListener("click", (event) => {
  const card = event.target.closest("[data-word-id]");
  const speakButton = event.target.closest("[data-speak]");
  const checkbox = event.target.closest("[data-complete-word]");

  if (speakButton) {
    speak(speakButton.dataset.speak, "word");
    event.stopPropagation();
    return;
  }

  if (checkbox) {
    const day = getDay(state.selectedDayId);
    const key = getWordKey(day.id, checkbox.dataset.completeWord);
    if (checkbox.checked) {
      state.learnedWords.add(key);
    } else {
      state.learnedWords.delete(key);
    }
    saveLearnedWords();
    renderDayList();
    renderLesson();
    return;
  }

  if (!card) {
    return;
  }

  state.selectedWordId = card.dataset.wordId;
  renderLesson();
  renderDetail();
  updateHash();
});

wordGridEl.addEventListener("keydown", (event) => {
  const card = event.target.closest("[data-word-id]");
  if (!card || !["Enter", " "].includes(event.key)) {
    return;
  }

  event.preventDefault();
  state.selectedWordId = card.dataset.wordId;
  renderLesson();
  renderDetail();
  updateHash();
});

detailPanelEl.addEventListener("click", (event) => {
  const speakButton = event.target.closest("[data-speak]");
  if (!speakButton) {
    return;
  }

  speak(speakButton.dataset.speak);
});

if ("speechSynthesis" in window) {
  refreshVoices({ rerenderDetail: false });
  window.speechSynthesis.addEventListener("voiceschanged", () => {
    refreshVoices({ rerenderDetail: true });
  });
}

window.addEventListener("hashchange", () => {
  readHash();
  rerender();
});

readHash();
rerender();
