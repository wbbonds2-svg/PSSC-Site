// Sends the site's forms to Formspree (or any service that accepts a POST and returns JSON).
// Set each form's action="https://formspree.io/f/XXXXXXX" — see README.md.
document.querySelectorAll("form[data-ajax]").forEach((form) => {
  const status = form.querySelector(".form-status");
  const button = form.querySelector("button[type=submit]");
  const label = button.textContent;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (form.action.includes("YOUR_FORM_ID")) {
      status.className = "form-status err";
      status.textContent = "This form isn't connected yet. Please check back soon.";
      return;
    }
    button.disabled = true;
    button.textContent = "Sending…";
    status.className = "form-status";
    status.textContent = "";
    try {
      const res = await fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" },
      });
      if (!res.ok) throw new Error(res.statusText);
      form.reset();
      status.className = "form-status ok";
      status.textContent = form.dataset.success || "Thanks! We got your message.";
      button.textContent = "Sent";
    } catch {
      status.className = "form-status err";
      status.textContent = "Something went wrong. Please try again in a minute.";
      button.textContent = label;
      button.disabled = false;
    }
  });
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
