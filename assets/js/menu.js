document.addEventListener("DOMContentLoaded", () => {
  const mobile_btn = document.querySelector(".navbar__mobile-btn");
  const mobile_menu = document.querySelector(".navbar__mobile-list");

  if (mobile_btn && mobile_menu) {
    // Accesibilidad sin tocar el HTML original
    // Asigna ID en runtime para aria-controls
    if (!mobile_menu.id) mobile_menu.setAttribute("id", "mobile-menu");
    mobile_btn.setAttribute("role", "button");
    mobile_btn.setAttribute("aria-label", "Abrir menú de navegación");
    mobile_btn.setAttribute("aria-controls", "mobile-menu");
    mobile_btn.setAttribute("aria-expanded", "false");
    mobile_menu.setAttribute("aria-hidden", "true");

    const toggleMenu = () => {
      const menu_open = mobile_menu.classList.contains("menu_open");

      if (!menu_open) {
        mobile_menu.style.display = "block";
        mobile_menu.classList.add("menu_open");
        mobile_btn.setAttribute("aria-expanded", "true");
        mobile_menu.setAttribute("aria-hidden", "false");
      } else {
        mobile_menu.style.display = "none";
        mobile_menu.classList.remove("menu_open");
        mobile_btn.setAttribute("aria-expanded", "false");
        mobile_menu.setAttribute("aria-hidden", "true");
      }
    };

    mobile_btn.addEventListener("click", toggleMenu);

    // Soporte teclado (Enter/Espacio)
    mobile_btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleMenu();
      }
    });

    // Cierra al redimensionar a desktop
    window.addEventListener("resize", () => {
      const win = document.body.clientWidth;
      if (win > 1007) {
        mobile_menu.style.display = "none";
        mobile_menu.classList.remove("menu_open");
        mobile_btn.setAttribute("aria-expanded", "false");
        mobile_menu.setAttribute("aria-hidden", "true");
      }
    });
  }

  // Submenús móviles reutilizando tu helper, con ARIA
  const submenu = (btn, panel, className) => {
    if (!btn || !panel) return;

    btn.setAttribute("role", "button");
    btn.setAttribute("tabindex", "0");
    btn.setAttribute("aria-controls", panel.id || "");
    btn.setAttribute("aria-expanded", "false");
    panel.setAttribute("aria-hidden", "true");

    const toggle = () => {
      const open = panel.classList.contains(className);
      if (!open) {
        panel.style.display = "block";
        panel.classList.add(className);
        btn.setAttribute("aria-expanded", "true");
        panel.setAttribute("aria-hidden", "false");
      } else {
        panel.style.display = "none";
        panel.classList.remove(className);
        btn.setAttribute("aria-expanded", "false");
        panel.setAttribute("aria-hidden", "true");
      }
    };

    btn.addEventListener("click", toggle);
    btn.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  };

  // Primer submenu
  const dropdown1_btn = document.querySelector("#icon1");
  const dropdown1_submenu = document.querySelector("#submenu1");

  // Segundo submenu
  const dropdown2_btn = document.querySelector("#icon2");
  const dropdown2_submenu = document.querySelector("#submenu2");

  submenu(dropdown1_btn, dropdown1_submenu, "drop1");
  submenu(dropdown2_btn, dropdown2_submenu, "drop2");
});
