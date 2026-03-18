const screens = {
  ask: document.getElementById("screen-ask"),
  progress: document.getElementById("screen-progress"),
  confirmed: document.getElementById("screen-confirmed"),
  panel: document.getElementById("screen-panel")
};

const copyVariants = {
  friction: {
    headline: "Skip the income form",
    subcopy:
      "We can check your income directly from your bank in around 30 seconds. No typing and no paperwork.",
    bullets: [
      "We only check income details needed for offer matching.",
      "You see offers you're more likely to get, not just generic matches.",
      "We never store your banking login details.",
      "It's your choice: connect now or enter income manually."
    ]
  },
  certainty: {
    headline: "Only see offers you'll actually get",
    subcopy:
      "Connect your bank so we can verify your net income and show offers with stronger availability confidence.",
    bullets: [
      "We verify monthly income directly from your Barclays account.",
      "Verified income helps unlock more reliable offer matching.",
      "The check takes around 30 seconds and does not impact your credit score.",
      "You stay in control and can enter income manually instead."
    ]
  }
};

const logLimit = 7;
const counts = {
  connect: Number(localStorage.getItem("prototype_connect_count") || "0"),
  manual: Number(localStorage.getItem("prototype_manual_count") || "0")
};

let currentVariant = "friction";
let progressTimer = null;

const askHeadline = document.getElementById("ask-headline");
const askSubcopy = document.getElementById("ask-subcopy");
const askBenefits = document.getElementById("ask-benefits");
const connectCount = document.getElementById("connect-count");
const manualCount = document.getElementById("manual-count");
const progressBar = document.getElementById("progress-bar");
const progressSteps = Array.from(document.querySelectorAll("#progress-steps li"));
const manualHelper = document.getElementById("manual-helper");
const interactionLog = document.getElementById("interaction-log");

function showScreen(target) {
  Object.values(screens).forEach((screen) => screen.classList.remove("active"));
  screens[target].classList.add("active");
}

function renderVariant(variant) {
  currentVariant = variant;
  const content = copyVariants[variant];
  askHeadline.textContent = content.headline;
  askSubcopy.textContent = content.subcopy;
  askBenefits.innerHTML = content.bullets.map((line) => `<li>${line}</li>`).join("");
  addLogEntry(`Copy variant selected: ${variant === "friction" ? "A" : "B"}`);
}

function renderCounts() {
  connectCount.textContent = String(counts.connect);
  manualCount.textContent = String(counts.manual);
}

function persistCounts() {
  localStorage.setItem("prototype_connect_count", String(counts.connect));
  localStorage.setItem("prototype_manual_count", String(counts.manual));
}

function addLogEntry(message) {
  const row = document.createElement("li");
  const now = new Date();
  row.textContent = `[${now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}] ${message}`;
  interactionLog.prepend(row);
  while (interactionLog.children.length > logLimit) {
    interactionLog.removeChild(interactionLog.lastElementChild);
  }
}

function beginVerificationFlow() {
  showScreen("progress");
  resetProgress();
  addLogEntry(`Connected bank via variant ${currentVariant === "friction" ? "A" : "B"}`);

  const checkpoints = [22, 48, 74, 100];
  let i = 0;
  progressTimer = setInterval(() => {
    const percent = checkpoints[i];
    progressBar.style.width = `${percent}%`;
    if (progressSteps[i]) {
      progressSteps[i].classList.add("done");
    }
    i += 1;

    if (i === checkpoints.length) {
      clearInterval(progressTimer);
      setTimeout(() => {
        showScreen("confirmed");
      }, 350);
    }
  }, 600);
}

function resetProgress() {
  if (progressTimer) {
    clearInterval(progressTimer);
  }
  progressBar.style.width = "0%";
  progressSteps.forEach((step) => step.classList.remove("done"));
}

document.querySelectorAll('input[name="copy-variant"]').forEach((radio) => {
  radio.addEventListener("change", (event) => {
    renderVariant(event.target.value);
  });
});

document.getElementById("connect-bank").addEventListener("click", () => {
  counts.connect += 1;
  manualHelper.classList.remove("visible");
  persistCounts();
  renderCounts();
  beginVerificationFlow();
});

document.getElementById("manual-entry").addEventListener("click", () => {
  counts.manual += 1;
  persistCounts();
  renderCounts();
  manualHelper.classList.add("visible");
  addLogEntry("Selected manual entry (path intentionally not built)");
});

document.getElementById("see-offers").addEventListener("click", () => {
  showScreen("panel");
  addLogEntry("Viewed panel with income-verified badge");
});

document.getElementById("restart-flow").addEventListener("click", () => {
  showScreen("ask");
  manualHelper.classList.remove("visible");
  addLogEntry("Prototype restarted at income step");
});

renderVariant(currentVariant);
renderCounts();
