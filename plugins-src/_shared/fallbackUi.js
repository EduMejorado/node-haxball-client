// React for when the client lends none (the official node-haxball-client has no app.ui): the plugin
// then draws its views, each one a React root of its own, with this copy bundled in its file. In
// Haxballcito the client's React is used instead (see react.js), so this copy is never started there.
import * as React from "react";
import * as ReactDOMBase from "react-dom";
import * as ReactDOMClient from "react-dom/client";
import * as jsxRuntime from "react/jsx-runtime";

export const fallbackUi = { React, ReactDOM: { ...ReactDOMBase, ...ReactDOMClient }, jsxRuntime };

// The client's React if it lends one, else this copy; the same one for the whole session.
let chosen = null;
export const clientUi = () => (chosen ??= globalThis.__nodeHaxballClientUi?.React ? globalThis.__nodeHaxballClientUi : fallbackUi);
