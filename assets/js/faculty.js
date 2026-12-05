/* The page links, mobile menu and publication records work without JavaScript. */
document.addEventListener("click", function (event) {
  for (const menu of document.querySelectorAll("details.switcher[open]")) {
    if (!menu.contains(event.target) || event.target.closest("a")) menu.open = false;
  }
});
document.addEventListener("keydown", function (event) {
  if (event.key === "Escape") {
    const menu = document.querySelector("details.switcher[open]");
    if (menu) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  }
});
for (const bar of document.querySelectorAll("[data-publication-filters]")) {
  const section = bar.closest("section");
  const papers = [...section.querySelectorAll("article[data-topic]")];
  const buttons = [...bar.querySelectorAll("button[data-filter]")];
  const status = section.querySelector(".filter-status");
  function selectTopic(topic) {
    let count = 0;
    for (const paper of papers) {
      paper.hidden = topic !== "all" && !paper.dataset.topic.split(/\s+/).includes(topic);
      if (!paper.hidden) count += 1;
    }
    for (const button of buttons)
      button.setAttribute("aria-pressed", String(button.dataset.filter === topic));
    status.textContent = count + (count === 1 ? " paper" : " papers");
  }
  for (const button of buttons)
    button.addEventListener("click", () => selectTopic(button.dataset.filter));
  bar.hidden = false;
  selectTopic("all");
  window.addEventListener("hashchange", function () {
    const target = document.getElementById(location.hash.slice(1));
    if (target && papers.includes(target) && target.hidden) {
      selectTopic("all");
      target.scrollIntoView();
    }
  });
}
for (const button of document.querySelectorAll("[data-copy-bio]")) {
  const group = button.closest("[data-speaker-kit]");
  const bio = group.querySelector("[data-bio-text]");
  const status = group.querySelector('[role="status"]');
  button.hidden = false;
  button.addEventListener("click", async function () {
    try {
      await navigator.clipboard.writeText(bio.innerText.trim());
      status.textContent = "Biography copied.";
    } catch {
      const range = document.createRange();
      range.selectNodeContents(bio);
      const selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
      status.textContent = "Biography selected. Use Copy on your device.";
    }
  });
}

// Only count visits to the public GitHub Pages site.
if (location.origin === "https://cf-kwong.github.io") {
  const counter = document.createElement("script");
  counter.async = true;
  counter.src = "https://gc.zgo.at/count.js";
  counter.dataset.goatcounter = "https://cf-kwong.goatcounter.com/count";
  counter.dataset.goatcounterSettings = JSON.stringify({ no_events: true, referrer: "" });
  document.head.appendChild(counter);
}
