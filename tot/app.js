(function () {
  var EMAIL = "crdelucas@ideal-ai.co";
  var hour = document.querySelector(".hour");
  var note = document.getElementById("hourNote");
  var NOTES = {
    guess: "Payroll tells you the hour was paid. It does not tell you what the hour did.",
    measured: "Typical field construction, not your site. Value added is about 6 minutes in the hour; the bar draws Support and Waste at one point within their ranges. Measure yours to know which minutes to go after."
  };

  var touched = false;
  function show(state) {
    hour.dataset.state = state;
    note.textContent = NOTES[state];
    hour.querySelectorAll(".switch button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.state === state));
    });
  }
  hour.querySelectorAll(".switch button").forEach(function (b) {
    b.addEventListener("click", function () { touched = true; show(b.dataset.state); });
  });
  /* un solo momento animado: la hora se "mide" sola si nadie ha tocado el control */
  if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    setTimeout(function () { if (!touched) show("measured"); }, 1800);
  }

  var form = document.getElementById("form");
  var status = document.getElementById("status");
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    var f = new FormData(form);
    var body = ["Hello, I would like to set up a call about TOT Agent.", "",
      "Name: " + f.get("name"), "Company: " + f.get("company"),
      "Role: " + f.get("role"), "Best days and times: " + (f.get("when") || "")].join("\n");
    location.href = "mailto:" + EMAIL + "?subject=" + encodeURIComponent("TOT Agent call: " + f.get("company")) +
      "&body=" + encodeURIComponent(body);
    status.textContent = "If no email window opened, write to " + EMAIL + ".";
  });

  document.getElementById("copy").addEventListener("click", function () {
    var done = function (ok) { status.textContent = ok ? "Email address copied." : "Could not copy. Select the address instead."; };
    if (!navigator.clipboard) return done(false);
    navigator.clipboard.writeText(EMAIL).then(function () { done(true); }, function () { done(false); });
  });
})();
