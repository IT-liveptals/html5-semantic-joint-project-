const SAVED_JOBS_KEY = "devhub_saved_jobs";
const THEME_KEY = "devhub_theme";

let modalElement;
let lastFocusedElement = null;

const getSavedJobs = () => {
  try {
    const rawValue = localStorage.getItem(SAVED_JOBS_KEY);
    const parsed = JSON.parse(rawValue ?? "[]");

    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const persistSavedJobs = (savedJobs) => {
  localStorage.setItem(SAVED_JOBS_KEY, JSON.stringify(savedJobs));
};

const updateSaveButtonUI = (button, isSaved) => {
  if (!button) {
    return;
  }

  button.textContent = isSaved ? "Saved" : "Save Job";
  button.classList.toggle("saved", isSaved);
  button.setAttribute("aria-pressed", String(isSaved));
};

const highlightSavedJobs = () => {
  const savedSet = new Set(getSavedJobs());

  document.querySelectorAll(".job-card").forEach((card) => {
    const jobId = Number(card.dataset.jobId);
    const isSaved = savedSet.has(jobId);
    const saveButton = card.querySelector(".save-job-btn");

    card.classList.toggle("saved", isSaved);
    updateSaveButtonUI(saveButton, isSaved);
  });
};

const saveJob = (jobId) => {
  const numericJobId = Number(jobId);
  const savedJobs = getSavedJobs();

  if (!savedJobs.includes(numericJobId)) {
    persistSavedJobs([...savedJobs, numericJobId]);
  }

  highlightSavedJobs();
};

const getFocusableElements = (container) =>
  Array.from(
    container.querySelectorAll(
      'button, input, select, textarea, a[href], [tabindex]:not([tabindex="-1"])'
    )
  ).filter((element) => !element.hasAttribute("disabled"));

const trapFocus = (event) => {
  if (!modalElement || event.key !== "Tab") {
    return;
  }

  const focusableElements = getFocusableElements(modalElement);

  if (!focusableElements.length) {
    return;
  }

  const firstElement = focusableElements[0];
  const lastElement = focusableElements[focusableElements.length - 1];

  if (event.shiftKey && document.activeElement === firstElement) {
    event.preventDefault();
    lastElement.focus();
  } else if (!event.shiftKey && document.activeElement === lastElement) {
    event.preventDefault();
    firstElement.focus();
  }
};

const closeModal = () => {
  if (!modalElement) {
    return;
  }

  modalElement.classList.remove("open");
  modalElement.setAttribute("aria-hidden", "true");
  document.removeEventListener("keydown", trapFocus);

  if (lastFocusedElement) {
    lastFocusedElement.focus();
  }
};

const handleModalEscape = (event) => {
  if (event.key === "Escape") {
    closeModal();
  }
};

const openApplyModal = (job) => {
  if (!modalElement) {
    return;
  }

  const titleElement = modalElement.querySelector("#apply-job-title");
  const jobIdInput = modalElement.querySelector("#apply-job-id");
  const firstInput = modalElement.querySelector("#applicant-name");

  if (titleElement) {
    titleElement.textContent = `Apply to ${job.title} at ${job.company}`;
  }

  if (jobIdInput) {
    jobIdInput.value = String(job.id);
  }

  lastFocusedElement = document.activeElement;
  modalElement.classList.add("open");
  modalElement.setAttribute("aria-hidden", "false");

  document.addEventListener("keydown", trapFocus);
  setTimeout(() => firstInput?.focus(), 0);
};

const createApplyModal = () => {
  modalElement = document.createElement("div");
  modalElement.className = "apply-modal";
  modalElement.setAttribute("aria-hidden", "true");

  modalElement.innerHTML = `
    <div class="apply-modal__overlay" data-close-modal="true"></div>
    <section class="apply-modal__dialog" role="dialog" aria-modal="true" aria-labelledby="apply-job-title">
      <button type="button" class="apply-modal__close" aria-label="Close application modal" data-close-modal="true">Close</button>
      <h3 id="apply-job-title">Apply to Job</h3>
      <form id="application-form">
        <input id="apply-job-id" name="jobId" type="hidden" />

        <label for="applicant-name">Full Name</label>
        <input id="applicant-name" name="name" type="text" required />

        <label for="applicant-email">Email</label>
        <input id="applicant-email" name="email" type="email" required />

        <label for="applicant-portfolio">Portfolio URL</label>
        <input id="applicant-portfolio" name="portfolio" type="url" placeholder="https://" />

        <label for="applicant-message">Why are you a fit?</label>
        <textarea id="applicant-message" name="message" required></textarea>

        <button type="submit" class="apply-submit">Submit Application</button>
      </form>
    </section>
  `;

  document.body.append(modalElement);

  modalElement.addEventListener("click", (event) => {
    if (event.target instanceof HTMLElement && event.target.dataset.closeModal) {
      closeModal();
    }
  });

  const form = modalElement.querySelector("#application-form");
  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    closeModal();
  });

  document.addEventListener("keydown", handleModalEscape);
};

const applyTheme = (theme) => {
  const darkEnabled = theme === "dark";
  document.body.classList.toggle("dark", darkEnabled);

  const toggleButton = document.querySelector("#theme-toggle");
  if (toggleButton) {
    toggleButton.textContent = darkEnabled ? "Switch to Light" : "Switch to Dark";
    toggleButton.setAttribute("aria-pressed", String(darkEnabled));
  }
};

const initThemeToggle = () => {
  const toggleButton = document.querySelector("#theme-toggle");

  if (!toggleButton) {
    return;
  }

  const savedTheme = localStorage.getItem(THEME_KEY) ?? "dark";
  applyTheme(savedTheme);

  toggleButton.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark");
    const nextTheme = isDark ? "light" : "dark";

    localStorage.setItem(THEME_KEY, nextTheme);
    applyTheme(nextTheme);
  });
};

const observeJobCards = () => {
  const cards = document.querySelectorAll(".job-card");

  if (!("IntersectionObserver" in window)) {
    cards.forEach((card) => card.classList.add("in-view"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, cardsObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          cardsObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  cards.forEach((card) => {
    card.classList.remove("in-view");
    observer.observe(card);
  });
};

const initJobCardActions = () => {
  document.addEventListener("click", (event) => {
    const target = event.target;

    if (!(target instanceof HTMLElement)) {
      return;
    }

    const viewButton = target.closest(".view-job-btn");
    if (viewButton instanceof HTMLButtonElement) {
      const jobId = Number(viewButton.dataset.jobId);
      const selectedJob = (window.jobs ?? []).find((job) => job.id === jobId);

      if (selectedJob) {
        openApplyModal(selectedJob);
      }

      return;
    }

    const saveButton = target.closest(".save-job-btn");
    if (saveButton instanceof HTMLButtonElement) {
      const jobId = Number(saveButton.dataset.jobId);
      saveJob(jobId);
    }
  });
};

document.addEventListener("jobs:rendered", () => {
  highlightSavedJobs();
  observeJobCards();
});

document.addEventListener("DOMContentLoaded", () => {
  createApplyModal();
  initThemeToggle();
  initJobCardActions();
  highlightSavedJobs();
  observeJobCards();
});

window.saveJob = saveJob;
window.getSavedJobs = getSavedJobs;
