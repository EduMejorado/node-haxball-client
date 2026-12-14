// react-dom of the client (see react.js): createPortal, flushSync and, for "react-dom/client", createRoot.
import { clientUi } from "./fallbackUi.js";

const D = () => clientUi().ReactDOM;
export const createPortal = (...a) => D().createPortal(...a);
export const flushSync = (...a) => D().flushSync(...a);
export const createRoot = (...a) => D().createRoot(...a);
export default { createPortal, flushSync, createRoot };
