const questions = [
  {
    prompt: "What flowers are in the wedding arrangements?",
    answer: "Hydrangea, white roses, and delphiniums.",
    choices: [
      "Hydrangea, white roses, and delphiniums.",
      "Peonies, ranunculus, and eucalyptus.",
      "Gardenias, orchids, and sea grass.",
      "Sunflowers, daisies, and baby's breath.",
    ],
  },
  {
    prompt: "What is the wedding favor?",
    answer: 'Jars of strawberry jam that say "Spread the Love."',
    choices: [
      'Jars of strawberry jam that say "Spread the Love."',
      "Mini bottles of hot sauce from the beach bar.",
      "Personalized matchbooks with a tent sketch.",
      "Chocolate shells wrapped in gold foil.",
    ],
  },
  {
    prompt: "What song will the bridal party enter to?",
    answer: 'Michael Jackson, "Don\'t Stop \'Til You Get Enough."',
    choices: [
      'Michael Jackson, "Don\'t Stop \'Til You Get Enough."',
      'Beyonce, "Love on Top."',
      'Harry Styles, "Adore You."',
      'Earth, Wind & Fire, "September."',
    ],
  },
  {
    prompt: "What flavor is the wedding cake?",
    answer: "Gluten-free coconut with mango passionfruit.",
    choices: [
      "Gluten-free coconut with mango passionfruit.",
      "Vanilla bean with strawberry buttercream.",
      "Lemon olive oil with blueberry jam.",
      "Chocolate espresso with salted caramel.",
    ],
  },
  {
    prompt: "What drink choice did not make the final menu?",
    answer: "The Jimmy Nalls, aka a Miller Lite.",
    choices: [
      "The Jimmy Nalls, aka a Miller Lite.",
      "A spicy mezcal margarita.",
      "A cucumber gin spritz.",
      "A sparkling rose lemonade.",
    ],
  },
  {
    prompt: "Who picked the wedding menu?",
    answer: "Renee.",
    choices: ["Renee.", "Patrick.", "The venue.", "A unanimous committee."],
  },
  {
    prompt: "Who is most likely to tear up during the ceremony?",
    answer: "Patrick.",
    choices: ["Patrick.", "Renee.", "The officiant.", "Every table captain."],
  },
  {
    prompt: "What phrase did the venue add to every email?",
    answer: "BEST.DAY.EVER.",
    choices: [
      "BEST.DAY.EVER.",
      "Tides up, hearts open.",
      "Anchors away.",
      "Love, sealed and delivered.",
    ],
  },
  {
    prompt: "Did Patrick and Renee do a first look before the ceremony?",
    answer:
      "No, they did not need one. They said they do a first look every morning when they wake up.",
    choices: [
      "No, they did not need one. They said they do a first look every morning when they wake up.",
      "Yes, on the dock before guests arrived.",
      "Yes, but only with the clear tent.",
      "No, they waited until the reception entrance.",
    ],
  },
  {
    prompt: "Which wedding detail was Patrick most obsessed with?",
    answer: "The clear tent.",
    choices: [
      "The clear tent.",
      "The cocktail napkins.",
      "The cake stand.",
      "The hydrangea count.",
    ],
  },
  {
    prompt: '"It\'s your day, princess" was said by whom to whom?',
    answer: "Renee to Patrick.",
    choices: [
      "Renee to Patrick.",
      "Patrick to Renee.",
      "The caterer to Renee.",
      "The venue to Patrick.",
    ],
  },
  {
    prompt: "How will Patrick and Renee recite their vows?",
    answer:
      "They will read each other's vows aloud, so Patrick reads Renee's and Renee reads Patrick's.",
    choices: [
      "They will read each other's vows aloud, so Patrick reads Renee's and Renee reads Patrick's.",
      "They will whisper private vows during cocktail hour.",
      "They will repeat classic vows after the officiant.",
      "They will sing them with the bridal party.",
    ],
  },
  {
    prompt: "What sandwiches will be served at the after party?",
    answer: "Veggie hummus, turkey bacon, and Italian sub.",
    choices: [
      "Veggie hummus, turkey bacon, and Italian sub.",
      "Chicken parm, caprese, and roast beef.",
      "Lobster rolls, grilled cheese, and BLTs.",
      "Eggplant, pastrami, and tuna melt.",
    ],
  },
  {
    prompt: "Which of the following is not one of Pat's nicknames for Renee?",
    answer: "Darling.",
    choices: ["Bubs.", "Bubskis.", "Bippity Boppity Bubs.", "Darling."],
  },
  {
    prompt: "What is Renee's nickname for Pat?",
    answer: "Bubs.",
    choices: ["Bubs.", "Patty O'Furniture.", "Pat-er Tot.", "Pat Pending."],
  },
  {
    prompt: "Out of 100 wedding guests, what is the Patrick/Renee guest split?",
    answer: "Patrick 83 / Renee 17.",
    choices: [
      "Patrick 83 / Renee 17.",
      "Patrick 60 / Renee 40.",
      "Patrick 50 / Renee 50.",
      "Patrick 17 / Renee 83.",
    ],
  },
];

