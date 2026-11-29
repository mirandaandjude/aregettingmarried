// Shared navigation and wedding countdown
document.addEventListener("DOMContentLoaded", () => {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.querySelector(".main-nav");

  if (menuButton && navigation) {
    menuButton.addEventListener("click", () => {
      const isOpen = navigation.classList.toggle("open");
      menuButton.setAttribute("aria-expanded", String(isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
      menuButton.textContent = isOpen ? "×" : "☰";
    });
  }

  const countdown = document.querySelector(".countdown");
  if (!countdown) return;

  // Change this date/time to your wedding date. The time is local to the visitor's browser.
  const targetDate = new Date(countdown.dataset.date).getTime();
  const fields = {
    days: countdown.querySelector("[data-days]"),
    hours: countdown.querySelector("[data-hours]"),
    minutes: countdown.querySelector("[data-minutes]"),
    seconds: countdown.querySelector("[data-seconds]")
  };
  const message = document.querySelector("[data-countdown-message]");

  function updateCountdown() {
    const distance = targetDate - Date.now();

    if (distance <= 0) {
      Object.values(fields).forEach(field => { if (field) field.textContent = "00"; });
      if (message) message.textContent = "Today is the day! ♡";
      return;
    }

    const values = {
      days: Math.floor(distance / 86400000),
      hours: Math.floor((distance / 3600000) % 24),
      minutes: Math.floor((distance / 60000) % 60),
      seconds: Math.floor((distance / 1000) % 60)
    };

    Object.entries(values).forEach(([key, value]) => {
      if (fields[key]) fields[key].textContent = String(value).padStart(key === "days" ? 3 : 2, "0");
    });
  }

  updateCountdown();
  window.setInterval(updateCountdown, 1000);
});
