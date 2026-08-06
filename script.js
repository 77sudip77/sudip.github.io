(function () {
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("site-nav");

  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!open));
      nav.classList.toggle("is-open", !open);
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        toggle.setAttribute("aria-expanded", "false");
        nav.classList.remove("is-open");
      });
    });
  }

  [".about-grid", ".skill-card", ".hobby-list", ".contact-grid"].forEach((sel) => {
    document.querySelectorAll(sel).forEach((el) => el.classList.add("reveal"));
  });

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.1 }
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
  } else {
    document.querySelectorAll(".reveal").forEach((el) => el.classList.add("is-visible"));
  }

  const DISCORD_USERNAME = "magic_muff1n";
  const discordLink = document.getElementById("discord-link");
  const toast = document.getElementById("contact-toast");

  function showToast(message) {
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    toast.classList.add("is-shown");
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => {
      toast.classList.remove("is-shown");
      toast.hidden = true;
    }, 3200);
  }

  if (discordLink) {
    discordLink.addEventListener("click", (event) => {
      event.preventDefault();

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(DISCORD_USERNAME).then(
          () => showToast("Username copied — add friend as magic_muff1n in Discord"),
          () => showToast("Add friend on Discord: magic_muff1n")
        );
      } else {
        showToast("Add friend on Discord: magic_muff1n");
      }

      const opener = document.createElement("iframe");
      opener.setAttribute("aria-hidden", "true");
      opener.style.display = "none";
      opener.src = "discord://";
      document.body.appendChild(opener);
      window.setTimeout(() => opener.remove(), 1500);

      window.open("https://discord.com/app", "_blank", "noopener,noreferrer");
    });
  }
})();
