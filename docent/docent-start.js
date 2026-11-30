/* Behoud eerder gedeelde handleidinglinks onder docent/index.html#onderwerp/pagina. */
(() => {
  'use strict';
  const known = ['snelstart','voorbereiding','leerroute','oefendienst','sla','casussen','coaching','problemen','verslag','beheer'];
  const match = /^#([a-z]+)\/(\d+)$/.exec(window.location.hash);
  if (match && known.includes(match[1])) window.location.replace('handleiding.html' + window.location.hash);
})();
