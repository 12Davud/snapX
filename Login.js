"use strict";

const card = document.getElementById("authCard");

const panels = {
    login: document.getElementById("loginPanel"),
    signup: document.getElementById("signupPanel")
};

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const panelHeading = document.getElementById("panelHeading");
const panelDescription = document.getElementById("panelDescription");
const panelSwitch = document.getElementById("panelSwitch");

const demoMessage = document.getElementById("demoMessage");
const demoContinue = document.getElementById("demoContinue");

document.getElementById("currentYear").textContent =
    new Date().getFullYear();

function clearDemoMessage() {
    demoMessage.textContent = "";
    demoContinue.hidden = true;
}

function setMode(mode, moveFocus = false) {
    const activeMode = mode === "signup" ? "signup" : "login";

    card.dataset.view = activeMode;

    Object.entries(panels).forEach(([name, panel]) => {
        const active = name === activeMode;

        panel.inert = !active;
        panel.setAttribute("aria-hidden", String(!active));
    });

    document.querySelectorAll(".mobile-switch [data-mode]")
        .forEach(button => {
            button.setAttribute(
                "aria-pressed",
                String(button.dataset.mode === activeMode)
            );
        });

    if (activeMode === "signup") {
        panelHeading.innerHTML = "Already one<br>of us?";

        panelDescription.textContent =
            "Step back into your creative world. " +
            "There’s always another perspective to discover.";

        panelSwitch.textContent = "Log in ↗";
        panelSwitch.dataset.mode = "login";

        document.title = "Join Snapx";
    } else {
        panelHeading.innerHTML =
            "A fresh frame.<br>A new connection.";

        panelDescription.textContent =
            "Join a community that sees things differently.";

        panelSwitch.textContent = "Create an account ↗";
        panelSwitch.dataset.mode = "signup";

        document.title = "Log in — Snapx";
    }

    clearDemoMessage();

    const url = new URL(window.location.href);
    url.searchParams.set("mode", activeMode);

    try {
        history.replaceState(null, "", url);
    } catch {
        // Form switching still works if URL updates are unavailable.
    }

    if (moveFocus) {
        panels[activeMode].querySelector("h1").focus({
            preventScroll: true
        });
    }
}

document.querySelectorAll("[data-mode]").forEach(button => {
    button.addEventListener("click", () => {
        setMode(button.dataset.mode, true);
    });
});

/* Password visibility */

document.querySelectorAll("[data-password]").forEach(button => {
    button.addEventListener("click", () => {
        const input = document.getElementById(
            button.dataset.password
        );

        const show = input.type === "password";

        input.type = show ? "text" : "password";

        button.textContent = show ? "Hide" : "Show";

        button.setAttribute(
            "aria-label",
            show ? "Hide password" : "Show password"
        );

        button.setAttribute("aria-pressed", String(show));
    });
});

/* Form feedback */

function showError(form, message, field) {
    form.querySelector(".form-error").textContent = message;

    if (field) {
        field.setAttribute("aria-invalid", "true");
        field.focus();
    }
}

[loginForm, signupForm].forEach(form => {
    form.addEventListener("input", event => {
        form.querySelector(".form-error").textContent = "";
        event.target.removeAttribute("aria-invalid");
        clearDemoMessage();
    });
});

function resetPasswordFields(form) {
    form.querySelectorAll(".password-field input").forEach(input => {
        input.value = "";
        input.type = "password";
    });

    form.querySelectorAll("[data-password]").forEach(button => {
        button.textContent = "Show";
        button.setAttribute("aria-label", "Show password");
        button.setAttribute("aria-pressed", "false");
    });
}

function showDemoResult(message) {
    demoMessage.textContent = message;
    demoContinue.hidden = false;

    demoMessage.scrollIntoView({
        behavior: "auto",
        block: "nearest"
    });

    demoContinue.focus({ preventScroll: true });
}

/* Login demonstration */

loginForm.addEventListener("submit", event => {
    event.preventDefault();

    const email = loginForm.elements.email;
    email.value = email.value.trim();

    if (!loginForm.reportValidity()) return;

    loginForm.querySelector(".form-error").textContent = "";

    resetPasswordFields(loginForm);

    showDemoResult(
        "Login form preview complete. " +
        "No credentials were verified and you are not signed in. " +
        "You can continue exploring as a guest."
    );
});

/* Sign-up demonstration */

signupForm.addEventListener("submit", event => {
    event.preventDefault();

    const name = signupForm.elements.displayName;
    const email = signupForm.elements.email;
    const password = signupForm.elements.password;
    const confirmation = signupForm.elements.confirmPassword;

    name.value = name.value.trim();
    email.value = email.value.trim();

    if (name.value.length < 2) {
        showError(
            signupForm,
            "Enter a display name with at least 2 characters.",
            name
        );
        return;
    }

    if (!signupForm.reportValidity()) return;

    if (password.value !== confirmation.value) {
        showError(
            signupForm,
            "Your passwords don’t match. Please check them.",
            confirmation
        );
        return;
    }

    signupForm.querySelector(".form-error").textContent = "";

    const displayName = name.value;

    resetPasswordFields(signupForm);

    showDemoResult(
        `Looking good, ${displayName}. ` +
        "Your sign-up form passed the demo checks. " +
        "No account was created. Continue exploring as a guest."
    );
});

/* Open the form requested by the link. */

const initialMode = new URLSearchParams(
    window.location.search
).get("mode");

setMode(initialMode);