// Launch switch: paste the full Amazon product URL between these quotes.
const AMAZON_URL = "";

const notice = document.querySelector("#coming-soon");
const orderLinks = document.querySelectorAll(".order");
if (AMAZON_URL) {
  for (const link of orderLinks) link.href = AMAZON_URL;
  document.querySelector(".availability").hidden = true;
} else {
  for (const link of orderLinks) {
    link.setAttribute("aria-haspopup", "dialog");
    link.setAttribute("aria-label", "Buy on Amazon — coming soon");
    link.addEventListener("click", event => {
      event.preventDefault();
      notice.showModal();
    });
  }
}
notice.querySelector("a").addEventListener("click", () => notice.close());
notice.addEventListener("click", event => {
  if (event.target !== notice) return;
  const rect = notice.getBoundingClientRect();
  if (event.clientX < rect.left || event.clientX > rect.right ||
      event.clientY < rect.top || event.clientY > rect.bottom) notice.close();
});

const samples = document.querySelector(".samples");
const excerpts = Array.from(samples.querySelectorAll("article"));
const controls = document.querySelector(".controls");
let current = 0;
function showExcerpt(index) {
  current = (index + excerpts.length) % excerpts.length;
  excerpts.forEach((article, i) => article.setAttribute("aria-hidden", i !== current));
  controls.querySelector("span").textContent = (current + 1) + " / " + excerpts.length;
}
const [previous, next] = controls.querySelectorAll("button");
previous.addEventListener("click", () => showExcerpt(current - 1));
next.addEventListener("click", () => showExcerpt(current + 1));
controls.addEventListener("keydown", event => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
    event.preventDefault();
    showExcerpt(current + (event.key === "ArrowLeft" ? -1 : 1));
  }
});
showExcerpt(0);
controls.hidden = false;
