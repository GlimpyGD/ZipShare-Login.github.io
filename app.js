(() => {
  const backend = String((window.ZIPSHARE_CONFIG || {}).backendUrl || "").trim().replace(/\/+$/, "");
  const $ = id => document.getElementById(id);
  let mode = "login";

  function error(message) {
    $("error").textContent = message;
    $("error").hidden = false;
  }

  function setMode(next) {
    mode = next;
    const registering = mode === "register";
    $("loginTab").classList.toggle("selected", !registering);
    $("registerTab").classList.toggle("selected", registering);
    $("heading").textContent = registering ? "Join ZipShare" : "Welcome back";
    $("subtitle").textContent = registering ? "Create your creator community account." : "Sign in to continue to ZipShare.";
    $("action").value = mode;
    $("emailGroup").hidden = !registering;
    $("confirmGroup").hidden = !registering;
    $("forgot").hidden = registering;
    $("email").required = registering;
    $("confirm").required = registering;
    $("password").autocomplete = registering ? "new-password" : "current-password";
    $("submitButton").textContent = registering ? "Create ZipShare account →" : "Log in to ZipShare →";
    $("error").hidden = true;
  }

  function ready() {
    if (!backend) {
      error("Set ZIPSHARE_CONFIG.backendUrl in config.js to your existing Flask server address first.");
      return false;
    }
    try {
      const url = new URL(backend);
      if (url.protocol !== "https:" && !["localhost","127.0.0.1"].includes(url.hostname)) {
        error("Your public Flask server must use HTTPS.");
        return false;
      }
    } catch {
      error("The backend URL in config.js is invalid.");
      return false;
    }
    return true;
  }

  $("loginTab").addEventListener("click", () => setMode("login"));
  $("registerTab").addEventListener("click", () => setMode("register"));

  $("authForm").addEventListener("submit", event => {
    event.preventDefault();
    $("error").hidden = true;
    if (!ready()) return;
    if (mode === "register" && $("password").value !== $("confirm").value) {
      error("The passwords do not match.");
      return;
    }
    $("authForm").action = backend + "/auth";
    $("authForm").submit();
  });

  $("guestForm").addEventListener("submit", event => {
    event.preventDefault();
    if (!ready()) return;
    $("guestForm").action = backend + "/guest";
    $("guestForm").submit();
  });

  $("forgotLink").addEventListener("click", event => {
    event.preventDefault();
    if (!ready()) return;
    location.href = backend + "/forgot-password";
  });

  if (backend) $("setupNotice").hidden = true;
  setMode("login");
})();
