// range.showWhen of a plugin variable: { otherVariable: [values...] }. The variable is shown only
// while each named variable has one of its values (e.g. a style's settings while that style is
// chosen). Haxballcito only: other clients ignore it and show every variable.
export function isVariableShown(def, valueOf) {
  const when = def?.range?.showWhen;
  if (!when || typeof when !== "object") return true;
  return Object.entries(when).every(([name, values]) => {
    const list = Array.isArray(values) ? values : [values];
    const value = valueOf(name);
    return list.some((v) => String(v) === String(value));
  });
}
