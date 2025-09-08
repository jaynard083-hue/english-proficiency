/* ==========================
   TENSES DATA (all 12)
   - formula is an object with positive/negative/question
   - examples grouped (affirmative/negative/interrogative)
   NOTE: This is exact phrasing pulled from your source.
   ========================== */
const TENSES = [
  {
    name: "Present Simple",
    use: "habits, facts, routines, universal truths, and timeless hustle.",
    formula: {
      positive: "Subject + base verb (add -s/-es for he/she/it)",
      negative: "Subject + do/does not + base verb",
      question: "Do/Does + subject + base verb?"
    },
    examples: {
      affirmative: [
        "I grind every morning.",
        "She wakes up at 5 a.m.",
        "They work on weekends."
      ],
      negative: [
        "I do not grind every morning.",
        "She does not wake up at 5 a.m.",
        "They do not work on weekends."
      ],
      interrogative: [
        "Do I grind every morning?",
        "Does she wake up at 5 a.m.?",
        "Do they work on weekends?"
      ]
    }
  },
  {
    name: "Present Continuous",
    use: "actions happening right now, or temporary hustles and current moves.",
    formula: {
      positive: "Subject + am/is/are + verb-ing",
      negative: "Subject + am/is/are not + verb-ing",
      question: "Am/Is/Are + subject + verb-ing?"
    },
    examples: {
      affirmative: [
        "I am learning new strategies.",
        "She is building her empire.",
        "They are designing a new website."
      ],
      negative: [
        "I am not wasting time.",
        "He is not watching TV, he is coding.",
        "We are not giving up."
      ],
      interrogative: [
        "Am I improving daily?",
        "Is she closing deals?",
        "Are they networking online?"
      ]
    }
  },
  {
    name: "Present Perfect",
    use: "actions that started in the past but have impact now. Perfect for results and achievements.",
    formula: {
      positive: "Subject + have/has + past participle",
      negative: "Subject + have/has not + past participle",
      question: "Have/Has + subject + past participle?"
    },
    examples: {
      affirmative: [
        "I have finished my ebook.",
        "She has launched her brand.",
        "They have learned English fluently."
      ],
      negative: [
        "I have not completed the task.",
        "He has not built his website.",
        "We have not won the contest."
      ],
      interrogative: [
        "Have you read my ebook?",
        "Has she trained today?",
        "Have they invested money?"
      ]
    }
  },
  {
    name: "Present Perfect Continuous",
    use: "actions that started in the past and are still ongoing. It shows persistence and consistency.",
    formula: {
      positive: "Subject + have/has been + verb-ing",
      negative: "Subject + have/has not been + verb-ing",
      question: "Have/Has + subject + been + verb-ing?"
    },
    examples: {
      affirmative: [
        "I have been studying English for 3 months.",
        "She has been building her business all year.",
        "They have been working hard since morning."
      ],
      negative: [
        "I have not been practicing lately.",
        "He has not been learning seriously.",
        "We have not been focusing enough."
      ],
      interrogative: [
        "Have you been improving your skills?",
        "Has she been growing her brand?",
        "Have they been working daily?"
      ]
    }
  },
  {
    name: "Past Simple",
    use: "completed actions in the past.",
    formula: {
      positive: "Subject + past verb",
      negative: "Subject + did not + base verb",
      question: "Did + subject + base verb?"
    },
    examples: {
      affirmative: [
        "I trained at the gym yesterday.",
        "She launched her business last year.",
        "They traveled to Dubai in 2023."
      ],
      negative: [
        "I did not attend the meeting.",
        "He did not post content yesterday.",
        "We did not hit our goal."
      ],
      interrogative: [
        "Did you close the deal?",
        "Did she work overtime?",
        "Did they finish the project?"
      ]
    }
  },
  {
    name: "Past Continuous",
    use: "actions in progress at a specific time in the past.",
    formula: {
      positive: "Subject + was/were + verb-ing",
      negative: "Subject + was/were not + verb-ing",
      question: "Was/Were + subject + verb-ing?"
    },
    examples: {
      affirmative: [
        "I was reading last night.",
        "She was hustling all weekend.",
        "They were studying during the storm."
      ],
      negative: [
        "I was not wasting time.",
        "He was not preparing slides.",
        "We were not training yesterday."
      ],
      interrogative: [
        "Were you working late?",
        "Was she attending the seminar?",
        "Were they planning the launch?"
      ]
    }
  },
  {
    name: "Past Perfect",
    use: "actions completed before another past action.",
    formula: {
      positive: "Subject + had + past participle",
      negative: "Subject + had not + past participle",
      question: "Had + subject + past participle?"
    },
    examples: {
      affirmative: [
        "I had finished before he arrived.",
        "She had learned English before moving abroad.",
        "They had already left the office."
      ],
      negative: [
        "I had not eaten lunch yet.",
        "He had not studied grammar.",
        "We had not prepared for the exam."
      ],
      interrogative: [
        "Had you practiced before class?",
        "Had she completed the work?",
        "Had they left already?"
      ]
    }
  },
  {
    name: "Past Perfect Continuous",
    use: "long actions continuing up to a point in the past.",
    formula: {
      positive: "Subject + had been + verb-ing",
      negative: "Subject + had not been + verb-ing",
      question: "Had + subject + been + verb-ing?"
    },
    examples: {
      affirmative: [
        "I had been studying for hours.",
        "She had been practicing speaking all week.",
        "They had been training before the match."
      ],
      negative: [
        "I had not been focusing well.",
        "He had not been writing regularly.",
        "We had not been preparing properly."
      ],
      interrogative: [
        "Had you been waiting long?",
        "Had she been studying before the exam?",
        "Had they been working on it?"
      ]
    }
  },
  {
    name: "Future Simple",
    use: "future facts, predictions, or spontaneous decisions.",
    formula: {
      positive: "Subject + will + base verb",
      negative: "Subject + will not + base verb",
      question: "Will + subject + base verb?"
    },
    examples: {
      affirmative: [
        "I will start tomorrow.",
        "She will launch her website.",
        "They will win the contest."
      ],
      negative: [
        "I will not give up.",
        "He will not join us.",
        "We will not fail."
      ],
      interrogative: [
        "Will you attend?",
        "Will she join?",
        "Will they succeed?"
      ]
    }
  },
  {
    name: "Future Continuous",
    use: "actions in progress at a specific time in the future.",
    formula: {
      positive: "Subject + will be + verb-ing",
      negative: "Subject + will not be + verb-ing",
      question: "Will + subject + be + verb-ing?"
    },
    examples: {
      affirmative: [
        "I will be working at 8 PM.",
        "She will be attending the seminar.",
        "They will be traveling next month."
      ],
      negative: [
        "I will not be resting tomorrow.",
        "He will not be attending class.",
        "We will not be working late."
      ],
      interrogative: [
        "Will you be training?",
        "Will she be studying?",
        "Will they be practicing?"
      ]
    }
  },
  {
    name: "Future Perfect",
    use: "actions completed before a specific time in the future.",
    formula: {
      positive: "Subject + will have + past participle",
      negative: "Subject + will not have + past participle",
      question: "Will + subject + have + past participle?"
    },
    examples: {
      affirmative: [
        "I will have finished by Friday.",
        "She will have graduated next year.",
        "They will have completed the project."
      ],
      negative: [
        "I will not have finished on time.",
        "He will not have prepared the slides.",
        "We will not have reached the target."
      ],
      interrogative: [
        "Will you have done it?",
        "Will she have finished?",
        "Will they have arrived?"
      ]
    }
  },
  {
    name: "Future Perfect Continuous",
    use: "long actions continuing up to a point in the future.",
    formula: {
      positive: "Subject + will have been + verb-ing",
      negative: "Subject + will not have been + verb-ing",
      question: "Will + subject + have been + verb-ing?"
    },
    examples: {
      affirmative: [
        "I will have been studying for 3 hours by then.",
        "She will have been working all day.",
        "They will have been practicing before the game."
      ],
      negative: [
        "I will not have been preparing long.",
        "He will not have been training consistently.",
        "We will not have been studying much."
      ],
      interrogative: [
        "Will you have been practicing?",
        "Will she have been learning?",
        "Will they have been working?"
      ]
    }
  }
];

