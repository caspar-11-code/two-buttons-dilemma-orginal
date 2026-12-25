/* Runs in <head>: the language chosen in the game or, on a first visit, the language of the browser. */
"use strict";

(function () {
  const known = (code) => (["en", "pl", "fr"].includes(code) ? code : "");
  let saved = "";
  try { saved = localStorage.getItem("gamestheory_lang"); } catch { /* blocked storage */ }
  const lang = known(saved) || known((navigator.language || "").toLowerCase().slice(0, 2)) || "en";
  document.documentElement.lang = lang;
  if (lang !== "en") document.title = document.currentScript.dataset[lang];
})();
