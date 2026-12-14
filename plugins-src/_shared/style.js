// Adds a plugin's stylesheet to the page while its client part runs. Returns what removes it.
export function addStyle(id, css) {
  if (typeof document === "undefined") return () => {};
  const element = document.createElement("style");
  element.dataset.plugin = id;
  element.textContent = css;
  document.head.appendChild(element);
  return () => element.remove();
}
