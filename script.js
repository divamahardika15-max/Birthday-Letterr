
/* ======================================
   Kak Edo — THE BROTHER IN CHRIST EDITION
   Main website interactions
====================================== */

const ingredientData = {
  wisdom: {
    emoji: "🧂",
    title: "WISDOM",
    function: "Provides questionable but occasionally useful advice during important situations.",
    dosage: "Enough to make people think: 'Wait... that actually makes sense.'",
    warning: "Excessive wisdom may result in unsolicited life advice."
  },
  faith: {
    emoji: "🍚",
    title: "FAITH",
    function: "Core ingredient responsible for keeping the entire formulation grounded in God.",
    dosage: "Continuous application recommended. No maximum dosage detected.",
    warning: "Must remain active throughout the entire product lifespan."
  },
  humor: {
    emoji: "🌶️",
    title: "HUMOR",
    function: "Prevents the final product from becoming unnecessarily serious.",
    dosage: "Adjust according to situation. Excessive amounts may cause uncontrollable laughter.",
    warning: "May activate unexpectedly during serious conversations."
  },
  patience: {
    emoji: "🥚",
    title: "PATIENCE",
    function: "Required for surviving people, situations, responsibilities, and unexpected levels of chaos.",
    dosage: "Recommended especially during difficult seasons.",
    warning: "Low levels may result in dramatic sighing."
  },
  love: {
    emoji: "❤️",
    title: "LOVE",
    function: "Binds the formulation together and supports genuine fellowship.",
    dosage: "Generous amount recommended.",
    warning: "Cannot be substituted with artificial ingredients."
  },
  chaos: {
    emoji: "😂",
    title: "CHAOS",
    function: "Adds unpredictable energy to maintain maximum entertainment value.",
    dosage: "Small amounts recommended. Increase only when necessary.",
    warning: "Containment failure detected. Proceed at your own risk."
  }
};

const ingredientOrder = [
  "wisdom", "faith", "humor",
  "patience", "love", "chaos"
];

const collectedIngredients = new Set();
let selectedIngredient = null;
let formulationStarted = false;
let formulationTimers = [];


/* ======================================
   PAGE NAVIGATION
====================================== */

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(page => {
    page.classList.remove("active");
  });

  const target = document.getElementById(pageId);

  if (target) {
    target.classList.add("active");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}


/* ======================================
   PROCESSING PAGE
====================================== */

function startPreparation() {
  const button = document.getElementById("processingButton");
  const fill = document.getElementById("processingFill");
  const text = document.getElementById("processingText");
  const log = document.getElementById("processingLog");

  if (button.disabled) return;

  button.disabled = true;
  button.textContent = "PREPARATION IN PROGRESS...";

  const steps = [
    "CALIBRATING EQUIPMENT...",
    "PREPARING RESEARCH MATERIALS...",
    "CHECKING INGREDIENT AVAILABILITY...",
    "LABORATORY READY."
  ];

  let progress = 0;
  let index = 0;

  const interval = setInterval(() => {
    progress += 25;
    fill.style.width = progress + "%";

    if (index < steps.length) {
      text.textContent = steps[index];
      log.innerHTML += `<p>› ${steps[index]}</p>`;
      index++;
    }

    if (progress >= 100) {
      clearInterval(interval);
      button.textContent = "ENTER INGREDIENT LAB →";
      button.disabled = false;
      button.onclick = () => showPage("ingredientPage");
    }
  }, 850);
}


/* ======================================
   INGREDIENT COLLECTION
====================================== */

function reviewIngredient(name) {
  if (!ingredientData[name]) return;

  if (collectedIngredients.has(name)) {
    document.getElementById("consoleMessage").textContent =
      ingredientData[name].title + " has already been transferred.";
    return;
  }

  selectedIngredient = name;

  const item = ingredientData[name];

  document.getElementById("modalIcon").textContent = item.emoji;
  document.getElementById("modalTitle").textContent = item.title;
  document.getElementById("modalFunction").textContent = item.function;
  document.getElementById("modalDosage").textContent = item.dosage;
  document.getElementById("modalWarning").textContent = item.warning;

  const addButton = document.getElementById("addIngredientButton");
  addButton.disabled = false;
  addButton.textContent = "＋ ADD TO FORMULATION";

  document.getElementById("ingredientModal").classList.add("show");
}

