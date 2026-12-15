(function () {
  var q = new URLSearchParams(location.search), erlaubt = /^(papier|kuehl|sand)$/;
  function setze(s) { if (erlaubt.test(s || "")) document.getElementById("stil").href = "stile/" + s + ".css"; }
  setze(q.get("stil"));
  var y = parseInt(q.get("y"), 10);
  if (y > 0) addEventListener("load", function () { scrollTo(0, y); });
  addEventListener("message", function (e) { if (e.origin === location.origin && e.data) setze(e.data.stil); });
})();
