const jobs = [
  {
    id: 1,
    title: "Senior Frontend Engineer",
    company: "PixelForge",
    location: "Remote",
    salary: 145000,
    type: "Full-time",
    postedDate: "2026-04-21",
    tags: ["react", "typescript", "design-systems"],
  },
  {
    id: 2,
    title: "Backend Platform Developer",
    company: "CloudNest",
    location: "Austin, USA",
    salary: 152000,
    type: "Full-time",
    postedDate: "2026-04-19",
    tags: ["nodejs", "microservices", "kafka"],
  },
  {
    id: 3,
    title: "Full Stack JavaScript Developer",
    company: "OrbitWare",
    location: "Berlin, Germany",
    salary: 132000,
    type: "Hybrid",
    postedDate: "2026-04-15",
    tags: ["nextjs", "nodejs", "postgres"],
  },
  {
    id: 4,
    title: "Mobile React Native Engineer",
    company: "AppLoom",
    location: "Lisbon, Portugal",
    salary: 118000,
    type: "Full-time",
    postedDate: "2026-04-16",
    tags: ["react-native", "ios", "android"],
  },
  {
    id: 5,
    title: "DevOps Automation Engineer",
    company: "StackSprint",
    location: "Remote",
    salary: 160000,
    type: "Contract",
    postedDate: "2026-04-20",
    tags: ["aws", "terraform", "ci-cd"],
  },
  {
    id: 6,
    title: "Junior Frontend Developer",
    company: "BrightByte",
    location: "Lagos, Nigeria",
    salary: 68000,
    type: "Full-time",
    postedDate: "2026-04-10",
    tags: ["html", "css", "javascript"],
  },
  {
    id: 7,
    title: "Data Engineer",
    company: "MetricMind",
    location: "Toronto, Canada",
    salary: 141000,
    type: "Hybrid",
    postedDate: "2026-04-11",
    tags: ["python", "spark", "etl"],
  },
  {
    id: 8,
    title: "Machine Learning Engineer",
    company: "NeuroPeak",
    location: "San Francisco, USA",
    salary: 178000,
    type: "Full-time",
    postedDate: "2026-04-22",
    tags: ["python", "pytorch", "mlops"],
  },
  {
    id: 9,
    title: "UI Engineer",
    company: "CraftedCanvas",
    location: "Remote",
    salary: 127000,
    type: "Contract",
    postedDate: "2026-04-09",
    tags: ["accessibility", "css", "animation"],
  },
  {
    id: 10,
    title: "QA Automation Developer",
    company: "TestPilot",
    location: "Cape Town, South Africa",
    salary: 99000,
    type: "Full-time",
    postedDate: "2026-04-18",
    tags: ["playwright", "typescript", "testing"],
  },
  {
    id: 11,
    title: "Security Engineer",
    company: "ShieldStack",
    location: "Dublin, Ireland",
    salary: 169000,
    type: "Full-time",
    postedDate: "2026-04-17",
    tags: ["security", "threat-modeling", "cloud"],
  },
  {
    id: 12,
    title: "Site Reliability Engineer",
    company: "UptimeWorks",
    location: "Remote",
    salary: 171000,
    type: "Full-time",
    postedDate: "2026-04-12",
    tags: ["kubernetes", "observability", "linux"],
  },
  {
    id: 13,
    title: "Product Engineer",
    company: "FlowBridge",
    location: "London, UK",
    salary: 136000,
    type: "Hybrid",
    postedDate: "2026-04-08",
    tags: ["vue", "graphql", "ux"],
  },
  {
    id: 14,
    title: "Go Backend Engineer",
    company: "LatencyLab",
    location: "Warsaw, Poland",
    salary: 154000,
    type: "Full-time",
    postedDate: "2026-04-14",
    tags: ["golang", "grpc", "distributed-systems"],
  },
  {
    id: 15,
    title: "Technical Writer (Developer Docs)",
    company: "DocuGrid",
    location: "Remote",
    salary: 92000,
    type: "Part-time",
    postedDate: "2026-04-07",
    tags: ["documentation", "api", "developer-experience"],
  },
  {
    id: 16,
    title: "Angular Frontend Engineer",
    company: "Northstar Apps",
    location: "Stockholm, Sweden",
    salary: 124000,
    type: "Full-time",
    postedDate: "2026-04-13",
    tags: ["angular", "rxjs", "typescript"],
  },
  {
    id: 17,
    title: "Cloud Solutions Architect",
    company: "InfraNova",
    location: "New York, USA",
    salary: 190000,
    type: "Full-time",
    postedDate: "2026-04-06",
    tags: ["aws", "architecture", "leadership"],
  },
  {
    id: 18,
    title: "Python API Developer",
    company: "RapidRoute",
    location: "Nairobi, Kenya",
    salary: 109000,
    type: "Full-time",
    postedDate: "2026-04-05",
    tags: ["python", "fastapi", "rest"],
  },
  {
    id: 19,
    title: "Blockchain Smart Contract Engineer",
    company: "ChainWorks",
    location: "Remote",
    salary: 165000,
    type: "Contract",
    postedDate: "2026-04-04",
    tags: ["solidity", "web3", "security"],
  },
  {
    id: 20,
    title: "Entry Level Web Developer",
    company: "LaunchPad Studio",
    location: "Accra, Ghana",
    salary: 58000,
    type: "Internship",
    postedDate: "2026-04-03",
    tags: ["html", "css", "javascript"],
  },
];

const formatSalary = (salary) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(salary);

const formatPostedDate = (postedDate) =>
  new Date(postedDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });

const renderJobCard = (job) => {
  const { id, title, company, location, salary, type, postedDate, tags } = job;

  const card = document.createElement("article");
  card.className = "job-card";
  card.dataset.jobId = id;

  const tagsMarkup = tags
    .map((tag) => `<span class="job-tag">${tag}</span>`)
    .join("");

  card.innerHTML = `
    <h3>${title}</h3>
    <p><strong>Company:</strong> ${company}</p>
    <p><strong>Location:</strong> ${location}</p>
    <p><strong>Salary:</strong> ${formatSalary(salary)}</p>
    <p><strong>Type:</strong> ${type}</p>
    <p><strong>Posted:</strong> ${formatPostedDate(postedDate)}</p>
    <div class="job-tags">${tagsMarkup}</div>
    <div class="job-actions">
      <button class="view-job-btn" type="button" data-job-id="${id}">View Job</button>
      <button class="save-job-btn" type="button" data-job-id="${id}">Save Job</button>
    </div>
  `;

  return card;
};

const renderAllJobs = (jobsToRender) => {
  const listingsContainer = document.querySelector(".job-listings");

  if (!listingsContainer) {
    return;
  }

  listingsContainer.replaceChildren();

  if (!jobsToRender.length) {
    const emptyState = document.createElement("article");
    emptyState.className = "job-card";
    emptyState.innerHTML = "<h3>No matching jobs found</h3><p>Try a different keyword or filter.</p>";
    listingsContainer.append(emptyState);
  } else {
    const cards = jobsToRender.map((job) => renderJobCard(job));
    listingsContainer.append(...cards);
  }

  document.dispatchEvent(
    new CustomEvent("jobs:rendered", {
      detail: { jobs: jobsToRender },
    })
  );
};

window.jobs = jobs;
window.renderJobCard = renderJobCard;
window.renderAllJobs = renderAllJobs;

document.addEventListener("DOMContentLoaded", () => {
  renderAllJobs(jobs);
});
