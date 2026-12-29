/**
 * Lets a click on a link within the page glide to its target. Smooth scrolling
 * left on all the time would also animate the back button, which should put you
 * where you were at once. Returns a cleanup function.
 */
export function watchJumps(): () => void {
  const root = document.documentElement

  const handleClick = (event: MouseEvent) => {
    const link = event.target instanceof Element && event.target.closest("a")
    if (!link) return
    const within =
      link.hash !== "" &&
      link.origin === location.origin &&
      link.pathname === location.pathname
    root.toggleAttribute("data-jumping", within)
  }
  const stop = () => root.removeAttribute("data-jumping")

  document.addEventListener("click", handleClick, true)
  window.addEventListener("popstate", stop, true)
  return () => {
    stop()
    document.removeEventListener("click", handleClick, true)
    window.removeEventListener("popstate", stop, true)
  }
}
