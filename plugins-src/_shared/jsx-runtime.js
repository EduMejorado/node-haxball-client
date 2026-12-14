// react/jsx-runtime of the client (see react.js).
import { clientUi } from "./fallbackUi.js";

const J = () => clientUi().jsxRuntime;
export const jsx = (...a) => J().jsx(...a);
export const jsxs = (...a) => J().jsxs(...a);
export const Fragment = Symbol.for("react.fragment");
