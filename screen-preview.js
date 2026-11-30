const screenPreview = document.querySelector("#screen-preview");

if (typeof screenPreview?.showModal === "function") {
  const image = document.createElement("img");
  screenPreview.append(image);
  let opener;

  for (const link of document.querySelectorAll(".screen-image")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      opener = link;
      screenPreview.showModal();
      event.preventDefault();
    });
  }

  screenPreview.addEventListener("click", (event) => {
    if (event.target === screenPreview) screenPreview.close();
  });

  screenPreview.addEventListener("close", () => {
    opener?.focus({ preventScroll: true });
  });
}
