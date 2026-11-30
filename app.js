const projects = Array.from(document.querySelectorAll("#project-list .project[data-category]"));
const categories = [...new Set(projects.map((project) => project.dataset.category))];

if (projects.length === 0 && (document.getElementById("project-template") || document.getElementById("project-detail"))) {
  const update = document.createElement("script");
  update.src = "./portfolio.js?v=5";
  document.head.append(update);
} else if (
  ["#maestro-e2e-challenges", "#maestro-e2e-bugs"].includes(window.location.hash) &&
  !document.getElementById(window.location.hash.slice(1))
) {
  window.location.replace("./projects/daouoffice.html" + window.location.hash);
} else if (categories.length > 1) {
  const filters = document.querySelector("#filters");
  const results = document.querySelector("#project-results");
  const options = [null, ...categories];
  const buttons = options.map((category) => {
    const button = document.createElement("button");
    button.className = "filter-button";
    button.type = "button";
    button.textContent = category ?? "전체";
    button.setAttribute("aria-pressed", String(category === null));
    button.setAttribute("aria-controls", "project-list");
    button.addEventListener("click", () => {
      let visible = 0;
      for (const project of projects) {
        const show = category === null || project.dataset.category === category;
        project.hidden = !show;
        if (show) visible += 1;
      }
      for (const entry of buttons) {
        entry.setAttribute("aria-pressed", String(entry === button));
      }
      results.textContent = `${category ?? "전체"} 프로젝트 ${visible}개`;
    });
    return button;
  });
  filters.replaceChildren(...buttons);
  filters.hidden = false;
}
