(() => {
  function startCountdown() {
    const el = document.getElementById("premiere-countdown");
    if (!el) return;
    const target = new Date(
      (window.LEAGUE_RUNTIME || window.LEAGUE || {}).premiereDateTime || el.dataset.premiereAt || ""
    ).getTime();
    if (!el || !Number.isFinite(target)) return;

    clearInterval(window.__premiereCountdownTimer);

    const pad = (n) => String(n).padStart(2, "0");

    function updateCountdown() {
      const remaining = target - Date.now();

      if (remaining <= 0) {
        el.textContent = el.dataset.completeText || "PREMIERE COMPLETE · LOCK IN BEFORE EPISODE 2";
        el.style.whiteSpace = "normal";
        return;
      }

      const totalSeconds = Math.floor(remaining / 1000);
      const days = Math.floor(totalSeconds / 86400);
      const hours = Math.floor((totalSeconds % 86400) / 3600);
      const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;

      el.innerHTML = `<span>${days}</span><small>DAYS</small> <span>${pad(hours)}</span><small>HRS</small> <span>${pad(minutes)}</span><small>MIN</small> <span>${pad(seconds)}</span><small>SEC</small>`;
    }

    updateCountdown();
    window.__premiereCountdownTimer = setInterval(updateCountdown, 1000);
  }

  window.addEventListener("leagueSettingsReady", startCountdown);
  if (window.LEAGUE_RUNTIME || document.getElementById("premiere-countdown")?.dataset.premiereAt) startCountdown();
})();