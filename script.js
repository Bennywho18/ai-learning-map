const progress = document.querySelector("#progress");
const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");

function updateProgress() {
  const scrollable = document.documentElement.scrollHeight - window.innerHeight;
  const ratio = scrollable > 0 ? window.scrollY / scrollable : 0;
  progress.style.width = String(Math.min(ratio * 100, 100)) + "%";
}
window.addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

menuToggle?.addEventListener("click", () => {
  const open = primaryNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(open));
  menuToggle.textContent = open ? "關閉" : "選單";
});
document.querySelectorAll(".primary-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    primaryNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
    if (menuToggle) menuToggle.textContent = "選單";
  });
});

document.querySelectorAll(".mode-tab").forEach((tab) => {
  tab.addEventListener("click", () => {
    const mode = tab.dataset.mode;
    document.querySelectorAll(".mode-tab").forEach((item) => {
      const selected = item === tab;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-selected", String(selected));
    });
    document.querySelectorAll(".mode-panel").forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.panel === mode);
    });
  });
});

const sections = Array.from(document.querySelectorAll("main section[id]"));
const navLinks = Array.from(document.querySelectorAll(".primary-nav a"));
const sectionObserver = new IntersectionObserver((entries) => {
  const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
  if (!visible) return;
  navLinks.forEach((link) => link.classList.toggle("active", link.getAttribute("href") === "#" + visible.target.id));
}, { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.25, 0.6] });
sections.forEach((section) => sectionObserver.observe(section));

document.querySelectorAll(".quiz-options button").forEach((button) => {
  button.addEventListener("click", () => {
    const feedback = document.querySelector(".quiz-feedback");
    document.querySelectorAll(".quiz-options button").forEach((item) => item.classList.remove("correct", "wrong"));
    if (button.dataset.correct === "true") {
      button.classList.add("correct");
      feedback.textContent = "答對了：這是在影像中定位物件，屬於物件偵測；若只回答整張圖的類別，才是影像分類。";
    } else {
      button.classList.add("wrong");
      feedback.textContent = "再想一下：題目要求「框出位置」，關鍵是影像中的空間位置。";
    }
  });
});

