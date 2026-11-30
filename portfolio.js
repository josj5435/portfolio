// Earlier versions of the page loaded this file before rendering any projects.
if (document.getElementById("project-template") || document.getElementById("project-detail")) {
  const current = new URL("./index.html?v=4", window.location.href);
  current.hash = window.location.hash;
  if (current.href !== window.location.href) {
    window.location.replace(current.href);
  }
}
