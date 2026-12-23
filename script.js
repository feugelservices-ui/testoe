const target = new Date("2027-03-01T00:00:00+01:00");
const el = document.getElementById("countdown");

function updateCountdown() {
  const diff = target - new Date();
  if (diff <= 0) {
    el.textContent = "Wir sind gestartet.";
    return;
  }
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor(diff / 3600000) % 24;
  const minutes = Math.floor(diff / 60000) % 60;
  const seconds = Math.floor(diff / 1000) % 60;
  el.textContent = days + " Tage " + hours + " Std. " + minutes + " Min. " + seconds + " Sek.";
}

updateCountdown();
setInterval(updateCountdown, 1000);
