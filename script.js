const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");
const painQuiz = document.getElementById("painQuiz");
const quizResult = document.getElementById("quizResult");

if (menuToggle && mainNav) {
  menuToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("open");
    });
  });
}

if (contactForm && formMessage) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    formMessage.textContent = "Thanks! We received your request and will contact you shortly to help you get the right product.";
    contactForm.reset();
  });
}

if (painQuiz && quizResult) {
  const quizStep = document.getElementById("quizStep");
  const quizBack = document.getElementById("quizBack");
  const quizNext = document.getElementById("quizNext");
  const quizSubmit = document.getElementById("quizSubmit");
  const quizProgressText = document.getElementById("quizProgressText");
  const quizProgressBar = document.getElementById("quizProgressBar");

  const PRODUCTS = {
    chair: {
      name: "AI Massage Chair Pro",
      href: "products.html",
      summary:
        "Recommended: AI Massage Chair Pro. Its full-body scan, zero-gravity recline, and adaptive rollers are ideal for back and full-body tension relief."
    },
    gun: {
      name: "Percussive Massage Gun X2",
      href: "products.html",
      summary:
        "Recommended: Percussive Massage Gun X2. It is best for post-workout soreness and targeted deep muscle recovery."
    },
    wrap: {
      name: "Hand-Wrist Relief Wrap",
      href: "products.html",
      summary:
        "Recommended: Hand-Wrist Relief Wrap. It delivers compression and warmth for wrist fatigue, stiffness, and repetitive strain discomfort."
    }
  };

  const questions = [
    {
      id: "primaryArea",
      legend: "Where is your primary pain/discomfort located?",
      options: [
        { value: "back_full", label: "Lower back / upper back / hips / full-body tension", score: { chair: 3, gun: 1, wrap: 0 } },
        { value: "muscle_groups", label: "Large muscle groups (legs, glutes, shoulders, calves)", score: { chair: 1, gun: 3, wrap: 0 } },
        { value: "hand_wrist", label: "Hand / wrist / forearm", score: { chair: 0, gun: 1, wrap: 3 } }
      ]
    },
    {
      id: "painType",
      legend: "How would you describe the discomfort?",
      options: [
        { value: "stiff_tight", label: "Stiffness, tightness, or needing a full reset", score: { chair: 3, gun: 1, wrap: 1 } },
        { value: "knots_soreness", label: "Knots / soreness after activity (targeted spots)", score: { chair: 1, gun: 3, wrap: 0 } },
        { value: "strain_fatigue", label: "Repetitive strain, fatigue, or achy joints in hand/wrist", score: { chair: 0, gun: 1, wrap: 3 } }
      ]
    },
    {
      id: "intensity",
      legend: "How intense is it right now?",
      options: [
        { value: "mild", label: "Mild (noticeable but manageable)", score: { chair: 1, gun: 1, wrap: 1 } },
        { value: "moderate", label: "Moderate (limits comfort or focus)", score: { chair: 2, gun: 2, wrap: 2 } },
        { value: "high", label: "High (limits movement or daily tasks)", score: { chair: 3, gun: 2, wrap: 2 } }
      ]
    },
    {
      id: "duration",
      legend: "How long has this been bothering you?",
      options: [
        { value: "recent", label: "Recent (today to < 2 weeks)", score: { chair: 1, gun: 2, wrap: 2 } },
        { value: "month", label: "Ongoing (2–8 weeks)", score: { chair: 2, gun: 2, wrap: 2 } },
        { value: "chronic", label: "Chronic (2+ months)", score: { chair: 3, gun: 1, wrap: 2 } }
      ]
    },
    {
      id: "trigger",
      legend: "What most often triggers it?",
      options: [
        { value: "desk", label: "Desk work / sitting / posture", score: { chair: 3, gun: 1, wrap: 2 } },
        { value: "workout", label: "Workout / sports / lifting", score: { chair: 1, gun: 3, wrap: 0 } },
        { value: "repetitive", label: "Typing / mouse / gaming / repetitive hand use", score: { chair: 0, gun: 1, wrap: 3 } }
      ]
    },
    {
      id: "coverage",
      legend: "Do you want full-body coverage or targeted relief?",
      options: [
        { value: "full", label: "Full-body coverage (multiple areas)", score: { chair: 3, gun: 1, wrap: 1 } },
        { value: "targeted", label: "Targeted relief (specific muscles)", score: { chair: 1, gun: 3, wrap: 1 } },
        { value: "wrist_targeted", label: "Targeted relief (hand/wrist focus)", score: { chair: 0, gun: 1, wrap: 3 } }
      ]
    },
    {
      id: "mobility",
      legend: "Which best matches your mobility situation?",
      options: [
        { value: "limited_back", label: "Back/hips feel restricted; stretching doesn’t fully help", score: { chair: 3, gun: 1, wrap: 0 } },
        { value: "muscle_tight", label: "Muscles feel tight; I want deeper release in spots", score: { chair: 1, gun: 3, wrap: 0 } },
        { value: "wrist_grip", label: "Grip/wrist range feels limited or fatigued", score: { chair: 0, gun: 1, wrap: 3 } }
      ]
    },
    {
      id: "time",
      legend: "How much time do you realistically have per session?",
      options: [
        { value: "5", label: "5 minutes (quick relief)", score: { chair: 0, gun: 2, wrap: 2 } },
        { value: "10_15", label: "10–15 minutes", score: { chair: 2, gun: 2, wrap: 2 } },
        { value: "20plus", label: "20+ minutes (deeper routine)", score: { chair: 3, gun: 1, wrap: 1 } }
      ]
    }
  ];

  let stepIndex = 0;
  const answers = {};

  function clamp(n, min, max) {
    return Math.max(min, Math.min(max, n));
  }

  function getSelectedValue() {
    const input = painQuiz.querySelector('input[name="quizOption"]:checked');
    return input ? input.value : null;
  }

  function renderStep() {
    if (!quizStep || !quizBack || !quizNext || !quizSubmit || !quizProgressText || !quizProgressBar) return;

    quizResult.textContent = "";

    const total = questions.length;
    stepIndex = clamp(stepIndex, 0, total - 1);
    const q = questions[stepIndex];
    const savedValue = answers[q.id] ?? null;

    quizProgressText.textContent = `Question ${stepIndex + 1} of ${total}`;
    quizProgressBar.style.width = `${Math.round(((stepIndex + 1) / total) * 100)}%`;

    const optionsHtml = q.options
      .map((opt) => {
        const checkedAttr = savedValue === opt.value ? "checked" : "";
        return `<label><input type="radio" name="quizOption" value="${opt.value}" ${checkedAttr} required> ${opt.label}</label>`;
      })
      .join("");

    quizStep.innerHTML = `<fieldset>
        <legend>${q.legend}</legend>
        ${optionsHtml}
      </fieldset>`;

    quizBack.style.display = stepIndex === 0 ? "none" : "inline-flex";
    const isLast = stepIndex === total - 1;
    quizNext.style.display = isLast ? "none" : "inline-flex";
    quizSubmit.style.display = isLast ? "inline-flex" : "none";

    const selected = getSelectedValue();
    quizNext.disabled = !selected;
    quizSubmit.disabled = !selected;

    painQuiz.querySelectorAll('input[name="quizOption"]').forEach((radio) => {
      radio.addEventListener("change", () => {
        const v = getSelectedValue();
        quizNext.disabled = !v;
        quizSubmit.disabled = !v;
      });
    });
  }

  function scoreQuiz() {
    const totals = { chair: 0, gun: 0, wrap: 0 };
    questions.forEach((q) => {
      const picked = answers[q.id];
      const opt = q.options.find((o) => o.value === picked);
      if (!opt) return;
      totals.chair += opt.score.chair || 0;
      totals.gun += opt.score.gun || 0;
      totals.wrap += opt.score.wrap || 0;
    });

    const entries = Object.entries(totals);
    entries.sort((a, b) => b[1] - a[1]);
    const [winnerKey, winnerScore] = entries[0];
    const runnerUpScore = entries[1]?.[1] ?? 0;

    return {
      winner: PRODUCTS[winnerKey],
      winnerKey,
      confidence: winnerScore - runnerUpScore
    };
  }

  function persistCurrentAnswer() {
    const q = questions[stepIndex];
    const v = getSelectedValue();
    if (v) answers[q.id] = v;
  }

  if (quizBack && quizNext) {
    quizBack.addEventListener("click", () => {
      persistCurrentAnswer();
      stepIndex -= 1;
      renderStep();
    });

    quizNext.addEventListener("click", () => {
      persistCurrentAnswer();
      stepIndex += 1;
      renderStep();
    });
  }

  painQuiz.addEventListener("submit", (event) => {
    event.preventDefault();
    persistCurrentAnswer();

    const answeredCount = Object.keys(answers).length;
    if (answeredCount < questions.length) {
      quizResult.textContent = "Please answer all questions to get a recommendation.";
      return;
    }

    const { winner, winnerKey, confidence } = scoreQuiz();
    const confidenceText =
      confidence >= 6 ? "High match" : confidence >= 3 ? "Good match" : "Close match";

    const textHtml = `${winner.summary} <span class="quiz-confidence">(${confidenceText})</span> <a class="quiz-link" href="${winner.href}">See product details</a>`;

    if (winnerKey === "chair") {
      const visual = `<figure class="quiz-result-figure">
<img src="ai-massage-chair-pro-result.png" alt="Auralign Therapeutics AI Massage Chair Pro infographic: full-body scanning sensors, 4D posture-adaptive rollers, zero-gravity recline, and lower back and calf heat therapy." width="1200" height="675" loading="lazy" decoding="async">
</figure>`;
      quizResult.innerHTML = `<div class="quiz-result-with-visual">${visual}<div class="quiz-result-text">${textHtml}</div></div>`;
    } else if (winnerKey === "gun") {
      const visual = `<figure class="quiz-result-figure">
<img src="percussive-massage-gun-x2-result.png" alt="Auralign Therapeutics Percussive Massage Gun X2: AI stroke sensing, six interchangeable heads, smart pressure detection, and guided recovery in the Auralign app." width="1200" height="675" loading="lazy" decoding="async">
</figure>`;
      quizResult.innerHTML = `<div class="quiz-result-with-visual">${visual}<div class="quiz-result-text">${textHtml}</div></div>`;
    } else if (winnerKey === "wrap") {
      const visual = `<figure class="quiz-result-figure">
<img src="hand-wrist-relief-wrap-result.png" alt="Auralign Therapeutics Hand-Wrist Relief Wrap: dynamic compression chambers, pulse massage, controlled warmth, and adjustable comfort for typing, gaming, crafting, and manual work." width="1200" height="675" loading="lazy" decoding="async">
</figure>`;
      quizResult.innerHTML = `<div class="quiz-result-with-visual">${visual}<div class="quiz-result-text">${textHtml}</div></div>`;
    } else {
      quizResult.innerHTML = textHtml;
    }
  });

  renderStep();
}