function addIngredient() {
  if (!selectedIngredient) return;

  if (collectedIngredients.has(selectedIngredient)) return;

  const name = selectedIngredient;
  const button = document.getElementById("addIngredientButton");

  button.disabled = true;
  button.textContent = "✓ TRANSFERRING...";

  setTimeout(() => {
    collectedIngredients.add(name);

    const card = document.getElementById("card-" + name);

    if (card) {
      card.classList.add("added");
      card.querySelector(".card-status").textContent = "✓ TRANSFERRED";
      card.disabled = true;
    }

    button.textContent = "✓ TRANSFERRED";

    updateIngredientProgress();

    setTimeout(() => {
      document.getElementById("ingredientModal").classList.remove("show");
      selectedIngredient = null;
    }, 500);

  }, 450);
}

function updateIngredientProgress() {
  const count = collectedIngredients.size;
  const percentage = (count / 6) * 100;

  document.getElementById("reviewCounter").textContent =
    `${count} / 6 INGREDIENTS ADDED`;

  document.getElementById("consoleFill").style.width =
    percentage + "%";

  document.getElementById("componentStatus").textContent =
    count === 6
      ? "ALL COMPONENTS ACQUIRED ✓"
      : `${6 - count} COMPONENTS PENDING`;

  document.getElementById("consoleMessage").textContent =
    count === 6
      ? "All ingredients successfully transferred. The formulation chamber is ready."
      : `${count} component(s) successfully transferred.`;

  const mixButton = document.getElementById("mixButton");
  const hint = document.getElementById("mixHint");

  if (count === 6) {
    mixButton.disabled = false;
    hint.textContent = "All six ingredients collected. You may now proceed.";
  }
}


/* ======================================
   SYSTEM DIAGNOSTIC
====================================== */

function goToDiagnostic() {
  if (collectedIngredients.size !== 6) return;

  showPage("diagnosticPage");
}


/* ======================================
   FORMULATION ANIMATION
====================================== */

const formulationMessages = [
  "INITIALIZING CENTRAL REACTOR...",
  "WISDOM ENTERING REACTOR...",
  "FAITH STABILIZING MIXTURE...",
  "HUMOR DETECTED — MOVING UNPREDICTABLY...",
  "PATIENCE ABSORBING PRESSURE...",
  "LOVE BINDING FORMULATION...",
  "CHAOS HAS ENTERED THE REACTOR...",
  "⚠ FORMULATION MOVING LEFT...",
  "⚠ FORMULATION MOVING RIGHT...",
  "WARNING: CHAOS LEVEL EXCEEDS LAB STANDARDS...",
  "APPLYING BROTHER-IN-CHRIST COMPATIBILITY...",
  "FINALIZING PRODUCT..."
];

const warningMessages = [
  "› INITIALIZING REACTOR...",
  "› WARNING: COMPONENTS ARE NOT FOLLOWING THE EXPECTED TRAJECTORY.",
  "› WISDOM DETECTED. ATTEMPTING TO RESTORE ORDER.",
  "› FAITH STABILIZING THE MIXTURE...",
  "› HUMOR DETECTED — REACTOR LAUGHTER LEVELS INCREASING.",
  "› CHAOS LEVEL EXCEEDS LABORATORY STANDARDS.",
  "› FORMULATION MOVING LEFT.",
  "› FORMULATION MOVING RIGHT.",
  "› RESEARCH TEAM HAS LOST CONTROL.",
  "› GOD'S GRACE DETECTED. CONTINUING PROCESS."
];

function clearFormulationTimers() {
  formulationTimers.forEach(timer => clearTimeout(timer));
  formulationTimers = [];
}

function schedule(callback, delay) {
  const timer = setTimeout(callback, delay);
  formulationTimers.push(timer);
}

