const select = (selector) => document.querySelector(selector);

function element(tag, className, content) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (content) node.textContent = content;
  return node;
}

function fillTags(list, items) {
  list.replaceChildren(...items.map((item) => element("li", null, item)));
  list.hidden = items.length === 0;
}

function fillLinks(container, items) {
  const links = items
    .filter(({ href }) => href)
    .map(({ label, href, primary }) => {
      const link = element("a", primary ? "button button-primary" : "button button-secondary", label);
      link.href = href;
      return link;
    });
  container.replaceChildren(...links);
  container.hidden = links.length === 0;
}

const { name, demo, headline, introduction, aboutTitle, about, skills, contactTitle,
  contactMessage, email, github, resume, projects } = portfolio;

document.title = `${name} | 개발자 포트폴리오`;
select('meta[name="description"]').content = introduction;
select("#sample-label").hidden = !demo;
select("#headline").textContent = headline[0];
select("#headline-accent").textContent = headline[1] || "";
select("#introduction").textContent = introduction;
select("#about-title").textContent = aboutTitle;
select("#about-text").replaceChildren(...about.map((paragraph) => element("p", null, paragraph)));
select("#footer-credit").textContent = `${name} · 개발자 포트폴리오`;

if (github) {
  const heroLink = select("#hero-secondary");
  heroLink.textContent = "GitHub";
  heroLink.href = github;
}

select("#skills").replaceChildren(...skills.map(({ label, items }) => {
  const group = element("div", "skill-group");
  const tags = element("ul", "tags");
  fillTags(tags, items);
  group.append(element("h3", null, label), tags);
  return group;
}));
select("#skills").hidden = skills.length === 0;

select("#contact-title").textContent = contactTitle;
const configuredContact = email || github || resume;
select("#contact-caption").textContent = demo && !configuredContact
  ? "예시 포트폴리오입니다. 실제 연락처는 등록되어 있지 않습니다."
  : contactMessage;
fillLinks(select("#contact-links"), [
  { label: "이메일 보내기", href: email ? `mailto:${email}` : "", primary: true },
  { label: "GitHub", href: github },
  { label: "이력서", href: resume },
]);

const dialog = select("#project-detail");
let detailTrigger = null;

function openProject(project, trigger) {
  detailTrigger = trigger;
  select("#detail-category").textContent = demo ? `${project.category} · 예시 프로젝트` : project.category;
  select("#detail-title").textContent = project.title;
  select("#detail-summary").textContent = project.description;

  const facts = [
    ["풀고자 한 문제", project.problem],
    ["맡은 역할", project.role],
    ["해결 과정", project.approach],
  ].filter(([, value]) => value);

  select("#detail-facts").replaceChildren(...facts.map(([label, value]) => {
    const group = element("div");
    group.append(element("dt", null, label), element("dd", null, value));
    return group;
  }));
  select("#detail-facts").hidden = facts.length === 0;

  fillTags(select("#detail-tags"), project.technologies);
  fillLinks(select("#detail-links"), [
    { label: "데모 보기", href: project.live, primary: true },
    { label: "소스 코드", href: project.source },
  ]);

  dialog.showModal();
  dialog.scrollTop = 0;
}

dialog.addEventListener("close", () => detailTrigger?.focus());

function createCover(project) {
  const cover = element("div", "project-cover");
  const template = document.getElementById(`cover-${project.cover}`);

  if (project.image) {
    const image = element("img");
    image.src = project.image;
    image.alt = project.imageAlt || "";
    image.loading = "lazy";
    cover.append(image);
  } else if (template) {
    cover.append(template.content.cloneNode(true));
  } else {
    const wordmark = element("span", "cover-wordmark", project.title);
    wordmark.setAttribute("aria-hidden", "true");
    cover.append(wordmark);
  }

  return cover;
}

function createProject(project) {
  const card = element("article", "project-card");
  const body = element("div", "project-body");
  const tags = element("ul", "tags");
  tags.setAttribute("aria-label", "사용 기술");
  fillTags(tags, project.technologies);

  const detail = element("button", "project-detail-button", "상세 보기");
  detail.type = "button";
  detail.setAttribute("aria-label", `${project.title} 상세 보기`);
  detail.setAttribute("aria-haspopup", "dialog");
  detail.addEventListener("click", () => openProject(project, detail));

  body.append(
    element("p", "project-category", project.category),
    element("h3", null, project.title),
    element("p", "project-description", project.description),
    tags,
    detail,
  );
  card.append(createCover(project), body);
  return { category: project.category, card };
}

const cards = projects.map(createProject);
const projectList = select("#project-list");
const filters = select("#filters");
const categories = [...new Set(projects.map(({ category }) => category))];
const filterOptions = [null, ...categories];

projectList.replaceChildren(...cards.map(({ card }) => card));
select("#project-empty").hidden = cards.length > 0;
filters.hidden = categories.length < 2;

const filterButtons = filterOptions.map((category) => {
  const button = element("button", "filter-button", category ?? "전체");
  button.type = "button";
  button.setAttribute("aria-pressed", String(category === null));
  button.setAttribute("aria-controls", "project-list");
  button.addEventListener("click", () => {
    let visible = 0;
    for (const entry of cards) {
      const show = category === null || entry.category === category;
      entry.card.hidden = !show;
      if (show) visible += 1;
    }
    for (const entry of filterButtons) {
      entry.setAttribute("aria-pressed", String(entry === button));
    }
    select("#project-results").textContent = `${category ?? "전체"} 프로젝트 ${visible}개`;
  });
  return button;
});
filters.replaceChildren(...filterButtons);
