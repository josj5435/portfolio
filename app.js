const select = (selector) => document.querySelector(selector);

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function facts(entries) {
  const list = element("dl", "case-facts");
  for (const [label, value] of entries) {
    const group = element("div");
    group.append(element("dt", null, label), element("dd", null, value));
    list.append(group);
  }
  return list;
}

const { name, introduction, aboutTitle, about, experience, projects } = portfolio;
select("#hero-title").textContent = name;
select(".hero-figure img").alt = `${name} 증명사진`;
select("#introduction").textContent = introduction;
select("#about-title").textContent = aboutTitle;
select("#about-text").replaceChildren(...about.map((paragraph) => element("p", null, paragraph)));
select("#experience-company").textContent = experience.company;
select("#experience-team").textContent = experience.team;
select("#footer-credit").textContent = `${name} · 개발 포트폴리오`;

const start = element("time", null, experience.start.replaceAll("-", "."));
start.dateTime = experience.start;
const end = element("time", null, experience.end.replaceAll("-", "."));
end.dateTime = experience.end;
select("#experience-period").append(start, "–", end);

const template = select("#project-template");

function createProject(project) {
  const article = template.content.firstElementChild.cloneNode(true);
  const find = (selector) => article.querySelector(selector);
  article.id = project.id;
  const title = find(".project-title");
  title.id = `${project.id}-title`;
  title.textContent = project.title;
  article.setAttribute("aria-labelledby", title.id);

  find(".project-category").textContent = project.category;
  find(".project-description").textContent = project.description;
  find(".project-role").textContent = project.role;
  find(".tags").replaceChildren(...project.technologies.map((tech) => element("li", null, tech)));
  find(".metrics").replaceChildren(...project.metrics.map(({ value, label }) => {
    const metric = element("div", "metric");
    metric.append(element("dt", null, label), element("dd", null, value));
    return metric;
  }));
  find(".metrics-note").textContent = project.metricsNote;

  const challenges = find(".challenges");
  challenges.id = `${project.id}-challenges`;
  find(".challenges-link").href = `#${challenges.id}`;
  find(".challenge-list").replaceChildren(...project.challenges.map((item) => {
    const card = element("div", "case-card");
    card.append(
      element("h5", null, item.title),
      facts([["문제", item.problem], ["해결", item.solution]]),
    );
    return card;
  }));

  const bugs = find(".bugs");
  bugs.id = `${project.id}-bugs`;
  find(".bugs-link").href = `#${bugs.id}`;
  find(".bug-list").replaceChildren(...project.bugs.map((item) => {
    const card = element("div", "case-card");
    card.append(
      element("p", "bug-platform", item.platform),
      element("h5", null, item.title),
      facts([["증상", item.symptom], ["검증", item.verification], [item.findingLabel, item.finding]]),
    );
    return card;
  }));
  return article;
}

const projectList = select("#project-list");
const cards = projects.map((project) => ({ project, article: createProject(project) }));
projectList.replaceChildren(...cards.map(({ article }) => article));

const categories = [...new Set(projects.map(({ category }) => category))];
if (categories.length > 1) {
  const filters = select("#filters");
  const filterOptions = [null, ...categories];
  const buttons = filterOptions.map((category) => {
    const button = element("button", "filter-button", category ?? "전체");
    button.type = "button";
    button.setAttribute("aria-pressed", String(category === null));
    button.setAttribute("aria-controls", "project-list");
    button.addEventListener("click", () => {
      let visible = 0;
      for (const { project, article } of cards) {
        const show = category === null || project.category === category;
        article.hidden = !show;
        if (show) visible += 1;
      }
      for (const entry of buttons) {
        entry.setAttribute("aria-pressed", String(entry === button));
      }
      select("#project-results").textContent = `${category ?? "전체"} 프로젝트 ${visible}개`;
    });
    return button;
  });
  filters.replaceChildren(...buttons);
  filters.hidden = false;
}