function startFormulation() {
  if (formulationStarted) return;
  formulationStarted = true;

  if (collectedIngredients.size !== 6) return;

  showPage("formulationPage");

  const revealButton = document.getElementById("revealButton");
  const progressFill = document.getElementById("formulationFill");
  const percentageText = document.getElementById("formulationPercent");
  const message = document.getElementById("formulationMessage");
  const warningStream = document.getElementById("warningStream");
  const reactor = document.getElementById("reactorChamber");
  const core = document.getElementById("reactorCore");

  revealButton.disabled = true;
  document.getElementById("finalSystemLog").classList.remove("show");

  clearFormulationTimers();

  // Restart all ingredient animations.
  const flyItems = [
    "flyWisdom", "flyFaith", "flyHumor",
    "flyPatience", "flyLove", "flyChaos"
  ];

  flyItems.forEach(id => {
    const element = document.getElementById(id);
    element.classList.remove("fly-active");
    void element.offsetWidth;
  });

  // Reactor activation.
  reactor.classList.add("reactor-running");
  core.classList.add("reactor-active");

  let currentWarning = 0;

  const warningInterval = setInterval(() => {
    if (currentWarning < warningMessages.length) {
      warningStream.innerHTML +=
        `<p>${warningMessages[currentWarning]}</p>`;

      warningStream.scrollTop = warningStream.scrollHeight;
      currentWarning++;
    }
  }, 1150);

  formulationTimers.push(warningInterval);

  const totalDuration = 14000;
  const progressInterval = 100;

  let elapsed = 0;

  const progressTimer = setInterval(() => {
    elapsed += progressInterval;

    const percentage = Math.min(
      100,
      Math.round((elapsed / totalDuration) * 100)
    );

    progressFill.style.width = percentage + "%";
    percentageText.textContent = percentage + "%";

    const messageIndex = Math.min(
      formulationMessages.length - 1,
      Math.floor((percentage / 100) * formulationMessages.length)
    );

    message.textContent = formulationMessages[messageIndex];

    if (percentage >= 100) {
      clearInterval(progressTimer);
    }
  }, progressInterval);

  formulationTimers.push(progressTimer);

  // Launch the six ingredients one by one.
  const animationItems = [
    "flyWisdom", "flyFaith", "flyHumor",
    "flyPatience", "flyLove", "flyChaos"
  ];

  animationItems.forEach((id, index) => {
    schedule(() => {
      const element = document.getElementById(id);

      element.classList.remove("fly-active");
      void element.offsetWidth;
      element.classList.add("fly-active");
    }, 800 + index * 1500);
  });

  // Reactor visual effects.
  schedule(() => {
    core.style.boxShadow = "0 0 55px rgba(190,230,140,.7)";
    core.style.background = "rgba(75, 105, 65, .95)";
    message.textContent = "ALL COMPONENTS MERGING...";
  }, 8500);

  schedule(() => {
    core.style.transform = "translate(-50%, -50%) scale(1.15)";
    core.style.filter = "brightness(1.5)";
    message.textContent = "FINAL COMPATIBILITY TEST...";
  }, 11000);

  schedule(() => {
    clearInterval(warningInterval);

    progressFill.style.width = "100%";
    percentageText.textContent = "100%";
    message.textContent = "FORMULATION SUCCESSFUL.";

    document.getElementById("finalSystemLog").classList.add("show");

    core.style.boxShadow = "0 0 65px rgba(190,230,140,.8)";
    core.style.background = "#536e4b";

    warningStream.innerHTML +=
      "<p>› 100% — FORMULATION SUCCESSFUL ✓</p>";

    revealButton.disabled = false;
    revealButton.classList.add("ready");
    revealButton.textContent = "REVEAL THE PRODUCT →";

    window.scrollTo({
      top: document.body.scrollHeight,
      behavior: "smooth"
    });
  }, totalDuration + 300);

}


/* ======================================
   PRODUCT REVEAL
====================================== */

function revealProduct() {
  if (!formulationStarted) return;

  const button = document.getElementById("revealButton");

  if (button.disabled) return;

  showPage("productPage");
}


/* ======================================
   INITIAL SETUP
====================================== */

document.addEventListener("DOMContentLoaded", () => {
  // Make sure the modal starts hidden.
  document.getElementById("ingredientModal").classList.remove("show");

  // Keep the formulation button locked at the beginning.
  document.getElementById("mixButton").disabled = true;

  // Keep product reveal locked until the animation is complete.
  document.getElementById("revealButton").disabled = true;

  console.log(
    "%cKAK B™ LABORATORY",
    "color:#a8c69b;font-size:20px;font-weight:bold;"
  );

  console.log(
    "%cResearch team ready. Awaiting six ingredients...",
    "color:#e5a46f;"
  );
});
