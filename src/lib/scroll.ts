/** Плавная прокрутка к разделу (или к началу страницы для id="top"). */
export function scrollToSection(id: string, instant: boolean): void {
  const behavior: ScrollBehavior = instant ? "auto" : "smooth";
  if (id === "top") {
    window.scrollTo({ top: 0, behavior });
    history.replaceState(null, "", window.location.pathname);
    return;
  }
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior, block: "start" });
  history.replaceState(null, "", `#${id}`);
  // Переносим фокус в раздел, чтобы клавиатура и скринридер продолжили с нужного места
  el.setAttribute("tabindex", "-1");
  el.focus({ preventScroll: true });
}