const leaderboardKey = "pat-renee-big-day-leaderboard";
const state = {
  guestName: "",
  answers: {},
  submitted: false,
  latestEntry: null,
};

const app = document.querySelector("#app");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function readLeaderboard() {
  const stored = window.localStorage.getItem(leaderboardKey);

  if (!stored) {
    return [];
  }

  try {
    return JSON.parse(stored);
  } catch {
    window.localStorage.removeItem(leaderboardKey);
    return [];
  }
}

function saveLeaderboard(entries) {
  window.localStorage.setItem(leaderboardKey, JSON.stringify(entries));
}

function scoreLabel(score) {
  const percentage = score / questions.length;

  if (percentage === 1) {
    return "Perfect beach-table legend";
  }

  if (percentage >= 0.8) {
    return "Clear tent committee material";
  }

  if (percentage >= 0.6) {
    return "Strong cocktail-hour intel";
  }

  return "Needs one more lap around the reception";
}

function getScore() {
  return questions.reduce((total, question, index) => {
    return total + (state.answers[index] === question.answer ? 1 : 0);
  }, 0);
}

function getAnsweredCount() {
  return Object.keys(state.answers).length;
}

function getRankedScores() {
  return readLeaderboard().sort((a, b) => {
    if (b.score !== a.score) {
      return b.score - a.score;
    }

    return Date.parse(a.createdAt) - Date.parse(b.createdAt);
  });
}

function render() {
  if (state.submitted && state.latestEntry) {
    renderResults();
    return;
  }

  renderGame();
}

function renderGame() {
  const answeredCount = getAnsweredCount();
  const canSubmit = state.guestName.trim() && answeredCount === questions.length;
  const questionsHtml = questions
    .map((question, questionIndex) => {
      const choices = question.choices
        .map((choice) => {
          const selected = state.answers[questionIndex] === choice;

          return `
            <button
              class="choice${selected ? " is-selected" : ""}"
              data-choice="${escapeHtml(choice)}"
              data-question="${questionIndex}"
              type="button"
              aria-pressed="${selected ? "true" : "false"}"
            >
              ${escapeHtml(choice)}
            </button>
          `;
        })
        .join("");

      return `
        <article class="question-card">
          <p class="question-count">Question ${questionIndex + 1} of ${questions.length}</p>
          <h2>${escapeHtml(question.prompt)}</h2>
          <div class="choices">${choices}</div>
        </article>
      `;
    })
    .join("");

  app.innerHTML = `
    <section class="game-wrap">
      <header class="top-bar">
        <p class="eyebrow">Wedding Trivia</p>
        <p class="count-badge">${answeredCount}/${questions.length}</p>
      </header>

      <section class="game-grid">
        <aside class="hero-column">
          <div class="photo-frame">
            <img
              class="hero-photo"
              src="./photos/yankees-selfie.jpg"
              alt="Patrick and Renee smiling together in Yankees gear"
            />
          </div>

          <div class="intro-panel">
            <p class="kicker">Pat and Renee's Big Day</p>
            <h1 class="title">Wedding Trivia</h1>
            <p class="intro-copy">
              A laid-back beach wedding game for guests who caught the little
              details, inside jokes, and big-day lore.
            </p>

            <label class="field">
              <span>Guest Name</span>
              <input
                id="guest-name"
                aria-label="Guest name"
                autocomplete="name"
                placeholder="Enter your name"
                value="${escapeHtml(state.guestName)}"
              />
            </label>

            <div class="progress-block" aria-label="Quiz progress">
              <div class="progress-text">
                <span>Progress</span>
                <span>${answeredCount} of ${questions.length}</span>
              </div>
              <div class="progress-track">
                <div
                  class="progress-fill"
                  style="width: ${(answeredCount / questions.length) * 100}%"
                ></div>
              </div>
            </div>
          </div>
        </aside>

        <section class="questions">
          ${questionsHtml}
          <div class="submit-bar">
            <button class="primary-button" id="submit-answers" type="button" ${canSubmit ? "" : "disabled"}>
              ${
                canSubmit
                  ? "Submit Answers"
                  : !state.guestName.trim()
                    ? "Add Guest Name"
                    : `Answer ${questions.length - answeredCount} More`
              }
            </button>
          </div>
        </section>
      </section>
    </section>
  `;

  bindGameEvents();
}

