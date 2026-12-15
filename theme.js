// Retient le choix jour/nuit d'une page à l'autre.
// La case #theme inverse le réglage de l'appareil (voir style.css).
(() => {
  const KEY = "theme";
  const toggle = document.getElementById("theme");
  const deviceDark = matchMedia("(prefers-color-scheme: dark)");

  // Le stockage peut être bloqué (navigation privée) : le site marche alors sans mémoire.
  const read = () => { try { return localStorage.getItem(KEY); } catch { return null; } };
  const save = (mode) => { try { localStorage.setItem(KEY, mode); } catch { /* choix non retenu */ } };

  const apply = () => {
    const mode = read();
    if (mode) toggle.checked = (mode === "nuit") !== deviceDark.matches;
  };

  toggle.addEventListener("change", () => save(toggle.checked !== deviceDark.matches ? "nuit" : "jour"));
  deviceDark.addEventListener("change", apply);
  window.addEventListener("pageshow", apply); // retour arrière du navigateur
  apply();
})();
