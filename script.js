const tabs = [...document.querySelectorAll('[role="tab"]')];
const panels = [...document.querySelectorAll("[data-panel]")];

function showTab(name, moveFocus = false) {
  tabs.forEach((tab) => {
    const selected = tab.dataset.tab === name;
    tab.classList.toggle("is-active", selected);
    tab.setAttribute("aria-selected", String(selected));
    tab.tabIndex = selected ? 0 : -1;
  });

  panels.forEach((panel) => {
    panel.hidden = panel.dataset.panel !== name;
  });

  if (moveFocus) {
    document.querySelector(`[data-tab="${name}"]`).focus();
  }

  history.replaceState(null, "", `#${name}`);
}

tabs.forEach((tab, index) => {
  tab.addEventListener("click", () => showTab(tab.dataset.tab));
  tab.addEventListener("keydown", (event) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;

    event.preventDefault();
    showTab(tabs[nextIndex].dataset.tab, true);
  });
});

document.querySelectorAll("[data-go]").forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();
    showTab(link.dataset.go);
  });
});

const initialTab = location.hash.slice(1);
if (tabs.some((tab) => tab.dataset.tab === initialTab)) showTab(initialTab);

const photoInput = document.querySelector("#photo-upload");
const photo = document.querySelector("#reader-photo");
const photoPlaceholder = document.querySelector("#photo-placeholder");
let photoUrl;

photoInput.addEventListener("change", () => {
  const file = photoInput.files?.[0];
  if (!file) return;
  if (photoUrl) URL.revokeObjectURL(photoUrl);
  photoUrl = URL.createObjectURL(file);
  photo.src = photoUrl;
  photo.hidden = false;
  photoPlaceholder.hidden = true;
});

const article = document.querySelector(".article-body");
const articleText = article.cloneNode(true);
articleText.querySelectorAll(".quote-slot").forEach((slot) => slot.remove());
const wordCount = articleText.textContent.trim().split(/\s+/).filter(Boolean).length;
document.querySelector("#word-count").textContent = `${wordCount} words`;

window.addEventListener("beforeunload", () => {
  if (photoUrl) URL.revokeObjectURL(photoUrl);
});
