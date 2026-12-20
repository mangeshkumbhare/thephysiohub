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

    const result = await response.json();
    if (!result.ok) {
      throw new Error(result.error || "Submission failed");
    }

    form.reset();
    formStatus.textContent = "Thank you. Your appointment request has been sent.";
  } catch (error) {
    formStatus.textContent = "We could not send the request. Please call 91725 15386.";
  } finally {
    submitButton.disabled = false;
    submitButton.innerHTML = 'Request appointment <span>↗</span>';
  }
});
