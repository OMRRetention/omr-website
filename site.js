// Shows image and graph placeholders everywhere except the live site.
if (!/(^|\.)omrretention\.com$/i.test(location.hostname)) document.documentElement.classList.add("draft");
// Draws the before-and-after member story.
(function () {
  var cls = { "1": "on", "m": "miss", "t": "txt", "x": "x" };
  document.querySelectorAll(".days").forEach(function (el) {
    el.innerHTML = el.getAttribute("data-days").split("").map(function (c) {
      return cls[c] ? '<i class="' + cls[c] + '"></i>' : "<i></i>";
    }).join("");
  });
})();
