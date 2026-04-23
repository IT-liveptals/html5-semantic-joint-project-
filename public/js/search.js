const jobsEndpoint = "public/data/jobs.json";

const searchInput = document.querySelector("#job-search");
const sortSelect = document.querySelector("#job-sort");
const resultCount = document.querySelector("#results-count");

let jobsCache = [...(window.jobs ?? [])];

const filterJobs = (jobs, query) => {
  const normalizedQuery = query.trim().toLowerCase();

  if (!normalizedQuery) {
    return [...jobs];
  }

  return jobs.filter(({ title, company, tags }) => {
    const normalizedTags = tags.join(" ").toLowerCase();

    return (
      title.toLowerCase().includes(normalizedQuery) ||
      company.toLowerCase().includes(normalizedQuery) ||
      normalizedTags.includes(normalizedQuery)
    );
  });
};

const sortJobs = (jobs, sortBy) => {
  const sortedJobs = [...jobs];

  if (sortBy === "salary") {
    return sortedJobs.sort((a, b) => b.salary - a.salary);
  }

  return sortedJobs.sort(
    (a, b) => new Date(b.postedDate) - new Date(a.postedDate)
  );
};

const debounce = (fn, delay = 300) => {
  let timeoutId;

  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => fn(...args), delay);
  };
};

const refreshJobs = () => {
  const query = searchInput?.value ?? "";
  const sortBy = sortSelect?.value ?? "postedDate";
  const filtered = filterJobs(jobsCache, query);
  const sorted = sortJobs(filtered, sortBy);

  if (typeof window.renderAllJobs === "function") {
    window.renderAllJobs(sorted);
  }

  if (resultCount) {
    resultCount.textContent = `${sorted.length} ${sorted.length === 1 ? "job" : "jobs"}`;
  }
};

const handleSearchInput = debounce(() => {
  refreshJobs();
}, 250);

const loadJobs = async () => {
  try {
    if (jobsCache.length) {
      refreshJobs();
      return;
    }

    if (window.location.protocol === "file:" && Array.isArray(window.jobsData)) {
      jobsCache = [...window.jobsData];
      window.jobs = [...window.jobsData];
      refreshJobs();
      return;
    }

    const response = await fetch(jobsEndpoint);

    if (!response.ok) {
      throw new Error(`Failed to load jobs: ${response.status}`);
    }

    const jobs = await response.json();

    jobsCache = [...jobs];
    window.jobs = [...jobs];
    refreshJobs();
  } catch (error) {
    if (Array.isArray(window.jobsData)) {
      jobsCache = [...window.jobsData];
      window.jobs = [...window.jobsData];
      refreshJobs();
      return;
    }

    console.error(error);
  }
};

if (searchInput) {
  searchInput.addEventListener("input", handleSearchInput);
}

if (sortSelect) {
  sortSelect.addEventListener("change", refreshJobs);
}

document.addEventListener("DOMContentLoaded", () => {
  loadJobs();
});

window.filterJobs = filterJobs;
window.sortJobs = sortJobs;
window.debounce = debounce;
