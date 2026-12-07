const form = document.querySelector("#project-form");
const input = document.querySelector("#project-input");
const status = document.querySelector("#status");
const panel = document.querySelector("#player-panel");
const player = document.querySelector("#player");
const projectLabel = document.querySelector("#project-label");
const openProject = document.querySelector("#open-project");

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
    status.textContent = "Enter a numeric project ID or a Scratch project URL, such as scratch.mit.edu/projects/123456789.";
    input.setAttribute("aria-invalid", "true");
    input.focus();
    return;
  }

  input.removeAttribute("aria-invalid");
  const projectUrl = `https://scratch.mit.edu/projects/${id}/`;
  player.src = `${projectUrl}embed`;
  openProject.href = projectUrl;
  projectLabel.textContent = `Project ${id}`;
  status.textContent = `Loading Scratch project ${id}…`;
  panel.hidden = false;

  if (updateHistory) {
    const url = new URL(window.location.href);
    url.searchParams.set("project", id);
    window.history.replaceState({}, "", url);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  loadProject(input.value);
});

player.addEventListener("load", () => {
  if (!panel.hidden) status.textContent = "Project loaded. Use the player controls to start it.";
});

const initialProject = new URLSearchParams(window.location.search).get("project");
if (initialProject) {
  input.value = initialProject;
  loadProject(initialProject, false);
}
