// The client's React, read when used (app.ui.React): in Haxballcito a plugin must use it, or hooks
// break. Exposed by the client before any plugin file is loaded (see clientPlugins.js). A client
// without it (the official one) gets the copy of fallbackUi.js.
import { clientUi } from "./fallbackUi.js";

const R = () => clientUi().React;

export const useState = (...a) => R().useState(...a);
export const useEffect = (...a) => R().useEffect(...a);
export const useLayoutEffect = (...a) => R().useLayoutEffect(...a);
export const useRef = (...a) => R().useRef(...a);
export const useMemo = (...a) => R().useMemo(...a);
export const useCallback = (...a) => R().useCallback(...a);
export const useReducer = (...a) => R().useReducer(...a);
export const useContext = (...a) => R().useContext(...a);
export const useId = (...a) => R().useId(...a);
export const useSyncExternalStore = (...a) => R().useSyncExternalStore(...a);
export const useImperativeHandle = (...a) => R().useImperativeHandle(...a);
export const createElement = (...a) => R().createElement(...a);
export const cloneElement = (...a) => R().cloneElement(...a);
export const isValidElement = (...a) => R().isValidElement(...a);
export const createContext = (...a) => R().createContext(...a);
export const createRef = (...a) => R().createRef(...a);
// memo/forwardRef run when a module loads: they only wrap, so build the same objects React does.
export const memo = (type, compare = null) => ({ $$typeof: Symbol.for("react.memo"), type, compare });
export const forwardRef = (render) => ({ $$typeof: Symbol.for("react.forward_ref"), render });
export const Fragment = Symbol.for("react.fragment");
export const StrictMode = Symbol.for("react.strict_mode");
export const Children = {
  map: (...a) => R().Children.map(...a),
  forEach: (...a) => R().Children.forEach(...a),
  count: (...a) => R().Children.count(...a),
  toArray: (...a) => R().Children.toArray(...a),
  only: (...a) => R().Children.only(...a),
};

export default {
  useState, useEffect, useLayoutEffect, useRef, useMemo, useCallback, useReducer, useContext, useId,
  useSyncExternalStore, useImperativeHandle, createElement, cloneElement, isValidElement, createContext,
  createRef, memo, forwardRef, Fragment, StrictMode, Children,
};
