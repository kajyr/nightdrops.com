// Expandable phrases on the home page.
// Server HTML: <span data-reveal="id"> phrases and <div id="id" data-reveal-block> blocks,
// all visible. With JS (html.js) only blocks with .is-open are shown.
(function () {
  const LABEL_OPEN_ALL = "or read it all at once";
  const LABEL_FOLD = "fold it back";

  const blocks = Array.from(document.querySelectorAll("[data-reveal-block]"));
  const allControl = document.querySelector("[data-reveal-all]");
  if (!blocks.length) return;

  const buttonFor = id => document.querySelector(`button[aria-controls="${id}"]`);
  const isVisible = el => el.getClientRects().length > 0;

  // Upgrade phrases to real buttons
  for (const span of document.querySelectorAll("span[data-reveal]")) {
    const id = span.dataset.reveal;
    if (!document.getElementById(id)) continue;
    const button = document.createElement("button");
    button.type = "button";
    button.className = "reveal-toggle";
    button.setAttribute("aria-expanded", "false");
    button.setAttribute("aria-controls", id);
    button.textContent = span.textContent;
    span.replaceWith(button);
  }

  function setOpen(block, open) {
    block.classList.toggle("is-open", open);
    const button = buttonFor(block.id);
    if (button) button.setAttribute("aria-expanded", String(open));
  }

  function close(block) {
    setOpen(block, false);
    // Closing a parent closes and resets everything nested inside it
    for (const nested of block.querySelectorAll("[data-reveal-block]")) setOpen(nested, false);
  }

  function notifyMaps() {
    for (const container of document.querySelectorAll("[data-dive-map]")) {
      if (isVisible(container)) {
        document.dispatchEvent(new CustomEvent("divemap:show", { detail: { container } }));
      }
    }
  }

  function allOpen() {
    return blocks.every(b => b.classList.contains("is-open"));
  }

  function sync() {
    if (allControl) allControl.textContent = allOpen() ? LABEL_FOLD : LABEL_OPEN_ALL;
    notifyMaps();
  }

  document.addEventListener("click", e => {
    const button = e.target.closest("button.reveal-toggle[aria-controls]");
    if (!button) return;
    const block = document.getElementById(button.getAttribute("aria-controls"));
    if (!block) return;
    if (block.classList.contains("is-open")) close(block);
    else setOpen(block, true);
    sync();
  });

  if (allControl) {
    allControl.hidden = false;
    allControl.addEventListener("click", () => {
      const open = !allOpen();
      for (const block of blocks) setOpen(block, open);
      sync();
    });
  }

  sync();
})();
