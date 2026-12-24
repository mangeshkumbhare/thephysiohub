const menu = document.querySelector(".menu");
const nav = document.querySelector("#nav");

menu?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
});

nav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menu?.setAttribute("aria-expanded", "false");
  });
});

const carousel = document.querySelector(".difference-carousel");
const cards = Array.from(carousel?.querySelectorAll(".difference-card") ?? []);
const dots = Array.from(carousel?.querySelectorAll(".difference-dot") ?? []);
const previousButton = carousel?.querySelector("#difference-prev");
const nextButton = carousel?.querySelector("#difference-next");
const toggleButton = carousel?.querySelector("#difference-toggle");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

if (cards.length && dots.length === cards.length) {
  let activeIndex = 0;
  let rotationTimer;
  let paused = reducedMotion.matches;

  const showCard = (index) => {
    activeIndex = (index + cards.length) % cards.length;
    cards.forEach((card, cardIndex) => {
      const active = cardIndex === activeIndex;
      card.classList.toggle("is-active", active);
      card.setAttribute("aria-hidden", String(!active));
      dots[cardIndex].classList.toggle("is-active", active);
      if (active) {
        dots[cardIndex].setAttribute("aria-current", "true");
      } else {
        dots[cardIndex].removeAttribute("aria-current");
      }
    });
  };

  const stopRotation = () => {
    window.clearInterval(rotationTimer);
    rotationTimer = undefined;
  };

  const startRotation = () => {
    stopRotation();
    if (!paused && !document.hidden && !reducedMotion.matches) {
      rotationTimer = window.setInterval(() => showCard(activeIndex + 1), 5000);
    }
  };

  const updateToggle = () => {
    if (!toggleButton) return;
    toggleButton.disabled = reducedMotion.matches;
    toggleButton.setAttribute("aria-pressed", String(paused));
    toggleButton.setAttribute(
      "aria-label",
      reducedMotion.matches
        ? "Automatic rotation disabled by reduced-motion preference"
        : paused
          ? "Resume automatic rotation"
          : "Pause automatic rotation"
    );
    toggleButton.textContent = paused ? "▶" : "Ⅱ";
  };

  const moveTo = (index) => {
    showCard(index);
    startRotation();
  };

  previousButton?.addEventListener("click", () => moveTo(activeIndex - 1));
  nextButton?.addEventListener("click", () => moveTo(activeIndex + 1));
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => moveTo(index));
  });
  toggleButton?.addEventListener("click", () => {
    paused = !paused;
    updateToggle();
    startRotation();
  });
  document.addEventListener("visibilitychange", startRotation);
  reducedMotion.addEventListener("change", (event) => {
    if (event.matches) paused = true;
    updateToggle();
    startRotation();
  });

  showCard(0);
  updateToggle();
  startRotation();
}

const revealTargets = document.querySelectorAll(
  ".technique-card, .movement-card, .physio-profile, .knowledge-card, .service-card"
);

if ("IntersectionObserver" in window && !reducedMotion.matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("motion-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -24px 0px" });

  revealTargets.forEach((target) => {
    target.classList.add("motion-reveal");
    revealObserver.observe(target);
  });
  document.documentElement.classList.add("motion-enabled");
}

const form = document.querySelector("#appointment-form");
const formStatus = document.querySelector("#form-status");

form?.addEventListener("submit", async (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }

  const scriptUrl = form.action;
  const submitButton = form.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = "Sending request...";
  formStatus.textContent = "";

  try {
    const response = await fetch(scriptUrl, {
      method: "POST",
      body: new URLSearchParams(Object.fromEntries(new FormData(form)))
    });

    if (!response.ok) {
      throw new Error(`Appointment service returned HTTP ${response.status}`);
    }

    const result = await response.json();
    if (!result.ok) {
      throw new Error(result.error || "Submission failed");
    }

    form.reset();
    formStatus.textContent = "Thank you. Your appointment request has been sent.";
  } catch (error) {
    console.error("Appointment request failed:", error);
    formStatus.textContent = "We could not send the request. Please call 91725 15386.";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Request appointment <span>↗</span>';
  }
});
