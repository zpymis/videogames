document.addEventListener("DOMContentLoaded", () => {
  const input_search = document.querySelector(".search__input");
  const btn_search = document.querySelector(".navbar__button");

  if (btn_search && input_search) {
    // Accesibilidad sin cambiar la UI
    // (Quitamos role="button" para evitar estilos raros del UA)
    btn_search.setAttribute("aria-label", "Abrir campo de búsqueda");
    btn_search.setAttribute("aria-expanded", "false");

    const toggleSearch = () => {
      const visible = input_search.classList.contains("visible");

      if (visible) {
        input_search.style.width = "0";
        input_search.style.padding = "0";
        input_search.classList.remove("visible");
        btn_search.setAttribute("aria-expanded", "false");
      } else {
        input_search.style.width = "15rem";
        input_search.style.padding = "0.5rem 0 0.5rem 0.5rem";
        input_search.classList.add("visible");
        btn_search.setAttribute("aria-expanded", "true");
        input_search.focus();
      }
    };

    btn_search.addEventListener("click", toggleSearch);

    // Soporte teclado (Enter/Espacio)
    btn_search.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggleSearch();
      }
    });
  }
});
