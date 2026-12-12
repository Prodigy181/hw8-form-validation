/* Homework 8: Form with Validation & API Fetch
   1. Empty-field validation (submit is intercepted with preventDefault)
   2. Format validation (email must look like name@site.com)
   3. Error messages show in the page (no alert()) and clear as soon as the user starts typing
   4. Bonus: fetch() a public API (GitHub) and show the result, with error handling */

const form = document.getElementById("contact-form");
const fieldIds = ["name", "email", "subject", "message"];

const emptyMessages = {
  name: "Please enter your name.",
  email: "Please enter your email address.",
  subject: "Please enter a subject.",
  message: "Please write a message."
};

function showError(input, text) {
  const errorEl = document.getElementById(input.id + "-error");
  errorEl.textContent = text;
  errorEl.hidden = false;
  input.setAttribute("aria-invalid", "true");
}

function clearError(input) {
  const errorEl = document.getElementById(input.id + "-error");
  errorEl.hidden = true;
  errorEl.textContent = "";
  input.removeAttribute("aria-invalid");
}

// Returns true if the field is OK, false (and shows an error) if not
function validateField(input) {
  const value = input.value.trim();

  if (value === "") {
    showError(input, emptyMessages[input.id]);
    return false;
  }

  if (input.id === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    showError(input, "Please enter a valid email address, like name@example.com.");
    return false;
  }

  return true;
}

// The error clears automatically as soon as the user starts correcting the field
fieldIds.forEach(function (id) {
  const input = document.getElementById(id);
  input.addEventListener("input", function () {
    clearError(input);
    document.getElementById("form-success").hidden = true;
  });
});

form.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  let allValid = true;
  fieldIds.forEach(function (id) {
    const input = document.getElementById(id);
    clearError(input);
    if (!validateField(input)) {
      allValid = false;
    }
  });

  if (!allValid) {
    // Move focus to the first field with a problem so keyboard users land on it
    form.querySelector("[aria-invalid='true']").focus();
    return;
  }

  const success = document.getElementById("form-success");
  success.hidden = false;
  success.focus();
  form.reset();
});

/* ---------- Bonus: fetch() from a free public API ---------- */
const card = document.getElementById("github-card");

fetch("https://api.github.com/users/Prodigy181")
  .then(function (response) {
    if (!response.ok) {
      throw new Error("GitHub API error: " + response.status);
    }
    return response.json();
  })
  .then(function (data) {
    card.textContent = "";

    const wrapper = document.createElement("div");
    wrapper.className = "gh-profile";

    const avatar = document.createElement("img");
    avatar.className = "gh-avatar";
    avatar.src = data.avatar_url;
    avatar.alt = "GitHub avatar for " + data.login;

    const info = document.createElement("div");

    const heading = document.createElement("h3");
    const link = document.createElement("a");
    link.href = data.html_url;
    link.textContent = "@" + data.login;
    link.target = "_blank";
    link.rel = "noopener";
    heading.appendChild(link);

    const bio = document.createElement("p");
    bio.textContent = data.bio || "No bio set.";

    const stats = document.createElement("ul");
    stats.className = "gh-stats";
    [["repos", data.public_repos], ["followers", data.followers]].forEach(function (pair) {
      const li = document.createElement("li");
      li.textContent = pair[1] + " " + pair[0];
      stats.appendChild(li);
    });

    info.append(heading, bio, stats);
    wrapper.append(avatar, info);
    card.appendChild(wrapper);
  })
  .catch(function (error) {
    card.textContent = "";
    const p = document.createElement("p");
    p.className = "placeholder";
    p.textContent = "Could not load GitHub profile right now.";
    card.appendChild(p);
    console.error(error);
  });