function bindGameEvents() {
  document.querySelector("#guest-name").addEventListener("input", (event) => {
    state.guestName = event.target.value;
    updateProgressOnly();
  });

  document.querySelectorAll(".choice").forEach((button) => {
    button.addEventListener("click", () => {
      const questionIndex = Number(button.dataset.question);
      state.answers[questionIndex] = button.dataset.choice;
      renderGame();
    });
  });

  document.querySelector("#submit-answers").addEventListener("click", submitAnswers);
}

function updateProgressOnly() {
  const answeredCount = getAnsweredCount();
  const submitButton = document.querySelector("#submit-answers");
  const canSubmit = state.guestName.trim() && answeredCount === questions.length;

  submitButton.disabled = !canSubmit;
  submitButton.textContent = canSubmit
    ? "Submit Answers"
    : !state.guestName.trim()
      ? "Add Guest Name"
      : `Answer ${questions.length - answeredCount} More`;
}

function submitAnswers() {
  const answeredCount = getAnsweredCount();

  if (!state.guestName.trim() || answeredCount !== questions.length) {
    return;
  }

  const entry = {
    id: `${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name: state.guestName.trim() || "Mystery Guest",
    score: getScore(),
    total: questions.length,
    createdAt: new Date().toISOString(),
  };
  const leaderboard = [entry, ...readLeaderboard()].slice(0, 12);

  saveLeaderboard(leaderboard);
  state.latestEntry = entry;
  state.submitted = true;
  window.scrollTo({ top: 0, behavior: "smooth" });
  renderResults();
}

function renderResults() {
  const latest = state.latestEntry;
  const rankedScores = getRankedScores();
  const rank = rankedScores.findIndex((entry) => entry.id === latest.id) + 1;
  const leaderboardHtml = rankedScores
    .slice(0, 8)
    .map((entry, index) => {
      const isLatest = entry.id === latest.id;

      return `
        <li class="score-row${isLatest ? " is-latest" : ""}">
          <span class="rank">${index + 1}</span>
          <span>
            <span class="score-name">${escapeHtml(entry.name)}</span>
            <span class="score-note">${isLatest ? "Latest score" : "Guest score"}</span>
          </span>
          <span class="score-value">${entry.score}/${entry.total}</span>
        </li>
      `;
    })
    .join("");
  const answerKeyHtml = questions
    .map((question, index) => {
      const wasCorrect = state.answers[index] === question.answer;

      return `
        <details class="answer-item">
          <summary>${index + 1}. ${wasCorrect ? "Correct" : "Missed"} - ${escapeHtml(question.prompt)}</summary>
          <p>Correct answer: <span>${escapeHtml(question.answer)}</span></p>
        </details>
      `;
    })
    .join("");

  app.innerHTML = `
    <section class="results-wrap">
      <div class="photo-frame">
        <img
          class="medal-photo"
          src="./photos/marathon-medals.jpg"
          alt="Patrick and Renee holding New York City Marathon medals"
        />
      </div>

      <div class="results-copy">
        <header class="result-header">
          <p class="kicker">Winner Screen</p>
          <h1 class="title">${escapeHtml(latest.name)}, You Finished Strong</h1>
          <p>
            ${scoreLabel(latest.score)}. You scored
            <strong>${latest.score}/${latest.total}</strong>
            and landed at <strong>No. ${rank || 1}</strong> on this device.
          </p>
        </header>

        <section class="leaderboard">
          <div class="section-title-row">
            <h2 class="section-title">Reception Leaderboard</h2>
            <span class="top-pill">Top ${rankedScores.length || 1}</span>
          </div>
          <ol class="score-list">${leaderboardHtml}</ol>
        </section>

        <section class="answer-key">
          <h2 class="section-title">Answer Key</h2>
          <div class="answer-list">${answerKeyHtml}</div>
        </section>

        <div class="button-grid">
          <button class="primary-button" id="play-again" type="button">Play Again</button>
          <button class="secondary-button" id="clear-board" type="button">Clear Board</button>
        </div>
      </div>
    </section>
  `;

  document.querySelector("#play-again").addEventListener("click", () => {
    state.answers = {};
    state.submitted = false;
    state.latestEntry = null;
    window.scrollTo({ top: 0, behavior: "smooth" });
    renderGame();
  });

  document.querySelector("#clear-board").addEventListener("click", () => {
    window.localStorage.removeItem(leaderboardKey);
    state.latestEntry = null;
    state.submitted = false;
    renderGame();
  });
}

render();