/* ==========================
   Utilities: year, clipboard, theme
   ========================== */
document.querySelectorAll('#year').forEach(n => n.textContent = new Date().getFullYear());

document.querySelectorAll('[data-copy]').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = document.querySelector(btn.getAttribute('data-copy'));
    const text = target?.textContent?.trim();
    if (!text) return;
    navigator.clipboard.writeText(text).then(() => {
      const prev = btn.textContent;
      btn.textContent = 'Copied!';
      setTimeout(() => (btn.textContent = prev || 'Copy'), 1200);
    });
  });
});

const themeToggle = document.getElementById('themeToggle');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
const saved = localStorage.getItem('theme') || (prefersDark ? 'dark' : 'light');
applyTheme(saved);

themeToggle?.addEventListener('click', () => {
  const next = document.documentElement.dataset.theme === 'light' ? 'dark' : 'light';
  applyTheme(next);
  localStorage.setItem('theme', next);
});

function applyTheme(mode) {
  document.documentElement.dataset.theme = mode;
  if (mode === 'light') {
    document.documentElement.style.setProperty('--bg', '#f6f7fb');
    document.documentElement.style.setProperty('--bg2', '#eef1f7');
    document.documentElement.style.setProperty('--text', '#0f1320');
    document.documentElement.style.setProperty('--muted', '#4b5570');
    document.documentElement.style.setProperty('--card', '#ffffff');
    document.documentElement.style.setProperty('--border', '#e7e9f2');
    document.documentElement.style.setProperty('--shadow', '0 10px 30px rgba(0,0,0,.06)');
  } else {
    document.documentElement.style.removeProperty('--bg');
    document.documentElement.style.removeProperty('--bg2');
    document.documentElement.style.removeProperty('--text');
    document.documentElement.style.removeProperty('--muted');
    document.documentElement.style.removeProperty('--card');
    document.documentElement.style.removeProperty('--border');
    document.documentElement.style.removeProperty('--shadow');
  }
}

