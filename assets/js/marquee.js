document.addEventListener("DOMContentLoaded", () => {
  const list = document.querySelector(".marquee__list");
  if (!list) return;

  let move = 0;

  // Velocidad ~60 px/seg (ajústala si quieres aún más rápido)
  // Antes: 0.2px/frame (~12px/s); ahora: 1px/frame (~60px/s)
  const SPEED = 1; // píxeles por frame (~60 fps)

  let rafId = null;

  const tick = () => {
    list.style.marginLeft = `-${move}px`;

    // Reinicia al terminar el ancho total
    const total = list.scrollWidth;
    if (move > total) move = 0;

    move += SPEED;
    rafId = requestAnimationFrame(tick);
  };

  rafId = requestAnimationFrame(tick);

  // Ahorro de batería/CPU: pausa cuando la pestaña no esté visible
  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = null;
    } else if (!rafId) {
      rafId = requestAnimationFrame(tick);
    }
  });
});
