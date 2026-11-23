(() => {
  "use strict";

  const { palette, deepPalette, contrast } = globalThis.Stillwater;
  const neutrals = ({ background, surface, foreground, ansi }) => ({ background, surface, foreground, "ansi-8": ansi[8] });
  const current = neutrals(palette);
  const deep = neutrals(deepPalette);
  const deeper = { ...current, background: deep.background, surface: deep.surface };
  const options = [
    ["A · Current", "The shipped dark palette.", current],
    ["B · Deeper slate", "Darker background and panel. Text stays the same.", deeper],
    ["C · Stillwater Deep", "The same surfaces as B, with softer text and comments.", deep],
  ];

  function renderCard(title, note, colors) {
    const card = document.querySelector("#study-card").content.firstElementChild.cloneNode(true);
    const terminal = card.querySelector(".terminal");
    for (const [role, color] of Object.entries(colors)) terminal.style.setProperty(`--${role}`, color);
    card.querySelector("h3").textContent = title;
    card.querySelector("[data-note]").textContent = note;

    const { background, surface, foreground, "ansi-8": comment } = colors;
    const ratios = (ink) => [background, surface].map((bg) => `${contrast(ink, bg).toFixed(1)}:1`).join(" / ");
    const metrics = card.querySelector("dl");
    for (const [label, value] of [
      ["Ground / panel", `${background} / ${surface}`], ["Text / comments", `${foreground} / ${comment}`],
      ["Text on ground / panel", ratios(foreground)], ["Comments on ground / panel", ratios(comment)],
    ]) {
      const term = document.createElement("dt");
      const detail = document.createElement("dd");
      term.textContent = label;
      detail.textContent = value;
      metrics.append(term, detail);
    }
    return card;
  }

  const picker = document.querySelector("#study-view");
  const samples = document.querySelector("#samples");
  for (const [index, option] of options.entries()) {
    samples.append(renderCard(...option));
    picker.add(new Option(option[0], String(index)));
  }
  function updateView() {
    const all = picker.value === "all";
    samples.classList.toggle("study-single", !all);
    Array.from(samples.children).forEach((card, index) => { card.hidden = !all && String(index) !== picker.value; });
  }
  picker.addEventListener("change", updateView);
  updateView();
  picker.closest("label").hidden = false;
})();