/* ==========================
   Viewer: simple render (below card area)
   ========================== */
let currentTense = 0;

function renderTense() {
  const tense = TENSES[currentTense];
  const nameEl = document.getElementById("tenseName");
  const useEl = document.getElementById("tenseUse");
  const formulaEl = document.getElementById("tenseFormula");
  const examplesEl = document.getElementById("tenseExamples");
  const idxEl = document.getElementById("tenseIndex");

  if (!tense || !nameEl) return;

  nameEl.textContent = tense.name;
  useEl.textContent = tense.use;

  formulaEl.innerHTML = `
    <div class="formula-line"><span class="f-positive">✅ Positive:</span> ${tense.formula.positive}</div>
    <div class="formula-line"><span class="f-negative">❌ Negative:</span> ${tense.formula.negative}</div>
    <div class="formula-line"><span class="f-question">❓ Question:</span> ${tense.formula.question}</div>
  `;

  examplesEl.innerHTML = `
    <h4>✅ Affirmative</h4>
    <ul>${tense.examples.affirmative.map(e => `<li>${e}</li>`).join("")}</ul>
    <h4>❌ Negative</h4>
    <ul>${tense.examples.negative.map(e => `<li>${e}</li>`).join("")}</ul>
    <h4>❓ Interrogative</h4>
    <ul>${tense.examples.interrogative.map(e => `<li>${e}</li>`).join("")}</ul>
  `;

  if (idxEl) idxEl.textContent = String(currentTense + 1);
}

/* Controls below viewer */
document.getElementById("nextTense")?.addEventListener("click", () => {
  currentTense = (currentTense + 1) % TENSES.length;
  renderTense();
  slideTo(currentTense);
});
document.getElementById("prevTense")?.addEventListener("click", () => {
  currentTense = (currentTense - 1 + TENSES.length) % TENSES.length;
  renderTense();
  slideTo(currentTense);
});

renderTense(); // initial render

/* ==========================
   3D Coverflow cards generation and controls
   ========================== */
(function initTenses3D() {
  const stage = document.getElementById('tensesStage');
  if (!stage) return;

  let current = 0;

  // create card elements
  const cards = TENSES.map((t, i) => {
    const el = document.createElement('article');
    el.className = 'tense-card';
    el.setAttribute('role', 'group');
    el.innerHTML = `
      <h3>${t.name}</h3>
      <p class="tense-tag">${t.use}</p>
      <div class="tense-body">
        <div class="formula">
          <div class="formula-line"><span class="f-positive">✅ Positive:</span> ${t.formula.positive}</div>
          <div class="formula-line"><span class="f-negative">❌ Negative:</span> ${t.formula.negative}</div>
          <div class="formula-line"><span class="f-question">❓ Question:</span> ${t.formula.question}</div>
        </div>
        <div class="examples">
          <h4>✅ Affirmative</h4>
          <ul>${t.examples.affirmative.map(e => `<li>${e}</li>`).join("")}</ul>
          <h4>❌ Negative</h4>
          <ul>${t.examples.negative.map(e => `<li>${e}</li>`).join("")}</ul>
          <h4>❓ Interrogative</h4>
          <ul>${t.examples.interrogative.map(e => `<li>${e}</li>`).join("")}</ul>
        </div>
      </div>
    `;
    stage.appendChild(el);
    return el;
  });

  const setPositions = () => {
    cards.forEach((card, i) => {
      const delta = i - current;
      const pos = Math.max(-2, Math.min(2, delta));
      card.dataset.pos = pos;
      card.style.pointerEvents = (pos === 0) ? 'auto' : 'none';
      card.setAttribute('aria-hidden', pos === 0 ? 'false' : 'true');
    });
    const idx = document.getElementById('tenseIndex');
    if (idx) idx.textContent = String(current + 1);
  };

  const next = () => { current = (current + 1) % TENSES.length; setPositions(); slideTo(current); renderTense(); };
  const prev = () => { current = (current - 1 + TENSES.length) % TENSES.length; setPositions(); slideTo(current); renderTense(); };

  const nextBtn = document.getElementById('nextTense');
  const prevBtn = document.getElementById('prevTense');
  nextBtn && nextBtn.addEventListener('click', next);
  prevBtn && prevBtn.addEventListener('click', prev);

  // keyboard
  window.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });

  // swipe
  let x0 = null;
  stage.addEventListener('touchstart', (e) => { x0 = e.touches[0].clientX; }, {passive:true});
  stage.addEventListener('touchend', (e) => {
    if (x0 == null) return;
    const dx = (e.changedTouches[0].clientX - x0);
    if (Math.abs(dx) > 40) (dx < 0 ? next : prev)();
    x0 = null;
  });

  setPositions();
})();

/* helper: ensure main simple viewer and 3D stage stay in sync */
function slideTo(index){
  currentTense = index;
  renderTense();
}
