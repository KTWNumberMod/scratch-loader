const STUDIO_ID = "52229746";
const STUDIO_URL = `https://scratch.mit.edu/studios/${STUDIO_ID}/curators`;

const form = document.querySelector("#project-form");
const input = document.querySelector("#project-input");
const status = document.querySelector("#status");
const player = document.querySelector("#player");
const placeholder = document.querySelector("#project-placeholder");
const featuredLink = document.querySelector("#featured-link");
const featuredName = document.querySelector("#featured-name");
const featuredGrid = document.querySelector("#featured-grid");

function getProjectId(value) {
  const trimmed = value.trim();
  if (/^\d+$/.test(trimmed)) return trimmed;

  try {
    const url = new URL(trimmed.includes("://") ? trimmed : `https://${trimmed}`);
    if (!/(^|\.)scratch\.mit\.edu$/i.test(url.hostname)) return null;
    const match = url.pathname.match(/^\/projects\/(\d+)(?:\/|$)/);
    return match?.[1] ?? null;
  } catch {
    return null;
  }
}

function loadProject(value, updateHistory = true) {
  const id = getProjectId(value);
  if (!id) {
    status.textContent = "Enter a valid Scratch project ID or link.";
    input.setAttribute("aria-invalid", "true");
    return;
  }

  input.removeAttribute("aria-invalid");
  player.hidden = false;
  placeholder.hidden = true;
  player.src = `https://scratch.mit.edu/projects/${id}/embed`;
  status.textContent = `Loaded project ${id}`;

  if (updateHistory) {
    const url = new URL(window.location.href);
    url.searchParams.set("project", id);
    history.replaceState({}, "", url);
  }
}

form.addEventListener("submit", (event) => {
  event.preventMessageDefault?.();
  event.preventDefault();
  loadProject(input.value);
});

async function loadFeaturedProjects() {
  featuredLink.href = STUDIO_URL;
  featuredName.textContent = `Studio ${STUDIO_ID}`;

  try {
    const response = await fetch(`https://api.scratch.mit.edu/studios/${STUDIO_ID}/projects`);
    if (!response.ok) throw new Error("Studio unavailable");
    const projects = await response.json();

    projects.slice(0, 8).forEach((project) => {
      const id = project.id;
      const card = document.createElement("button");
      card.type = "button";
      card.className = "featured-card";
      card.setAttribute("aria-label", `Load ${project.title}`);

      const image = document.createElement("img");
      image.src = `https://cdn2.scratch.mit.edu/get_image/project/${id}_480x360.png`;
      image.alt = "";

      const title = document.createElement("span");
      title.textContent = project.title;

      card.append(image, title);
      card.addEventListener("click", () => {
        input.value = String(id);
        loadProject(String(id));
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
      featuredGrid.append(card);
    });
  } catch {
    featuredName.textContent = "Open featured projects studio";
  }
}

const initialProject = new URLSearchParams(location.search).get("project");
if (initialProject) {
  input.value = initialProject;
  loadProject(initialProject, false);
}

loadFeaturedProjects();
