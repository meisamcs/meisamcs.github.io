"use strict";

function enablePublicationSearch() {
  const controls = document.querySelector("[data-publication-search]");
  if (!controls) return;

  const query = controls.querySelector("input");
  const category = controls.querySelector("select");
  const count = document.querySelector("[data-publication-count]");
  const entries = Array.from(document.querySelectorAll("[data-publication-kind]"), entry => ({
    entry,
    searchableText: entry.textContent.toLocaleLowerCase(),
    kind: entry.dataset.publicationKind,
  }));

  function filter() {
    const words = query.value.trim().toLocaleLowerCase().split(/\s+/).filter(Boolean);
    const kind = category.value;
    let displayed = 0;
    for (const item of entries) {
      const matches = (kind === "all" || item.kind === kind) && words.every(word => item.searchableText.includes(word));
      item.entry.hidden = !matches;
      if (matches) displayed += 1;
    }
    count.textContent = displayed === 0 ? "No results. Try a different search or type." : `${displayed} of ${entries.length} entries`;
  }

  controls.addEventListener("submit", event => event.preventDefault());
  query.addEventListener("input", filter);
  category.addEventListener("change", filter);
  filter();
  controls.hidden = false;
}

function enableAddressDemo() {
  const demo = document.querySelector("[data-address-demo]");
  if (!demo) return;

  const pageSize = 4096;
  const frameForPage = [7, 12, null];
  const buttons = Array.from(demo.querySelectorAll("button"));
  const output = demo.querySelector("output");
  const hex = value => `0x${value.toString(16).toUpperCase()}`;

  for (const button of buttons) {
    button.addEventListener("click", () => {
      const address = Number(button.dataset.address);
      const page = Math.floor(address / pageSize);
      const offset = address % pageSize;
      const frame = frameForPage[page];
      for (const choice of buttons) choice.setAttribute("aria-pressed", String(choice === button));
      const virtual = `Virtual page ${page}, offset ${hex(offset)}.`;
      output.textContent = frame === null
        ? `${virtual} The page is absent, so the access faults.`
        : `${virtual} Frame ${frame} gives physical address ${hex(frame * pageSize + offset)}.`;
    });
  }
  demo.hidden = false;
}

function enablePrivacyDemo() {
  const demo = document.querySelector("[data-dp-demo]");
  if (!demo) return;

  const slider = demo.querySelector("input");
  const output = demo.querySelector("output");
  function update() {
    const epsilon = Number(slider.value);
    const expectedError = 1 / epsilon;
    output.textContent = `ε = ${epsilon.toFixed(1)}. Expected absolute noise: ${expectedError.toFixed(2)} ${expectedError === 1 ? "count" : "counts"}.`;
  }
  slider.addEventListener("input", update);
  update();
  demo.hidden = false;
}

enablePublicationSearch();
enableAddressDemo();
enablePrivacyDemo();
