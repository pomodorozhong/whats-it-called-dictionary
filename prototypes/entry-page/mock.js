// Shared mockup behaviour: the "show field names" toggle, remembered per browser.
(function () {
  var box = document.getElementById("toggle-fields");
  if (!box) return;
  var saved = null;
  try { saved = localStorage.getItem("hideFields"); } catch (e) {}
  if (saved === "1") { box.checked = false; document.body.classList.add("hide-fields"); }
  box.addEventListener("change", function () {
    document.body.classList.toggle("hide-fields", !box.checked);
    try { localStorage.setItem("hideFields", box.checked ? "0" : "1"); } catch (e) {}
  });
})();
