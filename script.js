"use strict";

document.addEventListener("DOMContentLoaded", () => {

  const fmtEUR = new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 0 });
  const fmtNum = new Intl.NumberFormat("de-DE");

  /* Fortschrittsbalken + Countdown */
  const section = document.querySelector("#fortschritt");
  if (section) {
    const goal = Number(section.dataset.goal) || 0;
    const current = Number(section.dataset.current) || 0;
    const donors = Number(section.dataset.donors) || 0;
    const deadline = section.dataset.deadline;

    const pct = goal > 0 ? Math.min(100, (current / goal) * 100) : 0;
    const fill = document.getElementById("progressFill");
    if (fill) {
      fill.style.width = "0%";
      requestAnimationFrame(() => { fill.style.width = pct + "%"; });
      fill.parentElement.setAttribute("aria-valuemax", goal);
      fill.parentElement.setAttribute("aria-valuenow", current);
    }

    const label = document.getElementById("progressLabel");
    if (label) label.textContent = fmtEUR.format(current) + " von " + fmtEUR.format(goal) + " (" + pct.toFixed(1) + " %)";

    const set = (id, val) => { const el = document.getElementById(id); if (el) el.textContent = val; };
    set("statCurrent", fmtEUR.format(current));
    set("statGoal", fmtEUR.format(goal));
    set("statDonors", fmtNum.format(donors));

    if (deadline) {
      const days = Math.ceil((new Date(deadline) - new Date()) / 86400000);
      set("statDays", days > 0 ? fmtNum.format(days) : "0");
    }
  }

  /* FAQ-Akkordeon */
  document.querySelectorAll(".faq-question").forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".faq-item");
      const open = item.classList.toggle("open");
      btn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  });

  /* Kopier-Buttons */
  document.querySelectorAll(".copy-btn").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const text = btn.dataset.copyTarget || "";
      try {
        await navigator.clipboard.writeText(text.replace(/\s+/g, ""));
        const old = btn.textContent;
        btn.textContent = "kopiert \u2713";
        setTimeout(() => (btn.textContent = old), 1500);
      } catch (e) {
        btn.textContent = "bitte manuell kopieren";
      }
    });
  });

  /* Mobile Navigation */
  const navToggle = document.getElementById("navToggle");
  const siteNav = document.getElementById("siteNav");
  if (navToggle && siteNav) {
    navToggle.addEventListener("click", () => {
      const open = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      navToggle.setAttribute("aria-label", open ? "Men\u00fc schlie\u00dfen" : "Men\u00fc \u00f6ffnen");
    });
    siteNav.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => siteNav.classList.remove("open"))
    );
  }
});
