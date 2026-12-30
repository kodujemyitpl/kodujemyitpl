// Fixed, fictional observations in seconds after the revocation decision.
// The slider changes the acceptance criterion, never the underlying history.
(() => {
  const panel = document.querySelector(".experiment");
  if (!panel) return;
  const slider = panel.querySelector("#deadline");
  const seconds = panel.querySelector("#seconds");
  const verdict = panel.querySelector("#verdict");
  const polish = document.documentElement.lang === "pl";
  const committedAt = 42;

  function evaluate() {
    const limit = slider.valueAsNumber;
    const lateBy = committedAt - limit;
    const time = limit + " s";
    seconds.value = time;
    slider.setAttribute("aria-valuetext", time);
    panel.style.setProperty(
      "--cutoff",
      (100 * limit) / Number(slider.max) + "%",
    );
    panel.dataset.breach = String(lateBy >= 0);
    if (lateBy > 0) {
      verdict.textContent = polish
        ? `Przekroczenie o ${lateBy} s. Zapis po 42 s naruszył limit ${time}.`
        : `${lateBy} s late. The write at 42 s missed the ${time} cutoff.`;
    } else if (lateBy === 0) {
      verdict.textContent = polish
        ? "Naruszenie dokładnie w chwili T. Od 42. sekundy zapis jest już zabroniony."
        : "Breach exactly at T. A write at 42 seconds is already forbidden.";
    } else {
      verdict.textContent = polish
        ? `Zapis nastąpił ${-lateBy} s przed granicą T. Ta próba nie rozstrzyga, czy wszystkie ścieżki zapisu są już zablokowane.`
        : `The write was ${-lateBy} s before T. This run cannot establish whether all write paths are now blocked.`;
    }
  }

  slider.addEventListener("input", evaluate);
  evaluate();
  panel.querySelector(".control").hidden = false;
})();
