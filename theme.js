"use strict";

// The saved theme goes on before the first paint, so a light page never flashes dark.
try {
  if (localStorage.getItem('gamestheory_theme') === 'light') {
    document.documentElement.dataset.theme = 'light';
    document.querySelector('meta[name="theme-color"]').content = '#f3f6fb';
  }
} catch (e) { /* storage may be blocked */ }
