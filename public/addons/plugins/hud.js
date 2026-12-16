// hud: built from plugins-src/hud of haxballcito 2.1.0 (npm run build:plugins). Edit the sources, not this file.
var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf, __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function() {
  return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
};
var __export = (target2, all) => {
  for (var name in all)
    __defProp(target2, name, { get: all[name], enumerable: !0 });
}, __copyProps = (to, from, except, desc) => {
  if (from && typeof from == "object" || typeof from == "function")
    for (let key of __getOwnPropNames(from))
      !__hasOwnProp.call(to, key) && key !== except && __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  return to;
};
var __toESM = (mod, isNodeMode, target2) => (target2 = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target2, "default", { value: mod, enumerable: !0 }) : target2,
  mod
)), __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: !0 }), mod);

// node_modules/react/cjs/react.production.js
var require_react_production = __commonJS({
  "node_modules/react/cjs/react.production.js"(exports) {
    "use strict";
    var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense"), REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo"), REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
    function getIteratorFn(maybeIterable) {
      return maybeIterable === null || typeof maybeIterable != "object" ? null : (maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"], typeof maybeIterable == "function" ? maybeIterable : null);
    }
    var ReactNoopUpdateQueue = {
      isMounted: function() {
        return !1;
      },
      enqueueForceUpdate: function() {
      },
      enqueueReplaceState: function() {
      },
      enqueueSetState: function() {
      }
    }, assign = Object.assign, emptyObject = {};
    function Component(props, context, updater) {
      this.props = props, this.context = context, this.refs = emptyObject, this.updater = updater || ReactNoopUpdateQueue;
    }
    Component.prototype.isReactComponent = {};
    Component.prototype.setState = function(partialState, callback) {
      if (typeof partialState != "object" && typeof partialState != "function" && partialState != null)
        throw Error(
          "takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, partialState, callback, "setState");
    };
    Component.prototype.forceUpdate = function(callback) {
      this.updater.enqueueForceUpdate(this, callback, "forceUpdate");
    };
    function ComponentDummy() {
    }
    ComponentDummy.prototype = Component.prototype;
    function PureComponent(props, context, updater) {
      this.props = props, this.context = context, this.refs = emptyObject, this.updater = updater || ReactNoopUpdateQueue;
    }
    var pureComponentPrototype = PureComponent.prototype = new ComponentDummy();
    pureComponentPrototype.constructor = PureComponent;
    assign(pureComponentPrototype, Component.prototype);
    pureComponentPrototype.isPureReactComponent = !0;
    var isArrayImpl = Array.isArray;
    function noop() {
    }
    var ReactSharedInternals = { H: null, A: null, T: null, S: null }, hasOwnProperty = Object.prototype.hasOwnProperty;
    function ReactElement(type, key, props) {
      var refProp = props.ref;
      return {
        $$typeof: REACT_ELEMENT_TYPE,
        type,
        key,
        ref: refProp !== void 0 ? refProp : null,
        props
      };
    }
    function cloneAndReplaceKey(oldElement, newKey) {
      return ReactElement(oldElement.type, newKey, oldElement.props);
    }
    function isValidElement2(object) {
      return typeof object == "object" && object !== null && object.$$typeof === REACT_ELEMENT_TYPE;
    }
    function escape(key) {
      var escaperLookup = { "=": "=0", ":": "=2" };
      return "$" + key.replace(/[=:]/g, function(match) {
        return escaperLookup[match];
      });
    }
    var userProvidedKeyEscapeRegex = /\/+/g;
    function getElementKey(element, index) {
      return typeof element == "object" && element !== null && element.key != null ? escape("" + element.key) : index.toString(36);
    }
    function resolveThenable(thenable) {
      switch (thenable.status) {
        case "fulfilled":
          return thenable.value;
        case "rejected":
          throw thenable.reason;
        default:
          switch (typeof thenable.status == "string" ? thenable.then(noop, noop) : (thenable.status = "pending", thenable.then(
            function(fulfilledValue) {
              thenable.status === "pending" && (thenable.status = "fulfilled", thenable.value = fulfilledValue);
            },
            function(error) {
              thenable.status === "pending" && (thenable.status = "rejected", thenable.reason = error);
            }
          )), thenable.status) {
            case "fulfilled":
              return thenable.value;
            case "rejected":
              throw thenable.reason;
          }
      }
      throw thenable;
    }
    function mapIntoArray(children, array, escapedPrefix, nameSoFar, callback) {
      var type = typeof children;
      (type === "undefined" || type === "boolean") && (children = null);
      var invokeCallback = !1;
      if (children === null) invokeCallback = !0;
      else
        switch (type) {
          case "bigint":
          case "string":
          case "number":
            invokeCallback = !0;
            break;
          case "object":
            switch (children.$$typeof) {
              case REACT_ELEMENT_TYPE:
              case REACT_PORTAL_TYPE:
                invokeCallback = !0;
                break;
              case REACT_LAZY_TYPE:
                return invokeCallback = children._init, mapIntoArray(
                  invokeCallback(children._payload),
                  array,
                  escapedPrefix,
                  nameSoFar,
                  callback
                );
            }
        }
      if (invokeCallback)
        return callback = callback(children), invokeCallback = nameSoFar === "" ? "." + getElementKey(children, 0) : nameSoFar, isArrayImpl(callback) ? (escapedPrefix = "", invokeCallback != null && (escapedPrefix = invokeCallback.replace(userProvidedKeyEscapeRegex, "$&/") + "/"), mapIntoArray(callback, array, escapedPrefix, "", function(c) {
          return c;
        })) : callback != null && (isValidElement2(callback) && (callback = cloneAndReplaceKey(
          callback,
          escapedPrefix + (callback.key == null || children && children.key === callback.key ? "" : ("" + callback.key).replace(
            userProvidedKeyEscapeRegex,
            "$&/"
          ) + "/") + invokeCallback
        )), array.push(callback)), 1;
      invokeCallback = 0;
      var nextNamePrefix = nameSoFar === "" ? "." : nameSoFar + ":";
      if (isArrayImpl(children))
        for (var i = 0; i < children.length; i++)
          nameSoFar = children[i], type = nextNamePrefix + getElementKey(nameSoFar, i), invokeCallback += mapIntoArray(
            nameSoFar,
            array,
            escapedPrefix,
            type,
            callback
          );
      else if (i = getIteratorFn(children), typeof i == "function")
        for (children = i.call(children), i = 0; !(nameSoFar = children.next()).done; )
          nameSoFar = nameSoFar.value, type = nextNamePrefix + getElementKey(nameSoFar, i++), invokeCallback += mapIntoArray(
            nameSoFar,
            array,
            escapedPrefix,
            type,
            callback
          );
      else if (type === "object") {
        if (typeof children.then == "function")
          return mapIntoArray(
            resolveThenable(children),
            array,
            escapedPrefix,
            nameSoFar,
            callback
          );
        throw array = String(children), Error(
          "Objects are not valid as a React child (found: " + (array === "[object Object]" ? "object with keys {" + Object.keys(children).join(", ") + "}" : array) + "). If you meant to render a collection of children, use an array instead."
        );
      }
      return invokeCallback;
    }
    function mapChildren(children, func, context) {
      if (children == null) return children;
      var result = [], count = 0;
      return mapIntoArray(children, result, "", "", function(child3) {
        return func.call(context, child3, count++);
      }), result;
    }
    function lazyInitializer(payload) {
      if (payload._status === -1) {
        var ctor = payload._result;
        ctor = ctor(), ctor.then(
          function(moduleObject) {
            (payload._status === 0 || payload._status === -1) && (payload._status = 1, payload._result = moduleObject);
          },
          function(error) {
            (payload._status === 0 || payload._status === -1) && (payload._status = 2, payload._result = error);
          }
        ), payload._status === -1 && (payload._status = 0, payload._result = ctor);
      }
      if (payload._status === 1) return payload._result.default;
      throw payload._result;
    }
    var reportGlobalError = typeof reportError == "function" ? reportError : function(error) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var event = new window.ErrorEvent("error", {
          bubbles: !0,
          cancelable: !0,
          message: typeof error == "object" && error !== null && typeof error.message == "string" ? String(error.message) : String(error),
          error
        });
        if (!window.dispatchEvent(event)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", error);
        return;
      }
      console.error(error);
    }, Children2 = {
      map: mapChildren,
      forEach: function(children, forEachFunc, forEachContext) {
        mapChildren(
          children,
          function() {
            forEachFunc.apply(this, arguments);
          },
          forEachContext
        );
      },
      count: function(children) {
        var n = 0;
        return mapChildren(children, function() {
          n++;
        }), n;
      },
      toArray: function(children) {
        return mapChildren(children, function(child3) {
          return child3;
        }) || [];
      },
      only: function(children) {
        if (!isValidElement2(children))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return children;
      }
    };
    exports.Activity = REACT_ACTIVITY_TYPE;
    exports.Children = Children2;
    exports.Component = Component;
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.Profiler = REACT_PROFILER_TYPE;
    exports.PureComponent = PureComponent;
    exports.StrictMode = REACT_STRICT_MODE_TYPE;
    exports.Suspense = REACT_SUSPENSE_TYPE;
    exports.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = ReactSharedInternals;
    exports.__COMPILER_RUNTIME = {
      __proto__: null,
      c: function(size) {
        return ReactSharedInternals.H.useMemoCache(size);
      }
    };
    exports.cache = function(fn) {
      return function() {
        return fn.apply(null, arguments);
      };
    };
    exports.cacheSignal = function() {
      return null;
    };
    exports.cloneElement = function(element, config, children) {
      if (element == null)
        throw Error(
          "The argument must be a React element, but you passed " + element + "."
        );
      var props = assign({}, element.props), key = element.key;
      if (config != null)
        for (propName in config.key !== void 0 && (key = "" + config.key), config)
          !hasOwnProperty.call(config, propName) || propName === "key" || propName === "__self" || propName === "__source" || propName === "ref" && config.ref === void 0 || (props[propName] = config[propName]);
      var propName = arguments.length - 2;
      if (propName === 1) props.children = children;
      else if (1 < propName) {
        for (var childArray = Array(propName), i = 0; i < propName; i++)
          childArray[i] = arguments[i + 2];
        props.children = childArray;
      }
      return ReactElement(element.type, key, props);
    };
    exports.createContext = function(defaultValue) {
      return defaultValue = {
        $$typeof: REACT_CONTEXT_TYPE,
        _currentValue: defaultValue,
        _currentValue2: defaultValue,
        _threadCount: 0,
        Provider: null,
        Consumer: null
      }, defaultValue.Provider = defaultValue, defaultValue.Consumer = {
        $$typeof: REACT_CONSUMER_TYPE,
        _context: defaultValue
      }, defaultValue;
    };
    exports.createElement = function(type, config, children) {
      var propName, props = {}, key = null;
      if (config != null)
        for (propName in config.key !== void 0 && (key = "" + config.key), config)
          hasOwnProperty.call(config, propName) && propName !== "key" && propName !== "__self" && propName !== "__source" && (props[propName] = config[propName]);
      var childrenLength = arguments.length - 2;
      if (childrenLength === 1) props.children = children;
      else if (1 < childrenLength) {
        for (var childArray = Array(childrenLength), i = 0; i < childrenLength; i++)
          childArray[i] = arguments[i + 2];
        props.children = childArray;
      }
      if (type && type.defaultProps)
        for (propName in childrenLength = type.defaultProps, childrenLength)
          props[propName] === void 0 && (props[propName] = childrenLength[propName]);
      return ReactElement(type, key, props);
    };
    exports.createRef = function() {
      return { current: null };
    };
    exports.forwardRef = function(render) {
      return { $$typeof: REACT_FORWARD_REF_TYPE, render };
    };
    exports.isValidElement = isValidElement2;
    exports.lazy = function(ctor) {
      return {
        $$typeof: REACT_LAZY_TYPE,
        _payload: { _status: -1, _result: ctor },
        _init: lazyInitializer
      };
    };
    exports.memo = function(type, compare) {
      return {
        $$typeof: REACT_MEMO_TYPE,
        type,
        compare: compare === void 0 ? null : compare
      };
    };
    exports.startTransition = function(scope) {
      var prevTransition = ReactSharedInternals.T, currentTransition = {};
      ReactSharedInternals.T = currentTransition;
      try {
        var returnValue = scope(), onStartTransitionFinish = ReactSharedInternals.S;
        onStartTransitionFinish !== null && onStartTransitionFinish(currentTransition, returnValue), typeof returnValue == "object" && returnValue !== null && typeof returnValue.then == "function" && returnValue.then(noop, reportGlobalError);
      } catch (error) {
        reportGlobalError(error);
      } finally {
        prevTransition !== null && currentTransition.types !== null && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
      }
    };
    exports.unstable_useCacheRefresh = function() {
      return ReactSharedInternals.H.useCacheRefresh();
    };
    exports.use = function(usable) {
      return ReactSharedInternals.H.use(usable);
    };
    exports.useActionState = function(action, initialState, permalink) {
      return ReactSharedInternals.H.useActionState(action, initialState, permalink);
    };
    exports.useCallback = function(callback, deps) {
      return ReactSharedInternals.H.useCallback(callback, deps);
    };
    exports.useContext = function(Context) {
      return ReactSharedInternals.H.useContext(Context);
    };
    exports.useDebugValue = function() {
    };
    exports.useDeferredValue = function(value, initialValue) {
      return ReactSharedInternals.H.useDeferredValue(value, initialValue);
    };
    exports.useEffect = function(create, deps) {
      return ReactSharedInternals.H.useEffect(create, deps);
    };
    exports.useEffectEvent = function(callback) {
      return ReactSharedInternals.H.useEffectEvent(callback);
    };
    exports.useId = function() {
      return ReactSharedInternals.H.useId();
    };
    exports.useImperativeHandle = function(ref, create, deps) {
      return ReactSharedInternals.H.useImperativeHandle(ref, create, deps);
    };
    exports.useInsertionEffect = function(create, deps) {
      return ReactSharedInternals.H.useInsertionEffect(create, deps);
    };
    exports.useLayoutEffect = function(create, deps) {
      return ReactSharedInternals.H.useLayoutEffect(create, deps);
    };
    exports.useMemo = function(create, deps) {
      return ReactSharedInternals.H.useMemo(create, deps);
    };
    exports.useOptimistic = function(passthrough, reducer) {
      return ReactSharedInternals.H.useOptimistic(passthrough, reducer);
    };
    exports.useReducer = function(reducer, initialArg, init) {
      return ReactSharedInternals.H.useReducer(reducer, initialArg, init);
    };
    exports.useRef = function(initialValue) {
      return ReactSharedInternals.H.useRef(initialValue);
    };
    exports.useState = function(initialState) {
      return ReactSharedInternals.H.useState(initialState);
    };
    exports.useSyncExternalStore = function(subscribe, getSnapshot, getServerSnapshot) {
      return ReactSharedInternals.H.useSyncExternalStore(
        subscribe,
        getSnapshot,
        getServerSnapshot
      );
    };
    exports.useTransition = function() {
      return ReactSharedInternals.H.useTransition();
    };
    exports.version = "19.2.4";
  }
});

// node_modules/react/index.js
var require_react = __commonJS({
  "node_modules/react/index.js"(exports, module2) {
    "use strict";
    module2.exports = require_react_production();
  }
});

// node_modules/react-dom/cjs/react-dom.production.js
var require_react_dom_production = __commonJS({
  "node_modules/react-dom/cjs/react-dom.production.js"(exports) {
    "use strict";
    var React2 = require_react();
    function formatProdErrorMessage(code) {
      var url = "https://react.dev/errors/" + code;
      if (1 < arguments.length) {
        url += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var i = 2; i < arguments.length; i++)
          url += "&args[]=" + encodeURIComponent(arguments[i]);
      }
      return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function noop() {
    }
    var Internals = {
      d: {
        f: noop,
        r: function() {
          throw Error(formatProdErrorMessage(522));
        },
        D: noop,
        C: noop,
        L: noop,
        m: noop,
        X: noop,
        S: noop,
        M: noop
      },
      p: 0,
      findDOMNode: null
    }, REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal");
    function createPortal$1(children, containerInfo, implementation) {
      var key = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
      return {
        $$typeof: REACT_PORTAL_TYPE,
        key: key == null ? null : "" + key,
        children,
        containerInfo,
        implementation
      };
    }
    var ReactSharedInternals = React2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
    function getCrossOriginStringAs(as, input) {
      if (as === "font") return "";
      if (typeof input == "string")
        return input === "use-credentials" ? input : "";
    }
    exports.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = Internals;
    exports.createPortal = function(children, container) {
      var key = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!container || container.nodeType !== 1 && container.nodeType !== 9 && container.nodeType !== 11)
        throw Error(formatProdErrorMessage(299));
      return createPortal$1(children, container, null, key);
    };
    exports.flushSync = function(fn) {
      var previousTransition = ReactSharedInternals.T, previousUpdatePriority = Internals.p;
      try {
        if (ReactSharedInternals.T = null, Internals.p = 2, fn) return fn();
      } finally {
        ReactSharedInternals.T = previousTransition, Internals.p = previousUpdatePriority, Internals.d.f();
      }
    };
    exports.preconnect = function(href, options) {
      typeof href == "string" && (options ? (options = options.crossOrigin, options = typeof options == "string" ? options === "use-credentials" ? options : "" : void 0) : options = null, Internals.d.C(href, options));
    };
    exports.prefetchDNS = function(href) {
      typeof href == "string" && Internals.d.D(href);
    };
    exports.preinit = function(href, options) {
      if (typeof href == "string" && options && typeof options.as == "string") {
        var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin), integrity = typeof options.integrity == "string" ? options.integrity : void 0, fetchPriority = typeof options.fetchPriority == "string" ? options.fetchPriority : void 0;
        as === "style" ? Internals.d.S(
          href,
          typeof options.precedence == "string" ? options.precedence : void 0,
          {
            crossOrigin,
            integrity,
            fetchPriority
          }
        ) : as === "script" && Internals.d.X(href, {
          crossOrigin,
          integrity,
          fetchPriority,
          nonce: typeof options.nonce == "string" ? options.nonce : void 0
        });
      }
    };
    exports.preinitModule = function(href, options) {
      if (typeof href == "string")
        if (typeof options == "object" && options !== null) {
          if (options.as == null || options.as === "script") {
            var crossOrigin = getCrossOriginStringAs(
              options.as,
              options.crossOrigin
            );
            Internals.d.M(href, {
              crossOrigin,
              integrity: typeof options.integrity == "string" ? options.integrity : void 0,
              nonce: typeof options.nonce == "string" ? options.nonce : void 0
            });
          }
        } else options == null && Internals.d.M(href);
    };
    exports.preload = function(href, options) {
      if (typeof href == "string" && typeof options == "object" && options !== null && typeof options.as == "string") {
        var as = options.as, crossOrigin = getCrossOriginStringAs(as, options.crossOrigin);
        Internals.d.L(href, as, {
          crossOrigin,
          integrity: typeof options.integrity == "string" ? options.integrity : void 0,
          nonce: typeof options.nonce == "string" ? options.nonce : void 0,
          type: typeof options.type == "string" ? options.type : void 0,
          fetchPriority: typeof options.fetchPriority == "string" ? options.fetchPriority : void 0,
          referrerPolicy: typeof options.referrerPolicy == "string" ? options.referrerPolicy : void 0,
          imageSrcSet: typeof options.imageSrcSet == "string" ? options.imageSrcSet : void 0,
          imageSizes: typeof options.imageSizes == "string" ? options.imageSizes : void 0,
          media: typeof options.media == "string" ? options.media : void 0
        });
      }
    };
    exports.preloadModule = function(href, options) {
      if (typeof href == "string")
        if (options) {
          var crossOrigin = getCrossOriginStringAs(options.as, options.crossOrigin);
          Internals.d.m(href, {
            as: typeof options.as == "string" && options.as !== "script" ? options.as : void 0,
            crossOrigin,
            integrity: typeof options.integrity == "string" ? options.integrity : void 0
          });
        } else Internals.d.m(href);
    };
    exports.requestFormReset = function(form) {
      Internals.d.r(form);
    };
    exports.unstable_batchedUpdates = function(fn, a) {
      return fn(a);
    };
    exports.useFormState = function(action, initialState, permalink) {
      return ReactSharedInternals.H.useFormState(action, initialState, permalink);
    };
    exports.useFormStatus = function() {
      return ReactSharedInternals.H.useHostTransitionStatus();
    };
    exports.version = "19.2.4";
  }
});

// node_modules/react-dom/index.js
var require_react_dom = __commonJS({
  "node_modules/react-dom/index.js"(exports, module2) {
    "use strict";
    function checkDCE() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
    }
    checkDCE(), module2.exports = require_react_dom_production();
  }
});

// node_modules/scheduler/cjs/scheduler.production.js
var require_scheduler_production = __commonJS({
  "node_modules/scheduler/cjs/scheduler.production.js"(exports) {
    "use strict";
    function push(heap, node) {
      var index = heap.length;
      heap.push(node);
      a: for (; 0 < index; ) {
        var parentIndex = index - 1 >>> 1, parent2 = heap[parentIndex];
        if (0 < compare(parent2, node))
          heap[parentIndex] = node, heap[index] = parent2, index = parentIndex;
        else break a;
      }
    }
    function peek(heap) {
      return heap.length === 0 ? null : heap[0];
    }
    function pop(heap) {
      if (heap.length === 0) return null;
      var first = heap[0], last = heap.pop();
      if (last !== first) {
        heap[0] = last;
        a: for (var index = 0, length = heap.length, halfLength = length >>> 1; index < halfLength; ) {
          var leftIndex = 2 * (index + 1) - 1, left = heap[leftIndex], rightIndex = leftIndex + 1, right = heap[rightIndex];
          if (0 > compare(left, last))
            rightIndex < length && 0 > compare(right, left) ? (heap[index] = right, heap[rightIndex] = last, index = rightIndex) : (heap[index] = left, heap[leftIndex] = last, index = leftIndex);
          else if (rightIndex < length && 0 > compare(right, last))
            heap[index] = right, heap[rightIndex] = last, index = rightIndex;
          else break a;
        }
      }
      return first;
    }
    function compare(a, b) {
      var diff = a.sortIndex - b.sortIndex;
      return diff !== 0 ? diff : a.id - b.id;
    }
    exports.unstable_now = void 0;
    typeof performance == "object" && typeof performance.now == "function" ? (localPerformance = performance, exports.unstable_now = function() {
      return localPerformance.now();
    }) : (localDate = Date, initialTime = localDate.now(), exports.unstable_now = function() {
      return localDate.now() - initialTime;
    });
    var localPerformance, localDate, initialTime, taskQueue = [], timerQueue = [], taskIdCounter = 1, currentTask = null, currentPriorityLevel = 3, isPerformingWork = !1, isHostCallbackScheduled = !1, isHostTimeoutScheduled = !1, needsPaint = !1, localSetTimeout = typeof setTimeout == "function" ? setTimeout : null, localClearTimeout = typeof clearTimeout == "function" ? clearTimeout : null, localSetImmediate = typeof setImmediate < "u" ? setImmediate : null;
    function advanceTimers(currentTime) {
      for (var timer = peek(timerQueue); timer !== null; ) {
        if (timer.callback === null) pop(timerQueue);
        else if (timer.startTime <= currentTime)
          pop(timerQueue), timer.sortIndex = timer.expirationTime, push(taskQueue, timer);
        else break;
        timer = peek(timerQueue);
      }
    }
    function handleTimeout(currentTime) {
      if (isHostTimeoutScheduled = !1, advanceTimers(currentTime), !isHostCallbackScheduled)
        if (peek(taskQueue) !== null)
          isHostCallbackScheduled = !0, isMessageLoopRunning || (isMessageLoopRunning = !0, schedulePerformWorkUntilDeadline());
        else {
          var firstTimer = peek(timerQueue);
          firstTimer !== null && requestHostTimeout(handleTimeout, firstTimer.startTime - currentTime);
        }
    }
    var isMessageLoopRunning = !1, taskTimeoutID = -1, frameInterval = 5, startTime = -1;
    function shouldYieldToHost() {
      return needsPaint ? !0 : !(exports.unstable_now() - startTime < frameInterval);
    }
    function performWorkUntilDeadline() {
      if (needsPaint = !1, isMessageLoopRunning) {
        var currentTime = exports.unstable_now();
        startTime = currentTime;
        var hasMoreWork = !0;
        try {
          a: {
            isHostCallbackScheduled = !1, isHostTimeoutScheduled && (isHostTimeoutScheduled = !1, localClearTimeout(taskTimeoutID), taskTimeoutID = -1), isPerformingWork = !0;
            var previousPriorityLevel = currentPriorityLevel;
            try {
              b: {
                for (advanceTimers(currentTime), currentTask = peek(taskQueue); currentTask !== null && !(currentTask.expirationTime > currentTime && shouldYieldToHost()); ) {
                  var callback = currentTask.callback;
                  if (typeof callback == "function") {
                    currentTask.callback = null, currentPriorityLevel = currentTask.priorityLevel;
                    var continuationCallback = callback(
                      currentTask.expirationTime <= currentTime
                    );
                    if (currentTime = exports.unstable_now(), typeof continuationCallback == "function") {
                      currentTask.callback = continuationCallback, advanceTimers(currentTime), hasMoreWork = !0;
                      break b;
                    }
                    currentTask === peek(taskQueue) && pop(taskQueue), advanceTimers(currentTime);
                  } else pop(taskQueue);
                  currentTask = peek(taskQueue);
                }
                if (currentTask !== null) hasMoreWork = !0;
                else {
                  var firstTimer = peek(timerQueue);
                  firstTimer !== null && requestHostTimeout(
                    handleTimeout,
                    firstTimer.startTime - currentTime
                  ), hasMoreWork = !1;
                }
              }
              break a;
            } finally {
              currentTask = null, currentPriorityLevel = previousPriorityLevel, isPerformingWork = !1;
            }
            hasMoreWork = void 0;
          }
        } finally {
          hasMoreWork ? schedulePerformWorkUntilDeadline() : isMessageLoopRunning = !1;
        }
      }
    }
    var schedulePerformWorkUntilDeadline;
    typeof localSetImmediate == "function" ? schedulePerformWorkUntilDeadline = function() {
      localSetImmediate(performWorkUntilDeadline);
    } : typeof MessageChannel < "u" ? (channel = new MessageChannel(), port = channel.port2, channel.port1.onmessage = performWorkUntilDeadline, schedulePerformWorkUntilDeadline = function() {
      port.postMessage(null);
    }) : schedulePerformWorkUntilDeadline = function() {
      localSetTimeout(performWorkUntilDeadline, 0);
    };
    var channel, port;
    function requestHostTimeout(callback, ms) {
      taskTimeoutID = localSetTimeout(function() {
        callback(exports.unstable_now());
      }, ms);
    }
    exports.unstable_IdlePriority = 5;
    exports.unstable_ImmediatePriority = 1;
    exports.unstable_LowPriority = 4;
    exports.unstable_NormalPriority = 3;
    exports.unstable_Profiling = null;
    exports.unstable_UserBlockingPriority = 2;
    exports.unstable_cancelCallback = function(task) {
      task.callback = null;
    };
    exports.unstable_forceFrameRate = function(fps) {
      0 > fps || 125 < fps ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : frameInterval = 0 < fps ? Math.floor(1e3 / fps) : 5;
    };
    exports.unstable_getCurrentPriorityLevel = function() {
      return currentPriorityLevel;
    };
    exports.unstable_next = function(eventHandler) {
      switch (currentPriorityLevel) {
        case 1:
        case 2:
        case 3:
          var priorityLevel = 3;
          break;
        default:
          priorityLevel = currentPriorityLevel;
      }
      var previousPriorityLevel = currentPriorityLevel;
      currentPriorityLevel = priorityLevel;
      try {
        return eventHandler();
      } finally {
        currentPriorityLevel = previousPriorityLevel;
      }
    };
    exports.unstable_requestPaint = function() {
      needsPaint = !0;
    };
    exports.unstable_runWithPriority = function(priorityLevel, eventHandler) {
      switch (priorityLevel) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          priorityLevel = 3;
      }
      var previousPriorityLevel = currentPriorityLevel;
      currentPriorityLevel = priorityLevel;
      try {
        return eventHandler();
      } finally {
        currentPriorityLevel = previousPriorityLevel;
      }
    };
    exports.unstable_scheduleCallback = function(priorityLevel, callback, options) {
      var currentTime = exports.unstable_now();
      switch (typeof options == "object" && options !== null ? (options = options.delay, options = typeof options == "number" && 0 < options ? currentTime + options : currentTime) : options = currentTime, priorityLevel) {
        case 1:
          var timeout = -1;
          break;
        case 2:
          timeout = 250;
          break;
        case 5:
          timeout = 1073741823;
          break;
        case 4:
          timeout = 1e4;
          break;
        default:
          timeout = 5e3;
      }
      return timeout = options + timeout, priorityLevel = {
        id: taskIdCounter++,
        callback,
        priorityLevel,
        startTime: options,
        expirationTime: timeout,
        sortIndex: -1
      }, options > currentTime ? (priorityLevel.sortIndex = options, push(timerQueue, priorityLevel), peek(taskQueue) === null && priorityLevel === peek(timerQueue) && (isHostTimeoutScheduled ? (localClearTimeout(taskTimeoutID), taskTimeoutID = -1) : isHostTimeoutScheduled = !0, requestHostTimeout(handleTimeout, options - currentTime))) : (priorityLevel.sortIndex = timeout, push(taskQueue, priorityLevel), isHostCallbackScheduled || isPerformingWork || (isHostCallbackScheduled = !0, isMessageLoopRunning || (isMessageLoopRunning = !0, schedulePerformWorkUntilDeadline()))), priorityLevel;
    };
    exports.unstable_shouldYield = shouldYieldToHost;
    exports.unstable_wrapCallback = function(callback) {
      var parentPriorityLevel = currentPriorityLevel;
      return function() {
        var previousPriorityLevel = currentPriorityLevel;
        currentPriorityLevel = parentPriorityLevel;
        try {
          return callback.apply(this, arguments);
        } finally {
          currentPriorityLevel = previousPriorityLevel;
        }
      };
    };
  }
});

// node_modules/scheduler/index.js
var require_scheduler = __commonJS({
  "node_modules/scheduler/index.js"(exports, module2) {
    "use strict";
    module2.exports = require_scheduler_production();
  }
});

// node_modules/react-dom/cjs/react-dom-client.production.js
var require_react_dom_client_production = __commonJS({
  "node_modules/react-dom/cjs/react-dom-client.production.js"(exports) {
    "use strict";
    var Scheduler = require_scheduler(), React2 = require_react(), ReactDOM = require_react_dom();
    function formatProdErrorMessage(code) {
      var url = "https://react.dev/errors/" + code;
      if (1 < arguments.length) {
        url += "?args[]=" + encodeURIComponent(arguments[1]);
        for (var i = 2; i < arguments.length; i++)
          url += "&args[]=" + encodeURIComponent(arguments[i]);
      }
      return "Minified React error #" + code + "; visit " + url + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
    }
    function isValidContainer(node) {
      return !(!node || node.nodeType !== 1 && node.nodeType !== 9 && node.nodeType !== 11);
    }
    function getNearestMountedFiber(fiber) {
      var node = fiber, nearestMounted = fiber;
      if (fiber.alternate) for (; node.return; ) node = node.return;
      else {
        fiber = node;
        do
          node = fiber, (node.flags & 4098) !== 0 && (nearestMounted = node.return), fiber = node.return;
        while (fiber);
      }
      return node.tag === 3 ? nearestMounted : null;
    }
    function getSuspenseInstanceFromFiber(fiber) {
      if (fiber.tag === 13) {
        var suspenseState = fiber.memoizedState;
        if (suspenseState === null && (fiber = fiber.alternate, fiber !== null && (suspenseState = fiber.memoizedState)), suspenseState !== null) return suspenseState.dehydrated;
      }
      return null;
    }
    function getActivityInstanceFromFiber(fiber) {
      if (fiber.tag === 31) {
        var activityState = fiber.memoizedState;
        if (activityState === null && (fiber = fiber.alternate, fiber !== null && (activityState = fiber.memoizedState)), activityState !== null) return activityState.dehydrated;
      }
      return null;
    }
    function assertIsMounted(fiber) {
      if (getNearestMountedFiber(fiber) !== fiber)
        throw Error(formatProdErrorMessage(188));
    }
    function findCurrentFiberUsingSlowPath(fiber) {
      var alternate = fiber.alternate;
      if (!alternate) {
        if (alternate = getNearestMountedFiber(fiber), alternate === null) throw Error(formatProdErrorMessage(188));
        return alternate !== fiber ? null : fiber;
      }
      for (var a = fiber, b = alternate; ; ) {
        var parentA = a.return;
        if (parentA === null) break;
        var parentB = parentA.alternate;
        if (parentB === null) {
          if (b = parentA.return, b !== null) {
            a = b;
            continue;
          }
          break;
        }
        if (parentA.child === parentB.child) {
          for (parentB = parentA.child; parentB; ) {
            if (parentB === a) return assertIsMounted(parentA), fiber;
            if (parentB === b) return assertIsMounted(parentA), alternate;
            parentB = parentB.sibling;
          }
          throw Error(formatProdErrorMessage(188));
        }
        if (a.return !== b.return) a = parentA, b = parentB;
        else {
          for (var didFindChild = !1, child$0 = parentA.child; child$0; ) {
            if (child$0 === a) {
              didFindChild = !0, a = parentA, b = parentB;
              break;
            }
            if (child$0 === b) {
              didFindChild = !0, b = parentA, a = parentB;
              break;
            }
            child$0 = child$0.sibling;
          }
          if (!didFindChild) {
            for (child$0 = parentB.child; child$0; ) {
              if (child$0 === a) {
                didFindChild = !0, a = parentB, b = parentA;
                break;
              }
              if (child$0 === b) {
                didFindChild = !0, b = parentB, a = parentA;
                break;
              }
              child$0 = child$0.sibling;
            }
            if (!didFindChild) throw Error(formatProdErrorMessage(189));
          }
        }
        if (a.alternate !== b) throw Error(formatProdErrorMessage(190));
      }
      if (a.tag !== 3) throw Error(formatProdErrorMessage(188));
      return a.stateNode.current === a ? fiber : alternate;
    }
    function findCurrentHostFiberImpl(node) {
      var tag = node.tag;
      if (tag === 5 || tag === 26 || tag === 27 || tag === 6) return node;
      for (node = node.child; node !== null; ) {
        if (tag = findCurrentHostFiberImpl(node), tag !== null) return tag;
        node = node.sibling;
      }
      return null;
    }
    var assign = Object.assign, REACT_LEGACY_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.element"), REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = /* @__PURE__ */ Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo"), REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity"), REACT_MEMO_CACHE_SENTINEL = /* @__PURE__ */ Symbol.for("react.memo_cache_sentinel"), MAYBE_ITERATOR_SYMBOL = Symbol.iterator;
    function getIteratorFn(maybeIterable) {
      return maybeIterable === null || typeof maybeIterable != "object" ? null : (maybeIterable = MAYBE_ITERATOR_SYMBOL && maybeIterable[MAYBE_ITERATOR_SYMBOL] || maybeIterable["@@iterator"], typeof maybeIterable == "function" ? maybeIterable : null);
    }
    var REACT_CLIENT_REFERENCE = /* @__PURE__ */ Symbol.for("react.client.reference");
    function getComponentNameFromType(type) {
      if (type == null) return null;
      if (typeof type == "function")
        return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
      if (typeof type == "string") return type;
      switch (type) {
        case REACT_FRAGMENT_TYPE:
          return "Fragment";
        case REACT_PROFILER_TYPE:
          return "Profiler";
        case REACT_STRICT_MODE_TYPE:
          return "StrictMode";
        case REACT_SUSPENSE_TYPE:
          return "Suspense";
        case REACT_SUSPENSE_LIST_TYPE:
          return "SuspenseList";
        case REACT_ACTIVITY_TYPE:
          return "Activity";
      }
      if (typeof type == "object")
        switch (type.$$typeof) {
          case REACT_PORTAL_TYPE:
            return "Portal";
          case REACT_CONTEXT_TYPE:
            return type.displayName || "Context";
          case REACT_CONSUMER_TYPE:
            return (type._context.displayName || "Context") + ".Consumer";
          case REACT_FORWARD_REF_TYPE:
            var innerType = type.render;
            return type = type.displayName, type || (type = innerType.displayName || innerType.name || "", type = type !== "" ? "ForwardRef(" + type + ")" : "ForwardRef"), type;
          case REACT_MEMO_TYPE:
            return innerType = type.displayName || null, innerType !== null ? innerType : getComponentNameFromType(type.type) || "Memo";
          case REACT_LAZY_TYPE:
            innerType = type._payload, type = type._init;
            try {
              return getComponentNameFromType(type(innerType));
            } catch {
            }
        }
      return null;
    }
    var isArrayImpl = Array.isArray, ReactSharedInternals = React2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ReactDOMSharedInternals = ReactDOM.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, sharedNotPendingObject = {
      pending: !1,
      data: null,
      method: null,
      action: null
    }, valueStack = [], index = -1;
    function createCursor(defaultValue) {
      return { current: defaultValue };
    }
    function pop(cursor) {
      0 > index || (cursor.current = valueStack[index], valueStack[index] = null, index--);
    }
    function push(cursor, value) {
      index++, valueStack[index] = cursor.current, cursor.current = value;
    }
    var contextStackCursor = createCursor(null), contextFiberStackCursor = createCursor(null), rootInstanceStackCursor = createCursor(null), hostTransitionProviderCursor = createCursor(null);
    function pushHostContainer(fiber, nextRootInstance) {
      switch (push(rootInstanceStackCursor, nextRootInstance), push(contextFiberStackCursor, fiber), push(contextStackCursor, null), nextRootInstance.nodeType) {
        case 9:
        case 11:
          fiber = (fiber = nextRootInstance.documentElement) && (fiber = fiber.namespaceURI) ? getOwnHostContext(fiber) : 0;
          break;
        default:
          if (fiber = nextRootInstance.tagName, nextRootInstance = nextRootInstance.namespaceURI)
            nextRootInstance = getOwnHostContext(nextRootInstance), fiber = getChildHostContextProd(nextRootInstance, fiber);
          else
            switch (fiber) {
              case "svg":
                fiber = 1;
                break;
              case "math":
                fiber = 2;
                break;
              default:
                fiber = 0;
            }
      }
      pop(contextStackCursor), push(contextStackCursor, fiber);
    }
    function popHostContainer() {
      pop(contextStackCursor), pop(contextFiberStackCursor), pop(rootInstanceStackCursor);
    }
    function pushHostContext(fiber) {
      fiber.memoizedState !== null && push(hostTransitionProviderCursor, fiber);
      var context = contextStackCursor.current, JSCompiler_inline_result = getChildHostContextProd(context, fiber.type);
      context !== JSCompiler_inline_result && (push(contextFiberStackCursor, fiber), push(contextStackCursor, JSCompiler_inline_result));
    }
    function popHostContext(fiber) {
      contextFiberStackCursor.current === fiber && (pop(contextStackCursor), pop(contextFiberStackCursor)), hostTransitionProviderCursor.current === fiber && (pop(hostTransitionProviderCursor), HostTransitionContext._currentValue = sharedNotPendingObject);
    }
    var prefix, suffix;
    function describeBuiltInComponentFrame(name) {
      if (prefix === void 0)
        try {
          throw Error();
        } catch (x) {
          var match = x.stack.trim().match(/\n( *(at )?)/);
          prefix = match && match[1] || "", suffix = -1 < x.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < x.stack.indexOf("@") ? "@unknown:0:0" : "";
        }
      return `
` + prefix + name + suffix;
    }
    var reentry = !1;
    function describeNativeComponentFrame(fn, construct) {
      if (!fn || reentry) return "";
      reentry = !0;
      var previousPrepareStackTrace = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      try {
        var RunInRootFrame = {
          DetermineComponentFrameRoot: function() {
            try {
              if (construct) {
                var Fake = function() {
                  throw Error();
                };
                if (Object.defineProperty(Fake.prototype, "props", {
                  set: function() {
                    throw Error();
                  }
                }), typeof Reflect == "object" && Reflect.construct) {
                  try {
                    Reflect.construct(Fake, []);
                  } catch (x) {
                    var control = x;
                  }
                  Reflect.construct(fn, [], Fake);
                } else {
                  try {
                    Fake.call();
                  } catch (x$1) {
                    control = x$1;
                  }
                  fn.call(Fake.prototype);
                }
              } else {
                try {
                  throw Error();
                } catch (x$2) {
                  control = x$2;
                }
                (Fake = fn()) && typeof Fake.catch == "function" && Fake.catch(function() {
                });
              }
            } catch (sample) {
              if (sample && control && typeof sample.stack == "string")
                return [sample.stack, control.stack];
            }
            return [null, null];
          }
        };
        RunInRootFrame.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
        var namePropDescriptor = Object.getOwnPropertyDescriptor(
          RunInRootFrame.DetermineComponentFrameRoot,
          "name"
        );
        namePropDescriptor && namePropDescriptor.configurable && Object.defineProperty(
          RunInRootFrame.DetermineComponentFrameRoot,
          "name",
          { value: "DetermineComponentFrameRoot" }
        );
        var _RunInRootFrame$Deter = RunInRootFrame.DetermineComponentFrameRoot(), sampleStack = _RunInRootFrame$Deter[0], controlStack = _RunInRootFrame$Deter[1];
        if (sampleStack && controlStack) {
          var sampleLines = sampleStack.split(`
`), controlLines = controlStack.split(`
`);
          for (namePropDescriptor = RunInRootFrame = 0; RunInRootFrame < sampleLines.length && !sampleLines[RunInRootFrame].includes("DetermineComponentFrameRoot"); )
            RunInRootFrame++;
          for (; namePropDescriptor < controlLines.length && !controlLines[namePropDescriptor].includes(
            "DetermineComponentFrameRoot"
          ); )
            namePropDescriptor++;
          if (RunInRootFrame === sampleLines.length || namePropDescriptor === controlLines.length)
            for (RunInRootFrame = sampleLines.length - 1, namePropDescriptor = controlLines.length - 1; 1 <= RunInRootFrame && 0 <= namePropDescriptor && sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]; )
              namePropDescriptor--;
          for (; 1 <= RunInRootFrame && 0 <= namePropDescriptor; RunInRootFrame--, namePropDescriptor--)
            if (sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
              if (RunInRootFrame !== 1 || namePropDescriptor !== 1)
                do
                  if (RunInRootFrame--, namePropDescriptor--, 0 > namePropDescriptor || sampleLines[RunInRootFrame] !== controlLines[namePropDescriptor]) {
                    var frame = `
` + sampleLines[RunInRootFrame].replace(" at new ", " at ");
                    return fn.displayName && frame.includes("<anonymous>") && (frame = frame.replace("<anonymous>", fn.displayName)), frame;
                  }
                while (1 <= RunInRootFrame && 0 <= namePropDescriptor);
              break;
            }
        }
      } finally {
        reentry = !1, Error.prepareStackTrace = previousPrepareStackTrace;
      }
      return (previousPrepareStackTrace = fn ? fn.displayName || fn.name : "") ? describeBuiltInComponentFrame(previousPrepareStackTrace) : "";
    }
    function describeFiber(fiber, childFiber) {
      switch (fiber.tag) {
        case 26:
        case 27:
        case 5:
          return describeBuiltInComponentFrame(fiber.type);
        case 16:
          return describeBuiltInComponentFrame("Lazy");
        case 13:
          return fiber.child !== childFiber && childFiber !== null ? describeBuiltInComponentFrame("Suspense Fallback") : describeBuiltInComponentFrame("Suspense");
        case 19:
          return describeBuiltInComponentFrame("SuspenseList");
        case 0:
        case 15:
          return describeNativeComponentFrame(fiber.type, !1);
        case 11:
          return describeNativeComponentFrame(fiber.type.render, !1);
        case 1:
          return describeNativeComponentFrame(fiber.type, !0);
        case 31:
          return describeBuiltInComponentFrame("Activity");
        default:
          return "";
      }
    }
    function getStackByFiberInDevAndProd(workInProgress2) {
      try {
        var info = "", previous = null;
        do
          info += describeFiber(workInProgress2, previous), previous = workInProgress2, workInProgress2 = workInProgress2.return;
        while (workInProgress2);
        return info;
      } catch (x) {
        return `
Error generating stack: ` + x.message + `
` + x.stack;
      }
    }
    var hasOwnProperty = Object.prototype.hasOwnProperty, scheduleCallback$3 = Scheduler.unstable_scheduleCallback, cancelCallback$1 = Scheduler.unstable_cancelCallback, shouldYield = Scheduler.unstable_shouldYield, requestPaint = Scheduler.unstable_requestPaint, now = Scheduler.unstable_now, getCurrentPriorityLevel = Scheduler.unstable_getCurrentPriorityLevel, ImmediatePriority = Scheduler.unstable_ImmediatePriority, UserBlockingPriority = Scheduler.unstable_UserBlockingPriority, NormalPriority$1 = Scheduler.unstable_NormalPriority, LowPriority = Scheduler.unstable_LowPriority, IdlePriority = Scheduler.unstable_IdlePriority, log$1 = Scheduler.log, unstable_setDisableYieldValue = Scheduler.unstable_setDisableYieldValue, rendererID = null, injectedHook = null;
    function setIsStrictModeForDevtools(newIsStrictMode) {
      if (typeof log$1 == "function" && unstable_setDisableYieldValue(newIsStrictMode), injectedHook && typeof injectedHook.setStrictMode == "function")
        try {
          injectedHook.setStrictMode(rendererID, newIsStrictMode);
        } catch {
        }
    }
    var clz32 = Math.clz32 ? Math.clz32 : clz32Fallback, log = Math.log, LN2 = Math.LN2;
    function clz32Fallback(x) {
      return x >>>= 0, x === 0 ? 32 : 31 - (log(x) / LN2 | 0) | 0;
    }
    var nextTransitionUpdateLane = 256, nextTransitionDeferredLane = 262144, nextRetryLane = 4194304;
    function getHighestPriorityLanes(lanes) {
      var pendingSyncLanes = lanes & 42;
      if (pendingSyncLanes !== 0) return pendingSyncLanes;
      switch (lanes & -lanes) {
        case 1:
          return 1;
        case 2:
          return 2;
        case 4:
          return 4;
        case 8:
          return 8;
        case 16:
          return 16;
        case 32:
          return 32;
        case 64:
          return 64;
        case 128:
          return 128;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
          return lanes & 261888;
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return lanes & 3932160;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return lanes & 62914560;
        case 67108864:
          return 67108864;
        case 134217728:
          return 134217728;
        case 268435456:
          return 268435456;
        case 536870912:
          return 536870912;
        case 1073741824:
          return 0;
        default:
          return lanes;
      }
    }
    function getNextLanes(root2, wipLanes, rootHasPendingCommit) {
      var pendingLanes = root2.pendingLanes;
      if (pendingLanes === 0) return 0;
      var nextLanes = 0, suspendedLanes = root2.suspendedLanes, pingedLanes = root2.pingedLanes;
      root2 = root2.warmLanes;
      var nonIdlePendingLanes = pendingLanes & 134217727;
      return nonIdlePendingLanes !== 0 ? (pendingLanes = nonIdlePendingLanes & ~suspendedLanes, pendingLanes !== 0 ? nextLanes = getHighestPriorityLanes(pendingLanes) : (pingedLanes &= nonIdlePendingLanes, pingedLanes !== 0 ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = nonIdlePendingLanes & ~root2, rootHasPendingCommit !== 0 && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit))))) : (nonIdlePendingLanes = pendingLanes & ~suspendedLanes, nonIdlePendingLanes !== 0 ? nextLanes = getHighestPriorityLanes(nonIdlePendingLanes) : pingedLanes !== 0 ? nextLanes = getHighestPriorityLanes(pingedLanes) : rootHasPendingCommit || (rootHasPendingCommit = pendingLanes & ~root2, rootHasPendingCommit !== 0 && (nextLanes = getHighestPriorityLanes(rootHasPendingCommit)))), nextLanes === 0 ? 0 : wipLanes !== 0 && wipLanes !== nextLanes && (wipLanes & suspendedLanes) === 0 && (suspendedLanes = nextLanes & -nextLanes, rootHasPendingCommit = wipLanes & -wipLanes, suspendedLanes >= rootHasPendingCommit || suspendedLanes === 32 && (rootHasPendingCommit & 4194048) !== 0) ? wipLanes : nextLanes;
    }
    function checkIfRootIsPrerendering(root2, renderLanes2) {
      return (root2.pendingLanes & ~(root2.suspendedLanes & ~root2.pingedLanes) & renderLanes2) === 0;
    }
    function computeExpirationTime(lane, currentTime) {
      switch (lane) {
        case 1:
        case 2:
        case 4:
        case 8:
        case 64:
          return currentTime + 250;
        case 16:
        case 32:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
          return currentTime + 5e3;
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          return -1;
        case 67108864:
        case 134217728:
        case 268435456:
        case 536870912:
        case 1073741824:
          return -1;
        default:
          return -1;
      }
    }
    function claimNextRetryLane() {
      var lane = nextRetryLane;
      return nextRetryLane <<= 1, (nextRetryLane & 62914560) === 0 && (nextRetryLane = 4194304), lane;
    }
    function createLaneMap(initial) {
      for (var laneMap = [], i = 0; 31 > i; i++) laneMap.push(initial);
      return laneMap;
    }
    function markRootUpdated$1(root2, updateLane) {
      root2.pendingLanes |= updateLane, updateLane !== 268435456 && (root2.suspendedLanes = 0, root2.pingedLanes = 0, root2.warmLanes = 0);
    }
    function markRootFinished(root2, finishedLanes, remainingLanes, spawnedLane, updatedLanes, suspendedRetryLanes) {
      var previouslyPendingLanes = root2.pendingLanes;
      root2.pendingLanes = remainingLanes, root2.suspendedLanes = 0, root2.pingedLanes = 0, root2.warmLanes = 0, root2.expiredLanes &= remainingLanes, root2.entangledLanes &= remainingLanes, root2.errorRecoveryDisabledLanes &= remainingLanes, root2.shellSuspendCounter = 0;
      var entanglements = root2.entanglements, expirationTimes = root2.expirationTimes, hiddenUpdates = root2.hiddenUpdates;
      for (remainingLanes = previouslyPendingLanes & ~remainingLanes; 0 < remainingLanes; ) {
        var index$7 = 31 - clz32(remainingLanes), lane = 1 << index$7;
        entanglements[index$7] = 0, expirationTimes[index$7] = -1;
        var hiddenUpdatesForLane = hiddenUpdates[index$7];
        if (hiddenUpdatesForLane !== null)
          for (hiddenUpdates[index$7] = null, index$7 = 0; index$7 < hiddenUpdatesForLane.length; index$7++) {
            var update = hiddenUpdatesForLane[index$7];
            update !== null && (update.lane &= -536870913);
          }
        remainingLanes &= ~lane;
      }
      spawnedLane !== 0 && markSpawnedDeferredLane(root2, spawnedLane, 0), suspendedRetryLanes !== 0 && updatedLanes === 0 && root2.tag !== 0 && (root2.suspendedLanes |= suspendedRetryLanes & ~(previouslyPendingLanes & ~finishedLanes));
    }
    function markSpawnedDeferredLane(root2, spawnedLane, entangledLanes) {
      root2.pendingLanes |= spawnedLane, root2.suspendedLanes &= ~spawnedLane;
      var spawnedLaneIndex = 31 - clz32(spawnedLane);
      root2.entangledLanes |= spawnedLane, root2.entanglements[spawnedLaneIndex] = root2.entanglements[spawnedLaneIndex] | 1073741824 | entangledLanes & 261930;
    }
    function markRootEntangled(root2, entangledLanes) {
      var rootEntangledLanes = root2.entangledLanes |= entangledLanes;
      for (root2 = root2.entanglements; rootEntangledLanes; ) {
        var index$8 = 31 - clz32(rootEntangledLanes), lane = 1 << index$8;
        lane & entangledLanes | root2[index$8] & entangledLanes && (root2[index$8] |= entangledLanes), rootEntangledLanes &= ~lane;
      }
    }
    function getBumpedLaneForHydration(root2, renderLanes2) {
      var renderLane = renderLanes2 & -renderLanes2;
      return renderLane = (renderLane & 42) !== 0 ? 1 : getBumpedLaneForHydrationByLane(renderLane), (renderLane & (root2.suspendedLanes | renderLanes2)) !== 0 ? 0 : renderLane;
    }
    function getBumpedLaneForHydrationByLane(lane) {
      switch (lane) {
        case 2:
          lane = 1;
          break;
        case 8:
          lane = 4;
          break;
        case 32:
          lane = 16;
          break;
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
          lane = 128;
          break;
        case 268435456:
          lane = 134217728;
          break;
        default:
          lane = 0;
      }
      return lane;
    }
    function lanesToEventPriority(lanes) {
      return lanes &= -lanes, 2 < lanes ? 8 < lanes ? (lanes & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
    }
    function resolveUpdatePriority() {
      var updatePriority = ReactDOMSharedInternals.p;
      return updatePriority !== 0 ? updatePriority : (updatePriority = window.event, updatePriority === void 0 ? 32 : getEventPriority(updatePriority.type));
    }
    function runWithPriority(priority, fn) {
      var previousPriority = ReactDOMSharedInternals.p;
      try {
        return ReactDOMSharedInternals.p = priority, fn();
      } finally {
        ReactDOMSharedInternals.p = previousPriority;
      }
    }
    var randomKey = Math.random().toString(36).slice(2), internalInstanceKey = "__reactFiber$" + randomKey, internalPropsKey = "__reactProps$" + randomKey, internalContainerInstanceKey = "__reactContainer$" + randomKey, internalEventHandlersKey = "__reactEvents$" + randomKey, internalEventHandlerListenersKey = "__reactListeners$" + randomKey, internalEventHandlesSetKey = "__reactHandles$" + randomKey, internalRootNodeResourcesKey = "__reactResources$" + randomKey, internalHoistableMarker = "__reactMarker$" + randomKey;
    function detachDeletedInstance(node) {
      delete node[internalInstanceKey], delete node[internalPropsKey], delete node[internalEventHandlersKey], delete node[internalEventHandlerListenersKey], delete node[internalEventHandlesSetKey];
    }
    function getClosestInstanceFromNode(targetNode) {
      var targetInst = targetNode[internalInstanceKey];
      if (targetInst) return targetInst;
      for (var parentNode = targetNode.parentNode; parentNode; ) {
        if (targetInst = parentNode[internalContainerInstanceKey] || parentNode[internalInstanceKey]) {
          if (parentNode = targetInst.alternate, targetInst.child !== null || parentNode !== null && parentNode.child !== null)
            for (targetNode = getParentHydrationBoundary(targetNode); targetNode !== null; ) {
              if (parentNode = targetNode[internalInstanceKey]) return parentNode;
              targetNode = getParentHydrationBoundary(targetNode);
            }
          return targetInst;
        }
        targetNode = parentNode, parentNode = targetNode.parentNode;
      }
      return null;
    }
    function getInstanceFromNode(node) {
      if (node = node[internalInstanceKey] || node[internalContainerInstanceKey]) {
        var tag = node.tag;
        if (tag === 5 || tag === 6 || tag === 13 || tag === 31 || tag === 26 || tag === 27 || tag === 3)
          return node;
      }
      return null;
    }
    function getNodeFromInstance(inst) {
      var tag = inst.tag;
      if (tag === 5 || tag === 26 || tag === 27 || tag === 6) return inst.stateNode;
      throw Error(formatProdErrorMessage(33));
    }
    function getResourcesFromRoot(root2) {
      var resources = root2[internalRootNodeResourcesKey];
      return resources || (resources = root2[internalRootNodeResourcesKey] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), resources;
    }
    function markNodeAsHoistable(node) {
      node[internalHoistableMarker] = !0;
    }
    var allNativeEvents = /* @__PURE__ */ new Set(), registrationNameDependencies = {};
    function registerTwoPhaseEvent(registrationName, dependencies) {
      registerDirectEvent(registrationName, dependencies), registerDirectEvent(registrationName + "Capture", dependencies);
    }
    function registerDirectEvent(registrationName, dependencies) {
      for (registrationNameDependencies[registrationName] = dependencies, registrationName = 0; registrationName < dependencies.length; registrationName++)
        allNativeEvents.add(dependencies[registrationName]);
    }
    var VALID_ATTRIBUTE_NAME_REGEX = RegExp(
      "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
    ), illegalAttributeNameCache = {}, validatedAttributeNameCache = {};
    function isAttributeNameSafe(attributeName) {
      return hasOwnProperty.call(validatedAttributeNameCache, attributeName) ? !0 : hasOwnProperty.call(illegalAttributeNameCache, attributeName) ? !1 : VALID_ATTRIBUTE_NAME_REGEX.test(attributeName) ? validatedAttributeNameCache[attributeName] = !0 : (illegalAttributeNameCache[attributeName] = !0, !1);
    }
    function setValueForAttribute(node, name, value) {
      if (isAttributeNameSafe(name))
        if (value === null) node.removeAttribute(name);
        else {
          switch (typeof value) {
            case "undefined":
            case "function":
            case "symbol":
              node.removeAttribute(name);
              return;
            case "boolean":
              var prefix$10 = name.toLowerCase().slice(0, 5);
              if (prefix$10 !== "data-" && prefix$10 !== "aria-") {
                node.removeAttribute(name);
                return;
              }
          }
          node.setAttribute(name, "" + value);
        }
    }
    function setValueForKnownAttribute(node, name, value) {
      if (value === null) node.removeAttribute(name);
      else {
        switch (typeof value) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            node.removeAttribute(name);
            return;
        }
        node.setAttribute(name, "" + value);
      }
    }
    function setValueForNamespacedAttribute(node, namespace, name, value) {
      if (value === null) node.removeAttribute(name);
      else {
        switch (typeof value) {
          case "undefined":
          case "function":
          case "symbol":
          case "boolean":
            node.removeAttribute(name);
            return;
        }
        node.setAttributeNS(namespace, name, "" + value);
      }
    }
    function getToStringValue(value) {
      switch (typeof value) {
        case "bigint":
        case "boolean":
        case "number":
        case "string":
        case "undefined":
          return value;
        case "object":
          return value;
        default:
          return "";
      }
    }
    function isCheckable(elem) {
      var type = elem.type;
      return (elem = elem.nodeName) && elem.toLowerCase() === "input" && (type === "checkbox" || type === "radio");
    }
    function trackValueOnNode(node, valueField, currentValue) {
      var descriptor = Object.getOwnPropertyDescriptor(
        node.constructor.prototype,
        valueField
      );
      if (!node.hasOwnProperty(valueField) && typeof descriptor < "u" && typeof descriptor.get == "function" && typeof descriptor.set == "function") {
        var get = descriptor.get, set = descriptor.set;
        return Object.defineProperty(node, valueField, {
          configurable: !0,
          get: function() {
            return get.call(this);
          },
          set: function(value) {
            currentValue = "" + value, set.call(this, value);
          }
        }), Object.defineProperty(node, valueField, {
          enumerable: descriptor.enumerable
        }), {
          getValue: function() {
            return currentValue;
          },
          setValue: function(value) {
            currentValue = "" + value;
          },
          stopTracking: function() {
            node._valueTracker = null, delete node[valueField];
          }
        };
      }
    }
    function track(node) {
      if (!node._valueTracker) {
        var valueField = isCheckable(node) ? "checked" : "value";
        node._valueTracker = trackValueOnNode(
          node,
          valueField,
          "" + node[valueField]
        );
      }
    }
    function updateValueIfChanged(node) {
      if (!node) return !1;
      var tracker = node._valueTracker;
      if (!tracker) return !0;
      var lastValue = tracker.getValue(), value = "";
      return node && (value = isCheckable(node) ? node.checked ? "true" : "false" : node.value), node = value, node !== lastValue ? (tracker.setValue(node), !0) : !1;
    }
    function getActiveElement(doc) {
      if (doc = doc || (typeof document < "u" ? document : void 0), typeof doc > "u") return null;
      try {
        return doc.activeElement || doc.body;
      } catch {
        return doc.body;
      }
    }
    var escapeSelectorAttributeValueInsideDoubleQuotesRegex = /[\n"\\]/g;
    function escapeSelectorAttributeValueInsideDoubleQuotes(value) {
      return value.replace(
        escapeSelectorAttributeValueInsideDoubleQuotesRegex,
        function(ch) {
          return "\\" + ch.charCodeAt(0).toString(16) + " ";
        }
      );
    }
    function updateInput(element, value, defaultValue, lastDefaultValue, checked, defaultChecked, type, name) {
      element.name = "", type != null && typeof type != "function" && typeof type != "symbol" && typeof type != "boolean" ? element.type = type : element.removeAttribute("type"), value != null ? type === "number" ? (value === 0 && element.value === "" || element.value != value) && (element.value = "" + getToStringValue(value)) : element.value !== "" + getToStringValue(value) && (element.value = "" + getToStringValue(value)) : type !== "submit" && type !== "reset" || element.removeAttribute("value"), value != null ? setDefaultValue(element, type, getToStringValue(value)) : defaultValue != null ? setDefaultValue(element, type, getToStringValue(defaultValue)) : lastDefaultValue != null && element.removeAttribute("value"), checked == null && defaultChecked != null && (element.defaultChecked = !!defaultChecked), checked != null && (element.checked = checked && typeof checked != "function" && typeof checked != "symbol"), name != null && typeof name != "function" && typeof name != "symbol" && typeof name != "boolean" ? element.name = "" + getToStringValue(name) : element.removeAttribute("name");
    }
    function initInput(element, value, defaultValue, checked, defaultChecked, type, name, isHydrating2) {
      if (type != null && typeof type != "function" && typeof type != "symbol" && typeof type != "boolean" && (element.type = type), value != null || defaultValue != null) {
        if (!(type !== "submit" && type !== "reset" || value != null)) {
          track(element);
          return;
        }
        defaultValue = defaultValue != null ? "" + getToStringValue(defaultValue) : "", value = value != null ? "" + getToStringValue(value) : defaultValue, isHydrating2 || value === element.value || (element.value = value), element.defaultValue = value;
      }
      checked = checked ?? defaultChecked, checked = typeof checked != "function" && typeof checked != "symbol" && !!checked, element.checked = isHydrating2 ? element.checked : !!checked, element.defaultChecked = !!checked, name != null && typeof name != "function" && typeof name != "symbol" && typeof name != "boolean" && (element.name = name), track(element);
    }
    function setDefaultValue(node, type, value) {
      type === "number" && getActiveElement(node.ownerDocument) === node || node.defaultValue === "" + value || (node.defaultValue = "" + value);
    }
    function updateOptions(node, multiple, propValue, setDefaultSelected) {
      if (node = node.options, multiple) {
        multiple = {};
        for (var i = 0; i < propValue.length; i++)
          multiple["$" + propValue[i]] = !0;
        for (propValue = 0; propValue < node.length; propValue++)
          i = multiple.hasOwnProperty("$" + node[propValue].value), node[propValue].selected !== i && (node[propValue].selected = i), i && setDefaultSelected && (node[propValue].defaultSelected = !0);
      } else {
        for (propValue = "" + getToStringValue(propValue), multiple = null, i = 0; i < node.length; i++) {
          if (node[i].value === propValue) {
            node[i].selected = !0, setDefaultSelected && (node[i].defaultSelected = !0);
            return;
          }
          multiple !== null || node[i].disabled || (multiple = node[i]);
        }
        multiple !== null && (multiple.selected = !0);
      }
    }
    function updateTextarea(element, value, defaultValue) {
      if (value != null && (value = "" + getToStringValue(value), value !== element.value && (element.value = value), defaultValue == null)) {
        element.defaultValue !== value && (element.defaultValue = value);
        return;
      }
      element.defaultValue = defaultValue != null ? "" + getToStringValue(defaultValue) : "";
    }
    function initTextarea(element, value, defaultValue, children) {
      if (value == null) {
        if (children != null) {
          if (defaultValue != null) throw Error(formatProdErrorMessage(92));
          if (isArrayImpl(children)) {
            if (1 < children.length) throw Error(formatProdErrorMessage(93));
            children = children[0];
          }
          defaultValue = children;
        }
        defaultValue == null && (defaultValue = ""), value = defaultValue;
      }
      defaultValue = getToStringValue(value), element.defaultValue = defaultValue, children = element.textContent, children === defaultValue && children !== "" && children !== null && (element.value = children), track(element);
    }
    function setTextContent(node, text2) {
      if (text2) {
        var firstChild = node.firstChild;
        if (firstChild && firstChild === node.lastChild && firstChild.nodeType === 3) {
          firstChild.nodeValue = text2;
          return;
        }
      }
      node.textContent = text2;
    }
    var unitlessNumbers = new Set(
      "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
        " "
      )
    );
    function setValueForStyle(style2, styleName, value) {
      var isCustomProperty = styleName.indexOf("--") === 0;
      value == null || typeof value == "boolean" || value === "" ? isCustomProperty ? style2.setProperty(styleName, "") : styleName === "float" ? style2.cssFloat = "" : style2[styleName] = "" : isCustomProperty ? style2.setProperty(styleName, value) : typeof value != "number" || value === 0 || unitlessNumbers.has(styleName) ? styleName === "float" ? style2.cssFloat = value : style2[styleName] = ("" + value).trim() : style2[styleName] = value + "px";
    }
    function setValueForStyles(node, styles, prevStyles) {
      if (styles != null && typeof styles != "object")
        throw Error(formatProdErrorMessage(62));
      if (node = node.style, prevStyles != null) {
        for (var styleName in prevStyles)
          !prevStyles.hasOwnProperty(styleName) || styles != null && styles.hasOwnProperty(styleName) || (styleName.indexOf("--") === 0 ? node.setProperty(styleName, "") : styleName === "float" ? node.cssFloat = "" : node[styleName] = "");
        for (var styleName$16 in styles)
          styleName = styles[styleName$16], styles.hasOwnProperty(styleName$16) && prevStyles[styleName$16] !== styleName && setValueForStyle(node, styleName$16, styleName);
      } else
        for (var styleName$17 in styles)
          styles.hasOwnProperty(styleName$17) && setValueForStyle(node, styleName$17, styles[styleName$17]);
    }
    function isCustomElement(tagName) {
      if (tagName.indexOf("-") === -1) return !1;
      switch (tagName) {
        case "annotation-xml":
        case "color-profile":
        case "font-face":
        case "font-face-src":
        case "font-face-uri":
        case "font-face-format":
        case "font-face-name":
        case "missing-glyph":
          return !1;
        default:
          return !0;
      }
    }
    var aliases = /* @__PURE__ */ new Map([
      ["acceptCharset", "accept-charset"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
      ["crossOrigin", "crossorigin"],
      ["accentHeight", "accent-height"],
      ["alignmentBaseline", "alignment-baseline"],
      ["arabicForm", "arabic-form"],
      ["baselineShift", "baseline-shift"],
      ["capHeight", "cap-height"],
      ["clipPath", "clip-path"],
      ["clipRule", "clip-rule"],
      ["colorInterpolation", "color-interpolation"],
      ["colorInterpolationFilters", "color-interpolation-filters"],
      ["colorProfile", "color-profile"],
      ["colorRendering", "color-rendering"],
      ["dominantBaseline", "dominant-baseline"],
      ["enableBackground", "enable-background"],
      ["fillOpacity", "fill-opacity"],
      ["fillRule", "fill-rule"],
      ["floodColor", "flood-color"],
      ["floodOpacity", "flood-opacity"],
      ["fontFamily", "font-family"],
      ["fontSize", "font-size"],
      ["fontSizeAdjust", "font-size-adjust"],
      ["fontStretch", "font-stretch"],
      ["fontStyle", "font-style"],
      ["fontVariant", "font-variant"],
      ["fontWeight", "font-weight"],
      ["glyphName", "glyph-name"],
      ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
      ["glyphOrientationVertical", "glyph-orientation-vertical"],
      ["horizAdvX", "horiz-adv-x"],
      ["horizOriginX", "horiz-origin-x"],
      ["imageRendering", "image-rendering"],
      ["letterSpacing", "letter-spacing"],
      ["lightingColor", "lighting-color"],
      ["markerEnd", "marker-end"],
      ["markerMid", "marker-mid"],
      ["markerStart", "marker-start"],
      ["overlinePosition", "overline-position"],
      ["overlineThickness", "overline-thickness"],
      ["paintOrder", "paint-order"],
      ["panose-1", "panose-1"],
      ["pointerEvents", "pointer-events"],
      ["renderingIntent", "rendering-intent"],
      ["shapeRendering", "shape-rendering"],
      ["stopColor", "stop-color"],
      ["stopOpacity", "stop-opacity"],
      ["strikethroughPosition", "strikethrough-position"],
      ["strikethroughThickness", "strikethrough-thickness"],
      ["strokeDasharray", "stroke-dasharray"],
      ["strokeDashoffset", "stroke-dashoffset"],
      ["strokeLinecap", "stroke-linecap"],
      ["strokeLinejoin", "stroke-linejoin"],
      ["strokeMiterlimit", "stroke-miterlimit"],
      ["strokeOpacity", "stroke-opacity"],
      ["strokeWidth", "stroke-width"],
      ["textAnchor", "text-anchor"],
      ["textDecoration", "text-decoration"],
      ["textRendering", "text-rendering"],
      ["transformOrigin", "transform-origin"],
      ["underlinePosition", "underline-position"],
      ["underlineThickness", "underline-thickness"],
      ["unicodeBidi", "unicode-bidi"],
      ["unicodeRange", "unicode-range"],
      ["unitsPerEm", "units-per-em"],
      ["vAlphabetic", "v-alphabetic"],
      ["vHanging", "v-hanging"],
      ["vIdeographic", "v-ideographic"],
      ["vMathematical", "v-mathematical"],
      ["vectorEffect", "vector-effect"],
      ["vertAdvY", "vert-adv-y"],
      ["vertOriginX", "vert-origin-x"],
      ["vertOriginY", "vert-origin-y"],
      ["wordSpacing", "word-spacing"],
      ["writingMode", "writing-mode"],
      ["xmlnsXlink", "xmlns:xlink"],
      ["xHeight", "x-height"]
    ]), isJavaScriptProtocol = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
    function sanitizeURL(url) {
      return isJavaScriptProtocol.test("" + url) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : url;
    }
    function noop$1() {
    }
    var currentReplayingEvent = null;
    function getEventTarget(nativeEvent) {
      return nativeEvent = nativeEvent.target || nativeEvent.srcElement || window, nativeEvent.correspondingUseElement && (nativeEvent = nativeEvent.correspondingUseElement), nativeEvent.nodeType === 3 ? nativeEvent.parentNode : nativeEvent;
    }
    var restoreTarget = null, restoreQueue = null;
    function restoreStateOfTarget(target2) {
      var internalInstance = getInstanceFromNode(target2);
      if (internalInstance && (target2 = internalInstance.stateNode)) {
        var props = target2[internalPropsKey] || null;
        a: switch (target2 = internalInstance.stateNode, internalInstance.type) {
          case "input":
            if (updateInput(
              target2,
              props.value,
              props.defaultValue,
              props.defaultValue,
              props.checked,
              props.defaultChecked,
              props.type,
              props.name
            ), internalInstance = props.name, props.type === "radio" && internalInstance != null) {
              for (props = target2; props.parentNode; ) props = props.parentNode;
              for (props = props.querySelectorAll(
                'input[name="' + escapeSelectorAttributeValueInsideDoubleQuotes(
                  "" + internalInstance
                ) + '"][type="radio"]'
              ), internalInstance = 0; internalInstance < props.length; internalInstance++) {
                var otherNode = props[internalInstance];
                if (otherNode !== target2 && otherNode.form === target2.form) {
                  var otherProps = otherNode[internalPropsKey] || null;
                  if (!otherProps) throw Error(formatProdErrorMessage(90));
                  updateInput(
                    otherNode,
                    otherProps.value,
                    otherProps.defaultValue,
                    otherProps.defaultValue,
                    otherProps.checked,
                    otherProps.defaultChecked,
                    otherProps.type,
                    otherProps.name
                  );
                }
              }
              for (internalInstance = 0; internalInstance < props.length; internalInstance++)
                otherNode = props[internalInstance], otherNode.form === target2.form && updateValueIfChanged(otherNode);
            }
            break a;
          case "textarea":
            updateTextarea(target2, props.value, props.defaultValue);
            break a;
          case "select":
            internalInstance = props.value, internalInstance != null && updateOptions(target2, !!props.multiple, internalInstance, !1);
        }
      }
    }
    var isInsideEventHandler = !1;
    function batchedUpdates$1(fn, a, b) {
      if (isInsideEventHandler) return fn(a, b);
      isInsideEventHandler = !0;
      try {
        var JSCompiler_inline_result = fn(a);
        return JSCompiler_inline_result;
      } finally {
        if (isInsideEventHandler = !1, (restoreTarget !== null || restoreQueue !== null) && (flushSyncWork$1(), restoreTarget && (a = restoreTarget, fn = restoreQueue, restoreQueue = restoreTarget = null, restoreStateOfTarget(a), fn)))
          for (a = 0; a < fn.length; a++) restoreStateOfTarget(fn[a]);
      }
    }
    function getListener(inst, registrationName) {
      var stateNode = inst.stateNode;
      if (stateNode === null) return null;
      var props = stateNode[internalPropsKey] || null;
      if (props === null) return null;
      stateNode = props[registrationName];
      a: switch (registrationName) {
        case "onClick":
        case "onClickCapture":
        case "onDoubleClick":
        case "onDoubleClickCapture":
        case "onMouseDown":
        case "onMouseDownCapture":
        case "onMouseMove":
        case "onMouseMoveCapture":
        case "onMouseUp":
        case "onMouseUpCapture":
        case "onMouseEnter":
          (props = !props.disabled) || (inst = inst.type, props = !(inst === "button" || inst === "input" || inst === "select" || inst === "textarea")), inst = !props;
          break a;
        default:
          inst = !1;
      }
      if (inst) return null;
      if (stateNode && typeof stateNode != "function")
        throw Error(
          formatProdErrorMessage(231, registrationName, typeof stateNode)
        );
      return stateNode;
    }
    var canUseDOM = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), passiveBrowserEventsSupported = !1;
    if (canUseDOM)
      try {
        options = {}, Object.defineProperty(options, "passive", {
          get: function() {
            passiveBrowserEventsSupported = !0;
          }
        }), window.addEventListener("test", options, options), window.removeEventListener("test", options, options);
      } catch {
        passiveBrowserEventsSupported = !1;
      }
    var options, root = null, startText = null, fallbackText = null;
    function getData() {
      if (fallbackText) return fallbackText;
      var start3, startValue = startText, startLength = startValue.length, end, endValue = "value" in root ? root.value : root.textContent, endLength = endValue.length;
      for (start3 = 0; start3 < startLength && startValue[start3] === endValue[start3]; start3++) ;
      var minEnd = startLength - start3;
      for (end = 1; end <= minEnd && startValue[startLength - end] === endValue[endLength - end]; end++) ;
      return fallbackText = endValue.slice(start3, 1 < end ? 1 - end : void 0);
    }
    function getEventCharCode(nativeEvent) {
      var keyCode = nativeEvent.keyCode;
      return "charCode" in nativeEvent ? (nativeEvent = nativeEvent.charCode, nativeEvent === 0 && keyCode === 13 && (nativeEvent = 13)) : nativeEvent = keyCode, nativeEvent === 10 && (nativeEvent = 13), 32 <= nativeEvent || nativeEvent === 13 ? nativeEvent : 0;
    }
    function functionThatReturnsTrue() {
      return !0;
    }
    function functionThatReturnsFalse() {
      return !1;
    }
    function createSyntheticEvent(Interface) {
      function SyntheticBaseEvent(reactName, reactEventType, targetInst, nativeEvent, nativeEventTarget) {
        this._reactName = reactName, this._targetInst = targetInst, this.type = reactEventType, this.nativeEvent = nativeEvent, this.target = nativeEventTarget, this.currentTarget = null;
        for (var propName in Interface)
          Interface.hasOwnProperty(propName) && (reactName = Interface[propName], this[propName] = reactName ? reactName(nativeEvent) : nativeEvent[propName]);
        return this.isDefaultPrevented = (nativeEvent.defaultPrevented != null ? nativeEvent.defaultPrevented : nativeEvent.returnValue === !1) ? functionThatReturnsTrue : functionThatReturnsFalse, this.isPropagationStopped = functionThatReturnsFalse, this;
      }
      return assign(SyntheticBaseEvent.prototype, {
        preventDefault: function() {
          this.defaultPrevented = !0;
          var event = this.nativeEvent;
          event && (event.preventDefault ? event.preventDefault() : typeof event.returnValue != "unknown" && (event.returnValue = !1), this.isDefaultPrevented = functionThatReturnsTrue);
        },
        stopPropagation: function() {
          var event = this.nativeEvent;
          event && (event.stopPropagation ? event.stopPropagation() : typeof event.cancelBubble != "unknown" && (event.cancelBubble = !0), this.isPropagationStopped = functionThatReturnsTrue);
        },
        persist: function() {
        },
        isPersistent: functionThatReturnsTrue
      }), SyntheticBaseEvent;
    }
    var EventInterface = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function(event) {
        return event.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0
    }, SyntheticEvent = createSyntheticEvent(EventInterface), UIEventInterface = assign({}, EventInterface, { view: 0, detail: 0 }), SyntheticUIEvent = createSyntheticEvent(UIEventInterface), lastMovementX, lastMovementY, lastMouseEvent, MouseEventInterface = assign({}, UIEventInterface, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: getEventModifierState,
      button: 0,
      buttons: 0,
      relatedTarget: function(event) {
        return event.relatedTarget === void 0 ? event.fromElement === event.srcElement ? event.toElement : event.fromElement : event.relatedTarget;
      },
      movementX: function(event) {
        return "movementX" in event ? event.movementX : (event !== lastMouseEvent && (lastMouseEvent && event.type === "mousemove" ? (lastMovementX = event.screenX - lastMouseEvent.screenX, lastMovementY = event.screenY - lastMouseEvent.screenY) : lastMovementY = lastMovementX = 0, lastMouseEvent = event), lastMovementX);
      },
      movementY: function(event) {
        return "movementY" in event ? event.movementY : lastMovementY;
      }
    }), SyntheticMouseEvent = createSyntheticEvent(MouseEventInterface), DragEventInterface = assign({}, MouseEventInterface, { dataTransfer: 0 }), SyntheticDragEvent = createSyntheticEvent(DragEventInterface), FocusEventInterface = assign({}, UIEventInterface, { relatedTarget: 0 }), SyntheticFocusEvent = createSyntheticEvent(FocusEventInterface), AnimationEventInterface = assign({}, EventInterface, {
      animationName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), SyntheticAnimationEvent = createSyntheticEvent(AnimationEventInterface), ClipboardEventInterface = assign({}, EventInterface, {
      clipboardData: function(event) {
        return "clipboardData" in event ? event.clipboardData : window.clipboardData;
      }
    }), SyntheticClipboardEvent = createSyntheticEvent(ClipboardEventInterface), CompositionEventInterface = assign({}, EventInterface, { data: 0 }), SyntheticCompositionEvent = createSyntheticEvent(CompositionEventInterface), normalizeKey = {
      Esc: "Escape",
      Spacebar: " ",
      Left: "ArrowLeft",
      Up: "ArrowUp",
      Right: "ArrowRight",
      Down: "ArrowDown",
      Del: "Delete",
      Win: "OS",
      Menu: "ContextMenu",
      Apps: "ContextMenu",
      Scroll: "ScrollLock",
      MozPrintableKey: "Unidentified"
    }, translateToKey = {
      8: "Backspace",
      9: "Tab",
      12: "Clear",
      13: "Enter",
      16: "Shift",
      17: "Control",
      18: "Alt",
      19: "Pause",
      20: "CapsLock",
      27: "Escape",
      32: " ",
      33: "PageUp",
      34: "PageDown",
      35: "End",
      36: "Home",
      37: "ArrowLeft",
      38: "ArrowUp",
      39: "ArrowRight",
      40: "ArrowDown",
      45: "Insert",
      46: "Delete",
      112: "F1",
      113: "F2",
      114: "F3",
      115: "F4",
      116: "F5",
      117: "F6",
      118: "F7",
      119: "F8",
      120: "F9",
      121: "F10",
      122: "F11",
      123: "F12",
      144: "NumLock",
      145: "ScrollLock",
      224: "Meta"
    }, modifierKeyToProp = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey"
    };
    function modifierStateGetter(keyArg) {
      var nativeEvent = this.nativeEvent;
      return nativeEvent.getModifierState ? nativeEvent.getModifierState(keyArg) : (keyArg = modifierKeyToProp[keyArg]) ? !!nativeEvent[keyArg] : !1;
    }
    function getEventModifierState() {
      return modifierStateGetter;
    }
    var KeyboardEventInterface = assign({}, UIEventInterface, {
      key: function(nativeEvent) {
        if (nativeEvent.key) {
          var key = normalizeKey[nativeEvent.key] || nativeEvent.key;
          if (key !== "Unidentified") return key;
        }
        return nativeEvent.type === "keypress" ? (nativeEvent = getEventCharCode(nativeEvent), nativeEvent === 13 ? "Enter" : String.fromCharCode(nativeEvent)) : nativeEvent.type === "keydown" || nativeEvent.type === "keyup" ? translateToKey[nativeEvent.keyCode] || "Unidentified" : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: getEventModifierState,
      charCode: function(event) {
        return event.type === "keypress" ? getEventCharCode(event) : 0;
      },
      keyCode: function(event) {
        return event.type === "keydown" || event.type === "keyup" ? event.keyCode : 0;
      },
      which: function(event) {
        return event.type === "keypress" ? getEventCharCode(event) : event.type === "keydown" || event.type === "keyup" ? event.keyCode : 0;
      }
    }), SyntheticKeyboardEvent = createSyntheticEvent(KeyboardEventInterface), PointerEventInterface = assign({}, MouseEventInterface, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0
    }), SyntheticPointerEvent = createSyntheticEvent(PointerEventInterface), TouchEventInterface = assign({}, UIEventInterface, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: getEventModifierState
    }), SyntheticTouchEvent = createSyntheticEvent(TouchEventInterface), TransitionEventInterface = assign({}, EventInterface, {
      propertyName: 0,
      elapsedTime: 0,
      pseudoElement: 0
    }), SyntheticTransitionEvent = createSyntheticEvent(TransitionEventInterface), WheelEventInterface = assign({}, MouseEventInterface, {
      deltaX: function(event) {
        return "deltaX" in event ? event.deltaX : "wheelDeltaX" in event ? -event.wheelDeltaX : 0;
      },
      deltaY: function(event) {
        return "deltaY" in event ? event.deltaY : "wheelDeltaY" in event ? -event.wheelDeltaY : "wheelDelta" in event ? -event.wheelDelta : 0;
      },
      deltaZ: 0,
      deltaMode: 0
    }), SyntheticWheelEvent = createSyntheticEvent(WheelEventInterface), ToggleEventInterface = assign({}, EventInterface, {
      newState: 0,
      oldState: 0
    }), SyntheticToggleEvent = createSyntheticEvent(ToggleEventInterface), END_KEYCODES = [9, 13, 27, 32], canUseCompositionEvent = canUseDOM && "CompositionEvent" in window, documentMode = null;
    canUseDOM && "documentMode" in document && (documentMode = document.documentMode);
    var canUseTextInputEvent = canUseDOM && "TextEvent" in window && !documentMode, useFallbackCompositionData = canUseDOM && (!canUseCompositionEvent || documentMode && 8 < documentMode && 11 >= documentMode), SPACEBAR_CHAR = " ", hasSpaceKeypress = !1;
    function isFallbackCompositionEnd(domEventName, nativeEvent) {
      switch (domEventName) {
        case "keyup":
          return END_KEYCODES.indexOf(nativeEvent.keyCode) !== -1;
        case "keydown":
          return nativeEvent.keyCode !== 229;
        case "keypress":
        case "mousedown":
        case "focusout":
          return !0;
        default:
          return !1;
      }
    }
    function getDataFromCustomEvent(nativeEvent) {
      return nativeEvent = nativeEvent.detail, typeof nativeEvent == "object" && "data" in nativeEvent ? nativeEvent.data : null;
    }
    var isComposing = !1;
    function getNativeBeforeInputChars(domEventName, nativeEvent) {
      switch (domEventName) {
        case "compositionend":
          return getDataFromCustomEvent(nativeEvent);
        case "keypress":
          return nativeEvent.which !== 32 ? null : (hasSpaceKeypress = !0, SPACEBAR_CHAR);
        case "textInput":
          return domEventName = nativeEvent.data, domEventName === SPACEBAR_CHAR && hasSpaceKeypress ? null : domEventName;
        default:
          return null;
      }
    }
    function getFallbackBeforeInputChars(domEventName, nativeEvent) {
      if (isComposing)
        return domEventName === "compositionend" || !canUseCompositionEvent && isFallbackCompositionEnd(domEventName, nativeEvent) ? (domEventName = getData(), fallbackText = startText = root = null, isComposing = !1, domEventName) : null;
      switch (domEventName) {
        case "paste":
          return null;
        case "keypress":
          if (!(nativeEvent.ctrlKey || nativeEvent.altKey || nativeEvent.metaKey) || nativeEvent.ctrlKey && nativeEvent.altKey) {
            if (nativeEvent.char && 1 < nativeEvent.char.length)
              return nativeEvent.char;
            if (nativeEvent.which) return String.fromCharCode(nativeEvent.which);
          }
          return null;
        case "compositionend":
          return useFallbackCompositionData && nativeEvent.locale !== "ko" ? null : nativeEvent.data;
        default:
          return null;
      }
    }
    var supportedInputTypes = {
      color: !0,
      date: !0,
      datetime: !0,
      "datetime-local": !0,
      email: !0,
      month: !0,
      number: !0,
      password: !0,
      range: !0,
      search: !0,
      tel: !0,
      text: !0,
      time: !0,
      url: !0,
      week: !0
    };
    function isTextInputElement(elem) {
      var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
      return nodeName === "input" ? !!supportedInputTypes[elem.type] : nodeName === "textarea";
    }
    function createAndAccumulateChangeEvent(dispatchQueue, inst, nativeEvent, target2) {
      restoreTarget ? restoreQueue ? restoreQueue.push(target2) : restoreQueue = [target2] : restoreTarget = target2, inst = accumulateTwoPhaseListeners(inst, "onChange"), 0 < inst.length && (nativeEvent = new SyntheticEvent(
        "onChange",
        "change",
        null,
        nativeEvent,
        target2
      ), dispatchQueue.push({ event: nativeEvent, listeners: inst }));
    }
    var activeElement$1 = null, activeElementInst$1 = null;
    function runEventInBatch(dispatchQueue) {
      processDispatchQueue(dispatchQueue, 0);
    }
    function getInstIfValueChanged(targetInst) {
      var targetNode = getNodeFromInstance(targetInst);
      if (updateValueIfChanged(targetNode)) return targetInst;
    }
    function getTargetInstForChangeEvent(domEventName, targetInst) {
      if (domEventName === "change") return targetInst;
    }
    var isInputEventSupported = !1;
    canUseDOM && (canUseDOM ? (isSupported$jscomp$inline_427 = "oninput" in document, isSupported$jscomp$inline_427 || (element$jscomp$inline_428 = document.createElement("div"), element$jscomp$inline_428.setAttribute("oninput", "return;"), isSupported$jscomp$inline_427 = typeof element$jscomp$inline_428.oninput == "function"), JSCompiler_inline_result$jscomp$286 = isSupported$jscomp$inline_427) : JSCompiler_inline_result$jscomp$286 = !1, isInputEventSupported = JSCompiler_inline_result$jscomp$286 && (!document.documentMode || 9 < document.documentMode));
    var JSCompiler_inline_result$jscomp$286, isSupported$jscomp$inline_427, element$jscomp$inline_428;
    function stopWatchingForValueChange() {
      activeElement$1 && (activeElement$1.detachEvent("onpropertychange", handlePropertyChange), activeElementInst$1 = activeElement$1 = null);
    }
    function handlePropertyChange(nativeEvent) {
      if (nativeEvent.propertyName === "value" && getInstIfValueChanged(activeElementInst$1)) {
        var dispatchQueue = [];
        createAndAccumulateChangeEvent(
          dispatchQueue,
          activeElementInst$1,
          nativeEvent,
          getEventTarget(nativeEvent)
        ), batchedUpdates$1(runEventInBatch, dispatchQueue);
      }
    }
    function handleEventsForInputEventPolyfill(domEventName, target2, targetInst) {
      domEventName === "focusin" ? (stopWatchingForValueChange(), activeElement$1 = target2, activeElementInst$1 = targetInst, activeElement$1.attachEvent("onpropertychange", handlePropertyChange)) : domEventName === "focusout" && stopWatchingForValueChange();
    }
    function getTargetInstForInputEventPolyfill(domEventName) {
      if (domEventName === "selectionchange" || domEventName === "keyup" || domEventName === "keydown")
        return getInstIfValueChanged(activeElementInst$1);
    }
    function getTargetInstForClickEvent(domEventName, targetInst) {
      if (domEventName === "click") return getInstIfValueChanged(targetInst);
    }
    function getTargetInstForInputOrChangeEvent(domEventName, targetInst) {
      if (domEventName === "input" || domEventName === "change")
        return getInstIfValueChanged(targetInst);
    }
    function is(x, y) {
      return x === y && (x !== 0 || 1 / x === 1 / y) || x !== x && y !== y;
    }
    var objectIs = typeof Object.is == "function" ? Object.is : is;
    function shallowEqual(objA, objB) {
      if (objectIs(objA, objB)) return !0;
      if (typeof objA != "object" || objA === null || typeof objB != "object" || objB === null)
        return !1;
      var keysA = Object.keys(objA), keysB = Object.keys(objB);
      if (keysA.length !== keysB.length) return !1;
      for (keysB = 0; keysB < keysA.length; keysB++) {
        var currentKey = keysA[keysB];
        if (!hasOwnProperty.call(objB, currentKey) || !objectIs(objA[currentKey], objB[currentKey]))
          return !1;
      }
      return !0;
    }
    function getLeafNode(node) {
      for (; node && node.firstChild; ) node = node.firstChild;
      return node;
    }
    function getNodeForCharacterOffset(root2, offset) {
      var node = getLeafNode(root2);
      root2 = 0;
      for (var nodeEnd; node; ) {
        if (node.nodeType === 3) {
          if (nodeEnd = root2 + node.textContent.length, root2 <= offset && nodeEnd >= offset)
            return { node, offset: offset - root2 };
          root2 = nodeEnd;
        }
        a: {
          for (; node; ) {
            if (node.nextSibling) {
              node = node.nextSibling;
              break a;
            }
            node = node.parentNode;
          }
          node = void 0;
        }
        node = getLeafNode(node);
      }
    }
    function containsNode(outerNode, innerNode) {
      return outerNode && innerNode ? outerNode === innerNode ? !0 : outerNode && outerNode.nodeType === 3 ? !1 : innerNode && innerNode.nodeType === 3 ? containsNode(outerNode, innerNode.parentNode) : "contains" in outerNode ? outerNode.contains(innerNode) : outerNode.compareDocumentPosition ? !!(outerNode.compareDocumentPosition(innerNode) & 16) : !1 : !1;
    }
    function getActiveElementDeep(containerInfo) {
      containerInfo = containerInfo != null && containerInfo.ownerDocument != null && containerInfo.ownerDocument.defaultView != null ? containerInfo.ownerDocument.defaultView : window;
      for (var element = getActiveElement(containerInfo.document); element instanceof containerInfo.HTMLIFrameElement; ) {
        try {
          var JSCompiler_inline_result = typeof element.contentWindow.location.href == "string";
        } catch {
          JSCompiler_inline_result = !1;
        }
        if (JSCompiler_inline_result) containerInfo = element.contentWindow;
        else break;
        element = getActiveElement(containerInfo.document);
      }
      return element;
    }
    function hasSelectionCapabilities(elem) {
      var nodeName = elem && elem.nodeName && elem.nodeName.toLowerCase();
      return nodeName && (nodeName === "input" && (elem.type === "text" || elem.type === "search" || elem.type === "tel" || elem.type === "url" || elem.type === "password") || nodeName === "textarea" || elem.contentEditable === "true");
    }
    var skipSelectionChangeEvent = canUseDOM && "documentMode" in document && 11 >= document.documentMode, activeElement = null, activeElementInst = null, lastSelection = null, mouseDown = !1;
    function constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget) {
      var doc = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget.document : nativeEventTarget.nodeType === 9 ? nativeEventTarget : nativeEventTarget.ownerDocument;
      mouseDown || activeElement == null || activeElement !== getActiveElement(doc) || (doc = activeElement, "selectionStart" in doc && hasSelectionCapabilities(doc) ? doc = { start: doc.selectionStart, end: doc.selectionEnd } : (doc = (doc.ownerDocument && doc.ownerDocument.defaultView || window).getSelection(), doc = {
        anchorNode: doc.anchorNode,
        anchorOffset: doc.anchorOffset,
        focusNode: doc.focusNode,
        focusOffset: doc.focusOffset
      }), lastSelection && shallowEqual(lastSelection, doc) || (lastSelection = doc, doc = accumulateTwoPhaseListeners(activeElementInst, "onSelect"), 0 < doc.length && (nativeEvent = new SyntheticEvent(
        "onSelect",
        "select",
        null,
        nativeEvent,
        nativeEventTarget
      ), dispatchQueue.push({ event: nativeEvent, listeners: doc }), nativeEvent.target = activeElement)));
    }
    function makePrefixMap(styleProp, eventName) {
      var prefixes = {};
      return prefixes[styleProp.toLowerCase()] = eventName.toLowerCase(), prefixes["Webkit" + styleProp] = "webkit" + eventName, prefixes["Moz" + styleProp] = "moz" + eventName, prefixes;
    }
    var vendorPrefixes = {
      animationend: makePrefixMap("Animation", "AnimationEnd"),
      animationiteration: makePrefixMap("Animation", "AnimationIteration"),
      animationstart: makePrefixMap("Animation", "AnimationStart"),
      transitionrun: makePrefixMap("Transition", "TransitionRun"),
      transitionstart: makePrefixMap("Transition", "TransitionStart"),
      transitioncancel: makePrefixMap("Transition", "TransitionCancel"),
      transitionend: makePrefixMap("Transition", "TransitionEnd")
    }, prefixedEventNames = {}, style = {};
    canUseDOM && (style = document.createElement("div").style, "AnimationEvent" in window || (delete vendorPrefixes.animationend.animation, delete vendorPrefixes.animationiteration.animation, delete vendorPrefixes.animationstart.animation), "TransitionEvent" in window || delete vendorPrefixes.transitionend.transition);
    function getVendorPrefixedEventName(eventName) {
      if (prefixedEventNames[eventName]) return prefixedEventNames[eventName];
      if (!vendorPrefixes[eventName]) return eventName;
      var prefixMap = vendorPrefixes[eventName], styleProp;
      for (styleProp in prefixMap)
        if (prefixMap.hasOwnProperty(styleProp) && styleProp in style)
          return prefixedEventNames[eventName] = prefixMap[styleProp];
      return eventName;
    }
    var ANIMATION_END = getVendorPrefixedEventName("animationend"), ANIMATION_ITERATION = getVendorPrefixedEventName("animationiteration"), ANIMATION_START = getVendorPrefixedEventName("animationstart"), TRANSITION_RUN = getVendorPrefixedEventName("transitionrun"), TRANSITION_START = getVendorPrefixedEventName("transitionstart"), TRANSITION_CANCEL = getVendorPrefixedEventName("transitioncancel"), TRANSITION_END = getVendorPrefixedEventName("transitionend"), topLevelEventsToReactNames = /* @__PURE__ */ new Map(), simpleEventPluginEvents = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " "
    );
    simpleEventPluginEvents.push("scrollEnd");
    function registerSimpleEvent(domEventName, reactName) {
      topLevelEventsToReactNames.set(domEventName, reactName), registerTwoPhaseEvent(reactName, [domEventName]);
    }
    var reportGlobalError = typeof reportError == "function" ? reportError : function(error) {
      if (typeof window == "object" && typeof window.ErrorEvent == "function") {
        var event = new window.ErrorEvent("error", {
          bubbles: !0,
          cancelable: !0,
          message: typeof error == "object" && error !== null && typeof error.message == "string" ? String(error.message) : String(error),
          error
        });
        if (!window.dispatchEvent(event)) return;
      } else if (typeof process == "object" && typeof process.emit == "function") {
        process.emit("uncaughtException", error);
        return;
      }
      console.error(error);
    }, concurrentQueues = [], concurrentQueuesIndex = 0, concurrentlyUpdatedLanes = 0;
    function finishQueueingConcurrentUpdates() {
      for (var endIndex = concurrentQueuesIndex, i = concurrentlyUpdatedLanes = concurrentQueuesIndex = 0; i < endIndex; ) {
        var fiber = concurrentQueues[i];
        concurrentQueues[i++] = null;
        var queue = concurrentQueues[i];
        concurrentQueues[i++] = null;
        var update = concurrentQueues[i];
        concurrentQueues[i++] = null;
        var lane = concurrentQueues[i];
        if (concurrentQueues[i++] = null, queue !== null && update !== null) {
          var pending2 = queue.pending;
          pending2 === null ? update.next = update : (update.next = pending2.next, pending2.next = update), queue.pending = update;
        }
        lane !== 0 && markUpdateLaneFromFiberToRoot(fiber, update, lane);
      }
    }
    function enqueueUpdate$1(fiber, queue, update, lane) {
      concurrentQueues[concurrentQueuesIndex++] = fiber, concurrentQueues[concurrentQueuesIndex++] = queue, concurrentQueues[concurrentQueuesIndex++] = update, concurrentQueues[concurrentQueuesIndex++] = lane, concurrentlyUpdatedLanes |= lane, fiber.lanes |= lane, fiber = fiber.alternate, fiber !== null && (fiber.lanes |= lane);
    }
    function enqueueConcurrentHookUpdate(fiber, queue, update, lane) {
      return enqueueUpdate$1(fiber, queue, update, lane), getRootForUpdatedFiber(fiber);
    }
    function enqueueConcurrentRenderForLane(fiber, lane) {
      return enqueueUpdate$1(fiber, null, null, lane), getRootForUpdatedFiber(fiber);
    }
    function markUpdateLaneFromFiberToRoot(sourceFiber, update, lane) {
      sourceFiber.lanes |= lane;
      var alternate = sourceFiber.alternate;
      alternate !== null && (alternate.lanes |= lane);
      for (var isHidden = !1, parent2 = sourceFiber.return; parent2 !== null; )
        parent2.childLanes |= lane, alternate = parent2.alternate, alternate !== null && (alternate.childLanes |= lane), parent2.tag === 22 && (sourceFiber = parent2.stateNode, sourceFiber === null || sourceFiber._visibility & 1 || (isHidden = !0)), sourceFiber = parent2, parent2 = parent2.return;
      return sourceFiber.tag === 3 ? (parent2 = sourceFiber.stateNode, isHidden && update !== null && (isHidden = 31 - clz32(lane), sourceFiber = parent2.hiddenUpdates, alternate = sourceFiber[isHidden], alternate === null ? sourceFiber[isHidden] = [update] : alternate.push(update), update.lane = lane | 536870912), parent2) : null;
    }
    function getRootForUpdatedFiber(sourceFiber) {
      if (50 < nestedUpdateCount)
        throw nestedUpdateCount = 0, rootWithNestedUpdates = null, Error(formatProdErrorMessage(185));
      for (var parent2 = sourceFiber.return; parent2 !== null; )
        sourceFiber = parent2, parent2 = sourceFiber.return;
      return sourceFiber.tag === 3 ? sourceFiber.stateNode : null;
    }
    var emptyContextObject = {};
    function FiberNode(tag, pendingProps, key, mode) {
      this.tag = tag, this.key = key, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = pendingProps, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = mode, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
    }
    function createFiberImplClass(tag, pendingProps, key, mode) {
      return new FiberNode(tag, pendingProps, key, mode);
    }
    function shouldConstruct(Component) {
      return Component = Component.prototype, !(!Component || !Component.isReactComponent);
    }
    function createWorkInProgress(current, pendingProps) {
      var workInProgress2 = current.alternate;
      return workInProgress2 === null ? (workInProgress2 = createFiberImplClass(
        current.tag,
        pendingProps,
        current.key,
        current.mode
      ), workInProgress2.elementType = current.elementType, workInProgress2.type = current.type, workInProgress2.stateNode = current.stateNode, workInProgress2.alternate = current, current.alternate = workInProgress2) : (workInProgress2.pendingProps = pendingProps, workInProgress2.type = current.type, workInProgress2.flags = 0, workInProgress2.subtreeFlags = 0, workInProgress2.deletions = null), workInProgress2.flags = current.flags & 65011712, workInProgress2.childLanes = current.childLanes, workInProgress2.lanes = current.lanes, workInProgress2.child = current.child, workInProgress2.memoizedProps = current.memoizedProps, workInProgress2.memoizedState = current.memoizedState, workInProgress2.updateQueue = current.updateQueue, pendingProps = current.dependencies, workInProgress2.dependencies = pendingProps === null ? null : { lanes: pendingProps.lanes, firstContext: pendingProps.firstContext }, workInProgress2.sibling = current.sibling, workInProgress2.index = current.index, workInProgress2.ref = current.ref, workInProgress2.refCleanup = current.refCleanup, workInProgress2;
    }
    function resetWorkInProgress(workInProgress2, renderLanes2) {
      workInProgress2.flags &= 65011714;
      var current = workInProgress2.alternate;
      return current === null ? (workInProgress2.childLanes = 0, workInProgress2.lanes = renderLanes2, workInProgress2.child = null, workInProgress2.subtreeFlags = 0, workInProgress2.memoizedProps = null, workInProgress2.memoizedState = null, workInProgress2.updateQueue = null, workInProgress2.dependencies = null, workInProgress2.stateNode = null) : (workInProgress2.childLanes = current.childLanes, workInProgress2.lanes = current.lanes, workInProgress2.child = current.child, workInProgress2.subtreeFlags = 0, workInProgress2.deletions = null, workInProgress2.memoizedProps = current.memoizedProps, workInProgress2.memoizedState = current.memoizedState, workInProgress2.updateQueue = current.updateQueue, workInProgress2.type = current.type, renderLanes2 = current.dependencies, workInProgress2.dependencies = renderLanes2 === null ? null : {
        lanes: renderLanes2.lanes,
        firstContext: renderLanes2.firstContext
      }), workInProgress2;
    }
    function createFiberFromTypeAndProps(type, key, pendingProps, owner, mode, lanes) {
      var fiberTag = 0;
      if (owner = type, typeof type == "function") shouldConstruct(type) && (fiberTag = 1);
      else if (typeof type == "string")
        fiberTag = isHostHoistableType(
          type,
          pendingProps,
          contextStackCursor.current
        ) ? 26 : type === "html" || type === "head" || type === "body" ? 27 : 5;
      else
        a: switch (type) {
          case REACT_ACTIVITY_TYPE:
            return type = createFiberImplClass(31, pendingProps, key, mode), type.elementType = REACT_ACTIVITY_TYPE, type.lanes = lanes, type;
          case REACT_FRAGMENT_TYPE:
            return createFiberFromFragment(pendingProps.children, mode, lanes, key);
          case REACT_STRICT_MODE_TYPE:
            fiberTag = 8, mode |= 24;
            break;
          case REACT_PROFILER_TYPE:
            return type = createFiberImplClass(12, pendingProps, key, mode | 2), type.elementType = REACT_PROFILER_TYPE, type.lanes = lanes, type;
          case REACT_SUSPENSE_TYPE:
            return type = createFiberImplClass(13, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_TYPE, type.lanes = lanes, type;
          case REACT_SUSPENSE_LIST_TYPE:
            return type = createFiberImplClass(19, pendingProps, key, mode), type.elementType = REACT_SUSPENSE_LIST_TYPE, type.lanes = lanes, type;
          default:
            if (typeof type == "object" && type !== null)
              switch (type.$$typeof) {
                case REACT_CONTEXT_TYPE:
                  fiberTag = 10;
                  break a;
                case REACT_CONSUMER_TYPE:
                  fiberTag = 9;
                  break a;
                case REACT_FORWARD_REF_TYPE:
                  fiberTag = 11;
                  break a;
                case REACT_MEMO_TYPE:
                  fiberTag = 14;
                  break a;
                case REACT_LAZY_TYPE:
                  fiberTag = 16, owner = null;
                  break a;
              }
            fiberTag = 29, pendingProps = Error(
              formatProdErrorMessage(130, type === null ? "null" : typeof type, "")
            ), owner = null;
        }
      return key = createFiberImplClass(fiberTag, pendingProps, key, mode), key.elementType = type, key.type = owner, key.lanes = lanes, key;
    }
    function createFiberFromFragment(elements, mode, lanes, key) {
      return elements = createFiberImplClass(7, elements, key, mode), elements.lanes = lanes, elements;
    }
    function createFiberFromText(content, mode, lanes) {
      return content = createFiberImplClass(6, content, null, mode), content.lanes = lanes, content;
    }
    function createFiberFromDehydratedFragment(dehydratedNode) {
      var fiber = createFiberImplClass(18, null, null, 0);
      return fiber.stateNode = dehydratedNode, fiber;
    }
    function createFiberFromPortal(portal, mode, lanes) {
      return mode = createFiberImplClass(
        4,
        portal.children !== null ? portal.children : [],
        portal.key,
        mode
      ), mode.lanes = lanes, mode.stateNode = {
        containerInfo: portal.containerInfo,
        pendingChildren: null,
        implementation: portal.implementation
      }, mode;
    }
    var CapturedStacks = /* @__PURE__ */ new WeakMap();
    function createCapturedValueAtFiber(value, source) {
      if (typeof value == "object" && value !== null) {
        var existing = CapturedStacks.get(value);
        return existing !== void 0 ? existing : (source = {
          value,
          source,
          stack: getStackByFiberInDevAndProd(source)
        }, CapturedStacks.set(value, source), source);
      }
      return {
        value,
        source,
        stack: getStackByFiberInDevAndProd(source)
      };
    }
    var forkStack = [], forkStackIndex = 0, treeForkProvider = null, treeForkCount = 0, idStack = [], idStackIndex = 0, treeContextProvider = null, treeContextId = 1, treeContextOverflow = "";
    function pushTreeFork(workInProgress2, totalChildren) {
      forkStack[forkStackIndex++] = treeForkCount, forkStack[forkStackIndex++] = treeForkProvider, treeForkProvider = workInProgress2, treeForkCount = totalChildren;
    }
    function pushTreeId(workInProgress2, totalChildren, index2) {
      idStack[idStackIndex++] = treeContextId, idStack[idStackIndex++] = treeContextOverflow, idStack[idStackIndex++] = treeContextProvider, treeContextProvider = workInProgress2;
      var baseIdWithLeadingBit = treeContextId;
      workInProgress2 = treeContextOverflow;
      var baseLength = 32 - clz32(baseIdWithLeadingBit) - 1;
      baseIdWithLeadingBit &= ~(1 << baseLength), index2 += 1;
      var length = 32 - clz32(totalChildren) + baseLength;
      if (30 < length) {
        var numberOfOverflowBits = baseLength - baseLength % 5;
        length = (baseIdWithLeadingBit & (1 << numberOfOverflowBits) - 1).toString(32), baseIdWithLeadingBit >>= numberOfOverflowBits, baseLength -= numberOfOverflowBits, treeContextId = 1 << 32 - clz32(totalChildren) + baseLength | index2 << baseLength | baseIdWithLeadingBit, treeContextOverflow = length + workInProgress2;
      } else
        treeContextId = 1 << length | index2 << baseLength | baseIdWithLeadingBit, treeContextOverflow = workInProgress2;
    }
    function pushMaterializedTreeId(workInProgress2) {
      workInProgress2.return !== null && (pushTreeFork(workInProgress2, 1), pushTreeId(workInProgress2, 1, 0));
    }
    function popTreeContext(workInProgress2) {
      for (; workInProgress2 === treeForkProvider; )
        treeForkProvider = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null, treeForkCount = forkStack[--forkStackIndex], forkStack[forkStackIndex] = null;
      for (; workInProgress2 === treeContextProvider; )
        treeContextProvider = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextOverflow = idStack[--idStackIndex], idStack[idStackIndex] = null, treeContextId = idStack[--idStackIndex], idStack[idStackIndex] = null;
    }
    function restoreSuspendedTreeContext(workInProgress2, suspendedContext) {
      idStack[idStackIndex++] = treeContextId, idStack[idStackIndex++] = treeContextOverflow, idStack[idStackIndex++] = treeContextProvider, treeContextId = suspendedContext.id, treeContextOverflow = suspendedContext.overflow, treeContextProvider = workInProgress2;
    }
    var hydrationParentFiber = null, nextHydratableInstance = null, isHydrating = !1, hydrationErrors = null, rootOrSingletonContext = !1, HydrationMismatchException = Error(formatProdErrorMessage(519));
    function throwOnHydrationMismatch(fiber) {
      var error = Error(
        formatProdErrorMessage(
          418,
          1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
          ""
        )
      );
      throw queueHydrationError(createCapturedValueAtFiber(error, fiber)), HydrationMismatchException;
    }
    function prepareToHydrateHostInstance(fiber) {
      var instance = fiber.stateNode, type = fiber.type, props = fiber.memoizedProps;
      switch (instance[internalInstanceKey] = fiber, instance[internalPropsKey] = props, type) {
        case "dialog":
          listenToNonDelegatedEvent("cancel", instance), listenToNonDelegatedEvent("close", instance);
          break;
        case "iframe":
        case "object":
        case "embed":
          listenToNonDelegatedEvent("load", instance);
          break;
        case "video":
        case "audio":
          for (type = 0; type < mediaEventTypes.length; type++)
            listenToNonDelegatedEvent(mediaEventTypes[type], instance);
          break;
        case "source":
          listenToNonDelegatedEvent("error", instance);
          break;
        case "img":
        case "image":
        case "link":
          listenToNonDelegatedEvent("error", instance), listenToNonDelegatedEvent("load", instance);
          break;
        case "details":
          listenToNonDelegatedEvent("toggle", instance);
          break;
        case "input":
          listenToNonDelegatedEvent("invalid", instance), initInput(
            instance,
            props.value,
            props.defaultValue,
            props.checked,
            props.defaultChecked,
            props.type,
            props.name,
            !0
          );
          break;
        case "select":
          listenToNonDelegatedEvent("invalid", instance);
          break;
        case "textarea":
          listenToNonDelegatedEvent("invalid", instance), initTextarea(instance, props.value, props.defaultValue, props.children);
      }
      type = props.children, typeof type != "string" && typeof type != "number" && typeof type != "bigint" || instance.textContent === "" + type || props.suppressHydrationWarning === !0 || checkForUnmatchedText(instance.textContent, type) ? (props.popover != null && (listenToNonDelegatedEvent("beforetoggle", instance), listenToNonDelegatedEvent("toggle", instance)), props.onScroll != null && listenToNonDelegatedEvent("scroll", instance), props.onScrollEnd != null && listenToNonDelegatedEvent("scrollend", instance), props.onClick != null && (instance.onclick = noop$1), instance = !0) : instance = !1, instance || throwOnHydrationMismatch(fiber, !0);
    }
    function popToNextHostParent(fiber) {
      for (hydrationParentFiber = fiber.return; hydrationParentFiber; )
        switch (hydrationParentFiber.tag) {
          case 5:
          case 31:
          case 13:
            rootOrSingletonContext = !1;
            return;
          case 27:
          case 3:
            rootOrSingletonContext = !0;
            return;
          default:
            hydrationParentFiber = hydrationParentFiber.return;
        }
    }
    function popHydrationState(fiber) {
      if (fiber !== hydrationParentFiber) return !1;
      if (!isHydrating) return popToNextHostParent(fiber), isHydrating = !0, !1;
      var tag = fiber.tag, JSCompiler_temp;
      if ((JSCompiler_temp = tag !== 3 && tag !== 27) && ((JSCompiler_temp = tag === 5) && (JSCompiler_temp = fiber.type, JSCompiler_temp = !(JSCompiler_temp !== "form" && JSCompiler_temp !== "button") || shouldSetTextContent(fiber.type, fiber.memoizedProps)), JSCompiler_temp = !JSCompiler_temp), JSCompiler_temp && nextHydratableInstance && throwOnHydrationMismatch(fiber), popToNextHostParent(fiber), tag === 13) {
        if (fiber = fiber.memoizedState, fiber = fiber !== null ? fiber.dehydrated : null, !fiber) throw Error(formatProdErrorMessage(317));
        nextHydratableInstance = getNextHydratableInstanceAfterHydrationBoundary(fiber);
      } else if (tag === 31) {
        if (fiber = fiber.memoizedState, fiber = fiber !== null ? fiber.dehydrated : null, !fiber) throw Error(formatProdErrorMessage(317));
        nextHydratableInstance = getNextHydratableInstanceAfterHydrationBoundary(fiber);
      } else
        tag === 27 ? (tag = nextHydratableInstance, isSingletonScope(fiber.type) ? (fiber = previousHydratableOnEnteringScopedSingleton, previousHydratableOnEnteringScopedSingleton = null, nextHydratableInstance = fiber) : nextHydratableInstance = tag) : nextHydratableInstance = hydrationParentFiber ? getNextHydratable(fiber.stateNode.nextSibling) : null;
      return !0;
    }
    function resetHydrationState() {
      nextHydratableInstance = hydrationParentFiber = null, isHydrating = !1;
    }
    function upgradeHydrationErrorsToRecoverable() {
      var queuedErrors = hydrationErrors;
      return queuedErrors !== null && (workInProgressRootRecoverableErrors === null ? workInProgressRootRecoverableErrors = queuedErrors : workInProgressRootRecoverableErrors.push.apply(
        workInProgressRootRecoverableErrors,
        queuedErrors
      ), hydrationErrors = null), queuedErrors;
    }
    function queueHydrationError(error) {
      hydrationErrors === null ? hydrationErrors = [error] : hydrationErrors.push(error);
    }
    var valueCursor = createCursor(null), currentlyRenderingFiber$1 = null, lastContextDependency = null;
    function pushProvider(providerFiber, context, nextValue) {
      push(valueCursor, context._currentValue), context._currentValue = nextValue;
    }
    function popProvider(context) {
      context._currentValue = valueCursor.current, pop(valueCursor);
    }
    function scheduleContextWorkOnParentPath(parent2, renderLanes2, propagationRoot) {
      for (; parent2 !== null; ) {
        var alternate = parent2.alternate;
        if ((parent2.childLanes & renderLanes2) !== renderLanes2 ? (parent2.childLanes |= renderLanes2, alternate !== null && (alternate.childLanes |= renderLanes2)) : alternate !== null && (alternate.childLanes & renderLanes2) !== renderLanes2 && (alternate.childLanes |= renderLanes2), parent2 === propagationRoot) break;
        parent2 = parent2.return;
      }
    }
    function propagateContextChanges(workInProgress2, contexts, renderLanes2, forcePropagateEntireTree) {
      var fiber = workInProgress2.child;
      for (fiber !== null && (fiber.return = workInProgress2); fiber !== null; ) {
        var list = fiber.dependencies;
        if (list !== null) {
          var nextFiber = fiber.child;
          list = list.firstContext;
          a: for (; list !== null; ) {
            var dependency = list;
            list = fiber;
            for (var i = 0; i < contexts.length; i++)
              if (dependency.context === contexts[i]) {
                list.lanes |= renderLanes2, dependency = list.alternate, dependency !== null && (dependency.lanes |= renderLanes2), scheduleContextWorkOnParentPath(
                  list.return,
                  renderLanes2,
                  workInProgress2
                ), forcePropagateEntireTree || (nextFiber = null);
                break a;
              }
            list = dependency.next;
          }
        } else if (fiber.tag === 18) {
          if (nextFiber = fiber.return, nextFiber === null) throw Error(formatProdErrorMessage(341));
          nextFiber.lanes |= renderLanes2, list = nextFiber.alternate, list !== null && (list.lanes |= renderLanes2), scheduleContextWorkOnParentPath(nextFiber, renderLanes2, workInProgress2), nextFiber = null;
        } else nextFiber = fiber.child;
        if (nextFiber !== null) nextFiber.return = fiber;
        else
          for (nextFiber = fiber; nextFiber !== null; ) {
            if (nextFiber === workInProgress2) {
              nextFiber = null;
              break;
            }
            if (fiber = nextFiber.sibling, fiber !== null) {
              fiber.return = nextFiber.return, nextFiber = fiber;
              break;
            }
            nextFiber = nextFiber.return;
          }
        fiber = nextFiber;
      }
    }
    function propagateParentContextChanges(current, workInProgress2, renderLanes2, forcePropagateEntireTree) {
      current = null;
      for (var parent2 = workInProgress2, isInsidePropagationBailout = !1; parent2 !== null; ) {
        if (!isInsidePropagationBailout) {
          if ((parent2.flags & 524288) !== 0) isInsidePropagationBailout = !0;
          else if ((parent2.flags & 262144) !== 0) break;
        }
        if (parent2.tag === 10) {
          var currentParent = parent2.alternate;
          if (currentParent === null) throw Error(formatProdErrorMessage(387));
          if (currentParent = currentParent.memoizedProps, currentParent !== null) {
            var context = parent2.type;
            objectIs(parent2.pendingProps.value, currentParent.value) || (current !== null ? current.push(context) : current = [context]);
          }
        } else if (parent2 === hostTransitionProviderCursor.current) {
          if (currentParent = parent2.alternate, currentParent === null) throw Error(formatProdErrorMessage(387));
          currentParent.memoizedState.memoizedState !== parent2.memoizedState.memoizedState && (current !== null ? current.push(HostTransitionContext) : current = [HostTransitionContext]);
        }
        parent2 = parent2.return;
      }
      current !== null && propagateContextChanges(
        workInProgress2,
        current,
        renderLanes2,
        forcePropagateEntireTree
      ), workInProgress2.flags |= 262144;
    }
    function checkIfContextChanged(currentDependencies) {
      for (currentDependencies = currentDependencies.firstContext; currentDependencies !== null; ) {
        if (!objectIs(
          currentDependencies.context._currentValue,
          currentDependencies.memoizedValue
        ))
          return !0;
        currentDependencies = currentDependencies.next;
      }
      return !1;
    }
    function prepareToReadContext(workInProgress2) {
      currentlyRenderingFiber$1 = workInProgress2, lastContextDependency = null, workInProgress2 = workInProgress2.dependencies, workInProgress2 !== null && (workInProgress2.firstContext = null);
    }
    function readContext(context) {
      return readContextForConsumer(currentlyRenderingFiber$1, context);
    }
    function readContextDuringReconciliation(consumer, context) {
      return currentlyRenderingFiber$1 === null && prepareToReadContext(consumer), readContextForConsumer(consumer, context);
    }
    function readContextForConsumer(consumer, context) {
      var value = context._currentValue;
      if (context = { context, memoizedValue: value, next: null }, lastContextDependency === null) {
        if (consumer === null) throw Error(formatProdErrorMessage(308));
        lastContextDependency = context, consumer.dependencies = { lanes: 0, firstContext: context }, consumer.flags |= 524288;
      } else lastContextDependency = lastContextDependency.next = context;
      return value;
    }
    var AbortControllerLocal = typeof AbortController < "u" ? AbortController : function() {
      var listeners3 = [], signal = this.signal = {
        aborted: !1,
        addEventListener: function(type, listener) {
          listeners3.push(listener);
        }
      };
      this.abort = function() {
        signal.aborted = !0, listeners3.forEach(function(listener) {
          return listener();
        });
      };
    }, scheduleCallback$2 = Scheduler.unstable_scheduleCallback, NormalPriority = Scheduler.unstable_NormalPriority, CacheContext = {
      $$typeof: REACT_CONTEXT_TYPE,
      Consumer: null,
      Provider: null,
      _currentValue: null,
      _currentValue2: null,
      _threadCount: 0
    };
    function createCache() {
      return {
        controller: new AbortControllerLocal(),
        data: /* @__PURE__ */ new Map(),
        refCount: 0
      };
    }
    function releaseCache(cache) {
      cache.refCount--, cache.refCount === 0 && scheduleCallback$2(NormalPriority, function() {
        cache.controller.abort();
      });
    }
    var currentEntangledListeners = null, currentEntangledPendingCount = 0, currentEntangledLane = 0, currentEntangledActionThenable = null;
    function entangleAsyncAction(transition, thenable) {
      if (currentEntangledListeners === null) {
        var entangledListeners = currentEntangledListeners = [];
        currentEntangledPendingCount = 0, currentEntangledLane = requestTransitionLane(), currentEntangledActionThenable = {
          status: "pending",
          value: void 0,
          then: function(resolve) {
            entangledListeners.push(resolve);
          }
        };
      }
      return currentEntangledPendingCount++, thenable.then(pingEngtangledActionScope, pingEngtangledActionScope), thenable;
    }
    function pingEngtangledActionScope() {
      if (--currentEntangledPendingCount === 0 && currentEntangledListeners !== null) {
        currentEntangledActionThenable !== null && (currentEntangledActionThenable.status = "fulfilled");
        var listeners3 = currentEntangledListeners;
        currentEntangledListeners = null, currentEntangledLane = 0, currentEntangledActionThenable = null;
        for (var i = 0; i < listeners3.length; i++) (0, listeners3[i])();
      }
    }
    function chainThenableValue(thenable, result) {
      var listeners3 = [], thenableWithOverride = {
        status: "pending",
        value: null,
        reason: null,
        then: function(resolve) {
          listeners3.push(resolve);
        }
      };
      return thenable.then(
        function() {
          thenableWithOverride.status = "fulfilled", thenableWithOverride.value = result;
          for (var i = 0; i < listeners3.length; i++) (0, listeners3[i])(result);
        },
        function(error) {
          for (thenableWithOverride.status = "rejected", thenableWithOverride.reason = error, error = 0; error < listeners3.length; error++)
            (0, listeners3[error])(void 0);
        }
      ), thenableWithOverride;
    }
    var prevOnStartTransitionFinish = ReactSharedInternals.S;
    ReactSharedInternals.S = function(transition, returnValue) {
      globalMostRecentTransitionTime = now(), typeof returnValue == "object" && returnValue !== null && typeof returnValue.then == "function" && entangleAsyncAction(transition, returnValue), prevOnStartTransitionFinish !== null && prevOnStartTransitionFinish(transition, returnValue);
    };
    var resumedCache = createCursor(null);
    function peekCacheFromPool() {
      var cacheResumedFromPreviousRender = resumedCache.current;
      return cacheResumedFromPreviousRender !== null ? cacheResumedFromPreviousRender : workInProgressRoot.pooledCache;
    }
    function pushTransition(offscreenWorkInProgress, prevCachePool) {
      prevCachePool === null ? push(resumedCache, resumedCache.current) : push(resumedCache, prevCachePool.pool);
    }
    function getSuspendedCache() {
      var cacheFromPool = peekCacheFromPool();
      return cacheFromPool === null ? null : { parent: CacheContext._currentValue, pool: cacheFromPool };
    }
    var SuspenseException = Error(formatProdErrorMessage(460)), SuspenseyCommitException = Error(formatProdErrorMessage(474)), SuspenseActionException = Error(formatProdErrorMessage(542)), noopSuspenseyCommitThenable = { then: function() {
    } };
    function isThenableResolved(thenable) {
      return thenable = thenable.status, thenable === "fulfilled" || thenable === "rejected";
    }
    function trackUsedThenable(thenableState2, thenable, index2) {
      switch (index2 = thenableState2[index2], index2 === void 0 ? thenableState2.push(thenable) : index2 !== thenable && (thenable.then(noop$1, noop$1), thenable = index2), thenable.status) {
        case "fulfilled":
          return thenable.value;
        case "rejected":
          throw thenableState2 = thenable.reason, checkIfUseWrappedInAsyncCatch(thenableState2), thenableState2;
        default:
          if (typeof thenable.status == "string") thenable.then(noop$1, noop$1);
          else {
            if (thenableState2 = workInProgressRoot, thenableState2 !== null && 100 < thenableState2.shellSuspendCounter)
              throw Error(formatProdErrorMessage(482));
            thenableState2 = thenable, thenableState2.status = "pending", thenableState2.then(
              function(fulfilledValue) {
                if (thenable.status === "pending") {
                  var fulfilledThenable = thenable;
                  fulfilledThenable.status = "fulfilled", fulfilledThenable.value = fulfilledValue;
                }
              },
              function(error) {
                if (thenable.status === "pending") {
                  var rejectedThenable = thenable;
                  rejectedThenable.status = "rejected", rejectedThenable.reason = error;
                }
              }
            );
          }
          switch (thenable.status) {
            case "fulfilled":
              return thenable.value;
            case "rejected":
              throw thenableState2 = thenable.reason, checkIfUseWrappedInAsyncCatch(thenableState2), thenableState2;
          }
          throw suspendedThenable = thenable, SuspenseException;
      }
    }
    function resolveLazy(lazyType) {
      try {
        var init = lazyType._init;
        return init(lazyType._payload);
      } catch (x) {
        throw x !== null && typeof x == "object" && typeof x.then == "function" ? (suspendedThenable = x, SuspenseException) : x;
      }
    }
    var suspendedThenable = null;
    function getSuspendedThenable() {
      if (suspendedThenable === null) throw Error(formatProdErrorMessage(459));
      var thenable = suspendedThenable;
      return suspendedThenable = null, thenable;
    }
    function checkIfUseWrappedInAsyncCatch(rejectedReason) {
      if (rejectedReason === SuspenseException || rejectedReason === SuspenseActionException)
        throw Error(formatProdErrorMessage(483));
    }
    var thenableState$1 = null, thenableIndexCounter$1 = 0;
    function unwrapThenable(thenable) {
      var index2 = thenableIndexCounter$1;
      return thenableIndexCounter$1 += 1, thenableState$1 === null && (thenableState$1 = []), trackUsedThenable(thenableState$1, thenable, index2);
    }
    function coerceRef(workInProgress2, element) {
      element = element.props.ref, workInProgress2.ref = element !== void 0 ? element : null;
    }
    function throwOnInvalidObjectTypeImpl(returnFiber, newChild) {
      throw newChild.$$typeof === REACT_LEGACY_ELEMENT_TYPE ? Error(formatProdErrorMessage(525)) : (returnFiber = Object.prototype.toString.call(newChild), Error(
        formatProdErrorMessage(
          31,
          returnFiber === "[object Object]" ? "object with keys {" + Object.keys(newChild).join(", ") + "}" : returnFiber
        )
      ));
    }
    function createChildReconciler(shouldTrackSideEffects) {
      function deleteChild(returnFiber, childToDelete) {
        if (shouldTrackSideEffects) {
          var deletions = returnFiber.deletions;
          deletions === null ? (returnFiber.deletions = [childToDelete], returnFiber.flags |= 16) : deletions.push(childToDelete);
        }
      }
      function deleteRemainingChildren(returnFiber, currentFirstChild) {
        if (!shouldTrackSideEffects) return null;
        for (; currentFirstChild !== null; )
          deleteChild(returnFiber, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
        return null;
      }
      function mapRemainingChildren(currentFirstChild) {
        for (var existingChildren = /* @__PURE__ */ new Map(); currentFirstChild !== null; )
          currentFirstChild.key !== null ? existingChildren.set(currentFirstChild.key, currentFirstChild) : existingChildren.set(currentFirstChild.index, currentFirstChild), currentFirstChild = currentFirstChild.sibling;
        return existingChildren;
      }
      function useFiber(fiber, pendingProps) {
        return fiber = createWorkInProgress(fiber, pendingProps), fiber.index = 0, fiber.sibling = null, fiber;
      }
      function placeChild(newFiber, lastPlacedIndex, newIndex) {
        return newFiber.index = newIndex, shouldTrackSideEffects ? (newIndex = newFiber.alternate, newIndex !== null ? (newIndex = newIndex.index, newIndex < lastPlacedIndex ? (newFiber.flags |= 67108866, lastPlacedIndex) : newIndex) : (newFiber.flags |= 67108866, lastPlacedIndex)) : (newFiber.flags |= 1048576, lastPlacedIndex);
      }
      function placeSingleChild(newFiber) {
        return shouldTrackSideEffects && newFiber.alternate === null && (newFiber.flags |= 67108866), newFiber;
      }
      function updateTextNode(returnFiber, current, textContent, lanes) {
        return current === null || current.tag !== 6 ? (current = createFiberFromText(textContent, returnFiber.mode, lanes), current.return = returnFiber, current) : (current = useFiber(current, textContent), current.return = returnFiber, current);
      }
      function updateElement(returnFiber, current, element, lanes) {
        var elementType = element.type;
        return elementType === REACT_FRAGMENT_TYPE ? updateFragment(
          returnFiber,
          current,
          element.props.children,
          lanes,
          element.key
        ) : current !== null && (current.elementType === elementType || typeof elementType == "object" && elementType !== null && elementType.$$typeof === REACT_LAZY_TYPE && resolveLazy(elementType) === current.type) ? (current = useFiber(current, element.props), coerceRef(current, element), current.return = returnFiber, current) : (current = createFiberFromTypeAndProps(
          element.type,
          element.key,
          element.props,
          null,
          returnFiber.mode,
          lanes
        ), coerceRef(current, element), current.return = returnFiber, current);
      }
      function updatePortal(returnFiber, current, portal, lanes) {
        return current === null || current.tag !== 4 || current.stateNode.containerInfo !== portal.containerInfo || current.stateNode.implementation !== portal.implementation ? (current = createFiberFromPortal(portal, returnFiber.mode, lanes), current.return = returnFiber, current) : (current = useFiber(current, portal.children || []), current.return = returnFiber, current);
      }
      function updateFragment(returnFiber, current, fragment, lanes, key) {
        return current === null || current.tag !== 7 ? (current = createFiberFromFragment(
          fragment,
          returnFiber.mode,
          lanes,
          key
        ), current.return = returnFiber, current) : (current = useFiber(current, fragment), current.return = returnFiber, current);
      }
      function createChild(returnFiber, newChild, lanes) {
        if (typeof newChild == "string" && newChild !== "" || typeof newChild == "number" || typeof newChild == "bigint")
          return newChild = createFiberFromText(
            "" + newChild,
            returnFiber.mode,
            lanes
          ), newChild.return = returnFiber, newChild;
        if (typeof newChild == "object" && newChild !== null) {
          switch (newChild.$$typeof) {
            case REACT_ELEMENT_TYPE:
              return lanes = createFiberFromTypeAndProps(
                newChild.type,
                newChild.key,
                newChild.props,
                null,
                returnFiber.mode,
                lanes
              ), coerceRef(lanes, newChild), lanes.return = returnFiber, lanes;
            case REACT_PORTAL_TYPE:
              return newChild = createFiberFromPortal(
                newChild,
                returnFiber.mode,
                lanes
              ), newChild.return = returnFiber, newChild;
            case REACT_LAZY_TYPE:
              return newChild = resolveLazy(newChild), createChild(returnFiber, newChild, lanes);
          }
          if (isArrayImpl(newChild) || getIteratorFn(newChild))
            return newChild = createFiberFromFragment(
              newChild,
              returnFiber.mode,
              lanes,
              null
            ), newChild.return = returnFiber, newChild;
          if (typeof newChild.then == "function")
            return createChild(returnFiber, unwrapThenable(newChild), lanes);
          if (newChild.$$typeof === REACT_CONTEXT_TYPE)
            return createChild(
              returnFiber,
              readContextDuringReconciliation(returnFiber, newChild),
              lanes
            );
          throwOnInvalidObjectTypeImpl(returnFiber, newChild);
        }
        return null;
      }
      function updateSlot(returnFiber, oldFiber, newChild, lanes) {
        var key = oldFiber !== null ? oldFiber.key : null;
        if (typeof newChild == "string" && newChild !== "" || typeof newChild == "number" || typeof newChild == "bigint")
          return key !== null ? null : updateTextNode(returnFiber, oldFiber, "" + newChild, lanes);
        if (typeof newChild == "object" && newChild !== null) {
          switch (newChild.$$typeof) {
            case REACT_ELEMENT_TYPE:
              return newChild.key === key ? updateElement(returnFiber, oldFiber, newChild, lanes) : null;
            case REACT_PORTAL_TYPE:
              return newChild.key === key ? updatePortal(returnFiber, oldFiber, newChild, lanes) : null;
            case REACT_LAZY_TYPE:
              return newChild = resolveLazy(newChild), updateSlot(returnFiber, oldFiber, newChild, lanes);
          }
          if (isArrayImpl(newChild) || getIteratorFn(newChild))
            return key !== null ? null : updateFragment(returnFiber, oldFiber, newChild, lanes, null);
          if (typeof newChild.then == "function")
            return updateSlot(
              returnFiber,
              oldFiber,
              unwrapThenable(newChild),
              lanes
            );
          if (newChild.$$typeof === REACT_CONTEXT_TYPE)
            return updateSlot(
              returnFiber,
              oldFiber,
              readContextDuringReconciliation(returnFiber, newChild),
              lanes
            );
          throwOnInvalidObjectTypeImpl(returnFiber, newChild);
        }
        return null;
      }
      function updateFromMap(existingChildren, returnFiber, newIdx, newChild, lanes) {
        if (typeof newChild == "string" && newChild !== "" || typeof newChild == "number" || typeof newChild == "bigint")
          return existingChildren = existingChildren.get(newIdx) || null, updateTextNode(returnFiber, existingChildren, "" + newChild, lanes);
        if (typeof newChild == "object" && newChild !== null) {
          switch (newChild.$$typeof) {
            case REACT_ELEMENT_TYPE:
              return existingChildren = existingChildren.get(
                newChild.key === null ? newIdx : newChild.key
              ) || null, updateElement(returnFiber, existingChildren, newChild, lanes);
            case REACT_PORTAL_TYPE:
              return existingChildren = existingChildren.get(
                newChild.key === null ? newIdx : newChild.key
              ) || null, updatePortal(returnFiber, existingChildren, newChild, lanes);
            case REACT_LAZY_TYPE:
              return newChild = resolveLazy(newChild), updateFromMap(
                existingChildren,
                returnFiber,
                newIdx,
                newChild,
                lanes
              );
          }
          if (isArrayImpl(newChild) || getIteratorFn(newChild))
            return existingChildren = existingChildren.get(newIdx) || null, updateFragment(returnFiber, existingChildren, newChild, lanes, null);
          if (typeof newChild.then == "function")
            return updateFromMap(
              existingChildren,
              returnFiber,
              newIdx,
              unwrapThenable(newChild),
              lanes
            );
          if (newChild.$$typeof === REACT_CONTEXT_TYPE)
            return updateFromMap(
              existingChildren,
              returnFiber,
              newIdx,
              readContextDuringReconciliation(returnFiber, newChild),
              lanes
            );
          throwOnInvalidObjectTypeImpl(returnFiber, newChild);
        }
        return null;
      }
      function reconcileChildrenArray(returnFiber, currentFirstChild, newChildren, lanes) {
        for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null; oldFiber !== null && newIdx < newChildren.length; newIdx++) {
          oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
          var newFiber = updateSlot(
            returnFiber,
            oldFiber,
            newChildren[newIdx],
            lanes
          );
          if (newFiber === null) {
            oldFiber === null && (oldFiber = nextOldFiber);
            break;
          }
          shouldTrackSideEffects && oldFiber && newFiber.alternate === null && deleteChild(returnFiber, oldFiber), currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx), previousNewFiber === null ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber, previousNewFiber = newFiber, oldFiber = nextOldFiber;
        }
        if (newIdx === newChildren.length)
          return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
        if (oldFiber === null) {
          for (; newIdx < newChildren.length; newIdx++)
            oldFiber = createChild(returnFiber, newChildren[newIdx], lanes), oldFiber !== null && (currentFirstChild = placeChild(
              oldFiber,
              currentFirstChild,
              newIdx
            ), previousNewFiber === null ? resultingFirstChild = oldFiber : previousNewFiber.sibling = oldFiber, previousNewFiber = oldFiber);
          return isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
        }
        for (oldFiber = mapRemainingChildren(oldFiber); newIdx < newChildren.length; newIdx++)
          nextOldFiber = updateFromMap(
            oldFiber,
            returnFiber,
            newIdx,
            newChildren[newIdx],
            lanes
          ), nextOldFiber !== null && (shouldTrackSideEffects && nextOldFiber.alternate !== null && oldFiber.delete(
            nextOldFiber.key === null ? newIdx : nextOldFiber.key
          ), currentFirstChild = placeChild(
            nextOldFiber,
            currentFirstChild,
            newIdx
          ), previousNewFiber === null ? resultingFirstChild = nextOldFiber : previousNewFiber.sibling = nextOldFiber, previousNewFiber = nextOldFiber);
        return shouldTrackSideEffects && oldFiber.forEach(function(child3) {
          return deleteChild(returnFiber, child3);
        }), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
      }
      function reconcileChildrenIterator(returnFiber, currentFirstChild, newChildren, lanes) {
        if (newChildren == null) throw Error(formatProdErrorMessage(151));
        for (var resultingFirstChild = null, previousNewFiber = null, oldFiber = currentFirstChild, newIdx = currentFirstChild = 0, nextOldFiber = null, step = newChildren.next(); oldFiber !== null && !step.done; newIdx++, step = newChildren.next()) {
          oldFiber.index > newIdx ? (nextOldFiber = oldFiber, oldFiber = null) : nextOldFiber = oldFiber.sibling;
          var newFiber = updateSlot(returnFiber, oldFiber, step.value, lanes);
          if (newFiber === null) {
            oldFiber === null && (oldFiber = nextOldFiber);
            break;
          }
          shouldTrackSideEffects && oldFiber && newFiber.alternate === null && deleteChild(returnFiber, oldFiber), currentFirstChild = placeChild(newFiber, currentFirstChild, newIdx), previousNewFiber === null ? resultingFirstChild = newFiber : previousNewFiber.sibling = newFiber, previousNewFiber = newFiber, oldFiber = nextOldFiber;
        }
        if (step.done)
          return deleteRemainingChildren(returnFiber, oldFiber), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
        if (oldFiber === null) {
          for (; !step.done; newIdx++, step = newChildren.next())
            step = createChild(returnFiber, step.value, lanes), step !== null && (currentFirstChild = placeChild(step, currentFirstChild, newIdx), previousNewFiber === null ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
          return isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
        }
        for (oldFiber = mapRemainingChildren(oldFiber); !step.done; newIdx++, step = newChildren.next())
          step = updateFromMap(oldFiber, returnFiber, newIdx, step.value, lanes), step !== null && (shouldTrackSideEffects && step.alternate !== null && oldFiber.delete(step.key === null ? newIdx : step.key), currentFirstChild = placeChild(step, currentFirstChild, newIdx), previousNewFiber === null ? resultingFirstChild = step : previousNewFiber.sibling = step, previousNewFiber = step);
        return shouldTrackSideEffects && oldFiber.forEach(function(child3) {
          return deleteChild(returnFiber, child3);
        }), isHydrating && pushTreeFork(returnFiber, newIdx), resultingFirstChild;
      }
      function reconcileChildFibersImpl(returnFiber, currentFirstChild, newChild, lanes) {
        if (typeof newChild == "object" && newChild !== null && newChild.type === REACT_FRAGMENT_TYPE && newChild.key === null && (newChild = newChild.props.children), typeof newChild == "object" && newChild !== null) {
          switch (newChild.$$typeof) {
            case REACT_ELEMENT_TYPE:
              a: {
                for (var key = newChild.key; currentFirstChild !== null; ) {
                  if (currentFirstChild.key === key) {
                    if (key = newChild.type, key === REACT_FRAGMENT_TYPE) {
                      if (currentFirstChild.tag === 7) {
                        deleteRemainingChildren(
                          returnFiber,
                          currentFirstChild.sibling
                        ), lanes = useFiber(
                          currentFirstChild,
                          newChild.props.children
                        ), lanes.return = returnFiber, returnFiber = lanes;
                        break a;
                      }
                    } else if (currentFirstChild.elementType === key || typeof key == "object" && key !== null && key.$$typeof === REACT_LAZY_TYPE && resolveLazy(key) === currentFirstChild.type) {
                      deleteRemainingChildren(
                        returnFiber,
                        currentFirstChild.sibling
                      ), lanes = useFiber(currentFirstChild, newChild.props), coerceRef(lanes, newChild), lanes.return = returnFiber, returnFiber = lanes;
                      break a;
                    }
                    deleteRemainingChildren(returnFiber, currentFirstChild);
                    break;
                  } else deleteChild(returnFiber, currentFirstChild);
                  currentFirstChild = currentFirstChild.sibling;
                }
                newChild.type === REACT_FRAGMENT_TYPE ? (lanes = createFiberFromFragment(
                  newChild.props.children,
                  returnFiber.mode,
                  lanes,
                  newChild.key
                ), lanes.return = returnFiber, returnFiber = lanes) : (lanes = createFiberFromTypeAndProps(
                  newChild.type,
                  newChild.key,
                  newChild.props,
                  null,
                  returnFiber.mode,
                  lanes
                ), coerceRef(lanes, newChild), lanes.return = returnFiber, returnFiber = lanes);
              }
              return placeSingleChild(returnFiber);
            case REACT_PORTAL_TYPE:
              a: {
                for (key = newChild.key; currentFirstChild !== null; ) {
                  if (currentFirstChild.key === key)
                    if (currentFirstChild.tag === 4 && currentFirstChild.stateNode.containerInfo === newChild.containerInfo && currentFirstChild.stateNode.implementation === newChild.implementation) {
                      deleteRemainingChildren(
                        returnFiber,
                        currentFirstChild.sibling
                      ), lanes = useFiber(currentFirstChild, newChild.children || []), lanes.return = returnFiber, returnFiber = lanes;
                      break a;
                    } else {
                      deleteRemainingChildren(returnFiber, currentFirstChild);
                      break;
                    }
                  else deleteChild(returnFiber, currentFirstChild);
                  currentFirstChild = currentFirstChild.sibling;
                }
                lanes = createFiberFromPortal(newChild, returnFiber.mode, lanes), lanes.return = returnFiber, returnFiber = lanes;
              }
              return placeSingleChild(returnFiber);
            case REACT_LAZY_TYPE:
              return newChild = resolveLazy(newChild), reconcileChildFibersImpl(
                returnFiber,
                currentFirstChild,
                newChild,
                lanes
              );
          }
          if (isArrayImpl(newChild))
            return reconcileChildrenArray(
              returnFiber,
              currentFirstChild,
              newChild,
              lanes
            );
          if (getIteratorFn(newChild)) {
            if (key = getIteratorFn(newChild), typeof key != "function") throw Error(formatProdErrorMessage(150));
            return newChild = key.call(newChild), reconcileChildrenIterator(
              returnFiber,
              currentFirstChild,
              newChild,
              lanes
            );
          }
          if (typeof newChild.then == "function")
            return reconcileChildFibersImpl(
              returnFiber,
              currentFirstChild,
              unwrapThenable(newChild),
              lanes
            );
          if (newChild.$$typeof === REACT_CONTEXT_TYPE)
            return reconcileChildFibersImpl(
              returnFiber,
              currentFirstChild,
              readContextDuringReconciliation(returnFiber, newChild),
              lanes
            );
          throwOnInvalidObjectTypeImpl(returnFiber, newChild);
        }
        return typeof newChild == "string" && newChild !== "" || typeof newChild == "number" || typeof newChild == "bigint" ? (newChild = "" + newChild, currentFirstChild !== null && currentFirstChild.tag === 6 ? (deleteRemainingChildren(returnFiber, currentFirstChild.sibling), lanes = useFiber(currentFirstChild, newChild), lanes.return = returnFiber, returnFiber = lanes) : (deleteRemainingChildren(returnFiber, currentFirstChild), lanes = createFiberFromText(newChild, returnFiber.mode, lanes), lanes.return = returnFiber, returnFiber = lanes), placeSingleChild(returnFiber)) : deleteRemainingChildren(returnFiber, currentFirstChild);
      }
      return function(returnFiber, currentFirstChild, newChild, lanes) {
        try {
          thenableIndexCounter$1 = 0;
          var firstChildFiber = reconcileChildFibersImpl(
            returnFiber,
            currentFirstChild,
            newChild,
            lanes
          );
          return thenableState$1 = null, firstChildFiber;
        } catch (x) {
          if (x === SuspenseException || x === SuspenseActionException) throw x;
          var fiber = createFiberImplClass(29, x, null, returnFiber.mode);
          return fiber.lanes = lanes, fiber.return = returnFiber, fiber;
        }
      };
    }
    var reconcileChildFibers = createChildReconciler(!0), mountChildFibers = createChildReconciler(!1), hasForceUpdate = !1;
    function initializeUpdateQueue(fiber) {
      fiber.updateQueue = {
        baseState: fiber.memoizedState,
        firstBaseUpdate: null,
        lastBaseUpdate: null,
        shared: { pending: null, lanes: 0, hiddenCallbacks: null },
        callbacks: null
      };
    }
    function cloneUpdateQueue(current, workInProgress2) {
      current = current.updateQueue, workInProgress2.updateQueue === current && (workInProgress2.updateQueue = {
        baseState: current.baseState,
        firstBaseUpdate: current.firstBaseUpdate,
        lastBaseUpdate: current.lastBaseUpdate,
        shared: current.shared,
        callbacks: null
      });
    }
    function createUpdate(lane) {
      return { lane, tag: 0, payload: null, callback: null, next: null };
    }
    function enqueueUpdate(fiber, update, lane) {
      var updateQueue = fiber.updateQueue;
      if (updateQueue === null) return null;
      if (updateQueue = updateQueue.shared, (executionContext & 2) !== 0) {
        var pending2 = updateQueue.pending;
        return pending2 === null ? update.next = update : (update.next = pending2.next, pending2.next = update), updateQueue.pending = update, update = getRootForUpdatedFiber(fiber), markUpdateLaneFromFiberToRoot(fiber, null, lane), update;
      }
      return enqueueUpdate$1(fiber, updateQueue, update, lane), getRootForUpdatedFiber(fiber);
    }
    function entangleTransitions(root2, fiber, lane) {
      if (fiber = fiber.updateQueue, fiber !== null && (fiber = fiber.shared, (lane & 4194048) !== 0)) {
        var queueLanes = fiber.lanes;
        queueLanes &= root2.pendingLanes, lane |= queueLanes, fiber.lanes = lane, markRootEntangled(root2, lane);
      }
    }
    function enqueueCapturedUpdate(workInProgress2, capturedUpdate) {
      var queue = workInProgress2.updateQueue, current = workInProgress2.alternate;
      if (current !== null && (current = current.updateQueue, queue === current)) {
        var newFirst = null, newLast = null;
        if (queue = queue.firstBaseUpdate, queue !== null) {
          do {
            var clone = {
              lane: queue.lane,
              tag: queue.tag,
              payload: queue.payload,
              callback: null,
              next: null
            };
            newLast === null ? newFirst = newLast = clone : newLast = newLast.next = clone, queue = queue.next;
          } while (queue !== null);
          newLast === null ? newFirst = newLast = capturedUpdate : newLast = newLast.next = capturedUpdate;
        } else newFirst = newLast = capturedUpdate;
        queue = {
          baseState: current.baseState,
          firstBaseUpdate: newFirst,
          lastBaseUpdate: newLast,
          shared: current.shared,
          callbacks: current.callbacks
        }, workInProgress2.updateQueue = queue;
        return;
      }
      workInProgress2 = queue.lastBaseUpdate, workInProgress2 === null ? queue.firstBaseUpdate = capturedUpdate : workInProgress2.next = capturedUpdate, queue.lastBaseUpdate = capturedUpdate;
    }
    var didReadFromEntangledAsyncAction = !1;
    function suspendIfUpdateReadFromEntangledAsyncAction() {
      if (didReadFromEntangledAsyncAction) {
        var entangledActionThenable = currentEntangledActionThenable;
        if (entangledActionThenable !== null) throw entangledActionThenable;
      }
    }
    function processUpdateQueue(workInProgress$jscomp$0, props, instance$jscomp$0, renderLanes2) {
      didReadFromEntangledAsyncAction = !1;
      var queue = workInProgress$jscomp$0.updateQueue;
      hasForceUpdate = !1;
      var firstBaseUpdate = queue.firstBaseUpdate, lastBaseUpdate = queue.lastBaseUpdate, pendingQueue = queue.shared.pending;
      if (pendingQueue !== null) {
        queue.shared.pending = null;
        var lastPendingUpdate = pendingQueue, firstPendingUpdate = lastPendingUpdate.next;
        lastPendingUpdate.next = null, lastBaseUpdate === null ? firstBaseUpdate = firstPendingUpdate : lastBaseUpdate.next = firstPendingUpdate, lastBaseUpdate = lastPendingUpdate;
        var current = workInProgress$jscomp$0.alternate;
        current !== null && (current = current.updateQueue, pendingQueue = current.lastBaseUpdate, pendingQueue !== lastBaseUpdate && (pendingQueue === null ? current.firstBaseUpdate = firstPendingUpdate : pendingQueue.next = firstPendingUpdate, current.lastBaseUpdate = lastPendingUpdate));
      }
      if (firstBaseUpdate !== null) {
        var newState = queue.baseState;
        lastBaseUpdate = 0, current = firstPendingUpdate = lastPendingUpdate = null, pendingQueue = firstBaseUpdate;
        do {
          var updateLane = pendingQueue.lane & -536870913, isHiddenUpdate = updateLane !== pendingQueue.lane;
          if (isHiddenUpdate ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes2 & updateLane) === updateLane) {
            updateLane !== 0 && updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction = !0), current !== null && (current = current.next = {
              lane: 0,
              tag: pendingQueue.tag,
              payload: pendingQueue.payload,
              callback: null,
              next: null
            });
            a: {
              var workInProgress2 = workInProgress$jscomp$0, update = pendingQueue;
              updateLane = props;
              var instance = instance$jscomp$0;
              switch (update.tag) {
                case 1:
                  if (workInProgress2 = update.payload, typeof workInProgress2 == "function") {
                    newState = workInProgress2.call(instance, newState, updateLane);
                    break a;
                  }
                  newState = workInProgress2;
                  break a;
                case 3:
                  workInProgress2.flags = workInProgress2.flags & -65537 | 128;
                case 0:
                  if (workInProgress2 = update.payload, updateLane = typeof workInProgress2 == "function" ? workInProgress2.call(instance, newState, updateLane) : workInProgress2, updateLane == null) break a;
                  newState = assign({}, newState, updateLane);
                  break a;
                case 2:
                  hasForceUpdate = !0;
              }
            }
            updateLane = pendingQueue.callback, updateLane !== null && (workInProgress$jscomp$0.flags |= 64, isHiddenUpdate && (workInProgress$jscomp$0.flags |= 8192), isHiddenUpdate = queue.callbacks, isHiddenUpdate === null ? queue.callbacks = [updateLane] : isHiddenUpdate.push(updateLane));
          } else
            isHiddenUpdate = {
              lane: updateLane,
              tag: pendingQueue.tag,
              payload: pendingQueue.payload,
              callback: pendingQueue.callback,
              next: null
            }, current === null ? (firstPendingUpdate = current = isHiddenUpdate, lastPendingUpdate = newState) : current = current.next = isHiddenUpdate, lastBaseUpdate |= updateLane;
          if (pendingQueue = pendingQueue.next, pendingQueue === null) {
            if (pendingQueue = queue.shared.pending, pendingQueue === null)
              break;
            isHiddenUpdate = pendingQueue, pendingQueue = isHiddenUpdate.next, isHiddenUpdate.next = null, queue.lastBaseUpdate = isHiddenUpdate, queue.shared.pending = null;
          }
        } while (!0);
        current === null && (lastPendingUpdate = newState), queue.baseState = lastPendingUpdate, queue.firstBaseUpdate = firstPendingUpdate, queue.lastBaseUpdate = current, firstBaseUpdate === null && (queue.shared.lanes = 0), workInProgressRootSkippedLanes |= lastBaseUpdate, workInProgress$jscomp$0.lanes = lastBaseUpdate, workInProgress$jscomp$0.memoizedState = newState;
      }
    }
    function callCallback(callback, context) {
      if (typeof callback != "function")
        throw Error(formatProdErrorMessage(191, callback));
      callback.call(context);
    }
    function commitCallbacks(updateQueue, context) {
      var callbacks = updateQueue.callbacks;
      if (callbacks !== null)
        for (updateQueue.callbacks = null, updateQueue = 0; updateQueue < callbacks.length; updateQueue++)
          callCallback(callbacks[updateQueue], context);
    }
    var currentTreeHiddenStackCursor = createCursor(null), prevEntangledRenderLanesCursor = createCursor(0);
    function pushHiddenContext(fiber, context) {
      fiber = entangledRenderLanes, push(prevEntangledRenderLanesCursor, fiber), push(currentTreeHiddenStackCursor, context), entangledRenderLanes = fiber | context.baseLanes;
    }
    function reuseHiddenContextOnStack() {
      push(prevEntangledRenderLanesCursor, entangledRenderLanes), push(currentTreeHiddenStackCursor, currentTreeHiddenStackCursor.current);
    }
    function popHiddenContext() {
      entangledRenderLanes = prevEntangledRenderLanesCursor.current, pop(currentTreeHiddenStackCursor), pop(prevEntangledRenderLanesCursor);
    }
    var suspenseHandlerStackCursor = createCursor(null), shellBoundary = null;
    function pushPrimaryTreeSuspenseHandler(handler) {
      var current = handler.alternate;
      push(suspenseStackCursor, suspenseStackCursor.current & 1), push(suspenseHandlerStackCursor, handler), shellBoundary === null && (current === null || currentTreeHiddenStackCursor.current !== null || current.memoizedState !== null) && (shellBoundary = handler);
    }
    function pushDehydratedActivitySuspenseHandler(fiber) {
      push(suspenseStackCursor, suspenseStackCursor.current), push(suspenseHandlerStackCursor, fiber), shellBoundary === null && (shellBoundary = fiber);
    }
    function pushOffscreenSuspenseHandler(fiber) {
      fiber.tag === 22 ? (push(suspenseStackCursor, suspenseStackCursor.current), push(suspenseHandlerStackCursor, fiber), shellBoundary === null && (shellBoundary = fiber)) : reuseSuspenseHandlerOnStack(fiber);
    }
    function reuseSuspenseHandlerOnStack() {
      push(suspenseStackCursor, suspenseStackCursor.current), push(suspenseHandlerStackCursor, suspenseHandlerStackCursor.current);
    }
    function popSuspenseHandler(fiber) {
      pop(suspenseHandlerStackCursor), shellBoundary === fiber && (shellBoundary = null), pop(suspenseStackCursor);
    }
    var suspenseStackCursor = createCursor(0);
    function findFirstSuspended(row) {
      for (var node = row; node !== null; ) {
        if (node.tag === 13) {
          var state = node.memoizedState;
          if (state !== null && (state = state.dehydrated, state === null || isSuspenseInstancePending(state) || isSuspenseInstanceFallback(state)))
            return node;
        } else if (node.tag === 19 && (node.memoizedProps.revealOrder === "forwards" || node.memoizedProps.revealOrder === "backwards" || node.memoizedProps.revealOrder === "unstable_legacy-backwards" || node.memoizedProps.revealOrder === "together")) {
          if ((node.flags & 128) !== 0) return node;
        } else if (node.child !== null) {
          node.child.return = node, node = node.child;
          continue;
        }
        if (node === row) break;
        for (; node.sibling === null; ) {
          if (node.return === null || node.return === row) return null;
          node = node.return;
        }
        node.sibling.return = node.return, node = node.sibling;
      }
      return null;
    }
    var renderLanes = 0, currentlyRenderingFiber = null, currentHook = null, workInProgressHook = null, didScheduleRenderPhaseUpdate = !1, didScheduleRenderPhaseUpdateDuringThisPass = !1, shouldDoubleInvokeUserFnsInHooksDEV = !1, localIdCounter = 0, thenableIndexCounter = 0, thenableState = null, globalClientIdCounter = 0;
    function throwInvalidHookError() {
      throw Error(formatProdErrorMessage(321));
    }
    function areHookInputsEqual(nextDeps, prevDeps) {
      if (prevDeps === null) return !1;
      for (var i = 0; i < prevDeps.length && i < nextDeps.length; i++)
        if (!objectIs(nextDeps[i], prevDeps[i])) return !1;
      return !0;
    }
    function renderWithHooks(current, workInProgress2, Component, props, secondArg, nextRenderLanes) {
      return renderLanes = nextRenderLanes, currentlyRenderingFiber = workInProgress2, workInProgress2.memoizedState = null, workInProgress2.updateQueue = null, workInProgress2.lanes = 0, ReactSharedInternals.H = current === null || current.memoizedState === null ? HooksDispatcherOnMount : HooksDispatcherOnUpdate, shouldDoubleInvokeUserFnsInHooksDEV = !1, nextRenderLanes = Component(props, secondArg), shouldDoubleInvokeUserFnsInHooksDEV = !1, didScheduleRenderPhaseUpdateDuringThisPass && (nextRenderLanes = renderWithHooksAgain(
        workInProgress2,
        Component,
        props,
        secondArg
      )), finishRenderingHooks(current), nextRenderLanes;
    }
    function finishRenderingHooks(current) {
      ReactSharedInternals.H = ContextOnlyDispatcher;
      var didRenderTooFewHooks = currentHook !== null && currentHook.next !== null;
      if (renderLanes = 0, workInProgressHook = currentHook = currentlyRenderingFiber = null, didScheduleRenderPhaseUpdate = !1, thenableIndexCounter = 0, thenableState = null, didRenderTooFewHooks) throw Error(formatProdErrorMessage(300));
      current === null || didReceiveUpdate || (current = current.dependencies, current !== null && checkIfContextChanged(current) && (didReceiveUpdate = !0));
    }
    function renderWithHooksAgain(workInProgress2, Component, props, secondArg) {
      currentlyRenderingFiber = workInProgress2;
      var numberOfReRenders = 0;
      do {
        if (didScheduleRenderPhaseUpdateDuringThisPass && (thenableState = null), thenableIndexCounter = 0, didScheduleRenderPhaseUpdateDuringThisPass = !1, 25 <= numberOfReRenders) throw Error(formatProdErrorMessage(301));
        if (numberOfReRenders += 1, workInProgressHook = currentHook = null, workInProgress2.updateQueue != null) {
          var children = workInProgress2.updateQueue;
          children.lastEffect = null, children.events = null, children.stores = null, children.memoCache != null && (children.memoCache.index = 0);
        }
        ReactSharedInternals.H = HooksDispatcherOnRerender, children = Component(props, secondArg);
      } while (didScheduleRenderPhaseUpdateDuringThisPass);
      return children;
    }
    function TransitionAwareHostComponent() {
      var dispatcher = ReactSharedInternals.H, maybeThenable = dispatcher.useState()[0];
      return maybeThenable = typeof maybeThenable.then == "function" ? useThenable(maybeThenable) : maybeThenable, dispatcher = dispatcher.useState()[0], (currentHook !== null ? currentHook.memoizedState : null) !== dispatcher && (currentlyRenderingFiber.flags |= 1024), maybeThenable;
    }
    function checkDidRenderIdHook() {
      var didRenderIdHook = localIdCounter !== 0;
      return localIdCounter = 0, didRenderIdHook;
    }
    function bailoutHooks(current, workInProgress2, lanes) {
      workInProgress2.updateQueue = current.updateQueue, workInProgress2.flags &= -2053, current.lanes &= ~lanes;
    }
    function resetHooksOnUnwind(workInProgress2) {
      if (didScheduleRenderPhaseUpdate) {
        for (workInProgress2 = workInProgress2.memoizedState; workInProgress2 !== null; ) {
          var queue = workInProgress2.queue;
          queue !== null && (queue.pending = null), workInProgress2 = workInProgress2.next;
        }
        didScheduleRenderPhaseUpdate = !1;
      }
      renderLanes = 0, workInProgressHook = currentHook = currentlyRenderingFiber = null, didScheduleRenderPhaseUpdateDuringThisPass = !1, thenableIndexCounter = localIdCounter = 0, thenableState = null;
    }
    function mountWorkInProgressHook() {
      var hook = {
        memoizedState: null,
        baseState: null,
        baseQueue: null,
        queue: null,
        next: null
      };
      return workInProgressHook === null ? currentlyRenderingFiber.memoizedState = workInProgressHook = hook : workInProgressHook = workInProgressHook.next = hook, workInProgressHook;
    }
    function updateWorkInProgressHook() {
      if (currentHook === null) {
        var nextCurrentHook = currentlyRenderingFiber.alternate;
        nextCurrentHook = nextCurrentHook !== null ? nextCurrentHook.memoizedState : null;
      } else nextCurrentHook = currentHook.next;
      var nextWorkInProgressHook = workInProgressHook === null ? currentlyRenderingFiber.memoizedState : workInProgressHook.next;
      if (nextWorkInProgressHook !== null)
        workInProgressHook = nextWorkInProgressHook, currentHook = nextCurrentHook;
      else {
        if (nextCurrentHook === null)
          throw currentlyRenderingFiber.alternate === null ? Error(formatProdErrorMessage(467)) : Error(formatProdErrorMessage(310));
        currentHook = nextCurrentHook, nextCurrentHook = {
          memoizedState: currentHook.memoizedState,
          baseState: currentHook.baseState,
          baseQueue: currentHook.baseQueue,
          queue: currentHook.queue,
          next: null
        }, workInProgressHook === null ? currentlyRenderingFiber.memoizedState = workInProgressHook = nextCurrentHook : workInProgressHook = workInProgressHook.next = nextCurrentHook;
      }
      return workInProgressHook;
    }
    function createFunctionComponentUpdateQueue() {
      return { lastEffect: null, events: null, stores: null, memoCache: null };
    }
    function useThenable(thenable) {
      var index2 = thenableIndexCounter;
      return thenableIndexCounter += 1, thenableState === null && (thenableState = []), thenable = trackUsedThenable(thenableState, thenable, index2), index2 = currentlyRenderingFiber, (workInProgressHook === null ? index2.memoizedState : workInProgressHook.next) === null && (index2 = index2.alternate, ReactSharedInternals.H = index2 === null || index2.memoizedState === null ? HooksDispatcherOnMount : HooksDispatcherOnUpdate), thenable;
    }
    function use(usable) {
      if (usable !== null && typeof usable == "object") {
        if (typeof usable.then == "function") return useThenable(usable);
        if (usable.$$typeof === REACT_CONTEXT_TYPE) return readContext(usable);
      }
      throw Error(formatProdErrorMessage(438, String(usable)));
    }
    function useMemoCache(size) {
      var memoCache = null, updateQueue = currentlyRenderingFiber.updateQueue;
      if (updateQueue !== null && (memoCache = updateQueue.memoCache), memoCache == null) {
        var current = currentlyRenderingFiber.alternate;
        current !== null && (current = current.updateQueue, current !== null && (current = current.memoCache, current != null && (memoCache = {
          data: current.data.map(function(array) {
            return array.slice();
          }),
          index: 0
        })));
      }
      if (memoCache == null && (memoCache = { data: [], index: 0 }), updateQueue === null && (updateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = updateQueue), updateQueue.memoCache = memoCache, updateQueue = memoCache.data[memoCache.index], updateQueue === void 0)
        for (updateQueue = memoCache.data[memoCache.index] = Array(size), current = 0; current < size; current++)
          updateQueue[current] = REACT_MEMO_CACHE_SENTINEL;
      return memoCache.index++, updateQueue;
    }
    function basicStateReducer(state, action) {
      return typeof action == "function" ? action(state) : action;
    }
    function updateReducer(reducer) {
      var hook = updateWorkInProgressHook();
      return updateReducerImpl(hook, currentHook, reducer);
    }
    function updateReducerImpl(hook, current, reducer) {
      var queue = hook.queue;
      if (queue === null) throw Error(formatProdErrorMessage(311));
      queue.lastRenderedReducer = reducer;
      var baseQueue = hook.baseQueue, pendingQueue = queue.pending;
      if (pendingQueue !== null) {
        if (baseQueue !== null) {
          var baseFirst = baseQueue.next;
          baseQueue.next = pendingQueue.next, pendingQueue.next = baseFirst;
        }
        current.baseQueue = baseQueue = pendingQueue, queue.pending = null;
      }
      if (pendingQueue = hook.baseState, baseQueue === null) hook.memoizedState = pendingQueue;
      else {
        current = baseQueue.next;
        var newBaseQueueFirst = baseFirst = null, newBaseQueueLast = null, update = current, didReadFromEntangledAsyncAction$60 = !1;
        do {
          var updateLane = update.lane & -536870913;
          if (updateLane !== update.lane ? (workInProgressRootRenderLanes & updateLane) === updateLane : (renderLanes & updateLane) === updateLane) {
            var revertLane = update.revertLane;
            if (revertLane === 0)
              newBaseQueueLast !== null && (newBaseQueueLast = newBaseQueueLast.next = {
                lane: 0,
                revertLane: 0,
                gesture: null,
                action: update.action,
                hasEagerState: update.hasEagerState,
                eagerState: update.eagerState,
                next: null
              }), updateLane === currentEntangledLane && (didReadFromEntangledAsyncAction$60 = !0);
            else if ((renderLanes & revertLane) === revertLane) {
              update = update.next, revertLane === currentEntangledLane && (didReadFromEntangledAsyncAction$60 = !0);
              continue;
            } else
              updateLane = {
                lane: 0,
                revertLane: update.revertLane,
                gesture: null,
                action: update.action,
                hasEagerState: update.hasEagerState,
                eagerState: update.eagerState,
                next: null
              }, newBaseQueueLast === null ? (newBaseQueueFirst = newBaseQueueLast = updateLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = updateLane, currentlyRenderingFiber.lanes |= revertLane, workInProgressRootSkippedLanes |= revertLane;
            updateLane = update.action, shouldDoubleInvokeUserFnsInHooksDEV && reducer(pendingQueue, updateLane), pendingQueue = update.hasEagerState ? update.eagerState : reducer(pendingQueue, updateLane);
          } else
            revertLane = {
              lane: updateLane,
              revertLane: update.revertLane,
              gesture: update.gesture,
              action: update.action,
              hasEagerState: update.hasEagerState,
              eagerState: update.eagerState,
              next: null
            }, newBaseQueueLast === null ? (newBaseQueueFirst = newBaseQueueLast = revertLane, baseFirst = pendingQueue) : newBaseQueueLast = newBaseQueueLast.next = revertLane, currentlyRenderingFiber.lanes |= updateLane, workInProgressRootSkippedLanes |= updateLane;
          update = update.next;
        } while (update !== null && update !== current);
        if (newBaseQueueLast === null ? baseFirst = pendingQueue : newBaseQueueLast.next = newBaseQueueFirst, !objectIs(pendingQueue, hook.memoizedState) && (didReceiveUpdate = !0, didReadFromEntangledAsyncAction$60 && (reducer = currentEntangledActionThenable, reducer !== null)))
          throw reducer;
        hook.memoizedState = pendingQueue, hook.baseState = baseFirst, hook.baseQueue = newBaseQueueLast, queue.lastRenderedState = pendingQueue;
      }
      return baseQueue === null && (queue.lanes = 0), [hook.memoizedState, queue.dispatch];
    }
    function rerenderReducer(reducer) {
      var hook = updateWorkInProgressHook(), queue = hook.queue;
      if (queue === null) throw Error(formatProdErrorMessage(311));
      queue.lastRenderedReducer = reducer;
      var dispatch = queue.dispatch, lastRenderPhaseUpdate = queue.pending, newState = hook.memoizedState;
      if (lastRenderPhaseUpdate !== null) {
        queue.pending = null;
        var update = lastRenderPhaseUpdate = lastRenderPhaseUpdate.next;
        do
          newState = reducer(newState, update.action), update = update.next;
        while (update !== lastRenderPhaseUpdate);
        objectIs(newState, hook.memoizedState) || (didReceiveUpdate = !0), hook.memoizedState = newState, hook.baseQueue === null && (hook.baseState = newState), queue.lastRenderedState = newState;
      }
      return [newState, dispatch];
    }
    function updateSyncExternalStore(subscribe, getSnapshot, getServerSnapshot) {
      var fiber = currentlyRenderingFiber, hook = updateWorkInProgressHook(), isHydrating$jscomp$0 = isHydrating;
      if (isHydrating$jscomp$0) {
        if (getServerSnapshot === void 0) throw Error(formatProdErrorMessage(407));
        getServerSnapshot = getServerSnapshot();
      } else getServerSnapshot = getSnapshot();
      var snapshotChanged = !objectIs(
        (currentHook || hook).memoizedState,
        getServerSnapshot
      );
      if (snapshotChanged && (hook.memoizedState = getServerSnapshot, didReceiveUpdate = !0), hook = hook.queue, updateEffect(subscribeToStore.bind(null, fiber, hook, subscribe), [
        subscribe
      ]), hook.getSnapshot !== getSnapshot || snapshotChanged || workInProgressHook !== null && workInProgressHook.memoizedState.tag & 1) {
        if (fiber.flags |= 2048, pushSimpleEffect(
          9,
          { destroy: void 0 },
          updateStoreInstance.bind(
            null,
            fiber,
            hook,
            getServerSnapshot,
            getSnapshot
          ),
          null
        ), workInProgressRoot === null) throw Error(formatProdErrorMessage(349));
        isHydrating$jscomp$0 || (renderLanes & 127) !== 0 || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
      }
      return getServerSnapshot;
    }
    function pushStoreConsistencyCheck(fiber, getSnapshot, renderedSnapshot) {
      fiber.flags |= 16384, fiber = { getSnapshot, value: renderedSnapshot }, getSnapshot = currentlyRenderingFiber.updateQueue, getSnapshot === null ? (getSnapshot = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = getSnapshot, getSnapshot.stores = [fiber]) : (renderedSnapshot = getSnapshot.stores, renderedSnapshot === null ? getSnapshot.stores = [fiber] : renderedSnapshot.push(fiber));
    }
    function updateStoreInstance(fiber, inst, nextSnapshot, getSnapshot) {
      inst.value = nextSnapshot, inst.getSnapshot = getSnapshot, checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
    }
    function subscribeToStore(fiber, inst, subscribe) {
      return subscribe(function() {
        checkIfSnapshotChanged(inst) && forceStoreRerender(fiber);
      });
    }
    function checkIfSnapshotChanged(inst) {
      var latestGetSnapshot = inst.getSnapshot;
      inst = inst.value;
      try {
        var nextValue = latestGetSnapshot();
        return !objectIs(inst, nextValue);
      } catch {
        return !0;
      }
    }
    function forceStoreRerender(fiber) {
      var root2 = enqueueConcurrentRenderForLane(fiber, 2);
      root2 !== null && scheduleUpdateOnFiber(root2, fiber, 2);
    }
    function mountStateImpl(initialState) {
      var hook = mountWorkInProgressHook();
      if (typeof initialState == "function") {
        var initialStateInitializer = initialState;
        if (initialState = initialStateInitializer(), shouldDoubleInvokeUserFnsInHooksDEV) {
          setIsStrictModeForDevtools(!0);
          try {
            initialStateInitializer();
          } finally {
            setIsStrictModeForDevtools(!1);
          }
        }
      }
      return hook.memoizedState = hook.baseState = initialState, hook.queue = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: basicStateReducer,
        lastRenderedState: initialState
      }, hook;
    }
    function updateOptimisticImpl(hook, current, passthrough, reducer) {
      return hook.baseState = passthrough, updateReducerImpl(
        hook,
        currentHook,
        typeof reducer == "function" ? reducer : basicStateReducer
      );
    }
    function dispatchActionState(fiber, actionQueue, setPendingState, setState, payload) {
      if (isRenderPhaseUpdate(fiber)) throw Error(formatProdErrorMessage(485));
      if (fiber = actionQueue.action, fiber !== null) {
        var actionNode = {
          payload,
          action: fiber,
          next: null,
          isTransition: !0,
          status: "pending",
          value: null,
          reason: null,
          listeners: [],
          then: function(listener) {
            actionNode.listeners.push(listener);
          }
        };
        ReactSharedInternals.T !== null ? setPendingState(!0) : actionNode.isTransition = !1, setState(actionNode), setPendingState = actionQueue.pending, setPendingState === null ? (actionNode.next = actionQueue.pending = actionNode, runActionStateAction(actionQueue, actionNode)) : (actionNode.next = setPendingState.next, actionQueue.pending = setPendingState.next = actionNode);
      }
    }
    function runActionStateAction(actionQueue, node) {
      var action = node.action, payload = node.payload, prevState = actionQueue.state;
      if (node.isTransition) {
        var prevTransition = ReactSharedInternals.T, currentTransition = {};
        ReactSharedInternals.T = currentTransition;
        try {
          var returnValue = action(prevState, payload), onStartTransitionFinish = ReactSharedInternals.S;
          onStartTransitionFinish !== null && onStartTransitionFinish(currentTransition, returnValue), handleActionReturnValue(actionQueue, node, returnValue);
        } catch (error) {
          onActionError(actionQueue, node, error);
        } finally {
          prevTransition !== null && currentTransition.types !== null && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
        }
      } else
        try {
          prevTransition = action(prevState, payload), handleActionReturnValue(actionQueue, node, prevTransition);
        } catch (error$66) {
          onActionError(actionQueue, node, error$66);
        }
    }
    function handleActionReturnValue(actionQueue, node, returnValue) {
      returnValue !== null && typeof returnValue == "object" && typeof returnValue.then == "function" ? returnValue.then(
        function(nextState) {
          onActionSuccess(actionQueue, node, nextState);
        },
        function(error) {
          return onActionError(actionQueue, node, error);
        }
      ) : onActionSuccess(actionQueue, node, returnValue);
    }
    function onActionSuccess(actionQueue, actionNode, nextState) {
      actionNode.status = "fulfilled", actionNode.value = nextState, notifyActionListeners(actionNode), actionQueue.state = nextState, actionNode = actionQueue.pending, actionNode !== null && (nextState = actionNode.next, nextState === actionNode ? actionQueue.pending = null : (nextState = nextState.next, actionNode.next = nextState, runActionStateAction(actionQueue, nextState)));
    }
    function onActionError(actionQueue, actionNode, error) {
      var last = actionQueue.pending;
      if (actionQueue.pending = null, last !== null) {
        last = last.next;
        do
          actionNode.status = "rejected", actionNode.reason = error, notifyActionListeners(actionNode), actionNode = actionNode.next;
        while (actionNode !== last);
      }
      actionQueue.action = null;
    }
    function notifyActionListeners(actionNode) {
      actionNode = actionNode.listeners;
      for (var i = 0; i < actionNode.length; i++) (0, actionNode[i])();
    }
    function actionStateReducer(oldState, newState) {
      return newState;
    }
    function mountActionState(action, initialStateProp) {
      if (isHydrating) {
        var ssrFormState = workInProgressRoot.formState;
        if (ssrFormState !== null) {
          a: {
            var JSCompiler_inline_result = currentlyRenderingFiber;
            if (isHydrating) {
              if (nextHydratableInstance) {
                b: {
                  for (var JSCompiler_inline_result$jscomp$0 = nextHydratableInstance, inRootOrSingleton = rootOrSingletonContext; JSCompiler_inline_result$jscomp$0.nodeType !== 8; ) {
                    if (!inRootOrSingleton) {
                      JSCompiler_inline_result$jscomp$0 = null;
                      break b;
                    }
                    if (JSCompiler_inline_result$jscomp$0 = getNextHydratable(
                      JSCompiler_inline_result$jscomp$0.nextSibling
                    ), JSCompiler_inline_result$jscomp$0 === null) {
                      JSCompiler_inline_result$jscomp$0 = null;
                      break b;
                    }
                  }
                  inRootOrSingleton = JSCompiler_inline_result$jscomp$0.data, JSCompiler_inline_result$jscomp$0 = inRootOrSingleton === "F!" || inRootOrSingleton === "F" ? JSCompiler_inline_result$jscomp$0 : null;
                }
                if (JSCompiler_inline_result$jscomp$0) {
                  nextHydratableInstance = getNextHydratable(
                    JSCompiler_inline_result$jscomp$0.nextSibling
                  ), JSCompiler_inline_result = JSCompiler_inline_result$jscomp$0.data === "F!";
                  break a;
                }
              }
              throwOnHydrationMismatch(JSCompiler_inline_result);
            }
            JSCompiler_inline_result = !1;
          }
          JSCompiler_inline_result && (initialStateProp = ssrFormState[0]);
        }
      }
      return ssrFormState = mountWorkInProgressHook(), ssrFormState.memoizedState = ssrFormState.baseState = initialStateProp, JSCompiler_inline_result = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: actionStateReducer,
        lastRenderedState: initialStateProp
      }, ssrFormState.queue = JSCompiler_inline_result, ssrFormState = dispatchSetState.bind(
        null,
        currentlyRenderingFiber,
        JSCompiler_inline_result
      ), JSCompiler_inline_result.dispatch = ssrFormState, JSCompiler_inline_result = mountStateImpl(!1), inRootOrSingleton = dispatchOptimisticSetState.bind(
        null,
        currentlyRenderingFiber,
        !1,
        JSCompiler_inline_result.queue
      ), JSCompiler_inline_result = mountWorkInProgressHook(), JSCompiler_inline_result$jscomp$0 = {
        state: initialStateProp,
        dispatch: null,
        action,
        pending: null
      }, JSCompiler_inline_result.queue = JSCompiler_inline_result$jscomp$0, ssrFormState = dispatchActionState.bind(
        null,
        currentlyRenderingFiber,
        JSCompiler_inline_result$jscomp$0,
        inRootOrSingleton,
        ssrFormState
      ), JSCompiler_inline_result$jscomp$0.dispatch = ssrFormState, JSCompiler_inline_result.memoizedState = action, [initialStateProp, ssrFormState, !1];
    }
    function updateActionState(action) {
      var stateHook = updateWorkInProgressHook();
      return updateActionStateImpl(stateHook, currentHook, action);
    }
    function updateActionStateImpl(stateHook, currentStateHook, action) {
      if (currentStateHook = updateReducerImpl(
        stateHook,
        currentStateHook,
        actionStateReducer
      )[0], stateHook = updateReducer(basicStateReducer)[0], typeof currentStateHook == "object" && currentStateHook !== null && typeof currentStateHook.then == "function")
        try {
          var state = useThenable(currentStateHook);
        } catch (x) {
          throw x === SuspenseException ? SuspenseActionException : x;
        }
      else state = currentStateHook;
      currentStateHook = updateWorkInProgressHook();
      var actionQueue = currentStateHook.queue, dispatch = actionQueue.dispatch;
      return action !== currentStateHook.memoizedState && (currentlyRenderingFiber.flags |= 2048, pushSimpleEffect(
        9,
        { destroy: void 0 },
        actionStateActionEffect.bind(null, actionQueue, action),
        null
      )), [state, dispatch, stateHook];
    }
    function actionStateActionEffect(actionQueue, action) {
      actionQueue.action = action;
    }
    function rerenderActionState(action) {
      var stateHook = updateWorkInProgressHook(), currentStateHook = currentHook;
      if (currentStateHook !== null)
        return updateActionStateImpl(stateHook, currentStateHook, action);
      updateWorkInProgressHook(), stateHook = stateHook.memoizedState, currentStateHook = updateWorkInProgressHook();
      var dispatch = currentStateHook.queue.dispatch;
      return currentStateHook.memoizedState = action, [stateHook, dispatch, !1];
    }
    function pushSimpleEffect(tag, inst, create, deps) {
      return tag = { tag, create, deps, inst, next: null }, inst = currentlyRenderingFiber.updateQueue, inst === null && (inst = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = inst), create = inst.lastEffect, create === null ? inst.lastEffect = tag.next = tag : (deps = create.next, create.next = tag, tag.next = deps, inst.lastEffect = tag), tag;
    }
    function updateRef() {
      return updateWorkInProgressHook().memoizedState;
    }
    function mountEffectImpl(fiberFlags, hookFlags, create, deps) {
      var hook = mountWorkInProgressHook();
      currentlyRenderingFiber.flags |= fiberFlags, hook.memoizedState = pushSimpleEffect(
        1 | hookFlags,
        { destroy: void 0 },
        create,
        deps === void 0 ? null : deps
      );
    }
    function updateEffectImpl(fiberFlags, hookFlags, create, deps) {
      var hook = updateWorkInProgressHook();
      deps = deps === void 0 ? null : deps;
      var inst = hook.memoizedState.inst;
      currentHook !== null && deps !== null && areHookInputsEqual(deps, currentHook.memoizedState.deps) ? hook.memoizedState = pushSimpleEffect(hookFlags, inst, create, deps) : (currentlyRenderingFiber.flags |= fiberFlags, hook.memoizedState = pushSimpleEffect(
        1 | hookFlags,
        inst,
        create,
        deps
      ));
    }
    function mountEffect(create, deps) {
      mountEffectImpl(8390656, 8, create, deps);
    }
    function updateEffect(create, deps) {
      updateEffectImpl(2048, 8, create, deps);
    }
    function useEffectEventImpl(payload) {
      currentlyRenderingFiber.flags |= 4;
      var componentUpdateQueue = currentlyRenderingFiber.updateQueue;
      if (componentUpdateQueue === null)
        componentUpdateQueue = createFunctionComponentUpdateQueue(), currentlyRenderingFiber.updateQueue = componentUpdateQueue, componentUpdateQueue.events = [payload];
      else {
        var events = componentUpdateQueue.events;
        events === null ? componentUpdateQueue.events = [payload] : events.push(payload);
      }
    }
    function updateEvent(callback) {
      var ref = updateWorkInProgressHook().memoizedState;
      return useEffectEventImpl({ ref, nextImpl: callback }), function() {
        if ((executionContext & 2) !== 0) throw Error(formatProdErrorMessage(440));
        return ref.impl.apply(void 0, arguments);
      };
    }
    function updateInsertionEffect(create, deps) {
      return updateEffectImpl(4, 2, create, deps);
    }
    function updateLayoutEffect(create, deps) {
      return updateEffectImpl(4, 4, create, deps);
    }
    function imperativeHandleEffect(create, ref) {
      if (typeof ref == "function") {
        create = create();
        var refCleanup = ref(create);
        return function() {
          typeof refCleanup == "function" ? refCleanup() : ref(null);
        };
      }
      if (ref != null)
        return create = create(), ref.current = create, function() {
          ref.current = null;
        };
    }
    function updateImperativeHandle(ref, create, deps) {
      deps = deps != null ? deps.concat([ref]) : null, updateEffectImpl(4, 4, imperativeHandleEffect.bind(null, create, ref), deps);
    }
    function mountDebugValue() {
    }
    function updateCallback(callback, deps) {
      var hook = updateWorkInProgressHook();
      deps = deps === void 0 ? null : deps;
      var prevState = hook.memoizedState;
      return deps !== null && areHookInputsEqual(deps, prevState[1]) ? prevState[0] : (hook.memoizedState = [callback, deps], callback);
    }
    function updateMemo(nextCreate, deps) {
      var hook = updateWorkInProgressHook();
      deps = deps === void 0 ? null : deps;
      var prevState = hook.memoizedState;
      if (deps !== null && areHookInputsEqual(deps, prevState[1]))
        return prevState[0];
      if (prevState = nextCreate(), shouldDoubleInvokeUserFnsInHooksDEV) {
        setIsStrictModeForDevtools(!0);
        try {
          nextCreate();
        } finally {
          setIsStrictModeForDevtools(!1);
        }
      }
      return hook.memoizedState = [prevState, deps], prevState;
    }
    function mountDeferredValueImpl(hook, value, initialValue) {
      return initialValue === void 0 || (renderLanes & 1073741824) !== 0 && (workInProgressRootRenderLanes & 261930) === 0 ? hook.memoizedState = value : (hook.memoizedState = initialValue, hook = requestDeferredLane(), currentlyRenderingFiber.lanes |= hook, workInProgressRootSkippedLanes |= hook, initialValue);
    }
    function updateDeferredValueImpl(hook, prevValue, value, initialValue) {
      return objectIs(value, prevValue) ? value : currentTreeHiddenStackCursor.current !== null ? (hook = mountDeferredValueImpl(hook, value, initialValue), objectIs(hook, prevValue) || (didReceiveUpdate = !0), hook) : (renderLanes & 42) === 0 || (renderLanes & 1073741824) !== 0 && (workInProgressRootRenderLanes & 261930) === 0 ? (didReceiveUpdate = !0, hook.memoizedState = value) : (hook = requestDeferredLane(), currentlyRenderingFiber.lanes |= hook, workInProgressRootSkippedLanes |= hook, prevValue);
    }
    function startTransition(fiber, queue, pendingState, finishedState, callback) {
      var previousPriority = ReactDOMSharedInternals.p;
      ReactDOMSharedInternals.p = previousPriority !== 0 && 8 > previousPriority ? previousPriority : 8;
      var prevTransition = ReactSharedInternals.T, currentTransition = {};
      ReactSharedInternals.T = currentTransition, dispatchOptimisticSetState(fiber, !1, queue, pendingState);
      try {
        var returnValue = callback(), onStartTransitionFinish = ReactSharedInternals.S;
        if (onStartTransitionFinish !== null && onStartTransitionFinish(currentTransition, returnValue), returnValue !== null && typeof returnValue == "object" && typeof returnValue.then == "function") {
          var thenableForFinishedState = chainThenableValue(
            returnValue,
            finishedState
          );
          dispatchSetStateInternal(
            fiber,
            queue,
            thenableForFinishedState,
            requestUpdateLane(fiber)
          );
        } else
          dispatchSetStateInternal(
            fiber,
            queue,
            finishedState,
            requestUpdateLane(fiber)
          );
      } catch (error) {
        dispatchSetStateInternal(
          fiber,
          queue,
          { then: function() {
          }, status: "rejected", reason: error },
          requestUpdateLane()
        );
      } finally {
        ReactDOMSharedInternals.p = previousPriority, prevTransition !== null && currentTransition.types !== null && (prevTransition.types = currentTransition.types), ReactSharedInternals.T = prevTransition;
      }
    }
    function noop() {
    }
    function startHostTransition(formFiber, pendingState, action, formData) {
      if (formFiber.tag !== 5) throw Error(formatProdErrorMessage(476));
      var queue = ensureFormComponentIsStateful(formFiber).queue;
      startTransition(
        formFiber,
        queue,
        pendingState,
        sharedNotPendingObject,
        action === null ? noop : function() {
          return requestFormReset$1(formFiber), action(formData);
        }
      );
    }
    function ensureFormComponentIsStateful(formFiber) {
      var existingStateHook = formFiber.memoizedState;
      if (existingStateHook !== null) return existingStateHook;
      existingStateHook = {
        memoizedState: sharedNotPendingObject,
        baseState: sharedNotPendingObject,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: basicStateReducer,
          lastRenderedState: sharedNotPendingObject
        },
        next: null
      };
      var initialResetState = {};
      return existingStateHook.next = {
        memoizedState: initialResetState,
        baseState: initialResetState,
        baseQueue: null,
        queue: {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: basicStateReducer,
          lastRenderedState: initialResetState
        },
        next: null
      }, formFiber.memoizedState = existingStateHook, formFiber = formFiber.alternate, formFiber !== null && (formFiber.memoizedState = existingStateHook), existingStateHook;
    }
    function requestFormReset$1(formFiber) {
      var stateHook = ensureFormComponentIsStateful(formFiber);
      stateHook.next === null && (stateHook = formFiber.alternate.memoizedState), dispatchSetStateInternal(
        formFiber,
        stateHook.next.queue,
        {},
        requestUpdateLane()
      );
    }
    function useHostTransitionStatus() {
      return readContext(HostTransitionContext);
    }
    function updateId() {
      return updateWorkInProgressHook().memoizedState;
    }
    function updateRefresh() {
      return updateWorkInProgressHook().memoizedState;
    }
    function refreshCache(fiber) {
      for (var provider = fiber.return; provider !== null; ) {
        switch (provider.tag) {
          case 24:
          case 3:
            var lane = requestUpdateLane();
            fiber = createUpdate(lane);
            var root$69 = enqueueUpdate(provider, fiber, lane);
            root$69 !== null && (scheduleUpdateOnFiber(root$69, provider, lane), entangleTransitions(root$69, provider, lane)), provider = { cache: createCache() }, fiber.payload = provider;
            return;
        }
        provider = provider.return;
      }
    }
    function dispatchReducerAction(fiber, queue, action) {
      var lane = requestUpdateLane();
      action = {
        lane,
        revertLane: 0,
        gesture: null,
        action,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, isRenderPhaseUpdate(fiber) ? enqueueRenderPhaseUpdate(queue, action) : (action = enqueueConcurrentHookUpdate(fiber, queue, action, lane), action !== null && (scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane)));
    }
    function dispatchSetState(fiber, queue, action) {
      var lane = requestUpdateLane();
      dispatchSetStateInternal(fiber, queue, action, lane);
    }
    function dispatchSetStateInternal(fiber, queue, action, lane) {
      var update = {
        lane,
        revertLane: 0,
        gesture: null,
        action,
        hasEagerState: !1,
        eagerState: null,
        next: null
      };
      if (isRenderPhaseUpdate(fiber)) enqueueRenderPhaseUpdate(queue, update);
      else {
        var alternate = fiber.alternate;
        if (fiber.lanes === 0 && (alternate === null || alternate.lanes === 0) && (alternate = queue.lastRenderedReducer, alternate !== null))
          try {
            var currentState = queue.lastRenderedState, eagerState = alternate(currentState, action);
            if (update.hasEagerState = !0, update.eagerState = eagerState, objectIs(eagerState, currentState))
              return enqueueUpdate$1(fiber, queue, update, 0), workInProgressRoot === null && finishQueueingConcurrentUpdates(), !1;
          } catch {
          }
        if (action = enqueueConcurrentHookUpdate(fiber, queue, update, lane), action !== null)
          return scheduleUpdateOnFiber(action, fiber, lane), entangleTransitionUpdate(action, queue, lane), !0;
      }
      return !1;
    }
    function dispatchOptimisticSetState(fiber, throwIfDuringRender, queue, action) {
      if (action = {
        lane: 2,
        revertLane: requestTransitionLane(),
        gesture: null,
        action,
        hasEagerState: !1,
        eagerState: null,
        next: null
      }, isRenderPhaseUpdate(fiber)) {
        if (throwIfDuringRender) throw Error(formatProdErrorMessage(479));
      } else
        throwIfDuringRender = enqueueConcurrentHookUpdate(
          fiber,
          queue,
          action,
          2
        ), throwIfDuringRender !== null && scheduleUpdateOnFiber(throwIfDuringRender, fiber, 2);
    }
    function isRenderPhaseUpdate(fiber) {
      var alternate = fiber.alternate;
      return fiber === currentlyRenderingFiber || alternate !== null && alternate === currentlyRenderingFiber;
    }
    function enqueueRenderPhaseUpdate(queue, update) {
      didScheduleRenderPhaseUpdateDuringThisPass = didScheduleRenderPhaseUpdate = !0;
      var pending2 = queue.pending;
      pending2 === null ? update.next = update : (update.next = pending2.next, pending2.next = update), queue.pending = update;
    }
    function entangleTransitionUpdate(root2, queue, lane) {
      if ((lane & 4194048) !== 0) {
        var queueLanes = queue.lanes;
        queueLanes &= root2.pendingLanes, lane |= queueLanes, queue.lanes = lane, markRootEntangled(root2, lane);
      }
    }
    var ContextOnlyDispatcher = {
      readContext,
      use,
      useCallback: throwInvalidHookError,
      useContext: throwInvalidHookError,
      useEffect: throwInvalidHookError,
      useImperativeHandle: throwInvalidHookError,
      useLayoutEffect: throwInvalidHookError,
      useInsertionEffect: throwInvalidHookError,
      useMemo: throwInvalidHookError,
      useReducer: throwInvalidHookError,
      useRef: throwInvalidHookError,
      useState: throwInvalidHookError,
      useDebugValue: throwInvalidHookError,
      useDeferredValue: throwInvalidHookError,
      useTransition: throwInvalidHookError,
      useSyncExternalStore: throwInvalidHookError,
      useId: throwInvalidHookError,
      useHostTransitionStatus: throwInvalidHookError,
      useFormState: throwInvalidHookError,
      useActionState: throwInvalidHookError,
      useOptimistic: throwInvalidHookError,
      useMemoCache: throwInvalidHookError,
      useCacheRefresh: throwInvalidHookError
    };
    ContextOnlyDispatcher.useEffectEvent = throwInvalidHookError;
    var HooksDispatcherOnMount = {
      readContext,
      use,
      useCallback: function(callback, deps) {
        return mountWorkInProgressHook().memoizedState = [
          callback,
          deps === void 0 ? null : deps
        ], callback;
      },
      useContext: readContext,
      useEffect: mountEffect,
      useImperativeHandle: function(ref, create, deps) {
        deps = deps != null ? deps.concat([ref]) : null, mountEffectImpl(
          4194308,
          4,
          imperativeHandleEffect.bind(null, create, ref),
          deps
        );
      },
      useLayoutEffect: function(create, deps) {
        return mountEffectImpl(4194308, 4, create, deps);
      },
      useInsertionEffect: function(create, deps) {
        mountEffectImpl(4, 2, create, deps);
      },
      useMemo: function(nextCreate, deps) {
        var hook = mountWorkInProgressHook();
        deps = deps === void 0 ? null : deps;
        var nextValue = nextCreate();
        if (shouldDoubleInvokeUserFnsInHooksDEV) {
          setIsStrictModeForDevtools(!0);
          try {
            nextCreate();
          } finally {
            setIsStrictModeForDevtools(!1);
          }
        }
        return hook.memoizedState = [nextValue, deps], nextValue;
      },
      useReducer: function(reducer, initialArg, init) {
        var hook = mountWorkInProgressHook();
        if (init !== void 0) {
          var initialState = init(initialArg);
          if (shouldDoubleInvokeUserFnsInHooksDEV) {
            setIsStrictModeForDevtools(!0);
            try {
              init(initialArg);
            } finally {
              setIsStrictModeForDevtools(!1);
            }
          }
        } else initialState = initialArg;
        return hook.memoizedState = hook.baseState = initialState, reducer = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: reducer,
          lastRenderedState: initialState
        }, hook.queue = reducer, reducer = reducer.dispatch = dispatchReducerAction.bind(
          null,
          currentlyRenderingFiber,
          reducer
        ), [hook.memoizedState, reducer];
      },
      useRef: function(initialValue) {
        var hook = mountWorkInProgressHook();
        return initialValue = { current: initialValue }, hook.memoizedState = initialValue;
      },
      useState: function(initialState) {
        initialState = mountStateImpl(initialState);
        var queue = initialState.queue, dispatch = dispatchSetState.bind(null, currentlyRenderingFiber, queue);
        return queue.dispatch = dispatch, [initialState.memoizedState, dispatch];
      },
      useDebugValue: mountDebugValue,
      useDeferredValue: function(value, initialValue) {
        var hook = mountWorkInProgressHook();
        return mountDeferredValueImpl(hook, value, initialValue);
      },
      useTransition: function() {
        var stateHook = mountStateImpl(!1);
        return stateHook = startTransition.bind(
          null,
          currentlyRenderingFiber,
          stateHook.queue,
          !0,
          !1
        ), mountWorkInProgressHook().memoizedState = stateHook, [!1, stateHook];
      },
      useSyncExternalStore: function(subscribe, getSnapshot, getServerSnapshot) {
        var fiber = currentlyRenderingFiber, hook = mountWorkInProgressHook();
        if (isHydrating) {
          if (getServerSnapshot === void 0)
            throw Error(formatProdErrorMessage(407));
          getServerSnapshot = getServerSnapshot();
        } else {
          if (getServerSnapshot = getSnapshot(), workInProgressRoot === null)
            throw Error(formatProdErrorMessage(349));
          (workInProgressRootRenderLanes & 127) !== 0 || pushStoreConsistencyCheck(fiber, getSnapshot, getServerSnapshot);
        }
        hook.memoizedState = getServerSnapshot;
        var inst = { value: getServerSnapshot, getSnapshot };
        return hook.queue = inst, mountEffect(subscribeToStore.bind(null, fiber, inst, subscribe), [
          subscribe
        ]), fiber.flags |= 2048, pushSimpleEffect(
          9,
          { destroy: void 0 },
          updateStoreInstance.bind(
            null,
            fiber,
            inst,
            getServerSnapshot,
            getSnapshot
          ),
          null
        ), getServerSnapshot;
      },
      useId: function() {
        var hook = mountWorkInProgressHook(), identifierPrefix = workInProgressRoot.identifierPrefix;
        if (isHydrating) {
          var JSCompiler_inline_result = treeContextOverflow, idWithLeadingBit = treeContextId;
          JSCompiler_inline_result = (idWithLeadingBit & ~(1 << 32 - clz32(idWithLeadingBit) - 1)).toString(32) + JSCompiler_inline_result, identifierPrefix = "_" + identifierPrefix + "R_" + JSCompiler_inline_result, JSCompiler_inline_result = localIdCounter++, 0 < JSCompiler_inline_result && (identifierPrefix += "H" + JSCompiler_inline_result.toString(32)), identifierPrefix += "_";
        } else
          JSCompiler_inline_result = globalClientIdCounter++, identifierPrefix = "_" + identifierPrefix + "r_" + JSCompiler_inline_result.toString(32) + "_";
        return hook.memoizedState = identifierPrefix;
      },
      useHostTransitionStatus,
      useFormState: mountActionState,
      useActionState: mountActionState,
      useOptimistic: function(passthrough) {
        var hook = mountWorkInProgressHook();
        hook.memoizedState = hook.baseState = passthrough;
        var queue = {
          pending: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: null,
          lastRenderedState: null
        };
        return hook.queue = queue, hook = dispatchOptimisticSetState.bind(
          null,
          currentlyRenderingFiber,
          !0,
          queue
        ), queue.dispatch = hook, [passthrough, hook];
      },
      useMemoCache,
      useCacheRefresh: function() {
        return mountWorkInProgressHook().memoizedState = refreshCache.bind(
          null,
          currentlyRenderingFiber
        );
      },
      useEffectEvent: function(callback) {
        var hook = mountWorkInProgressHook(), ref = { impl: callback };
        return hook.memoizedState = ref, function() {
          if ((executionContext & 2) !== 0)
            throw Error(formatProdErrorMessage(440));
          return ref.impl.apply(void 0, arguments);
        };
      }
    }, HooksDispatcherOnUpdate = {
      readContext,
      use,
      useCallback: updateCallback,
      useContext: readContext,
      useEffect: updateEffect,
      useImperativeHandle: updateImperativeHandle,
      useInsertionEffect: updateInsertionEffect,
      useLayoutEffect: updateLayoutEffect,
      useMemo: updateMemo,
      useReducer: updateReducer,
      useRef: updateRef,
      useState: function() {
        return updateReducer(basicStateReducer);
      },
      useDebugValue: mountDebugValue,
      useDeferredValue: function(value, initialValue) {
        var hook = updateWorkInProgressHook();
        return updateDeferredValueImpl(
          hook,
          currentHook.memoizedState,
          value,
          initialValue
        );
      },
      useTransition: function() {
        var booleanOrThenable = updateReducer(basicStateReducer)[0], start3 = updateWorkInProgressHook().memoizedState;
        return [
          typeof booleanOrThenable == "boolean" ? booleanOrThenable : useThenable(booleanOrThenable),
          start3
        ];
      },
      useSyncExternalStore: updateSyncExternalStore,
      useId: updateId,
      useHostTransitionStatus,
      useFormState: updateActionState,
      useActionState: updateActionState,
      useOptimistic: function(passthrough, reducer) {
        var hook = updateWorkInProgressHook();
        return updateOptimisticImpl(hook, currentHook, passthrough, reducer);
      },
      useMemoCache,
      useCacheRefresh: updateRefresh
    };
    HooksDispatcherOnUpdate.useEffectEvent = updateEvent;
    var HooksDispatcherOnRerender = {
      readContext,
      use,
      useCallback: updateCallback,
      useContext: readContext,
      useEffect: updateEffect,
      useImperativeHandle: updateImperativeHandle,
      useInsertionEffect: updateInsertionEffect,
      useLayoutEffect: updateLayoutEffect,
      useMemo: updateMemo,
      useReducer: rerenderReducer,
      useRef: updateRef,
      useState: function() {
        return rerenderReducer(basicStateReducer);
      },
      useDebugValue: mountDebugValue,
      useDeferredValue: function(value, initialValue) {
        var hook = updateWorkInProgressHook();
        return currentHook === null ? mountDeferredValueImpl(hook, value, initialValue) : updateDeferredValueImpl(
          hook,
          currentHook.memoizedState,
          value,
          initialValue
        );
      },
      useTransition: function() {
        var booleanOrThenable = rerenderReducer(basicStateReducer)[0], start3 = updateWorkInProgressHook().memoizedState;
        return [
          typeof booleanOrThenable == "boolean" ? booleanOrThenable : useThenable(booleanOrThenable),
          start3
        ];
      },
      useSyncExternalStore: updateSyncExternalStore,
      useId: updateId,
      useHostTransitionStatus,
      useFormState: rerenderActionState,
      useActionState: rerenderActionState,
      useOptimistic: function(passthrough, reducer) {
        var hook = updateWorkInProgressHook();
        return currentHook !== null ? updateOptimisticImpl(hook, currentHook, passthrough, reducer) : (hook.baseState = passthrough, [passthrough, hook.queue.dispatch]);
      },
      useMemoCache,
      useCacheRefresh: updateRefresh
    };
    HooksDispatcherOnRerender.useEffectEvent = updateEvent;
    function applyDerivedStateFromProps(workInProgress2, ctor, getDerivedStateFromProps, nextProps) {
      ctor = workInProgress2.memoizedState, getDerivedStateFromProps = getDerivedStateFromProps(nextProps, ctor), getDerivedStateFromProps = getDerivedStateFromProps == null ? ctor : assign({}, ctor, getDerivedStateFromProps), workInProgress2.memoizedState = getDerivedStateFromProps, workInProgress2.lanes === 0 && (workInProgress2.updateQueue.baseState = getDerivedStateFromProps);
    }
    var classComponentUpdater = {
      enqueueSetState: function(inst, payload, callback) {
        inst = inst._reactInternals;
        var lane = requestUpdateLane(), update = createUpdate(lane);
        update.payload = payload, callback != null && (update.callback = callback), payload = enqueueUpdate(inst, update, lane), payload !== null && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
      },
      enqueueReplaceState: function(inst, payload, callback) {
        inst = inst._reactInternals;
        var lane = requestUpdateLane(), update = createUpdate(lane);
        update.tag = 1, update.payload = payload, callback != null && (update.callback = callback), payload = enqueueUpdate(inst, update, lane), payload !== null && (scheduleUpdateOnFiber(payload, inst, lane), entangleTransitions(payload, inst, lane));
      },
      enqueueForceUpdate: function(inst, callback) {
        inst = inst._reactInternals;
        var lane = requestUpdateLane(), update = createUpdate(lane);
        update.tag = 2, callback != null && (update.callback = callback), callback = enqueueUpdate(inst, update, lane), callback !== null && (scheduleUpdateOnFiber(callback, inst, lane), entangleTransitions(callback, inst, lane));
      }
    };
    function checkShouldComponentUpdate(workInProgress2, ctor, oldProps, newProps, oldState, newState, nextContext) {
      return workInProgress2 = workInProgress2.stateNode, typeof workInProgress2.shouldComponentUpdate == "function" ? workInProgress2.shouldComponentUpdate(newProps, newState, nextContext) : ctor.prototype && ctor.prototype.isPureReactComponent ? !shallowEqual(oldProps, newProps) || !shallowEqual(oldState, newState) : !0;
    }
    function callComponentWillReceiveProps(workInProgress2, instance, newProps, nextContext) {
      workInProgress2 = instance.state, typeof instance.componentWillReceiveProps == "function" && instance.componentWillReceiveProps(newProps, nextContext), typeof instance.UNSAFE_componentWillReceiveProps == "function" && instance.UNSAFE_componentWillReceiveProps(newProps, nextContext), instance.state !== workInProgress2 && classComponentUpdater.enqueueReplaceState(instance, instance.state, null);
    }
    function resolveClassComponentProps(Component, baseProps) {
      var newProps = baseProps;
      if ("ref" in baseProps) {
        newProps = {};
        for (var propName in baseProps)
          propName !== "ref" && (newProps[propName] = baseProps[propName]);
      }
      if (Component = Component.defaultProps) {
        newProps === baseProps && (newProps = assign({}, newProps));
        for (var propName$73 in Component)
          newProps[propName$73] === void 0 && (newProps[propName$73] = Component[propName$73]);
      }
      return newProps;
    }
    function defaultOnUncaughtError(error) {
      reportGlobalError(error);
    }
    function defaultOnCaughtError(error) {
      console.error(error);
    }
    function defaultOnRecoverableError(error) {
      reportGlobalError(error);
    }
    function logUncaughtError(root2, errorInfo) {
      try {
        var onUncaughtError = root2.onUncaughtError;
        onUncaughtError(errorInfo.value, { componentStack: errorInfo.stack });
      } catch (e$74) {
        setTimeout(function() {
          throw e$74;
        });
      }
    }
    function logCaughtError(root2, boundary, errorInfo) {
      try {
        var onCaughtError = root2.onCaughtError;
        onCaughtError(errorInfo.value, {
          componentStack: errorInfo.stack,
          errorBoundary: boundary.tag === 1 ? boundary.stateNode : null
        });
      } catch (e$75) {
        setTimeout(function() {
          throw e$75;
        });
      }
    }
    function createRootErrorUpdate(root2, errorInfo, lane) {
      return lane = createUpdate(lane), lane.tag = 3, lane.payload = { element: null }, lane.callback = function() {
        logUncaughtError(root2, errorInfo);
      }, lane;
    }
    function createClassErrorUpdate(lane) {
      return lane = createUpdate(lane), lane.tag = 3, lane;
    }
    function initializeClassErrorUpdate(update, root2, fiber, errorInfo) {
      var getDerivedStateFromError = fiber.type.getDerivedStateFromError;
      if (typeof getDerivedStateFromError == "function") {
        var error = errorInfo.value;
        update.payload = function() {
          return getDerivedStateFromError(error);
        }, update.callback = function() {
          logCaughtError(root2, fiber, errorInfo);
        };
      }
      var inst = fiber.stateNode;
      inst !== null && typeof inst.componentDidCatch == "function" && (update.callback = function() {
        logCaughtError(root2, fiber, errorInfo), typeof getDerivedStateFromError != "function" && (legacyErrorBoundariesThatAlreadyFailed === null ? legacyErrorBoundariesThatAlreadyFailed = /* @__PURE__ */ new Set([this]) : legacyErrorBoundariesThatAlreadyFailed.add(this));
        var stack = errorInfo.stack;
        this.componentDidCatch(errorInfo.value, {
          componentStack: stack !== null ? stack : ""
        });
      });
    }
    function throwException(root2, returnFiber, sourceFiber, value, rootRenderLanes) {
      if (sourceFiber.flags |= 32768, value !== null && typeof value == "object" && typeof value.then == "function") {
        if (returnFiber = sourceFiber.alternate, returnFiber !== null && propagateParentContextChanges(
          returnFiber,
          sourceFiber,
          rootRenderLanes,
          !0
        ), sourceFiber = suspenseHandlerStackCursor.current, sourceFiber !== null) {
          switch (sourceFiber.tag) {
            case 31:
            case 13:
              return shellBoundary === null ? renderDidSuspendDelayIfPossible() : sourceFiber.alternate === null && workInProgressRootExitStatus === 0 && (workInProgressRootExitStatus = 3), sourceFiber.flags &= -257, sourceFiber.flags |= 65536, sourceFiber.lanes = rootRenderLanes, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, returnFiber === null ? sourceFiber.updateQueue = /* @__PURE__ */ new Set([value]) : returnFiber.add(value), attachPingListener(root2, value, rootRenderLanes)), !1;
            case 22:
              return sourceFiber.flags |= 65536, value === noopSuspenseyCommitThenable ? sourceFiber.flags |= 16384 : (returnFiber = sourceFiber.updateQueue, returnFiber === null ? (returnFiber = {
                transitions: null,
                markerInstances: null,
                retryQueue: /* @__PURE__ */ new Set([value])
              }, sourceFiber.updateQueue = returnFiber) : (sourceFiber = returnFiber.retryQueue, sourceFiber === null ? returnFiber.retryQueue = /* @__PURE__ */ new Set([value]) : sourceFiber.add(value)), attachPingListener(root2, value, rootRenderLanes)), !1;
          }
          throw Error(formatProdErrorMessage(435, sourceFiber.tag));
        }
        return attachPingListener(root2, value, rootRenderLanes), renderDidSuspendDelayIfPossible(), !1;
      }
      if (isHydrating)
        return returnFiber = suspenseHandlerStackCursor.current, returnFiber !== null ? ((returnFiber.flags & 65536) === 0 && (returnFiber.flags |= 256), returnFiber.flags |= 65536, returnFiber.lanes = rootRenderLanes, value !== HydrationMismatchException && (root2 = Error(formatProdErrorMessage(422), { cause: value }), queueHydrationError(createCapturedValueAtFiber(root2, sourceFiber)))) : (value !== HydrationMismatchException && (returnFiber = Error(formatProdErrorMessage(423), {
          cause: value
        }), queueHydrationError(
          createCapturedValueAtFiber(returnFiber, sourceFiber)
        )), root2 = root2.current.alternate, root2.flags |= 65536, rootRenderLanes &= -rootRenderLanes, root2.lanes |= rootRenderLanes, value = createCapturedValueAtFiber(value, sourceFiber), rootRenderLanes = createRootErrorUpdate(
          root2.stateNode,
          value,
          rootRenderLanes
        ), enqueueCapturedUpdate(root2, rootRenderLanes), workInProgressRootExitStatus !== 4 && (workInProgressRootExitStatus = 2)), !1;
      var wrapperError = Error(formatProdErrorMessage(520), { cause: value });
      if (wrapperError = createCapturedValueAtFiber(wrapperError, sourceFiber), workInProgressRootConcurrentErrors === null ? workInProgressRootConcurrentErrors = [wrapperError] : workInProgressRootConcurrentErrors.push(wrapperError), workInProgressRootExitStatus !== 4 && (workInProgressRootExitStatus = 2), returnFiber === null) return !0;
      value = createCapturedValueAtFiber(value, sourceFiber), sourceFiber = returnFiber;
      do {
        switch (sourceFiber.tag) {
          case 3:
            return sourceFiber.flags |= 65536, root2 = rootRenderLanes & -rootRenderLanes, sourceFiber.lanes |= root2, root2 = createRootErrorUpdate(sourceFiber.stateNode, value, root2), enqueueCapturedUpdate(sourceFiber, root2), !1;
          case 1:
            if (returnFiber = sourceFiber.type, wrapperError = sourceFiber.stateNode, (sourceFiber.flags & 128) === 0 && (typeof returnFiber.getDerivedStateFromError == "function" || wrapperError !== null && typeof wrapperError.componentDidCatch == "function" && (legacyErrorBoundariesThatAlreadyFailed === null || !legacyErrorBoundariesThatAlreadyFailed.has(wrapperError))))
              return sourceFiber.flags |= 65536, rootRenderLanes &= -rootRenderLanes, sourceFiber.lanes |= rootRenderLanes, rootRenderLanes = createClassErrorUpdate(rootRenderLanes), initializeClassErrorUpdate(
                rootRenderLanes,
                root2,
                sourceFiber,
                value
              ), enqueueCapturedUpdate(sourceFiber, rootRenderLanes), !1;
        }
        sourceFiber = sourceFiber.return;
      } while (sourceFiber !== null);
      return !1;
    }
    var SelectiveHydrationException = Error(formatProdErrorMessage(461)), didReceiveUpdate = !1;
    function reconcileChildren(current, workInProgress2, nextChildren, renderLanes2) {
      workInProgress2.child = current === null ? mountChildFibers(workInProgress2, null, nextChildren, renderLanes2) : reconcileChildFibers(
        workInProgress2,
        current.child,
        nextChildren,
        renderLanes2
      );
    }
    function updateForwardRef(current, workInProgress2, Component, nextProps, renderLanes2) {
      Component = Component.render;
      var ref = workInProgress2.ref;
      if ("ref" in nextProps) {
        var propsWithoutRef = {};
        for (var key in nextProps)
          key !== "ref" && (propsWithoutRef[key] = nextProps[key]);
      } else propsWithoutRef = nextProps;
      return prepareToReadContext(workInProgress2), nextProps = renderWithHooks(
        current,
        workInProgress2,
        Component,
        propsWithoutRef,
        ref,
        renderLanes2
      ), key = checkDidRenderIdHook(), current !== null && !didReceiveUpdate ? (bailoutHooks(current, workInProgress2, renderLanes2), bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2)) : (isHydrating && key && pushMaterializedTreeId(workInProgress2), workInProgress2.flags |= 1, reconcileChildren(current, workInProgress2, nextProps, renderLanes2), workInProgress2.child);
    }
    function updateMemoComponent(current, workInProgress2, Component, nextProps, renderLanes2) {
      if (current === null) {
        var type = Component.type;
        return typeof type == "function" && !shouldConstruct(type) && type.defaultProps === void 0 && Component.compare === null ? (workInProgress2.tag = 15, workInProgress2.type = type, updateSimpleMemoComponent(
          current,
          workInProgress2,
          type,
          nextProps,
          renderLanes2
        )) : (current = createFiberFromTypeAndProps(
          Component.type,
          null,
          nextProps,
          workInProgress2,
          workInProgress2.mode,
          renderLanes2
        ), current.ref = workInProgress2.ref, current.return = workInProgress2, workInProgress2.child = current);
      }
      if (type = current.child, !checkScheduledUpdateOrContext(current, renderLanes2)) {
        var prevProps = type.memoizedProps;
        if (Component = Component.compare, Component = Component !== null ? Component : shallowEqual, Component(prevProps, nextProps) && current.ref === workInProgress2.ref)
          return bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
      }
      return workInProgress2.flags |= 1, current = createWorkInProgress(type, nextProps), current.ref = workInProgress2.ref, current.return = workInProgress2, workInProgress2.child = current;
    }
    function updateSimpleMemoComponent(current, workInProgress2, Component, nextProps, renderLanes2) {
      if (current !== null) {
        var prevProps = current.memoizedProps;
        if (shallowEqual(prevProps, nextProps) && current.ref === workInProgress2.ref)
          if (didReceiveUpdate = !1, workInProgress2.pendingProps = nextProps = prevProps, checkScheduledUpdateOrContext(current, renderLanes2))
            (current.flags & 131072) !== 0 && (didReceiveUpdate = !0);
          else
            return workInProgress2.lanes = current.lanes, bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
      }
      return updateFunctionComponent(
        current,
        workInProgress2,
        Component,
        nextProps,
        renderLanes2
      );
    }
    function updateOffscreenComponent(current, workInProgress2, renderLanes2, nextProps) {
      var nextChildren = nextProps.children, prevState = current !== null ? current.memoizedState : null;
      if (current === null && workInProgress2.stateNode === null && (workInProgress2.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), nextProps.mode === "hidden") {
        if ((workInProgress2.flags & 128) !== 0) {
          if (prevState = prevState !== null ? prevState.baseLanes | renderLanes2 : renderLanes2, current !== null) {
            for (nextProps = workInProgress2.child = current.child, nextChildren = 0; nextProps !== null; )
              nextChildren = nextChildren | nextProps.lanes | nextProps.childLanes, nextProps = nextProps.sibling;
            nextProps = nextChildren & ~prevState;
          } else nextProps = 0, workInProgress2.child = null;
          return deferHiddenOffscreenComponent(
            current,
            workInProgress2,
            prevState,
            renderLanes2,
            nextProps
          );
        }
        if ((renderLanes2 & 536870912) !== 0)
          workInProgress2.memoizedState = { baseLanes: 0, cachePool: null }, current !== null && pushTransition(
            workInProgress2,
            prevState !== null ? prevState.cachePool : null
          ), prevState !== null ? pushHiddenContext(workInProgress2, prevState) : reuseHiddenContextOnStack(), pushOffscreenSuspenseHandler(workInProgress2);
        else
          return nextProps = workInProgress2.lanes = 536870912, deferHiddenOffscreenComponent(
            current,
            workInProgress2,
            prevState !== null ? prevState.baseLanes | renderLanes2 : renderLanes2,
            renderLanes2,
            nextProps
          );
      } else
        prevState !== null ? (pushTransition(workInProgress2, prevState.cachePool), pushHiddenContext(workInProgress2, prevState), reuseSuspenseHandlerOnStack(workInProgress2), workInProgress2.memoizedState = null) : (current !== null && pushTransition(workInProgress2, null), reuseHiddenContextOnStack(), reuseSuspenseHandlerOnStack(workInProgress2));
      return reconcileChildren(current, workInProgress2, nextChildren, renderLanes2), workInProgress2.child;
    }
    function bailoutOffscreenComponent(current, workInProgress2) {
      return current !== null && current.tag === 22 || workInProgress2.stateNode !== null || (workInProgress2.stateNode = {
        _visibility: 1,
        _pendingMarkers: null,
        _retryCache: null,
        _transitions: null
      }), workInProgress2.sibling;
    }
    function deferHiddenOffscreenComponent(current, workInProgress2, nextBaseLanes, renderLanes2, remainingChildLanes) {
      var JSCompiler_inline_result = peekCacheFromPool();
      return JSCompiler_inline_result = JSCompiler_inline_result === null ? null : { parent: CacheContext._currentValue, pool: JSCompiler_inline_result }, workInProgress2.memoizedState = {
        baseLanes: nextBaseLanes,
        cachePool: JSCompiler_inline_result
      }, current !== null && pushTransition(workInProgress2, null), reuseHiddenContextOnStack(), pushOffscreenSuspenseHandler(workInProgress2), current !== null && propagateParentContextChanges(current, workInProgress2, renderLanes2, !0), workInProgress2.childLanes = remainingChildLanes, null;
    }
    function mountActivityChildren(workInProgress2, nextProps) {
      return nextProps = mountWorkInProgressOffscreenFiber(
        { mode: nextProps.mode, children: nextProps.children },
        workInProgress2.mode
      ), nextProps.ref = workInProgress2.ref, workInProgress2.child = nextProps, nextProps.return = workInProgress2, nextProps;
    }
    function retryActivityComponentWithoutHydrating(current, workInProgress2, renderLanes2) {
      return reconcileChildFibers(workInProgress2, current.child, null, renderLanes2), current = mountActivityChildren(workInProgress2, workInProgress2.pendingProps), current.flags |= 2, popSuspenseHandler(workInProgress2), workInProgress2.memoizedState = null, current;
    }
    function updateActivityComponent(current, workInProgress2, renderLanes2) {
      var nextProps = workInProgress2.pendingProps, didSuspend = (workInProgress2.flags & 128) !== 0;
      if (workInProgress2.flags &= -129, current === null) {
        if (isHydrating) {
          if (nextProps.mode === "hidden")
            return current = mountActivityChildren(workInProgress2, nextProps), workInProgress2.lanes = 536870912, bailoutOffscreenComponent(null, current);
          if (pushDehydratedActivitySuspenseHandler(workInProgress2), (current = nextHydratableInstance) ? (current = canHydrateHydrationBoundary(
            current,
            rootOrSingletonContext
          ), current = current !== null && current.data === "&" ? current : null, current !== null && (workInProgress2.memoizedState = {
            dehydrated: current,
            treeContext: treeContextProvider !== null ? { id: treeContextId, overflow: treeContextOverflow } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, renderLanes2 = createFiberFromDehydratedFragment(current), renderLanes2.return = workInProgress2, workInProgress2.child = renderLanes2, hydrationParentFiber = workInProgress2, nextHydratableInstance = null)) : current = null, current === null) throw throwOnHydrationMismatch(workInProgress2);
          return workInProgress2.lanes = 536870912, null;
        }
        return mountActivityChildren(workInProgress2, nextProps);
      }
      var prevState = current.memoizedState;
      if (prevState !== null) {
        var dehydrated = prevState.dehydrated;
        if (pushDehydratedActivitySuspenseHandler(workInProgress2), didSuspend)
          if (workInProgress2.flags & 256)
            workInProgress2.flags &= -257, workInProgress2 = retryActivityComponentWithoutHydrating(
              current,
              workInProgress2,
              renderLanes2
            );
          else if (workInProgress2.memoizedState !== null)
            workInProgress2.child = current.child, workInProgress2.flags |= 128, workInProgress2 = null;
          else throw Error(formatProdErrorMessage(558));
        else if (didReceiveUpdate || propagateParentContextChanges(current, workInProgress2, renderLanes2, !1), didSuspend = (renderLanes2 & current.childLanes) !== 0, didReceiveUpdate || didSuspend) {
          if (nextProps = workInProgressRoot, nextProps !== null && (dehydrated = getBumpedLaneForHydration(nextProps, renderLanes2), dehydrated !== 0 && dehydrated !== prevState.retryLane))
            throw prevState.retryLane = dehydrated, enqueueConcurrentRenderForLane(current, dehydrated), scheduleUpdateOnFiber(nextProps, current, dehydrated), SelectiveHydrationException;
          renderDidSuspendDelayIfPossible(), workInProgress2 = retryActivityComponentWithoutHydrating(
            current,
            workInProgress2,
            renderLanes2
          );
        } else
          current = prevState.treeContext, nextHydratableInstance = getNextHydratable(dehydrated.nextSibling), hydrationParentFiber = workInProgress2, isHydrating = !0, hydrationErrors = null, rootOrSingletonContext = !1, current !== null && restoreSuspendedTreeContext(workInProgress2, current), workInProgress2 = mountActivityChildren(workInProgress2, nextProps), workInProgress2.flags |= 4096;
        return workInProgress2;
      }
      return current = createWorkInProgress(current.child, {
        mode: nextProps.mode,
        children: nextProps.children
      }), current.ref = workInProgress2.ref, workInProgress2.child = current, current.return = workInProgress2, current;
    }
    function markRef(current, workInProgress2) {
      var ref = workInProgress2.ref;
      if (ref === null)
        current !== null && current.ref !== null && (workInProgress2.flags |= 4194816);
      else {
        if (typeof ref != "function" && typeof ref != "object")
          throw Error(formatProdErrorMessage(284));
        (current === null || current.ref !== ref) && (workInProgress2.flags |= 4194816);
      }
    }
    function updateFunctionComponent(current, workInProgress2, Component, nextProps, renderLanes2) {
      return prepareToReadContext(workInProgress2), Component = renderWithHooks(
        current,
        workInProgress2,
        Component,
        nextProps,
        void 0,
        renderLanes2
      ), nextProps = checkDidRenderIdHook(), current !== null && !didReceiveUpdate ? (bailoutHooks(current, workInProgress2, renderLanes2), bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2)) : (isHydrating && nextProps && pushMaterializedTreeId(workInProgress2), workInProgress2.flags |= 1, reconcileChildren(current, workInProgress2, Component, renderLanes2), workInProgress2.child);
    }
    function replayFunctionComponent(current, workInProgress2, nextProps, Component, secondArg, renderLanes2) {
      return prepareToReadContext(workInProgress2), workInProgress2.updateQueue = null, nextProps = renderWithHooksAgain(
        workInProgress2,
        Component,
        nextProps,
        secondArg
      ), finishRenderingHooks(current), Component = checkDidRenderIdHook(), current !== null && !didReceiveUpdate ? (bailoutHooks(current, workInProgress2, renderLanes2), bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2)) : (isHydrating && Component && pushMaterializedTreeId(workInProgress2), workInProgress2.flags |= 1, reconcileChildren(current, workInProgress2, nextProps, renderLanes2), workInProgress2.child);
    }
    function updateClassComponent(current, workInProgress2, Component, nextProps, renderLanes2) {
      if (prepareToReadContext(workInProgress2), workInProgress2.stateNode === null) {
        var context = emptyContextObject, contextType = Component.contextType;
        typeof contextType == "object" && contextType !== null && (context = readContext(contextType)), context = new Component(nextProps, context), workInProgress2.memoizedState = context.state !== null && context.state !== void 0 ? context.state : null, context.updater = classComponentUpdater, workInProgress2.stateNode = context, context._reactInternals = workInProgress2, context = workInProgress2.stateNode, context.props = nextProps, context.state = workInProgress2.memoizedState, context.refs = {}, initializeUpdateQueue(workInProgress2), contextType = Component.contextType, context.context = typeof contextType == "object" && contextType !== null ? readContext(contextType) : emptyContextObject, context.state = workInProgress2.memoizedState, contextType = Component.getDerivedStateFromProps, typeof contextType == "function" && (applyDerivedStateFromProps(
          workInProgress2,
          Component,
          contextType,
          nextProps
        ), context.state = workInProgress2.memoizedState), typeof Component.getDerivedStateFromProps == "function" || typeof context.getSnapshotBeforeUpdate == "function" || typeof context.UNSAFE_componentWillMount != "function" && typeof context.componentWillMount != "function" || (contextType = context.state, typeof context.componentWillMount == "function" && context.componentWillMount(), typeof context.UNSAFE_componentWillMount == "function" && context.UNSAFE_componentWillMount(), contextType !== context.state && classComponentUpdater.enqueueReplaceState(context, context.state, null), processUpdateQueue(workInProgress2, nextProps, context, renderLanes2), suspendIfUpdateReadFromEntangledAsyncAction(), context.state = workInProgress2.memoizedState), typeof context.componentDidMount == "function" && (workInProgress2.flags |= 4194308), nextProps = !0;
      } else if (current === null) {
        context = workInProgress2.stateNode;
        var unresolvedOldProps = workInProgress2.memoizedProps, oldProps = resolveClassComponentProps(Component, unresolvedOldProps);
        context.props = oldProps;
        var oldContext = context.context, contextType$jscomp$0 = Component.contextType;
        contextType = emptyContextObject, typeof contextType$jscomp$0 == "object" && contextType$jscomp$0 !== null && (contextType = readContext(contextType$jscomp$0));
        var getDerivedStateFromProps = Component.getDerivedStateFromProps;
        contextType$jscomp$0 = typeof getDerivedStateFromProps == "function" || typeof context.getSnapshotBeforeUpdate == "function", unresolvedOldProps = workInProgress2.pendingProps !== unresolvedOldProps, contextType$jscomp$0 || typeof context.UNSAFE_componentWillReceiveProps != "function" && typeof context.componentWillReceiveProps != "function" || (unresolvedOldProps || oldContext !== contextType) && callComponentWillReceiveProps(
          workInProgress2,
          context,
          nextProps,
          contextType
        ), hasForceUpdate = !1;
        var oldState = workInProgress2.memoizedState;
        context.state = oldState, processUpdateQueue(workInProgress2, nextProps, context, renderLanes2), suspendIfUpdateReadFromEntangledAsyncAction(), oldContext = workInProgress2.memoizedState, unresolvedOldProps || oldState !== oldContext || hasForceUpdate ? (typeof getDerivedStateFromProps == "function" && (applyDerivedStateFromProps(
          workInProgress2,
          Component,
          getDerivedStateFromProps,
          nextProps
        ), oldContext = workInProgress2.memoizedState), (oldProps = hasForceUpdate || checkShouldComponentUpdate(
          workInProgress2,
          Component,
          oldProps,
          nextProps,
          oldState,
          oldContext,
          contextType
        )) ? (contextType$jscomp$0 || typeof context.UNSAFE_componentWillMount != "function" && typeof context.componentWillMount != "function" || (typeof context.componentWillMount == "function" && context.componentWillMount(), typeof context.UNSAFE_componentWillMount == "function" && context.UNSAFE_componentWillMount()), typeof context.componentDidMount == "function" && (workInProgress2.flags |= 4194308)) : (typeof context.componentDidMount == "function" && (workInProgress2.flags |= 4194308), workInProgress2.memoizedProps = nextProps, workInProgress2.memoizedState = oldContext), context.props = nextProps, context.state = oldContext, context.context = contextType, nextProps = oldProps) : (typeof context.componentDidMount == "function" && (workInProgress2.flags |= 4194308), nextProps = !1);
      } else {
        context = workInProgress2.stateNode, cloneUpdateQueue(current, workInProgress2), contextType = workInProgress2.memoizedProps, contextType$jscomp$0 = resolveClassComponentProps(Component, contextType), context.props = contextType$jscomp$0, getDerivedStateFromProps = workInProgress2.pendingProps, oldState = context.context, oldContext = Component.contextType, oldProps = emptyContextObject, typeof oldContext == "object" && oldContext !== null && (oldProps = readContext(oldContext)), unresolvedOldProps = Component.getDerivedStateFromProps, (oldContext = typeof unresolvedOldProps == "function" || typeof context.getSnapshotBeforeUpdate == "function") || typeof context.UNSAFE_componentWillReceiveProps != "function" && typeof context.componentWillReceiveProps != "function" || (contextType !== getDerivedStateFromProps || oldState !== oldProps) && callComponentWillReceiveProps(
          workInProgress2,
          context,
          nextProps,
          oldProps
        ), hasForceUpdate = !1, oldState = workInProgress2.memoizedState, context.state = oldState, processUpdateQueue(workInProgress2, nextProps, context, renderLanes2), suspendIfUpdateReadFromEntangledAsyncAction();
        var newState = workInProgress2.memoizedState;
        contextType !== getDerivedStateFromProps || oldState !== newState || hasForceUpdate || current !== null && current.dependencies !== null && checkIfContextChanged(current.dependencies) ? (typeof unresolvedOldProps == "function" && (applyDerivedStateFromProps(
          workInProgress2,
          Component,
          unresolvedOldProps,
          nextProps
        ), newState = workInProgress2.memoizedState), (contextType$jscomp$0 = hasForceUpdate || checkShouldComponentUpdate(
          workInProgress2,
          Component,
          contextType$jscomp$0,
          nextProps,
          oldState,
          newState,
          oldProps
        ) || current !== null && current.dependencies !== null && checkIfContextChanged(current.dependencies)) ? (oldContext || typeof context.UNSAFE_componentWillUpdate != "function" && typeof context.componentWillUpdate != "function" || (typeof context.componentWillUpdate == "function" && context.componentWillUpdate(nextProps, newState, oldProps), typeof context.UNSAFE_componentWillUpdate == "function" && context.UNSAFE_componentWillUpdate(
          nextProps,
          newState,
          oldProps
        )), typeof context.componentDidUpdate == "function" && (workInProgress2.flags |= 4), typeof context.getSnapshotBeforeUpdate == "function" && (workInProgress2.flags |= 1024)) : (typeof context.componentDidUpdate != "function" || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress2.flags |= 4), typeof context.getSnapshotBeforeUpdate != "function" || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress2.flags |= 1024), workInProgress2.memoizedProps = nextProps, workInProgress2.memoizedState = newState), context.props = nextProps, context.state = newState, context.context = oldProps, nextProps = contextType$jscomp$0) : (typeof context.componentDidUpdate != "function" || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress2.flags |= 4), typeof context.getSnapshotBeforeUpdate != "function" || contextType === current.memoizedProps && oldState === current.memoizedState || (workInProgress2.flags |= 1024), nextProps = !1);
      }
      return context = nextProps, markRef(current, workInProgress2), nextProps = (workInProgress2.flags & 128) !== 0, context || nextProps ? (context = workInProgress2.stateNode, Component = nextProps && typeof Component.getDerivedStateFromError != "function" ? null : context.render(), workInProgress2.flags |= 1, current !== null && nextProps ? (workInProgress2.child = reconcileChildFibers(
        workInProgress2,
        current.child,
        null,
        renderLanes2
      ), workInProgress2.child = reconcileChildFibers(
        workInProgress2,
        null,
        Component,
        renderLanes2
      )) : reconcileChildren(current, workInProgress2, Component, renderLanes2), workInProgress2.memoizedState = context.state, current = workInProgress2.child) : current = bailoutOnAlreadyFinishedWork(
        current,
        workInProgress2,
        renderLanes2
      ), current;
    }
    function mountHostRootWithoutHydrating(current, workInProgress2, nextChildren, renderLanes2) {
      return resetHydrationState(), workInProgress2.flags |= 256, reconcileChildren(current, workInProgress2, nextChildren, renderLanes2), workInProgress2.child;
    }
    var SUSPENDED_MARKER = {
      dehydrated: null,
      treeContext: null,
      retryLane: 0,
      hydrationErrors: null
    };
    function mountSuspenseOffscreenState(renderLanes2) {
      return { baseLanes: renderLanes2, cachePool: getSuspendedCache() };
    }
    function getRemainingWorkInPrimaryTree(current, primaryTreeDidDefer, renderLanes2) {
      return current = current !== null ? current.childLanes & ~renderLanes2 : 0, primaryTreeDidDefer && (current |= workInProgressDeferredLane), current;
    }
    function updateSuspenseComponent(current, workInProgress2, renderLanes2) {
      var nextProps = workInProgress2.pendingProps, showFallback = !1, didSuspend = (workInProgress2.flags & 128) !== 0, JSCompiler_temp;
      if ((JSCompiler_temp = didSuspend) || (JSCompiler_temp = current !== null && current.memoizedState === null ? !1 : (suspenseStackCursor.current & 2) !== 0), JSCompiler_temp && (showFallback = !0, workInProgress2.flags &= -129), JSCompiler_temp = (workInProgress2.flags & 32) !== 0, workInProgress2.flags &= -33, current === null) {
        if (isHydrating) {
          if (showFallback ? pushPrimaryTreeSuspenseHandler(workInProgress2) : reuseSuspenseHandlerOnStack(workInProgress2), (current = nextHydratableInstance) ? (current = canHydrateHydrationBoundary(
            current,
            rootOrSingletonContext
          ), current = current !== null && current.data !== "&" ? current : null, current !== null && (workInProgress2.memoizedState = {
            dehydrated: current,
            treeContext: treeContextProvider !== null ? { id: treeContextId, overflow: treeContextOverflow } : null,
            retryLane: 536870912,
            hydrationErrors: null
          }, renderLanes2 = createFiberFromDehydratedFragment(current), renderLanes2.return = workInProgress2, workInProgress2.child = renderLanes2, hydrationParentFiber = workInProgress2, nextHydratableInstance = null)) : current = null, current === null) throw throwOnHydrationMismatch(workInProgress2);
          return isSuspenseInstanceFallback(current) ? workInProgress2.lanes = 32 : workInProgress2.lanes = 536870912, null;
        }
        var nextPrimaryChildren = nextProps.children;
        return nextProps = nextProps.fallback, showFallback ? (reuseSuspenseHandlerOnStack(workInProgress2), showFallback = workInProgress2.mode, nextPrimaryChildren = mountWorkInProgressOffscreenFiber(
          { mode: "hidden", children: nextPrimaryChildren },
          showFallback
        ), nextProps = createFiberFromFragment(
          nextProps,
          showFallback,
          renderLanes2,
          null
        ), nextPrimaryChildren.return = workInProgress2, nextProps.return = workInProgress2, nextPrimaryChildren.sibling = nextProps, workInProgress2.child = nextPrimaryChildren, nextProps = workInProgress2.child, nextProps.memoizedState = mountSuspenseOffscreenState(renderLanes2), nextProps.childLanes = getRemainingWorkInPrimaryTree(
          current,
          JSCompiler_temp,
          renderLanes2
        ), workInProgress2.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(null, nextProps)) : (pushPrimaryTreeSuspenseHandler(workInProgress2), mountSuspensePrimaryChildren(workInProgress2, nextPrimaryChildren));
      }
      var prevState = current.memoizedState;
      if (prevState !== null && (nextPrimaryChildren = prevState.dehydrated, nextPrimaryChildren !== null)) {
        if (didSuspend)
          workInProgress2.flags & 256 ? (pushPrimaryTreeSuspenseHandler(workInProgress2), workInProgress2.flags &= -257, workInProgress2 = retrySuspenseComponentWithoutHydrating(
            current,
            workInProgress2,
            renderLanes2
          )) : workInProgress2.memoizedState !== null ? (reuseSuspenseHandlerOnStack(workInProgress2), workInProgress2.child = current.child, workInProgress2.flags |= 128, workInProgress2 = null) : (reuseSuspenseHandlerOnStack(workInProgress2), nextPrimaryChildren = nextProps.fallback, showFallback = workInProgress2.mode, nextProps = mountWorkInProgressOffscreenFiber(
            { mode: "visible", children: nextProps.children },
            showFallback
          ), nextPrimaryChildren = createFiberFromFragment(
            nextPrimaryChildren,
            showFallback,
            renderLanes2,
            null
          ), nextPrimaryChildren.flags |= 2, nextProps.return = workInProgress2, nextPrimaryChildren.return = workInProgress2, nextProps.sibling = nextPrimaryChildren, workInProgress2.child = nextProps, reconcileChildFibers(
            workInProgress2,
            current.child,
            null,
            renderLanes2
          ), nextProps = workInProgress2.child, nextProps.memoizedState = mountSuspenseOffscreenState(renderLanes2), nextProps.childLanes = getRemainingWorkInPrimaryTree(
            current,
            JSCompiler_temp,
            renderLanes2
          ), workInProgress2.memoizedState = SUSPENDED_MARKER, workInProgress2 = bailoutOffscreenComponent(null, nextProps));
        else if (pushPrimaryTreeSuspenseHandler(workInProgress2), isSuspenseInstanceFallback(nextPrimaryChildren)) {
          if (JSCompiler_temp = nextPrimaryChildren.nextSibling && nextPrimaryChildren.nextSibling.dataset, JSCompiler_temp) var digest = JSCompiler_temp.dgst;
          JSCompiler_temp = digest, nextProps = Error(formatProdErrorMessage(419)), nextProps.stack = "", nextProps.digest = JSCompiler_temp, queueHydrationError({ value: nextProps, source: null, stack: null }), workInProgress2 = retrySuspenseComponentWithoutHydrating(
            current,
            workInProgress2,
            renderLanes2
          );
        } else if (didReceiveUpdate || propagateParentContextChanges(current, workInProgress2, renderLanes2, !1), JSCompiler_temp = (renderLanes2 & current.childLanes) !== 0, didReceiveUpdate || JSCompiler_temp) {
          if (JSCompiler_temp = workInProgressRoot, JSCompiler_temp !== null && (nextProps = getBumpedLaneForHydration(JSCompiler_temp, renderLanes2), nextProps !== 0 && nextProps !== prevState.retryLane))
            throw prevState.retryLane = nextProps, enqueueConcurrentRenderForLane(current, nextProps), scheduleUpdateOnFiber(JSCompiler_temp, current, nextProps), SelectiveHydrationException;
          isSuspenseInstancePending(nextPrimaryChildren) || renderDidSuspendDelayIfPossible(), workInProgress2 = retrySuspenseComponentWithoutHydrating(
            current,
            workInProgress2,
            renderLanes2
          );
        } else
          isSuspenseInstancePending(nextPrimaryChildren) ? (workInProgress2.flags |= 192, workInProgress2.child = current.child, workInProgress2 = null) : (current = prevState.treeContext, nextHydratableInstance = getNextHydratable(
            nextPrimaryChildren.nextSibling
          ), hydrationParentFiber = workInProgress2, isHydrating = !0, hydrationErrors = null, rootOrSingletonContext = !1, current !== null && restoreSuspendedTreeContext(workInProgress2, current), workInProgress2 = mountSuspensePrimaryChildren(
            workInProgress2,
            nextProps.children
          ), workInProgress2.flags |= 4096);
        return workInProgress2;
      }
      return showFallback ? (reuseSuspenseHandlerOnStack(workInProgress2), nextPrimaryChildren = nextProps.fallback, showFallback = workInProgress2.mode, prevState = current.child, digest = prevState.sibling, nextProps = createWorkInProgress(prevState, {
        mode: "hidden",
        children: nextProps.children
      }), nextProps.subtreeFlags = prevState.subtreeFlags & 65011712, digest !== null ? nextPrimaryChildren = createWorkInProgress(
        digest,
        nextPrimaryChildren
      ) : (nextPrimaryChildren = createFiberFromFragment(
        nextPrimaryChildren,
        showFallback,
        renderLanes2,
        null
      ), nextPrimaryChildren.flags |= 2), nextPrimaryChildren.return = workInProgress2, nextProps.return = workInProgress2, nextProps.sibling = nextPrimaryChildren, workInProgress2.child = nextProps, bailoutOffscreenComponent(null, nextProps), nextProps = workInProgress2.child, nextPrimaryChildren = current.child.memoizedState, nextPrimaryChildren === null ? nextPrimaryChildren = mountSuspenseOffscreenState(renderLanes2) : (showFallback = nextPrimaryChildren.cachePool, showFallback !== null ? (prevState = CacheContext._currentValue, showFallback = showFallback.parent !== prevState ? { parent: prevState, pool: prevState } : showFallback) : showFallback = getSuspendedCache(), nextPrimaryChildren = {
        baseLanes: nextPrimaryChildren.baseLanes | renderLanes2,
        cachePool: showFallback
      }), nextProps.memoizedState = nextPrimaryChildren, nextProps.childLanes = getRemainingWorkInPrimaryTree(
        current,
        JSCompiler_temp,
        renderLanes2
      ), workInProgress2.memoizedState = SUSPENDED_MARKER, bailoutOffscreenComponent(current.child, nextProps)) : (pushPrimaryTreeSuspenseHandler(workInProgress2), renderLanes2 = current.child, current = renderLanes2.sibling, renderLanes2 = createWorkInProgress(renderLanes2, {
        mode: "visible",
        children: nextProps.children
      }), renderLanes2.return = workInProgress2, renderLanes2.sibling = null, current !== null && (JSCompiler_temp = workInProgress2.deletions, JSCompiler_temp === null ? (workInProgress2.deletions = [current], workInProgress2.flags |= 16) : JSCompiler_temp.push(current)), workInProgress2.child = renderLanes2, workInProgress2.memoizedState = null, renderLanes2);
    }
    function mountSuspensePrimaryChildren(workInProgress2, primaryChildren) {
      return primaryChildren = mountWorkInProgressOffscreenFiber(
        { mode: "visible", children: primaryChildren },
        workInProgress2.mode
      ), primaryChildren.return = workInProgress2, workInProgress2.child = primaryChildren;
    }
    function mountWorkInProgressOffscreenFiber(offscreenProps, mode) {
      return offscreenProps = createFiberImplClass(22, offscreenProps, null, mode), offscreenProps.lanes = 0, offscreenProps;
    }
    function retrySuspenseComponentWithoutHydrating(current, workInProgress2, renderLanes2) {
      return reconcileChildFibers(workInProgress2, current.child, null, renderLanes2), current = mountSuspensePrimaryChildren(
        workInProgress2,
        workInProgress2.pendingProps.children
      ), current.flags |= 2, workInProgress2.memoizedState = null, current;
    }
    function scheduleSuspenseWorkOnFiber(fiber, renderLanes2, propagationRoot) {
      fiber.lanes |= renderLanes2;
      var alternate = fiber.alternate;
      alternate !== null && (alternate.lanes |= renderLanes2), scheduleContextWorkOnParentPath(fiber.return, renderLanes2, propagationRoot);
    }
    function initSuspenseListRenderState(workInProgress2, isBackwards, tail, lastContentRow, tailMode, treeForkCount2) {
      var renderState = workInProgress2.memoizedState;
      renderState === null ? workInProgress2.memoizedState = {
        isBackwards,
        rendering: null,
        renderingStartTime: 0,
        last: lastContentRow,
        tail,
        tailMode,
        treeForkCount: treeForkCount2
      } : (renderState.isBackwards = isBackwards, renderState.rendering = null, renderState.renderingStartTime = 0, renderState.last = lastContentRow, renderState.tail = tail, renderState.tailMode = tailMode, renderState.treeForkCount = treeForkCount2);
    }
    function updateSuspenseListComponent(current, workInProgress2, renderLanes2) {
      var nextProps = workInProgress2.pendingProps, revealOrder = nextProps.revealOrder, tailMode = nextProps.tail;
      nextProps = nextProps.children;
      var suspenseContext = suspenseStackCursor.current, shouldForceFallback = (suspenseContext & 2) !== 0;
      if (shouldForceFallback ? (suspenseContext = suspenseContext & 1 | 2, workInProgress2.flags |= 128) : suspenseContext &= 1, push(suspenseStackCursor, suspenseContext), reconcileChildren(current, workInProgress2, nextProps, renderLanes2), nextProps = isHydrating ? treeForkCount : 0, !shouldForceFallback && current !== null && (current.flags & 128) !== 0)
        a: for (current = workInProgress2.child; current !== null; ) {
          if (current.tag === 13)
            current.memoizedState !== null && scheduleSuspenseWorkOnFiber(current, renderLanes2, workInProgress2);
          else if (current.tag === 19)
            scheduleSuspenseWorkOnFiber(current, renderLanes2, workInProgress2);
          else if (current.child !== null) {
            current.child.return = current, current = current.child;
            continue;
          }
          if (current === workInProgress2) break a;
          for (; current.sibling === null; ) {
            if (current.return === null || current.return === workInProgress2)
              break a;
            current = current.return;
          }
          current.sibling.return = current.return, current = current.sibling;
        }
      switch (revealOrder) {
        case "forwards":
          for (renderLanes2 = workInProgress2.child, revealOrder = null; renderLanes2 !== null; )
            current = renderLanes2.alternate, current !== null && findFirstSuspended(current) === null && (revealOrder = renderLanes2), renderLanes2 = renderLanes2.sibling;
          renderLanes2 = revealOrder, renderLanes2 === null ? (revealOrder = workInProgress2.child, workInProgress2.child = null) : (revealOrder = renderLanes2.sibling, renderLanes2.sibling = null), initSuspenseListRenderState(
            workInProgress2,
            !1,
            revealOrder,
            renderLanes2,
            tailMode,
            nextProps
          );
          break;
        case "backwards":
        case "unstable_legacy-backwards":
          for (renderLanes2 = null, revealOrder = workInProgress2.child, workInProgress2.child = null; revealOrder !== null; ) {
            if (current = revealOrder.alternate, current !== null && findFirstSuspended(current) === null) {
              workInProgress2.child = revealOrder;
              break;
            }
            current = revealOrder.sibling, revealOrder.sibling = renderLanes2, renderLanes2 = revealOrder, revealOrder = current;
          }
          initSuspenseListRenderState(
            workInProgress2,
            !0,
            renderLanes2,
            null,
            tailMode,
            nextProps
          );
          break;
        case "together":
          initSuspenseListRenderState(
            workInProgress2,
            !1,
            null,
            null,
            void 0,
            nextProps
          );
          break;
        default:
          workInProgress2.memoizedState = null;
      }
      return workInProgress2.child;
    }
    function bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2) {
      if (current !== null && (workInProgress2.dependencies = current.dependencies), workInProgressRootSkippedLanes |= workInProgress2.lanes, (renderLanes2 & workInProgress2.childLanes) === 0)
        if (current !== null) {
          if (propagateParentContextChanges(
            current,
            workInProgress2,
            renderLanes2,
            !1
          ), (renderLanes2 & workInProgress2.childLanes) === 0)
            return null;
        } else return null;
      if (current !== null && workInProgress2.child !== current.child)
        throw Error(formatProdErrorMessage(153));
      if (workInProgress2.child !== null) {
        for (current = workInProgress2.child, renderLanes2 = createWorkInProgress(current, current.pendingProps), workInProgress2.child = renderLanes2, renderLanes2.return = workInProgress2; current.sibling !== null; )
          current = current.sibling, renderLanes2 = renderLanes2.sibling = createWorkInProgress(current, current.pendingProps), renderLanes2.return = workInProgress2;
        renderLanes2.sibling = null;
      }
      return workInProgress2.child;
    }
    function checkScheduledUpdateOrContext(current, renderLanes2) {
      return (current.lanes & renderLanes2) !== 0 ? !0 : (current = current.dependencies, !!(current !== null && checkIfContextChanged(current)));
    }
    function attemptEarlyBailoutIfNoScheduledUpdate(current, workInProgress2, renderLanes2) {
      switch (workInProgress2.tag) {
        case 3:
          pushHostContainer(workInProgress2, workInProgress2.stateNode.containerInfo), pushProvider(workInProgress2, CacheContext, current.memoizedState.cache), resetHydrationState();
          break;
        case 27:
        case 5:
          pushHostContext(workInProgress2);
          break;
        case 4:
          pushHostContainer(workInProgress2, workInProgress2.stateNode.containerInfo);
          break;
        case 10:
          pushProvider(
            workInProgress2,
            workInProgress2.type,
            workInProgress2.memoizedProps.value
          );
          break;
        case 31:
          if (workInProgress2.memoizedState !== null)
            return workInProgress2.flags |= 128, pushDehydratedActivitySuspenseHandler(workInProgress2), null;
          break;
        case 13:
          var state$102 = workInProgress2.memoizedState;
          if (state$102 !== null)
            return state$102.dehydrated !== null ? (pushPrimaryTreeSuspenseHandler(workInProgress2), workInProgress2.flags |= 128, null) : (renderLanes2 & workInProgress2.child.childLanes) !== 0 ? updateSuspenseComponent(current, workInProgress2, renderLanes2) : (pushPrimaryTreeSuspenseHandler(workInProgress2), current = bailoutOnAlreadyFinishedWork(
              current,
              workInProgress2,
              renderLanes2
            ), current !== null ? current.sibling : null);
          pushPrimaryTreeSuspenseHandler(workInProgress2);
          break;
        case 19:
          var didSuspendBefore = (current.flags & 128) !== 0;
          if (state$102 = (renderLanes2 & workInProgress2.childLanes) !== 0, state$102 || (propagateParentContextChanges(
            current,
            workInProgress2,
            renderLanes2,
            !1
          ), state$102 = (renderLanes2 & workInProgress2.childLanes) !== 0), didSuspendBefore) {
            if (state$102)
              return updateSuspenseListComponent(
                current,
                workInProgress2,
                renderLanes2
              );
            workInProgress2.flags |= 128;
          }
          if (didSuspendBefore = workInProgress2.memoizedState, didSuspendBefore !== null && (didSuspendBefore.rendering = null, didSuspendBefore.tail = null, didSuspendBefore.lastEffect = null), push(suspenseStackCursor, suspenseStackCursor.current), state$102) break;
          return null;
        case 22:
          return workInProgress2.lanes = 0, updateOffscreenComponent(
            current,
            workInProgress2,
            renderLanes2,
            workInProgress2.pendingProps
          );
        case 24:
          pushProvider(workInProgress2, CacheContext, current.memoizedState.cache);
      }
      return bailoutOnAlreadyFinishedWork(current, workInProgress2, renderLanes2);
    }
    function beginWork(current, workInProgress2, renderLanes2) {
      if (current !== null)
        if (current.memoizedProps !== workInProgress2.pendingProps)
          didReceiveUpdate = !0;
        else {
          if (!checkScheduledUpdateOrContext(current, renderLanes2) && (workInProgress2.flags & 128) === 0)
            return didReceiveUpdate = !1, attemptEarlyBailoutIfNoScheduledUpdate(
              current,
              workInProgress2,
              renderLanes2
            );
          didReceiveUpdate = (current.flags & 131072) !== 0;
        }
      else
        didReceiveUpdate = !1, isHydrating && (workInProgress2.flags & 1048576) !== 0 && pushTreeId(workInProgress2, treeForkCount, workInProgress2.index);
      switch (workInProgress2.lanes = 0, workInProgress2.tag) {
        case 16:
          a: {
            var props = workInProgress2.pendingProps;
            if (current = resolveLazy(workInProgress2.elementType), workInProgress2.type = current, typeof current == "function")
              shouldConstruct(current) ? (props = resolveClassComponentProps(current, props), workInProgress2.tag = 1, workInProgress2 = updateClassComponent(
                null,
                workInProgress2,
                current,
                props,
                renderLanes2
              )) : (workInProgress2.tag = 0, workInProgress2 = updateFunctionComponent(
                null,
                workInProgress2,
                current,
                props,
                renderLanes2
              ));
            else {
              if (current != null) {
                var $$typeof = current.$$typeof;
                if ($$typeof === REACT_FORWARD_REF_TYPE) {
                  workInProgress2.tag = 11, workInProgress2 = updateForwardRef(
                    null,
                    workInProgress2,
                    current,
                    props,
                    renderLanes2
                  );
                  break a;
                } else if ($$typeof === REACT_MEMO_TYPE) {
                  workInProgress2.tag = 14, workInProgress2 = updateMemoComponent(
                    null,
                    workInProgress2,
                    current,
                    props,
                    renderLanes2
                  );
                  break a;
                }
              }
              throw workInProgress2 = getComponentNameFromType(current) || current, Error(formatProdErrorMessage(306, workInProgress2, ""));
            }
          }
          return workInProgress2;
        case 0:
          return updateFunctionComponent(
            current,
            workInProgress2,
            workInProgress2.type,
            workInProgress2.pendingProps,
            renderLanes2
          );
        case 1:
          return props = workInProgress2.type, $$typeof = resolveClassComponentProps(
            props,
            workInProgress2.pendingProps
          ), updateClassComponent(
            current,
            workInProgress2,
            props,
            $$typeof,
            renderLanes2
          );
        case 3:
          a: {
            if (pushHostContainer(
              workInProgress2,
              workInProgress2.stateNode.containerInfo
            ), current === null) throw Error(formatProdErrorMessage(387));
            props = workInProgress2.pendingProps;
            var prevState = workInProgress2.memoizedState;
            $$typeof = prevState.element, cloneUpdateQueue(current, workInProgress2), processUpdateQueue(workInProgress2, props, null, renderLanes2);
            var nextState = workInProgress2.memoizedState;
            if (props = nextState.cache, pushProvider(workInProgress2, CacheContext, props), props !== prevState.cache && propagateContextChanges(
              workInProgress2,
              [CacheContext],
              renderLanes2,
              !0
            ), suspendIfUpdateReadFromEntangledAsyncAction(), props = nextState.element, prevState.isDehydrated)
              if (prevState = {
                element: props,
                isDehydrated: !1,
                cache: nextState.cache
              }, workInProgress2.updateQueue.baseState = prevState, workInProgress2.memoizedState = prevState, workInProgress2.flags & 256) {
                workInProgress2 = mountHostRootWithoutHydrating(
                  current,
                  workInProgress2,
                  props,
                  renderLanes2
                );
                break a;
              } else if (props !== $$typeof) {
                $$typeof = createCapturedValueAtFiber(
                  Error(formatProdErrorMessage(424)),
                  workInProgress2
                ), queueHydrationError($$typeof), workInProgress2 = mountHostRootWithoutHydrating(
                  current,
                  workInProgress2,
                  props,
                  renderLanes2
                );
                break a;
              } else
                for (current = workInProgress2.stateNode.containerInfo, current.nodeType === 9 ? current = current.body : current = current.nodeName === "HTML" ? current.ownerDocument.body : current, nextHydratableInstance = getNextHydratable(current.firstChild), hydrationParentFiber = workInProgress2, isHydrating = !0, hydrationErrors = null, rootOrSingletonContext = !0, renderLanes2 = mountChildFibers(
                  workInProgress2,
                  null,
                  props,
                  renderLanes2
                ), workInProgress2.child = renderLanes2; renderLanes2; )
                  renderLanes2.flags = renderLanes2.flags & -3 | 4096, renderLanes2 = renderLanes2.sibling;
            else {
              if (resetHydrationState(), props === $$typeof) {
                workInProgress2 = bailoutOnAlreadyFinishedWork(
                  current,
                  workInProgress2,
                  renderLanes2
                );
                break a;
              }
              reconcileChildren(current, workInProgress2, props, renderLanes2);
            }
            workInProgress2 = workInProgress2.child;
          }
          return workInProgress2;
        case 26:
          return markRef(current, workInProgress2), current === null ? (renderLanes2 = getResource(
            workInProgress2.type,
            null,
            workInProgress2.pendingProps,
            null
          )) ? workInProgress2.memoizedState = renderLanes2 : isHydrating || (renderLanes2 = workInProgress2.type, current = workInProgress2.pendingProps, props = getOwnerDocumentFromRootContainer(
            rootInstanceStackCursor.current
          ).createElement(renderLanes2), props[internalInstanceKey] = workInProgress2, props[internalPropsKey] = current, setInitialProperties(props, renderLanes2, current), markNodeAsHoistable(props), workInProgress2.stateNode = props) : workInProgress2.memoizedState = getResource(
            workInProgress2.type,
            current.memoizedProps,
            workInProgress2.pendingProps,
            current.memoizedState
          ), null;
        case 27:
          return pushHostContext(workInProgress2), current === null && isHydrating && (props = workInProgress2.stateNode = resolveSingletonInstance(
            workInProgress2.type,
            workInProgress2.pendingProps,
            rootInstanceStackCursor.current
          ), hydrationParentFiber = workInProgress2, rootOrSingletonContext = !0, $$typeof = nextHydratableInstance, isSingletonScope(workInProgress2.type) ? (previousHydratableOnEnteringScopedSingleton = $$typeof, nextHydratableInstance = getNextHydratable(props.firstChild)) : nextHydratableInstance = $$typeof), reconcileChildren(
            current,
            workInProgress2,
            workInProgress2.pendingProps.children,
            renderLanes2
          ), markRef(current, workInProgress2), current === null && (workInProgress2.flags |= 4194304), workInProgress2.child;
        case 5:
          return current === null && isHydrating && (($$typeof = props = nextHydratableInstance) && (props = canHydrateInstance(
            props,
            workInProgress2.type,
            workInProgress2.pendingProps,
            rootOrSingletonContext
          ), props !== null ? (workInProgress2.stateNode = props, hydrationParentFiber = workInProgress2, nextHydratableInstance = getNextHydratable(props.firstChild), rootOrSingletonContext = !1, $$typeof = !0) : $$typeof = !1), $$typeof || throwOnHydrationMismatch(workInProgress2)), pushHostContext(workInProgress2), $$typeof = workInProgress2.type, prevState = workInProgress2.pendingProps, nextState = current !== null ? current.memoizedProps : null, props = prevState.children, shouldSetTextContent($$typeof, prevState) ? props = null : nextState !== null && shouldSetTextContent($$typeof, nextState) && (workInProgress2.flags |= 32), workInProgress2.memoizedState !== null && ($$typeof = renderWithHooks(
            current,
            workInProgress2,
            TransitionAwareHostComponent,
            null,
            null,
            renderLanes2
          ), HostTransitionContext._currentValue = $$typeof), markRef(current, workInProgress2), reconcileChildren(current, workInProgress2, props, renderLanes2), workInProgress2.child;
        case 6:
          return current === null && isHydrating && ((current = renderLanes2 = nextHydratableInstance) && (renderLanes2 = canHydrateTextInstance(
            renderLanes2,
            workInProgress2.pendingProps,
            rootOrSingletonContext
          ), renderLanes2 !== null ? (workInProgress2.stateNode = renderLanes2, hydrationParentFiber = workInProgress2, nextHydratableInstance = null, current = !0) : current = !1), current || throwOnHydrationMismatch(workInProgress2)), null;
        case 13:
          return updateSuspenseComponent(current, workInProgress2, renderLanes2);
        case 4:
          return pushHostContainer(
            workInProgress2,
            workInProgress2.stateNode.containerInfo
          ), props = workInProgress2.pendingProps, current === null ? workInProgress2.child = reconcileChildFibers(
            workInProgress2,
            null,
            props,
            renderLanes2
          ) : reconcileChildren(current, workInProgress2, props, renderLanes2), workInProgress2.child;
        case 11:
          return updateForwardRef(
            current,
            workInProgress2,
            workInProgress2.type,
            workInProgress2.pendingProps,
            renderLanes2
          );
        case 7:
          return reconcileChildren(
            current,
            workInProgress2,
            workInProgress2.pendingProps,
            renderLanes2
          ), workInProgress2.child;
        case 8:
          return reconcileChildren(
            current,
            workInProgress2,
            workInProgress2.pendingProps.children,
            renderLanes2
          ), workInProgress2.child;
        case 12:
          return reconcileChildren(
            current,
            workInProgress2,
            workInProgress2.pendingProps.children,
            renderLanes2
          ), workInProgress2.child;
        case 10:
          return props = workInProgress2.pendingProps, pushProvider(workInProgress2, workInProgress2.type, props.value), reconcileChildren(current, workInProgress2, props.children, renderLanes2), workInProgress2.child;
        case 9:
          return $$typeof = workInProgress2.type._context, props = workInProgress2.pendingProps.children, prepareToReadContext(workInProgress2), $$typeof = readContext($$typeof), props = props($$typeof), workInProgress2.flags |= 1, reconcileChildren(current, workInProgress2, props, renderLanes2), workInProgress2.child;
        case 14:
          return updateMemoComponent(
            current,
            workInProgress2,
            workInProgress2.type,
            workInProgress2.pendingProps,
            renderLanes2
          );
        case 15:
          return updateSimpleMemoComponent(
            current,
            workInProgress2,
            workInProgress2.type,
            workInProgress2.pendingProps,
            renderLanes2
          );
        case 19:
          return updateSuspenseListComponent(current, workInProgress2, renderLanes2);
        case 31:
          return updateActivityComponent(current, workInProgress2, renderLanes2);
        case 22:
          return updateOffscreenComponent(
            current,
            workInProgress2,
            renderLanes2,
            workInProgress2.pendingProps
          );
        case 24:
          return prepareToReadContext(workInProgress2), props = readContext(CacheContext), current === null ? ($$typeof = peekCacheFromPool(), $$typeof === null && ($$typeof = workInProgressRoot, prevState = createCache(), $$typeof.pooledCache = prevState, prevState.refCount++, prevState !== null && ($$typeof.pooledCacheLanes |= renderLanes2), $$typeof = prevState), workInProgress2.memoizedState = { parent: props, cache: $$typeof }, initializeUpdateQueue(workInProgress2), pushProvider(workInProgress2, CacheContext, $$typeof)) : ((current.lanes & renderLanes2) !== 0 && (cloneUpdateQueue(current, workInProgress2), processUpdateQueue(workInProgress2, null, null, renderLanes2), suspendIfUpdateReadFromEntangledAsyncAction()), $$typeof = current.memoizedState, prevState = workInProgress2.memoizedState, $$typeof.parent !== props ? ($$typeof = { parent: props, cache: props }, workInProgress2.memoizedState = $$typeof, workInProgress2.lanes === 0 && (workInProgress2.memoizedState = workInProgress2.updateQueue.baseState = $$typeof), pushProvider(workInProgress2, CacheContext, props)) : (props = prevState.cache, pushProvider(workInProgress2, CacheContext, props), props !== $$typeof.cache && propagateContextChanges(
            workInProgress2,
            [CacheContext],
            renderLanes2,
            !0
          ))), reconcileChildren(
            current,
            workInProgress2,
            workInProgress2.pendingProps.children,
            renderLanes2
          ), workInProgress2.child;
        case 29:
          throw workInProgress2.pendingProps;
      }
      throw Error(formatProdErrorMessage(156, workInProgress2.tag));
    }
    function markUpdate(workInProgress2) {
      workInProgress2.flags |= 4;
    }
    function preloadInstanceAndSuspendIfNeeded(workInProgress2, type, oldProps, newProps, renderLanes2) {
      if ((type = (workInProgress2.mode & 32) !== 0) && (type = !1), type) {
        if (workInProgress2.flags |= 16777216, (renderLanes2 & 335544128) === renderLanes2)
          if (workInProgress2.stateNode.complete) workInProgress2.flags |= 8192;
          else if (shouldRemainOnPreviousScreen()) workInProgress2.flags |= 8192;
          else
            throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
      } else workInProgress2.flags &= -16777217;
    }
    function preloadResourceAndSuspendIfNeeded(workInProgress2, resource) {
      if (resource.type !== "stylesheet" || (resource.state.loading & 4) !== 0)
        workInProgress2.flags &= -16777217;
      else if (workInProgress2.flags |= 16777216, !preloadResource(resource))
        if (shouldRemainOnPreviousScreen()) workInProgress2.flags |= 8192;
        else
          throw suspendedThenable = noopSuspenseyCommitThenable, SuspenseyCommitException;
    }
    function scheduleRetryEffect(workInProgress2, retryQueue) {
      retryQueue !== null && (workInProgress2.flags |= 4), workInProgress2.flags & 16384 && (retryQueue = workInProgress2.tag !== 22 ? claimNextRetryLane() : 536870912, workInProgress2.lanes |= retryQueue, workInProgressSuspendedRetryLanes |= retryQueue);
    }
    function cutOffTailIfNeeded(renderState, hasRenderedATailFallback) {
      if (!isHydrating)
        switch (renderState.tailMode) {
          case "hidden":
            hasRenderedATailFallback = renderState.tail;
            for (var lastTailNode = null; hasRenderedATailFallback !== null; )
              hasRenderedATailFallback.alternate !== null && (lastTailNode = hasRenderedATailFallback), hasRenderedATailFallback = hasRenderedATailFallback.sibling;
            lastTailNode === null ? renderState.tail = null : lastTailNode.sibling = null;
            break;
          case "collapsed":
            lastTailNode = renderState.tail;
            for (var lastTailNode$106 = null; lastTailNode !== null; )
              lastTailNode.alternate !== null && (lastTailNode$106 = lastTailNode), lastTailNode = lastTailNode.sibling;
            lastTailNode$106 === null ? hasRenderedATailFallback || renderState.tail === null ? renderState.tail = null : renderState.tail.sibling = null : lastTailNode$106.sibling = null;
        }
    }
    function bubbleProperties(completedWork) {
      var didBailout = completedWork.alternate !== null && completedWork.alternate.child === completedWork.child, newChildLanes = 0, subtreeFlags = 0;
      if (didBailout)
        for (var child$107 = completedWork.child; child$107 !== null; )
          newChildLanes |= child$107.lanes | child$107.childLanes, subtreeFlags |= child$107.subtreeFlags & 65011712, subtreeFlags |= child$107.flags & 65011712, child$107.return = completedWork, child$107 = child$107.sibling;
      else
        for (child$107 = completedWork.child; child$107 !== null; )
          newChildLanes |= child$107.lanes | child$107.childLanes, subtreeFlags |= child$107.subtreeFlags, subtreeFlags |= child$107.flags, child$107.return = completedWork, child$107 = child$107.sibling;
      return completedWork.subtreeFlags |= subtreeFlags, completedWork.childLanes = newChildLanes, didBailout;
    }
    function completeWork(current, workInProgress2, renderLanes2) {
      var newProps = workInProgress2.pendingProps;
      switch (popTreeContext(workInProgress2), workInProgress2.tag) {
        case 16:
        case 15:
        case 0:
        case 11:
        case 7:
        case 8:
        case 12:
        case 9:
        case 14:
          return bubbleProperties(workInProgress2), null;
        case 1:
          return bubbleProperties(workInProgress2), null;
        case 3:
          return renderLanes2 = workInProgress2.stateNode, newProps = null, current !== null && (newProps = current.memoizedState.cache), workInProgress2.memoizedState.cache !== newProps && (workInProgress2.flags |= 2048), popProvider(CacheContext), popHostContainer(), renderLanes2.pendingContext && (renderLanes2.context = renderLanes2.pendingContext, renderLanes2.pendingContext = null), (current === null || current.child === null) && (popHydrationState(workInProgress2) ? markUpdate(workInProgress2) : current === null || current.memoizedState.isDehydrated && (workInProgress2.flags & 256) === 0 || (workInProgress2.flags |= 1024, upgradeHydrationErrorsToRecoverable())), bubbleProperties(workInProgress2), null;
        case 26:
          var type = workInProgress2.type, nextResource = workInProgress2.memoizedState;
          return current === null ? (markUpdate(workInProgress2), nextResource !== null ? (bubbleProperties(workInProgress2), preloadResourceAndSuspendIfNeeded(workInProgress2, nextResource)) : (bubbleProperties(workInProgress2), preloadInstanceAndSuspendIfNeeded(
            workInProgress2,
            type,
            null,
            newProps,
            renderLanes2
          ))) : nextResource ? nextResource !== current.memoizedState ? (markUpdate(workInProgress2), bubbleProperties(workInProgress2), preloadResourceAndSuspendIfNeeded(workInProgress2, nextResource)) : (bubbleProperties(workInProgress2), workInProgress2.flags &= -16777217) : (current = current.memoizedProps, current !== newProps && markUpdate(workInProgress2), bubbleProperties(workInProgress2), preloadInstanceAndSuspendIfNeeded(
            workInProgress2,
            type,
            current,
            newProps,
            renderLanes2
          )), null;
        case 27:
          if (popHostContext(workInProgress2), renderLanes2 = rootInstanceStackCursor.current, type = workInProgress2.type, current !== null && workInProgress2.stateNode != null)
            current.memoizedProps !== newProps && markUpdate(workInProgress2);
          else {
            if (!newProps) {
              if (workInProgress2.stateNode === null)
                throw Error(formatProdErrorMessage(166));
              return bubbleProperties(workInProgress2), null;
            }
            current = contextStackCursor.current, popHydrationState(workInProgress2) ? prepareToHydrateHostInstance(workInProgress2, current) : (current = resolveSingletonInstance(type, newProps, renderLanes2), workInProgress2.stateNode = current, markUpdate(workInProgress2));
          }
          return bubbleProperties(workInProgress2), null;
        case 5:
          if (popHostContext(workInProgress2), type = workInProgress2.type, current !== null && workInProgress2.stateNode != null)
            current.memoizedProps !== newProps && markUpdate(workInProgress2);
          else {
            if (!newProps) {
              if (workInProgress2.stateNode === null)
                throw Error(formatProdErrorMessage(166));
              return bubbleProperties(workInProgress2), null;
            }
            if (nextResource = contextStackCursor.current, popHydrationState(workInProgress2))
              prepareToHydrateHostInstance(workInProgress2, nextResource);
            else {
              var ownerDocument = getOwnerDocumentFromRootContainer(
                rootInstanceStackCursor.current
              );
              switch (nextResource) {
                case 1:
                  nextResource = ownerDocument.createElementNS(
                    "http://www.w3.org/2000/svg",
                    type
                  );
                  break;
                case 2:
                  nextResource = ownerDocument.createElementNS(
                    "http://www.w3.org/1998/Math/MathML",
                    type
                  );
                  break;
                default:
                  switch (type) {
                    case "svg":
                      nextResource = ownerDocument.createElementNS(
                        "http://www.w3.org/2000/svg",
                        type
                      );
                      break;
                    case "math":
                      nextResource = ownerDocument.createElementNS(
                        "http://www.w3.org/1998/Math/MathML",
                        type
                      );
                      break;
                    case "script":
                      nextResource = ownerDocument.createElement("div"), nextResource.innerHTML = "<script><\/script>", nextResource = nextResource.removeChild(
                        nextResource.firstChild
                      );
                      break;
                    case "select":
                      nextResource = typeof newProps.is == "string" ? ownerDocument.createElement("select", {
                        is: newProps.is
                      }) : ownerDocument.createElement("select"), newProps.multiple ? nextResource.multiple = !0 : newProps.size && (nextResource.size = newProps.size);
                      break;
                    default:
                      nextResource = typeof newProps.is == "string" ? ownerDocument.createElement(type, { is: newProps.is }) : ownerDocument.createElement(type);
                  }
              }
              nextResource[internalInstanceKey] = workInProgress2, nextResource[internalPropsKey] = newProps;
              a: for (ownerDocument = workInProgress2.child; ownerDocument !== null; ) {
                if (ownerDocument.tag === 5 || ownerDocument.tag === 6)
                  nextResource.appendChild(ownerDocument.stateNode);
                else if (ownerDocument.tag !== 4 && ownerDocument.tag !== 27 && ownerDocument.child !== null) {
                  ownerDocument.child.return = ownerDocument, ownerDocument = ownerDocument.child;
                  continue;
                }
                if (ownerDocument === workInProgress2) break a;
                for (; ownerDocument.sibling === null; ) {
                  if (ownerDocument.return === null || ownerDocument.return === workInProgress2)
                    break a;
                  ownerDocument = ownerDocument.return;
                }
                ownerDocument.sibling.return = ownerDocument.return, ownerDocument = ownerDocument.sibling;
              }
              workInProgress2.stateNode = nextResource;
              a: switch (setInitialProperties(nextResource, type, newProps), type) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  newProps = !!newProps.autoFocus;
                  break a;
                case "img":
                  newProps = !0;
                  break a;
                default:
                  newProps = !1;
              }
              newProps && markUpdate(workInProgress2);
            }
          }
          return bubbleProperties(workInProgress2), preloadInstanceAndSuspendIfNeeded(
            workInProgress2,
            workInProgress2.type,
            current === null ? null : current.memoizedProps,
            workInProgress2.pendingProps,
            renderLanes2
          ), null;
        case 6:
          if (current && workInProgress2.stateNode != null)
            current.memoizedProps !== newProps && markUpdate(workInProgress2);
          else {
            if (typeof newProps != "string" && workInProgress2.stateNode === null)
              throw Error(formatProdErrorMessage(166));
            if (current = rootInstanceStackCursor.current, popHydrationState(workInProgress2)) {
              if (current = workInProgress2.stateNode, renderLanes2 = workInProgress2.memoizedProps, newProps = null, type = hydrationParentFiber, type !== null)
                switch (type.tag) {
                  case 27:
                  case 5:
                    newProps = type.memoizedProps;
                }
              current[internalInstanceKey] = workInProgress2, current = !!(current.nodeValue === renderLanes2 || newProps !== null && newProps.suppressHydrationWarning === !0 || checkForUnmatchedText(current.nodeValue, renderLanes2)), current || throwOnHydrationMismatch(workInProgress2, !0);
            } else
              current = getOwnerDocumentFromRootContainer(current).createTextNode(
                newProps
              ), current[internalInstanceKey] = workInProgress2, workInProgress2.stateNode = current;
          }
          return bubbleProperties(workInProgress2), null;
        case 31:
          if (renderLanes2 = workInProgress2.memoizedState, current === null || current.memoizedState !== null) {
            if (newProps = popHydrationState(workInProgress2), renderLanes2 !== null) {
              if (current === null) {
                if (!newProps) throw Error(formatProdErrorMessage(318));
                if (current = workInProgress2.memoizedState, current = current !== null ? current.dehydrated : null, !current) throw Error(formatProdErrorMessage(557));
                current[internalInstanceKey] = workInProgress2;
              } else
                resetHydrationState(), (workInProgress2.flags & 128) === 0 && (workInProgress2.memoizedState = null), workInProgress2.flags |= 4;
              bubbleProperties(workInProgress2), current = !1;
            } else
              renderLanes2 = upgradeHydrationErrorsToRecoverable(), current !== null && current.memoizedState !== null && (current.memoizedState.hydrationErrors = renderLanes2), current = !0;
            if (!current)
              return workInProgress2.flags & 256 ? (popSuspenseHandler(workInProgress2), workInProgress2) : (popSuspenseHandler(workInProgress2), null);
            if ((workInProgress2.flags & 128) !== 0)
              throw Error(formatProdErrorMessage(558));
          }
          return bubbleProperties(workInProgress2), null;
        case 13:
          if (newProps = workInProgress2.memoizedState, current === null || current.memoizedState !== null && current.memoizedState.dehydrated !== null) {
            if (type = popHydrationState(workInProgress2), newProps !== null && newProps.dehydrated !== null) {
              if (current === null) {
                if (!type) throw Error(formatProdErrorMessage(318));
                if (type = workInProgress2.memoizedState, type = type !== null ? type.dehydrated : null, !type) throw Error(formatProdErrorMessage(317));
                type[internalInstanceKey] = workInProgress2;
              } else
                resetHydrationState(), (workInProgress2.flags & 128) === 0 && (workInProgress2.memoizedState = null), workInProgress2.flags |= 4;
              bubbleProperties(workInProgress2), type = !1;
            } else
              type = upgradeHydrationErrorsToRecoverable(), current !== null && current.memoizedState !== null && (current.memoizedState.hydrationErrors = type), type = !0;
            if (!type)
              return workInProgress2.flags & 256 ? (popSuspenseHandler(workInProgress2), workInProgress2) : (popSuspenseHandler(workInProgress2), null);
          }
          return popSuspenseHandler(workInProgress2), (workInProgress2.flags & 128) !== 0 ? (workInProgress2.lanes = renderLanes2, workInProgress2) : (renderLanes2 = newProps !== null, current = current !== null && current.memoizedState !== null, renderLanes2 && (newProps = workInProgress2.child, type = null, newProps.alternate !== null && newProps.alternate.memoizedState !== null && newProps.alternate.memoizedState.cachePool !== null && (type = newProps.alternate.memoizedState.cachePool.pool), nextResource = null, newProps.memoizedState !== null && newProps.memoizedState.cachePool !== null && (nextResource = newProps.memoizedState.cachePool.pool), nextResource !== type && (newProps.flags |= 2048)), renderLanes2 !== current && renderLanes2 && (workInProgress2.child.flags |= 8192), scheduleRetryEffect(workInProgress2, workInProgress2.updateQueue), bubbleProperties(workInProgress2), null);
        case 4:
          return popHostContainer(), current === null && listenToAllSupportedEvents(workInProgress2.stateNode.containerInfo), bubbleProperties(workInProgress2), null;
        case 10:
          return popProvider(workInProgress2.type), bubbleProperties(workInProgress2), null;
        case 19:
          if (pop(suspenseStackCursor), newProps = workInProgress2.memoizedState, newProps === null) return bubbleProperties(workInProgress2), null;
          if (type = (workInProgress2.flags & 128) !== 0, nextResource = newProps.rendering, nextResource === null)
            if (type) cutOffTailIfNeeded(newProps, !1);
            else {
              if (workInProgressRootExitStatus !== 0 || current !== null && (current.flags & 128) !== 0)
                for (current = workInProgress2.child; current !== null; ) {
                  if (nextResource = findFirstSuspended(current), nextResource !== null) {
                    for (workInProgress2.flags |= 128, cutOffTailIfNeeded(newProps, !1), current = nextResource.updateQueue, workInProgress2.updateQueue = current, scheduleRetryEffect(workInProgress2, current), workInProgress2.subtreeFlags = 0, current = renderLanes2, renderLanes2 = workInProgress2.child; renderLanes2 !== null; )
                      resetWorkInProgress(renderLanes2, current), renderLanes2 = renderLanes2.sibling;
                    return push(
                      suspenseStackCursor,
                      suspenseStackCursor.current & 1 | 2
                    ), isHydrating && pushTreeFork(workInProgress2, newProps.treeForkCount), workInProgress2.child;
                  }
                  current = current.sibling;
                }
              newProps.tail !== null && now() > workInProgressRootRenderTargetTime && (workInProgress2.flags |= 128, type = !0, cutOffTailIfNeeded(newProps, !1), workInProgress2.lanes = 4194304);
            }
          else {
            if (!type)
              if (current = findFirstSuspended(nextResource), current !== null) {
                if (workInProgress2.flags |= 128, type = !0, current = current.updateQueue, workInProgress2.updateQueue = current, scheduleRetryEffect(workInProgress2, current), cutOffTailIfNeeded(newProps, !0), newProps.tail === null && newProps.tailMode === "hidden" && !nextResource.alternate && !isHydrating)
                  return bubbleProperties(workInProgress2), null;
              } else
                2 * now() - newProps.renderingStartTime > workInProgressRootRenderTargetTime && renderLanes2 !== 536870912 && (workInProgress2.flags |= 128, type = !0, cutOffTailIfNeeded(newProps, !1), workInProgress2.lanes = 4194304);
            newProps.isBackwards ? (nextResource.sibling = workInProgress2.child, workInProgress2.child = nextResource) : (current = newProps.last, current !== null ? current.sibling = nextResource : workInProgress2.child = nextResource, newProps.last = nextResource);
          }
          return newProps.tail !== null ? (current = newProps.tail, newProps.rendering = current, newProps.tail = current.sibling, newProps.renderingStartTime = now(), current.sibling = null, renderLanes2 = suspenseStackCursor.current, push(
            suspenseStackCursor,
            type ? renderLanes2 & 1 | 2 : renderLanes2 & 1
          ), isHydrating && pushTreeFork(workInProgress2, newProps.treeForkCount), current) : (bubbleProperties(workInProgress2), null);
        case 22:
        case 23:
          return popSuspenseHandler(workInProgress2), popHiddenContext(), newProps = workInProgress2.memoizedState !== null, current !== null ? current.memoizedState !== null !== newProps && (workInProgress2.flags |= 8192) : newProps && (workInProgress2.flags |= 8192), newProps ? (renderLanes2 & 536870912) !== 0 && (workInProgress2.flags & 128) === 0 && (bubbleProperties(workInProgress2), workInProgress2.subtreeFlags & 6 && (workInProgress2.flags |= 8192)) : bubbleProperties(workInProgress2), renderLanes2 = workInProgress2.updateQueue, renderLanes2 !== null && scheduleRetryEffect(workInProgress2, renderLanes2.retryQueue), renderLanes2 = null, current !== null && current.memoizedState !== null && current.memoizedState.cachePool !== null && (renderLanes2 = current.memoizedState.cachePool.pool), newProps = null, workInProgress2.memoizedState !== null && workInProgress2.memoizedState.cachePool !== null && (newProps = workInProgress2.memoizedState.cachePool.pool), newProps !== renderLanes2 && (workInProgress2.flags |= 2048), current !== null && pop(resumedCache), null;
        case 24:
          return renderLanes2 = null, current !== null && (renderLanes2 = current.memoizedState.cache), workInProgress2.memoizedState.cache !== renderLanes2 && (workInProgress2.flags |= 2048), popProvider(CacheContext), bubbleProperties(workInProgress2), null;
        case 25:
          return null;
        case 30:
          return null;
      }
      throw Error(formatProdErrorMessage(156, workInProgress2.tag));
    }
    function unwindWork(current, workInProgress2) {
      switch (popTreeContext(workInProgress2), workInProgress2.tag) {
        case 1:
          return current = workInProgress2.flags, current & 65536 ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
        case 3:
          return popProvider(CacheContext), popHostContainer(), current = workInProgress2.flags, (current & 65536) !== 0 && (current & 128) === 0 ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
        case 26:
        case 27:
        case 5:
          return popHostContext(workInProgress2), null;
        case 31:
          if (workInProgress2.memoizedState !== null) {
            if (popSuspenseHandler(workInProgress2), workInProgress2.alternate === null)
              throw Error(formatProdErrorMessage(340));
            resetHydrationState();
          }
          return current = workInProgress2.flags, current & 65536 ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
        case 13:
          if (popSuspenseHandler(workInProgress2), current = workInProgress2.memoizedState, current !== null && current.dehydrated !== null) {
            if (workInProgress2.alternate === null)
              throw Error(formatProdErrorMessage(340));
            resetHydrationState();
          }
          return current = workInProgress2.flags, current & 65536 ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
        case 19:
          return pop(suspenseStackCursor), null;
        case 4:
          return popHostContainer(), null;
        case 10:
          return popProvider(workInProgress2.type), null;
        case 22:
        case 23:
          return popSuspenseHandler(workInProgress2), popHiddenContext(), current !== null && pop(resumedCache), current = workInProgress2.flags, current & 65536 ? (workInProgress2.flags = current & -65537 | 128, workInProgress2) : null;
        case 24:
          return popProvider(CacheContext), null;
        case 25:
          return null;
        default:
          return null;
      }
    }
    function unwindInterruptedWork(current, interruptedWork) {
      switch (popTreeContext(interruptedWork), interruptedWork.tag) {
        case 3:
          popProvider(CacheContext), popHostContainer();
          break;
        case 26:
        case 27:
        case 5:
          popHostContext(interruptedWork);
          break;
        case 4:
          popHostContainer();
          break;
        case 31:
          interruptedWork.memoizedState !== null && popSuspenseHandler(interruptedWork);
          break;
        case 13:
          popSuspenseHandler(interruptedWork);
          break;
        case 19:
          pop(suspenseStackCursor);
          break;
        case 10:
          popProvider(interruptedWork.type);
          break;
        case 22:
        case 23:
          popSuspenseHandler(interruptedWork), popHiddenContext(), current !== null && pop(resumedCache);
          break;
        case 24:
          popProvider(CacheContext);
      }
    }
    function commitHookEffectListMount(flags, finishedWork) {
      try {
        var updateQueue = finishedWork.updateQueue, lastEffect = updateQueue !== null ? updateQueue.lastEffect : null;
        if (lastEffect !== null) {
          var firstEffect = lastEffect.next;
          updateQueue = firstEffect;
          do {
            if ((updateQueue.tag & flags) === flags) {
              lastEffect = void 0;
              var create = updateQueue.create, inst = updateQueue.inst;
              lastEffect = create(), inst.destroy = lastEffect;
            }
            updateQueue = updateQueue.next;
          } while (updateQueue !== firstEffect);
        }
      } catch (error) {
        captureCommitPhaseError(finishedWork, finishedWork.return, error);
      }
    }
    function commitHookEffectListUnmount(flags, finishedWork, nearestMountedAncestor$jscomp$0) {
      try {
        var updateQueue = finishedWork.updateQueue, lastEffect = updateQueue !== null ? updateQueue.lastEffect : null;
        if (lastEffect !== null) {
          var firstEffect = lastEffect.next;
          updateQueue = firstEffect;
          do {
            if ((updateQueue.tag & flags) === flags) {
              var inst = updateQueue.inst, destroy = inst.destroy;
              if (destroy !== void 0) {
                inst.destroy = void 0, lastEffect = finishedWork;
                var nearestMountedAncestor = nearestMountedAncestor$jscomp$0, destroy_ = destroy;
                try {
                  destroy_();
                } catch (error) {
                  captureCommitPhaseError(
                    lastEffect,
                    nearestMountedAncestor,
                    error
                  );
                }
              }
            }
            updateQueue = updateQueue.next;
          } while (updateQueue !== firstEffect);
        }
      } catch (error) {
        captureCommitPhaseError(finishedWork, finishedWork.return, error);
      }
    }
    function commitClassCallbacks(finishedWork) {
      var updateQueue = finishedWork.updateQueue;
      if (updateQueue !== null) {
        var instance = finishedWork.stateNode;
        try {
          commitCallbacks(updateQueue, instance);
        } catch (error) {
          captureCommitPhaseError(finishedWork, finishedWork.return, error);
        }
      }
    }
    function safelyCallComponentWillUnmount(current, nearestMountedAncestor, instance) {
      instance.props = resolveClassComponentProps(
        current.type,
        current.memoizedProps
      ), instance.state = current.memoizedState;
      try {
        instance.componentWillUnmount();
      } catch (error) {
        captureCommitPhaseError(current, nearestMountedAncestor, error);
      }
    }
    function safelyAttachRef(current, nearestMountedAncestor) {
      try {
        var ref = current.ref;
        if (ref !== null) {
          switch (current.tag) {
            case 26:
            case 27:
            case 5:
              var instanceToUse = current.stateNode;
              break;
            case 30:
              instanceToUse = current.stateNode;
              break;
            default:
              instanceToUse = current.stateNode;
          }
          typeof ref == "function" ? current.refCleanup = ref(instanceToUse) : ref.current = instanceToUse;
        }
      } catch (error) {
        captureCommitPhaseError(current, nearestMountedAncestor, error);
      }
    }
    function safelyDetachRef(current, nearestMountedAncestor) {
      var ref = current.ref, refCleanup = current.refCleanup;
      if (ref !== null)
        if (typeof refCleanup == "function")
          try {
            refCleanup();
          } catch (error) {
            captureCommitPhaseError(current, nearestMountedAncestor, error);
          } finally {
            current.refCleanup = null, current = current.alternate, current != null && (current.refCleanup = null);
          }
        else if (typeof ref == "function")
          try {
            ref(null);
          } catch (error$140) {
            captureCommitPhaseError(current, nearestMountedAncestor, error$140);
          }
        else ref.current = null;
    }
    function commitHostMount(finishedWork) {
      var type = finishedWork.type, props = finishedWork.memoizedProps, instance = finishedWork.stateNode;
      try {
        a: switch (type) {
          case "button":
          case "input":
          case "select":
          case "textarea":
            props.autoFocus && instance.focus();
            break a;
          case "img":
            props.src ? instance.src = props.src : props.srcSet && (instance.srcset = props.srcSet);
        }
      } catch (error) {
        captureCommitPhaseError(finishedWork, finishedWork.return, error);
      }
    }
    function commitHostUpdate(finishedWork, newProps, oldProps) {
      try {
        var domElement = finishedWork.stateNode;
        updateProperties(domElement, finishedWork.type, oldProps, newProps), domElement[internalPropsKey] = newProps;
      } catch (error) {
        captureCommitPhaseError(finishedWork, finishedWork.return, error);
      }
    }
    function isHostParent(fiber) {
      return fiber.tag === 5 || fiber.tag === 3 || fiber.tag === 26 || fiber.tag === 27 && isSingletonScope(fiber.type) || fiber.tag === 4;
    }
    function getHostSibling(fiber) {
      a: for (; ; ) {
        for (; fiber.sibling === null; ) {
          if (fiber.return === null || isHostParent(fiber.return)) return null;
          fiber = fiber.return;
        }
        for (fiber.sibling.return = fiber.return, fiber = fiber.sibling; fiber.tag !== 5 && fiber.tag !== 6 && fiber.tag !== 18; ) {
          if (fiber.tag === 27 && isSingletonScope(fiber.type) || fiber.flags & 2 || fiber.child === null || fiber.tag === 4) continue a;
          fiber.child.return = fiber, fiber = fiber.child;
        }
        if (!(fiber.flags & 2)) return fiber.stateNode;
      }
    }
    function insertOrAppendPlacementNodeIntoContainer(node, before, parent2) {
      var tag = node.tag;
      if (tag === 5 || tag === 6)
        node = node.stateNode, before ? (parent2.nodeType === 9 ? parent2.body : parent2.nodeName === "HTML" ? parent2.ownerDocument.body : parent2).insertBefore(node, before) : (before = parent2.nodeType === 9 ? parent2.body : parent2.nodeName === "HTML" ? parent2.ownerDocument.body : parent2, before.appendChild(node), parent2 = parent2._reactRootContainer, parent2 != null || before.onclick !== null || (before.onclick = noop$1));
      else if (tag !== 4 && (tag === 27 && isSingletonScope(node.type) && (parent2 = node.stateNode, before = null), node = node.child, node !== null))
        for (insertOrAppendPlacementNodeIntoContainer(node, before, parent2), node = node.sibling; node !== null; )
          insertOrAppendPlacementNodeIntoContainer(node, before, parent2), node = node.sibling;
    }
    function insertOrAppendPlacementNode(node, before, parent2) {
      var tag = node.tag;
      if (tag === 5 || tag === 6)
        node = node.stateNode, before ? parent2.insertBefore(node, before) : parent2.appendChild(node);
      else if (tag !== 4 && (tag === 27 && isSingletonScope(node.type) && (parent2 = node.stateNode), node = node.child, node !== null))
        for (insertOrAppendPlacementNode(node, before, parent2), node = node.sibling; node !== null; )
          insertOrAppendPlacementNode(node, before, parent2), node = node.sibling;
    }
    function commitHostSingletonAcquisition(finishedWork) {
      var singleton = finishedWork.stateNode, props = finishedWork.memoizedProps;
      try {
        for (var type = finishedWork.type, attributes = singleton.attributes; attributes.length; )
          singleton.removeAttributeNode(attributes[0]);
        setInitialProperties(singleton, type, props), singleton[internalInstanceKey] = finishedWork, singleton[internalPropsKey] = props;
      } catch (error) {
        captureCommitPhaseError(finishedWork, finishedWork.return, error);
      }
    }
    var offscreenSubtreeIsHidden = !1, offscreenSubtreeWasHidden = !1, needsFormReset = !1, PossiblyWeakSet = typeof WeakSet == "function" ? WeakSet : Set, nextEffect = null;
    function commitBeforeMutationEffects(root2, firstChild) {
      if (root2 = root2.containerInfo, eventsEnabled = _enabled, root2 = getActiveElementDeep(root2), hasSelectionCapabilities(root2)) {
        if ("selectionStart" in root2)
          var JSCompiler_temp = {
            start: root2.selectionStart,
            end: root2.selectionEnd
          };
        else
          a: {
            JSCompiler_temp = (JSCompiler_temp = root2.ownerDocument) && JSCompiler_temp.defaultView || window;
            var selection = JSCompiler_temp.getSelection && JSCompiler_temp.getSelection();
            if (selection && selection.rangeCount !== 0) {
              JSCompiler_temp = selection.anchorNode;
              var anchorOffset = selection.anchorOffset, focusNode = selection.focusNode;
              selection = selection.focusOffset;
              try {
                JSCompiler_temp.nodeType, focusNode.nodeType;
              } catch {
                JSCompiler_temp = null;
                break a;
              }
              var length = 0, start3 = -1, end = -1, indexWithinAnchor = 0, indexWithinFocus = 0, node = root2, parentNode = null;
              b: for (; ; ) {
                for (var next; node !== JSCompiler_temp || anchorOffset !== 0 && node.nodeType !== 3 || (start3 = length + anchorOffset), node !== focusNode || selection !== 0 && node.nodeType !== 3 || (end = length + selection), node.nodeType === 3 && (length += node.nodeValue.length), (next = node.firstChild) !== null; )
                  parentNode = node, node = next;
                for (; ; ) {
                  if (node === root2) break b;
                  if (parentNode === JSCompiler_temp && ++indexWithinAnchor === anchorOffset && (start3 = length), parentNode === focusNode && ++indexWithinFocus === selection && (end = length), (next = node.nextSibling) !== null) break;
                  node = parentNode, parentNode = node.parentNode;
                }
                node = next;
              }
              JSCompiler_temp = start3 === -1 || end === -1 ? null : { start: start3, end };
            } else JSCompiler_temp = null;
          }
        JSCompiler_temp = JSCompiler_temp || { start: 0, end: 0 };
      } else JSCompiler_temp = null;
      for (selectionInformation = { focusedElem: root2, selectionRange: JSCompiler_temp }, _enabled = !1, nextEffect = firstChild; nextEffect !== null; )
        if (firstChild = nextEffect, root2 = firstChild.child, (firstChild.subtreeFlags & 1028) !== 0 && root2 !== null)
          root2.return = firstChild, nextEffect = root2;
        else
          for (; nextEffect !== null; ) {
            switch (firstChild = nextEffect, focusNode = firstChild.alternate, root2 = firstChild.flags, firstChild.tag) {
              case 0:
                if ((root2 & 4) !== 0 && (root2 = firstChild.updateQueue, root2 = root2 !== null ? root2.events : null, root2 !== null))
                  for (JSCompiler_temp = 0; JSCompiler_temp < root2.length; JSCompiler_temp++)
                    anchorOffset = root2[JSCompiler_temp], anchorOffset.ref.impl = anchorOffset.nextImpl;
                break;
              case 11:
              case 15:
                break;
              case 1:
                if ((root2 & 1024) !== 0 && focusNode !== null) {
                  root2 = void 0, JSCompiler_temp = firstChild, anchorOffset = focusNode.memoizedProps, focusNode = focusNode.memoizedState, selection = JSCompiler_temp.stateNode;
                  try {
                    var resolvedPrevProps = resolveClassComponentProps(
                      JSCompiler_temp.type,
                      anchorOffset
                    );
                    root2 = selection.getSnapshotBeforeUpdate(
                      resolvedPrevProps,
                      focusNode
                    ), selection.__reactInternalSnapshotBeforeUpdate = root2;
                  } catch (error) {
                    captureCommitPhaseError(
                      JSCompiler_temp,
                      JSCompiler_temp.return,
                      error
                    );
                  }
                }
                break;
              case 3:
                if ((root2 & 1024) !== 0) {
                  if (root2 = firstChild.stateNode.containerInfo, JSCompiler_temp = root2.nodeType, JSCompiler_temp === 9)
                    clearContainerSparingly(root2);
                  else if (JSCompiler_temp === 1)
                    switch (root2.nodeName) {
                      case "HEAD":
                      case "HTML":
                      case "BODY":
                        clearContainerSparingly(root2);
                        break;
                      default:
                        root2.textContent = "";
                    }
                }
                break;
              case 5:
              case 26:
              case 27:
              case 6:
              case 4:
              case 17:
                break;
              default:
                if ((root2 & 1024) !== 0) throw Error(formatProdErrorMessage(163));
            }
            if (root2 = firstChild.sibling, root2 !== null) {
              root2.return = firstChild.return, nextEffect = root2;
              break;
            }
            nextEffect = firstChild.return;
          }
    }
    function commitLayoutEffectOnFiber(finishedRoot, current, finishedWork) {
      var flags = finishedWork.flags;
      switch (finishedWork.tag) {
        case 0:
        case 11:
        case 15:
          recursivelyTraverseLayoutEffects(finishedRoot, finishedWork), flags & 4 && commitHookEffectListMount(5, finishedWork);
          break;
        case 1:
          if (recursivelyTraverseLayoutEffects(finishedRoot, finishedWork), flags & 4)
            if (finishedRoot = finishedWork.stateNode, current === null)
              try {
                finishedRoot.componentDidMount();
              } catch (error) {
                captureCommitPhaseError(finishedWork, finishedWork.return, error);
              }
            else {
              var prevProps = resolveClassComponentProps(
                finishedWork.type,
                current.memoizedProps
              );
              current = current.memoizedState;
              try {
                finishedRoot.componentDidUpdate(
                  prevProps,
                  current,
                  finishedRoot.__reactInternalSnapshotBeforeUpdate
                );
              } catch (error$139) {
                captureCommitPhaseError(
                  finishedWork,
                  finishedWork.return,
                  error$139
                );
              }
            }
          flags & 64 && commitClassCallbacks(finishedWork), flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
          break;
        case 3:
          if (recursivelyTraverseLayoutEffects(finishedRoot, finishedWork), flags & 64 && (finishedRoot = finishedWork.updateQueue, finishedRoot !== null)) {
            if (current = null, finishedWork.child !== null)
              switch (finishedWork.child.tag) {
                case 27:
                case 5:
                  current = finishedWork.child.stateNode;
                  break;
                case 1:
                  current = finishedWork.child.stateNode;
              }
            try {
              commitCallbacks(finishedRoot, current);
            } catch (error) {
              captureCommitPhaseError(finishedWork, finishedWork.return, error);
            }
          }
          break;
        case 27:
          current === null && flags & 4 && commitHostSingletonAcquisition(finishedWork);
        case 26:
        case 5:
          recursivelyTraverseLayoutEffects(finishedRoot, finishedWork), current === null && flags & 4 && commitHostMount(finishedWork), flags & 512 && safelyAttachRef(finishedWork, finishedWork.return);
          break;
        case 12:
          recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
          break;
        case 31:
          recursivelyTraverseLayoutEffects(finishedRoot, finishedWork), flags & 4 && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
          break;
        case 13:
          recursivelyTraverseLayoutEffects(finishedRoot, finishedWork), flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork), flags & 64 && (finishedRoot = finishedWork.memoizedState, finishedRoot !== null && (finishedRoot = finishedRoot.dehydrated, finishedRoot !== null && (finishedWork = retryDehydratedSuspenseBoundary.bind(
            null,
            finishedWork
          ), registerSuspenseInstanceRetry(finishedRoot, finishedWork))));
          break;
        case 22:
          if (flags = finishedWork.memoizedState !== null || offscreenSubtreeIsHidden, !flags) {
            current = current !== null && current.memoizedState !== null || offscreenSubtreeWasHidden, prevProps = offscreenSubtreeIsHidden;
            var prevOffscreenSubtreeWasHidden = offscreenSubtreeWasHidden;
            offscreenSubtreeIsHidden = flags, (offscreenSubtreeWasHidden = current) && !prevOffscreenSubtreeWasHidden ? recursivelyTraverseReappearLayoutEffects(
              finishedRoot,
              finishedWork,
              (finishedWork.subtreeFlags & 8772) !== 0
            ) : recursivelyTraverseLayoutEffects(finishedRoot, finishedWork), offscreenSubtreeIsHidden = prevProps, offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden;
          }
          break;
        case 30:
          break;
        default:
          recursivelyTraverseLayoutEffects(finishedRoot, finishedWork);
      }
    }
    function detachFiberAfterEffects(fiber) {
      var alternate = fiber.alternate;
      alternate !== null && (fiber.alternate = null, detachFiberAfterEffects(alternate)), fiber.child = null, fiber.deletions = null, fiber.sibling = null, fiber.tag === 5 && (alternate = fiber.stateNode, alternate !== null && detachDeletedInstance(alternate)), fiber.stateNode = null, fiber.return = null, fiber.dependencies = null, fiber.memoizedProps = null, fiber.memoizedState = null, fiber.pendingProps = null, fiber.stateNode = null, fiber.updateQueue = null;
    }
    var hostParent = null, hostParentIsContainer = !1;
    function recursivelyTraverseDeletionEffects(finishedRoot, nearestMountedAncestor, parent2) {
      for (parent2 = parent2.child; parent2 !== null; )
        commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, parent2), parent2 = parent2.sibling;
    }
    function commitDeletionEffectsOnFiber(finishedRoot, nearestMountedAncestor, deletedFiber) {
      if (injectedHook && typeof injectedHook.onCommitFiberUnmount == "function")
        try {
          injectedHook.onCommitFiberUnmount(rendererID, deletedFiber);
        } catch {
        }
      switch (deletedFiber.tag) {
        case 26:
          offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor), recursivelyTraverseDeletionEffects(
            finishedRoot,
            nearestMountedAncestor,
            deletedFiber
          ), deletedFiber.memoizedState ? deletedFiber.memoizedState.count-- : deletedFiber.stateNode && (deletedFiber = deletedFiber.stateNode, deletedFiber.parentNode.removeChild(deletedFiber));
          break;
        case 27:
          offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
          var prevHostParent = hostParent, prevHostParentIsContainer = hostParentIsContainer;
          isSingletonScope(deletedFiber.type) && (hostParent = deletedFiber.stateNode, hostParentIsContainer = !1), recursivelyTraverseDeletionEffects(
            finishedRoot,
            nearestMountedAncestor,
            deletedFiber
          ), releaseSingletonInstance(deletedFiber.stateNode), hostParent = prevHostParent, hostParentIsContainer = prevHostParentIsContainer;
          break;
        case 5:
          offscreenSubtreeWasHidden || safelyDetachRef(deletedFiber, nearestMountedAncestor);
        case 6:
          if (prevHostParent = hostParent, prevHostParentIsContainer = hostParentIsContainer, hostParent = null, recursivelyTraverseDeletionEffects(
            finishedRoot,
            nearestMountedAncestor,
            deletedFiber
          ), hostParent = prevHostParent, hostParentIsContainer = prevHostParentIsContainer, hostParent !== null)
            if (hostParentIsContainer)
              try {
                (hostParent.nodeType === 9 ? hostParent.body : hostParent.nodeName === "HTML" ? hostParent.ownerDocument.body : hostParent).removeChild(deletedFiber.stateNode);
              } catch (error) {
                captureCommitPhaseError(
                  deletedFiber,
                  nearestMountedAncestor,
                  error
                );
              }
            else
              try {
                hostParent.removeChild(deletedFiber.stateNode);
              } catch (error) {
                captureCommitPhaseError(
                  deletedFiber,
                  nearestMountedAncestor,
                  error
                );
              }
          break;
        case 18:
          hostParent !== null && (hostParentIsContainer ? (finishedRoot = hostParent, clearHydrationBoundary(
            finishedRoot.nodeType === 9 ? finishedRoot.body : finishedRoot.nodeName === "HTML" ? finishedRoot.ownerDocument.body : finishedRoot,
            deletedFiber.stateNode
          ), retryIfBlockedOn(finishedRoot)) : clearHydrationBoundary(hostParent, deletedFiber.stateNode));
          break;
        case 4:
          prevHostParent = hostParent, prevHostParentIsContainer = hostParentIsContainer, hostParent = deletedFiber.stateNode.containerInfo, hostParentIsContainer = !0, recursivelyTraverseDeletionEffects(
            finishedRoot,
            nearestMountedAncestor,
            deletedFiber
          ), hostParent = prevHostParent, hostParentIsContainer = prevHostParentIsContainer;
          break;
        case 0:
        case 11:
        case 14:
        case 15:
          commitHookEffectListUnmount(2, deletedFiber, nearestMountedAncestor), offscreenSubtreeWasHidden || commitHookEffectListUnmount(4, deletedFiber, nearestMountedAncestor), recursivelyTraverseDeletionEffects(
            finishedRoot,
            nearestMountedAncestor,
            deletedFiber
          );
          break;
        case 1:
          offscreenSubtreeWasHidden || (safelyDetachRef(deletedFiber, nearestMountedAncestor), prevHostParent = deletedFiber.stateNode, typeof prevHostParent.componentWillUnmount == "function" && safelyCallComponentWillUnmount(
            deletedFiber,
            nearestMountedAncestor,
            prevHostParent
          )), recursivelyTraverseDeletionEffects(
            finishedRoot,
            nearestMountedAncestor,
            deletedFiber
          );
          break;
        case 21:
          recursivelyTraverseDeletionEffects(
            finishedRoot,
            nearestMountedAncestor,
            deletedFiber
          );
          break;
        case 22:
          offscreenSubtreeWasHidden = (prevHostParent = offscreenSubtreeWasHidden) || deletedFiber.memoizedState !== null, recursivelyTraverseDeletionEffects(
            finishedRoot,
            nearestMountedAncestor,
            deletedFiber
          ), offscreenSubtreeWasHidden = prevHostParent;
          break;
        default:
          recursivelyTraverseDeletionEffects(
            finishedRoot,
            nearestMountedAncestor,
            deletedFiber
          );
      }
    }
    function commitActivityHydrationCallbacks(finishedRoot, finishedWork) {
      if (finishedWork.memoizedState === null && (finishedRoot = finishedWork.alternate, finishedRoot !== null && (finishedRoot = finishedRoot.memoizedState, finishedRoot !== null))) {
        finishedRoot = finishedRoot.dehydrated;
        try {
          retryIfBlockedOn(finishedRoot);
        } catch (error) {
          captureCommitPhaseError(finishedWork, finishedWork.return, error);
        }
      }
    }
    function commitSuspenseHydrationCallbacks(finishedRoot, finishedWork) {
      if (finishedWork.memoizedState === null && (finishedRoot = finishedWork.alternate, finishedRoot !== null && (finishedRoot = finishedRoot.memoizedState, finishedRoot !== null && (finishedRoot = finishedRoot.dehydrated, finishedRoot !== null))))
        try {
          retryIfBlockedOn(finishedRoot);
        } catch (error) {
          captureCommitPhaseError(finishedWork, finishedWork.return, error);
        }
    }
    function getRetryCache(finishedWork) {
      switch (finishedWork.tag) {
        case 31:
        case 13:
        case 19:
          var retryCache = finishedWork.stateNode;
          return retryCache === null && (retryCache = finishedWork.stateNode = new PossiblyWeakSet()), retryCache;
        case 22:
          return finishedWork = finishedWork.stateNode, retryCache = finishedWork._retryCache, retryCache === null && (retryCache = finishedWork._retryCache = new PossiblyWeakSet()), retryCache;
        default:
          throw Error(formatProdErrorMessage(435, finishedWork.tag));
      }
    }
    function attachSuspenseRetryListeners(finishedWork, wakeables) {
      var retryCache = getRetryCache(finishedWork);
      wakeables.forEach(function(wakeable) {
        if (!retryCache.has(wakeable)) {
          retryCache.add(wakeable);
          var retry = resolveRetryWakeable.bind(null, finishedWork, wakeable);
          wakeable.then(retry, retry);
        }
      });
    }
    function recursivelyTraverseMutationEffects(root$jscomp$0, parentFiber) {
      var deletions = parentFiber.deletions;
      if (deletions !== null)
        for (var i = 0; i < deletions.length; i++) {
          var childToDelete = deletions[i], root2 = root$jscomp$0, returnFiber = parentFiber, parent2 = returnFiber;
          a: for (; parent2 !== null; ) {
            switch (parent2.tag) {
              case 27:
                if (isSingletonScope(parent2.type)) {
                  hostParent = parent2.stateNode, hostParentIsContainer = !1;
                  break a;
                }
                break;
              case 5:
                hostParent = parent2.stateNode, hostParentIsContainer = !1;
                break a;
              case 3:
              case 4:
                hostParent = parent2.stateNode.containerInfo, hostParentIsContainer = !0;
                break a;
            }
            parent2 = parent2.return;
          }
          if (hostParent === null) throw Error(formatProdErrorMessage(160));
          commitDeletionEffectsOnFiber(root2, returnFiber, childToDelete), hostParent = null, hostParentIsContainer = !1, root2 = childToDelete.alternate, root2 !== null && (root2.return = null), childToDelete.return = null;
        }
      if (parentFiber.subtreeFlags & 13886)
        for (parentFiber = parentFiber.child; parentFiber !== null; )
          commitMutationEffectsOnFiber(parentFiber, root$jscomp$0), parentFiber = parentFiber.sibling;
    }
    var currentHoistableRoot = null;
    function commitMutationEffectsOnFiber(finishedWork, root2) {
      var current = finishedWork.alternate, flags = finishedWork.flags;
      switch (finishedWork.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          recursivelyTraverseMutationEffects(root2, finishedWork), commitReconciliationEffects(finishedWork), flags & 4 && (commitHookEffectListUnmount(3, finishedWork, finishedWork.return), commitHookEffectListMount(3, finishedWork), commitHookEffectListUnmount(5, finishedWork, finishedWork.return));
          break;
        case 1:
          recursivelyTraverseMutationEffects(root2, finishedWork), commitReconciliationEffects(finishedWork), flags & 512 && (offscreenSubtreeWasHidden || current === null || safelyDetachRef(current, current.return)), flags & 64 && offscreenSubtreeIsHidden && (finishedWork = finishedWork.updateQueue, finishedWork !== null && (flags = finishedWork.callbacks, flags !== null && (current = finishedWork.shared.hiddenCallbacks, finishedWork.shared.hiddenCallbacks = current === null ? flags : current.concat(flags))));
          break;
        case 26:
          var hoistableRoot = currentHoistableRoot;
          if (recursivelyTraverseMutationEffects(root2, finishedWork), commitReconciliationEffects(finishedWork), flags & 512 && (offscreenSubtreeWasHidden || current === null || safelyDetachRef(current, current.return)), flags & 4) {
            var currentResource = current !== null ? current.memoizedState : null;
            if (flags = finishedWork.memoizedState, current === null)
              if (flags === null)
                if (finishedWork.stateNode === null) {
                  a: {
                    flags = finishedWork.type, current = finishedWork.memoizedProps, hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot;
                    b: switch (flags) {
                      case "title":
                        currentResource = hoistableRoot.getElementsByTagName("title")[0], (!currentResource || currentResource[internalHoistableMarker] || currentResource[internalInstanceKey] || currentResource.namespaceURI === "http://www.w3.org/2000/svg" || currentResource.hasAttribute("itemprop")) && (currentResource = hoistableRoot.createElement(flags), hoistableRoot.head.insertBefore(
                          currentResource,
                          hoistableRoot.querySelector("head > title")
                        )), setInitialProperties(currentResource, flags, current), currentResource[internalInstanceKey] = finishedWork, markNodeAsHoistable(currentResource), flags = currentResource;
                        break a;
                      case "link":
                        var maybeNodes = getHydratableHoistableCache(
                          "link",
                          "href",
                          hoistableRoot
                        ).get(flags + (current.href || ""));
                        if (maybeNodes) {
                          for (var i = 0; i < maybeNodes.length; i++)
                            if (currentResource = maybeNodes[i], currentResource.getAttribute("href") === (current.href == null || current.href === "" ? null : current.href) && currentResource.getAttribute("rel") === (current.rel == null ? null : current.rel) && currentResource.getAttribute("title") === (current.title == null ? null : current.title) && currentResource.getAttribute("crossorigin") === (current.crossOrigin == null ? null : current.crossOrigin)) {
                              maybeNodes.splice(i, 1);
                              break b;
                            }
                        }
                        currentResource = hoistableRoot.createElement(flags), setInitialProperties(currentResource, flags, current), hoistableRoot.head.appendChild(currentResource);
                        break;
                      case "meta":
                        if (maybeNodes = getHydratableHoistableCache(
                          "meta",
                          "content",
                          hoistableRoot
                        ).get(flags + (current.content || ""))) {
                          for (i = 0; i < maybeNodes.length; i++)
                            if (currentResource = maybeNodes[i], currentResource.getAttribute("content") === (current.content == null ? null : "" + current.content) && currentResource.getAttribute("name") === (current.name == null ? null : current.name) && currentResource.getAttribute("property") === (current.property == null ? null : current.property) && currentResource.getAttribute("http-equiv") === (current.httpEquiv == null ? null : current.httpEquiv) && currentResource.getAttribute("charset") === (current.charSet == null ? null : current.charSet)) {
                              maybeNodes.splice(i, 1);
                              break b;
                            }
                        }
                        currentResource = hoistableRoot.createElement(flags), setInitialProperties(currentResource, flags, current), hoistableRoot.head.appendChild(currentResource);
                        break;
                      default:
                        throw Error(formatProdErrorMessage(468, flags));
                    }
                    currentResource[internalInstanceKey] = finishedWork, markNodeAsHoistable(currentResource), flags = currentResource;
                  }
                  finishedWork.stateNode = flags;
                } else
                  mountHoistable(
                    hoistableRoot,
                    finishedWork.type,
                    finishedWork.stateNode
                  );
              else
                finishedWork.stateNode = acquireResource(
                  hoistableRoot,
                  flags,
                  finishedWork.memoizedProps
                );
            else
              currentResource !== flags ? (currentResource === null ? current.stateNode !== null && (current = current.stateNode, current.parentNode.removeChild(current)) : currentResource.count--, flags === null ? mountHoistable(
                hoistableRoot,
                finishedWork.type,
                finishedWork.stateNode
              ) : acquireResource(
                hoistableRoot,
                flags,
                finishedWork.memoizedProps
              )) : flags === null && finishedWork.stateNode !== null && commitHostUpdate(
                finishedWork,
                finishedWork.memoizedProps,
                current.memoizedProps
              );
          }
          break;
        case 27:
          recursivelyTraverseMutationEffects(root2, finishedWork), commitReconciliationEffects(finishedWork), flags & 512 && (offscreenSubtreeWasHidden || current === null || safelyDetachRef(current, current.return)), current !== null && flags & 4 && commitHostUpdate(
            finishedWork,
            finishedWork.memoizedProps,
            current.memoizedProps
          );
          break;
        case 5:
          if (recursivelyTraverseMutationEffects(root2, finishedWork), commitReconciliationEffects(finishedWork), flags & 512 && (offscreenSubtreeWasHidden || current === null || safelyDetachRef(current, current.return)), finishedWork.flags & 32) {
            hoistableRoot = finishedWork.stateNode;
            try {
              setTextContent(hoistableRoot, "");
            } catch (error) {
              captureCommitPhaseError(finishedWork, finishedWork.return, error);
            }
          }
          flags & 4 && finishedWork.stateNode != null && (hoistableRoot = finishedWork.memoizedProps, commitHostUpdate(
            finishedWork,
            hoistableRoot,
            current !== null ? current.memoizedProps : hoistableRoot
          )), flags & 1024 && (needsFormReset = !0);
          break;
        case 6:
          if (recursivelyTraverseMutationEffects(root2, finishedWork), commitReconciliationEffects(finishedWork), flags & 4) {
            if (finishedWork.stateNode === null)
              throw Error(formatProdErrorMessage(162));
            flags = finishedWork.memoizedProps, current = finishedWork.stateNode;
            try {
              current.nodeValue = flags;
            } catch (error) {
              captureCommitPhaseError(finishedWork, finishedWork.return, error);
            }
          }
          break;
        case 3:
          if (tagCaches = null, hoistableRoot = currentHoistableRoot, currentHoistableRoot = getHoistableRoot(root2.containerInfo), recursivelyTraverseMutationEffects(root2, finishedWork), currentHoistableRoot = hoistableRoot, commitReconciliationEffects(finishedWork), flags & 4 && current !== null && current.memoizedState.isDehydrated)
            try {
              retryIfBlockedOn(root2.containerInfo);
            } catch (error) {
              captureCommitPhaseError(finishedWork, finishedWork.return, error);
            }
          needsFormReset && (needsFormReset = !1, recursivelyResetForms(finishedWork));
          break;
        case 4:
          flags = currentHoistableRoot, currentHoistableRoot = getHoistableRoot(
            finishedWork.stateNode.containerInfo
          ), recursivelyTraverseMutationEffects(root2, finishedWork), commitReconciliationEffects(finishedWork), currentHoistableRoot = flags;
          break;
        case 12:
          recursivelyTraverseMutationEffects(root2, finishedWork), commitReconciliationEffects(finishedWork);
          break;
        case 31:
          recursivelyTraverseMutationEffects(root2, finishedWork), commitReconciliationEffects(finishedWork), flags & 4 && (flags = finishedWork.updateQueue, flags !== null && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, flags)));
          break;
        case 13:
          recursivelyTraverseMutationEffects(root2, finishedWork), commitReconciliationEffects(finishedWork), finishedWork.child.flags & 8192 && finishedWork.memoizedState !== null != (current !== null && current.memoizedState !== null) && (globalMostRecentFallbackTime = now()), flags & 4 && (flags = finishedWork.updateQueue, flags !== null && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, flags)));
          break;
        case 22:
          hoistableRoot = finishedWork.memoizedState !== null;
          var wasHidden = current !== null && current.memoizedState !== null, prevOffscreenSubtreeIsHidden = offscreenSubtreeIsHidden, prevOffscreenSubtreeWasHidden = offscreenSubtreeWasHidden;
          if (offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden || hoistableRoot, offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden || wasHidden, recursivelyTraverseMutationEffects(root2, finishedWork), offscreenSubtreeWasHidden = prevOffscreenSubtreeWasHidden, offscreenSubtreeIsHidden = prevOffscreenSubtreeIsHidden, commitReconciliationEffects(finishedWork), flags & 8192)
            a: for (root2 = finishedWork.stateNode, root2._visibility = hoistableRoot ? root2._visibility & -2 : root2._visibility | 1, hoistableRoot && (current === null || wasHidden || offscreenSubtreeIsHidden || offscreenSubtreeWasHidden || recursivelyTraverseDisappearLayoutEffects(finishedWork)), current = null, root2 = finishedWork; ; ) {
              if (root2.tag === 5 || root2.tag === 26) {
                if (current === null) {
                  wasHidden = current = root2;
                  try {
                    if (currentResource = wasHidden.stateNode, hoistableRoot)
                      maybeNodes = currentResource.style, typeof maybeNodes.setProperty == "function" ? maybeNodes.setProperty("display", "none", "important") : maybeNodes.display = "none";
                    else {
                      i = wasHidden.stateNode;
                      var styleProp = wasHidden.memoizedProps.style, display = styleProp != null && styleProp.hasOwnProperty("display") ? styleProp.display : null;
                      i.style.display = display == null || typeof display == "boolean" ? "" : ("" + display).trim();
                    }
                  } catch (error) {
                    captureCommitPhaseError(wasHidden, wasHidden.return, error);
                  }
                }
              } else if (root2.tag === 6) {
                if (current === null) {
                  wasHidden = root2;
                  try {
                    wasHidden.stateNode.nodeValue = hoistableRoot ? "" : wasHidden.memoizedProps;
                  } catch (error) {
                    captureCommitPhaseError(wasHidden, wasHidden.return, error);
                  }
                }
              } else if (root2.tag === 18) {
                if (current === null) {
                  wasHidden = root2;
                  try {
                    var instance = wasHidden.stateNode;
                    hoistableRoot ? hideOrUnhideDehydratedBoundary(instance, !0) : hideOrUnhideDehydratedBoundary(wasHidden.stateNode, !1);
                  } catch (error) {
                    captureCommitPhaseError(wasHidden, wasHidden.return, error);
                  }
                }
              } else if ((root2.tag !== 22 && root2.tag !== 23 || root2.memoizedState === null || root2 === finishedWork) && root2.child !== null) {
                root2.child.return = root2, root2 = root2.child;
                continue;
              }
              if (root2 === finishedWork) break a;
              for (; root2.sibling === null; ) {
                if (root2.return === null || root2.return === finishedWork) break a;
                current === root2 && (current = null), root2 = root2.return;
              }
              current === root2 && (current = null), root2.sibling.return = root2.return, root2 = root2.sibling;
            }
          flags & 4 && (flags = finishedWork.updateQueue, flags !== null && (current = flags.retryQueue, current !== null && (flags.retryQueue = null, attachSuspenseRetryListeners(finishedWork, current))));
          break;
        case 19:
          recursivelyTraverseMutationEffects(root2, finishedWork), commitReconciliationEffects(finishedWork), flags & 4 && (flags = finishedWork.updateQueue, flags !== null && (finishedWork.updateQueue = null, attachSuspenseRetryListeners(finishedWork, flags)));
          break;
        case 30:
          break;
        case 21:
          break;
        default:
          recursivelyTraverseMutationEffects(root2, finishedWork), commitReconciliationEffects(finishedWork);
      }
    }
    function commitReconciliationEffects(finishedWork) {
      var flags = finishedWork.flags;
      if (flags & 2) {
        try {
          for (var hostParentFiber, parentFiber = finishedWork.return; parentFiber !== null; ) {
            if (isHostParent(parentFiber)) {
              hostParentFiber = parentFiber;
              break;
            }
            parentFiber = parentFiber.return;
          }
          if (hostParentFiber == null) throw Error(formatProdErrorMessage(160));
          switch (hostParentFiber.tag) {
            case 27:
              var parent2 = hostParentFiber.stateNode, before = getHostSibling(finishedWork);
              insertOrAppendPlacementNode(finishedWork, before, parent2);
              break;
            case 5:
              var parent$141 = hostParentFiber.stateNode;
              hostParentFiber.flags & 32 && (setTextContent(parent$141, ""), hostParentFiber.flags &= -33);
              var before$142 = getHostSibling(finishedWork);
              insertOrAppendPlacementNode(finishedWork, before$142, parent$141);
              break;
            case 3:
            case 4:
              var parent$143 = hostParentFiber.stateNode.containerInfo, before$144 = getHostSibling(finishedWork);
              insertOrAppendPlacementNodeIntoContainer(
                finishedWork,
                before$144,
                parent$143
              );
              break;
            default:
              throw Error(formatProdErrorMessage(161));
          }
        } catch (error) {
          captureCommitPhaseError(finishedWork, finishedWork.return, error);
        }
        finishedWork.flags &= -3;
      }
      flags & 4096 && (finishedWork.flags &= -4097);
    }
    function recursivelyResetForms(parentFiber) {
      if (parentFiber.subtreeFlags & 1024)
        for (parentFiber = parentFiber.child; parentFiber !== null; ) {
          var fiber = parentFiber;
          recursivelyResetForms(fiber), fiber.tag === 5 && fiber.flags & 1024 && fiber.stateNode.reset(), parentFiber = parentFiber.sibling;
        }
    }
    function recursivelyTraverseLayoutEffects(root2, parentFiber) {
      if (parentFiber.subtreeFlags & 8772)
        for (parentFiber = parentFiber.child; parentFiber !== null; )
          commitLayoutEffectOnFiber(root2, parentFiber.alternate, parentFiber), parentFiber = parentFiber.sibling;
    }
    function recursivelyTraverseDisappearLayoutEffects(parentFiber) {
      for (parentFiber = parentFiber.child; parentFiber !== null; ) {
        var finishedWork = parentFiber;
        switch (finishedWork.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            commitHookEffectListUnmount(4, finishedWork, finishedWork.return), recursivelyTraverseDisappearLayoutEffects(finishedWork);
            break;
          case 1:
            safelyDetachRef(finishedWork, finishedWork.return);
            var instance = finishedWork.stateNode;
            typeof instance.componentWillUnmount == "function" && safelyCallComponentWillUnmount(
              finishedWork,
              finishedWork.return,
              instance
            ), recursivelyTraverseDisappearLayoutEffects(finishedWork);
            break;
          case 27:
            releaseSingletonInstance(finishedWork.stateNode);
          case 26:
          case 5:
            safelyDetachRef(finishedWork, finishedWork.return), recursivelyTraverseDisappearLayoutEffects(finishedWork);
            break;
          case 22:
            finishedWork.memoizedState === null && recursivelyTraverseDisappearLayoutEffects(finishedWork);
            break;
          case 30:
            recursivelyTraverseDisappearLayoutEffects(finishedWork);
            break;
          default:
            recursivelyTraverseDisappearLayoutEffects(finishedWork);
        }
        parentFiber = parentFiber.sibling;
      }
    }
    function recursivelyTraverseReappearLayoutEffects(finishedRoot$jscomp$0, parentFiber, includeWorkInProgressEffects) {
      for (includeWorkInProgressEffects = includeWorkInProgressEffects && (parentFiber.subtreeFlags & 8772) !== 0, parentFiber = parentFiber.child; parentFiber !== null; ) {
        var current = parentFiber.alternate, finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags;
        switch (finishedWork.tag) {
          case 0:
          case 11:
          case 15:
            recursivelyTraverseReappearLayoutEffects(
              finishedRoot,
              finishedWork,
              includeWorkInProgressEffects
            ), commitHookEffectListMount(4, finishedWork);
            break;
          case 1:
            if (recursivelyTraverseReappearLayoutEffects(
              finishedRoot,
              finishedWork,
              includeWorkInProgressEffects
            ), current = finishedWork, finishedRoot = current.stateNode, typeof finishedRoot.componentDidMount == "function")
              try {
                finishedRoot.componentDidMount();
              } catch (error) {
                captureCommitPhaseError(current, current.return, error);
              }
            if (current = finishedWork, finishedRoot = current.updateQueue, finishedRoot !== null) {
              var instance = current.stateNode;
              try {
                var hiddenCallbacks = finishedRoot.shared.hiddenCallbacks;
                if (hiddenCallbacks !== null)
                  for (finishedRoot.shared.hiddenCallbacks = null, finishedRoot = 0; finishedRoot < hiddenCallbacks.length; finishedRoot++)
                    callCallback(hiddenCallbacks[finishedRoot], instance);
              } catch (error) {
                captureCommitPhaseError(current, current.return, error);
              }
            }
            includeWorkInProgressEffects && flags & 64 && commitClassCallbacks(finishedWork), safelyAttachRef(finishedWork, finishedWork.return);
            break;
          case 27:
            commitHostSingletonAcquisition(finishedWork);
          case 26:
          case 5:
            recursivelyTraverseReappearLayoutEffects(
              finishedRoot,
              finishedWork,
              includeWorkInProgressEffects
            ), includeWorkInProgressEffects && current === null && flags & 4 && commitHostMount(finishedWork), safelyAttachRef(finishedWork, finishedWork.return);
            break;
          case 12:
            recursivelyTraverseReappearLayoutEffects(
              finishedRoot,
              finishedWork,
              includeWorkInProgressEffects
            );
            break;
          case 31:
            recursivelyTraverseReappearLayoutEffects(
              finishedRoot,
              finishedWork,
              includeWorkInProgressEffects
            ), includeWorkInProgressEffects && flags & 4 && commitActivityHydrationCallbacks(finishedRoot, finishedWork);
            break;
          case 13:
            recursivelyTraverseReappearLayoutEffects(
              finishedRoot,
              finishedWork,
              includeWorkInProgressEffects
            ), includeWorkInProgressEffects && flags & 4 && commitSuspenseHydrationCallbacks(finishedRoot, finishedWork);
            break;
          case 22:
            finishedWork.memoizedState === null && recursivelyTraverseReappearLayoutEffects(
              finishedRoot,
              finishedWork,
              includeWorkInProgressEffects
            ), safelyAttachRef(finishedWork, finishedWork.return);
            break;
          case 30:
            break;
          default:
            recursivelyTraverseReappearLayoutEffects(
              finishedRoot,
              finishedWork,
              includeWorkInProgressEffects
            );
        }
        parentFiber = parentFiber.sibling;
      }
    }
    function commitOffscreenPassiveMountEffects(current, finishedWork) {
      var previousCache = null;
      current !== null && current.memoizedState !== null && current.memoizedState.cachePool !== null && (previousCache = current.memoizedState.cachePool.pool), current = null, finishedWork.memoizedState !== null && finishedWork.memoizedState.cachePool !== null && (current = finishedWork.memoizedState.cachePool.pool), current !== previousCache && (current != null && current.refCount++, previousCache != null && releaseCache(previousCache));
    }
    function commitCachePassiveMountEffect(current, finishedWork) {
      current = null, finishedWork.alternate !== null && (current = finishedWork.alternate.memoizedState.cache), finishedWork = finishedWork.memoizedState.cache, finishedWork !== current && (finishedWork.refCount++, current != null && releaseCache(current));
    }
    function recursivelyTraversePassiveMountEffects(root2, parentFiber, committedLanes, committedTransitions) {
      if (parentFiber.subtreeFlags & 10256)
        for (parentFiber = parentFiber.child; parentFiber !== null; )
          commitPassiveMountOnFiber(
            root2,
            parentFiber,
            committedLanes,
            committedTransitions
          ), parentFiber = parentFiber.sibling;
    }
    function commitPassiveMountOnFiber(finishedRoot, finishedWork, committedLanes, committedTransitions) {
      var flags = finishedWork.flags;
      switch (finishedWork.tag) {
        case 0:
        case 11:
        case 15:
          recursivelyTraversePassiveMountEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions
          ), flags & 2048 && commitHookEffectListMount(9, finishedWork);
          break;
        case 1:
          recursivelyTraversePassiveMountEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions
          );
          break;
        case 3:
          recursivelyTraversePassiveMountEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions
          ), flags & 2048 && (finishedRoot = null, finishedWork.alternate !== null && (finishedRoot = finishedWork.alternate.memoizedState.cache), finishedWork = finishedWork.memoizedState.cache, finishedWork !== finishedRoot && (finishedWork.refCount++, finishedRoot != null && releaseCache(finishedRoot)));
          break;
        case 12:
          if (flags & 2048) {
            recursivelyTraversePassiveMountEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions
            ), finishedRoot = finishedWork.stateNode;
            try {
              var _finishedWork$memoize2 = finishedWork.memoizedProps, id = _finishedWork$memoize2.id, onPostCommit = _finishedWork$memoize2.onPostCommit;
              typeof onPostCommit == "function" && onPostCommit(
                id,
                finishedWork.alternate === null ? "mount" : "update",
                finishedRoot.passiveEffectDuration,
                -0
              );
            } catch (error) {
              captureCommitPhaseError(finishedWork, finishedWork.return, error);
            }
          } else
            recursivelyTraversePassiveMountEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions
            );
          break;
        case 31:
          recursivelyTraversePassiveMountEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions
          );
          break;
        case 13:
          recursivelyTraversePassiveMountEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions
          );
          break;
        case 23:
          break;
        case 22:
          _finishedWork$memoize2 = finishedWork.stateNode, id = finishedWork.alternate, finishedWork.memoizedState !== null ? _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions
          ) : recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork) : _finishedWork$memoize2._visibility & 2 ? recursivelyTraversePassiveMountEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions
          ) : (_finishedWork$memoize2._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions,
            (finishedWork.subtreeFlags & 10256) !== 0 || !1
          )), flags & 2048 && commitOffscreenPassiveMountEffects(id, finishedWork);
          break;
        case 24:
          recursivelyTraversePassiveMountEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions
          ), flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
          break;
        default:
          recursivelyTraversePassiveMountEffects(
            finishedRoot,
            finishedWork,
            committedLanes,
            committedTransitions
          );
      }
    }
    function recursivelyTraverseReconnectPassiveEffects(finishedRoot$jscomp$0, parentFiber, committedLanes$jscomp$0, committedTransitions$jscomp$0, includeWorkInProgressEffects) {
      for (includeWorkInProgressEffects = includeWorkInProgressEffects && ((parentFiber.subtreeFlags & 10256) !== 0 || !1), parentFiber = parentFiber.child; parentFiber !== null; ) {
        var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, committedLanes = committedLanes$jscomp$0, committedTransitions = committedTransitions$jscomp$0, flags = finishedWork.flags;
        switch (finishedWork.tag) {
          case 0:
          case 11:
          case 15:
            recursivelyTraverseReconnectPassiveEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions,
              includeWorkInProgressEffects
            ), commitHookEffectListMount(8, finishedWork);
            break;
          case 23:
            break;
          case 22:
            var instance = finishedWork.stateNode;
            finishedWork.memoizedState !== null ? instance._visibility & 2 ? recursivelyTraverseReconnectPassiveEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions,
              includeWorkInProgressEffects
            ) : recursivelyTraverseAtomicPassiveEffects(
              finishedRoot,
              finishedWork
            ) : (instance._visibility |= 2, recursivelyTraverseReconnectPassiveEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions,
              includeWorkInProgressEffects
            )), includeWorkInProgressEffects && flags & 2048 && commitOffscreenPassiveMountEffects(
              finishedWork.alternate,
              finishedWork
            );
            break;
          case 24:
            recursivelyTraverseReconnectPassiveEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions,
              includeWorkInProgressEffects
            ), includeWorkInProgressEffects && flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
            break;
          default:
            recursivelyTraverseReconnectPassiveEffects(
              finishedRoot,
              finishedWork,
              committedLanes,
              committedTransitions,
              includeWorkInProgressEffects
            );
        }
        parentFiber = parentFiber.sibling;
      }
    }
    function recursivelyTraverseAtomicPassiveEffects(finishedRoot$jscomp$0, parentFiber) {
      if (parentFiber.subtreeFlags & 10256)
        for (parentFiber = parentFiber.child; parentFiber !== null; ) {
          var finishedRoot = finishedRoot$jscomp$0, finishedWork = parentFiber, flags = finishedWork.flags;
          switch (finishedWork.tag) {
            case 22:
              recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork), flags & 2048 && commitOffscreenPassiveMountEffects(
                finishedWork.alternate,
                finishedWork
              );
              break;
            case 24:
              recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork), flags & 2048 && commitCachePassiveMountEffect(finishedWork.alternate, finishedWork);
              break;
            default:
              recursivelyTraverseAtomicPassiveEffects(finishedRoot, finishedWork);
          }
          parentFiber = parentFiber.sibling;
        }
    }
    var suspenseyCommitFlag = 8192;
    function recursivelyAccumulateSuspenseyCommit(parentFiber, committedLanes, suspendedState) {
      if (parentFiber.subtreeFlags & suspenseyCommitFlag)
        for (parentFiber = parentFiber.child; parentFiber !== null; )
          accumulateSuspenseyCommitOnFiber(
            parentFiber,
            committedLanes,
            suspendedState
          ), parentFiber = parentFiber.sibling;
    }
    function accumulateSuspenseyCommitOnFiber(fiber, committedLanes, suspendedState) {
      switch (fiber.tag) {
        case 26:
          recursivelyAccumulateSuspenseyCommit(
            fiber,
            committedLanes,
            suspendedState
          ), fiber.flags & suspenseyCommitFlag && fiber.memoizedState !== null && suspendResource(
            suspendedState,
            currentHoistableRoot,
            fiber.memoizedState,
            fiber.memoizedProps
          );
          break;
        case 5:
          recursivelyAccumulateSuspenseyCommit(
            fiber,
            committedLanes,
            suspendedState
          );
          break;
        case 3:
        case 4:
          var previousHoistableRoot = currentHoistableRoot;
          currentHoistableRoot = getHoistableRoot(fiber.stateNode.containerInfo), recursivelyAccumulateSuspenseyCommit(
            fiber,
            committedLanes,
            suspendedState
          ), currentHoistableRoot = previousHoistableRoot;
          break;
        case 22:
          fiber.memoizedState === null && (previousHoistableRoot = fiber.alternate, previousHoistableRoot !== null && previousHoistableRoot.memoizedState !== null ? (previousHoistableRoot = suspenseyCommitFlag, suspenseyCommitFlag = 16777216, recursivelyAccumulateSuspenseyCommit(
            fiber,
            committedLanes,
            suspendedState
          ), suspenseyCommitFlag = previousHoistableRoot) : recursivelyAccumulateSuspenseyCommit(
            fiber,
            committedLanes,
            suspendedState
          ));
          break;
        default:
          recursivelyAccumulateSuspenseyCommit(
            fiber,
            committedLanes,
            suspendedState
          );
      }
    }
    function detachAlternateSiblings(parentFiber) {
      var previousFiber = parentFiber.alternate;
      if (previousFiber !== null && (parentFiber = previousFiber.child, parentFiber !== null)) {
        previousFiber.child = null;
        do
          previousFiber = parentFiber.sibling, parentFiber.sibling = null, parentFiber = previousFiber;
        while (parentFiber !== null);
      }
    }
    function recursivelyTraversePassiveUnmountEffects(parentFiber) {
      var deletions = parentFiber.deletions;
      if ((parentFiber.flags & 16) !== 0) {
        if (deletions !== null)
          for (var i = 0; i < deletions.length; i++) {
            var childToDelete = deletions[i];
            nextEffect = childToDelete, commitPassiveUnmountEffectsInsideOfDeletedTree_begin(
              childToDelete,
              parentFiber
            );
          }
        detachAlternateSiblings(parentFiber);
      }
      if (parentFiber.subtreeFlags & 10256)
        for (parentFiber = parentFiber.child; parentFiber !== null; )
          commitPassiveUnmountOnFiber(parentFiber), parentFiber = parentFiber.sibling;
    }
    function commitPassiveUnmountOnFiber(finishedWork) {
      switch (finishedWork.tag) {
        case 0:
        case 11:
        case 15:
          recursivelyTraversePassiveUnmountEffects(finishedWork), finishedWork.flags & 2048 && commitHookEffectListUnmount(9, finishedWork, finishedWork.return);
          break;
        case 3:
          recursivelyTraversePassiveUnmountEffects(finishedWork);
          break;
        case 12:
          recursivelyTraversePassiveUnmountEffects(finishedWork);
          break;
        case 22:
          var instance = finishedWork.stateNode;
          finishedWork.memoizedState !== null && instance._visibility & 2 && (finishedWork.return === null || finishedWork.return.tag !== 13) ? (instance._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(finishedWork)) : recursivelyTraversePassiveUnmountEffects(finishedWork);
          break;
        default:
          recursivelyTraversePassiveUnmountEffects(finishedWork);
      }
    }
    function recursivelyTraverseDisconnectPassiveEffects(parentFiber) {
      var deletions = parentFiber.deletions;
      if ((parentFiber.flags & 16) !== 0) {
        if (deletions !== null)
          for (var i = 0; i < deletions.length; i++) {
            var childToDelete = deletions[i];
            nextEffect = childToDelete, commitPassiveUnmountEffectsInsideOfDeletedTree_begin(
              childToDelete,
              parentFiber
            );
          }
        detachAlternateSiblings(parentFiber);
      }
      for (parentFiber = parentFiber.child; parentFiber !== null; ) {
        switch (deletions = parentFiber, deletions.tag) {
          case 0:
          case 11:
          case 15:
            commitHookEffectListUnmount(8, deletions, deletions.return), recursivelyTraverseDisconnectPassiveEffects(deletions);
            break;
          case 22:
            i = deletions.stateNode, i._visibility & 2 && (i._visibility &= -3, recursivelyTraverseDisconnectPassiveEffects(deletions));
            break;
          default:
            recursivelyTraverseDisconnectPassiveEffects(deletions);
        }
        parentFiber = parentFiber.sibling;
      }
    }
    function commitPassiveUnmountEffectsInsideOfDeletedTree_begin(deletedSubtreeRoot, nearestMountedAncestor) {
      for (; nextEffect !== null; ) {
        var fiber = nextEffect;
        switch (fiber.tag) {
          case 0:
          case 11:
          case 15:
            commitHookEffectListUnmount(8, fiber, nearestMountedAncestor);
            break;
          case 23:
          case 22:
            if (fiber.memoizedState !== null && fiber.memoizedState.cachePool !== null) {
              var cache = fiber.memoizedState.cachePool.pool;
              cache != null && cache.refCount++;
            }
            break;
          case 24:
            releaseCache(fiber.memoizedState.cache);
        }
        if (cache = fiber.child, cache !== null) cache.return = fiber, nextEffect = cache;
        else
          a: for (fiber = deletedSubtreeRoot; nextEffect !== null; ) {
            cache = nextEffect;
            var sibling = cache.sibling, returnFiber = cache.return;
            if (detachFiberAfterEffects(cache), cache === fiber) {
              nextEffect = null;
              break a;
            }
            if (sibling !== null) {
              sibling.return = returnFiber, nextEffect = sibling;
              break a;
            }
            nextEffect = returnFiber;
          }
      }
    }
    var DefaultAsyncDispatcher = {
      getCacheForType: function(resourceType) {
        var cache = readContext(CacheContext), cacheForType = cache.data.get(resourceType);
        return cacheForType === void 0 && (cacheForType = resourceType(), cache.data.set(resourceType, cacheForType)), cacheForType;
      },
      cacheSignal: function() {
        return readContext(CacheContext).controller.signal;
      }
    }, PossiblyWeakMap = typeof WeakMap == "function" ? WeakMap : Map, executionContext = 0, workInProgressRoot = null, workInProgress = null, workInProgressRootRenderLanes = 0, workInProgressSuspendedReason = 0, workInProgressThrownValue = null, workInProgressRootDidSkipSuspendedSiblings = !1, workInProgressRootIsPrerendering = !1, workInProgressRootDidAttachPingListener = !1, entangledRenderLanes = 0, workInProgressRootExitStatus = 0, workInProgressRootSkippedLanes = 0, workInProgressRootInterleavedUpdatedLanes = 0, workInProgressRootPingedLanes = 0, workInProgressDeferredLane = 0, workInProgressSuspendedRetryLanes = 0, workInProgressRootConcurrentErrors = null, workInProgressRootRecoverableErrors = null, workInProgressRootDidIncludeRecursiveRenderUpdate = !1, globalMostRecentFallbackTime = 0, globalMostRecentTransitionTime = 0, workInProgressRootRenderTargetTime = 1 / 0, workInProgressTransitions = null, legacyErrorBoundariesThatAlreadyFailed = null, pendingEffectsStatus = 0, pendingEffectsRoot = null, pendingFinishedWork = null, pendingEffectsLanes = 0, pendingEffectsRemainingLanes = 0, pendingPassiveTransitions = null, pendingRecoverableErrors = null, nestedUpdateCount = 0, rootWithNestedUpdates = null;
    function requestUpdateLane() {
      return (executionContext & 2) !== 0 && workInProgressRootRenderLanes !== 0 ? workInProgressRootRenderLanes & -workInProgressRootRenderLanes : ReactSharedInternals.T !== null ? requestTransitionLane() : resolveUpdatePriority();
    }
    function requestDeferredLane() {
      if (workInProgressDeferredLane === 0)
        if ((workInProgressRootRenderLanes & 536870912) === 0 || isHydrating) {
          var lane = nextTransitionDeferredLane;
          nextTransitionDeferredLane <<= 1, (nextTransitionDeferredLane & 3932160) === 0 && (nextTransitionDeferredLane = 262144), workInProgressDeferredLane = lane;
        } else workInProgressDeferredLane = 536870912;
      return lane = suspenseHandlerStackCursor.current, lane !== null && (lane.flags |= 32), workInProgressDeferredLane;
    }
    function scheduleUpdateOnFiber(root2, fiber, lane) {
      (root2 === workInProgressRoot && (workInProgressSuspendedReason === 2 || workInProgressSuspendedReason === 9) || root2.cancelPendingCommit !== null) && (prepareFreshStack(root2, 0), markRootSuspended(
        root2,
        workInProgressRootRenderLanes,
        workInProgressDeferredLane,
        !1
      )), markRootUpdated$1(root2, lane), ((executionContext & 2) === 0 || root2 !== workInProgressRoot) && (root2 === workInProgressRoot && ((executionContext & 2) === 0 && (workInProgressRootInterleavedUpdatedLanes |= lane), workInProgressRootExitStatus === 4 && markRootSuspended(
        root2,
        workInProgressRootRenderLanes,
        workInProgressDeferredLane,
        !1
      )), ensureRootIsScheduled(root2));
    }
    function performWorkOnRoot(root$jscomp$0, lanes, forceSync) {
      if ((executionContext & 6) !== 0) throw Error(formatProdErrorMessage(327));
      var shouldTimeSlice = !forceSync && (lanes & 127) === 0 && (lanes & root$jscomp$0.expiredLanes) === 0 || checkIfRootIsPrerendering(root$jscomp$0, lanes), exitStatus = shouldTimeSlice ? renderRootConcurrent(root$jscomp$0, lanes) : renderRootSync(root$jscomp$0, lanes, !0), renderWasConcurrent = shouldTimeSlice;
      do {
        if (exitStatus === 0) {
          workInProgressRootIsPrerendering && !shouldTimeSlice && markRootSuspended(root$jscomp$0, lanes, 0, !1);
          break;
        } else {
          if (forceSync = root$jscomp$0.current.alternate, renderWasConcurrent && !isRenderConsistentWithExternalStores(forceSync)) {
            exitStatus = renderRootSync(root$jscomp$0, lanes, !1), renderWasConcurrent = !1;
            continue;
          }
          if (exitStatus === 2) {
            if (renderWasConcurrent = lanes, root$jscomp$0.errorRecoveryDisabledLanes & renderWasConcurrent)
              var JSCompiler_inline_result = 0;
            else
              JSCompiler_inline_result = root$jscomp$0.pendingLanes & -536870913, JSCompiler_inline_result = JSCompiler_inline_result !== 0 ? JSCompiler_inline_result : JSCompiler_inline_result & 536870912 ? 536870912 : 0;
            if (JSCompiler_inline_result !== 0) {
              lanes = JSCompiler_inline_result;
              a: {
                var root2 = root$jscomp$0;
                exitStatus = workInProgressRootConcurrentErrors;
                var wasRootDehydrated = root2.current.memoizedState.isDehydrated;
                if (wasRootDehydrated && (prepareFreshStack(root2, JSCompiler_inline_result).flags |= 256), JSCompiler_inline_result = renderRootSync(
                  root2,
                  JSCompiler_inline_result,
                  !1
                ), JSCompiler_inline_result !== 2) {
                  if (workInProgressRootDidAttachPingListener && !wasRootDehydrated) {
                    root2.errorRecoveryDisabledLanes |= renderWasConcurrent, workInProgressRootInterleavedUpdatedLanes |= renderWasConcurrent, exitStatus = 4;
                    break a;
                  }
                  renderWasConcurrent = workInProgressRootRecoverableErrors, workInProgressRootRecoverableErrors = exitStatus, renderWasConcurrent !== null && (workInProgressRootRecoverableErrors === null ? workInProgressRootRecoverableErrors = renderWasConcurrent : workInProgressRootRecoverableErrors.push.apply(
                    workInProgressRootRecoverableErrors,
                    renderWasConcurrent
                  ));
                }
                exitStatus = JSCompiler_inline_result;
              }
              if (renderWasConcurrent = !1, exitStatus !== 2) continue;
            }
          }
          if (exitStatus === 1) {
            prepareFreshStack(root$jscomp$0, 0), markRootSuspended(root$jscomp$0, lanes, 0, !0);
            break;
          }
          a: {
            switch (shouldTimeSlice = root$jscomp$0, renderWasConcurrent = exitStatus, renderWasConcurrent) {
              case 0:
              case 1:
                throw Error(formatProdErrorMessage(345));
              case 4:
                if ((lanes & 4194048) !== lanes) break;
              case 6:
                markRootSuspended(
                  shouldTimeSlice,
                  lanes,
                  workInProgressDeferredLane,
                  !workInProgressRootDidSkipSuspendedSiblings
                );
                break a;
              case 2:
                workInProgressRootRecoverableErrors = null;
                break;
              case 3:
              case 5:
                break;
              default:
                throw Error(formatProdErrorMessage(329));
            }
            if ((lanes & 62914560) === lanes && (exitStatus = globalMostRecentFallbackTime + 300 - now(), 10 < exitStatus)) {
              if (markRootSuspended(
                shouldTimeSlice,
                lanes,
                workInProgressDeferredLane,
                !workInProgressRootDidSkipSuspendedSiblings
              ), getNextLanes(shouldTimeSlice, 0, !0) !== 0) break a;
              pendingEffectsLanes = lanes, shouldTimeSlice.timeoutHandle = scheduleTimeout(
                commitRootWhenReady.bind(
                  null,
                  shouldTimeSlice,
                  forceSync,
                  workInProgressRootRecoverableErrors,
                  workInProgressTransitions,
                  workInProgressRootDidIncludeRecursiveRenderUpdate,
                  lanes,
                  workInProgressDeferredLane,
                  workInProgressRootInterleavedUpdatedLanes,
                  workInProgressSuspendedRetryLanes,
                  workInProgressRootDidSkipSuspendedSiblings,
                  renderWasConcurrent,
                  "Throttled",
                  -0,
                  0
                ),
                exitStatus
              );
              break a;
            }
            commitRootWhenReady(
              shouldTimeSlice,
              forceSync,
              workInProgressRootRecoverableErrors,
              workInProgressTransitions,
              workInProgressRootDidIncludeRecursiveRenderUpdate,
              lanes,
              workInProgressDeferredLane,
              workInProgressRootInterleavedUpdatedLanes,
              workInProgressSuspendedRetryLanes,
              workInProgressRootDidSkipSuspendedSiblings,
              renderWasConcurrent,
              null,
              -0,
              0
            );
          }
        }
        break;
      } while (!0);
      ensureRootIsScheduled(root$jscomp$0);
    }
    function commitRootWhenReady(root2, finishedWork, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, lanes, spawnedLane, updatedLanes, suspendedRetryLanes, didSkipSuspendedSiblings, exitStatus, suspendedCommitReason, completedRenderStartTime, completedRenderEndTime) {
      if (root2.timeoutHandle = -1, suspendedCommitReason = finishedWork.subtreeFlags, suspendedCommitReason & 8192 || (suspendedCommitReason & 16785408) === 16785408) {
        suspendedCommitReason = {
          stylesheets: null,
          count: 0,
          imgCount: 0,
          imgBytes: 0,
          suspenseyImages: [],
          waitingForImages: !0,
          waitingForViewTransition: !1,
          unsuspend: noop$1
        }, accumulateSuspenseyCommitOnFiber(
          finishedWork,
          lanes,
          suspendedCommitReason
        );
        var timeoutOffset = (lanes & 62914560) === lanes ? globalMostRecentFallbackTime - now() : (lanes & 4194048) === lanes ? globalMostRecentTransitionTime - now() : 0;
        if (timeoutOffset = waitForCommitToBeReady(
          suspendedCommitReason,
          timeoutOffset
        ), timeoutOffset !== null) {
          pendingEffectsLanes = lanes, root2.cancelPendingCommit = timeoutOffset(
            commitRoot.bind(
              null,
              root2,
              finishedWork,
              lanes,
              recoverableErrors,
              transitions,
              didIncludeRenderPhaseUpdate,
              spawnedLane,
              updatedLanes,
              suspendedRetryLanes,
              exitStatus,
              suspendedCommitReason,
              null,
              completedRenderStartTime,
              completedRenderEndTime
            )
          ), markRootSuspended(root2, lanes, spawnedLane, !didSkipSuspendedSiblings);
          return;
        }
      }
      commitRoot(
        root2,
        finishedWork,
        lanes,
        recoverableErrors,
        transitions,
        didIncludeRenderPhaseUpdate,
        spawnedLane,
        updatedLanes,
        suspendedRetryLanes
      );
    }
    function isRenderConsistentWithExternalStores(finishedWork) {
      for (var node = finishedWork; ; ) {
        var tag = node.tag;
        if ((tag === 0 || tag === 11 || tag === 15) && node.flags & 16384 && (tag = node.updateQueue, tag !== null && (tag = tag.stores, tag !== null)))
          for (var i = 0; i < tag.length; i++) {
            var check = tag[i], getSnapshot = check.getSnapshot;
            check = check.value;
            try {
              if (!objectIs(getSnapshot(), check)) return !1;
            } catch {
              return !1;
            }
          }
        if (tag = node.child, node.subtreeFlags & 16384 && tag !== null)
          tag.return = node, node = tag;
        else {
          if (node === finishedWork) break;
          for (; node.sibling === null; ) {
            if (node.return === null || node.return === finishedWork) return !0;
            node = node.return;
          }
          node.sibling.return = node.return, node = node.sibling;
        }
      }
      return !0;
    }
    function markRootSuspended(root2, suspendedLanes, spawnedLane, didAttemptEntireTree) {
      suspendedLanes &= ~workInProgressRootPingedLanes, suspendedLanes &= ~workInProgressRootInterleavedUpdatedLanes, root2.suspendedLanes |= suspendedLanes, root2.pingedLanes &= ~suspendedLanes, didAttemptEntireTree && (root2.warmLanes |= suspendedLanes), didAttemptEntireTree = root2.expirationTimes;
      for (var lanes = suspendedLanes; 0 < lanes; ) {
        var index$6 = 31 - clz32(lanes), lane = 1 << index$6;
        didAttemptEntireTree[index$6] = -1, lanes &= ~lane;
      }
      spawnedLane !== 0 && markSpawnedDeferredLane(root2, spawnedLane, suspendedLanes);
    }
    function flushSyncWork$1() {
      return (executionContext & 6) === 0 ? (flushSyncWorkAcrossRoots_impl(0, !1), !1) : !0;
    }
    function resetWorkInProgressStack() {
      if (workInProgress !== null) {
        if (workInProgressSuspendedReason === 0)
          var interruptedWork = workInProgress.return;
        else
          interruptedWork = workInProgress, lastContextDependency = currentlyRenderingFiber$1 = null, resetHooksOnUnwind(interruptedWork), thenableState$1 = null, thenableIndexCounter$1 = 0, interruptedWork = workInProgress;
        for (; interruptedWork !== null; )
          unwindInterruptedWork(interruptedWork.alternate, interruptedWork), interruptedWork = interruptedWork.return;
        workInProgress = null;
      }
    }
    function prepareFreshStack(root2, lanes) {
      var timeoutHandle = root2.timeoutHandle;
      timeoutHandle !== -1 && (root2.timeoutHandle = -1, cancelTimeout(timeoutHandle)), timeoutHandle = root2.cancelPendingCommit, timeoutHandle !== null && (root2.cancelPendingCommit = null, timeoutHandle()), pendingEffectsLanes = 0, resetWorkInProgressStack(), workInProgressRoot = root2, workInProgress = timeoutHandle = createWorkInProgress(root2.current, null), workInProgressRootRenderLanes = lanes, workInProgressSuspendedReason = 0, workInProgressThrownValue = null, workInProgressRootDidSkipSuspendedSiblings = !1, workInProgressRootIsPrerendering = checkIfRootIsPrerendering(root2, lanes), workInProgressRootDidAttachPingListener = !1, workInProgressSuspendedRetryLanes = workInProgressDeferredLane = workInProgressRootPingedLanes = workInProgressRootInterleavedUpdatedLanes = workInProgressRootSkippedLanes = workInProgressRootExitStatus = 0, workInProgressRootRecoverableErrors = workInProgressRootConcurrentErrors = null, workInProgressRootDidIncludeRecursiveRenderUpdate = !1, (lanes & 8) !== 0 && (lanes |= lanes & 32);
      var allEntangledLanes = root2.entangledLanes;
      if (allEntangledLanes !== 0)
        for (root2 = root2.entanglements, allEntangledLanes &= lanes; 0 < allEntangledLanes; ) {
          var index$4 = 31 - clz32(allEntangledLanes), lane = 1 << index$4;
          lanes |= root2[index$4], allEntangledLanes &= ~lane;
        }
      return entangledRenderLanes = lanes, finishQueueingConcurrentUpdates(), timeoutHandle;
    }
    function handleThrow(root2, thrownValue) {
      currentlyRenderingFiber = null, ReactSharedInternals.H = ContextOnlyDispatcher, thrownValue === SuspenseException || thrownValue === SuspenseActionException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 3) : thrownValue === SuspenseyCommitException ? (thrownValue = getSuspendedThenable(), workInProgressSuspendedReason = 4) : workInProgressSuspendedReason = thrownValue === SelectiveHydrationException ? 8 : thrownValue !== null && typeof thrownValue == "object" && typeof thrownValue.then == "function" ? 6 : 1, workInProgressThrownValue = thrownValue, workInProgress === null && (workInProgressRootExitStatus = 1, logUncaughtError(
        root2,
        createCapturedValueAtFiber(thrownValue, root2.current)
      ));
    }
    function shouldRemainOnPreviousScreen() {
      var handler = suspenseHandlerStackCursor.current;
      return handler === null ? !0 : (workInProgressRootRenderLanes & 4194048) === workInProgressRootRenderLanes ? shellBoundary === null : (workInProgressRootRenderLanes & 62914560) === workInProgressRootRenderLanes || (workInProgressRootRenderLanes & 536870912) !== 0 ? handler === shellBoundary : !1;
    }
    function pushDispatcher() {
      var prevDispatcher = ReactSharedInternals.H;
      return ReactSharedInternals.H = ContextOnlyDispatcher, prevDispatcher === null ? ContextOnlyDispatcher : prevDispatcher;
    }
    function pushAsyncDispatcher() {
      var prevAsyncDispatcher = ReactSharedInternals.A;
      return ReactSharedInternals.A = DefaultAsyncDispatcher, prevAsyncDispatcher;
    }
    function renderDidSuspendDelayIfPossible() {
      workInProgressRootExitStatus = 4, workInProgressRootDidSkipSuspendedSiblings || (workInProgressRootRenderLanes & 4194048) !== workInProgressRootRenderLanes && suspenseHandlerStackCursor.current !== null || (workInProgressRootIsPrerendering = !0), (workInProgressRootSkippedLanes & 134217727) === 0 && (workInProgressRootInterleavedUpdatedLanes & 134217727) === 0 || workInProgressRoot === null || markRootSuspended(
        workInProgressRoot,
        workInProgressRootRenderLanes,
        workInProgressDeferredLane,
        !1
      );
    }
    function renderRootSync(root2, lanes, shouldYieldForPrerendering) {
      var prevExecutionContext = executionContext;
      executionContext |= 2;
      var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
      (workInProgressRoot !== root2 || workInProgressRootRenderLanes !== lanes) && (workInProgressTransitions = null, prepareFreshStack(root2, lanes)), lanes = !1;
      var exitStatus = workInProgressRootExitStatus;
      a: do
        try {
          if (workInProgressSuspendedReason !== 0 && workInProgress !== null) {
            var unitOfWork = workInProgress, thrownValue = workInProgressThrownValue;
            switch (workInProgressSuspendedReason) {
              case 8:
                resetWorkInProgressStack(), exitStatus = 6;
                break a;
              case 3:
              case 2:
              case 9:
              case 6:
                suspenseHandlerStackCursor.current === null && (lanes = !0);
                var reason = workInProgressSuspendedReason;
                if (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root2, unitOfWork, thrownValue, reason), shouldYieldForPrerendering && workInProgressRootIsPrerendering) {
                  exitStatus = 0;
                  break a;
                }
                break;
              default:
                reason = workInProgressSuspendedReason, workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root2, unitOfWork, thrownValue, reason);
            }
          }
          workLoopSync(), exitStatus = workInProgressRootExitStatus;
          break;
        } catch (thrownValue$165) {
          handleThrow(root2, thrownValue$165);
        }
      while (!0);
      return lanes && root2.shellSuspendCounter++, lastContextDependency = currentlyRenderingFiber$1 = null, executionContext = prevExecutionContext, ReactSharedInternals.H = prevDispatcher, ReactSharedInternals.A = prevAsyncDispatcher, workInProgress === null && (workInProgressRoot = null, workInProgressRootRenderLanes = 0, finishQueueingConcurrentUpdates()), exitStatus;
    }
    function workLoopSync() {
      for (; workInProgress !== null; ) performUnitOfWork(workInProgress);
    }
    function renderRootConcurrent(root2, lanes) {
      var prevExecutionContext = executionContext;
      executionContext |= 2;
      var prevDispatcher = pushDispatcher(), prevAsyncDispatcher = pushAsyncDispatcher();
      workInProgressRoot !== root2 || workInProgressRootRenderLanes !== lanes ? (workInProgressTransitions = null, workInProgressRootRenderTargetTime = now() + 500, prepareFreshStack(root2, lanes)) : workInProgressRootIsPrerendering = checkIfRootIsPrerendering(
        root2,
        lanes
      );
      a: do
        try {
          if (workInProgressSuspendedReason !== 0 && workInProgress !== null) {
            lanes = workInProgress;
            var thrownValue = workInProgressThrownValue;
            b: switch (workInProgressSuspendedReason) {
              case 1:
                workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root2, lanes, thrownValue, 1);
                break;
              case 2:
              case 9:
                if (isThenableResolved(thrownValue)) {
                  workInProgressSuspendedReason = 0, workInProgressThrownValue = null, replaySuspendedUnitOfWork(lanes);
                  break;
                }
                lanes = function() {
                  workInProgressSuspendedReason !== 2 && workInProgressSuspendedReason !== 9 || workInProgressRoot !== root2 || (workInProgressSuspendedReason = 7), ensureRootIsScheduled(root2);
                }, thrownValue.then(lanes, lanes);
                break a;
              case 3:
                workInProgressSuspendedReason = 7;
                break a;
              case 4:
                workInProgressSuspendedReason = 5;
                break a;
              case 7:
                isThenableResolved(thrownValue) ? (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, replaySuspendedUnitOfWork(lanes)) : (workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root2, lanes, thrownValue, 7));
                break;
              case 5:
                var resource = null;
                switch (workInProgress.tag) {
                  case 26:
                    resource = workInProgress.memoizedState;
                  case 5:
                  case 27:
                    var hostFiber = workInProgress;
                    if (resource ? preloadResource(resource) : hostFiber.stateNode.complete) {
                      workInProgressSuspendedReason = 0, workInProgressThrownValue = null;
                      var sibling = hostFiber.sibling;
                      if (sibling !== null) workInProgress = sibling;
                      else {
                        var returnFiber = hostFiber.return;
                        returnFiber !== null ? (workInProgress = returnFiber, completeUnitOfWork(returnFiber)) : workInProgress = null;
                      }
                      break b;
                    }
                }
                workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root2, lanes, thrownValue, 5);
                break;
              case 6:
                workInProgressSuspendedReason = 0, workInProgressThrownValue = null, throwAndUnwindWorkLoop(root2, lanes, thrownValue, 6);
                break;
              case 8:
                resetWorkInProgressStack(), workInProgressRootExitStatus = 6;
                break a;
              default:
                throw Error(formatProdErrorMessage(462));
            }
          }
          workLoopConcurrentByScheduler();
          break;
        } catch (thrownValue$167) {
          handleThrow(root2, thrownValue$167);
        }
      while (!0);
      return lastContextDependency = currentlyRenderingFiber$1 = null, ReactSharedInternals.H = prevDispatcher, ReactSharedInternals.A = prevAsyncDispatcher, executionContext = prevExecutionContext, workInProgress !== null ? 0 : (workInProgressRoot = null, workInProgressRootRenderLanes = 0, finishQueueingConcurrentUpdates(), workInProgressRootExitStatus);
    }
    function workLoopConcurrentByScheduler() {
      for (; workInProgress !== null && !shouldYield(); )
        performUnitOfWork(workInProgress);
    }
    function performUnitOfWork(unitOfWork) {
      var next = beginWork(unitOfWork.alternate, unitOfWork, entangledRenderLanes);
      unitOfWork.memoizedProps = unitOfWork.pendingProps, next === null ? completeUnitOfWork(unitOfWork) : workInProgress = next;
    }
    function replaySuspendedUnitOfWork(unitOfWork) {
      var next = unitOfWork, current = next.alternate;
      switch (next.tag) {
        case 15:
        case 0:
          next = replayFunctionComponent(
            current,
            next,
            next.pendingProps,
            next.type,
            void 0,
            workInProgressRootRenderLanes
          );
          break;
        case 11:
          next = replayFunctionComponent(
            current,
            next,
            next.pendingProps,
            next.type.render,
            next.ref,
            workInProgressRootRenderLanes
          );
          break;
        case 5:
          resetHooksOnUnwind(next);
        default:
          unwindInterruptedWork(current, next), next = workInProgress = resetWorkInProgress(next, entangledRenderLanes), next = beginWork(current, next, entangledRenderLanes);
      }
      unitOfWork.memoizedProps = unitOfWork.pendingProps, next === null ? completeUnitOfWork(unitOfWork) : workInProgress = next;
    }
    function throwAndUnwindWorkLoop(root2, unitOfWork, thrownValue, suspendedReason) {
      lastContextDependency = currentlyRenderingFiber$1 = null, resetHooksOnUnwind(unitOfWork), thenableState$1 = null, thenableIndexCounter$1 = 0;
      var returnFiber = unitOfWork.return;
      try {
        if (throwException(
          root2,
          returnFiber,
          unitOfWork,
          thrownValue,
          workInProgressRootRenderLanes
        )) {
          workInProgressRootExitStatus = 1, logUncaughtError(
            root2,
            createCapturedValueAtFiber(thrownValue, root2.current)
          ), workInProgress = null;
          return;
        }
      } catch (error) {
        if (returnFiber !== null) throw workInProgress = returnFiber, error;
        workInProgressRootExitStatus = 1, logUncaughtError(
          root2,
          createCapturedValueAtFiber(thrownValue, root2.current)
        ), workInProgress = null;
        return;
      }
      unitOfWork.flags & 32768 ? (isHydrating || suspendedReason === 1 ? root2 = !0 : workInProgressRootIsPrerendering || (workInProgressRootRenderLanes & 536870912) !== 0 ? root2 = !1 : (workInProgressRootDidSkipSuspendedSiblings = root2 = !0, (suspendedReason === 2 || suspendedReason === 9 || suspendedReason === 3 || suspendedReason === 6) && (suspendedReason = suspenseHandlerStackCursor.current, suspendedReason !== null && suspendedReason.tag === 13 && (suspendedReason.flags |= 16384))), unwindUnitOfWork(unitOfWork, root2)) : completeUnitOfWork(unitOfWork);
    }
    function completeUnitOfWork(unitOfWork) {
      var completedWork = unitOfWork;
      do {
        if ((completedWork.flags & 32768) !== 0) {
          unwindUnitOfWork(
            completedWork,
            workInProgressRootDidSkipSuspendedSiblings
          );
          return;
        }
        unitOfWork = completedWork.return;
        var next = completeWork(
          completedWork.alternate,
          completedWork,
          entangledRenderLanes
        );
        if (next !== null) {
          workInProgress = next;
          return;
        }
        if (completedWork = completedWork.sibling, completedWork !== null) {
          workInProgress = completedWork;
          return;
        }
        workInProgress = completedWork = unitOfWork;
      } while (completedWork !== null);
      workInProgressRootExitStatus === 0 && (workInProgressRootExitStatus = 5);
    }
    function unwindUnitOfWork(unitOfWork, skipSiblings) {
      do {
        var next = unwindWork(unitOfWork.alternate, unitOfWork);
        if (next !== null) {
          next.flags &= 32767, workInProgress = next;
          return;
        }
        if (next = unitOfWork.return, next !== null && (next.flags |= 32768, next.subtreeFlags = 0, next.deletions = null), !skipSiblings && (unitOfWork = unitOfWork.sibling, unitOfWork !== null)) {
          workInProgress = unitOfWork;
          return;
        }
        workInProgress = unitOfWork = next;
      } while (unitOfWork !== null);
      workInProgressRootExitStatus = 6, workInProgress = null;
    }
    function commitRoot(root2, finishedWork, lanes, recoverableErrors, transitions, didIncludeRenderPhaseUpdate, spawnedLane, updatedLanes, suspendedRetryLanes) {
      root2.cancelPendingCommit = null;
      do
        flushPendingEffects();
      while (pendingEffectsStatus !== 0);
      if ((executionContext & 6) !== 0) throw Error(formatProdErrorMessage(327));
      if (finishedWork !== null) {
        if (finishedWork === root2.current) throw Error(formatProdErrorMessage(177));
        if (didIncludeRenderPhaseUpdate = finishedWork.lanes | finishedWork.childLanes, didIncludeRenderPhaseUpdate |= concurrentlyUpdatedLanes, markRootFinished(
          root2,
          lanes,
          didIncludeRenderPhaseUpdate,
          spawnedLane,
          updatedLanes,
          suspendedRetryLanes
        ), root2 === workInProgressRoot && (workInProgress = workInProgressRoot = null, workInProgressRootRenderLanes = 0), pendingFinishedWork = finishedWork, pendingEffectsRoot = root2, pendingEffectsLanes = lanes, pendingEffectsRemainingLanes = didIncludeRenderPhaseUpdate, pendingPassiveTransitions = transitions, pendingRecoverableErrors = recoverableErrors, (finishedWork.subtreeFlags & 10256) !== 0 || (finishedWork.flags & 10256) !== 0 ? (root2.callbackNode = null, root2.callbackPriority = 0, scheduleCallback$1(NormalPriority$1, function() {
          return flushPassiveEffects(), null;
        })) : (root2.callbackNode = null, root2.callbackPriority = 0), recoverableErrors = (finishedWork.flags & 13878) !== 0, (finishedWork.subtreeFlags & 13878) !== 0 || recoverableErrors) {
          recoverableErrors = ReactSharedInternals.T, ReactSharedInternals.T = null, transitions = ReactDOMSharedInternals.p, ReactDOMSharedInternals.p = 2, spawnedLane = executionContext, executionContext |= 4;
          try {
            commitBeforeMutationEffects(root2, finishedWork, lanes);
          } finally {
            executionContext = spawnedLane, ReactDOMSharedInternals.p = transitions, ReactSharedInternals.T = recoverableErrors;
          }
        }
        pendingEffectsStatus = 1, flushMutationEffects(), flushLayoutEffects(), flushSpawnedWork();
      }
    }
    function flushMutationEffects() {
      if (pendingEffectsStatus === 1) {
        pendingEffectsStatus = 0;
        var root2 = pendingEffectsRoot, finishedWork = pendingFinishedWork, rootMutationHasEffect = (finishedWork.flags & 13878) !== 0;
        if ((finishedWork.subtreeFlags & 13878) !== 0 || rootMutationHasEffect) {
          rootMutationHasEffect = ReactSharedInternals.T, ReactSharedInternals.T = null;
          var previousPriority = ReactDOMSharedInternals.p;
          ReactDOMSharedInternals.p = 2;
          var prevExecutionContext = executionContext;
          executionContext |= 4;
          try {
            commitMutationEffectsOnFiber(finishedWork, root2);
            var priorSelectionInformation = selectionInformation, curFocusedElem = getActiveElementDeep(root2.containerInfo), priorFocusedElem = priorSelectionInformation.focusedElem, priorSelectionRange = priorSelectionInformation.selectionRange;
            if (curFocusedElem !== priorFocusedElem && priorFocusedElem && priorFocusedElem.ownerDocument && containsNode(
              priorFocusedElem.ownerDocument.documentElement,
              priorFocusedElem
            )) {
              if (priorSelectionRange !== null && hasSelectionCapabilities(priorFocusedElem)) {
                var start3 = priorSelectionRange.start, end = priorSelectionRange.end;
                if (end === void 0 && (end = start3), "selectionStart" in priorFocusedElem)
                  priorFocusedElem.selectionStart = start3, priorFocusedElem.selectionEnd = Math.min(
                    end,
                    priorFocusedElem.value.length
                  );
                else {
                  var doc = priorFocusedElem.ownerDocument || document, win = doc && doc.defaultView || window;
                  if (win.getSelection) {
                    var selection = win.getSelection(), length = priorFocusedElem.textContent.length, start$jscomp$0 = Math.min(priorSelectionRange.start, length), end$jscomp$0 = priorSelectionRange.end === void 0 ? start$jscomp$0 : Math.min(priorSelectionRange.end, length);
                    !selection.extend && start$jscomp$0 > end$jscomp$0 && (curFocusedElem = end$jscomp$0, end$jscomp$0 = start$jscomp$0, start$jscomp$0 = curFocusedElem);
                    var startMarker = getNodeForCharacterOffset(
                      priorFocusedElem,
                      start$jscomp$0
                    ), endMarker = getNodeForCharacterOffset(
                      priorFocusedElem,
                      end$jscomp$0
                    );
                    if (startMarker && endMarker && (selection.rangeCount !== 1 || selection.anchorNode !== startMarker.node || selection.anchorOffset !== startMarker.offset || selection.focusNode !== endMarker.node || selection.focusOffset !== endMarker.offset)) {
                      var range = doc.createRange();
                      range.setStart(startMarker.node, startMarker.offset), selection.removeAllRanges(), start$jscomp$0 > end$jscomp$0 ? (selection.addRange(range), selection.extend(endMarker.node, endMarker.offset)) : (range.setEnd(endMarker.node, endMarker.offset), selection.addRange(range));
                    }
                  }
                }
              }
              for (doc = [], selection = priorFocusedElem; selection = selection.parentNode; )
                selection.nodeType === 1 && doc.push({
                  element: selection,
                  left: selection.scrollLeft,
                  top: selection.scrollTop
                });
              for (typeof priorFocusedElem.focus == "function" && priorFocusedElem.focus(), priorFocusedElem = 0; priorFocusedElem < doc.length; priorFocusedElem++) {
                var info = doc[priorFocusedElem];
                info.element.scrollLeft = info.left, info.element.scrollTop = info.top;
              }
            }
            _enabled = !!eventsEnabled, selectionInformation = eventsEnabled = null;
          } finally {
            executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = rootMutationHasEffect;
          }
        }
        root2.current = finishedWork, pendingEffectsStatus = 2;
      }
    }
    function flushLayoutEffects() {
      if (pendingEffectsStatus === 2) {
        pendingEffectsStatus = 0;
        var root2 = pendingEffectsRoot, finishedWork = pendingFinishedWork, rootHasLayoutEffect = (finishedWork.flags & 8772) !== 0;
        if ((finishedWork.subtreeFlags & 8772) !== 0 || rootHasLayoutEffect) {
          rootHasLayoutEffect = ReactSharedInternals.T, ReactSharedInternals.T = null;
          var previousPriority = ReactDOMSharedInternals.p;
          ReactDOMSharedInternals.p = 2;
          var prevExecutionContext = executionContext;
          executionContext |= 4;
          try {
            commitLayoutEffectOnFiber(root2, finishedWork.alternate, finishedWork);
          } finally {
            executionContext = prevExecutionContext, ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = rootHasLayoutEffect;
          }
        }
        pendingEffectsStatus = 3;
      }
    }
    function flushSpawnedWork() {
      if (pendingEffectsStatus === 4 || pendingEffectsStatus === 3) {
        pendingEffectsStatus = 0, requestPaint();
        var root2 = pendingEffectsRoot, finishedWork = pendingFinishedWork, lanes = pendingEffectsLanes, recoverableErrors = pendingRecoverableErrors;
        (finishedWork.subtreeFlags & 10256) !== 0 || (finishedWork.flags & 10256) !== 0 ? pendingEffectsStatus = 5 : (pendingEffectsStatus = 0, pendingFinishedWork = pendingEffectsRoot = null, releaseRootPooledCache(root2, root2.pendingLanes));
        var remainingLanes = root2.pendingLanes;
        if (remainingLanes === 0 && (legacyErrorBoundariesThatAlreadyFailed = null), lanesToEventPriority(lanes), finishedWork = finishedWork.stateNode, injectedHook && typeof injectedHook.onCommitFiberRoot == "function")
          try {
            injectedHook.onCommitFiberRoot(
              rendererID,
              finishedWork,
              void 0,
              (finishedWork.current.flags & 128) === 128
            );
          } catch {
          }
        if (recoverableErrors !== null) {
          finishedWork = ReactSharedInternals.T, remainingLanes = ReactDOMSharedInternals.p, ReactDOMSharedInternals.p = 2, ReactSharedInternals.T = null;
          try {
            for (var onRecoverableError = root2.onRecoverableError, i = 0; i < recoverableErrors.length; i++) {
              var recoverableError = recoverableErrors[i];
              onRecoverableError(recoverableError.value, {
                componentStack: recoverableError.stack
              });
            }
          } finally {
            ReactSharedInternals.T = finishedWork, ReactDOMSharedInternals.p = remainingLanes;
          }
        }
        (pendingEffectsLanes & 3) !== 0 && flushPendingEffects(), ensureRootIsScheduled(root2), remainingLanes = root2.pendingLanes, (lanes & 261930) !== 0 && (remainingLanes & 42) !== 0 ? root2 === rootWithNestedUpdates ? nestedUpdateCount++ : (nestedUpdateCount = 0, rootWithNestedUpdates = root2) : nestedUpdateCount = 0, flushSyncWorkAcrossRoots_impl(0, !1);
      }
    }
    function releaseRootPooledCache(root2, remainingLanes) {
      (root2.pooledCacheLanes &= remainingLanes) === 0 && (remainingLanes = root2.pooledCache, remainingLanes != null && (root2.pooledCache = null, releaseCache(remainingLanes)));
    }
    function flushPendingEffects() {
      return flushMutationEffects(), flushLayoutEffects(), flushSpawnedWork(), flushPassiveEffects();
    }
    function flushPassiveEffects() {
      if (pendingEffectsStatus !== 5) return !1;
      var root2 = pendingEffectsRoot, remainingLanes = pendingEffectsRemainingLanes;
      pendingEffectsRemainingLanes = 0;
      var renderPriority = lanesToEventPriority(pendingEffectsLanes), prevTransition = ReactSharedInternals.T, previousPriority = ReactDOMSharedInternals.p;
      try {
        ReactDOMSharedInternals.p = 32 > renderPriority ? 32 : renderPriority, ReactSharedInternals.T = null, renderPriority = pendingPassiveTransitions, pendingPassiveTransitions = null;
        var root$jscomp$0 = pendingEffectsRoot, lanes = pendingEffectsLanes;
        if (pendingEffectsStatus = 0, pendingFinishedWork = pendingEffectsRoot = null, pendingEffectsLanes = 0, (executionContext & 6) !== 0) throw Error(formatProdErrorMessage(331));
        var prevExecutionContext = executionContext;
        if (executionContext |= 4, commitPassiveUnmountOnFiber(root$jscomp$0.current), commitPassiveMountOnFiber(
          root$jscomp$0,
          root$jscomp$0.current,
          lanes,
          renderPriority
        ), executionContext = prevExecutionContext, flushSyncWorkAcrossRoots_impl(0, !1), injectedHook && typeof injectedHook.onPostCommitFiberRoot == "function")
          try {
            injectedHook.onPostCommitFiberRoot(rendererID, root$jscomp$0);
          } catch {
          }
        return !0;
      } finally {
        ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition, releaseRootPooledCache(root2, remainingLanes);
      }
    }
    function captureCommitPhaseErrorOnRoot(rootFiber, sourceFiber, error) {
      sourceFiber = createCapturedValueAtFiber(error, sourceFiber), sourceFiber = createRootErrorUpdate(rootFiber.stateNode, sourceFiber, 2), rootFiber = enqueueUpdate(rootFiber, sourceFiber, 2), rootFiber !== null && (markRootUpdated$1(rootFiber, 2), ensureRootIsScheduled(rootFiber));
    }
    function captureCommitPhaseError(sourceFiber, nearestMountedAncestor, error) {
      if (sourceFiber.tag === 3)
        captureCommitPhaseErrorOnRoot(sourceFiber, sourceFiber, error);
      else
        for (; nearestMountedAncestor !== null; ) {
          if (nearestMountedAncestor.tag === 3) {
            captureCommitPhaseErrorOnRoot(
              nearestMountedAncestor,
              sourceFiber,
              error
            );
            break;
          } else if (nearestMountedAncestor.tag === 1) {
            var instance = nearestMountedAncestor.stateNode;
            if (typeof nearestMountedAncestor.type.getDerivedStateFromError == "function" || typeof instance.componentDidCatch == "function" && (legacyErrorBoundariesThatAlreadyFailed === null || !legacyErrorBoundariesThatAlreadyFailed.has(instance))) {
              sourceFiber = createCapturedValueAtFiber(error, sourceFiber), error = createClassErrorUpdate(2), instance = enqueueUpdate(nearestMountedAncestor, error, 2), instance !== null && (initializeClassErrorUpdate(
                error,
                instance,
                nearestMountedAncestor,
                sourceFiber
              ), markRootUpdated$1(instance, 2), ensureRootIsScheduled(instance));
              break;
            }
          }
          nearestMountedAncestor = nearestMountedAncestor.return;
        }
    }
    function attachPingListener(root2, wakeable, lanes) {
      var pingCache = root2.pingCache;
      if (pingCache === null) {
        pingCache = root2.pingCache = new PossiblyWeakMap();
        var threadIDs = /* @__PURE__ */ new Set();
        pingCache.set(wakeable, threadIDs);
      } else
        threadIDs = pingCache.get(wakeable), threadIDs === void 0 && (threadIDs = /* @__PURE__ */ new Set(), pingCache.set(wakeable, threadIDs));
      threadIDs.has(lanes) || (workInProgressRootDidAttachPingListener = !0, threadIDs.add(lanes), root2 = pingSuspendedRoot.bind(null, root2, wakeable, lanes), wakeable.then(root2, root2));
    }
    function pingSuspendedRoot(root2, wakeable, pingedLanes) {
      var pingCache = root2.pingCache;
      pingCache !== null && pingCache.delete(wakeable), root2.pingedLanes |= root2.suspendedLanes & pingedLanes, root2.warmLanes &= ~pingedLanes, workInProgressRoot === root2 && (workInProgressRootRenderLanes & pingedLanes) === pingedLanes && (workInProgressRootExitStatus === 4 || workInProgressRootExitStatus === 3 && (workInProgressRootRenderLanes & 62914560) === workInProgressRootRenderLanes && 300 > now() - globalMostRecentFallbackTime ? (executionContext & 2) === 0 && prepareFreshStack(root2, 0) : workInProgressRootPingedLanes |= pingedLanes, workInProgressSuspendedRetryLanes === workInProgressRootRenderLanes && (workInProgressSuspendedRetryLanes = 0)), ensureRootIsScheduled(root2);
    }
    function retryTimedOutBoundary(boundaryFiber, retryLane) {
      retryLane === 0 && (retryLane = claimNextRetryLane()), boundaryFiber = enqueueConcurrentRenderForLane(boundaryFiber, retryLane), boundaryFiber !== null && (markRootUpdated$1(boundaryFiber, retryLane), ensureRootIsScheduled(boundaryFiber));
    }
    function retryDehydratedSuspenseBoundary(boundaryFiber) {
      var suspenseState = boundaryFiber.memoizedState, retryLane = 0;
      suspenseState !== null && (retryLane = suspenseState.retryLane), retryTimedOutBoundary(boundaryFiber, retryLane);
    }
    function resolveRetryWakeable(boundaryFiber, wakeable) {
      var retryLane = 0;
      switch (boundaryFiber.tag) {
        case 31:
        case 13:
          var retryCache = boundaryFiber.stateNode, suspenseState = boundaryFiber.memoizedState;
          suspenseState !== null && (retryLane = suspenseState.retryLane);
          break;
        case 19:
          retryCache = boundaryFiber.stateNode;
          break;
        case 22:
          retryCache = boundaryFiber.stateNode._retryCache;
          break;
        default:
          throw Error(formatProdErrorMessage(314));
      }
      retryCache !== null && retryCache.delete(wakeable), retryTimedOutBoundary(boundaryFiber, retryLane);
    }
    function scheduleCallback$1(priorityLevel, callback) {
      return scheduleCallback$3(priorityLevel, callback);
    }
    var firstScheduledRoot = null, lastScheduledRoot = null, didScheduleMicrotask = !1, mightHavePendingSyncWork = !1, isFlushingWork = !1, currentEventTransitionLane = 0;
    function ensureRootIsScheduled(root2) {
      root2 !== lastScheduledRoot && root2.next === null && (lastScheduledRoot === null ? firstScheduledRoot = lastScheduledRoot = root2 : lastScheduledRoot = lastScheduledRoot.next = root2), mightHavePendingSyncWork = !0, didScheduleMicrotask || (didScheduleMicrotask = !0, scheduleImmediateRootScheduleTask());
    }
    function flushSyncWorkAcrossRoots_impl(syncTransitionLanes, onlyLegacy) {
      if (!isFlushingWork && mightHavePendingSyncWork) {
        isFlushingWork = !0;
        do
          for (var didPerformSomeWork = !1, root$170 = firstScheduledRoot; root$170 !== null; ) {
            if (!onlyLegacy)
              if (syncTransitionLanes !== 0) {
                var pendingLanes = root$170.pendingLanes;
                if (pendingLanes === 0) var JSCompiler_inline_result = 0;
                else {
                  var suspendedLanes = root$170.suspendedLanes, pingedLanes = root$170.pingedLanes;
                  JSCompiler_inline_result = (1 << 31 - clz32(42 | syncTransitionLanes) + 1) - 1, JSCompiler_inline_result &= pendingLanes & ~(suspendedLanes & ~pingedLanes), JSCompiler_inline_result = JSCompiler_inline_result & 201326741 ? JSCompiler_inline_result & 201326741 | 1 : JSCompiler_inline_result ? JSCompiler_inline_result | 2 : 0;
                }
                JSCompiler_inline_result !== 0 && (didPerformSomeWork = !0, performSyncWorkOnRoot(root$170, JSCompiler_inline_result));
              } else
                JSCompiler_inline_result = workInProgressRootRenderLanes, JSCompiler_inline_result = getNextLanes(
                  root$170,
                  root$170 === workInProgressRoot ? JSCompiler_inline_result : 0,
                  root$170.cancelPendingCommit !== null || root$170.timeoutHandle !== -1
                ), (JSCompiler_inline_result & 3) === 0 || checkIfRootIsPrerendering(root$170, JSCompiler_inline_result) || (didPerformSomeWork = !0, performSyncWorkOnRoot(root$170, JSCompiler_inline_result));
            root$170 = root$170.next;
          }
        while (didPerformSomeWork);
        isFlushingWork = !1;
      }
    }
    function processRootScheduleInImmediateTask() {
      processRootScheduleInMicrotask();
    }
    function processRootScheduleInMicrotask() {
      mightHavePendingSyncWork = didScheduleMicrotask = !1;
      var syncTransitionLanes = 0;
      currentEventTransitionLane !== 0 && shouldAttemptEagerTransition() && (syncTransitionLanes = currentEventTransitionLane);
      for (var currentTime = now(), prev = null, root2 = firstScheduledRoot; root2 !== null; ) {
        var next = root2.next, nextLanes = scheduleTaskForRootDuringMicrotask(root2, currentTime);
        nextLanes === 0 ? (root2.next = null, prev === null ? firstScheduledRoot = next : prev.next = next, next === null && (lastScheduledRoot = prev)) : (prev = root2, (syncTransitionLanes !== 0 || (nextLanes & 3) !== 0) && (mightHavePendingSyncWork = !0)), root2 = next;
      }
      pendingEffectsStatus !== 0 && pendingEffectsStatus !== 5 || flushSyncWorkAcrossRoots_impl(syncTransitionLanes, !1), currentEventTransitionLane !== 0 && (currentEventTransitionLane = 0);
    }
    function scheduleTaskForRootDuringMicrotask(root2, currentTime) {
      for (var suspendedLanes = root2.suspendedLanes, pingedLanes = root2.pingedLanes, expirationTimes = root2.expirationTimes, lanes = root2.pendingLanes & -62914561; 0 < lanes; ) {
        var index$5 = 31 - clz32(lanes), lane = 1 << index$5, expirationTime = expirationTimes[index$5];
        expirationTime === -1 ? ((lane & suspendedLanes) === 0 || (lane & pingedLanes) !== 0) && (expirationTimes[index$5] = computeExpirationTime(lane, currentTime)) : expirationTime <= currentTime && (root2.expiredLanes |= lane), lanes &= ~lane;
      }
      if (currentTime = workInProgressRoot, suspendedLanes = workInProgressRootRenderLanes, suspendedLanes = getNextLanes(
        root2,
        root2 === currentTime ? suspendedLanes : 0,
        root2.cancelPendingCommit !== null || root2.timeoutHandle !== -1
      ), pingedLanes = root2.callbackNode, suspendedLanes === 0 || root2 === currentTime && (workInProgressSuspendedReason === 2 || workInProgressSuspendedReason === 9) || root2.cancelPendingCommit !== null)
        return pingedLanes !== null && pingedLanes !== null && cancelCallback$1(pingedLanes), root2.callbackNode = null, root2.callbackPriority = 0;
      if ((suspendedLanes & 3) === 0 || checkIfRootIsPrerendering(root2, suspendedLanes)) {
        if (currentTime = suspendedLanes & -suspendedLanes, currentTime === root2.callbackPriority) return currentTime;
        switch (pingedLanes !== null && cancelCallback$1(pingedLanes), lanesToEventPriority(suspendedLanes)) {
          case 2:
          case 8:
            suspendedLanes = UserBlockingPriority;
            break;
          case 32:
            suspendedLanes = NormalPriority$1;
            break;
          case 268435456:
            suspendedLanes = IdlePriority;
            break;
          default:
            suspendedLanes = NormalPriority$1;
        }
        return pingedLanes = performWorkOnRootViaSchedulerTask.bind(null, root2), suspendedLanes = scheduleCallback$3(suspendedLanes, pingedLanes), root2.callbackPriority = currentTime, root2.callbackNode = suspendedLanes, currentTime;
      }
      return pingedLanes !== null && pingedLanes !== null && cancelCallback$1(pingedLanes), root2.callbackPriority = 2, root2.callbackNode = null, 2;
    }
    function performWorkOnRootViaSchedulerTask(root2, didTimeout) {
      if (pendingEffectsStatus !== 0 && pendingEffectsStatus !== 5)
        return root2.callbackNode = null, root2.callbackPriority = 0, null;
      var originalCallbackNode = root2.callbackNode;
      if (flushPendingEffects() && root2.callbackNode !== originalCallbackNode)
        return null;
      var workInProgressRootRenderLanes$jscomp$0 = workInProgressRootRenderLanes;
      return workInProgressRootRenderLanes$jscomp$0 = getNextLanes(
        root2,
        root2 === workInProgressRoot ? workInProgressRootRenderLanes$jscomp$0 : 0,
        root2.cancelPendingCommit !== null || root2.timeoutHandle !== -1
      ), workInProgressRootRenderLanes$jscomp$0 === 0 ? null : (performWorkOnRoot(root2, workInProgressRootRenderLanes$jscomp$0, didTimeout), scheduleTaskForRootDuringMicrotask(root2, now()), root2.callbackNode != null && root2.callbackNode === originalCallbackNode ? performWorkOnRootViaSchedulerTask.bind(null, root2) : null);
    }
    function performSyncWorkOnRoot(root2, lanes) {
      if (flushPendingEffects()) return null;
      performWorkOnRoot(root2, lanes, !0);
    }
    function scheduleImmediateRootScheduleTask() {
      scheduleMicrotask(function() {
        (executionContext & 6) !== 0 ? scheduleCallback$3(
          ImmediatePriority,
          processRootScheduleInImmediateTask
        ) : processRootScheduleInMicrotask();
      });
    }
    function requestTransitionLane() {
      if (currentEventTransitionLane === 0) {
        var actionScopeLane = currentEntangledLane;
        actionScopeLane === 0 && (actionScopeLane = nextTransitionUpdateLane, nextTransitionUpdateLane <<= 1, (nextTransitionUpdateLane & 261888) === 0 && (nextTransitionUpdateLane = 256)), currentEventTransitionLane = actionScopeLane;
      }
      return currentEventTransitionLane;
    }
    function coerceFormActionProp(actionProp) {
      return actionProp == null || typeof actionProp == "symbol" || typeof actionProp == "boolean" ? null : typeof actionProp == "function" ? actionProp : sanitizeURL("" + actionProp);
    }
    function createFormDataWithSubmitter(form, submitter) {
      var temp = submitter.ownerDocument.createElement("input");
      return temp.name = submitter.name, temp.value = submitter.value, form.id && temp.setAttribute("form", form.id), submitter.parentNode.insertBefore(temp, submitter), form = new FormData(form), temp.parentNode.removeChild(temp), form;
    }
    function extractEvents$1(dispatchQueue, domEventName, maybeTargetInst, nativeEvent, nativeEventTarget) {
      if (domEventName === "submit" && maybeTargetInst && maybeTargetInst.stateNode === nativeEventTarget) {
        var action = coerceFormActionProp(
          (nativeEventTarget[internalPropsKey] || null).action
        ), submitter = nativeEvent.submitter;
        submitter && (domEventName = (domEventName = submitter[internalPropsKey] || null) ? coerceFormActionProp(domEventName.formAction) : submitter.getAttribute("formAction"), domEventName !== null && (action = domEventName, submitter = null));
        var event = new SyntheticEvent(
          "action",
          "action",
          null,
          nativeEvent,
          nativeEventTarget
        );
        dispatchQueue.push({
          event,
          listeners: [
            {
              instance: null,
              listener: function() {
                if (nativeEvent.defaultPrevented) {
                  if (currentEventTransitionLane !== 0) {
                    var formData = submitter ? createFormDataWithSubmitter(nativeEventTarget, submitter) : new FormData(nativeEventTarget);
                    startHostTransition(
                      maybeTargetInst,
                      {
                        pending: !0,
                        data: formData,
                        method: nativeEventTarget.method,
                        action
                      },
                      null,
                      formData
                    );
                  }
                } else
                  typeof action == "function" && (event.preventDefault(), formData = submitter ? createFormDataWithSubmitter(nativeEventTarget, submitter) : new FormData(nativeEventTarget), startHostTransition(
                    maybeTargetInst,
                    {
                      pending: !0,
                      data: formData,
                      method: nativeEventTarget.method,
                      action
                    },
                    action,
                    formData
                  ));
              },
              currentTarget: nativeEventTarget
            }
          ]
        });
      }
    }
    for (i$jscomp$inline_1577 = 0; i$jscomp$inline_1577 < simpleEventPluginEvents.length; i$jscomp$inline_1577++)
      eventName$jscomp$inline_1578 = simpleEventPluginEvents[i$jscomp$inline_1577], domEventName$jscomp$inline_1579 = eventName$jscomp$inline_1578.toLowerCase(), capitalizedEvent$jscomp$inline_1580 = eventName$jscomp$inline_1578[0].toUpperCase() + eventName$jscomp$inline_1578.slice(1), registerSimpleEvent(
        domEventName$jscomp$inline_1579,
        "on" + capitalizedEvent$jscomp$inline_1580
      );
    var eventName$jscomp$inline_1578, domEventName$jscomp$inline_1579, capitalizedEvent$jscomp$inline_1580, i$jscomp$inline_1577;
    registerSimpleEvent(ANIMATION_END, "onAnimationEnd");
    registerSimpleEvent(ANIMATION_ITERATION, "onAnimationIteration");
    registerSimpleEvent(ANIMATION_START, "onAnimationStart");
    registerSimpleEvent("dblclick", "onDoubleClick");
    registerSimpleEvent("focusin", "onFocus");
    registerSimpleEvent("focusout", "onBlur");
    registerSimpleEvent(TRANSITION_RUN, "onTransitionRun");
    registerSimpleEvent(TRANSITION_START, "onTransitionStart");
    registerSimpleEvent(TRANSITION_CANCEL, "onTransitionCancel");
    registerSimpleEvent(TRANSITION_END, "onTransitionEnd");
    registerDirectEvent("onMouseEnter", ["mouseout", "mouseover"]);
    registerDirectEvent("onMouseLeave", ["mouseout", "mouseover"]);
    registerDirectEvent("onPointerEnter", ["pointerout", "pointerover"]);
    registerDirectEvent("onPointerLeave", ["pointerout", "pointerover"]);
    registerTwoPhaseEvent(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(" ")
    );
    registerTwoPhaseEvent(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    );
    registerTwoPhaseEvent("onBeforeInput", [
      "compositionend",
      "keypress",
      "textInput",
      "paste"
    ]);
    registerTwoPhaseEvent(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    );
    registerTwoPhaseEvent(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    );
    registerTwoPhaseEvent(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
    var mediaEventTypes = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " "
    ), nonDelegatedEvents = new Set(
      "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(mediaEventTypes)
    );
    function processDispatchQueue(dispatchQueue, eventSystemFlags) {
      eventSystemFlags = (eventSystemFlags & 4) !== 0;
      for (var i = 0; i < dispatchQueue.length; i++) {
        var _dispatchQueue$i = dispatchQueue[i], event = _dispatchQueue$i.event;
        _dispatchQueue$i = _dispatchQueue$i.listeners;
        a: {
          var previousInstance = void 0;
          if (eventSystemFlags)
            for (var i$jscomp$0 = _dispatchQueue$i.length - 1; 0 <= i$jscomp$0; i$jscomp$0--) {
              var _dispatchListeners$i = _dispatchQueue$i[i$jscomp$0], instance = _dispatchListeners$i.instance, currentTarget = _dispatchListeners$i.currentTarget;
              if (_dispatchListeners$i = _dispatchListeners$i.listener, instance !== previousInstance && event.isPropagationStopped())
                break a;
              previousInstance = _dispatchListeners$i, event.currentTarget = currentTarget;
              try {
                previousInstance(event);
              } catch (error) {
                reportGlobalError(error);
              }
              event.currentTarget = null, previousInstance = instance;
            }
          else
            for (i$jscomp$0 = 0; i$jscomp$0 < _dispatchQueue$i.length; i$jscomp$0++) {
              if (_dispatchListeners$i = _dispatchQueue$i[i$jscomp$0], instance = _dispatchListeners$i.instance, currentTarget = _dispatchListeners$i.currentTarget, _dispatchListeners$i = _dispatchListeners$i.listener, instance !== previousInstance && event.isPropagationStopped())
                break a;
              previousInstance = _dispatchListeners$i, event.currentTarget = currentTarget;
              try {
                previousInstance(event);
              } catch (error) {
                reportGlobalError(error);
              }
              event.currentTarget = null, previousInstance = instance;
            }
        }
      }
    }
    function listenToNonDelegatedEvent(domEventName, targetElement) {
      var JSCompiler_inline_result = targetElement[internalEventHandlersKey];
      JSCompiler_inline_result === void 0 && (JSCompiler_inline_result = targetElement[internalEventHandlersKey] = /* @__PURE__ */ new Set());
      var listenerSetKey = domEventName + "__bubble";
      JSCompiler_inline_result.has(listenerSetKey) || (addTrappedEventListener(targetElement, domEventName, 2, !1), JSCompiler_inline_result.add(listenerSetKey));
    }
    function listenToNativeEvent(domEventName, isCapturePhaseListener, target2) {
      var eventSystemFlags = 0;
      isCapturePhaseListener && (eventSystemFlags |= 4), addTrappedEventListener(
        target2,
        domEventName,
        eventSystemFlags,
        isCapturePhaseListener
      );
    }
    var listeningMarker = "_reactListening" + Math.random().toString(36).slice(2);
    function listenToAllSupportedEvents(rootContainerElement) {
      if (!rootContainerElement[listeningMarker]) {
        rootContainerElement[listeningMarker] = !0, allNativeEvents.forEach(function(domEventName) {
          domEventName !== "selectionchange" && (nonDelegatedEvents.has(domEventName) || listenToNativeEvent(domEventName, !1, rootContainerElement), listenToNativeEvent(domEventName, !0, rootContainerElement));
        });
        var ownerDocument = rootContainerElement.nodeType === 9 ? rootContainerElement : rootContainerElement.ownerDocument;
        ownerDocument === null || ownerDocument[listeningMarker] || (ownerDocument[listeningMarker] = !0, listenToNativeEvent("selectionchange", !1, ownerDocument));
      }
    }
    function addTrappedEventListener(targetContainer, domEventName, eventSystemFlags, isCapturePhaseListener) {
      switch (getEventPriority(domEventName)) {
        case 2:
          var listenerWrapper = dispatchDiscreteEvent;
          break;
        case 8:
          listenerWrapper = dispatchContinuousEvent;
          break;
        default:
          listenerWrapper = dispatchEvent;
      }
      eventSystemFlags = listenerWrapper.bind(
        null,
        domEventName,
        eventSystemFlags,
        targetContainer
      ), listenerWrapper = void 0, !passiveBrowserEventsSupported || domEventName !== "touchstart" && domEventName !== "touchmove" && domEventName !== "wheel" || (listenerWrapper = !0), isCapturePhaseListener ? listenerWrapper !== void 0 ? targetContainer.addEventListener(domEventName, eventSystemFlags, {
        capture: !0,
        passive: listenerWrapper
      }) : targetContainer.addEventListener(domEventName, eventSystemFlags, !0) : listenerWrapper !== void 0 ? targetContainer.addEventListener(domEventName, eventSystemFlags, {
        passive: listenerWrapper
      }) : targetContainer.addEventListener(domEventName, eventSystemFlags, !1);
    }
    function dispatchEventForPluginEventSystem(domEventName, eventSystemFlags, nativeEvent, targetInst$jscomp$0, targetContainer) {
      var ancestorInst = targetInst$jscomp$0;
      if ((eventSystemFlags & 1) === 0 && (eventSystemFlags & 2) === 0 && targetInst$jscomp$0 !== null)
        a: for (; ; ) {
          if (targetInst$jscomp$0 === null) return;
          var nodeTag = targetInst$jscomp$0.tag;
          if (nodeTag === 3 || nodeTag === 4) {
            var container = targetInst$jscomp$0.stateNode.containerInfo;
            if (container === targetContainer) break;
            if (nodeTag === 4)
              for (nodeTag = targetInst$jscomp$0.return; nodeTag !== null; ) {
                var grandTag = nodeTag.tag;
                if ((grandTag === 3 || grandTag === 4) && nodeTag.stateNode.containerInfo === targetContainer)
                  return;
                nodeTag = nodeTag.return;
              }
            for (; container !== null; ) {
              if (nodeTag = getClosestInstanceFromNode(container), nodeTag === null) return;
              if (grandTag = nodeTag.tag, grandTag === 5 || grandTag === 6 || grandTag === 26 || grandTag === 27) {
                targetInst$jscomp$0 = ancestorInst = nodeTag;
                continue a;
              }
              container = container.parentNode;
            }
          }
          targetInst$jscomp$0 = targetInst$jscomp$0.return;
        }
      batchedUpdates$1(function() {
        var targetInst = ancestorInst, nativeEventTarget = getEventTarget(nativeEvent), dispatchQueue = [];
        a: {
          var reactName = topLevelEventsToReactNames.get(domEventName);
          if (reactName !== void 0) {
            var SyntheticEventCtor = SyntheticEvent, reactEventType = domEventName;
            switch (domEventName) {
              case "keypress":
                if (getEventCharCode(nativeEvent) === 0) break a;
              case "keydown":
              case "keyup":
                SyntheticEventCtor = SyntheticKeyboardEvent;
                break;
              case "focusin":
                reactEventType = "focus", SyntheticEventCtor = SyntheticFocusEvent;
                break;
              case "focusout":
                reactEventType = "blur", SyntheticEventCtor = SyntheticFocusEvent;
                break;
              case "beforeblur":
              case "afterblur":
                SyntheticEventCtor = SyntheticFocusEvent;
                break;
              case "click":
                if (nativeEvent.button === 2) break a;
              case "auxclick":
              case "dblclick":
              case "mousedown":
              case "mousemove":
              case "mouseup":
              case "mouseout":
              case "mouseover":
              case "contextmenu":
                SyntheticEventCtor = SyntheticMouseEvent;
                break;
              case "drag":
              case "dragend":
              case "dragenter":
              case "dragexit":
              case "dragleave":
              case "dragover":
              case "dragstart":
              case "drop":
                SyntheticEventCtor = SyntheticDragEvent;
                break;
              case "touchcancel":
              case "touchend":
              case "touchmove":
              case "touchstart":
                SyntheticEventCtor = SyntheticTouchEvent;
                break;
              case ANIMATION_END:
              case ANIMATION_ITERATION:
              case ANIMATION_START:
                SyntheticEventCtor = SyntheticAnimationEvent;
                break;
              case TRANSITION_END:
                SyntheticEventCtor = SyntheticTransitionEvent;
                break;
              case "scroll":
              case "scrollend":
                SyntheticEventCtor = SyntheticUIEvent;
                break;
              case "wheel":
                SyntheticEventCtor = SyntheticWheelEvent;
                break;
              case "copy":
              case "cut":
              case "paste":
                SyntheticEventCtor = SyntheticClipboardEvent;
                break;
              case "gotpointercapture":
              case "lostpointercapture":
              case "pointercancel":
              case "pointerdown":
              case "pointermove":
              case "pointerout":
              case "pointerover":
              case "pointerup":
                SyntheticEventCtor = SyntheticPointerEvent;
                break;
              case "toggle":
              case "beforetoggle":
                SyntheticEventCtor = SyntheticToggleEvent;
            }
            var inCapturePhase = (eventSystemFlags & 4) !== 0, accumulateTargetOnly = !inCapturePhase && (domEventName === "scroll" || domEventName === "scrollend"), reactEventName = inCapturePhase ? reactName !== null ? reactName + "Capture" : null : reactName;
            inCapturePhase = [];
            for (var instance = targetInst, lastHostComponent; instance !== null; ) {
              var _instance = instance;
              if (lastHostComponent = _instance.stateNode, _instance = _instance.tag, _instance !== 5 && _instance !== 26 && _instance !== 27 || lastHostComponent === null || reactEventName === null || (_instance = getListener(instance, reactEventName), _instance != null && inCapturePhase.push(
                createDispatchListener(instance, _instance, lastHostComponent)
              )), accumulateTargetOnly) break;
              instance = instance.return;
            }
            0 < inCapturePhase.length && (reactName = new SyntheticEventCtor(
              reactName,
              reactEventType,
              null,
              nativeEvent,
              nativeEventTarget
            ), dispatchQueue.push({ event: reactName, listeners: inCapturePhase }));
          }
        }
        if ((eventSystemFlags & 7) === 0) {
          a: {
            if (reactName = domEventName === "mouseover" || domEventName === "pointerover", SyntheticEventCtor = domEventName === "mouseout" || domEventName === "pointerout", reactName && nativeEvent !== currentReplayingEvent && (reactEventType = nativeEvent.relatedTarget || nativeEvent.fromElement) && (getClosestInstanceFromNode(reactEventType) || reactEventType[internalContainerInstanceKey]))
              break a;
            if ((SyntheticEventCtor || reactName) && (reactName = nativeEventTarget.window === nativeEventTarget ? nativeEventTarget : (reactName = nativeEventTarget.ownerDocument) ? reactName.defaultView || reactName.parentWindow : window, SyntheticEventCtor ? (reactEventType = nativeEvent.relatedTarget || nativeEvent.toElement, SyntheticEventCtor = targetInst, reactEventType = reactEventType ? getClosestInstanceFromNode(reactEventType) : null, reactEventType !== null && (accumulateTargetOnly = getNearestMountedFiber(reactEventType), inCapturePhase = reactEventType.tag, reactEventType !== accumulateTargetOnly || inCapturePhase !== 5 && inCapturePhase !== 27 && inCapturePhase !== 6) && (reactEventType = null)) : (SyntheticEventCtor = null, reactEventType = targetInst), SyntheticEventCtor !== reactEventType)) {
              if (inCapturePhase = SyntheticMouseEvent, _instance = "onMouseLeave", reactEventName = "onMouseEnter", instance = "mouse", (domEventName === "pointerout" || domEventName === "pointerover") && (inCapturePhase = SyntheticPointerEvent, _instance = "onPointerLeave", reactEventName = "onPointerEnter", instance = "pointer"), accumulateTargetOnly = SyntheticEventCtor == null ? reactName : getNodeFromInstance(SyntheticEventCtor), lastHostComponent = reactEventType == null ? reactName : getNodeFromInstance(reactEventType), reactName = new inCapturePhase(
                _instance,
                instance + "leave",
                SyntheticEventCtor,
                nativeEvent,
                nativeEventTarget
              ), reactName.target = accumulateTargetOnly, reactName.relatedTarget = lastHostComponent, _instance = null, getClosestInstanceFromNode(nativeEventTarget) === targetInst && (inCapturePhase = new inCapturePhase(
                reactEventName,
                instance + "enter",
                reactEventType,
                nativeEvent,
                nativeEventTarget
              ), inCapturePhase.target = lastHostComponent, inCapturePhase.relatedTarget = accumulateTargetOnly, _instance = inCapturePhase), accumulateTargetOnly = _instance, SyntheticEventCtor && reactEventType)
                b: {
                  for (inCapturePhase = getParent, reactEventName = SyntheticEventCtor, instance = reactEventType, lastHostComponent = 0, _instance = reactEventName; _instance; _instance = inCapturePhase(_instance))
                    lastHostComponent++;
                  _instance = 0;
                  for (var tempB = instance; tempB; tempB = inCapturePhase(tempB))
                    _instance++;
                  for (; 0 < lastHostComponent - _instance; )
                    reactEventName = inCapturePhase(reactEventName), lastHostComponent--;
                  for (; 0 < _instance - lastHostComponent; )
                    instance = inCapturePhase(instance), _instance--;
                  for (; lastHostComponent--; ) {
                    if (reactEventName === instance || instance !== null && reactEventName === instance.alternate) {
                      inCapturePhase = reactEventName;
                      break b;
                    }
                    reactEventName = inCapturePhase(reactEventName), instance = inCapturePhase(instance);
                  }
                  inCapturePhase = null;
                }
              else inCapturePhase = null;
              SyntheticEventCtor !== null && accumulateEnterLeaveListenersForEvent(
                dispatchQueue,
                reactName,
                SyntheticEventCtor,
                inCapturePhase,
                !1
              ), reactEventType !== null && accumulateTargetOnly !== null && accumulateEnterLeaveListenersForEvent(
                dispatchQueue,
                accumulateTargetOnly,
                reactEventType,
                inCapturePhase,
                !0
              );
            }
          }
          a: {
            if (reactName = targetInst ? getNodeFromInstance(targetInst) : window, SyntheticEventCtor = reactName.nodeName && reactName.nodeName.toLowerCase(), SyntheticEventCtor === "select" || SyntheticEventCtor === "input" && reactName.type === "file")
              var getTargetInstFunc = getTargetInstForChangeEvent;
            else if (isTextInputElement(reactName))
              if (isInputEventSupported)
                getTargetInstFunc = getTargetInstForInputOrChangeEvent;
              else {
                getTargetInstFunc = getTargetInstForInputEventPolyfill;
                var handleEventFunc = handleEventsForInputEventPolyfill;
              }
            else
              SyntheticEventCtor = reactName.nodeName, !SyntheticEventCtor || SyntheticEventCtor.toLowerCase() !== "input" || reactName.type !== "checkbox" && reactName.type !== "radio" ? targetInst && isCustomElement(targetInst.elementType) && (getTargetInstFunc = getTargetInstForChangeEvent) : getTargetInstFunc = getTargetInstForClickEvent;
            if (getTargetInstFunc && (getTargetInstFunc = getTargetInstFunc(domEventName, targetInst))) {
              createAndAccumulateChangeEvent(
                dispatchQueue,
                getTargetInstFunc,
                nativeEvent,
                nativeEventTarget
              );
              break a;
            }
            handleEventFunc && handleEventFunc(domEventName, reactName, targetInst), domEventName === "focusout" && targetInst && reactName.type === "number" && targetInst.memoizedProps.value != null && setDefaultValue(reactName, "number", reactName.value);
          }
          switch (handleEventFunc = targetInst ? getNodeFromInstance(targetInst) : window, domEventName) {
            case "focusin":
              (isTextInputElement(handleEventFunc) || handleEventFunc.contentEditable === "true") && (activeElement = handleEventFunc, activeElementInst = targetInst, lastSelection = null);
              break;
            case "focusout":
              lastSelection = activeElementInst = activeElement = null;
              break;
            case "mousedown":
              mouseDown = !0;
              break;
            case "contextmenu":
            case "mouseup":
            case "dragend":
              mouseDown = !1, constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
              break;
            case "selectionchange":
              if (skipSelectionChangeEvent) break;
            case "keydown":
            case "keyup":
              constructSelectEvent(dispatchQueue, nativeEvent, nativeEventTarget);
          }
          var fallbackData;
          if (canUseCompositionEvent)
            b: {
              switch (domEventName) {
                case "compositionstart":
                  var eventType = "onCompositionStart";
                  break b;
                case "compositionend":
                  eventType = "onCompositionEnd";
                  break b;
                case "compositionupdate":
                  eventType = "onCompositionUpdate";
                  break b;
              }
              eventType = void 0;
            }
          else
            isComposing ? isFallbackCompositionEnd(domEventName, nativeEvent) && (eventType = "onCompositionEnd") : domEventName === "keydown" && nativeEvent.keyCode === 229 && (eventType = "onCompositionStart");
          eventType && (useFallbackCompositionData && nativeEvent.locale !== "ko" && (isComposing || eventType !== "onCompositionStart" ? eventType === "onCompositionEnd" && isComposing && (fallbackData = getData()) : (root = nativeEventTarget, startText = "value" in root ? root.value : root.textContent, isComposing = !0)), handleEventFunc = accumulateTwoPhaseListeners(targetInst, eventType), 0 < handleEventFunc.length && (eventType = new SyntheticCompositionEvent(
            eventType,
            domEventName,
            null,
            nativeEvent,
            nativeEventTarget
          ), dispatchQueue.push({ event: eventType, listeners: handleEventFunc }), fallbackData ? eventType.data = fallbackData : (fallbackData = getDataFromCustomEvent(nativeEvent), fallbackData !== null && (eventType.data = fallbackData)))), (fallbackData = canUseTextInputEvent ? getNativeBeforeInputChars(domEventName, nativeEvent) : getFallbackBeforeInputChars(domEventName, nativeEvent)) && (eventType = accumulateTwoPhaseListeners(targetInst, "onBeforeInput"), 0 < eventType.length && (handleEventFunc = new SyntheticCompositionEvent(
            "onBeforeInput",
            "beforeinput",
            null,
            nativeEvent,
            nativeEventTarget
          ), dispatchQueue.push({
            event: handleEventFunc,
            listeners: eventType
          }), handleEventFunc.data = fallbackData)), extractEvents$1(
            dispatchQueue,
            domEventName,
            targetInst,
            nativeEvent,
            nativeEventTarget
          );
        }
        processDispatchQueue(dispatchQueue, eventSystemFlags);
      });
    }
    function createDispatchListener(instance, listener, currentTarget) {
      return {
        instance,
        listener,
        currentTarget
      };
    }
    function accumulateTwoPhaseListeners(targetFiber, reactName) {
      for (var captureName = reactName + "Capture", listeners3 = []; targetFiber !== null; ) {
        var _instance2 = targetFiber, stateNode = _instance2.stateNode;
        if (_instance2 = _instance2.tag, _instance2 !== 5 && _instance2 !== 26 && _instance2 !== 27 || stateNode === null || (_instance2 = getListener(targetFiber, captureName), _instance2 != null && listeners3.unshift(
          createDispatchListener(targetFiber, _instance2, stateNode)
        ), _instance2 = getListener(targetFiber, reactName), _instance2 != null && listeners3.push(
          createDispatchListener(targetFiber, _instance2, stateNode)
        )), targetFiber.tag === 3) return listeners3;
        targetFiber = targetFiber.return;
      }
      return [];
    }
    function getParent(inst) {
      if (inst === null) return null;
      do
        inst = inst.return;
      while (inst && inst.tag !== 5 && inst.tag !== 27);
      return inst || null;
    }
    function accumulateEnterLeaveListenersForEvent(dispatchQueue, event, target2, common, inCapturePhase) {
      for (var registrationName = event._reactName, listeners3 = []; target2 !== null && target2 !== common; ) {
        var _instance3 = target2, alternate = _instance3.alternate, stateNode = _instance3.stateNode;
        if (_instance3 = _instance3.tag, alternate !== null && alternate === common) break;
        _instance3 !== 5 && _instance3 !== 26 && _instance3 !== 27 || stateNode === null || (alternate = stateNode, inCapturePhase ? (stateNode = getListener(target2, registrationName), stateNode != null && listeners3.unshift(
          createDispatchListener(target2, stateNode, alternate)
        )) : inCapturePhase || (stateNode = getListener(target2, registrationName), stateNode != null && listeners3.push(
          createDispatchListener(target2, stateNode, alternate)
        ))), target2 = target2.return;
      }
      listeners3.length !== 0 && dispatchQueue.push({ event, listeners: listeners3 });
    }
    var NORMALIZE_NEWLINES_REGEX = /\r\n?/g, NORMALIZE_NULL_AND_REPLACEMENT_REGEX = /\u0000|\uFFFD/g;
    function normalizeMarkupForTextOrAttribute(markup) {
      return (typeof markup == "string" ? markup : "" + markup).replace(NORMALIZE_NEWLINES_REGEX, `
`).replace(NORMALIZE_NULL_AND_REPLACEMENT_REGEX, "");
    }
    function checkForUnmatchedText(serverText, clientText) {
      return clientText = normalizeMarkupForTextOrAttribute(clientText), normalizeMarkupForTextOrAttribute(serverText) === clientText;
    }
    function setProp(domElement, tag, key, value, props, prevValue) {
      switch (key) {
        case "children":
          typeof value == "string" ? tag === "body" || tag === "textarea" && value === "" || setTextContent(domElement, value) : (typeof value == "number" || typeof value == "bigint") && tag !== "body" && setTextContent(domElement, "" + value);
          break;
        case "className":
          setValueForKnownAttribute(domElement, "class", value);
          break;
        case "tabIndex":
          setValueForKnownAttribute(domElement, "tabindex", value);
          break;
        case "dir":
        case "role":
        case "viewBox":
        case "width":
        case "height":
          setValueForKnownAttribute(domElement, key, value);
          break;
        case "style":
          setValueForStyles(domElement, value, prevValue);
          break;
        case "data":
          if (tag !== "object") {
            setValueForKnownAttribute(domElement, "data", value);
            break;
          }
        case "src":
        case "href":
          if (value === "" && (tag !== "a" || key !== "href")) {
            domElement.removeAttribute(key);
            break;
          }
          if (value == null || typeof value == "function" || typeof value == "symbol" || typeof value == "boolean") {
            domElement.removeAttribute(key);
            break;
          }
          value = sanitizeURL("" + value), domElement.setAttribute(key, value);
          break;
        case "action":
        case "formAction":
          if (typeof value == "function") {
            domElement.setAttribute(
              key,
              "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
            );
            break;
          } else
            typeof prevValue == "function" && (key === "formAction" ? (tag !== "input" && setProp(domElement, tag, "name", props.name, props, null), setProp(
              domElement,
              tag,
              "formEncType",
              props.formEncType,
              props,
              null
            ), setProp(
              domElement,
              tag,
              "formMethod",
              props.formMethod,
              props,
              null
            ), setProp(
              domElement,
              tag,
              "formTarget",
              props.formTarget,
              props,
              null
            )) : (setProp(domElement, tag, "encType", props.encType, props, null), setProp(domElement, tag, "method", props.method, props, null), setProp(domElement, tag, "target", props.target, props, null)));
          if (value == null || typeof value == "symbol" || typeof value == "boolean") {
            domElement.removeAttribute(key);
            break;
          }
          value = sanitizeURL("" + value), domElement.setAttribute(key, value);
          break;
        case "onClick":
          value != null && (domElement.onclick = noop$1);
          break;
        case "onScroll":
          value != null && listenToNonDelegatedEvent("scroll", domElement);
          break;
        case "onScrollEnd":
          value != null && listenToNonDelegatedEvent("scrollend", domElement);
          break;
        case "dangerouslySetInnerHTML":
          if (value != null) {
            if (typeof value != "object" || !("__html" in value))
              throw Error(formatProdErrorMessage(61));
            if (key = value.__html, key != null) {
              if (props.children != null) throw Error(formatProdErrorMessage(60));
              domElement.innerHTML = key;
            }
          }
          break;
        case "multiple":
          domElement.multiple = value && typeof value != "function" && typeof value != "symbol";
          break;
        case "muted":
          domElement.muted = value && typeof value != "function" && typeof value != "symbol";
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "defaultValue":
        case "defaultChecked":
        case "innerHTML":
        case "ref":
          break;
        case "autoFocus":
          break;
        case "xlinkHref":
          if (value == null || typeof value == "function" || typeof value == "boolean" || typeof value == "symbol") {
            domElement.removeAttribute("xlink:href");
            break;
          }
          key = sanitizeURL("" + value), domElement.setAttributeNS(
            "http://www.w3.org/1999/xlink",
            "xlink:href",
            key
          );
          break;
        case "contentEditable":
        case "spellCheck":
        case "draggable":
        case "value":
        case "autoReverse":
        case "externalResourcesRequired":
        case "focusable":
        case "preserveAlpha":
          value != null && typeof value != "function" && typeof value != "symbol" ? domElement.setAttribute(key, "" + value) : domElement.removeAttribute(key);
          break;
        case "inert":
        case "allowFullScreen":
        case "async":
        case "autoPlay":
        case "controls":
        case "default":
        case "defer":
        case "disabled":
        case "disablePictureInPicture":
        case "disableRemotePlayback":
        case "formNoValidate":
        case "hidden":
        case "loop":
        case "noModule":
        case "noValidate":
        case "open":
        case "playsInline":
        case "readOnly":
        case "required":
        case "reversed":
        case "scoped":
        case "seamless":
        case "itemScope":
          value && typeof value != "function" && typeof value != "symbol" ? domElement.setAttribute(key, "") : domElement.removeAttribute(key);
          break;
        case "capture":
        case "download":
          value === !0 ? domElement.setAttribute(key, "") : value !== !1 && value != null && typeof value != "function" && typeof value != "symbol" ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
          break;
        case "cols":
        case "rows":
        case "size":
        case "span":
          value != null && typeof value != "function" && typeof value != "symbol" && !isNaN(value) && 1 <= value ? domElement.setAttribute(key, value) : domElement.removeAttribute(key);
          break;
        case "rowSpan":
        case "start":
          value == null || typeof value == "function" || typeof value == "symbol" || isNaN(value) ? domElement.removeAttribute(key) : domElement.setAttribute(key, value);
          break;
        case "popover":
          listenToNonDelegatedEvent("beforetoggle", domElement), listenToNonDelegatedEvent("toggle", domElement), setValueForAttribute(domElement, "popover", value);
          break;
        case "xlinkActuate":
          setValueForNamespacedAttribute(
            domElement,
            "http://www.w3.org/1999/xlink",
            "xlink:actuate",
            value
          );
          break;
        case "xlinkArcrole":
          setValueForNamespacedAttribute(
            domElement,
            "http://www.w3.org/1999/xlink",
            "xlink:arcrole",
            value
          );
          break;
        case "xlinkRole":
          setValueForNamespacedAttribute(
            domElement,
            "http://www.w3.org/1999/xlink",
            "xlink:role",
            value
          );
          break;
        case "xlinkShow":
          setValueForNamespacedAttribute(
            domElement,
            "http://www.w3.org/1999/xlink",
            "xlink:show",
            value
          );
          break;
        case "xlinkTitle":
          setValueForNamespacedAttribute(
            domElement,
            "http://www.w3.org/1999/xlink",
            "xlink:title",
            value
          );
          break;
        case "xlinkType":
          setValueForNamespacedAttribute(
            domElement,
            "http://www.w3.org/1999/xlink",
            "xlink:type",
            value
          );
          break;
        case "xmlBase":
          setValueForNamespacedAttribute(
            domElement,
            "http://www.w3.org/XML/1998/namespace",
            "xml:base",
            value
          );
          break;
        case "xmlLang":
          setValueForNamespacedAttribute(
            domElement,
            "http://www.w3.org/XML/1998/namespace",
            "xml:lang",
            value
          );
          break;
        case "xmlSpace":
          setValueForNamespacedAttribute(
            domElement,
            "http://www.w3.org/XML/1998/namespace",
            "xml:space",
            value
          );
          break;
        case "is":
          setValueForAttribute(domElement, "is", value);
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          (!(2 < key.length) || key[0] !== "o" && key[0] !== "O" || key[1] !== "n" && key[1] !== "N") && (key = aliases.get(key) || key, setValueForAttribute(domElement, key, value));
      }
    }
    function setPropOnCustomElement(domElement, tag, key, value, props, prevValue) {
      switch (key) {
        case "style":
          setValueForStyles(domElement, value, prevValue);
          break;
        case "dangerouslySetInnerHTML":
          if (value != null) {
            if (typeof value != "object" || !("__html" in value))
              throw Error(formatProdErrorMessage(61));
            if (key = value.__html, key != null) {
              if (props.children != null) throw Error(formatProdErrorMessage(60));
              domElement.innerHTML = key;
            }
          }
          break;
        case "children":
          typeof value == "string" ? setTextContent(domElement, value) : (typeof value == "number" || typeof value == "bigint") && setTextContent(domElement, "" + value);
          break;
        case "onScroll":
          value != null && listenToNonDelegatedEvent("scroll", domElement);
          break;
        case "onScrollEnd":
          value != null && listenToNonDelegatedEvent("scrollend", domElement);
          break;
        case "onClick":
          value != null && (domElement.onclick = noop$1);
          break;
        case "suppressContentEditableWarning":
        case "suppressHydrationWarning":
        case "innerHTML":
        case "ref":
          break;
        case "innerText":
        case "textContent":
          break;
        default:
          if (!registrationNameDependencies.hasOwnProperty(key))
            a: {
              if (key[0] === "o" && key[1] === "n" && (props = key.endsWith("Capture"), tag = key.slice(2, props ? key.length - 7 : void 0), prevValue = domElement[internalPropsKey] || null, prevValue = prevValue != null ? prevValue[key] : null, typeof prevValue == "function" && domElement.removeEventListener(tag, prevValue, props), typeof value == "function")) {
                typeof prevValue != "function" && prevValue !== null && (key in domElement ? domElement[key] = null : domElement.hasAttribute(key) && domElement.removeAttribute(key)), domElement.addEventListener(tag, value, props);
                break a;
              }
              key in domElement ? domElement[key] = value : value === !0 ? domElement.setAttribute(key, "") : setValueForAttribute(domElement, key, value);
            }
      }
    }
    function setInitialProperties(domElement, tag, props) {
      switch (tag) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "img":
          listenToNonDelegatedEvent("error", domElement), listenToNonDelegatedEvent("load", domElement);
          var hasSrc = !1, hasSrcSet = !1, propKey;
          for (propKey in props)
            if (props.hasOwnProperty(propKey)) {
              var propValue = props[propKey];
              if (propValue != null)
                switch (propKey) {
                  case "src":
                    hasSrc = !0;
                    break;
                  case "srcSet":
                    hasSrcSet = !0;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    throw Error(formatProdErrorMessage(137, tag));
                  default:
                    setProp(domElement, tag, propKey, propValue, props, null);
                }
            }
          hasSrcSet && setProp(domElement, tag, "srcSet", props.srcSet, props, null), hasSrc && setProp(domElement, tag, "src", props.src, props, null);
          return;
        case "input":
          listenToNonDelegatedEvent("invalid", domElement);
          var defaultValue = propKey = propValue = hasSrcSet = null, checked = null, defaultChecked = null;
          for (hasSrc in props)
            if (props.hasOwnProperty(hasSrc)) {
              var propValue$184 = props[hasSrc];
              if (propValue$184 != null)
                switch (hasSrc) {
                  case "name":
                    hasSrcSet = propValue$184;
                    break;
                  case "type":
                    propValue = propValue$184;
                    break;
                  case "checked":
                    checked = propValue$184;
                    break;
                  case "defaultChecked":
                    defaultChecked = propValue$184;
                    break;
                  case "value":
                    propKey = propValue$184;
                    break;
                  case "defaultValue":
                    defaultValue = propValue$184;
                    break;
                  case "children":
                  case "dangerouslySetInnerHTML":
                    if (propValue$184 != null)
                      throw Error(formatProdErrorMessage(137, tag));
                    break;
                  default:
                    setProp(domElement, tag, hasSrc, propValue$184, props, null);
                }
            }
          initInput(
            domElement,
            propKey,
            defaultValue,
            checked,
            defaultChecked,
            propValue,
            hasSrcSet,
            !1
          );
          return;
        case "select":
          listenToNonDelegatedEvent("invalid", domElement), hasSrc = propValue = propKey = null;
          for (hasSrcSet in props)
            if (props.hasOwnProperty(hasSrcSet) && (defaultValue = props[hasSrcSet], defaultValue != null))
              switch (hasSrcSet) {
                case "value":
                  propKey = defaultValue;
                  break;
                case "defaultValue":
                  propValue = defaultValue;
                  break;
                case "multiple":
                  hasSrc = defaultValue;
                default:
                  setProp(domElement, tag, hasSrcSet, defaultValue, props, null);
              }
          tag = propKey, props = propValue, domElement.multiple = !!hasSrc, tag != null ? updateOptions(domElement, !!hasSrc, tag, !1) : props != null && updateOptions(domElement, !!hasSrc, props, !0);
          return;
        case "textarea":
          listenToNonDelegatedEvent("invalid", domElement), propKey = hasSrcSet = hasSrc = null;
          for (propValue in props)
            if (props.hasOwnProperty(propValue) && (defaultValue = props[propValue], defaultValue != null))
              switch (propValue) {
                case "value":
                  hasSrc = defaultValue;
                  break;
                case "defaultValue":
                  hasSrcSet = defaultValue;
                  break;
                case "children":
                  propKey = defaultValue;
                  break;
                case "dangerouslySetInnerHTML":
                  if (defaultValue != null) throw Error(formatProdErrorMessage(91));
                  break;
                default:
                  setProp(domElement, tag, propValue, defaultValue, props, null);
              }
          initTextarea(domElement, hasSrc, hasSrcSet, propKey);
          return;
        case "option":
          for (checked in props)
            props.hasOwnProperty(checked) && (hasSrc = props[checked], hasSrc != null) && (checked === "selected" ? domElement.selected = hasSrc && typeof hasSrc != "function" && typeof hasSrc != "symbol" : setProp(domElement, tag, checked, hasSrc, props, null));
          return;
        case "dialog":
          listenToNonDelegatedEvent("beforetoggle", domElement), listenToNonDelegatedEvent("toggle", domElement), listenToNonDelegatedEvent("cancel", domElement), listenToNonDelegatedEvent("close", domElement);
          break;
        case "iframe":
        case "object":
          listenToNonDelegatedEvent("load", domElement);
          break;
        case "video":
        case "audio":
          for (hasSrc = 0; hasSrc < mediaEventTypes.length; hasSrc++)
            listenToNonDelegatedEvent(mediaEventTypes[hasSrc], domElement);
          break;
        case "image":
          listenToNonDelegatedEvent("error", domElement), listenToNonDelegatedEvent("load", domElement);
          break;
        case "details":
          listenToNonDelegatedEvent("toggle", domElement);
          break;
        case "embed":
        case "source":
        case "link":
          listenToNonDelegatedEvent("error", domElement), listenToNonDelegatedEvent("load", domElement);
        case "area":
        case "base":
        case "br":
        case "col":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "track":
        case "wbr":
        case "menuitem":
          for (defaultChecked in props)
            if (props.hasOwnProperty(defaultChecked) && (hasSrc = props[defaultChecked], hasSrc != null))
              switch (defaultChecked) {
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(formatProdErrorMessage(137, tag));
                default:
                  setProp(domElement, tag, defaultChecked, hasSrc, props, null);
              }
          return;
        default:
          if (isCustomElement(tag)) {
            for (propValue$184 in props)
              props.hasOwnProperty(propValue$184) && (hasSrc = props[propValue$184], hasSrc !== void 0 && setPropOnCustomElement(
                domElement,
                tag,
                propValue$184,
                hasSrc,
                props,
                void 0
              ));
            return;
          }
      }
      for (defaultValue in props)
        props.hasOwnProperty(defaultValue) && (hasSrc = props[defaultValue], hasSrc != null && setProp(domElement, tag, defaultValue, hasSrc, props, null));
    }
    function updateProperties(domElement, tag, lastProps, nextProps) {
      switch (tag) {
        case "div":
        case "span":
        case "svg":
        case "path":
        case "a":
        case "g":
        case "p":
        case "li":
          break;
        case "input":
          var name = null, type = null, value = null, defaultValue = null, lastDefaultValue = null, checked = null, defaultChecked = null;
          for (propKey in lastProps) {
            var lastProp = lastProps[propKey];
            if (lastProps.hasOwnProperty(propKey) && lastProp != null)
              switch (propKey) {
                case "checked":
                  break;
                case "value":
                  break;
                case "defaultValue":
                  lastDefaultValue = lastProp;
                default:
                  nextProps.hasOwnProperty(propKey) || setProp(domElement, tag, propKey, null, nextProps, lastProp);
              }
          }
          for (var propKey$201 in nextProps) {
            var propKey = nextProps[propKey$201];
            if (lastProp = lastProps[propKey$201], nextProps.hasOwnProperty(propKey$201) && (propKey != null || lastProp != null))
              switch (propKey$201) {
                case "type":
                  type = propKey;
                  break;
                case "name":
                  name = propKey;
                  break;
                case "checked":
                  checked = propKey;
                  break;
                case "defaultChecked":
                  defaultChecked = propKey;
                  break;
                case "value":
                  value = propKey;
                  break;
                case "defaultValue":
                  defaultValue = propKey;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (propKey != null)
                    throw Error(formatProdErrorMessage(137, tag));
                  break;
                default:
                  propKey !== lastProp && setProp(
                    domElement,
                    tag,
                    propKey$201,
                    propKey,
                    nextProps,
                    lastProp
                  );
              }
          }
          updateInput(
            domElement,
            value,
            defaultValue,
            lastDefaultValue,
            checked,
            defaultChecked,
            type,
            name
          );
          return;
        case "select":
          propKey = value = defaultValue = propKey$201 = null;
          for (type in lastProps)
            if (lastDefaultValue = lastProps[type], lastProps.hasOwnProperty(type) && lastDefaultValue != null)
              switch (type) {
                case "value":
                  break;
                case "multiple":
                  propKey = lastDefaultValue;
                default:
                  nextProps.hasOwnProperty(type) || setProp(
                    domElement,
                    tag,
                    type,
                    null,
                    nextProps,
                    lastDefaultValue
                  );
              }
          for (name in nextProps)
            if (type = nextProps[name], lastDefaultValue = lastProps[name], nextProps.hasOwnProperty(name) && (type != null || lastDefaultValue != null))
              switch (name) {
                case "value":
                  propKey$201 = type;
                  break;
                case "defaultValue":
                  defaultValue = type;
                  break;
                case "multiple":
                  value = type;
                default:
                  type !== lastDefaultValue && setProp(
                    domElement,
                    tag,
                    name,
                    type,
                    nextProps,
                    lastDefaultValue
                  );
              }
          tag = defaultValue, lastProps = value, nextProps = propKey, propKey$201 != null ? updateOptions(domElement, !!lastProps, propKey$201, !1) : !!nextProps != !!lastProps && (tag != null ? updateOptions(domElement, !!lastProps, tag, !0) : updateOptions(domElement, !!lastProps, lastProps ? [] : "", !1));
          return;
        case "textarea":
          propKey = propKey$201 = null;
          for (defaultValue in lastProps)
            if (name = lastProps[defaultValue], lastProps.hasOwnProperty(defaultValue) && name != null && !nextProps.hasOwnProperty(defaultValue))
              switch (defaultValue) {
                case "value":
                  break;
                case "children":
                  break;
                default:
                  setProp(domElement, tag, defaultValue, null, nextProps, name);
              }
          for (value in nextProps)
            if (name = nextProps[value], type = lastProps[value], nextProps.hasOwnProperty(value) && (name != null || type != null))
              switch (value) {
                case "value":
                  propKey$201 = name;
                  break;
                case "defaultValue":
                  propKey = name;
                  break;
                case "children":
                  break;
                case "dangerouslySetInnerHTML":
                  if (name != null) throw Error(formatProdErrorMessage(91));
                  break;
                default:
                  name !== type && setProp(domElement, tag, value, name, nextProps, type);
              }
          updateTextarea(domElement, propKey$201, propKey);
          return;
        case "option":
          for (var propKey$217 in lastProps)
            propKey$201 = lastProps[propKey$217], lastProps.hasOwnProperty(propKey$217) && propKey$201 != null && !nextProps.hasOwnProperty(propKey$217) && (propKey$217 === "selected" ? domElement.selected = !1 : setProp(
              domElement,
              tag,
              propKey$217,
              null,
              nextProps,
              propKey$201
            ));
          for (lastDefaultValue in nextProps)
            propKey$201 = nextProps[lastDefaultValue], propKey = lastProps[lastDefaultValue], nextProps.hasOwnProperty(lastDefaultValue) && propKey$201 !== propKey && (propKey$201 != null || propKey != null) && (lastDefaultValue === "selected" ? domElement.selected = propKey$201 && typeof propKey$201 != "function" && typeof propKey$201 != "symbol" : setProp(
              domElement,
              tag,
              lastDefaultValue,
              propKey$201,
              nextProps,
              propKey
            ));
          return;
        case "img":
        case "link":
        case "area":
        case "base":
        case "br":
        case "col":
        case "embed":
        case "hr":
        case "keygen":
        case "meta":
        case "param":
        case "source":
        case "track":
        case "wbr":
        case "menuitem":
          for (var propKey$222 in lastProps)
            propKey$201 = lastProps[propKey$222], lastProps.hasOwnProperty(propKey$222) && propKey$201 != null && !nextProps.hasOwnProperty(propKey$222) && setProp(domElement, tag, propKey$222, null, nextProps, propKey$201);
          for (checked in nextProps)
            if (propKey$201 = nextProps[checked], propKey = lastProps[checked], nextProps.hasOwnProperty(checked) && propKey$201 !== propKey && (propKey$201 != null || propKey != null))
              switch (checked) {
                case "children":
                case "dangerouslySetInnerHTML":
                  if (propKey$201 != null)
                    throw Error(formatProdErrorMessage(137, tag));
                  break;
                default:
                  setProp(
                    domElement,
                    tag,
                    checked,
                    propKey$201,
                    nextProps,
                    propKey
                  );
              }
          return;
        default:
          if (isCustomElement(tag)) {
            for (var propKey$227 in lastProps)
              propKey$201 = lastProps[propKey$227], lastProps.hasOwnProperty(propKey$227) && propKey$201 !== void 0 && !nextProps.hasOwnProperty(propKey$227) && setPropOnCustomElement(
                domElement,
                tag,
                propKey$227,
                void 0,
                nextProps,
                propKey$201
              );
            for (defaultChecked in nextProps)
              propKey$201 = nextProps[defaultChecked], propKey = lastProps[defaultChecked], !nextProps.hasOwnProperty(defaultChecked) || propKey$201 === propKey || propKey$201 === void 0 && propKey === void 0 || setPropOnCustomElement(
                domElement,
                tag,
                defaultChecked,
                propKey$201,
                nextProps,
                propKey
              );
            return;
          }
      }
      for (var propKey$232 in lastProps)
        propKey$201 = lastProps[propKey$232], lastProps.hasOwnProperty(propKey$232) && propKey$201 != null && !nextProps.hasOwnProperty(propKey$232) && setProp(domElement, tag, propKey$232, null, nextProps, propKey$201);
      for (lastProp in nextProps)
        propKey$201 = nextProps[lastProp], propKey = lastProps[lastProp], !nextProps.hasOwnProperty(lastProp) || propKey$201 === propKey || propKey$201 == null && propKey == null || setProp(domElement, tag, lastProp, propKey$201, nextProps, propKey);
    }
    function isLikelyStaticResource(initiatorType) {
      switch (initiatorType) {
        case "css":
        case "script":
        case "font":
        case "img":
        case "image":
        case "input":
        case "link":
          return !0;
        default:
          return !1;
      }
    }
    function estimateBandwidth() {
      if (typeof performance.getEntriesByType == "function") {
        for (var count = 0, bits = 0, resourceEntries = performance.getEntriesByType("resource"), i = 0; i < resourceEntries.length; i++) {
          var entry = resourceEntries[i], transferSize = entry.transferSize, initiatorType = entry.initiatorType, duration = entry.duration;
          if (transferSize && duration && isLikelyStaticResource(initiatorType)) {
            for (initiatorType = 0, duration = entry.responseEnd, i += 1; i < resourceEntries.length; i++) {
              var overlapEntry = resourceEntries[i], overlapStartTime = overlapEntry.startTime;
              if (overlapStartTime > duration) break;
              var overlapTransferSize = overlapEntry.transferSize, overlapInitiatorType = overlapEntry.initiatorType;
              overlapTransferSize && isLikelyStaticResource(overlapInitiatorType) && (overlapEntry = overlapEntry.responseEnd, initiatorType += overlapTransferSize * (overlapEntry < duration ? 1 : (duration - overlapStartTime) / (overlapEntry - overlapStartTime)));
            }
            if (--i, bits += 8 * (transferSize + initiatorType) / (entry.duration / 1e3), count++, 10 < count) break;
          }
        }
        if (0 < count) return bits / count / 1e6;
      }
      return navigator.connection && (count = navigator.connection.downlink, typeof count == "number") ? count : 5;
    }
    var eventsEnabled = null, selectionInformation = null;
    function getOwnerDocumentFromRootContainer(rootContainerElement) {
      return rootContainerElement.nodeType === 9 ? rootContainerElement : rootContainerElement.ownerDocument;
    }
    function getOwnHostContext(namespaceURI) {
      switch (namespaceURI) {
        case "http://www.w3.org/2000/svg":
          return 1;
        case "http://www.w3.org/1998/Math/MathML":
          return 2;
        default:
          return 0;
      }
    }
    function getChildHostContextProd(parentNamespace, type) {
      if (parentNamespace === 0)
        switch (type) {
          case "svg":
            return 1;
          case "math":
            return 2;
          default:
            return 0;
        }
      return parentNamespace === 1 && type === "foreignObject" ? 0 : parentNamespace;
    }
    function shouldSetTextContent(type, props) {
      return type === "textarea" || type === "noscript" || typeof props.children == "string" || typeof props.children == "number" || typeof props.children == "bigint" || typeof props.dangerouslySetInnerHTML == "object" && props.dangerouslySetInnerHTML !== null && props.dangerouslySetInnerHTML.__html != null;
    }
    var currentPopstateTransitionEvent = null;
    function shouldAttemptEagerTransition() {
      var event = window.event;
      return event && event.type === "popstate" ? event === currentPopstateTransitionEvent ? !1 : (currentPopstateTransitionEvent = event, !0) : (currentPopstateTransitionEvent = null, !1);
    }
    var scheduleTimeout = typeof setTimeout == "function" ? setTimeout : void 0, cancelTimeout = typeof clearTimeout == "function" ? clearTimeout : void 0, localPromise = typeof Promise == "function" ? Promise : void 0, scheduleMicrotask = typeof queueMicrotask == "function" ? queueMicrotask : typeof localPromise < "u" ? function(callback) {
      return localPromise.resolve(null).then(callback).catch(handleErrorInNextTick);
    } : scheduleTimeout;
    function handleErrorInNextTick(error) {
      setTimeout(function() {
        throw error;
      });
    }
    function isSingletonScope(type) {
      return type === "head";
    }
    function clearHydrationBoundary(parentInstance, hydrationInstance) {
      var node = hydrationInstance, depth = 0;
      do {
        var nextNode = node.nextSibling;
        if (parentInstance.removeChild(node), nextNode && nextNode.nodeType === 8)
          if (node = nextNode.data, node === "/$" || node === "/&") {
            if (depth === 0) {
              parentInstance.removeChild(nextNode), retryIfBlockedOn(hydrationInstance);
              return;
            }
            depth--;
          } else if (node === "$" || node === "$?" || node === "$~" || node === "$!" || node === "&")
            depth++;
          else if (node === "html")
            releaseSingletonInstance(parentInstance.ownerDocument.documentElement);
          else if (node === "head") {
            node = parentInstance.ownerDocument.head, releaseSingletonInstance(node);
            for (var node$jscomp$0 = node.firstChild; node$jscomp$0; ) {
              var nextNode$jscomp$0 = node$jscomp$0.nextSibling, nodeName = node$jscomp$0.nodeName;
              node$jscomp$0[internalHoistableMarker] || nodeName === "SCRIPT" || nodeName === "STYLE" || nodeName === "LINK" && node$jscomp$0.rel.toLowerCase() === "stylesheet" || node.removeChild(node$jscomp$0), node$jscomp$0 = nextNode$jscomp$0;
            }
          } else
            node === "body" && releaseSingletonInstance(parentInstance.ownerDocument.body);
        node = nextNode;
      } while (node);
      retryIfBlockedOn(hydrationInstance);
    }
    function hideOrUnhideDehydratedBoundary(suspenseInstance, isHidden) {
      var node = suspenseInstance;
      suspenseInstance = 0;
      do {
        var nextNode = node.nextSibling;
        if (node.nodeType === 1 ? isHidden ? (node._stashedDisplay = node.style.display, node.style.display = "none") : (node.style.display = node._stashedDisplay || "", node.getAttribute("style") === "" && node.removeAttribute("style")) : node.nodeType === 3 && (isHidden ? (node._stashedText = node.nodeValue, node.nodeValue = "") : node.nodeValue = node._stashedText || ""), nextNode && nextNode.nodeType === 8)
          if (node = nextNode.data, node === "/$") {
            if (suspenseInstance === 0) break;
            suspenseInstance--;
          } else
            node !== "$" && node !== "$?" && node !== "$~" && node !== "$!" || suspenseInstance++;
        node = nextNode;
      } while (node);
    }
    function clearContainerSparingly(container) {
      var nextNode = container.firstChild;
      for (nextNode && nextNode.nodeType === 10 && (nextNode = nextNode.nextSibling); nextNode; ) {
        var node = nextNode;
        switch (nextNode = nextNode.nextSibling, node.nodeName) {
          case "HTML":
          case "HEAD":
          case "BODY":
            clearContainerSparingly(node), detachDeletedInstance(node);
            continue;
          case "SCRIPT":
          case "STYLE":
            continue;
          case "LINK":
            if (node.rel.toLowerCase() === "stylesheet") continue;
        }
        container.removeChild(node);
      }
    }
    function canHydrateInstance(instance, type, props, inRootOrSingleton) {
      for (; instance.nodeType === 1; ) {
        var anyProps = props;
        if (instance.nodeName.toLowerCase() !== type.toLowerCase()) {
          if (!inRootOrSingleton && (instance.nodeName !== "INPUT" || instance.type !== "hidden"))
            break;
        } else if (inRootOrSingleton) {
          if (!instance[internalHoistableMarker])
            switch (type) {
              case "meta":
                if (!instance.hasAttribute("itemprop")) break;
                return instance;
              case "link":
                if (name = instance.getAttribute("rel"), name === "stylesheet" && instance.hasAttribute("data-precedence"))
                  break;
                if (name !== anyProps.rel || instance.getAttribute("href") !== (anyProps.href == null || anyProps.href === "" ? null : anyProps.href) || instance.getAttribute("crossorigin") !== (anyProps.crossOrigin == null ? null : anyProps.crossOrigin) || instance.getAttribute("title") !== (anyProps.title == null ? null : anyProps.title))
                  break;
                return instance;
              case "style":
                if (instance.hasAttribute("data-precedence")) break;
                return instance;
              case "script":
                if (name = instance.getAttribute("src"), (name !== (anyProps.src == null ? null : anyProps.src) || instance.getAttribute("type") !== (anyProps.type == null ? null : anyProps.type) || instance.getAttribute("crossorigin") !== (anyProps.crossOrigin == null ? null : anyProps.crossOrigin)) && name && instance.hasAttribute("async") && !instance.hasAttribute("itemprop"))
                  break;
                return instance;
              default:
                return instance;
            }
        } else if (type === "input" && instance.type === "hidden") {
          var name = anyProps.name == null ? null : "" + anyProps.name;
          if (anyProps.type === "hidden" && instance.getAttribute("name") === name)
            return instance;
        } else return instance;
        if (instance = getNextHydratable(instance.nextSibling), instance === null) break;
      }
      return null;
    }
    function canHydrateTextInstance(instance, text2, inRootOrSingleton) {
      if (text2 === "") return null;
      for (; instance.nodeType !== 3; )
        if ((instance.nodeType !== 1 || instance.nodeName !== "INPUT" || instance.type !== "hidden") && !inRootOrSingleton || (instance = getNextHydratable(instance.nextSibling), instance === null)) return null;
      return instance;
    }
    function canHydrateHydrationBoundary(instance, inRootOrSingleton) {
      for (; instance.nodeType !== 8; )
        if ((instance.nodeType !== 1 || instance.nodeName !== "INPUT" || instance.type !== "hidden") && !inRootOrSingleton || (instance = getNextHydratable(instance.nextSibling), instance === null)) return null;
      return instance;
    }
    function isSuspenseInstancePending(instance) {
      return instance.data === "$?" || instance.data === "$~";
    }
    function isSuspenseInstanceFallback(instance) {
      return instance.data === "$!" || instance.data === "$?" && instance.ownerDocument.readyState !== "loading";
    }
    function registerSuspenseInstanceRetry(instance, callback) {
      var ownerDocument = instance.ownerDocument;
      if (instance.data === "$~") instance._reactRetry = callback;
      else if (instance.data !== "$?" || ownerDocument.readyState !== "loading")
        callback();
      else {
        var listener = function() {
          callback(), ownerDocument.removeEventListener("DOMContentLoaded", listener);
        };
        ownerDocument.addEventListener("DOMContentLoaded", listener), instance._reactRetry = listener;
      }
    }
    function getNextHydratable(node) {
      for (; node != null; node = node.nextSibling) {
        var nodeType = node.nodeType;
        if (nodeType === 1 || nodeType === 3) break;
        if (nodeType === 8) {
          if (nodeType = node.data, nodeType === "$" || nodeType === "$!" || nodeType === "$?" || nodeType === "$~" || nodeType === "&" || nodeType === "F!" || nodeType === "F")
            break;
          if (nodeType === "/$" || nodeType === "/&") return null;
        }
      }
      return node;
    }
    var previousHydratableOnEnteringScopedSingleton = null;
    function getNextHydratableInstanceAfterHydrationBoundary(hydrationInstance) {
      hydrationInstance = hydrationInstance.nextSibling;
      for (var depth = 0; hydrationInstance; ) {
        if (hydrationInstance.nodeType === 8) {
          var data = hydrationInstance.data;
          if (data === "/$" || data === "/&") {
            if (depth === 0)
              return getNextHydratable(hydrationInstance.nextSibling);
            depth--;
          } else
            data !== "$" && data !== "$!" && data !== "$?" && data !== "$~" && data !== "&" || depth++;
        }
        hydrationInstance = hydrationInstance.nextSibling;
      }
      return null;
    }
    function getParentHydrationBoundary(targetInstance) {
      targetInstance = targetInstance.previousSibling;
      for (var depth = 0; targetInstance; ) {
        if (targetInstance.nodeType === 8) {
          var data = targetInstance.data;
          if (data === "$" || data === "$!" || data === "$?" || data === "$~" || data === "&") {
            if (depth === 0) return targetInstance;
            depth--;
          } else data !== "/$" && data !== "/&" || depth++;
        }
        targetInstance = targetInstance.previousSibling;
      }
      return null;
    }
    function resolveSingletonInstance(type, props, rootContainerInstance) {
      switch (props = getOwnerDocumentFromRootContainer(rootContainerInstance), type) {
        case "html":
          if (type = props.documentElement, !type) throw Error(formatProdErrorMessage(452));
          return type;
        case "head":
          if (type = props.head, !type) throw Error(formatProdErrorMessage(453));
          return type;
        case "body":
          if (type = props.body, !type) throw Error(formatProdErrorMessage(454));
          return type;
        default:
          throw Error(formatProdErrorMessage(451));
      }
    }
    function releaseSingletonInstance(instance) {
      for (var attributes = instance.attributes; attributes.length; )
        instance.removeAttributeNode(attributes[0]);
      detachDeletedInstance(instance);
    }
    var preloadPropsMap = /* @__PURE__ */ new Map(), preconnectsSet = /* @__PURE__ */ new Set();
    function getHoistableRoot(container) {
      return typeof container.getRootNode == "function" ? container.getRootNode() : container.nodeType === 9 ? container : container.ownerDocument;
    }
    var previousDispatcher = ReactDOMSharedInternals.d;
    ReactDOMSharedInternals.d = {
      f: flushSyncWork,
      r: requestFormReset,
      D: prefetchDNS,
      C: preconnect,
      L: preload,
      m: preloadModule,
      X: preinitScript,
      S: preinitStyle,
      M: preinitModuleScript
    };
    function flushSyncWork() {
      var previousWasRendering = previousDispatcher.f(), wasRendering = flushSyncWork$1();
      return previousWasRendering || wasRendering;
    }
    function requestFormReset(form) {
      var formInst = getInstanceFromNode(form);
      formInst !== null && formInst.tag === 5 && formInst.type === "form" ? requestFormReset$1(formInst) : previousDispatcher.r(form);
    }
    var globalDocument = typeof document > "u" ? null : document;
    function preconnectAs(rel, href, crossOrigin) {
      var ownerDocument = globalDocument;
      if (ownerDocument && typeof href == "string" && href) {
        var limitedEscapedHref = escapeSelectorAttributeValueInsideDoubleQuotes(href);
        limitedEscapedHref = 'link[rel="' + rel + '"][href="' + limitedEscapedHref + '"]', typeof crossOrigin == "string" && (limitedEscapedHref += '[crossorigin="' + crossOrigin + '"]'), preconnectsSet.has(limitedEscapedHref) || (preconnectsSet.add(limitedEscapedHref), rel = { rel, crossOrigin, href }, ownerDocument.querySelector(limitedEscapedHref) === null && (href = ownerDocument.createElement("link"), setInitialProperties(href, "link", rel), markNodeAsHoistable(href), ownerDocument.head.appendChild(href)));
      }
    }
    function prefetchDNS(href) {
      previousDispatcher.D(href), preconnectAs("dns-prefetch", href, null);
    }
    function preconnect(href, crossOrigin) {
      previousDispatcher.C(href, crossOrigin), preconnectAs("preconnect", href, crossOrigin);
    }
    function preload(href, as, options2) {
      previousDispatcher.L(href, as, options2);
      var ownerDocument = globalDocument;
      if (ownerDocument && href && as) {
        var preloadSelector = 'link[rel="preload"][as="' + escapeSelectorAttributeValueInsideDoubleQuotes(as) + '"]';
        as === "image" && options2 && options2.imageSrcSet ? (preloadSelector += '[imagesrcset="' + escapeSelectorAttributeValueInsideDoubleQuotes(
          options2.imageSrcSet
        ) + '"]', typeof options2.imageSizes == "string" && (preloadSelector += '[imagesizes="' + escapeSelectorAttributeValueInsideDoubleQuotes(
          options2.imageSizes
        ) + '"]')) : preloadSelector += '[href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"]';
        var key = preloadSelector;
        switch (as) {
          case "style":
            key = getStyleKey(href);
            break;
          case "script":
            key = getScriptKey(href);
        }
        preloadPropsMap.has(key) || (href = assign(
          {
            rel: "preload",
            href: as === "image" && options2 && options2.imageSrcSet ? void 0 : href,
            as
          },
          options2
        ), preloadPropsMap.set(key, href), ownerDocument.querySelector(preloadSelector) !== null || as === "style" && ownerDocument.querySelector(getStylesheetSelectorFromKey(key)) || as === "script" && ownerDocument.querySelector(getScriptSelectorFromKey(key)) || (as = ownerDocument.createElement("link"), setInitialProperties(as, "link", href), markNodeAsHoistable(as), ownerDocument.head.appendChild(as)));
      }
    }
    function preloadModule(href, options2) {
      previousDispatcher.m(href, options2);
      var ownerDocument = globalDocument;
      if (ownerDocument && href) {
        var as = options2 && typeof options2.as == "string" ? options2.as : "script", preloadSelector = 'link[rel="modulepreload"][as="' + escapeSelectorAttributeValueInsideDoubleQuotes(as) + '"][href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"]', key = preloadSelector;
        switch (as) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            key = getScriptKey(href);
        }
        if (!preloadPropsMap.has(key) && (href = assign({ rel: "modulepreload", href }, options2), preloadPropsMap.set(key, href), ownerDocument.querySelector(preloadSelector) === null)) {
          switch (as) {
            case "audioworklet":
            case "paintworklet":
            case "serviceworker":
            case "sharedworker":
            case "worker":
            case "script":
              if (ownerDocument.querySelector(getScriptSelectorFromKey(key)))
                return;
          }
          as = ownerDocument.createElement("link"), setInitialProperties(as, "link", href), markNodeAsHoistable(as), ownerDocument.head.appendChild(as);
        }
      }
    }
    function preinitStyle(href, precedence, options2) {
      previousDispatcher.S(href, precedence, options2);
      var ownerDocument = globalDocument;
      if (ownerDocument && href) {
        var styles = getResourcesFromRoot(ownerDocument).hoistableStyles, key = getStyleKey(href);
        precedence = precedence || "default";
        var resource = styles.get(key);
        if (!resource) {
          var state = { loading: 0, preload: null };
          if (resource = ownerDocument.querySelector(
            getStylesheetSelectorFromKey(key)
          ))
            state.loading = 5;
          else {
            href = assign(
              { rel: "stylesheet", href, "data-precedence": precedence },
              options2
            ), (options2 = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(href, options2);
            var link = resource = ownerDocument.createElement("link");
            markNodeAsHoistable(link), setInitialProperties(link, "link", href), link._p = new Promise(function(resolve, reject) {
              link.onload = resolve, link.onerror = reject;
            }), link.addEventListener("load", function() {
              state.loading |= 1;
            }), link.addEventListener("error", function() {
              state.loading |= 2;
            }), state.loading |= 4, insertStylesheet(resource, precedence, ownerDocument);
          }
          resource = {
            type: "stylesheet",
            instance: resource,
            count: 1,
            state
          }, styles.set(key, resource);
        }
      }
    }
    function preinitScript(src, options2) {
      previousDispatcher.X(src, options2);
      var ownerDocument = globalDocument;
      if (ownerDocument && src) {
        var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
        resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({ src, async: !0 }, options2), (options2 = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options2), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
          type: "script",
          instance: resource,
          count: 1,
          state: null
        }, scripts.set(key, resource));
      }
    }
    function preinitModuleScript(src, options2) {
      previousDispatcher.M(src, options2);
      var ownerDocument = globalDocument;
      if (ownerDocument && src) {
        var scripts = getResourcesFromRoot(ownerDocument).hoistableScripts, key = getScriptKey(src), resource = scripts.get(key);
        resource || (resource = ownerDocument.querySelector(getScriptSelectorFromKey(key)), resource || (src = assign({ src, async: !0, type: "module" }, options2), (options2 = preloadPropsMap.get(key)) && adoptPreloadPropsForScript(src, options2), resource = ownerDocument.createElement("script"), markNodeAsHoistable(resource), setInitialProperties(resource, "link", src), ownerDocument.head.appendChild(resource)), resource = {
          type: "script",
          instance: resource,
          count: 1,
          state: null
        }, scripts.set(key, resource));
      }
    }
    function getResource(type, currentProps, pendingProps, currentResource) {
      var JSCompiler_inline_result = (JSCompiler_inline_result = rootInstanceStackCursor.current) ? getHoistableRoot(JSCompiler_inline_result) : null;
      if (!JSCompiler_inline_result) throw Error(formatProdErrorMessage(446));
      switch (type) {
        case "meta":
        case "title":
          return null;
        case "style":
          return typeof pendingProps.precedence == "string" && typeof pendingProps.href == "string" ? (currentProps = getStyleKey(pendingProps.href), pendingProps = getResourcesFromRoot(
            JSCompiler_inline_result
          ).hoistableStyles, currentResource = pendingProps.get(currentProps), currentResource || (currentResource = {
            type: "style",
            instance: null,
            count: 0,
            state: null
          }, pendingProps.set(currentProps, currentResource)), currentResource) : { type: "void", instance: null, count: 0, state: null };
        case "link":
          if (pendingProps.rel === "stylesheet" && typeof pendingProps.href == "string" && typeof pendingProps.precedence == "string") {
            type = getStyleKey(pendingProps.href);
            var styles$243 = getResourcesFromRoot(
              JSCompiler_inline_result
            ).hoistableStyles, resource$244 = styles$243.get(type);
            if (resource$244 || (JSCompiler_inline_result = JSCompiler_inline_result.ownerDocument || JSCompiler_inline_result, resource$244 = {
              type: "stylesheet",
              instance: null,
              count: 0,
              state: { loading: 0, preload: null }
            }, styles$243.set(type, resource$244), (styles$243 = JSCompiler_inline_result.querySelector(
              getStylesheetSelectorFromKey(type)
            )) && !styles$243._p && (resource$244.instance = styles$243, resource$244.state.loading = 5), preloadPropsMap.has(type) || (pendingProps = {
              rel: "preload",
              as: "style",
              href: pendingProps.href,
              crossOrigin: pendingProps.crossOrigin,
              integrity: pendingProps.integrity,
              media: pendingProps.media,
              hrefLang: pendingProps.hrefLang,
              referrerPolicy: pendingProps.referrerPolicy
            }, preloadPropsMap.set(type, pendingProps), styles$243 || preloadStylesheet(
              JSCompiler_inline_result,
              type,
              pendingProps,
              resource$244.state
            ))), currentProps && currentResource === null)
              throw Error(formatProdErrorMessage(528, ""));
            return resource$244;
          }
          if (currentProps && currentResource !== null)
            throw Error(formatProdErrorMessage(529, ""));
          return null;
        case "script":
          return currentProps = pendingProps.async, pendingProps = pendingProps.src, typeof pendingProps == "string" && currentProps && typeof currentProps != "function" && typeof currentProps != "symbol" ? (currentProps = getScriptKey(pendingProps), pendingProps = getResourcesFromRoot(
            JSCompiler_inline_result
          ).hoistableScripts, currentResource = pendingProps.get(currentProps), currentResource || (currentResource = {
            type: "script",
            instance: null,
            count: 0,
            state: null
          }, pendingProps.set(currentProps, currentResource)), currentResource) : { type: "void", instance: null, count: 0, state: null };
        default:
          throw Error(formatProdErrorMessage(444, type));
      }
    }
    function getStyleKey(href) {
      return 'href="' + escapeSelectorAttributeValueInsideDoubleQuotes(href) + '"';
    }
    function getStylesheetSelectorFromKey(key) {
      return 'link[rel="stylesheet"][' + key + "]";
    }
    function stylesheetPropsFromRawProps(rawProps) {
      return assign({}, rawProps, {
        "data-precedence": rawProps.precedence,
        precedence: null
      });
    }
    function preloadStylesheet(ownerDocument, key, preloadProps, state) {
      ownerDocument.querySelector('link[rel="preload"][as="style"][' + key + "]") ? state.loading = 1 : (key = ownerDocument.createElement("link"), state.preload = key, key.addEventListener("load", function() {
        return state.loading |= 1;
      }), key.addEventListener("error", function() {
        return state.loading |= 2;
      }), setInitialProperties(key, "link", preloadProps), markNodeAsHoistable(key), ownerDocument.head.appendChild(key));
    }
    function getScriptKey(src) {
      return '[src="' + escapeSelectorAttributeValueInsideDoubleQuotes(src) + '"]';
    }
    function getScriptSelectorFromKey(key) {
      return "script[async]" + key;
    }
    function acquireResource(hoistableRoot, resource, props) {
      if (resource.count++, resource.instance === null)
        switch (resource.type) {
          case "style":
            var instance = hoistableRoot.querySelector(
              'style[data-href~="' + escapeSelectorAttributeValueInsideDoubleQuotes(props.href) + '"]'
            );
            if (instance)
              return resource.instance = instance, markNodeAsHoistable(instance), instance;
            var styleProps = assign({}, props, {
              "data-href": props.href,
              "data-precedence": props.precedence,
              href: null,
              precedence: null
            });
            return instance = (hoistableRoot.ownerDocument || hoistableRoot).createElement(
              "style"
            ), markNodeAsHoistable(instance), setInitialProperties(instance, "style", styleProps), insertStylesheet(instance, props.precedence, hoistableRoot), resource.instance = instance;
          case "stylesheet":
            styleProps = getStyleKey(props.href);
            var instance$249 = hoistableRoot.querySelector(
              getStylesheetSelectorFromKey(styleProps)
            );
            if (instance$249)
              return resource.state.loading |= 4, resource.instance = instance$249, markNodeAsHoistable(instance$249), instance$249;
            instance = stylesheetPropsFromRawProps(props), (styleProps = preloadPropsMap.get(styleProps)) && adoptPreloadPropsForStylesheet(instance, styleProps), instance$249 = (hoistableRoot.ownerDocument || hoistableRoot).createElement("link"), markNodeAsHoistable(instance$249);
            var linkInstance = instance$249;
            return linkInstance._p = new Promise(function(resolve, reject) {
              linkInstance.onload = resolve, linkInstance.onerror = reject;
            }), setInitialProperties(instance$249, "link", instance), resource.state.loading |= 4, insertStylesheet(instance$249, props.precedence, hoistableRoot), resource.instance = instance$249;
          case "script":
            return instance$249 = getScriptKey(props.src), (styleProps = hoistableRoot.querySelector(
              getScriptSelectorFromKey(instance$249)
            )) ? (resource.instance = styleProps, markNodeAsHoistable(styleProps), styleProps) : (instance = props, (styleProps = preloadPropsMap.get(instance$249)) && (instance = assign({}, props), adoptPreloadPropsForScript(instance, styleProps)), hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot, styleProps = hoistableRoot.createElement("script"), markNodeAsHoistable(styleProps), setInitialProperties(styleProps, "link", instance), hoistableRoot.head.appendChild(styleProps), resource.instance = styleProps);
          case "void":
            return null;
          default:
            throw Error(formatProdErrorMessage(443, resource.type));
        }
      else
        resource.type === "stylesheet" && (resource.state.loading & 4) === 0 && (instance = resource.instance, resource.state.loading |= 4, insertStylesheet(instance, props.precedence, hoistableRoot));
      return resource.instance;
    }
    function insertStylesheet(instance, precedence, root2) {
      for (var nodes = root2.querySelectorAll(
        'link[rel="stylesheet"][data-precedence],style[data-precedence]'
      ), last = nodes.length ? nodes[nodes.length - 1] : null, prior = last, i = 0; i < nodes.length; i++) {
        var node = nodes[i];
        if (node.dataset.precedence === precedence) prior = node;
        else if (prior !== last) break;
      }
      prior ? prior.parentNode.insertBefore(instance, prior.nextSibling) : (precedence = root2.nodeType === 9 ? root2.head : root2, precedence.insertBefore(instance, precedence.firstChild));
    }
    function adoptPreloadPropsForStylesheet(stylesheetProps, preloadProps) {
      stylesheetProps.crossOrigin == null && (stylesheetProps.crossOrigin = preloadProps.crossOrigin), stylesheetProps.referrerPolicy == null && (stylesheetProps.referrerPolicy = preloadProps.referrerPolicy), stylesheetProps.title == null && (stylesheetProps.title = preloadProps.title);
    }
    function adoptPreloadPropsForScript(scriptProps, preloadProps) {
      scriptProps.crossOrigin == null && (scriptProps.crossOrigin = preloadProps.crossOrigin), scriptProps.referrerPolicy == null && (scriptProps.referrerPolicy = preloadProps.referrerPolicy), scriptProps.integrity == null && (scriptProps.integrity = preloadProps.integrity);
    }
    var tagCaches = null;
    function getHydratableHoistableCache(type, keyAttribute, ownerDocument) {
      if (tagCaches === null) {
        var cache = /* @__PURE__ */ new Map(), caches = tagCaches = /* @__PURE__ */ new Map();
        caches.set(ownerDocument, cache);
      } else
        caches = tagCaches, cache = caches.get(ownerDocument), cache || (cache = /* @__PURE__ */ new Map(), caches.set(ownerDocument, cache));
      if (cache.has(type)) return cache;
      for (cache.set(type, null), ownerDocument = ownerDocument.getElementsByTagName(type), caches = 0; caches < ownerDocument.length; caches++) {
        var node = ownerDocument[caches];
        if (!(node[internalHoistableMarker] || node[internalInstanceKey] || type === "link" && node.getAttribute("rel") === "stylesheet") && node.namespaceURI !== "http://www.w3.org/2000/svg") {
          var nodeKey = node.getAttribute(keyAttribute) || "";
          nodeKey = type + nodeKey;
          var existing = cache.get(nodeKey);
          existing ? existing.push(node) : cache.set(nodeKey, [node]);
        }
      }
      return cache;
    }
    function mountHoistable(hoistableRoot, type, instance) {
      hoistableRoot = hoistableRoot.ownerDocument || hoistableRoot, hoistableRoot.head.insertBefore(
        instance,
        type === "title" ? hoistableRoot.querySelector("head > title") : null
      );
    }
    function isHostHoistableType(type, props, hostContext) {
      if (hostContext === 1 || props.itemProp != null) return !1;
      switch (type) {
        case "meta":
        case "title":
          return !0;
        case "style":
          if (typeof props.precedence != "string" || typeof props.href != "string" || props.href === "")
            break;
          return !0;
        case "link":
          if (typeof props.rel != "string" || typeof props.href != "string" || props.href === "" || props.onLoad || props.onError)
            break;
          return props.rel === "stylesheet" ? (type = props.disabled, typeof props.precedence == "string" && type == null) : !0;
        case "script":
          if (props.async && typeof props.async != "function" && typeof props.async != "symbol" && !props.onLoad && !props.onError && props.src && typeof props.src == "string")
            return !0;
      }
      return !1;
    }
    function preloadResource(resource) {
      return !(resource.type === "stylesheet" && (resource.state.loading & 3) === 0);
    }
    function suspendResource(state, hoistableRoot, resource, props) {
      if (resource.type === "stylesheet" && (typeof props.media != "string" || matchMedia(props.media).matches !== !1) && (resource.state.loading & 4) === 0) {
        if (resource.instance === null) {
          var key = getStyleKey(props.href), instance = hoistableRoot.querySelector(
            getStylesheetSelectorFromKey(key)
          );
          if (instance) {
            hoistableRoot = instance._p, hoistableRoot !== null && typeof hoistableRoot == "object" && typeof hoistableRoot.then == "function" && (state.count++, state = onUnsuspend.bind(state), hoistableRoot.then(state, state)), resource.state.loading |= 4, resource.instance = instance, markNodeAsHoistable(instance);
            return;
          }
          instance = hoistableRoot.ownerDocument || hoistableRoot, props = stylesheetPropsFromRawProps(props), (key = preloadPropsMap.get(key)) && adoptPreloadPropsForStylesheet(props, key), instance = instance.createElement("link"), markNodeAsHoistable(instance);
          var linkInstance = instance;
          linkInstance._p = new Promise(function(resolve, reject) {
            linkInstance.onload = resolve, linkInstance.onerror = reject;
          }), setInitialProperties(instance, "link", props), resource.instance = instance;
        }
        state.stylesheets === null && (state.stylesheets = /* @__PURE__ */ new Map()), state.stylesheets.set(resource, hoistableRoot), (hoistableRoot = resource.state.preload) && (resource.state.loading & 3) === 0 && (state.count++, resource = onUnsuspend.bind(state), hoistableRoot.addEventListener("load", resource), hoistableRoot.addEventListener("error", resource));
      }
    }
    var estimatedBytesWithinLimit = 0;
    function waitForCommitToBeReady(state, timeoutOffset) {
      return state.stylesheets && state.count === 0 && insertSuspendedStylesheets(state, state.stylesheets), 0 < state.count || 0 < state.imgCount ? function(commit) {
        var stylesheetTimer = setTimeout(function() {
          if (state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets), state.unsuspend) {
            var unsuspend = state.unsuspend;
            state.unsuspend = null, unsuspend();
          }
        }, 6e4 + timeoutOffset);
        0 < state.imgBytes && estimatedBytesWithinLimit === 0 && (estimatedBytesWithinLimit = 62500 * estimateBandwidth());
        var imgTimer = setTimeout(
          function() {
            if (state.waitingForImages = !1, state.count === 0 && (state.stylesheets && insertSuspendedStylesheets(state, state.stylesheets), state.unsuspend)) {
              var unsuspend = state.unsuspend;
              state.unsuspend = null, unsuspend();
            }
          },
          (state.imgBytes > estimatedBytesWithinLimit ? 50 : 800) + timeoutOffset
        );
        return state.unsuspend = commit, function() {
          state.unsuspend = null, clearTimeout(stylesheetTimer), clearTimeout(imgTimer);
        };
      } : null;
    }
    function onUnsuspend() {
      if (this.count--, this.count === 0 && (this.imgCount === 0 || !this.waitingForImages)) {
        if (this.stylesheets) insertSuspendedStylesheets(this, this.stylesheets);
        else if (this.unsuspend) {
          var unsuspend = this.unsuspend;
          this.unsuspend = null, unsuspend();
        }
      }
    }
    var precedencesByRoot = null;
    function insertSuspendedStylesheets(state, resources) {
      state.stylesheets = null, state.unsuspend !== null && (state.count++, precedencesByRoot = /* @__PURE__ */ new Map(), resources.forEach(insertStylesheetIntoRoot, state), precedencesByRoot = null, onUnsuspend.call(state));
    }
    function insertStylesheetIntoRoot(root2, resource) {
      if (!(resource.state.loading & 4)) {
        var precedences = precedencesByRoot.get(root2);
        if (precedences) var last = precedences.get(null);
        else {
          precedences = /* @__PURE__ */ new Map(), precedencesByRoot.set(root2, precedences);
          for (var nodes = root2.querySelectorAll(
            "link[data-precedence],style[data-precedence]"
          ), i = 0; i < nodes.length; i++) {
            var node = nodes[i];
            (node.nodeName === "LINK" || node.getAttribute("media") !== "not all") && (precedences.set(node.dataset.precedence, node), last = node);
          }
          last && precedences.set(null, last);
        }
        nodes = resource.instance, node = nodes.getAttribute("data-precedence"), i = precedences.get(node) || last, i === last && precedences.set(null, nodes), precedences.set(node, nodes), this.count++, last = onUnsuspend.bind(this), nodes.addEventListener("load", last), nodes.addEventListener("error", last), i ? i.parentNode.insertBefore(nodes, i.nextSibling) : (root2 = root2.nodeType === 9 ? root2.head : root2, root2.insertBefore(nodes, root2.firstChild)), resource.state.loading |= 4;
      }
    }
    var HostTransitionContext = {
      $$typeof: REACT_CONTEXT_TYPE,
      Provider: null,
      Consumer: null,
      _currentValue: sharedNotPendingObject,
      _currentValue2: sharedNotPendingObject,
      _threadCount: 0
    };
    function FiberRootNode(containerInfo, tag, hydrate, identifierPrefix, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator, formState) {
      this.tag = 1, this.containerInfo = containerInfo, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = createLaneMap(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = createLaneMap(0), this.hiddenUpdates = createLaneMap(null), this.identifierPrefix = identifierPrefix, this.onUncaughtError = onUncaughtError, this.onCaughtError = onCaughtError, this.onRecoverableError = onRecoverableError, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = formState, this.incompleteTransitions = /* @__PURE__ */ new Map();
    }
    function createFiberRoot(containerInfo, tag, hydrate, initialChildren, hydrationCallbacks, isStrictMode, identifierPrefix, formState, onUncaughtError, onCaughtError, onRecoverableError, onDefaultTransitionIndicator) {
      return containerInfo = new FiberRootNode(
        containerInfo,
        tag,
        hydrate,
        identifierPrefix,
        onUncaughtError,
        onCaughtError,
        onRecoverableError,
        onDefaultTransitionIndicator,
        formState
      ), tag = 1, isStrictMode === !0 && (tag |= 24), isStrictMode = createFiberImplClass(3, null, null, tag), containerInfo.current = isStrictMode, isStrictMode.stateNode = containerInfo, tag = createCache(), tag.refCount++, containerInfo.pooledCache = tag, tag.refCount++, isStrictMode.memoizedState = {
        element: initialChildren,
        isDehydrated: hydrate,
        cache: tag
      }, initializeUpdateQueue(isStrictMode), containerInfo;
    }
    function getContextForSubtree(parentComponent) {
      return parentComponent ? (parentComponent = emptyContextObject, parentComponent) : emptyContextObject;
    }
    function updateContainerImpl(rootFiber, lane, element, container, parentComponent, callback) {
      parentComponent = getContextForSubtree(parentComponent), container.context === null ? container.context = parentComponent : container.pendingContext = parentComponent, container = createUpdate(lane), container.payload = { element }, callback = callback === void 0 ? null : callback, callback !== null && (container.callback = callback), element = enqueueUpdate(rootFiber, container, lane), element !== null && (scheduleUpdateOnFiber(element, rootFiber, lane), entangleTransitions(element, rootFiber, lane));
    }
    function markRetryLaneImpl(fiber, retryLane) {
      if (fiber = fiber.memoizedState, fiber !== null && fiber.dehydrated !== null) {
        var a = fiber.retryLane;
        fiber.retryLane = a !== 0 && a < retryLane ? a : retryLane;
      }
    }
    function markRetryLaneIfNotHydrated(fiber, retryLane) {
      markRetryLaneImpl(fiber, retryLane), (fiber = fiber.alternate) && markRetryLaneImpl(fiber, retryLane);
    }
    function attemptContinuousHydration(fiber) {
      if (fiber.tag === 13 || fiber.tag === 31) {
        var root2 = enqueueConcurrentRenderForLane(fiber, 67108864);
        root2 !== null && scheduleUpdateOnFiber(root2, fiber, 67108864), markRetryLaneIfNotHydrated(fiber, 67108864);
      }
    }
    function attemptHydrationAtCurrentPriority(fiber) {
      if (fiber.tag === 13 || fiber.tag === 31) {
        var lane = requestUpdateLane();
        lane = getBumpedLaneForHydrationByLane(lane);
        var root2 = enqueueConcurrentRenderForLane(fiber, lane);
        root2 !== null && scheduleUpdateOnFiber(root2, fiber, lane), markRetryLaneIfNotHydrated(fiber, lane);
      }
    }
    var _enabled = !0;
    function dispatchDiscreteEvent(domEventName, eventSystemFlags, container, nativeEvent) {
      var prevTransition = ReactSharedInternals.T;
      ReactSharedInternals.T = null;
      var previousPriority = ReactDOMSharedInternals.p;
      try {
        ReactDOMSharedInternals.p = 2, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
      } finally {
        ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition;
      }
    }
    function dispatchContinuousEvent(domEventName, eventSystemFlags, container, nativeEvent) {
      var prevTransition = ReactSharedInternals.T;
      ReactSharedInternals.T = null;
      var previousPriority = ReactDOMSharedInternals.p;
      try {
        ReactDOMSharedInternals.p = 8, dispatchEvent(domEventName, eventSystemFlags, container, nativeEvent);
      } finally {
        ReactDOMSharedInternals.p = previousPriority, ReactSharedInternals.T = prevTransition;
      }
    }
    function dispatchEvent(domEventName, eventSystemFlags, targetContainer, nativeEvent) {
      if (_enabled) {
        var blockedOn = findInstanceBlockingEvent(nativeEvent);
        if (blockedOn === null)
          dispatchEventForPluginEventSystem(
            domEventName,
            eventSystemFlags,
            nativeEvent,
            return_targetInst,
            targetContainer
          ), clearIfContinuousEvent(domEventName, nativeEvent);
        else if (queueIfContinuousEvent(
          blockedOn,
          domEventName,
          eventSystemFlags,
          targetContainer,
          nativeEvent
        ))
          nativeEvent.stopPropagation();
        else if (clearIfContinuousEvent(domEventName, nativeEvent), eventSystemFlags & 4 && -1 < discreteReplayableEvents.indexOf(domEventName)) {
          for (; blockedOn !== null; ) {
            var fiber = getInstanceFromNode(blockedOn);
            if (fiber !== null)
              switch (fiber.tag) {
                case 3:
                  if (fiber = fiber.stateNode, fiber.current.memoizedState.isDehydrated) {
                    var lanes = getHighestPriorityLanes(fiber.pendingLanes);
                    if (lanes !== 0) {
                      var root2 = fiber;
                      for (root2.pendingLanes |= 2, root2.entangledLanes |= 2; lanes; ) {
                        var lane = 1 << 31 - clz32(lanes);
                        root2.entanglements[1] |= lane, lanes &= ~lane;
                      }
                      ensureRootIsScheduled(fiber), (executionContext & 6) === 0 && (workInProgressRootRenderTargetTime = now() + 500, flushSyncWorkAcrossRoots_impl(0, !1));
                    }
                  }
                  break;
                case 31:
                case 13:
                  root2 = enqueueConcurrentRenderForLane(fiber, 2), root2 !== null && scheduleUpdateOnFiber(root2, fiber, 2), flushSyncWork$1(), markRetryLaneIfNotHydrated(fiber, 2);
              }
            if (fiber = findInstanceBlockingEvent(nativeEvent), fiber === null && dispatchEventForPluginEventSystem(
              domEventName,
              eventSystemFlags,
              nativeEvent,
              return_targetInst,
              targetContainer
            ), fiber === blockedOn) break;
            blockedOn = fiber;
          }
          blockedOn !== null && nativeEvent.stopPropagation();
        } else
          dispatchEventForPluginEventSystem(
            domEventName,
            eventSystemFlags,
            nativeEvent,
            null,
            targetContainer
          );
      }
    }
    function findInstanceBlockingEvent(nativeEvent) {
      return nativeEvent = getEventTarget(nativeEvent), findInstanceBlockingTarget(nativeEvent);
    }
    var return_targetInst = null;
    function findInstanceBlockingTarget(targetNode) {
      if (return_targetInst = null, targetNode = getClosestInstanceFromNode(targetNode), targetNode !== null) {
        var nearestMounted = getNearestMountedFiber(targetNode);
        if (nearestMounted === null) targetNode = null;
        else {
          var tag = nearestMounted.tag;
          if (tag === 13) {
            if (targetNode = getSuspenseInstanceFromFiber(nearestMounted), targetNode !== null) return targetNode;
            targetNode = null;
          } else if (tag === 31) {
            if (targetNode = getActivityInstanceFromFiber(nearestMounted), targetNode !== null) return targetNode;
            targetNode = null;
          } else if (tag === 3) {
            if (nearestMounted.stateNode.current.memoizedState.isDehydrated)
              return nearestMounted.tag === 3 ? nearestMounted.stateNode.containerInfo : null;
            targetNode = null;
          } else nearestMounted !== targetNode && (targetNode = null);
        }
      }
      return return_targetInst = targetNode, null;
    }
    function getEventPriority(domEventName) {
      switch (domEventName) {
        case "beforetoggle":
        case "cancel":
        case "click":
        case "close":
        case "contextmenu":
        case "copy":
        case "cut":
        case "auxclick":
        case "dblclick":
        case "dragend":
        case "dragstart":
        case "drop":
        case "focusin":
        case "focusout":
        case "input":
        case "invalid":
        case "keydown":
        case "keypress":
        case "keyup":
        case "mousedown":
        case "mouseup":
        case "paste":
        case "pause":
        case "play":
        case "pointercancel":
        case "pointerdown":
        case "pointerup":
        case "ratechange":
        case "reset":
        case "resize":
        case "seeked":
        case "submit":
        case "toggle":
        case "touchcancel":
        case "touchend":
        case "touchstart":
        case "volumechange":
        case "change":
        case "selectionchange":
        case "textInput":
        case "compositionstart":
        case "compositionend":
        case "compositionupdate":
        case "beforeblur":
        case "afterblur":
        case "beforeinput":
        case "blur":
        case "fullscreenchange":
        case "focus":
        case "hashchange":
        case "popstate":
        case "select":
        case "selectstart":
          return 2;
        case "drag":
        case "dragenter":
        case "dragexit":
        case "dragleave":
        case "dragover":
        case "mousemove":
        case "mouseout":
        case "mouseover":
        case "pointermove":
        case "pointerout":
        case "pointerover":
        case "scroll":
        case "touchmove":
        case "wheel":
        case "mouseenter":
        case "mouseleave":
        case "pointerenter":
        case "pointerleave":
          return 8;
        case "message":
          switch (getCurrentPriorityLevel()) {
            case ImmediatePriority:
              return 2;
            case UserBlockingPriority:
              return 8;
            case NormalPriority$1:
            case LowPriority:
              return 32;
            case IdlePriority:
              return 268435456;
            default:
              return 32;
          }
        default:
          return 32;
      }
    }
    var hasScheduledReplayAttempt = !1, queuedFocus = null, queuedDrag = null, queuedMouse = null, queuedPointers = /* @__PURE__ */ new Map(), queuedPointerCaptures = /* @__PURE__ */ new Map(), queuedExplicitHydrationTargets = [], discreteReplayableEvents = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
      " "
    );
    function clearIfContinuousEvent(domEventName, nativeEvent) {
      switch (domEventName) {
        case "focusin":
        case "focusout":
          queuedFocus = null;
          break;
        case "dragenter":
        case "dragleave":
          queuedDrag = null;
          break;
        case "mouseover":
        case "mouseout":
          queuedMouse = null;
          break;
        case "pointerover":
        case "pointerout":
          queuedPointers.delete(nativeEvent.pointerId);
          break;
        case "gotpointercapture":
        case "lostpointercapture":
          queuedPointerCaptures.delete(nativeEvent.pointerId);
      }
    }
    function accumulateOrCreateContinuousQueuedReplayableEvent(existingQueuedEvent, blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
      return existingQueuedEvent === null || existingQueuedEvent.nativeEvent !== nativeEvent ? (existingQueuedEvent = {
        blockedOn,
        domEventName,
        eventSystemFlags,
        nativeEvent,
        targetContainers: [targetContainer]
      }, blockedOn !== null && (blockedOn = getInstanceFromNode(blockedOn), blockedOn !== null && attemptContinuousHydration(blockedOn)), existingQueuedEvent) : (existingQueuedEvent.eventSystemFlags |= eventSystemFlags, blockedOn = existingQueuedEvent.targetContainers, targetContainer !== null && blockedOn.indexOf(targetContainer) === -1 && blockedOn.push(targetContainer), existingQueuedEvent);
    }
    function queueIfContinuousEvent(blockedOn, domEventName, eventSystemFlags, targetContainer, nativeEvent) {
      switch (domEventName) {
        case "focusin":
          return queuedFocus = accumulateOrCreateContinuousQueuedReplayableEvent(
            queuedFocus,
            blockedOn,
            domEventName,
            eventSystemFlags,
            targetContainer,
            nativeEvent
          ), !0;
        case "dragenter":
          return queuedDrag = accumulateOrCreateContinuousQueuedReplayableEvent(
            queuedDrag,
            blockedOn,
            domEventName,
            eventSystemFlags,
            targetContainer,
            nativeEvent
          ), !0;
        case "mouseover":
          return queuedMouse = accumulateOrCreateContinuousQueuedReplayableEvent(
            queuedMouse,
            blockedOn,
            domEventName,
            eventSystemFlags,
            targetContainer,
            nativeEvent
          ), !0;
        case "pointerover":
          var pointerId = nativeEvent.pointerId;
          return queuedPointers.set(
            pointerId,
            accumulateOrCreateContinuousQueuedReplayableEvent(
              queuedPointers.get(pointerId) || null,
              blockedOn,
              domEventName,
              eventSystemFlags,
              targetContainer,
              nativeEvent
            )
          ), !0;
        case "gotpointercapture":
          return pointerId = nativeEvent.pointerId, queuedPointerCaptures.set(
            pointerId,
            accumulateOrCreateContinuousQueuedReplayableEvent(
              queuedPointerCaptures.get(pointerId) || null,
              blockedOn,
              domEventName,
              eventSystemFlags,
              targetContainer,
              nativeEvent
            )
          ), !0;
      }
      return !1;
    }
    function attemptExplicitHydrationTarget(queuedTarget) {
      var targetInst = getClosestInstanceFromNode(queuedTarget.target);
      if (targetInst !== null) {
        var nearestMounted = getNearestMountedFiber(targetInst);
        if (nearestMounted !== null) {
          if (targetInst = nearestMounted.tag, targetInst === 13) {
            if (targetInst = getSuspenseInstanceFromFiber(nearestMounted), targetInst !== null) {
              queuedTarget.blockedOn = targetInst, runWithPriority(queuedTarget.priority, function() {
                attemptHydrationAtCurrentPriority(nearestMounted);
              });
              return;
            }
          } else if (targetInst === 31) {
            if (targetInst = getActivityInstanceFromFiber(nearestMounted), targetInst !== null) {
              queuedTarget.blockedOn = targetInst, runWithPriority(queuedTarget.priority, function() {
                attemptHydrationAtCurrentPriority(nearestMounted);
              });
              return;
            }
          } else if (targetInst === 3 && nearestMounted.stateNode.current.memoizedState.isDehydrated) {
            queuedTarget.blockedOn = nearestMounted.tag === 3 ? nearestMounted.stateNode.containerInfo : null;
            return;
          }
        }
      }
      queuedTarget.blockedOn = null;
    }
    function attemptReplayContinuousQueuedEvent(queuedEvent) {
      if (queuedEvent.blockedOn !== null) return !1;
      for (var targetContainers = queuedEvent.targetContainers; 0 < targetContainers.length; ) {
        var nextBlockedOn = findInstanceBlockingEvent(queuedEvent.nativeEvent);
        if (nextBlockedOn === null) {
          nextBlockedOn = queuedEvent.nativeEvent;
          var nativeEventClone = new nextBlockedOn.constructor(
            nextBlockedOn.type,
            nextBlockedOn
          );
          currentReplayingEvent = nativeEventClone, nextBlockedOn.target.dispatchEvent(nativeEventClone), currentReplayingEvent = null;
        } else
          return targetContainers = getInstanceFromNode(nextBlockedOn), targetContainers !== null && attemptContinuousHydration(targetContainers), queuedEvent.blockedOn = nextBlockedOn, !1;
        targetContainers.shift();
      }
      return !0;
    }
    function attemptReplayContinuousQueuedEventInMap(queuedEvent, key, map) {
      attemptReplayContinuousQueuedEvent(queuedEvent) && map.delete(key);
    }
    function replayUnblockedEvents() {
      hasScheduledReplayAttempt = !1, queuedFocus !== null && attemptReplayContinuousQueuedEvent(queuedFocus) && (queuedFocus = null), queuedDrag !== null && attemptReplayContinuousQueuedEvent(queuedDrag) && (queuedDrag = null), queuedMouse !== null && attemptReplayContinuousQueuedEvent(queuedMouse) && (queuedMouse = null), queuedPointers.forEach(attemptReplayContinuousQueuedEventInMap), queuedPointerCaptures.forEach(attemptReplayContinuousQueuedEventInMap);
    }
    function scheduleCallbackIfUnblocked(queuedEvent, unblocked) {
      queuedEvent.blockedOn === unblocked && (queuedEvent.blockedOn = null, hasScheduledReplayAttempt || (hasScheduledReplayAttempt = !0, Scheduler.unstable_scheduleCallback(
        Scheduler.unstable_NormalPriority,
        replayUnblockedEvents
      )));
    }
    var lastScheduledReplayQueue = null;
    function scheduleReplayQueueIfNeeded(formReplayingQueue) {
      lastScheduledReplayQueue !== formReplayingQueue && (lastScheduledReplayQueue = formReplayingQueue, Scheduler.unstable_scheduleCallback(
        Scheduler.unstable_NormalPriority,
        function() {
          lastScheduledReplayQueue === formReplayingQueue && (lastScheduledReplayQueue = null);
          for (var i = 0; i < formReplayingQueue.length; i += 3) {
            var form = formReplayingQueue[i], submitterOrAction = formReplayingQueue[i + 1], formData = formReplayingQueue[i + 2];
            if (typeof submitterOrAction != "function") {
              if (findInstanceBlockingTarget(submitterOrAction || form) === null)
                continue;
              break;
            }
            var formInst = getInstanceFromNode(form);
            formInst !== null && (formReplayingQueue.splice(i, 3), i -= 3, startHostTransition(
              formInst,
              {
                pending: !0,
                data: formData,
                method: form.method,
                action: submitterOrAction
              },
              submitterOrAction,
              formData
            ));
          }
        }
      ));
    }
    function retryIfBlockedOn(unblocked) {
      function unblock(queuedEvent) {
        return scheduleCallbackIfUnblocked(queuedEvent, unblocked);
      }
      queuedFocus !== null && scheduleCallbackIfUnblocked(queuedFocus, unblocked), queuedDrag !== null && scheduleCallbackIfUnblocked(queuedDrag, unblocked), queuedMouse !== null && scheduleCallbackIfUnblocked(queuedMouse, unblocked), queuedPointers.forEach(unblock), queuedPointerCaptures.forEach(unblock);
      for (var i = 0; i < queuedExplicitHydrationTargets.length; i++) {
        var queuedTarget = queuedExplicitHydrationTargets[i];
        queuedTarget.blockedOn === unblocked && (queuedTarget.blockedOn = null);
      }
      for (; 0 < queuedExplicitHydrationTargets.length && (i = queuedExplicitHydrationTargets[0], i.blockedOn === null); )
        attemptExplicitHydrationTarget(i), i.blockedOn === null && queuedExplicitHydrationTargets.shift();
      if (i = (unblocked.ownerDocument || unblocked).$$reactFormReplay, i != null)
        for (queuedTarget = 0; queuedTarget < i.length; queuedTarget += 3) {
          var form = i[queuedTarget], submitterOrAction = i[queuedTarget + 1], formProps = form[internalPropsKey] || null;
          if (typeof submitterOrAction == "function")
            formProps || scheduleReplayQueueIfNeeded(i);
          else if (formProps) {
            var action = null;
            if (submitterOrAction && submitterOrAction.hasAttribute("formAction")) {
              if (form = submitterOrAction, formProps = submitterOrAction[internalPropsKey] || null)
                action = formProps.formAction;
              else if (findInstanceBlockingTarget(form) !== null) continue;
            } else action = formProps.action;
            typeof action == "function" ? i[queuedTarget + 1] = action : (i.splice(queuedTarget, 3), queuedTarget -= 3), scheduleReplayQueueIfNeeded(i);
          }
        }
    }
    function defaultOnDefaultTransitionIndicator() {
      function handleNavigate(event) {
        event.canIntercept && event.info === "react-transition" && event.intercept({
          handler: function() {
            return new Promise(function(resolve) {
              return pendingResolve = resolve;
            });
          },
          focusReset: "manual",
          scroll: "manual"
        });
      }
      function handleNavigateComplete() {
        pendingResolve !== null && (pendingResolve(), pendingResolve = null), isCancelled || setTimeout(startFakeNavigation, 20);
      }
      function startFakeNavigation() {
        if (!isCancelled && !navigation.transition) {
          var currentEntry = navigation.currentEntry;
          currentEntry && currentEntry.url != null && navigation.navigate(currentEntry.url, {
            state: currentEntry.getState(),
            info: "react-transition",
            history: "replace"
          });
        }
      }
      if (typeof navigation == "object") {
        var isCancelled = !1, pendingResolve = null;
        return navigation.addEventListener("navigate", handleNavigate), navigation.addEventListener("navigatesuccess", handleNavigateComplete), navigation.addEventListener("navigateerror", handleNavigateComplete), setTimeout(startFakeNavigation, 100), function() {
          isCancelled = !0, navigation.removeEventListener("navigate", handleNavigate), navigation.removeEventListener("navigatesuccess", handleNavigateComplete), navigation.removeEventListener("navigateerror", handleNavigateComplete), pendingResolve !== null && (pendingResolve(), pendingResolve = null);
        };
      }
    }
    function ReactDOMRoot(internalRoot) {
      this._internalRoot = internalRoot;
    }
    ReactDOMHydrationRoot.prototype.render = ReactDOMRoot.prototype.render = function(children) {
      var root2 = this._internalRoot;
      if (root2 === null) throw Error(formatProdErrorMessage(409));
      var current = root2.current, lane = requestUpdateLane();
      updateContainerImpl(current, lane, children, root2, null, null);
    };
    ReactDOMHydrationRoot.prototype.unmount = ReactDOMRoot.prototype.unmount = function() {
      var root2 = this._internalRoot;
      if (root2 !== null) {
        this._internalRoot = null;
        var container = root2.containerInfo;
        updateContainerImpl(root2.current, 2, null, root2, null, null), flushSyncWork$1(), container[internalContainerInstanceKey] = null;
      }
    };
    function ReactDOMHydrationRoot(internalRoot) {
      this._internalRoot = internalRoot;
    }
    ReactDOMHydrationRoot.prototype.unstable_scheduleHydration = function(target2) {
      if (target2) {
        var updatePriority = resolveUpdatePriority();
        target2 = { blockedOn: null, target: target2, priority: updatePriority };
        for (var i = 0; i < queuedExplicitHydrationTargets.length && updatePriority !== 0 && updatePriority < queuedExplicitHydrationTargets[i].priority; i++) ;
        queuedExplicitHydrationTargets.splice(i, 0, target2), i === 0 && attemptExplicitHydrationTarget(target2);
      }
    };
    var isomorphicReactPackageVersion$jscomp$inline_1840 = React2.version;
    if (isomorphicReactPackageVersion$jscomp$inline_1840 !== "19.2.4")
      throw Error(
        formatProdErrorMessage(
          527,
          isomorphicReactPackageVersion$jscomp$inline_1840,
          "19.2.4"
        )
      );
    ReactDOMSharedInternals.findDOMNode = function(componentOrElement) {
      var fiber = componentOrElement._reactInternals;
      if (fiber === void 0)
        throw typeof componentOrElement.render == "function" ? Error(formatProdErrorMessage(188)) : (componentOrElement = Object.keys(componentOrElement).join(","), Error(formatProdErrorMessage(268, componentOrElement)));
      return componentOrElement = findCurrentFiberUsingSlowPath(fiber), componentOrElement = componentOrElement !== null ? findCurrentHostFiberImpl(componentOrElement) : null, componentOrElement = componentOrElement === null ? null : componentOrElement.stateNode, componentOrElement;
    };
    var internals$jscomp$inline_2347 = {
      bundleType: 0,
      version: "19.2.4",
      rendererPackageName: "react-dom",
      currentDispatcherRef: ReactSharedInternals,
      reconcilerVersion: "19.2.4"
    };
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u" && (hook$jscomp$inline_2348 = __REACT_DEVTOOLS_GLOBAL_HOOK__, !hook$jscomp$inline_2348.isDisabled && hook$jscomp$inline_2348.supportsFiber))
      try {
        rendererID = hook$jscomp$inline_2348.inject(
          internals$jscomp$inline_2347
        ), injectedHook = hook$jscomp$inline_2348;
      } catch {
      }
    var hook$jscomp$inline_2348;
    exports.createRoot = function(container, options2) {
      if (!isValidContainer(container)) throw Error(formatProdErrorMessage(299));
      var isStrictMode = !1, identifierPrefix = "", onUncaughtError = defaultOnUncaughtError, onCaughtError = defaultOnCaughtError, onRecoverableError = defaultOnRecoverableError;
      return options2 != null && (options2.unstable_strictMode === !0 && (isStrictMode = !0), options2.identifierPrefix !== void 0 && (identifierPrefix = options2.identifierPrefix), options2.onUncaughtError !== void 0 && (onUncaughtError = options2.onUncaughtError), options2.onCaughtError !== void 0 && (onCaughtError = options2.onCaughtError), options2.onRecoverableError !== void 0 && (onRecoverableError = options2.onRecoverableError)), options2 = createFiberRoot(
        container,
        1,
        !1,
        null,
        null,
        isStrictMode,
        identifierPrefix,
        null,
        onUncaughtError,
        onCaughtError,
        onRecoverableError,
        defaultOnDefaultTransitionIndicator
      ), container[internalContainerInstanceKey] = options2.current, listenToAllSupportedEvents(container), new ReactDOMRoot(options2);
    };
    exports.hydrateRoot = function(container, initialChildren, options2) {
      if (!isValidContainer(container)) throw Error(formatProdErrorMessage(299));
      var isStrictMode = !1, identifierPrefix = "", onUncaughtError = defaultOnUncaughtError, onCaughtError = defaultOnCaughtError, onRecoverableError = defaultOnRecoverableError, formState = null;
      return options2 != null && (options2.unstable_strictMode === !0 && (isStrictMode = !0), options2.identifierPrefix !== void 0 && (identifierPrefix = options2.identifierPrefix), options2.onUncaughtError !== void 0 && (onUncaughtError = options2.onUncaughtError), options2.onCaughtError !== void 0 && (onCaughtError = options2.onCaughtError), options2.onRecoverableError !== void 0 && (onRecoverableError = options2.onRecoverableError), options2.formState !== void 0 && (formState = options2.formState)), initialChildren = createFiberRoot(
        container,
        1,
        !0,
        initialChildren,
        options2 ?? null,
        isStrictMode,
        identifierPrefix,
        formState,
        onUncaughtError,
        onCaughtError,
        onRecoverableError,
        defaultOnDefaultTransitionIndicator
      ), initialChildren.context = getContextForSubtree(null), options2 = initialChildren.current, isStrictMode = requestUpdateLane(), isStrictMode = getBumpedLaneForHydrationByLane(isStrictMode), identifierPrefix = createUpdate(isStrictMode), identifierPrefix.callback = null, enqueueUpdate(options2, identifierPrefix, isStrictMode), options2 = isStrictMode, initialChildren.current.lanes = options2, markRootUpdated$1(initialChildren, options2), ensureRootIsScheduled(initialChildren), container[internalContainerInstanceKey] = initialChildren.current, listenToAllSupportedEvents(container), new ReactDOMHydrationRoot(initialChildren);
    };
    exports.version = "19.2.4";
  }
});

// node_modules/react-dom/client.js
var require_client = __commonJS({
  "node_modules/react-dom/client.js"(exports, module2) {
    "use strict";
    function checkDCE() {
      if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
    }
    checkDCE(), module2.exports = require_react_dom_client_production();
  }
});

// node_modules/react/cjs/react-jsx-runtime.production.js
var require_react_jsx_runtime_production = __commonJS({
  "node_modules/react/cjs/react-jsx-runtime.production.js"(exports) {
    "use strict";
    var REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element"), REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment");
    function jsxProd(type, config, maybeKey) {
      var key = null;
      if (maybeKey !== void 0 && (key = "" + maybeKey), config.key !== void 0 && (key = "" + config.key), "key" in config) {
        maybeKey = {};
        for (var propName in config)
          propName !== "key" && (maybeKey[propName] = config[propName]);
      } else maybeKey = config;
      return config = maybeKey.ref, {
        $$typeof: REACT_ELEMENT_TYPE,
        type,
        key,
        ref: config !== void 0 ? config : null,
        props: maybeKey
      };
    }
    exports.Fragment = REACT_FRAGMENT_TYPE;
    exports.jsx = jsxProd;
    exports.jsxs = jsxProd;
  }
});

// node_modules/react/jsx-runtime.js
var require_jsx_runtime = __commonJS({
  "node_modules/react/jsx-runtime.js"(exports, module2) {
    "use strict";
    module2.exports = require_react_jsx_runtime_production();
  }
});

// plugins-src/hud/plugin.jsx
var plugin_exports = {};
__export(plugin_exports, {
  default: () => plugin_default
});
module.exports = __toCommonJS(plugin_exports);

// plugins-src/_shared/fallbackUi.js
var React = __toESM(require_react(), 1), ReactDOMBase = __toESM(require_react_dom(), 1), ReactDOMClient = __toESM(require_client(), 1), jsxRuntime = __toESM(require_jsx_runtime(), 1), fallbackUi = { React, ReactDOM: { ...ReactDOMBase, ...ReactDOMClient }, jsxRuntime }, chosen = null, clientUi = () => chosen ??= globalThis.__nodeHaxballClientUi?.React ? globalThis.__nodeHaxballClientUi : fallbackUi;

// plugins-src/_shared/react.js
var R = () => clientUi().React, useState = (...a) => R().useState(...a), useEffect = (...a) => R().useEffect(...a), useLayoutEffect = (...a) => R().useLayoutEffect(...a), useRef = (...a) => R().useRef(...a), useMemo = (...a) => R().useMemo(...a), useCallback = (...a) => R().useCallback(...a), useReducer = (...a) => R().useReducer(...a), useContext = (...a) => R().useContext(...a), useId = (...a) => R().useId(...a), useSyncExternalStore = (...a) => R().useSyncExternalStore(...a), useImperativeHandle = (...a) => R().useImperativeHandle(...a), createElement = (...a) => R().createElement(...a), cloneElement = (...a) => R().cloneElement(...a), isValidElement = (...a) => R().isValidElement(...a), createContext = (...a) => R().createContext(...a), createRef = (...a) => R().createRef(...a), memo = (type, compare = null) => ({ $$typeof: /* @__PURE__ */ Symbol.for("react.memo"), type, compare }), forwardRef = (render) => ({ $$typeof: /* @__PURE__ */ Symbol.for("react.forward_ref"), render }), Fragment = /* @__PURE__ */ Symbol.for("react.fragment"), StrictMode = /* @__PURE__ */ Symbol.for("react.strict_mode"), Children = {
  map: (...a) => R().Children.map(...a),
  forEach: (...a) => R().Children.forEach(...a),
  count: (...a) => R().Children.count(...a),
  toArray: (...a) => R().Children.toArray(...a),
  only: (...a) => R().Children.only(...a)
}, react_default = {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useMemo,
  useCallback,
  useReducer,
  useContext,
  useId,
  useSyncExternalStore,
  useImperativeHandle,
  createElement,
  cloneElement,
  isValidElement,
  createContext,
  createRef,
  memo,
  forwardRef,
  Fragment,
  StrictMode,
  Children
};

// plugins-src/_shared/react-dom.js
var D = () => clientUi().ReactDOM, createPortal = (...a) => D().createPortal(...a);
var createRoot = (...a) => D().createRoot(...a);

// plugins-src/hud/hud.css
var hud_default = `.hud-overlay {
    position: absolute;
    inset: 0;
    z-index: 2;
    overflow: hidden;
    pointer-events: none;
    /* Isolate HUD layout/paint from the rest of the page so widget updates stay cheap. */
    contain: strict;
    font-family: "Open Sans", Arial, sans-serif
}

/*
 * No CSS animations or transitions in the HUD while playing. The app runs with
 * --disable-frame-rate-limit and --disable-gpu-vsync, so any running animation makes the
 * compositor produce frames uncapped (hundreds per second), competing with the game's own
 * frames. The 50 ms key-press transition alone doubled the presented frame rate during play.
 */
.hud-overlay:not(.hud-overlay--editing),
.hud-overlay:not(.hud-overlay--editing) * {
    transition: none !important;
    animation: none !important
}

/* Over the chat strip (same z-index, later in the page), so music buttons placed low on the screen
 * take clicks; under the room menu (Escape) and the top bar, as before. */
.game-view .hud-overlay:not(.hud-overlay--editing) {
    z-index: 3
}

.game-view:has(.room-view) .hud-overlay:not(.hud-overlay--editing) {
    z-index: 1
}

.game-view > .buttons {
    z-index: 4 !important
}

.hud-overlay--editing {
    z-index: 1100;
    pointer-events: auto;
    background: rgba(0, 0, 0, .22);
    background-image:
        linear-gradient(rgba(255, 255, 255, .035) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 255, 255, .035) 1px, transparent 1px);
    background-size: 24px 24px
}

.hud-standalone-editor {
    position: fixed;
    inset: 0;
    z-index: 2100;
    overflow: hidden;
    background: #173f24
}

.hud-standalone-editor__field {
    position: absolute;
    inset: 5%;
    border: 2px solid rgba(255,255,255,.32);
    border-radius: 8px;
    background:
        radial-gradient(circle at center, transparent 0 64px, rgba(255,255,255,.26) 65px 66px, transparent 67px),
        linear-gradient(90deg, transparent calc(50% - 1px), rgba(255,255,255,.26) 50%, transparent calc(50% + 1px)),
        repeating-linear-gradient(90deg, rgba(255,255,255,.025) 0 9%, rgba(0,0,0,.025) 9% 18%)
}

.hud-standalone-editor__note {
    position: absolute;
    left: 50%;
    bottom: 12px;
    z-index: 2200;
    transform: translateX(-50%);
    padding: 6px 12px;
    border-radius: 16px;
    color: var(--text-secondary);
    background: var(--bg-primary);
    box-shadow: 0 2px 8px rgba(0,0,0,.35);
    font-size: 11px;
    white-space: nowrap;
    pointer-events: none
}

.hud-widget {
    position: absolute;
    transform-origin: top left;
    min-height: 30px;
    box-sizing: border-box;
    display: flex;
    align-items: center;
    gap: 7px;
    max-width: 520px;
    padding: 7px 10px;
    border: 1px solid rgba(255, 255, 255, .1);
    border-radius: 6px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, .28);
    white-space: nowrap;
    font-size: 13px;
    line-height: 1;
    font-variant-numeric: tabular-nums;
    user-select: none;
    pointer-events: none;
    contain: layout style
}

.hud-widget-group-background {
    position: absolute;
    box-sizing: border-box;
    border: 1px solid rgba(255, 255, 255, .1);
    border-radius: 8px;
    box-shadow: 0 2px 8px rgba(0, 0, 0, .28);
    pointer-events: none
}

.hud-overlay--editing .hud-widget-group-background {
    outline: 1px solid rgba(142, 210, 171, .34)
}

.hud-widget--grouped {
    border-color: transparent;
    box-shadow: none
}

.hud-widget--no-background {
    border-color: transparent;
    box-shadow: none
}

.hud-overlay--editing .hud-widget.selected.hud-widget--no-background {
    box-shadow: none
}

.hud-widget__content {
    display: flex;
    align-items: center;
    gap: 7px
}

.hud-widget__content>span:not(.hud-widget__icon):not(.hud-avatar):not(.hud-shirt) {
    display: inline-flex;
    align-items: baseline;
    gap: 4px
}

.hud-widget__content small {
    color: inherit;
    opacity: .62;
    font-size: 9px;
    font-weight: 800;
    letter-spacing: .06em
}

.hud-overlay--editing .hud-widget {
    cursor: move;
    pointer-events: auto;
    outline: 1px dashed rgba(255, 255, 255, .45)
}

.hud-overlay--editing .hud-widget.selected {
    outline: 2px solid var(--text-notice);
    box-shadow: 0 0 0 4px rgba(142, 210, 171, .18)
}

.hud-widget--hidden {
    filter: grayscale(1)
}

.hud-widget__label {
    color: inherit;
    opacity: .62;
    font-size: 10px;
    font-weight: 800;
    letter-spacing: .08em
}

.hud-widget__icon {
    font-size: 16px
}

.hud-widget--match {
    gap: 9px;
    font-size: 14px
}

.hud-match-red {
    color: var(--team-red-text)
}

.hud-match-blue {
    color: var(--team-blue-text)
}

.hud-widget--keystrokes {
    display: block;
    padding: 5px
}

.hud-widget--keystrokes .hud-widget__content {
    display: block
}

.hud-widget--music {
    min-width: 220px;
    max-width: 330px
}

.hud-widget--music .hud-widget__content {
    min-width: 0;
    width: 100%
}

.hud-music {
    display: flex;
    align-items: center;
    min-width: 0;
    width: 100%;
    gap: 9px
}

.hud-music__artwork {
    width: 42px;
    height: 42px;
    flex: 0 0 42px;
    border-radius: 4px;
    object-fit: cover;
    background: rgba(255,255,255,.08)
}

.hud-music__artwork--placeholder,
.hud-music__note {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    color: var(--hud-music-accent, currentColor);
    font-size: 20px
}

.hud-music__copy,
.hud-music--empty>span:last-child {
    display: grid;
    min-width: 0;
    gap: 3px
}

.hud-music__copy strong,
.hud-music__copy>span,
.hud-music__copy em {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap
}

.hud-music__copy>span {
    opacity: .8;
    font-size: 11px
}

.hud-music__copy em {
    opacity: .58;
    font-size: 10px;
    font-style: normal
}

.hud-widget--shorts .hud-widget__content {
    padding: 0
}

.hud-shorts {
    position: relative;
    overflow: hidden;
    border-radius: 8px;
    background: #000
}

.hud-shorts__body {
    position: relative;
    width: 100%;
    height: 100%
}

.hud-shorts iframe,
.hud-shorts-split iframe,
.hud-shorts-login iframe {
    display: block;
    border: 0;
    transform-origin: 0 0;
    pointer-events: auto;
    background: #000
}

.hud-overlay--editing .hud-shorts iframe,
.hud-overlay--editing .hud-shorts-card {
    pointer-events: none
}

.hud-shorts--hidden {
    background: rgba(0, 0, 0, .55)
}

.hud-shorts__hidden {
    display: block;
    padding: 6px 10px;
    font-size: 11px;
    opacity: .8
}

.hud-shorts-card {
    pointer-events: auto;
    white-space: normal;
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 10px;
    height: 100%;
    min-height: 120px;
    padding: 16px;
    text-align: center;
    font-size: 12px;
    color: #fff;
    background: #0b0d0f
}

.hud-shorts-card strong {
    font-size: 15px
}

.hud-shorts-card button,
.hud-shorts-login__head button {
    border: 0;
    border-radius: 6px;
    background: var(--text-notice, #8ed2ab);
    color: #111;
    font-weight: 700;
    cursor: pointer
}

.hud-shorts-card button {
    padding: 7px 22px
}

.hud-shorts-split {
    position: fixed;
    top: 0;
    bottom: 0;
    z-index: 5;
    overflow: hidden;
    background: #000
}

.hud-shorts-split--right,
.split-panel--right {
    right: 0
}

.hud-shorts-split--left,
.split-panel--left {
    left: 0
}

.hud-shorts-split--right>.split-edge,
.split-panel--right>.split-edge {
    left: 0
}

.hud-shorts-split--left>.split-edge,
.split-panel--left>.split-edge {
    right: 0
}

.hud-shorts-chip {
    display: none;
    padding: 6px 10px;
    font-size: 11px;
    white-space: nowrap
}

.hud-overlay--editing .hud-shorts-chip {
    display: block
}

.hud-shorts-login {
    position: fixed;
    inset: 0;
    z-index: 1000;
    display: flex;
    align-items: center;
    justify-content: center;
    background: rgba(0, 0, 0, .6)
}

.hud-shorts-login__box--small {
    height: auto
}

.hud-shorts-login__box--small .hud-shorts-login__head {
    height: auto
}

.hud-shorts-login__actions {
    padding: 0 12px 14px
}

.hud-shorts-login__actions button {
    width: 100%;
    padding: 8px;
    border: 0;
    border-radius: 6px;
    background: var(--text-notice, #8ed2ab);
    color: #111;
    font-weight: 700;
    cursor: pointer
}

.hud-shorts-login__box {
    display: flex;
    flex-direction: column;
    width: 460px;
    overflow: hidden;
    border-radius: 10px;
    background: #111619;
    box-shadow: 0 10px 40px rgba(0, 0, 0, .6)
}

.hud-shorts-login__head {
    display: flex;
    align-items: flex-start;
    gap: 10px;
    height: 74px;
    padding: 10px 12px;
    box-sizing: border-box;
    color: #fff
}

.hud-shorts-login__head div {
    flex: 1;
    min-width: 0
}

.hud-shorts-login__head small {
    display: block;
    margin-top: 3px;
    font-size: 11px;
    line-height: 1.3;
    opacity: .75
}

.hud-shorts-login__head button {
    width: 26px;
    height: 26px;
    font-size: 16px;
    line-height: 1
}

.hud-shorts-login__frame {
    flex: 1;
    overflow: hidden;
    background: #fff
}

.hud-picker-sample__shorts i {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 22px;
    height: 36px;
    border-radius: 4px;
    background: #000;
    color: #fff;
    font-style: normal;
    font-size: 11px;
    text-shadow: -1px -1px 0 #25f4ee, 1px 1px 0 #fe2c55
}

.media-shortcuts__group {
    display: block;
    margin-top: 12px
}

.hud-radar {
    display: block
}

.hud-widget--radar .hud-widget__content {
    padding: 0
}

.hud-picker-sample__radar {
    position: relative;
    display: block;
    width: 64px;
    height: 34px;
    border: 1px solid rgba(255, 255, 255, .45);
    border-radius: 3px;
    background: linear-gradient(90deg, transparent calc(50% - .5px), rgba(255, 255, 255, .45) calc(50% - .5px), rgba(255, 255, 255, .45) calc(50% + .5px), transparent calc(50% + .5px)), rgba(70, 120, 70, .45)
}

.hud-picker-sample__radar i {
    position: absolute;
    width: 6px;
    height: 6px;
    margin: -3px 0 0 -3px;
    border-radius: 50%
}

.hud-picker-sample__radar .r {
    background: #E56E56
}

.hud-picker-sample__radar .b {
    background: #5689E5
}

.hud-picker-sample__radar .ball {
    width: 4px;
    height: 4px;
    margin: -2px 0 0 -2px;
    background: #fff
}

.hud-music-wrap {
    display: grid;
    min-width: 0;
    width: 100%;
    gap: 6px
}

/* Bottom bar: flat icons spread across the widget, under a thin separator. */
.hud-music__controls {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 2px;
    min-width: 0;
    padding-top: 5px;
    border-top: 1px solid rgba(255, 255, 255, .12)
}

/* The overlay ignores the mouse so the game gets it; only the media buttons take clicks. */
.hud-overlay .hud-music__control {
    pointer-events: auto;
    flex: 1 1 0;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 0;
    height: 24px;
    padding: 0;
    border: 0;
    border-radius: 5px;
    background: transparent;
    color: inherit;
    font: 700 13px/1 "Open Sans", Arial, sans-serif;
    cursor: pointer
}

.hud-overlay .hud-music__control:hover {
    background: rgba(255, 255, 255, .12)
}

.hud-overlay .hud-music__control--main {
    color: var(--hud-music-accent, currentColor);
    font-size: 16px
}

.hud-overlay .hud-music__control.active {
    color: #ff8b7d
}

.hud-overlay--editing .hud-music__control {
    pointer-events: none
}

.hud-music__divider {
    flex: 0 0 1px;
    width: 1px;
    height: 14px;
    margin: 0 2px;
    background: rgba(255, 255, 255, .22)
}

.hud-music__volume {
    flex: 0 1 auto;
    min-width: 0;
    margin: 0 4px;
    overflow: hidden;
    font-size: 10px;
    opacity: .75;
    white-space: nowrap;
    text-overflow: ellipsis
}

.hud-overlay .hud-music__control--search {
    font-size: 15px
}

.hud-music-search {
    pointer-events: auto;
    display: grid;
    gap: 6px;
    min-width: 0
}

.hud-overlay--editing .hud-music-search {
    pointer-events: none
}

.hud-music-search__services {
    display: flex;
    gap: 4px
}

.hud-music-search button {
    border: 0;
    border-radius: 5px;
    background: rgba(255, 255, 255, .1);
    color: inherit;
    font: 600 10px "Open Sans", Arial, sans-serif;
    cursor: pointer
}

.hud-music-search__services button {
    padding: 3px 7px
}

.hud-music-search__services button.active {
    background: var(--text-notice);
    color: var(--text-dark, #111)
}

.hud-music-search .hud-music-search__close {
    margin-left: auto;
    padding: 3px 6px
}

.hud-music-search input {
    width: 100%;
    box-sizing: border-box;
    padding: 6px 8px;
    border: 1px solid rgba(255, 255, 255, .2);
    border-radius: 6px;
    outline: none;
    background: rgba(0, 0, 0, .35);
    color: inherit;
    font: 12px "Open Sans", Arial, sans-serif
}

.hud-music-search input:focus {
    border-color: var(--text-notice)
}

.hud-music-search p {
    margin: 0;
    font-size: 10px;
    line-height: 1.35;
    opacity: .75;
    white-space: normal
}

.hud-music-search .hud-music-search__error {
    color: #ff8b7d;
    opacity: 1
}

.hud-music-search__results {
    display: grid;
    gap: 3px;
    max-height: 210px;
    overflow-y: auto
}

.hud-music-search__results button {
    display: flex;
    align-items: center;
    gap: 7px;
    min-width: 0;
    padding: 4px;
    background: transparent;
    text-align: left
}

.hud-music-search__results button.active {
    background: rgba(255, 255, 255, .16)
}

.hud-music-search__results img,
.hud-music-search__art {
    width: 30px;
    height: 30px;
    flex: 0 0 30px;
    border-radius: 4px;
    object-fit: cover;
    display: inline-flex;
    align-items: center;
    justify-content: center;
    background: rgba(255, 255, 255, .08)
}

.hud-music-search__results span {
    display: grid;
    min-width: 0
}

.hud-music-search__results strong,
.hud-music-search__results small {
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap
}

.hud-music-search__results strong {
    font-size: 11px
}

.hud-music-search__results small {
    font-size: 10px;
    opacity: .7
}

.hud-music-guide {
    padding: 8px 10px;
    border-radius: 6px;
    background: var(--bg-secondary);
    font-size: 11px;
    line-height: 1.4
}

.hud-music-guide summary {
    cursor: pointer;
    font-weight: 700
}

.hud-music-guide h4 {
    margin: 10px 0 4px;
    color: var(--text-notice);
    font-size: 11px
}

.hud-music-guide ul {
    margin: 0;
    padding-left: 16px
}

.hud-music-guide li {
    margin-bottom: 4px;
    color: var(--text-secondary)
}

.hud-music-guide b {
    color: var(--text-primary)
}

.hud-media-shortcuts {
    display: grid;
    gap: 4px;
    padding: 8px;
    border-radius: 6px;
    background: var(--bg-secondary)
}

.hud-media-shortcuts>span {
    display: flex;
    justify-content: space-between;
    gap: 8px;
    font-size: 11px
}

.hud-media-shortcuts kbd {
    font: 700 10px "Open Sans", Arial, sans-serif;
    color: var(--text-notice)
}

.hud-media-shortcuts small {
    color: var(--text-muted);
    font-size: 10px
}

.hud-avatar,
.hud-shirt {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-width: 25px;
    height: 25px;
    padding: 0 4px;
    box-sizing: border-box;
    border: 1px solid rgba(255,255,255,.45);
    border-radius: 50%;
    color: #fff;
    font-size: 11px;
    font-weight: 800;
    text-shadow: 0 1px 2px #000
}

.hud-shirt {
    border-radius: 5px
}

.hud-team-colors {
    display: grid;
    gap: 7px
}

.hud-team-palette {
    display: flex;
    align-items: center;
    gap: 8px
}

.hud-team-palette>span {
    display: grid;
    gap: 3px
}

.hud-team-palette small {
    font-size: 10px;
    letter-spacing: .025em;
    opacity: .82
}

.hud-shirt-canvas {
    width: 36px;
    height: 36px;
    flex: 0 0 36px
}

.hud-system,
.hud-goal-feed {
    display: grid;
    gap: 5px
}

.hud-system>span {
    display: grid;
    grid-template-columns: 40px 55px;
    gap: 8px
}

.hud-system--grid {
    grid-template-columns: repeat(2, minmax(82px, 1fr));
    column-gap: 12px
}

.hud-system--grid .hud-system__title {
    grid-column: 1 / -1
}

.hud-goal-feed span {
    font-size: 11px
}

.hud-keystrokes>div {
    display: flex;
    justify-content: center;
    gap: 3px;
    margin-bottom: 3px
}

.hud-keystrokes>div:last-child {
    margin-bottom: 0
}

.hud-keystrokes--horizontal {
    display: flex;
    gap: 3px
}

.hud-key {
    width: var(--hud-key-size, 25px);
    height: var(--hud-key-size, 25px);
    display: flex;
    align-items: center;
    justify-content: center;
    box-sizing: border-box;
    border: 1px solid currentColor;
    border-radius: 3px;
    background: rgba(0, 0, 0, .22);
    font-size: 10px;
    font-weight: 800
}

.hud-key.active {
    color: var(--text-dark);
    background: var(--hud-key-active, var(--text-primary));
    transform: scale(.92)
}

.hud-key--wide {
    width: calc(var(--hud-key-size, 25px) * 3 + 6px)
}

.hud-editor-banner {
    position: absolute;
    top: 10px;
    left: 50%;
    transform: translateX(-50%);
    padding: 7px 14px;
    border-radius: 20px;
    background: var(--bg-primary);
    color: var(--text-secondary);
    box-shadow: 0 3px 12px rgba(0, 0, 0, .4);
    font-size: 12px;
    font-weight: 700
}

.hud-editor-panel {
    position: absolute;
    top: 54px;
    right: 12px;
    z-index: 2000;
    width: min(348px, calc(100vw - 24px));
    box-sizing: border-box;
    padding: 12px;
    border: 1px solid rgba(255, 255, 255, .14);
    border-radius: 8px;
    background: var(--bg-primary);
    color: var(--text-primary);
    box-shadow: 0 5px 20px rgba(0, 0, 0, .5);
    max-height: calc(100vh - 70px);
    overflow-y: auto;
    font-size: 12px
}

.hud-editor-panel--minimized {
    position: absolute;
    top: 54px;
    right: 12px;
    z-index: 2000;
    padding: 8px 12px;
    border: 1px solid rgba(255,255,255,.16);
    border-radius: 6px;
    color: var(--text-primary);
    background: var(--bg-primary);
    cursor: pointer
}

.hud-editor-panel__title,
.hud-editor-panel label {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px
}

.hud-editor-panel__title {
    margin-bottom: 13px;
    padding-bottom: 9px;
    border-bottom: 1px solid rgba(255, 255, 255, .12);
    font-size: 15px
}

.hud-editor-panel__title>span {
    display: flex;
    min-width: 0;
    gap: 5px
}

.hud-editor-panel__title .hud-editor-panel__minimize {
    width: 32px;
    padding-right: 0;
    padding-left: 0
}

.hud-editor-panel>label {
    min-height: 27px;
    margin-bottom: 7px
}

.hud-editor-panel>label>span:first-child {
    min-width: 67px
}

.hud-editor-panel input[type=range] {
    min-width: 75px;
    flex: 1
}

.hud-editor-control .hud-number {
    display: flex;
    align-items: center;
    min-width: 58px;
    gap: 2px;
    color: var(--text-secondary)
}

.hud-editor-panel .hud-editor-control {
    display: grid;
    grid-template-columns: 76px minmax(72px, 1fr) 58px;
    gap: 8px
}

.hud-editor-panel .hud-editor-control>span:first-child {
    min-width: 0
}

.hud-editor-control input[type=number] {
    width: 48px;
    padding: 3px;
    box-sizing: border-box;
    border: 1px solid rgba(255,255,255,.15);
    border-radius: 3px;
    color: var(--text-primary);
    background: var(--bg-secondary);
    text-align: right
}

.hud-editor-panel input[type=color] {
    width: 42px;
    height: 24px;
    padding: 0;
    border: 0;
    border-radius: 3px;
    background: transparent
}

.hud-editor-checkbox input[type=checkbox] {
    width: 16px;
    height: 16px;
    accent-color: var(--text-notice);
    cursor: pointer
}

.hud-editor-panel output {
    width: 36px;
    color: var(--text-secondary);
    text-align: right
}

.hud-editor-panel button {
    padding: 5px 10px;
    border: 0;
    border-radius: 4px;
    color: var(--text-primary);
    background: var(--btn-primary);
    font-weight: 700;
    cursor: pointer
}

.hud-editor-panel button:hover {
    background: var(--btn-primary-hover)
}

.hud-editor-panel .hud-editor-panel__reset {
    width: 100%;
    margin-top: 5px
}

.hud-editor-panel__actions {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 6px
}

.hud-editor-panel__actions button {
    min-width: 0
}

.hud-editor-panel button:disabled {
    cursor: not-allowed;
    opacity: .42
}

.hud-editor-advanced {
    display: grid;
    gap: 7px;
    margin: 12px 0;
    padding: 9px;
    border: 1px solid rgba(255,255,255,.12);
    border-radius: 5px
}

.hud-editor-advanced legend {
    padding: 0 5px;
    color: var(--text-secondary);
    font-weight: 700
}

.hud-editor-advanced label {
    min-height: 27px
}

.hud-editor-advanced select {
    min-width: 112px;
    padding: 4px 6px;
    border: 1px solid rgba(255,255,255,.15);
    border-radius: 3px;
    color: var(--text-primary);
    background: var(--bg-secondary)
}

.hud-editor-music .sensitive-input {
    width: 172px
}

.hud-editor-music input[type=text],
.hud-editor-music input[type=password] {
    min-width: 0;
    width: 100%;
    box-sizing: border-box;
    padding: 5px 7px;
    border: 1px solid rgba(255,255,255,.15);
    border-radius: 3px;
    color: var(--text-primary);
    background: var(--bg-secondary)
}

.hud-editor-music p {
    margin: 2px 0;
    color: var(--text-muted);
    font-size: 10px;
    line-height: 1.35
}

.hud-editor-music a {
    color: var(--text-notice);
    font-size: 11px
}

.hud-editor-spotify {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 6px;
    font-size: 11px
}

.hud-editor-spotify>span:last-child {
    display: flex;
    gap: 4px
}

.hud-editor-spotify button {
    padding: 4px 8px;
    font-size: 11px
}

.hud-editor-spotify__state {
    color: var(--text-muted)
}

.hud-editor-spotify__state.connected {
    color: #1ed760
}

.hud-editor-music .hud-editor-spotify__message {
    color: var(--text-notice)
}

.hud-editor-spotify__redirect {
    width: 100%;
    padding: 4px 6px;
    overflow: hidden;
    text-align: left;
    text-overflow: ellipsis;
    white-space: nowrap;
    font: 11px ui-monospace, Consolas, monospace;
    cursor: copy
}

.hud-editor-advanced .hud-editor-control {
    grid-template-columns: 76px minmax(65px, 1fr) 58px
}

.hud-editor-option button {
    min-width: 44px;
    padding: 4px 7px;
    color: var(--text-muted);
    background: var(--bg-secondary)
}

.hud-editor-option button.active {
    color: var(--text-dark);
    background: var(--text-notice)
}

.hud-editor-metrics {
    display: grid;
    gap: 5px;
    padding-top: 5px;
    border-top: 1px solid rgba(255,255,255,.08)
}

.hud-resize-handle {
    position: absolute;
    right: -6px;
    bottom: -6px;
    width: 12px;
    height: 12px;
    padding: 0;
    border: 1px solid #10201a;
    border-radius: 2px;
    background: var(--text-notice);
    cursor: nwse-resize
}

.hud-snap-guide {
    position: absolute;
    z-index: 1000;
    display: block;
    pointer-events: none;
    background: #ff4fb4;
    box-shadow: 0 0 3px rgba(255,79,180,.6)
}

.hud-snap-guide--vertical {
    top: 0;
    bottom: 0;
    width: 1px
}

.hud-snap-guide--horizontal {
    left: 0;
    right: 0;
    height: 1px
}

.hud-editor-panel p {
    margin-top: 10px;
    color: var(--text-muted);
    line-height: 1.35
}

.settings-view .media-shortcuts {
    margin-top: 14px;
    padding-top: 10px;
    border-top: 1px solid var(--bg-hover)
}

.settings-view .media-shortcuts__head {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 4px
}

.settings-view .media-shortcuts p {
    margin: 0 0 8px;
    color: var(--text-muted);
    font-size: 12px
}

.settings-view .media-shortcuts__recording,
.settings-view .media-shortcuts__conflict {
    margin-bottom: 6px;
    padding: 6px 8px;
    border-radius: 6px;
    background: var(--bg-selected);
    font-size: 12px
}

.settings-view .media-shortcuts__conflict {
    background: var(--btn-danger)
}

/* ---------------------------------------------------------------- HUD picker
   Shared by Settings > HUD and the in-game editor. Selectors are doubled up on .hud-picker so they
   win over the generic .dialog / .hud-editor-panel button styles. */

.hud-switch {
    position: relative;
    flex: 0 0 auto;
    width: 30px;
    height: 17px;
    border-radius: 9px;
    background: rgba(255, 255, 255, .16);
    transition: background-color .15s
}

.hud-switch i {
    position: absolute;
    top: 2px;
    left: 2px;
    width: 13px;
    height: 13px;
    border-radius: 50%;
    background: var(--text-secondary);
    transition: transform .15s, background-color .15s
}

.hud-switch--on {
    background: color-mix(in srgb, var(--text-notice) 45%, transparent)
}

.hud-switch--on i {
    transform: translateX(13px);
    background: var(--text-notice)
}

.hud-picker {
    display: grid;
    gap: 8px;
    min-width: 0;
    color: var(--text-primary);
    font-size: 12px
}

.hud-picker .hud-picker__toolbar {
    display: flex;
    gap: 6px
}

.hud-picker .hud-picker__search {
    display: flex;
    flex: 1;
    align-items: center;
    gap: 6px;
    min-width: 0;
    margin: 0;
    padding: 0 9px;
    border: 1px solid rgba(255, 255, 255, .12);
    border-radius: 6px;
    background: var(--bg-secondary)
}

.hud-picker .hud-picker__search:focus-within {
    border-color: var(--text-notice)
}

.hud-picker .hud-picker__search span {
    color: var(--text-muted);
    font-size: 15px
}

.hud-picker .hud-picker__search input {
    flex: 1;
    min-width: 0;
    height: 30px;
    padding: 0;
    border: 0;
    outline: 0;
    color: var(--text-primary);
    background: transparent;
    font-size: 12px;
    box-sizing: border-box
}

.hud-picker button.hud-picker__bulk {
    flex: 0 0 auto;
    padding: 0 11px;
    border: 1px solid rgba(255, 255, 255, .12);
    border-radius: 6px;
    color: var(--text-secondary);
    background: transparent;
    font-size: 12px;
    font-weight: 700
}

.hud-picker button.hud-picker__bulk:hover:not(:disabled) {
    color: var(--text-primary);
    background: var(--bg-hover)
}

.hud-picker .hud-picker__filters {
    display: flex;
    flex-wrap: wrap;
    gap: 4px
}

.hud-picker .hud-picker__filters button {
    padding: 4px 9px;
    border: 1px solid transparent;
    border-radius: 999px;
    color: var(--text-secondary);
    background: var(--bg-secondary);
    font-size: 11px;
    font-weight: 600;
    line-height: 1.3
}

.hud-picker .hud-picker__filters button:hover {
    color: var(--text-primary);
    background: var(--bg-hover)
}

.hud-picker .hud-picker__filters button.active {
    border-color: var(--text-notice);
    color: var(--text-notice);
    background: color-mix(in srgb, var(--text-notice) 12%, var(--bg-secondary))
}

.hud-picker .hud-picker__body {
    display: grid;
    gap: 12px
}

.hud-picker .hud-picker__group h4 {
    display: flex;
    justify-content: space-between;
    margin: 0 0 6px;
    color: var(--text-muted);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: .08em;
    text-transform: uppercase
}

.hud-picker .hud-picker__grid {
    display: grid;
    grid-template-columns: repeat(auto-fill, minmax(128px, 1fr));
    gap: 6px
}

.hud-picker--detailed .hud-picker__grid {
    grid-template-columns: repeat(auto-fill, minmax(178px, 1fr))
}

.hud-picker .hud-picker-tile {
    position: relative;
    min-width: 0
}

.hud-picker button.hud-picker-tile__toggle {
    display: grid;
    grid-template-columns: minmax(0, 1fr) auto;
    grid-template-areas: "preview preview" "copy switch";
    align-items: center;
    gap: 7px 8px;
    width: 100%;
    height: 100%;
    padding: 6px 8px 8px;
    border: 1px solid rgba(255, 255, 255, .08);
    border-radius: 8px;
    color: var(--text-secondary);
    background: var(--bg-secondary);
    font-size: 12px;
    font-weight: 400;
    line-height: 1.25;
    text-align: left;
    cursor: pointer;
    transition: border-color .12s, background-color .12s
}

.hud-picker button.hud-picker-tile__toggle:hover {
    border-color: rgba(255, 255, 255, .2);
    background: var(--bg-hover)
}

.hud-picker button.hud-picker-tile__toggle:focus-visible {
    outline: 2px solid var(--text-notice);
    outline-offset: 1px
}

.hud-picker .hud-picker-tile--on button.hud-picker-tile__toggle {
    border-color: color-mix(in srgb, var(--text-notice) 55%, transparent);
    color: var(--text-primary);
    background: color-mix(in srgb, var(--text-notice) 9%, var(--bg-secondary))
}

.hud-picker .hud-picker-tile--selected button.hud-picker-tile__toggle {
    box-shadow: inset 0 0 0 1px var(--text-notice)
}

.hud-picker .hud-picker-tile__preview {
    grid-area: preview;
    display: flex;
    align-items: center;
    justify-content: center;
    height: 38px;
    border-radius: 5px;
    background:
        repeating-linear-gradient(90deg, rgba(255, 255, 255, .035) 0 14px, transparent 14px 28px),
        #4d6640;
    overflow: hidden
}

.hud-picker .hud-picker-tile:not(.hud-picker-tile--on) .hud-picker-tile__preview {
    filter: grayscale(.85) brightness(.75)
}

.hud-picker .hud-picker-tile__copy {
    grid-area: copy;
    display: grid;
    gap: 2px;
    min-width: 0
}

.hud-picker .hud-picker-tile__copy strong {
    display: -webkit-box;
    overflow: hidden;
    font-size: 12px;
    font-weight: 700;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2
}

.hud-picker .hud-picker-tile__copy small {
    display: -webkit-box;
    overflow: hidden;
    color: var(--text-muted);
    font-size: 10.5px;
    line-height: 1.3;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 2
}

.hud-picker .hud-switch {
    grid-area: switch
}

.hud-picker button.hud-picker-tile__edit {
    position: absolute;
    top: 4px;
    right: 4px;
    width: 22px;
    height: 22px;
    padding: 0;
    border: 0;
    border-radius: 4px;
    color: var(--text-primary);
    background: rgba(0, 0, 0, .55);
    font-size: 12px;
    line-height: 22px;
    opacity: .75
}

.hud-picker button.hud-picker-tile__edit:hover {
    background: var(--btn-primary);
    opacity: 1
}

.hud-picker .hud-picker__metrics {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 4px;
    margin-top: 6px;
    padding: 7px 8px;
    border-radius: 6px;
    background: var(--bg-secondary)
}

.hud-picker .hud-picker__metrics>span {
    margin-right: 4px;
    color: var(--text-muted);
    font-size: 11px
}

.hud-picker .hud-picker__metrics button {
    padding: 3px 8px;
    border: 1px solid rgba(255, 255, 255, .12);
    border-radius: 999px;
    color: var(--text-secondary);
    background: transparent;
    font-size: 11px;
    font-weight: 600;
    line-height: 1.3
}

.hud-picker .hud-picker__metrics button.active {
    border-color: var(--text-notice);
    color: var(--text-dark);
    background: var(--text-notice)
}

.hud-picker .hud-picker__empty {
    margin: 8px 0;
    color: var(--text-muted);
    text-align: center
}

/* Miniatures: mimic the default look of HUD widgets. */
.hud-picker-sample {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    max-width: calc(100% - 12px);
    padding: 3px 8px;
    border-radius: 5px;
    color: #fff;
    background: rgba(17, 22, 25, .86);
    box-shadow: 0 1px 3px rgba(0, 0, 0, .35);
    font-size: 11px;
    white-space: nowrap;
    overflow: hidden
}

.hud-picker-sample__stat {
    display: inline-flex;
    align-items: baseline;
    gap: 4px
}

.hud-picker-sample small {
    color: rgba(255, 255, 255, .6);
    font-size: 8px;
    font-weight: 800;
    letter-spacing: .04em
}

.hud-picker-sample b {
    font-weight: 700
}

.hud-picker-sample__keys {
    display: grid;
    grid-template-columns: repeat(3, 11px);
    gap: 1px
}

.hud-picker-sample__keys i {
    height: 11px;
    border-radius: 2px;
    background: rgba(255, 255, 255, .14);
    font-size: 7px;
    font-style: normal;
    font-weight: 800;
    line-height: 11px;
    text-align: center
}

.hud-picker-sample__keys i:empty {
    background: transparent
}

.hud-picker-sample__keys i.on {
    color: #102019;
    background: #8ed2ab
}

.hud-picker-sample__avatar {
    display: inline-grid;
    place-items: center;
    width: 20px;
    height: 20px;
    border-radius: 50%;
    background: #e56e56;
    font-size: 9px;
    font-weight: 800
}

.hud-picker-sample__shirts {
    display: inline-flex;
    gap: 4px
}

.hud-picker-sample__shirts i {
    width: 15px;
    height: 15px;
    border-radius: 3px
}

.hud-picker-sample__score {
    display: inline-flex;
    align-items: center;
    gap: 6px
}

.hud-picker-sample__score .red {
    color: #f08c78
}

.hud-picker-sample__score .blue {
    color: #86aef2
}

.hud-picker-sample__possession {
    display: flex;
    width: 64px;
    height: 7px;
    border-radius: 4px;
    overflow: hidden
}

.hud-picker-sample__possession i:first-child {
    background: #e56e56
}

.hud-picker-sample__possession i:last-child {
    background: #5689e5
}

.hud-picker-sample__music {
    display: inline-flex;
    align-items: center;
    gap: 6px
}

.hud-picker-sample__music>i {
    display: inline-grid;
    place-items: center;
    width: 20px;
    height: 20px;
    border-radius: 3px;
    background: #3a4952;
    font-style: normal
}

.hud-picker-sample__music>span {
    display: grid;
    line-height: 1.05
}

/* --------------------------------------------------------- Settings > HUD */

.hud-settings {
    display: grid;
    gap: 10px;
    align-content: start
}

.hud-settings .hud-settings__hero {
    display: flex;
    align-items: stretch;
    gap: 8px
}

.dialog .hud-settings button.hud-settings__power {
    display: flex;
    flex: 1;
    align-items: center;
    gap: 12px;
    padding: 10px 12px;
    border: 1px solid color-mix(in srgb, var(--text-notice) 45%, transparent);
    border-radius: 8px;
    background: color-mix(in srgb, var(--text-notice) 10%, var(--bg-secondary));
    text-align: left;
    font-size: 14px
}

.hud-settings .hud-settings__hero--off button.hud-settings__power {
    border-color: rgba(255, 255, 255, .1);
    background: var(--bg-secondary)
}

.hud-settings button.hud-settings__power>span {
    display: grid;
    gap: 3px
}

.hud-settings button.hud-settings__power small {
    color: var(--text-muted);
    font-size: 11px;
    font-weight: 400
}

.hud-settings button.hud-settings__power .hud-switch {
    transform: scale(1.2)
}

.dialog .hud-settings button.hud-settings__edit {
    padding: 0 18px;
    border-radius: 8px;
    font-size: 14px
}

.hud-settings .hud-settings__options {
    display: flex;
    flex-wrap: wrap;
    gap: 6px
}

.dialog .hud-settings .hud-settings__options button {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    padding: 6px 10px;
    border: 1px solid rgba(255, 255, 255, .1);
    border-radius: 6px;
    color: var(--text-secondary);
    background: var(--bg-secondary);
    font-size: 12px;
    font-weight: 600
}

.dialog .hud-settings .hud-settings__options button:hover {
    color: var(--text-primary);
    background: var(--bg-hover)
}

.hud-settings .hud-picker {
    padding-top: 4px;
    border-top: 1px solid rgba(255, 255, 255, .08)
}

.hud-settings .hud-picker__toolbar,
.hud-settings .hud-picker__filters {
    position: sticky;
    z-index: 2;
    background: var(--bg-primary)
}

.hud-settings .hud-picker__toolbar {
    top: 0;
    padding-top: 6px
}

.hud-settings .hud-picker__filters {
    top: 38px;
    padding-bottom: 6px
}

.hud-settings .hud-settings__footer {
    display: flex;
    flex-wrap: wrap;
    align-items: center;
    gap: 6px;
    padding-top: 8px;
    border-top: 1px solid rgba(255, 255, 255, .08)
}

.dialog .hud-settings .hud-settings__footer button {
    padding: 5px 12px;
    border: 1px solid rgba(255, 255, 255, .12);
    border-radius: 6px;
    color: var(--text-secondary);
    background: transparent;
    font-size: 12px
}

.dialog .hud-settings .hud-settings__footer button:hover {
    color: var(--text-primary);
    background: var(--bg-hover)
}

.dialog .hud-settings .hud-settings__footer button.hud-settings__reset:hover {
    border-color: var(--btn-danger);
    color: #fff;
    background: var(--btn-danger)
}

.hud-settings .hud-settings__status {
    margin-left: auto;
    color: var(--text-notice);
    font-size: 11px
}

.hud-settings .hud-settings__status--error {
    color: var(--btn-danger)
}

/* ------------------------------------------------------------ HUD profiles */

.hud-profiles {
    display: grid;
    gap: 7px;
    padding: 9px 10px;
    border: 1px solid rgba(255, 255, 255, .08);
    border-radius: 8px;
    background: var(--bg-secondary)
}

.hud-profiles__header {
    display: flex;
    align-items: baseline;
    justify-content: space-between;
    gap: 8px
}

.hud-profiles__header strong {
    font-size: 13px
}

.hud-profiles__header small {
    color: var(--text-muted);
    font-size: 11px
}

.hud-profiles__list {
    display: flex;
    flex-wrap: wrap;
    gap: 5px
}

.dialog .hud-profiles .hud-profiles__list button,
.hud-profiles .hud-profiles__list button {
    max-width: 180px;
    overflow: hidden;
    padding: 5px 12px;
    border: 1px solid rgba(255, 255, 255, .12);
    border-radius: 999px;
    color: var(--text-secondary);
    background: var(--bg-primary);
    font-size: 12px;
    font-weight: 600;
    white-space: nowrap;
    text-overflow: ellipsis
}

.dialog .hud-profiles .hud-profiles__list button:hover {
    color: var(--text-primary);
    background: var(--bg-hover)
}

.dialog .hud-profiles .hud-profiles__list button.active {
    border-color: var(--text-notice);
    color: var(--text-dark);
    background: var(--text-notice)
}

.dialog .hud-profiles .hud-profiles__list button.hud-profiles__add {
    border-style: dashed;
    color: var(--text-muted);
    background: transparent
}

.hud-profiles .hud-profiles__rename {
    width: 150px;
    padding: 4px 11px;
    border: 1px solid var(--text-notice);
    border-radius: 999px;
    outline: 0;
    color: var(--text-primary);
    background: var(--bg-primary);
    font-size: 12px
}

.hud-profiles__actions {
    display: flex;
    gap: 5px
}

.dialog .hud-profiles .hud-profiles__actions button {
    padding: 3px 9px;
    border: 0;
    border-radius: 5px;
    color: var(--text-muted);
    background: transparent;
    font-size: 11px;
    font-weight: 600
}

.dialog .hud-profiles .hud-profiles__actions button:hover:not(:disabled) {
    color: var(--text-primary);
    background: var(--bg-hover)
}

.dialog .hud-profiles .hud-profiles__actions button.danger {
    color: #fff;
    background: var(--btn-danger)
}

.dialog .hud-profiles .hud-profiles__actions button:disabled {
    opacity: .4;
    background: transparent
}

.hud-editor-panel .hud-profiles--compact {
    display: grid;
    grid-template-columns: auto minmax(0, 1fr) auto;
    align-items: center;
    gap: 6px;
    margin-bottom: 8px;
    padding: 5px 6px 5px 9px
}

.hud-editor-panel .hud-profiles--compact>span {
    color: var(--text-muted);
    font-size: 11px
}

.hud-editor-panel .hud-profiles--compact select {
    min-width: 0;
    height: 26px;
    padding: 0 6px;
    border: 1px solid rgba(255, 255, 255, .12);
    border-radius: 5px;
    color: var(--text-primary);
    background: var(--bg-primary);
    font-size: 12px
}

.hud-editor-panel .hud-profiles--compact button {
    width: 28px;
    height: 26px;
    padding: 0;
    border-radius: 5px;
    background: var(--bg-primary);
    font-size: 14px
}

/* ------------------------------------------------------- in-game editor tabs */

.hud-editor-panel .hud-editor-tabs {
    display: grid;
    grid-auto-columns: minmax(0, 1fr);
    grid-auto-flow: column;
    gap: 3px;
    margin-bottom: 10px;
    padding: 3px;
    border-radius: 7px;
    background: var(--bg-secondary)
}

.hud-editor-panel .hud-editor-tabs button {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 6px;
    min-width: 0;
    padding: 6px 8px;
    border-radius: 5px;
    color: var(--text-secondary);
    background: transparent;
    font-size: 12px
}

.hud-editor-panel .hud-editor-tabs button:hover {
    color: var(--text-primary);
    background: var(--bg-hover)
}

.hud-editor-panel .hud-editor-tabs button.active {
    color: var(--text-primary);
    background: var(--bg-selected)
}

.hud-editor-tabs button>span {
    overflow: hidden;
    padding: 1px 6px;
    border-radius: 999px;
    color: var(--text-muted);
    background: rgba(255, 255, 255, .08);
    font-size: 10px;
    font-weight: 600;
    white-space: nowrap;
    text-overflow: ellipsis
}

.hud-editor-tabs button.active>span {
    color: var(--text-dark);
    background: var(--text-notice)
}

.hud-editor-panel .hud-editor-section {
    margin: 12px 0 7px;
    color: var(--text-muted);
    font-size: 10px;
    font-weight: 700;
    letter-spacing: .08em;
    text-transform: uppercase
}

.hud-editor-panel .hud-editor-section:first-of-type {
    margin-top: 2px
}

.hud-editor-panel .hud-picker__toolbar,
.hud-editor-panel .hud-picker__filters {
    position: sticky;
    z-index: 2;
    background: var(--bg-primary)
}

.hud-editor-panel .hud-picker__toolbar {
    top: -12px;
    padding-top: 2px
}

.hud-editor-panel .hud-picker__filters {
    top: 22px;
    padding-bottom: 6px
}

.hud-shorts-readout {
    position: absolute;
    top: 12px;
    left: 50%;
    transform: translateX(-50%);
    padding: 5px 12px;
    border-radius: 6px;
    background: rgba(0, 0, 0, .75);
    color: #fff;
    font-size: 13px;
    font-weight: 700;
    pointer-events: none;
    z-index: 2
}

/* Plugins (HudPlugins.jsx): plugin tiles and settings with the editor's look. */
.hud-plugin-mark {
    font-size: 18px;
    font-weight: 700;
    color: var(--text-notice)
}

.hud-plugin-settings {
    margin-top: 10px
}

.hud-plugin-settings .hud-editor-section small {
    color: var(--text-muted);
    font-weight: 400
}

.hud-plugin-variable {
    margin-bottom: 6px
}

.hud-plugin-field input[type=number] {
    width: 90px
}

.hud-plugin-field select {
    padding: 3px 5px;
    border: 1px solid rgba(255,255,255,.15);
    border-radius: 3px;
    color: var(--text-primary);
    background: var(--bg-secondary)
}

.hud-plugin-field--text input {
    padding: 3px 5px;
    box-sizing: border-box;
    border: 1px solid rgba(255,255,255,.15);
    border-radius: 3px;
    color: var(--text-primary);
    background: var(--bg-secondary);
    flex: 1;
    min-width: 0
}

.hud-plugin-action,
.hud-plugin-key {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 8px
}

.hud-plugin-action button:disabled {
    opacity: .45;
    cursor: default
}

.hud-plugin-file {
    display: flex;
    align-items: center;
    gap: 6px;
    min-width: 0
}

.hud-plugin-file small {
    max-width: 120px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    opacity: .75
}

.hud-plugins__error {
    color: #ff8a80
}

/* Settings \u2192 HUD: the same panel in the page instead of floating over the field. */
.hud-editor-panel.hud-editor-panel--inline {
    position: static;
    width: auto;
    max-height: none;
    margin-top: 12px;
    box-shadow: none;
    overflow: visible;
    z-index: auto
}

/* Look of all elements (Elements tab) */
.hud-all-style__toggle {
    padding: 0;
    border: 0;
    color: var(--text-secondary);
    background: none;
    font: inherit;
    font-weight: 700;
    cursor: pointer
}

.hud-all-style__toggle:hover {
    color: var(--text-primary)
}

/* Ping: same look as the other metrics; with "Colors by ping", only the value takes the color. */
.hud-widget--latency .hud-widget__content {
    position: relative
}

.hud-ping__bars {
    display: inline-flex;
    align-items: flex-end;
    gap: 2px;
    height: 10px
}

.hud-ping__bars i {
    width: 3px;
    border-radius: 1px;
    background: rgba(255, 255, 255, .22)
}

.hud-ping__bars i:nth-child(1) { height: 25% }
.hud-ping__bars i:nth-child(2) { height: 50% }
.hud-ping__bars i:nth-child(3) { height: 75% }
.hud-ping__bars i:nth-child(4) { height: 100% }

/* The technical numbers, on hover while playing (the element takes the mouse only for this). */
.hud-overlay:not(.hud-overlay--editing) .hud-widget--latency:has(.hud-ping__details) {
    pointer-events: auto
}

.hud-ping__details {
    position: absolute;
    left: -9px;
    top: calc(100% + 10px);
    z-index: 1;
    display: none;
    flex-direction: column;
    gap: 5px;
    padding: 8px 10px;
    border-radius: 6px;
    background: rgba(17, 22, 25, .95);
    box-shadow: 0 2px 8px rgba(0, 0, 0, .35);
    color: #fff;
    font-size: 11px
}

.hud-ping__details--up {
    top: auto;
    bottom: calc(100% + 10px)
}

.hud-widget__content .hud-ping__details span {
    display: flex;
    justify-content: space-between;
    align-items: baseline;
    gap: 14px
}

.hud-overlay:not(.hud-overlay--editing) .hud-widget--latency:hover .hud-ping__details {
    display: flex
}

/* ---------------------------------------------------------- music designs */
/* "classic" is the base rules above; the others only override them. */

/* Compact: one line, cover + title, buttons at the right. */
.hud-widget--music:has(.hud-music-wrap--compact),
.hud-widget--music:has(.hud-music-wrap--pill) {
    min-width: 300px;
    max-width: 460px
}

.hud-music-wrap--compact {
    display: flex;
    align-items: center;
    gap: 8px
}

.hud-music-wrap--compact .hud-music {
    flex: 1 1 0;
    gap: 7px
}

.hud-music-wrap--compact .hud-music__artwork {
    width: 26px;
    height: 26px;
    flex-basis: 26px;
    font-size: 14px
}

.hud-music-wrap--compact .hud-music__copy {
    gap: 1px
}

.hud-music-wrap--compact .hud-music__copy small,
.hud-music-wrap--compact .hud-music__copy em,
.hud-music-wrap--compact .hud-music--empty small {
    display: none
}

.hud-music-wrap--compact .hud-music__controls {
    flex: 0 0 auto;
    padding: 0 0 0 6px;
    border-top: 0;
    border-left: 1px solid rgba(255, 255, 255, .12)
}

.hud-overlay .hud-music-wrap--compact .hud-music__control {
    flex: 0 0 22px;
    height: 22px
}

.hud-music-wrap--compact .hud-music__volume {
    margin: 0 2px
}

/* Card: big cover on top, centered text. */
.hud-widget--music:has(.hud-music-wrap--card) {
    min-width: 170px;
    max-width: 210px
}

.hud-music-wrap--card .hud-music {
    flex-direction: column;
    text-align: center;
    gap: 8px
}

.hud-music-wrap--card .hud-music__artwork {
    width: 100%;
    height: auto;
    aspect-ratio: 1;
    flex: 0 0 auto;
    border-radius: 6px;
    font-size: 42px
}

.hud-music-wrap--card .hud-music__copy {
    width: 100%;
    justify-items: center
}

.hud-music-wrap--card .hud-music__copy strong {
    font-size: 14px
}

.hud-music-wrap--card .hud-music--empty .hud-music__note {
    font-size: 32px
}

/* Vinyl: round cover that spins while the track plays. */
.hud-music-wrap--vinyl .hud-music__artwork {
    width: 48px;
    height: 48px;
    flex-basis: 48px;
    border-radius: 50%;
    box-shadow: 0 0 0 3px rgba(0, 0, 0, .55), 0 0 0 4px rgba(255, 255, 255, .14);
    -webkit-mask: radial-gradient(circle, transparent 0 4px, #000 4.5px);
    mask: radial-gradient(circle, transparent 0 4px, #000 4.5px)
}

.hud-music-wrap--vinyl .hud-music__artwork--placeholder {
    -webkit-mask: none;
    mask: none;
    background: radial-gradient(circle, rgba(255, 255, 255, .25) 0 5px, #151515 6px 100%)
}

.hud-music-wrap--vinyl.hud-music-wrap--playing .hud-music__artwork {
    animation: hud-music-spin 6s linear infinite
}

.hud-music-wrap--vinyl .hud-music__controls {
    border-top: 0;
    padding-top: 0
}

.hud-overlay .hud-music-wrap--vinyl .hud-music__control--main {
    flex: 0 0 28px;
    height: 28px;
    border-radius: 50%;
    border: 1px solid var(--hud-music-accent, currentColor)
}

@keyframes hud-music-spin {
    to { transform: rotate(360deg) }
}

/* Minimal: text only, no cover or labels, thin buttons. */
.hud-widget--music:has(.hud-music-wrap--minimal) {
    min-width: 150px
}

.hud-music-wrap--minimal {
    gap: 3px
}

.hud-music-wrap--minimal .hud-music__artwork,
.hud-music-wrap--minimal .hud-music__note,
.hud-music-wrap--minimal .hud-music__copy small,
.hud-music-wrap--minimal .hud-music__copy em {
    display: none
}

.hud-music-wrap--minimal .hud-music__copy {
    gap: 1px
}

.hud-music-wrap--minimal .hud-music__controls {
    justify-content: flex-start;
    padding-top: 0;
    border-top: 0
}

.hud-overlay .hud-music-wrap--minimal .hud-music__control {
    flex: 0 0 20px;
    height: 18px;
    font-size: 11px;
    opacity: .75
}

.hud-overlay .hud-music-wrap--minimal .hud-music__control--main {
    font-size: 13px;
    opacity: 1
}

/* Wide: bigger cover on the left, text and buttons stacked beside it. */
.hud-widget--music:has(.hud-music-wrap--wide) {
    max-width: 380px
}

.hud-music-wrap--wide {
    grid-template-columns: auto minmax(0, 1fr);
    column-gap: 10px;
    row-gap: 2px
}

.hud-music-wrap--wide .hud-music {
    display: contents
}

.hud-music-wrap--wide .hud-music__artwork {
    grid-row: 1 / span 2;
    width: 66px;
    height: 66px;
    align-self: center;
    border-radius: 6px;
    font-size: 28px
}

.hud-music-wrap--wide .hud-music__note {
    grid-row: 1 / span 2;
    align-self: center
}

.hud-music-wrap--wide .hud-music__copy,
.hud-music-wrap--wide .hud-music--empty>span:last-child,
.hud-music-wrap--wide .hud-music__controls {
    grid-column: 2
}

.hud-music-wrap--wide .hud-music__controls {
    padding-top: 3px
}

/* Pill: one rounded line with a round cover. */
.hud-widget--music:has(.hud-music-wrap--pill) {
    border-radius: 999px;
    padding-left: 6px;
    padding-right: 14px
}

.hud-music-wrap--pill {
    display: flex;
    align-items: center;
    gap: 8px
}

.hud-music-wrap--pill .hud-music {
    flex: 1 1 0
}

.hud-music-wrap--pill .hud-music__artwork {
    width: 30px;
    height: 30px;
    flex-basis: 30px;
    border-radius: 50%;
    font-size: 15px
}

.hud-music-wrap--pill .hud-music__copy {
    gap: 0
}

.hud-music-wrap--pill .hud-music__copy small,
.hud-music-wrap--pill .hud-music__copy em,
.hud-music-wrap--pill .hud-music--empty small {
    display: none
}

.hud-music-wrap--pill .hud-music__controls {
    flex: 0 0 auto;
    padding: 0;
    border-top: 0
}

.hud-overlay .hud-music-wrap--pill .hud-music__control {
    flex: 0 0 22px;
    height: 22px;
    border-radius: 50%
}

/* Neon: glowing title and accent, glowing edge. */
.hud-widget--music:has(.hud-music-wrap--neon) {
    border-color: var(--hud-music-accent, currentColor);
    box-shadow: 0 0 8px -1px var(--hud-music-accent, currentColor), inset 0 0 8px -3px var(--hud-music-accent, currentColor)
}

.hud-music-wrap--neon .hud-music__copy strong {
    text-shadow: 0 0 6px var(--hud-music-accent, currentColor)
}

.hud-music-wrap--neon .hud-music__artwork {
    box-shadow: 0 0 8px var(--hud-music-accent, currentColor)
}

.hud-overlay .hud-music-wrap--neon .hud-music__control--main,
.hud-music-wrap--neon .hud-music__note {
    text-shadow: 0 0 8px var(--hud-music-accent, currentColor)
}

.hud-music-wrap--neon .hud-music__controls {
    border-top-color: var(--hud-music-accent, currentColor)
}

/* Equalizer: classic look with bars beside the label that move while the track plays. */
.hud-music__eq {
    display: inline-flex;
    align-items: flex-end;
    gap: 2px;
    height: 9px;
    margin-right: 5px;
    vertical-align: -1px
}

.hud-music__eq i {
    width: 2px;
    height: 30%;
    border-radius: 1px;
    background: var(--hud-music-accent, currentColor)
}

.hud-music-wrap--playing .hud-music__eq i {
    animation: hud-music-eq .9s ease-in-out infinite alternate
}

.hud-music-wrap--playing .hud-music__eq i:nth-child(2) { animation-duration: .7s; animation-delay: -.3s }
.hud-music-wrap--playing .hud-music__eq i:nth-child(3) { animation-duration: 1.1s; animation-delay: -.6s }
.hud-music-wrap--playing .hud-music__eq i:nth-child(4) { animation-duration: .8s; animation-delay: -.2s }

@keyframes hud-music-eq {
    from { height: 20% }
    to { height: 100% }
}

/* Cover background: the cover, blurred, or its color behind the whole widget. */
.hud-widget--music:has(.hud-music-wrap--cover-blur),
.hud-widget--music:has(.hud-music-wrap--cover-color) {
    overflow: hidden;
    isolation: isolate
}

.hud-music-wrap--cover-blur::before,
.hud-music-wrap--cover-color::before {
    content: "";
    position: absolute;
    inset: 0;
    z-index: -1;
    pointer-events: none
}

.hud-music-wrap--cover-blur::before {
    inset: -20px;
    background: var(--hud-music-cover) center / cover no-repeat;
    filter: blur(14px) brightness(.5) saturate(1.3)
}

.hud-music-wrap--cover-color::before {
    background: var(--hud-music-cover-color, transparent);
    opacity: .9
}

/* Long titles scroll back and forth instead of being cut. While playing (no animations) they keep the "\u2026". */
.hud-overlay--editing .hud-music__marquee,
.hud-music-wrap--animated .hud-music__marquee {
    text-overflow: clip !important
}

.hud-overlay--editing .hud-music__marquee>span,
.hud-music-wrap--animated .hud-music__marquee>span {
    display: inline-block;
    animation: hud-music-marquee var(--hud-marquee-time, 8s) ease-in-out infinite alternate
}

@keyframes hud-music-marquee {
    0%, 15% { transform: translateX(0) }
    85%, 100% { transform: translateX(var(--hud-marquee-shift, 0)) }
}


/* The search box always takes its own full-width row. */
.hud-music-wrap--compact,
.hud-music-wrap--pill {
    flex-wrap: wrap
}

.hud-music-wrap--compact .hud-music-search,
.hud-music-wrap--pill .hud-music-search {
    flex: 1 0 100%
}

.hud-music-wrap--wide .hud-music-search {
    grid-column: 1 / -1
}

/* "Animate while playing": the music widget's own animations beat the HUD-wide no-animation rule. */
.hud-overlay .hud-music-wrap--animated.hud-music-wrap--vinyl.hud-music-wrap--playing .hud-music__artwork {
    animation: hud-music-spin 6s linear infinite !important
}

.hud-overlay .hud-music-wrap--animated.hud-music-wrap--playing .hud-music__eq i {
    animation: hud-music-eq .9s ease-in-out infinite alternate !important
}

.hud-overlay .hud-music-wrap--animated.hud-music-wrap--playing .hud-music__eq i:nth-child(2) { animation-duration: .7s !important; animation-delay: -.3s !important }
.hud-overlay .hud-music-wrap--animated.hud-music-wrap--playing .hud-music__eq i:nth-child(3) { animation-duration: 1.1s !important; animation-delay: -.6s !important }
.hud-overlay .hud-music-wrap--animated.hud-music-wrap--playing .hud-music__eq i:nth-child(4) { animation-duration: .8s !important; animation-delay: -.2s !important }

.hud-overlay .hud-music-wrap--animated .hud-music__marquee>span {
    animation: hud-music-marquee var(--hud-marquee-time, 8s) ease-in-out infinite alternate !important
}

/* Still equalizer bars (no animation): uneven heights so they still read as bars. */
.hud-music__eq i:nth-child(1) { height: 45% }
.hud-music__eq i:nth-child(2) { height: 90% }
.hud-music__eq i:nth-child(3) { height: 60% }
.hud-music__eq i:nth-child(4) { height: 75% }
`;

// plugins-src/_shared/style.js
function addStyle(id, css) {
  if (typeof document > "u") return () => {
  };
  let element = document.createElement("style");
  return element.dataset.plugin = id, element.textContent = css, document.head.appendChild(element), () => element.remove();
}

// plugins-src/hud/pingQuality.js
var PING_LEVEL_COLORS = ["#4ade80", "#facc15", "#fb923c", "#f87171"], PING_LIMITS = [50, 100, 150], JITTER_LIMITS = [5, 10, 20], LOSS_LIMITS = [0, 1, 3], LAG_PING = PING_LIMITS[2], levelFor = (value, limits) => {
  if (!Number.isFinite(value)) return null;
  let index = limits.findIndex((limit) => value <= limit);
  return index === -1 ? limits.length : index;
}, pingLevel = (ping) => levelFor(ping, PING_LIMITS), connectionLevel = ({ ping, jitter, packetLoss }) => {
  let levels = [levelFor(ping, PING_LIMITS), levelFor(jitter, JITTER_LIMITS), levelFor(packetLoss, LOSS_LIMITS)].filter((level) => level != null);
  return levels.length ? Math.max(...levels) : null;
}, TEXT = {
  english: {
    levels: ["Excellent", "Good", "Fair", "Bad"],
    status: "STATUS",
    connection: "CONNECTION",
    host: "HOST",
    hostNote: "You are the host: you have no ping.",
    ping: "Ping to host",
    players: "Ping in the player list",
    transport: "Transport (WebRTC)",
    jitter: "Jitter (variation)",
    loss: "Packet loss",
    na: "N/A",
    lag: (ping) => `\u26A0 Lag: your ping is at ${ping} ms.`
  },
  spanish: {
    levels: ["Excelente", "Bueno", "Regular", "Malo"],
    status: "ESTADO",
    connection: "CONEXI\xD3N",
    host: "HOST",
    hostNote: "Sos el host: no ten\xE9s ping.",
    ping: "Ping al host",
    players: "Ping en la lista de jugadores",
    transport: "Transporte (WebRTC)",
    jitter: "Jitter (variaci\xF3n)",
    loss: "P\xE9rdida de paquetes",
    na: "N/D",
    lag: (ping) => `\u26A0 Lag: tu ping est\xE1 en ${ping} ms.`
  },
  portuguese: {
    levels: ["Excelente", "Bom", "Regular", "Ruim"],
    status: "ESTADO",
    connection: "CONEX\xC3O",
    host: "HOST",
    hostNote: "Voc\xEA \xE9 o host: n\xE3o tem ping.",
    ping: "Ping para o host",
    players: "Ping na lista de jogadores",
    transport: "Transporte (WebRTC)",
    jitter: "Jitter (varia\xE7\xE3o)",
    loss: "Perda de pacotes",
    na: "N/D",
    lag: (ping) => `\u26A0 Lag: seu ping est\xE1 em ${ping} ms.`
  },
  turkish: {
    levels: ["M\xFCkemmel", "\u0130yi", "Orta", "K\xF6t\xFC"],
    status: "DURUM",
    connection: "BA\u011ELANTI",
    host: "HOST",
    hostNote: "Host sensin: pingin yok.",
    ping: "Host'a ping",
    players: "Oyuncu listesindeki ping",
    transport: "Ta\u015F\u0131ma (WebRTC)",
    jitter: "Jitter (dalgalanma)",
    loss: "Paket kayb\u0131",
    na: "Yok",
    lag: (ping) => `\u26A0 Lag: pingin ${ping} ms.`
  }
}, pingText = (language) => TEXT[language] || TEXT.english;

// plugins-src/_shared/jsx-runtime.js
var J = () => clientUi().jsxRuntime, jsx = (...a) => J().jsx(...a), jsxs = (...a) => J().jsxs(...a), Fragment2 = /* @__PURE__ */ Symbol.for("react.fragment");

// plugins-src/_shared/SensitiveInput.jsx
var SensitiveInput = forwardRef(function({ multiline = !1, className = "", ...props }, ref) {
  let [revealed, setRevealed] = useState(!1), fieldClassName = `${className}${multiline && !revealed ? " sensitive-input__field--masked" : ""}`.trim(), fieldProps = { ...props, ref, className: fieldClassName };
  return /* @__PURE__ */ jsxs("span", { className: "sensitive-input", children: [
    multiline ? /* @__PURE__ */ jsx("textarea", { ...fieldProps }) : /* @__PURE__ */ jsx("input", { ...fieldProps, type: revealed ? "text" : "password" }),
    /* @__PURE__ */ jsx(
      "button",
      {
        type: "button",
        className: "sensitive-input__toggle",
        "aria-label": revealed ? "Hide sensitive value" : "Show sensitive value",
        "aria-pressed": revealed,
        title: revealed ? "Hide" : "Show",
        onClick: () => setRevealed((current) => !current),
        children: revealed ? "Hide" : "Show"
      }
    )
  ] });
}), SensitiveInput_default = SensitiveInput;

// plugins-src/hud/hudConfig.js
var HUD_WIDGET_DEFINITIONS = {
  keystrokes: { label: "Keystrokes", description: "Shows movement and kick keys while they are pressed.", category: "Input", defaultPosition: { x: 3, y: 66 } },
  nick: { label: "Nick", description: "Displays your current player name.", category: "Player & room", defaultPosition: { x: 3, y: 4 } },
  avatar: { label: "Avatar", description: "Displays your assigned avatar, emoji, or player number.", category: "Player & room", defaultPosition: { x: 3, y: 12 } },
  room: { label: "Room name", description: "Displays the complete room name without truncation.", category: "Player & room", defaultPosition: { x: 42, y: 12 } },
  map: { label: "Map", description: "Shows the stadium or map currently loaded.", category: "Player & room", defaultPosition: { x: 42, y: 20 } },
  teamColors: { label: "Team shirts", description: "Previews every Red and Blue shirt stripe and its hexadecimal color.", category: "Player & room", defaultPosition: { x: 42, y: 28 } },
  latency: { label: "Ping", description: "Your ping to the host, with a chat notice when it lags. In its settings: colors by ping, status in words, signal bars, connection quality and details on hover.", category: "Network", defaultPosition: { x: 3, y: 20 } },
  network: { label: "Packet loss / choke / jitter", description: "Measures packet loss, queued data congestion, and latency variation.", category: "Network", defaultPosition: { x: 3, y: 28 } },
  extrapolation: { label: "Extrapolation", description: "Shows the configured client-side extrapolation in milliseconds.", category: "Network", defaultPosition: { x: 3, y: 36 } },
  handicap: { label: "Handicap", description: "Shows the artificial ping handicap applied to your connection.", category: "Network", defaultPosition: { x: 3, y: 44 } },
  fps: { label: "Real FPS", description: "Shows the actual canvas rendering frequency.", category: "Performance", defaultPosition: { x: 87, y: 20 } },
  inputLag: { label: "Input lag", description: "Measures time from the latest input until it is processed for rendering.", category: "Performance", defaultPosition: { x: 87, y: 28 } },
  render: { label: "Render time", description: "Shows average time spent updating and drawing a frame.", category: "Performance", defaultPosition: { x: 87, y: 36 } },
  system: { label: "System", description: "Monitors the enabled CPU, GPU, memory, temperature, and battery metrics.", category: "Performance", defaultPosition: { x: 80, y: 48 } },
  match: { label: "Score", description: "Shows the current score and elapsed match time.", category: "Match stats", defaultPosition: { x: 44, y: 4 } },
  possession: { label: "Possession", description: "Estimates team possession from effective proximity to the ball.", category: "Match stats", defaultPosition: { x: 42, y: 36 } },
  shots: { label: "Shots on goal", description: "Counts kicks whose projected trajectory crosses the target goal.", category: "Match stats", defaultPosition: { x: 42, y: 44 } },
  streak: { label: "Win streak", description: "Counts consecutive wins by the current winning team.", category: "Match stats", defaultPosition: { x: 42, y: 52 } },
  goalFeed: { label: "Goal feed", description: "Lists recent scorers and marks own goals as OG.", category: "Match stats", defaultPosition: { x: 42, y: 60 } },
  radar: { label: "Radar", description: "FIFA-style minimap of the pitch with every player and the ball.", category: "Match stats", defaultPosition: { x: 44, y: 70 } },
  ballSpeed: { label: "Ball speed", description: "Shows the ball speed recorded on the latest kick in px/s.", category: "Match stats", defaultPosition: { x: 42, y: 76 } },
  clock: { label: "Clock", description: "Shows your local system time.", category: "Information", defaultPosition: { x: 88, y: 4 } },
  weather: { label: "Weather", description: "Shows current temperature and conditions for your saved location.", category: "Information", defaultPosition: { x: 84, y: 12 } },
  shorts: { label: "Short videos", description: "TikTok, Instagram Reels or YouTube Shorts while you play, on the HUD or in split screen, with shortcuts for next, pause and hide.", category: "Information", defaultPosition: { x: 2, y: 30 } },
  music: { label: "Music HUD", description: "Shows the track playing on this PC or YouTube Music, or from ListenBrainz, Libre.fm, Spotify Premium or Last.fm.", category: "Information", defaultPosition: { x: 72, y: 20 } }
}, HUD_CATEGORIES = [...new Set(Object.values(HUD_WIDGET_DEFINITIONS).map((item) => item.category))], createWidget = (id, visible) => ({
  visible,
  ...HUD_WIDGET_DEFINITIONS[id].defaultPosition,
  scale: 1,
  textColor: "#ffffff",
  backgroundColor: "#111619",
  contentOpacity: 1,
  backgroundEnabled: !0,
  backgroundOpacity: 0.82,
  zIndex: 10,
  groupId: null,
  options: id === "keystrokes" ? { layout: "classic", showKick: !0, kickKey: "KeyX", keySize: 25, pressedColor: "#8ed2ab" } : id === "system" ? { layout: "rows", showTitle: !0, showUnavailable: !0 } : id === "shorts" ? { provider: "tiktok", placement: "overlay", splitSide: "right", width: 300, keysToGame: !0, cleanScreen: !0 } : id === "latency" ? { showColors: !1, showStatus: !1, showBars: !1, showQuality: !1, showDetails: !1, lagNotice: !0 } : id === "radar" ? { size: 220, fps: 30, showBall: !0, highlightMe: !0 } : id === "music" ? { provider: "local", listenBrainzUsername: "", libreFmUsername: "", lastFmUsername: "", lastFmApiKey: "", spotifyClientId: "", spotifyRefreshToken: "", refreshSeconds: 15, showArtwork: !0, showAlbum: !0, showLastPlayed: !0, design: "classic", accentColor: "", coverBackground: "off", artworkShape: "auto", artworkSize: 0, showLabel: !0, scrollText: !1, animateInGame: !1 } : {}
}), DEFAULT_LAYOUT = {
  keystrokes: { visible: !0, x: 75, y: 86.5, scale: 1.45, backgroundEnabled: !0, backgroundOpacity: 0, groupId: "group-bottom-right" },
  latency: { visible: !0, x: 1.28, y: 5.96, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0, groupId: "group-top-left" },
  extrapolation: { visible: !0, x: 6.02, y: 2.56, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0, groupId: "group-top-left" },
  handicap: { visible: !1, x: 9.01, y: 11.01, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0 },
  clock: { visible: !0, x: 59.46, y: 89.25, scale: 1, backgroundEnabled: !1, backgroundOpacity: 0 },
  weather: { visible: !0, x: 65.7, y: 89.25, scale: 1.04, backgroundEnabled: !1, backgroundOpacity: 0 },
  fps: { visible: !1, x: 88, y: 20, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0.82 },
  match: { visible: !0, x: 48.5, y: 1.3, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0 },
  room: { visible: !0, x: 82.4, y: 86.5, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0, groupId: "group-bottom-right" },
  inputLag: { visible: !1, x: 88, y: 28, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0.82 },
  nick: { visible: !0, x: 1.28, y: 2.56, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0, groupId: "group-top-left" },
  avatar: { visible: !1, x: 77.69, y: 90.78, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0.82 },
  map: { visible: !1, x: 42, y: 20, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0.82 },
  teamColors: { visible: !0, x: 83.4, y: 89.8, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0, groupId: "group-bottom-right" },
  network: { visible: !0, x: 1.28, y: 9.34, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0, groupId: "group-top-left" },
  render: { visible: !1, x: 87, y: 36, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0.82 },
  system: { visible: !1, x: 80, y: 48, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0.82 },
  possession: { visible: !1, x: 42, y: 36, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0.82 },
  shots: { visible: !1, x: 42, y: 44, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0.82 },
  streak: { visible: !1, x: 42, y: 52, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0.82 },
  goalFeed: { visible: !1, x: 42, y: 60, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0.82 },
  ballSpeed: { visible: !1, x: 42, y: 76, scale: 1, backgroundEnabled: !0, backgroundOpacity: 0.82 },
  shorts: { visible: !1, backgroundEnabled: !1, backgroundOpacity: 0 },
  music: { visible: !0, x: 88.82, y: 4.92, scale: 0.93, backgroundEnabled: !0, backgroundOpacity: 0 }
}, DEFAULT_HUD = {
  enabled: !0,
  showDefaultScoreboard: !1,
  snapping: !0,
  systemMetrics: { cpu: !0, gpu: !0, memory: !0, processMemory: !1, vram: !0, temperature: !1, battery: !0 },
  widgets: Object.fromEntries(Object.keys(HUD_WIDGET_DEFINITIONS).map((id) => [
    id,
    { ...createWidget(id, !1), ...DEFAULT_LAYOUT[id] }
  ]))
};
function cloneDefaultHud() {
  return JSON.parse(JSON.stringify(DEFAULT_HUD));
}
function exportHud(hud) {
  let copy = JSON.parse(JSON.stringify(hud || DEFAULT_HUD)), musicOptions = copy.widgets?.music?.options;
  return musicOptions && (musicOptions.lastFmUsername = "", musicOptions.lastFmApiKey = "", musicOptions.spotifyRefreshToken = ""), JSON.stringify({ format: "node-haxball-hud", version: 1, hud: copy }, null, 2);
}
function importHud(jsonString) {
  let parsed = typeof jsonString == "string" ? JSON.parse(jsonString) : jsonString, imported = parsed?.hud || parsed;
  if (!imported || typeof imported != "object" || !imported.widgets || typeof imported.widgets != "object") throw new Error("Invalid HUD file");
  let hud = cloneDefaultHud();
  return typeof imported.enabled == "boolean" && (hud.enabled = imported.enabled), typeof imported.showDefaultScoreboard == "boolean" && (hud.showDefaultScoreboard = imported.showDefaultScoreboard), typeof imported.snapping == "boolean" && (hud.snapping = imported.snapping), imported.systemMetrics && typeof imported.systemMetrics == "object" && (hud.systemMetrics = { ...hud.systemMetrics, ...imported.systemMetrics }), Object.keys(HUD_WIDGET_DEFINITIONS).forEach((id) => {
    let source = imported.widgets[id];
    if (!source || typeof source != "object") return;
    let target2 = hud.widgets[id];
    hud.widgets[id] = {
      ...target2,
      ...source,
      options: source.options && typeof source.options == "object" ? { ...target2.options, ...source.options } : target2.options
    };
  }), hud;
}
function updateHudWidgets(hud, widgetIds, patchOrFactory) {
  let widgets = { ...hud.widgets };
  return widgetIds.forEach((id) => {
    let patch = typeof patchOrFactory == "function" ? patchOrFactory(widgets[id], id) : patchOrFactory;
    widgets[id] = { ...widgets[id], ...patch };
  }), { ...hud, widgets };
}

// plugins-src/hud/hudStore.js
function createHudStore(initial = {}) {
  let values = { ...initial }, listeners3 = /* @__PURE__ */ new Map(), notify = (key) => listeners3.get(key)?.forEach((listener) => listener());
  return {
    get: (key) => values[key],
    set(key, value) {
      Object.is(values[key], value) || (values[key] = value, notify(key));
    },
    patch(patch) {
      let changed = [];
      for (let key in patch)
        Object.is(values[key], patch[key]) || (values[key] = patch[key], changed.push(key));
      changed.forEach(notify);
    },
    subscribe(key, listener) {
      let set = listeners3.get(key);
      return set || listeners3.set(key, set = /* @__PURE__ */ new Set()), set.add(listener), () => set.delete(listener);
    }
  };
}
function useHudValue(store, key) {
  let subscribe = useCallback((listener) => store.subscribe(key, listener), [store, key]), getSnapshot = useCallback(() => store.get(key), [store, key]);
  return useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
}

// plugins-src/hud/useHudTelemetry.js
var TELEMETRY_INTERVAL_MS = 500, SYSTEM_INTERVAL_MS = 2e3, NETWORK_INTERVAL_MS = 2e3, GPU_SAMPLE_SECONDS = 5, DEFAULT_TEAM_COLORS = {
  red: { colors: ["#E56E56"], text: "#FFFFFF", angle: 0 },
  blue: { colors: ["#5689E5"], text: "#FFFFFF", angle: 0 }
}, INITIAL_VALUES = {
  fps: null,
  inputLag: null,
  renderTime: null,
  jitter: null,
  transportPing: null,
  packetLoss: null,
  choke: null,
  latency: null,
  isHost: !1,
  playerName: null,
  playerAvatar: null,
  playerPing: null,
  matchRed: 0,
  matchBlue: 0,
  matchTime: 0,
  possessionRed: 0,
  possessionBlue: 0,
  map: "--",
  teamColors: DEFAULT_TEAM_COLORS,
  cpu: null,
  gpu: null,
  memory: null,
  processMemory: null,
  vram: null,
  temperature: null,
  battery: null
}, round = (value, digits = 0) => {
  if (!Number.isFinite(value)) return null;
  let factor = 10 ** digits;
  return Math.round(value * factor) / factor;
};
function standardDeviation(values) {
  if (values.length < 2) return null;
  let sum = 0;
  for (let value of values) sum += value;
  let average = sum / values.length, variance = 0;
  for (let value of values) variance += (value - average) ** 2;
  return Math.sqrt(variance / values.length);
}
function colorToHex(value, fallback) {
  return Number.isFinite(value) ? `#${value.toString(16).padStart(6, "0").slice(-6).toUpperCase()}` : fallback;
}
function readTeamPalette(teamColors, fallback) {
  let colors = (teamColors?.inner ?? teamColors?.colors ?? (Array.isArray(teamColors) ? teamColors : [])).filter(Number.isFinite).map((value) => colorToHex(value, fallback));
  return {
    colors: colors.length ? colors : [fallback],
    text: colorToHex(teamColors?.text, "#FFFFFF"),
    angle: Number.isFinite(teamColors?.angle) ? teamColors.angle : 0
  };
}
var paletteKey = (palette) => `${palette.colors.join(",")}|${palette.text}|${palette.angle}`, callMetric = (renderer, name) => {
  try {
    let value = renderer?.[name]?.();
    return Number.isFinite(value) ? value : null;
  } catch {
    return null;
  }
};
function useHudTelemetry(roomRef, latency, enabled, systemEnabled) {
  let [store] = useState(() => createHudStore(INITIAL_VALUES)), latencyRef = useRef(latency), samplesRef = useRef([]), possessionRef = useRef({ red: 0, blue: 0 }), gameTimeRef = useRef(0), teamColorsKeyRef = useRef(""), cpuRef = useRef(null);
  return useEffect(() => {
    latencyRef.current = latency, store.set("latency", Number.isFinite(latency) ? latency : null);
  }, [latency, store]), useEffect(() => {
    if (!enabled) return;
    let tick = () => {
      let room = roomRef.current, gameState = room?.gameState, elapsed = gameState?.timeElapsed || 0;
      elapsed < gameTimeRef.current && (possessionRef.current = { red: 0, blue: 0 }), gameTimeRef.current = elapsed;
      let latencySample = latencyRef.current;
      if (Number.isFinite(latencySample)) {
        let samples2 = samplesRef.current;
        samples2.push(latencySample), samples2.length > 30 && samples2.shift();
      }
      let ball = gameState?.physicsState?.discs?.[0];
      if (ball) {
        let nearestTeam = 0, nearestDistance = 1 / 0;
        for (let candidate of gameState.players || room.players || []) {
          let teamId = candidate.team?.id;
          if (!candidate.disc || !teamId) continue;
          let distance = Math.hypot(candidate.disc.pos.x - ball.pos.x, candidate.disc.pos.y - ball.pos.y);
          distance < nearestDistance && (nearestDistance = distance, nearestTeam = teamId);
        }
        nearestTeam && nearestDistance <= (ball.radius || 10) + 22 && (nearestTeam === 1 && possessionRef.current.red++, nearestTeam === 2 && possessionRef.current.blue++);
      }
      let possession = possessionRef.current, possessionTotal = possession.red + possession.blue, current = room?.currentPlayer, renderer = room?.renderer, patch = {
        fps: round(callMetric(renderer, "fps")),
        inputLag: round(callMetric(renderer, "inputLag"), 1),
        renderTime: round(callMetric(renderer, "renderTime"), 2),
        jitter: round(standardDeviation(samplesRef.current), 1),
        playerName: current?.name ?? null,
        playerAvatar: current && (current.avatar || current.avatarNumber) || null,
        playerPing: Number.isFinite(current?.ping) ? current.ping : null,
        isHost: !!room?.isHost,
        map: gameState?.stadium?.name || room?.stadium?.name || store.get("map")
      };
      gameState && (patch.matchRed = gameState.redScore, patch.matchBlue = gameState.blueScore, patch.matchTime = Math.max(0, Math.floor(gameState.timeElapsed || 0))), possessionTotal && (patch.possessionRed = Math.round(possession.red * 100 / possessionTotal), patch.possessionBlue = Math.round(possession.blue * 100 / possessionTotal));
      let colors = room?.state?.teamColors || room?.teamColors, red = readTeamPalette(colors?.[1], "#E56E56"), blue = readTeamPalette(colors?.[2], "#5689E5"), key = `${paletteKey(red)}/${paletteKey(blue)}`;
      key !== teamColorsKeyRef.current && (teamColorsKeyRef.current = key, patch.teamColors = { red, blue }), store.patch(patch);
    };
    tick();
    let interval = setInterval(tick, TELEMETRY_INTERVAL_MS);
    return () => clearInterval(interval);
  }, [enabled, roomRef, store]), useEffect(() => {
    if (!enabled || !systemEnabled) return;
    let cancelled = !1, battery, sumTimes = (cpus) => {
      let idle = 0, total = 0;
      for (let cpu of cpus) {
        for (let key in cpu.times) total += cpu.times[key];
        idle += cpu.times.idle;
      }
      return { idle, total };
    }, readSystem = () => {
      try {
        let os = window.require?.("os");
        if (!os) return;
        let current = sumTimes(os.cpus()), cpu = null;
        if (cpuRef.current) {
          let total = current.total - cpuRef.current.total, idle = current.idle - cpuRef.current.idle;
          total > 0 && (cpu = Math.max(0, Math.min(100, 100 * (1 - idle / total))));
        }
        cpuRef.current = current;
        let memory = 100 * (1 - os.freemem() / os.totalmem()), processMemory = window.process?.memoryUsage ? window.process.memoryUsage().rss / 1048576 : null;
        cancelled || store.patch({ cpu: round(cpu), memory: round(memory), processMemory: round(processMemory) });
      } catch {
      }
    }, updateBattery = () => store.set("battery", battery ? round(battery.level * 100) : null);
    navigator.getBattery?.().then((value) => {
      cancelled || (battery = value, updateBattery(), battery.addEventListener("levelchange", updateBattery));
    }).catch(() => {
    }), readSystem();
    let interval = setInterval(readSystem, SYSTEM_INTERVAL_MS);
    return () => {
      cancelled = !0, clearInterval(interval), battery?.removeEventListener("levelchange", updateBattery);
    };
  }, [enabled, systemEnabled, store]), useEffect(() => {
    if (!enabled || !systemEnabled || window.process?.platform !== "win32" || !window.require) return;
    let script = [
      "try{(Get-Process -Id $PID).PriorityClass='Idle'}catch{}",
      "while($true){",
      "$g=(Get-Counter '\\GPU Engine(*)\\Utilization Percentage' -ErrorAction SilentlyContinue).CounterSamples|Measure-Object CookedValue -Sum;",
      "$v=(Get-Counter '\\GPU Adapter Memory(*)\\Dedicated Usage' -ErrorAction SilentlyContinue).CounterSamples|Measure-Object CookedValue -Sum;",
      "$t=Get-CimInstance -Namespace root/wmi -Class MSAcpi_ThermalZoneTemperature -ErrorAction SilentlyContinue|Select-Object -First 1;",
      "[Console]::Out.WriteLine(([pscustomobject]@{gpu=[math]::Min(100,[double]$g.Sum);vram=[double]$v.Sum/1MB;temperature=if($t){($t.CurrentTemperature/10)-273.15}else{$null}}|ConvertTo-Json -Compress));",
      `Start-Sleep -Seconds ${GPU_SAMPLE_SECONDS}`,
      "}"
    ].join(""), child3, buffer2 = "";
    try {
      child3 = window.require("child_process").spawn("powershell.exe", ["-NoProfile", "-NonInteractive", "-Command", script], { windowsHide: !0, stdio: ["ignore", "pipe", "ignore"] }), child3.stdout.setEncoding("utf8"), child3.stdout.on("data", (chunk) => {
        buffer2 += chunk;
        let newline;
        for (; (newline = buffer2.indexOf(`
`)) >= 0; ) {
          let line = buffer2.slice(0, newline).trim();
          if (buffer2 = buffer2.slice(newline + 1), !!line)
            try {
              let result = JSON.parse(line);
              store.patch({ gpu: round(result.gpu), vram: round(result.vram), temperature: round(result.temperature) });
            } catch {
            }
        }
      }), child3.on("error", () => {
      });
    } catch {
    }
    return () => {
      try {
        child3?.kill();
      } catch {
      }
    };
  }, [enabled, systemEnabled, store]), useEffect(() => {
    if (!enabled || !window.getHaxNetworkStats) return;
    let cancelled = !1, readNetwork = async () => {
      try {
        let network = await window.getHaxNetworkStats();
        cancelled || store.patch({ transportPing: round(network.transportRtt), packetLoss: round(network.packetLoss, 1), choke: round(network.choke, 1) });
      } catch {
      }
    };
    readNetwork();
    let interval = setInterval(readNetwork, NETWORK_INTERVAL_MS);
    return () => {
      cancelled = !0, clearInterval(interval);
    };
  }, [enabled, store]), store;
}

// plugins-src/hud/musicProviders.js
var LAST_FM_ENDPOINT = "https://ws.audioscrobbler.com/2.0/", LIBRE_FM_ENDPOINT = "https://libre.fm/2.0/", LIBRE_FM_API_KEY = "0".repeat(32), LISTENBRAINZ_ENDPOINT = "https://api.listenbrainz.org/1/user/";
function text(value) {
  return typeof value == "string" ? value.trim() : value && typeof value["#text"] == "string" ? value["#text"].trim() : "";
}
function largestImage(images) {
  return Array.isArray(images) && [...images].reverse().map((image) => text(image)).find(Boolean) || "";
}
function buildLastFmRecentTracksUrl(username, apiKey, endpoint = LAST_FM_ENDPOINT) {
  let params = new URLSearchParams({
    method: "user.getrecenttracks",
    user: String(username || "").trim(),
    api_key: String(apiKey || "").trim(),
    format: "json",
    limit: "1",
    extended: "1"
  });
  return `${endpoint}?${params}`;
}
function buildLibreFmRecentTracksUrl(username) {
  return buildLastFmRecentTracksUrl(username, LIBRE_FM_API_KEY, LIBRE_FM_ENDPOINT);
}
var LAST_FM_ERRORS = {
  6: "Last.fm user not found",
  10: "Invalid Last.fm API key",
  17: "Last.fm profile is private",
  26: "Last.fm API key suspended",
  29: "Last.fm rate limit, retrying",
  33: "Last.fm Pro required for this key"
}, LIBRE_FM_ERRORS = { 6: "Libre.fm user not found", 7: "Libre.fm user not found", 29: "Libre.fm rate limit, retrying" }, LastFmError = class extends Error {
  constructor(code, message, service = "lastfm") {
    let known = service === "librefm" ? LIBRE_FM_ERRORS[code] : LAST_FM_ERRORS[code];
    super(known || message || `${service === "librefm" ? "Libre.fm" : "Last.fm"} rejected the request`), this.name = "LastFmError", this.code = code, this.detail = message;
  }
};
function normalizeLastFmResponse(result, service = "lastfm") {
  if (result?.error) {
    let error = result.error;
    throw typeof error == "object" ? new LastFmError(Number(error.code), error["#text"], service) : new LastFmError(Number(error), result.message, service);
  }
  let rawTracks = result?.recenttracks?.track, track = Array.isArray(rawTracks) ? rawTracks[0] : rawTracks;
  if (!track) return null;
  let artist = text(track.artist?.name || track.artist), title = text(track.name);
  return !artist && !title ? null : {
    artist: artist || "Unknown artist",
    title: title || "Unknown track",
    album: text(track.album),
    artwork: largestImage(track.image),
    url: text(track.url),
    nowPlaying: String(track["@attr"]?.nowplaying || "").toLowerCase() === "true",
    playedAt: Number(track.date?.uts) ? Number(track.date.uts) * 1e3 : null
  };
}
var ListenBrainzError = class extends Error {
  constructor(message, detail) {
    super(message), this.name = "ListenBrainzError", this.detail = detail;
  }
};
async function listenBrainzGet(path, signal) {
  let response = await fetch(`${LISTENBRAINZ_ENDPOINT}${path}`, { signal }), body = await response.json().catch(() => null);
  if (response.ok && body) return body.payload;
  throw response.status === 404 ? new ListenBrainzError("ListenBrainz user not found", body?.error) : response.status === 429 ? new ListenBrainzError("ListenBrainz rate limit, retrying", body?.error) : new ListenBrainzError("ListenBrainz unavailable", body?.error || `HTTP ${response.status}`);
}
function normalizeListenBrainzListen(listen, nowPlaying) {
  let metadata = listen?.track_metadata;
  if (!metadata || !metadata.artist_name && !metadata.track_name) return null;
  let info = metadata.additional_info || {}, releaseMbid = metadata.mbid_mapping?.caa_release_mbid;
  return {
    artist: metadata.artist_name || "Unknown artist",
    title: metadata.track_name || "Unknown track",
    album: metadata.release_name || "",
    artwork: releaseMbid ? `https://coverartarchive.org/release/${releaseMbid}/front-250` : "",
    url: info.origin_url || "",
    nowPlaying,
    playedAt: listen.listened_at ? listen.listened_at * 1e3 : null
  };
}
async function fetchListenBrainzTrack(username, { includeLastPlayed = !0, signal } = {}) {
  let user = encodeURIComponent(String(username || "").trim()), playing = await listenBrainzGet(`${user}/playing-now`, signal), current = normalizeListenBrainzListen(playing?.listens?.[0], !0);
  if (current || !includeLastPlayed) return current;
  let recent = await listenBrainzGet(`${user}/listens?count=1`, signal);
  return normalizeListenBrainzListen(recent?.listens?.[0], !1);
}
var artworkCache = /* @__PURE__ */ new Map(), normalizeName = (value) => String(value || "").toLowerCase().normalize("NFKD").replace(new RegExp("\\p{M}", "gu"), "").replace(/[^\p{L}\p{N}]+/gu, " ").trim();
async function lookupArtwork(artist, title, signal) {
  let key = `${normalizeName(artist)}|${normalizeName(title)}`;
  if (artworkCache.has(key)) return artworkCache.get(key);
  let params = new URLSearchParams({ term: `${artist} ${title}`, entity: "song", limit: "5" }), response = await fetch(`https://itunes.apple.com/search?${params}`, { signal });
  if (!response.ok) return null;
  let results = (await response.json().catch(() => null))?.results || [], wantedArtist = normalizeName(artist), match = results.find((result) => normalizeName(result.artistName) === wantedArtist && normalizeName(result.trackName) === normalizeName(title)) || results.find((result) => normalizeName(result.artistName) === wantedArtist) || null, found = match?.artworkUrl100 ? { artwork: match.artworkUrl100.replace(/\/\d+x\d+bb\./, "/300x300bb."), album: match.collectionName || "" } : null;
  return artworkCache.set(key, found), found;
}
async function withArtwork(track, signal) {
  if (!track || track.artwork || track.artist === "Unknown artist") return track;
  try {
    let found = await lookupArtwork(track.artist, track.title, signal);
    return found ? { ...track, artwork: found.artwork, album: track.album || found.album } : track;
  } catch (error) {
    if (error?.name === "AbortError") throw error;
    return track;
  }
}

// plugins-src/hud/spotify.js
var SPOTIFY_REDIRECT_URI = "http://127.0.0.1:43821/callback", SCOPES = "user-read-currently-playing user-read-recently-played";
var SpotifyError = class extends Error {
  constructor(message, { status, needsReconnect = !1, detail } = {}) {
    super(message), this.name = "SpotifyError", this.status = status, this.needsReconnect = needsReconnect, this.detail = detail;
  }
};
function nodeRequire() {
  for (let scope of typeof window > "u" ? [] : [window, window.parent, window.top])
    try {
      if (typeof scope?.require == "function") return scope.require;
    } catch {
    }
  return null;
}
function openExternal(url) {
  for (let scope of typeof window > "u" ? [] : [window, window.parent, window.top])
    try {
      if (scope?.nw?.Shell?.openExternal) {
        scope.nw.Shell.openExternal(url);
        return;
      }
    } catch {
    }
  window.open(url, "_blank", "noopener");
}
var base64Url = (bytes) => btoa(String.fromCharCode(...bytes)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
async function createPkcePair() {
  let verifier = base64Url(crypto.getRandomValues(new Uint8Array(64))), digest = new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier)));
  return { verifier, challenge: base64Url(digest) };
}
function buildSpotifyAuthorizeUrl(clientId, challenge, state) {
  return `https://accounts.spotify.com/authorize?${new URLSearchParams({
    client_id: clientId,
    response_type: "code",
    redirect_uri: SPOTIFY_REDIRECT_URI,
    code_challenge_method: "S256",
    code_challenge: challenge,
    scope: SCOPES,
    state
  })}`;
}
var CALLBACK_PAGE = (title, text2) => `<!doctype html><meta charset="utf-8"><title>${title}</title>
<body style="font-family:sans-serif;background:#121212;color:#fff;display:grid;place-items:center;height:100vh;margin:0">
<div style="text-align:center"><h2 style="color:#1ed760">${title}</h2><p>${text2}</p></div></body>`;
function waitForAuthorizationCode(expectedState) {
  let require2 = nodeRequire();
  if (!require2) return Promise.reject(new SpotifyError("Spotify sign-in needs the desktop app"));
  let http = require2("http");
  return new Promise((resolve, reject) => {
    let settled = !1, server = http.createServer((request2, response) => {
      let url = new URL(request2.url, SPOTIFY_REDIRECT_URI);
      if (url.pathname !== "/callback") {
        response.writeHead(404), response.end();
        return;
      }
      let error = url.searchParams.get("error"), code = url.searchParams.get("code"), ok = !error && code && url.searchParams.get("state") === expectedState;
      response.writeHead(ok ? 200 : 400, { "Content-Type": "text/html; charset=utf-8", Connection: "close" }), response.end(ok ? CALLBACK_PAGE("Spotify connected", "You can close this tab and go back to the game.") : CALLBACK_PAGE("Spotify sign-in failed", error === "access_denied" ? "Access was denied." : "Please try again from the HUD editor.")), finish(ok ? null : new SpotifyError(error === "access_denied" ? "Spotify access denied" : "Spotify sign-in failed", { detail: error }), code);
    }), timer = setTimeout(() => finish(new SpotifyError("Spotify sign-in timed out")), 18e4);
    function finish(error, code) {
      settled || (settled = !0, clearTimeout(timer), server.close(), server.closeAllConnections?.(), error ? reject(error) : resolve(code));
    }
    server.on("error", (error) => finish(new SpotifyError(error.code === "EADDRINUSE" ? "Port 43821 is busy" : "Could not start Spotify sign-in", { detail: error.message }))), server.listen(43821, "127.0.0.1");
  });
}
async function tokenRequest(params) {
  let response = await fetch("https://accounts.spotify.com/api/token", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(params)
  }), body = await response.json().catch(() => null);
  if (!response.ok || !body?.access_token) {
    let invalidGrant = body?.error === "invalid_grant";
    throw new SpotifyError(invalidGrant ? "Spotify session expired, reconnect" : "Spotify sign-in failed", { status: response.status, needsReconnect: invalidGrant, detail: body?.error_description || body?.error });
  }
  return {
    accessToken: body.access_token,
    refreshToken: body.refresh_token || params.refresh_token,
    expiresAt: Date.now() + (Number(body.expires_in) || 3600) * 1e3
  };
}
async function connectSpotify(clientId) {
  let id = String(clientId || "").trim();
  if (!/^[0-9a-f]{32}$/i.test(id)) throw new SpotifyError("Enter a valid Spotify Client ID");
  let { verifier, challenge } = await createPkcePair(), state = base64Url(crypto.getRandomValues(new Uint8Array(16))), codePromise = waitForAuthorizationCode(state);
  openExternal(buildSpotifyAuthorizeUrl(id, challenge, state));
  let code = await codePromise;
  return tokenRequest({ grant_type: "authorization_code", code, redirect_uri: SPOTIFY_REDIRECT_URI, client_id: id, code_verifier: verifier });
}
function refreshSpotifyToken(clientId, refreshToken) {
  return tokenRequest({ grant_type: "refresh_token", refresh_token: refreshToken, client_id: String(clientId || "").trim() });
}
function normalizeSpotifyItem(item, { nowPlaying, playedAt = null }) {
  if (!item) return null;
  let isEpisode = item.type === "episode", images = isEpisode ? item.images || item.show?.images : item.album?.images;
  return {
    artist: isEpisode ? item.show?.name || "Podcast" : (item.artists || []).map((artist) => artist.name).filter(Boolean).join(", ") || "Unknown artist",
    title: item.name || "Unknown track",
    album: isEpisode ? "" : item.album?.name || "",
    artwork: images?.[0]?.url || "",
    url: item.external_urls?.spotify || "",
    nowPlaying,
    playedAt
  };
}
function normalizeSpotifyCurrentlyPlaying(body) {
  return body?.item ? normalizeSpotifyItem(body.item, { nowPlaying: !!body.is_playing }) : null;
}
function normalizeSpotifyRecentlyPlayed(body) {
  let entry = body?.items?.[0];
  return entry ? normalizeSpotifyItem(entry.track, { nowPlaying: !1, playedAt: Date.parse(entry.played_at) || null }) : null;
}
function spotifyForbiddenMessage(detail = "") {
  let text2 = String(detail).toLowerCase();
  return text2.includes("premium") ? "Spotify Web API needs Premium" : text2.includes("registered") ? "Add your account in the app's User Management" : detail ? `Spotify denied access: ${detail}` : "Spotify denied access to this account";
}
async function spotifyGet(path, accessToken, signal) {
  let response = await fetch(`https://api.spotify.com/v1${path}`, { headers: { Authorization: `Bearer ${accessToken}` }, signal });
  if (response.status === 204) return null;
  let body = await response.json().catch(() => null);
  if (response.ok) return body;
  let detail = body?.error?.message;
  throw response.status === 401 ? new SpotifyError("Spotify session expired, reconnect", { status: 401, needsReconnect: !0, detail }) : response.status === 403 ? new SpotifyError(spotifyForbiddenMessage(detail), { status: 403, detail }) : response.status === 429 ? new SpotifyError("Spotify rate limit, retrying", { status: 429, detail }) : new SpotifyError("Spotify unavailable", { status: response.status, detail });
}
async function fetchSpotifyTrack(accessToken, { includeLastPlayed = !0, signal } = {}) {
  let current = normalizeSpotifyCurrentlyPlaying(await spotifyGet("/me/player/currently-playing?additional_types=episode", accessToken, signal));
  return current?.nowPlaying || !includeLastPlayed ? current : current || normalizeSpotifyRecentlyPlayed(await spotifyGet("/me/player/recently-played?limit=1", accessToken, signal));
}

// plugins-src/hud/localMedia.js
var SCRIPT = String.raw`
$ErrorActionPreference='SilentlyContinue'
try{(Get-Process -Id $PID).PriorityClass='Idle'}catch{}
[Console]::OutputEncoding=[Text.Encoding]::UTF8
$mgr=$null
try{
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$asTask=[System.WindowsRuntimeSystemExtensions].GetMethods()|?{$_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation${"`"}1'}|select -First 1
function Wait-Op($op,[Type]$t){$task=$asTask.MakeGenericMethod($t).Invoke($null,@($op));[void]$task.Wait(3000);$task.Result}
$TM=[Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager,Windows.Media.Control,ContentType=WindowsRuntime]
$TP=[Windows.Media.Control.GlobalSystemMediaTransportControlsSessionMediaProperties,Windows.Media.Control,ContentType=WindowsRuntime]
$TS=[Windows.Storage.Streams.IRandomAccessStreamWithContentType,Windows.Storage.Streams,ContentType=WindowsRuntime]
$asRead=[System.IO.WindowsRuntimeStreamExtensions].GetMethod("AsStreamForRead",[Type[]]@([Windows.Storage.Streams.IInputStream,Windows.Storage.Streams,ContentType=WindowsRuntime]))
$mgr=Wait-Op ($TM::RequestAsync()) $TM
}catch{}
$lastKeys=@{}
while($true){
$list=New-Object System.Collections.ArrayList
if($mgr){try{
foreach($ses in @($mgr.GetSessions())){try{
$p=Wait-Op ($ses.TryGetMediaPropertiesAsync()) $TP
if(-not $p -or -not ($p.Title -or $p.Artist)){continue}
$app=[string]$ses.SourceAppUserModelId
$o=@{source='smtc';app=$app;artist=[string]$p.Artist;title=[string]$p.Title;album=[string]$p.AlbumTitle;playing=($ses.GetPlaybackInfo().PlaybackStatus -eq 4)}
$key="$($p.Artist)|$($p.Title)"
if($lastKeys[$app] -ne $key){$lastKeys[$app]=$key;$art=''
try{if($p.Thumbnail){$st=Wait-Op ($p.Thumbnail.OpenReadAsync()) $TS
if($st){$ns=$asRead.Invoke($null,@($st));$ms=New-Object IO.MemoryStream;$ns.CopyTo($ms);if($ms.Length -gt 0 -and $ms.Length -lt 1500000){$art="data:image/jpeg;base64,"+[Convert]::ToBase64String($ms.ToArray())};$ns.Dispose()}}}catch{}
$o.artwork=$art}
[void]$list.Add($o)
}catch{}}}catch{}}
if(-not ($list|?{$_.app -match 'spotify'})){
$w=Get-Process Spotify|?{$_.MainWindowTitle -match ' - '}|select -First 1
if($w){$parts=$w.MainWindowTitle -split ' - ',2;[void]$list.Add(@{source='window';app='Spotify.exe';artist=$parts[0];title=$parts[1];album='';playing=$true})}
}
try{[Console]::Out.WriteLine((ConvertTo-Json -InputObject @{sessions=@($list)} -Compress -Depth 4));[Console]::Out.Flush()}catch{exit}
Start-Sleep -Seconds ${2}
}
`;
function nodeRequire2() {
  for (let scope of typeof window > "u" ? [] : [window, window.parent, window.top])
    try {
      if (typeof scope?.require == "function") return scope.require;
    } catch {
    }
  return null;
}
function isLocalMediaSupported() {
  let require2 = nodeRequire2();
  if (!require2) return !1;
  try {
    return require2("process").platform === "win32";
  } catch {
    return !1;
  }
}
var listeners = /* @__PURE__ */ new Set(), child = null, latest, artworkByApp = /* @__PURE__ */ new Map();
function trackFromSession(session) {
  if (!session || !session.title && !session.artist) return null;
  let app = String(session.app || ""), key = `${session.artist}|${session.title}`;
  typeof session.artwork == "string" && artworkByApp.set(app, { key, url: session.artwork });
  let art = artworkByApp.get(app);
  return {
    app,
    artist: session.artist || "Unknown artist",
    title: session.title || "Unknown track",
    album: session.album || "",
    artwork: art?.key === key ? art.url : "",
    url: "",
    nowPlaying: !!session.playing,
    paused: !session.playing,
    playedAt: null
  };
}
var BROWSER_APP = /chrome|msedge|firefox|opera|brave|vivaldi|arc/i, YOUTUBE_MUSIC_APP = /youtube|ytmusic|pear|music\.youtube/i;
function pickLocalTrack(tracks, filter = "any") {
  let candidates = tracks;
  if (filter === "youtube") {
    let dedicated = tracks.filter((track) => YOUTUBE_MUSIC_APP.test(track.app));
    candidates = dedicated.length ? dedicated : tracks.filter((track) => BROWSER_APP.test(track.app));
  }
  return candidates.find((track) => track.nowPlaying) || candidates[0] || null;
}
function emit(value) {
  latest = value;
  for (let listener of listeners) listener(value);
}
function start() {
  let require2 = nodeRequire2();
  if (!require2) {
    emit({ error: "Local music needs the desktop app" });
    return;
  }
  let buffer2 = "";
  try {
    let encoded = require2("buffer").Buffer.from(SCRIPT, "utf16le").toString("base64");
    child = require2("child_process").spawn("powershell.exe", ["-NoProfile", "-NonInteractive", "-EncodedCommand", encoded], { windowsHide: !0, stdio: ["ignore", "pipe", "ignore"] });
  } catch {
    child = null, emit({ error: "Could not read local music" });
    return;
  }
  let process2 = child;
  process2.stdout.setEncoding("utf8"), process2.stdout.on("data", (chunk) => {
    buffer2 += chunk;
    let newline;
    for (; (newline = buffer2.indexOf(`
`)) >= 0; ) {
      let line = buffer2.slice(0, newline).trim();
      if (buffer2 = buffer2.slice(newline + 1), !!line)
        try {
          emit({ tracks: (JSON.parse(line).sessions || []).map(trackFromSession).filter(Boolean) });
        } catch {
        }
    }
  });
  let onExit = () => {
    child === process2 && (child = null, listeners.size && emit({ error: "Local music reader stopped" }));
  };
  process2.on("exit", onExit), process2.on("error", onExit);
}
function stop() {
  let process2 = child;
  child = null, latest = void 0, artworkByApp.clear();
  try {
    process2?.kill();
  } catch {
  }
}
function subscribeLocalMedia(listener) {
  return listeners.add(listener), child ? latest !== void 0 && listener(latest) : start(), () => {
    listeners.delete(listener), listeners.size || stop();
  };
}
typeof window < "u" && window.addEventListener("beforeunload", stop);

// plugins-src/hud/useMusicNowPlaying.js
var SETUP_MESSAGES = {
  local: "Nothing playing",
  youtube: "Play YouTube Music",
  listenbrainz: "Enter ListenBrainz user",
  librefm: "Enter Libre.fm user",
  lastfm: "Connect Last.fm",
  spotify: "Connect Spotify"
}, PROVIDER_NAMES = { listenbrainz: "ListenBrainz", librefm: "Libre.fm", lastfm: "Last.fm", spotify: "Spotify" }, PROVIDERS = Object.keys(SETUP_MESSAGES), LOCAL_PROVIDERS = /* @__PURE__ */ new Set(["local", "youtube"]);
function isLocalMusicProvider(provider) {
  return LOCAL_PROVIDERS.has(provider);
}
function musicProvider(options) {
  return PROVIDERS.includes(options?.provider) ? options.provider : "local";
}
async function loadScrobblerTrack(url, service, signal) {
  let response = await fetch(url, { signal }), body = await response.json().catch(() => null);
  if (!body) throw new Error(`${PROVIDER_NAMES[service]} returned ${response.status}`);
  return normalizeLastFmResponse(body, service);
}
function errorMessage(error, provider) {
  return ["LastFmError", "SpotifyError", "ListenBrainzError"].includes(error?.name) ? error.message : `${PROVIDER_NAMES[provider]} unavailable`;
}
function useMusicNowPlaying(options = {}, enabled = !1, onOptionsChange) {
  let provider = musicProvider(options), [state, setState] = useState({ status: "setup", track: null, message: SETUP_MESSAGES[provider] }), username = String(options.lastFmUsername || "").trim(), listenBrainzUsername = String(options.listenBrainzUsername || "").trim(), libreFmUsername = String(options.libreFmUsername || "").trim(), apiKey = String(options.lastFmApiKey || "").trim(), spotifyClientId = String(options.spotifyClientId || "").trim(), spotifyRefreshToken = String(options.spotifyRefreshToken || "").trim(), includeLastPlayed = options.showLastPlayed !== !1, refreshSeconds = Math.min(120, Math.max(10, Number(options.refreshSeconds) || 15)), onOptionsChangeRef = useRef(onOptionsChange);
  onOptionsChangeRef.current = onOptionsChange;
  let spotifyTokenRef = useRef(null);
  return useEffect(() => {
    if (!(!enabled || !LOCAL_PROVIDERS.has(provider))) {
      if (!isLocalMediaSupported()) {
        setState({ status: "error", track: null, message: "Reading this PC needs Windows" });
        return;
      }
      return subscribeLocalMedia(({ tracks, error }) => {
        let track = error ? null : pickLocalTrack(tracks, provider === "youtube" ? "youtube" : "any");
        setState(error ? { status: "error", track: null, message: error } : track ? { status: track.nowPlaying ? "playing" : "idle", track, message: track.nowPlaying ? "Now playing" : "Paused" } : { status: "idle", track: null, message: SETUP_MESSAGES[provider] });
      });
    }
  }, [enabled, provider]), useEffect(() => {
    if (!enabled || LOCAL_PROVIDERS.has(provider)) return;
    if (!{
      spotify: spotifyClientId && spotifyRefreshToken,
      listenbrainz: listenBrainzUsername,
      librefm: libreFmUsername,
      lastfm: username && apiKey
    }[provider]) {
      setState({ status: "setup", track: null, message: SETUP_MESSAGES[provider] });
      return;
    }
    let controller, stopped = !1, interval, spotifyAccessToken = async () => {
      let cached = spotifyTokenRef.current;
      if (cached?.refreshToken === spotifyRefreshToken && cached.expiresAt - 6e4 > Date.now()) return cached.accessToken;
      let tokens = await refreshSpotifyToken(spotifyClientId, spotifyRefreshToken);
      return spotifyTokenRef.current = tokens, tokens.refreshToken && tokens.refreshToken !== spotifyRefreshToken && (spotifyTokenRef.current = { ...tokens }, onOptionsChangeRef.current?.({ spotifyRefreshToken: tokens.refreshToken })), tokens.accessToken;
    }, load = async () => {
      if (!stopped) {
        controller?.abort(), controller = new AbortController(), setState((current) => current.track ? current : { status: "loading", track: null, message: "Loading music" });
        try {
          let signal = controller.signal, track;
          if (provider === "spotify" ? track = await fetchSpotifyTrack(await spotifyAccessToken(), { includeLastPlayed, signal }) : provider === "listenbrainz" ? track = await fetchListenBrainzTrack(listenBrainzUsername, { includeLastPlayed, signal }) : provider === "librefm" ? track = await loadScrobblerTrack(buildLibreFmRecentTracksUrl(libreFmUsername), "librefm", signal) : track = await loadScrobblerTrack(buildLastFmRecentTracksUrl(username, apiKey), "lastfm", signal), provider !== "spotify" && (track = await withArtwork(track, signal)), stopped) return;
          setState(track ? { status: track.nowPlaying ? "playing" : "idle", track, message: track.nowPlaying ? "Now playing" : "Last played" } : { status: "idle", track: null, message: provider === "spotify" ? "Nothing playing" : "No recent tracks" });
        } catch (error) {
          if (error?.name === "AbortError" || stopped) return;
          (error?.detail || error?.code) && console.warn(`[Music HUD] ${provider} error:`, error.code ?? error.status ?? "", error.detail ?? error.message), error?.needsReconnect && (spotifyTokenRef.current = null, stopped = !0, clearInterval(interval)), setState((current) => ({ status: "error", track: current.track, message: errorMessage(error, provider) }));
        }
      }
    };
    return load(), interval = setInterval(load, refreshSeconds * 1e3), () => {
      stopped = !0, clearInterval(interval), controller?.abort();
    };
  }, [apiKey, enabled, includeLastPlayed, libreFmUsername, listenBrainzUsername, provider, refreshSeconds, spotifyClientId, spotifyRefreshToken, username]), state;
}

// plugins-src/hud/HudElementPicker.jsx
var WIDGET_IDS = Object.keys(HUD_WIDGET_DEFINITIONS), Stat = ({ label, value }) => /* @__PURE__ */ jsxs("span", { className: "hud-picker-sample__stat", children: [
  /* @__PURE__ */ jsx("small", { children: label }),
  /* @__PURE__ */ jsx("b", { children: value })
] }), samples = null, getSamples = () => samples ??= {
  keystrokes: /* @__PURE__ */ jsxs("span", { className: "hud-picker-sample__keys", children: [
    /* @__PURE__ */ jsx("i", {}),
    /* @__PURE__ */ jsx("i", { className: "on", children: "W" }),
    /* @__PURE__ */ jsx("i", {}),
    /* @__PURE__ */ jsx("i", { children: "A" }),
    /* @__PURE__ */ jsx("i", { children: "S" }),
    /* @__PURE__ */ jsx("i", { className: "on", children: "D" })
  ] }),
  nick: /* @__PURE__ */ jsx(Stat, { label: "NICK", value: "Player" }),
  avatar: /* @__PURE__ */ jsx("span", { className: "hud-picker-sample__avatar", children: "10" }),
  room: /* @__PURE__ */ jsx(Stat, { label: "ROOM", value: "Futsal 3v3" }),
  map: /* @__PURE__ */ jsx(Stat, { label: "MAP", value: "Classic" }),
  teamColors: /* @__PURE__ */ jsxs("span", { className: "hud-picker-sample__shirts", children: [
    /* @__PURE__ */ jsx("i", { style: { background: "#e56e56" } }),
    /* @__PURE__ */ jsx("i", { style: { background: "#5689e5" } })
  ] }),
  latency: /* @__PURE__ */ jsx(Stat, { label: "PING", value: "32 ms" }),
  network: /* @__PURE__ */ jsx(Stat, { label: "LOSS", value: "0.0%" }),
  extrapolation: /* @__PURE__ */ jsx(Stat, { label: "EXTRAP", value: "50 ms" }),
  handicap: /* @__PURE__ */ jsx(Stat, { label: "HCP", value: "0 ms" }),
  fps: /* @__PURE__ */ jsx(Stat, { label: "FPS", value: "144" }),
  inputLag: /* @__PURE__ */ jsx(Stat, { label: "INPUT", value: "4.2 ms" }),
  render: /* @__PURE__ */ jsx(Stat, { label: "RENDER", value: "1.1 ms" }),
  system: /* @__PURE__ */ jsxs(Fragment2, { children: [
    /* @__PURE__ */ jsx(Stat, { label: "CPU", value: "12%" }),
    /* @__PURE__ */ jsx(Stat, { label: "GPU", value: "31%" })
  ] }),
  match: /* @__PURE__ */ jsxs("span", { className: "hud-picker-sample__score", children: [
    /* @__PURE__ */ jsx("b", { className: "red", children: "2" }),
    /* @__PURE__ */ jsx("small", { children: "02:31" }),
    /* @__PURE__ */ jsx("b", { className: "blue", children: "1" })
  ] }),
  possession: /* @__PURE__ */ jsxs("span", { className: "hud-picker-sample__possession", children: [
    /* @__PURE__ */ jsx("i", { style: { flexGrow: 54 } }),
    /* @__PURE__ */ jsx("i", { style: { flexGrow: 46 } })
  ] }),
  shots: /* @__PURE__ */ jsx(Stat, { label: "SHOTS", value: "3 : 2" }),
  streak: /* @__PURE__ */ jsx(Stat, { label: "STREAK", value: "\xD73" }),
  goalFeed: /* @__PURE__ */ jsx(Stat, { label: "\u26BD 12'", value: "Player" }),
  ballSpeed: /* @__PURE__ */ jsx(Stat, { label: "BALL", value: "720 px/s" }),
  clock: /* @__PURE__ */ jsx(Stat, { label: "\u{1F552}", value: "20:19" }),
  weather: /* @__PURE__ */ jsx(Stat, { label: "\u2600", value: "27\xB0C" }),
  radar: /* @__PURE__ */ jsxs("span", { className: "hud-picker-sample__radar", children: [
    /* @__PURE__ */ jsx("i", { className: "r", style: { left: "28%", top: "40%" } }),
    /* @__PURE__ */ jsx("i", { className: "r", style: { left: "38%", top: "68%" } }),
    /* @__PURE__ */ jsx("i", { className: "b", style: { left: "66%", top: "35%" } }),
    /* @__PURE__ */ jsx("i", { className: "b", style: { left: "72%", top: "62%" } }),
    /* @__PURE__ */ jsx("i", { className: "ball", style: { left: "52%", top: "52%" } })
  ] }),
  shorts: /* @__PURE__ */ jsx("span", { className: "hud-picker-sample__shorts", children: /* @__PURE__ */ jsx("i", { children: "\u25B6" }) }),
  music: /* @__PURE__ */ jsxs("span", { className: "hud-picker-sample__music", children: [
    /* @__PURE__ */ jsx("i", { children: "\u266B" }),
    /* @__PURE__ */ jsxs("span", { children: [
      /* @__PURE__ */ jsx("b", { children: "Track" }),
      /* @__PURE__ */ jsx("small", { children: "Artist" })
    ] })
  ] })
}, SYSTEM_METRICS = { cpu: "CPU", gpu: "GPU", memory: "RAM", processMemory: "App memory", vram: "VRAM", temperature: "Temperature", battery: "Battery" };
function HudSwitch({ on }) {
  return /* @__PURE__ */ jsx("span", { className: `hud-switch${on ? " hud-switch--on" : ""}`, "aria-hidden": "true", children: /* @__PURE__ */ jsx("i", {}) });
}
var normalize = (value) => value.toLowerCase().normalize("NFKD").replace(new RegExp("\\p{M}", "gu"), ""), HudPickerTile = memo(function({ id, active, detailed, selected, onToggle, onEdit }) {
  let definition = HUD_WIDGET_DEFINITIONS[id];
  return /* @__PURE__ */ jsxs("div", { className: `hud-picker-tile${active ? " hud-picker-tile--on" : ""}${selected ? " hud-picker-tile--selected" : ""}`, children: [
    /* @__PURE__ */ jsxs("button", { type: "button", className: "hud-picker-tile__toggle", "aria-pressed": active, title: definition.description, "data-hud-toggle": id, onClick: () => onToggle(id, !active), children: [
      /* @__PURE__ */ jsx("span", { className: "hud-picker-tile__preview", children: /* @__PURE__ */ jsx("span", { className: "hud-picker-sample", children: getSamples()[id] }) }),
      /* @__PURE__ */ jsxs("span", { className: "hud-picker-tile__copy", children: [
        /* @__PURE__ */ jsx("strong", { children: definition.label }),
        detailed && /* @__PURE__ */ jsx("small", { children: definition.description })
      ] }),
      /* @__PURE__ */ jsx(HudSwitch, { on: active })
    ] }),
    onEdit && active && /* @__PURE__ */ jsx("button", { type: "button", className: "hud-picker-tile__edit", title: `Edit ${definition.label}`, "aria-label": `Edit ${definition.label}`, onClick: () => onEdit(id), children: "\u270E" })
  ] });
});
function HudElementPicker({ hud, onToggle, onToggleMany, detailed = !1, selectedIds, onEdit, onSystemMetric }) {
  let [query, setQuery] = useState(""), [filter, setFilter] = useState("all"), isOn = (id) => hud.widgets[id]?.visible === !0, activeCount = WIDGET_IDS.filter(isOn).length, visibleIds = useMemo(() => {
    let words = normalize(query.trim()).split(/\s+/).filter(Boolean);
    return WIDGET_IDS.filter((id) => {
      let definition = HUD_WIDGET_DEFINITIONS[id];
      if (filter === "on" && !hud.widgets[id]?.visible || filter !== "all" && filter !== "on" && definition.category !== filter) return !1;
      let haystack = normalize(`${definition.label} ${definition.description} ${definition.category}`);
      return words.every((word) => haystack.includes(word));
    });
  }, [filter, hud.widgets, query]), groups = HUD_CATEGORIES.map((category) => [category, visibleIds.filter((id) => HUD_WIDGET_DEFINITIONS[id].category === category)]).filter(([, ids]) => ids.length), allVisibleOn = visibleIds.length > 0 && visibleIds.every(isOn), filters = [["all", "All"], ["on", `On \xB7 ${activeCount}`], ...HUD_CATEGORIES.map((category) => [category, category])];
  return /* @__PURE__ */ jsxs("div", { className: `hud-picker${detailed ? " hud-picker--detailed" : ""}`, children: [
    /* @__PURE__ */ jsxs("div", { className: "hud-picker__toolbar", children: [
      /* @__PURE__ */ jsxs("label", { className: "hud-picker__search", children: [
        /* @__PURE__ */ jsx("span", { "aria-hidden": "true", children: "\u2315" }),
        /* @__PURE__ */ jsx("input", { type: "search", value: query, placeholder: "Search elements", onChange: (event) => setQuery(event.target.value), onKeyDown: (event) => {
          event.key === "Escape" && query && (event.stopPropagation(), setQuery(""));
        } })
      ] }),
      /* @__PURE__ */ jsxs("button", { type: "button", className: "hud-picker__bulk", disabled: !visibleIds.length, onClick: () => onToggleMany(visibleIds, !allVisibleOn), children: [
        allVisibleOn ? "Hide" : "Show",
        " ",
        visibleIds.length === WIDGET_IDS.length ? "all" : `${visibleIds.length}`
      ] })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "hud-picker__filters", role: "tablist", children: filters.map(([value, label]) => /* @__PURE__ */ jsx("button", { type: "button", role: "tab", "aria-selected": filter === value, className: filter === value ? "active" : "", onClick: () => setFilter(value), children: label }, value)) }),
    /* @__PURE__ */ jsxs("div", { className: "hud-picker__body", children: [
      groups.map(([category, ids]) => /* @__PURE__ */ jsxs("section", { className: "hud-picker__group", children: [
        /* @__PURE__ */ jsxs("h4", { children: [
          category,
          /* @__PURE__ */ jsxs("span", { children: [
            ids.filter(isOn).length,
            "/",
            ids.length
          ] })
        ] }),
        /* @__PURE__ */ jsx("div", { className: "hud-picker__grid", children: ids.map((id) => /* @__PURE__ */ jsx(HudPickerTile, { id, active: isOn(id), detailed, selected: selectedIds?.includes(id), onToggle, onEdit }, id)) }),
        onSystemMetric && category === "Performance" && ids.includes("system") && isOn("system") && /* @__PURE__ */ jsxs("div", { className: "hud-picker__metrics", children: [
          /* @__PURE__ */ jsx("span", { children: "System shows" }),
          Object.entries(SYSTEM_METRICS).map(([metric, label]) => {
            let enabled = hud.systemMetrics?.[metric] === !0;
            return /* @__PURE__ */ jsx("button", { type: "button", "aria-pressed": enabled, className: enabled ? "active" : "", onClick: () => onSystemMetric(metric, !enabled), children: label }, metric);
          })
        ] })
      ] }, category)),
      !groups.length && /* @__PURE__ */ jsx("p", { className: "hud-picker__empty", children: filter === "on" && !query ? "No elements are on yet." : "No elements match your search." })
    ] })
  ] });
}

// plugins-src/hud/HudControls.jsx
function RangeNumber({ label, value, min, max, step, suffix = "", onChange }) {
  let update = (event) => onChange(Math.min(max, Math.max(min, Number(event.target.value))));
  return /* @__PURE__ */ jsxs("label", { className: "hud-editor-control", children: [
    /* @__PURE__ */ jsx("span", { children: label }),
    /* @__PURE__ */ jsx("input", { type: "range", min, max, step, value, onChange: update }),
    /* @__PURE__ */ jsxs("span", { className: "hud-number", children: [
      /* @__PURE__ */ jsx("input", { type: "number", min, max, step, value, onChange: update }),
      suffix
    ] })
  ] });
}
function OptionToggle({ label, checked, onChange }) {
  return /* @__PURE__ */ jsxs("label", { className: "hud-editor-option", children: [
    /* @__PURE__ */ jsx("span", { children: label }),
    /* @__PURE__ */ jsx("button", { type: "button", className: checked ? "active" : "", "aria-pressed": checked, onClick: () => onChange(!checked), children: checked ? "ON" : "OFF" })
  ] });
}

// plugins-src/hud/HudPlugins.jsx
var KNOWN = {
  autoJoin: { label: "Auto Join", mark: "\u21BB" },
  clips: { label: "Clips & replays", mark: "\u25B6" },
  discordPresence: { label: "Discord Rich Presence", mark: "\u25C9" },
  modifyPlayerPing: { label: "Modify ping", mark: "\u224B" }
}, DEFAULT_MARK = "\u2699", SELF = "hud", humanize = (name) => name.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/^./, (c) => c.toUpperCase()).replace(/ ([A-Z])(?=[a-z])/g, (m) => m.toLowerCase()).replace(/\b(gif|fps|url|id)\b/gi, (w) => w.toUpperCase()), labelOf = (plugin) => KNOWN[plugin.name]?.label ?? humanize(plugin.name), markOf = (plugin) => KNOWN[plugin.name]?.mark ?? DEFAULT_MARK;
function usePlugins(api) {
  let store = useMemo(() => {
    let snapshot = api ? api.list() : [];
    return {
      subscribe: (listener) => api ? api.subscribe(() => {
        snapshot = api.list(), listener();
      }) : () => {
      },
      get: () => snapshot
    };
  }, [api]);
  return useSyncExternalStore(store.subscribe, store.get, store.get);
}
function KeyField({ label, value, onChange }) {
  let [listening, setListening] = useState(!1);
  useEffect(() => {
    if (!listening) return;
    let onKey = (event) => {
      event.preventDefault(), event.stopPropagation(), setListening(!1), event.key !== "Escape" && onChange([event.code]);
    };
    return window.addEventListener("keydown", onKey, !0), () => window.removeEventListener("keydown", onKey, !0);
  }, [listening, onChange]);
  let keys = Array.isArray(value) && value.length ? value.join(" / ") : "None";
  return /* @__PURE__ */ jsxs("label", { className: "hud-editor-option hud-plugin-key", children: [
    /* @__PURE__ */ jsx("span", { children: label }),
    /* @__PURE__ */ jsx("button", { type: "button", className: listening ? "active" : "", onClick: () => setListening((on) => !on), children: listening ? "Press a key\u2026" : keys })
  ] });
}
function VariableControl({ plugin, variable, api }) {
  let label = humanize(variable.name), set = (value2) => api.setVariable(plugin.name, variable.name, value2), { type, range, value } = variable;
  switch (type) {
    case "Boolean":
      return /* @__PURE__ */ jsx(OptionToggle, { label, checked: !!value, onChange: set });
    case "Integer":
    case "Number":
      return range?.min != null && range?.max != null ? /* @__PURE__ */ jsx(RangeNumber, { label, value: Number(value) || 0, min: range.min, max: range.max, step: range.step ?? (type === "Integer" ? 1 : 0.1), onChange: set }) : /* @__PURE__ */ jsxs("label", { className: "hud-editor-control hud-plugin-field", children: [
        /* @__PURE__ */ jsx("span", { children: label }),
        /* @__PURE__ */ jsx("input", { type: "number", step: type === "Integer" ? 1 : "any", value: value ?? "", onChange: (event) => event.target.value !== "" && set(type === "Integer" ? Math.round(Number(event.target.value)) : Number(event.target.value)) })
      ] });
    case "PlayerId":
    case "Team":
    case "TeamWithSpec":
      return /* @__PURE__ */ jsxs("label", { className: "hud-editor-control hud-plugin-field", children: [
        /* @__PURE__ */ jsx("span", { children: label }),
        /* @__PURE__ */ jsx("input", { type: "number", step: 1, value: value ?? "", onChange: (event) => event.target.value !== "" && set(Math.round(Number(event.target.value))) })
      ] });
    case "String":
      if (Array.isArray(range?.options) && range.options.length) {
        let options = range.options.map((option) => Array.isArray(option) ? [String(option[0]), String(option[1] ?? option[0])] : [String(option), String(option)]);
        return /* @__PURE__ */ jsxs("label", { className: "hud-editor-control hud-plugin-field", children: [
          /* @__PURE__ */ jsx("span", { children: label }),
          /* @__PURE__ */ jsxs("select", { value: value ?? "", onChange: (event) => set(event.target.value), children: [
            !options.some(([v]) => v === value) && /* @__PURE__ */ jsx("option", { value: value ?? "", children: value == null || value === "" ? "-" : String(value) }),
            options.map(([v, text2]) => /* @__PURE__ */ jsx("option", { value: v, children: text2 }, v))
          ] })
        ] });
      }
      return /* @__PURE__ */ jsxs("label", { className: "hud-editor-control hud-plugin-field hud-plugin-field--text", children: [
        /* @__PURE__ */ jsx("span", { children: label }),
        /* @__PURE__ */ jsx("input", { type: "text", value: value ?? "", maxLength: range?.max, onChange: (event) => set(event.target.value) })
      ] });
    case "Color": {
      if (typeof value == "string")
        return /* @__PURE__ */ jsxs("label", { className: "hud-editor-control hud-plugin-field", children: [
          /* @__PURE__ */ jsx("span", { children: label }),
          /* @__PURE__ */ jsx("input", { type: "color", value, onChange: (event) => set(event.target.value) })
        ] });
      let none = value == null || value < 0;
      return /* @__PURE__ */ jsxs("label", { className: "hud-editor-control hud-plugin-field", children: [
        /* @__PURE__ */ jsx("span", { children: label }),
        /* @__PURE__ */ jsx("input", { type: "color", value: ((n) => "#" + (n >>> 0 & 16777215).toString(16).padStart(6, "0"))(none ? 16777215 : value), disabled: none, onChange: (event) => set(parseInt(event.target.value.slice(1), 16)) }),
        /* @__PURE__ */ jsxs("span", { className: "hud-plugin-none", children: [
          /* @__PURE__ */ jsx("input", { type: "checkbox", checked: none, onChange: (event) => set(event.target.checked ? -1 : 16777215) }),
          " None"
        ] })
      ] });
    }
    case "Keys":
      return /* @__PURE__ */ jsx(KeyField, { label, value, onChange: set });
    case "File":
      return /* @__PURE__ */ jsxs("label", { className: "hud-editor-option hud-plugin-action", title: variable.description, children: [
        /* @__PURE__ */ jsx("span", { children: label }),
        /* @__PURE__ */ jsxs("span", { className: "hud-plugin-file", children: [
          value?.name && /* @__PURE__ */ jsx("small", { title: value.name, children: value.name }),
          /* @__PURE__ */ jsx("button", { type: "button", onClick: (event) => event.currentTarget.nextElementSibling.click(), children: "Choose\u2026" }),
          /* @__PURE__ */ jsx("input", { type: "file", hidden: !0, onChange: (event) => event.target.files?.[0] && set(event.target.files[0]) })
        ] })
      ] });
    case "Void":
      return /* @__PURE__ */ jsxs("div", { className: "hud-editor-option hud-plugin-action", children: [
        /* @__PURE__ */ jsx("span", { children: label }),
        /* @__PURE__ */ jsx("button", { type: "button", disabled: !variable.runnable, title: variable.runnable ? variable.description : "In a room with the plugin on", onClick: () => api.run(plugin.name, variable.name), children: "Run" })
      ] });
    default:
      return /* @__PURE__ */ jsxs("div", { className: "hud-editor-option hud-plugin-action", children: [
        /* @__PURE__ */ jsx("span", { children: label }),
        /* @__PURE__ */ jsx("small", { children: "Settings \u2192 Plugins" })
      ] });
  }
}
function PluginSettings({ plugin, api }) {
  let valueOf = (name) => plugin.variables.find((v) => v.name === name)?.value, shown = (variable) => {
    let when = variable.range?.showWhen;
    return !when || typeof when != "object" ? !0 : Object.entries(when).every(([name, values]) => (Array.isArray(values) ? values : [values]).some((v) => String(v) === String(valueOf(name))));
  }, variables = plugin.variables.filter(shown).sort((a, b) => (a.type === "Void") - (b.type === "Void"));
  return /* @__PURE__ */ jsxs("div", { className: "hud-plugin-settings", children: [
    /* @__PURE__ */ jsxs("h5", { className: "hud-editor-section", title: plugin.description, children: [
      labelOf(plugin),
      plugin.version != null && /* @__PURE__ */ jsxs("small", { children: [
        " v",
        plugin.version
      ] })
    ] }),
    !plugin.enabled && /* @__PURE__ */ jsx("p", { className: "hud-editor-panel__hint", children: "Off: turn it on above for these settings to take effect." }),
    variables.map((variable) => /* @__PURE__ */ jsx("div", { className: "hud-plugin-variable", title: variable.description, children: /* @__PURE__ */ jsx(VariableControl, { plugin, variable, api }) }, variable.name)),
    !variables.length && /* @__PURE__ */ jsx("p", { className: "hud-editor-panel__hint", children: "This plugin has no settings." })
  ] });
}
function PluginTile({ plugin, selected, onToggle, onSelect }) {
  let broken = !!plugin.error;
  return /* @__PURE__ */ jsxs("div", { className: `hud-picker-tile${plugin.enabled ? " hud-picker-tile--on" : ""}${selected ? " hud-picker-tile--selected" : ""}`, children: [
    /* @__PURE__ */ jsxs("button", { type: "button", className: "hud-picker-tile__toggle", "aria-pressed": plugin.enabled, disabled: broken, title: broken ? plugin.error : plugin.description, onClick: () => onToggle(plugin, !plugin.enabled), children: [
      /* @__PURE__ */ jsx("span", { className: "hud-picker-tile__preview", children: /* @__PURE__ */ jsx("span", { className: "hud-picker-sample hud-plugin-mark", children: markOf(plugin) }) }),
      /* @__PURE__ */ jsxs("span", { className: "hud-picker-tile__copy", children: [
        /* @__PURE__ */ jsx("strong", { children: labelOf(plugin) }),
        broken && /* @__PURE__ */ jsx("small", { children: "Could not be loaded" })
      ] }),
      /* @__PURE__ */ jsx(HudSwitch, { on: plugin.enabled })
    ] }),
    !broken && /* @__PURE__ */ jsx("button", { type: "button", className: "hud-picker-tile__edit", title: `Settings of ${labelOf(plugin)}`, "aria-label": `Settings of ${labelOf(plugin)}`, onClick: () => onSelect(selected ? null : plugin.name), children: "\u270E" })
  ] });
}
function HudPlugins({ api, detailed = !1 }) {
  let plugins = usePlugins(api).filter((plugin) => plugin.name !== SELF), [selectedName, setSelectedName] = useState(null), [error, setError] = useState("");
  if (!api) return null;
  let selected = plugins.find((plugin) => plugin.name === selectedName) ?? null, toggle = (plugin, on) => {
    setError("");
    try {
      api.setEnabled(plugin.name, on);
    } catch (e) {
      setError(e?.message ?? String(e));
    }
  }, onCount = plugins.filter((plugin) => plugin.enabled).length;
  return /* @__PURE__ */ jsxs("div", { className: `hud-picker hud-plugins${detailed ? " hud-picker--detailed" : ""}`, children: [
    /* @__PURE__ */ jsxs("section", { className: "hud-picker__group", children: [
      /* @__PURE__ */ jsxs("h4", { children: [
        "Plugins",
        /* @__PURE__ */ jsxs("span", { children: [
          onCount,
          "/",
          plugins.length
        ] })
      ] }),
      /* @__PURE__ */ jsx("div", { className: "hud-picker__grid", children: plugins.map((plugin) => /* @__PURE__ */ jsx(PluginTile, { plugin, selected: plugin === selected, onToggle: toggle, onSelect: setSelectedName }, plugin.name)) }),
      !plugins.length && /* @__PURE__ */ jsx("p", { className: "hud-picker__empty", children: "No plugins." })
    ] }),
    error && /* @__PURE__ */ jsx("p", { className: "hud-editor-panel__hint hud-plugins__error", children: error }),
    selected ? /* @__PURE__ */ jsx(PluginSettings, { plugin: selected, api }) : /* @__PURE__ */ jsx("p", { className: "hud-editor-panel__hint", children: "Click a tile to turn a plugin on or off. \u270E opens its settings." })
  ] });
}

// plugins-src/hud/HudAllStyle.jsx
var DEFAULT_BG_OPACITY = 0.82, bgOpacityOf = (widget) => widget.backgroundOpacity ?? widget.opacity ?? DEFAULT_BG_OPACITY;
function HudAllStyle({ hud, onChange }) {
  let [open, setOpen] = useState(!1), ids = Object.keys(hud.widgets), widgets = Object.values(hud.widgets);
  if (!widgets.length) return null;
  let reference = widgets.find((widget) => widget.visible) ?? widgets[0], mixed = (read) => new Set(widgets.map(read)).size > 1, label = (text2, read) => mixed(read) ? `${text2} \xB7 mixed` : text2, change = (patch) => onChange(updateHudWidgets(hud, ids, patch)), backgroundOn = widgets.every((widget) => widget.backgroundEnabled !== !1);
  return /* @__PURE__ */ jsxs("fieldset", { className: "hud-editor-advanced hud-all-style", children: [
    /* @__PURE__ */ jsx("legend", { children: /* @__PURE__ */ jsxs("button", { type: "button", className: "hud-all-style__toggle", "aria-expanded": open, onClick: () => setOpen((value) => !value), children: [
      open ? "\u25BE" : "\u25B8",
      " Look of all elements"
    ] }) }),
    open && /* @__PURE__ */ jsxs(Fragment2, { children: [
      /* @__PURE__ */ jsx(RangeNumber, { label: label("Content", (w) => w.contentOpacity ?? 1), value: Math.round((reference.contentOpacity ?? 1) * 100), min: 0, max: 100, step: 1, suffix: "%", onChange: (value) => change({ contentOpacity: value / 100 }) }),
      /* @__PURE__ */ jsxs("label", { className: "hud-editor-checkbox", children: [
        /* @__PURE__ */ jsx("span", { children: label("Background", (w) => w.backgroundEnabled !== !1) }),
        /* @__PURE__ */ jsx("input", { type: "checkbox", checked: backgroundOn, onChange: (event) => change({ backgroundEnabled: event.target.checked }) })
      ] }),
      /* @__PURE__ */ jsx(RangeNumber, { label: label("BG opacity", bgOpacityOf), value: Math.round(bgOpacityOf(reference) * 100), min: 0, max: 100, step: 1, suffix: "%", onChange: (value) => change({ backgroundOpacity: value / 100, opacity: void 0 }) }),
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx("span", { children: label("Text color", (w) => w.textColor) }),
        /* @__PURE__ */ jsx("input", { type: "color", value: reference.textColor || "#ffffff", onChange: (event) => change({ textColor: event.target.value }) })
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx("span", { children: label("Background color", (w) => w.backgroundColor) }),
        /* @__PURE__ */ jsx("input", { type: "color", value: reference.backgroundColor || "#111619", onChange: (event) => change({ backgroundColor: event.target.value }) })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "hud-editor-panel__hint", children: "Changes every element, hidden ones too. Positions and sizes stay; each element can still be changed alone in Edit." })
    ] })
  ] });
}

// plugins-src/hud/HudRadar.jsx
var MARGIN = 12, FALLBACK = { red: "#E56E56", blue: "#5689E5" };
function boundsOf(stadium) {
  let minX = 1 / 0, maxX = -1 / 0, minY = 1 / 0, maxY = -1 / 0, add = (x, y) => {
    Number.isFinite(x) && Number.isFinite(y) && (minX = Math.min(minX, x), maxX = Math.max(maxX, x), minY = Math.min(minY, y), maxY = Math.max(maxY, y));
  };
  stadium.bgType && stadium.bgWidth > 0 && stadium.bgHeight > 0 && (add(-stadium.bgWidth, -stadium.bgHeight), add(stadium.bgWidth, stadium.bgHeight));
  for (let segment of stadium.segments || []) segment.vis && (add(segment.v0?.pos?.x, segment.v0?.pos?.y), add(segment.v1?.pos?.x, segment.v1?.pos?.y));
  for (let goal of stadium.goals || [])
    add(goal.p0?.x, goal.p0?.y), add(goal.p1?.x, goal.p1?.y);
  if (!Number.isFinite(minX)) {
    let w = stadium.width || 420, h = stadium.height || 200;
    return { minX: -w, maxX: w, minY: -h, maxY: h };
  }
  return { minX: minX - MARGIN, maxX: maxX + MARGIN, minY: minY - MARGIN, maxY: maxY + MARGIN };
}
function strokeSegment(context, segment, toX, toY, scale) {
  let a = segment.v0.pos, b = segment.v1.pos, center = segment.arcCenter, radius = segment.arcRadius;
  if (context.beginPath(), center && Number.isFinite(center.x) && Number.isFinite(radius) && radius > 0 && Number.isFinite(segment.curveF)) {
    let a0 = Math.atan2(a.y - center.y, a.x - center.x), a1 = Math.atan2(b.y - center.y, b.x - center.x), mid = { x: (a.x + b.x) / 2 - center.x, y: (a.y + b.y) / 2 - center.y }, midAngle = Math.atan2(mid.y, mid.x), sweep = (from, to) => ((to - from) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI), clockwise = sweep(a0, midAngle) < sweep(a0, a1);
    context.arc(toX(center.x), toY(center.y), radius * scale, a0, a1, !clockwise);
  } else
    context.moveTo(toX(a.x), toY(a.y)), context.lineTo(toX(b.x), toY(b.y));
  context.stroke();
}
function drawPitch(stadium, width, height, dpr, palette) {
  let canvas = document.createElement("canvas");
  canvas.width = Math.round(width * dpr), canvas.height = Math.round(height * dpr);
  let context = canvas.getContext("2d");
  context.scale(dpr, dpr);
  let bounds = boundsOf(stadium), scale = Math.min(width / (bounds.maxX - bounds.minX), height / (bounds.maxY - bounds.minY)), offsetX = (width - (bounds.maxX - bounds.minX) * scale) / 2 - bounds.minX * scale, offsetY = (height - (bounds.maxY - bounds.minY) * scale) / 2 - bounds.minY * scale, toX = (x) => offsetX + x * scale, toY = (y) => offsetY + y * scale;
  if (context.lineCap = "round", stadium.bgType && stadium.bgWidth > 0 && stadium.bgHeight > 0) {
    let w = stadium.bgWidth, h = stadium.bgHeight;
    context.fillStyle = "rgba(70, 120, 70, .35)", context.fillRect(toX(-w), toY(-h), w * 2 * scale, h * 2 * scale), context.strokeStyle = "rgba(255, 255, 255, .45)", context.lineWidth = 1, context.strokeRect(toX(-w), toY(-h), w * 2 * scale, h * 2 * scale), context.beginPath(), context.moveTo(toX(0), toY(-h)), context.lineTo(toX(0), toY(h)), context.stroke(), stadium.bgKickOffRadius > 0 && (context.beginPath(), context.arc(toX(0), toY(0), stadium.bgKickOffRadius * scale, 0, Math.PI * 2), context.stroke());
  }
  context.strokeStyle = "rgba(255, 255, 255, .7)", context.lineWidth = 1.2;
  for (let segment of stadium.segments || []) segment.vis && segment.v0?.pos && segment.v1?.pos && strokeSegment(context, segment, toX, toY, scale);
  context.lineWidth = 3;
  for (let goal of stadium.goals || [])
    !goal.p0 || !goal.p1 || (context.strokeStyle = goal.team?.id === 1 ? palette.red : palette.blue, context.beginPath(), context.moveTo(toX(goal.p0.x), toY(goal.p0.y)), context.lineTo(toX(goal.p1.x), toY(goal.p1.y)), context.stroke());
  return { canvas, toX, toY, scale };
}
function RadarWidget({ store, roomRef, options = {} }) {
  let canvasRef = useRef(null), teamColors = useHudValue(store, "teamColors"), width = options.size || 220, fps = options.fps || 30, showBall = options.showBall !== !1, highlightMe = options.highlightMe !== !1, red = teamColors?.red?.colors?.[0] || FALLBACK.red, blue = teamColors?.blue?.colors?.[0] || FALLBACK.blue;
  return useEffect(() => {
    let canvas = canvasRef.current, context = canvas?.getContext("2d");
    if (!context) return;
    let dpr = Math.min(window.devicePixelRatio || 1, 2), pitch = null, pitchStadium = null, height = Math.round(width * 0.55), draw = () => {
      let room = roomRef?.current, gameState = room?.gameState, stadium = gameState?.stadium;
      if (!stadium) {
        context.clearRect(0, 0, canvas.width, canvas.height);
        return;
      }
      if (stadium !== pitchStadium) {
        let bounds = boundsOf(stadium);
        height = Math.max(40, Math.round(width * (bounds.maxY - bounds.minY) / (bounds.maxX - bounds.minX))), canvas.width = Math.round(width * dpr), canvas.height = Math.round(height * dpr), canvas.style.width = `${width}px`, canvas.style.height = `${height}px`, pitch = drawPitch(stadium, width, height, dpr, { red, blue }), pitchStadium = stadium;
      }
      context.setTransform(1, 0, 0, 1, 0, 0), context.clearRect(0, 0, canvas.width, canvas.height), context.drawImage(pitch.canvas, 0, 0), context.setTransform(dpr, 0, 0, dpr, 0, 0);
      let { toX, toY, scale } = pitch, teamById = /* @__PURE__ */ new Map();
      for (let player of room.players || []) player.team?.id && teamById.set(player.id, player.team.id);
      let discs = gameState.physicsState?.discs || [], me = null;
      for (let disc of discs) {
        if (disc.playerId == null || !disc.pos) continue;
        let team = teamById.get(disc.playerId);
        if (team) {
          if (highlightMe && disc.playerId === room.currentPlayerId) {
            me = disc;
            continue;
          }
          context.fillStyle = team === 1 ? red : blue, context.beginPath(), context.arc(toX(disc.pos.x), toY(disc.pos.y), Math.max(3, disc.radius * scale), 0, Math.PI * 2), context.fill();
        }
      }
      if (me) {
        let team = teamById.get(me.playerId), radius = Math.max(4, me.radius * scale * 1.15);
        context.fillStyle = team === 1 ? red : blue, context.beginPath(), context.arc(toX(me.pos.x), toY(me.pos.y), radius, 0, Math.PI * 2), context.fill(), context.strokeStyle = "#ffffff", context.lineWidth = 1.6, context.stroke();
      }
      let ball = discs[0];
      showBall && ball?.pos && ball.playerId == null && (context.fillStyle = "#ffffff", context.strokeStyle = "rgba(0, 0, 0, .7)", context.lineWidth = 1, context.beginPath(), context.arc(toX(ball.pos.x), toY(ball.pos.y), Math.max(2.4, ball.radius * scale), 0, Math.PI * 2), context.fill(), context.stroke());
    };
    draw();
    let interval = setInterval(draw, Math.round(1e3 / fps));
    return () => clearInterval(interval);
  }, [roomRef, width, fps, showBall, highlightMe, red, blue]), /* @__PURE__ */ jsx("canvas", { ref: canvasRef, className: "hud-radar", width, height: Math.round(width * 0.55), "aria-label": "Radar" });
}

// plugins-src/_shared/split.js
var S = () => globalThis.__nodeHaxballClientUi.split, claimSplit = (...a) => S().claimSplit(...a), releaseSplit = (...a) => S().releaseSplit(...a), clampSplitWidth = (...a) => S().clampSplitWidth(...a), startSplitDrag = (...a) => S().startSplitDrag(...a), useActiveSplit = (...a) => S().useActiveSplit(...a), useWindowSize = (...a) => S().useWindowSize(...a);

// plugins-src/hud/shortVideos.js
var SHORT_VIDEO_PROVIDERS = {
  tiktok: {
    label: "TikTok",
    feedUrl: "https://www.tiktok.com/foryou",
    feeds: { foryou: ["For You", "https://www.tiktok.com/foryou"], following: ["Following", "https://www.tiktok.com/following"] },
    loginUrl: "https://www.tiktok.com/login",
    cookieDomain: "tiktok.com",
    sessionCookies: ["sessionid", "sessionid_ss", "sid_tt"],
    loginHint: 'Fastest: "Use QR code" and scan it with the TikTok app on your phone. Email, phone and Google work too.',
    css: `
[class*="--DivHeaderContainer"], [class*="--DivSideNavContainer"], [class*="--DivSideNavPlaceholderContainer"],
[class*="--DivBottomContainer"], [class*="--DivFloatingButtonContainer"], [class*="--DivGuideContainer"] { display: none !important; }
[class*="--BaseBodyContainer"], [class*="--DivMainContainer"] { padding: 0 !important; margin: 0 !important; min-width: 0 !important; max-width: none !important; }`
  },
  reels: {
    label: "Instagram Reels",
    // Loaded straight into the frame, Instagram pages answer "page not available"; pageAgent then opens Reels from its menu.
    feedUrl: "https://www.instagram.com/",
    loginUrl: "https://www.instagram.com/accounts/login/?next=%2Freels%2F",
    cookieDomain: "instagram.com",
    sessionCookies: ["sessionid"],
    loginHint: "Log in with your Instagram username, email or phone. Instagram does not show Reels on the web without an account.",
    // Instagram does not complete its login inside a frame, so it opens in its own window.
    loginInWindow: !0,
    css: `
div[role="navigation"], nav { display: none !important; }`
  },
  shorts: {
    label: "YouTube Shorts",
    feedUrl: "https://www.youtube.com/shorts",
    loginUrl: "https://accounts.google.com/ServiceLogin?service=youtube&continue=https%3A%2F%2Fwww.youtube.com%2Fsignin%3Faction_handle_signin%3Dtrue%26next%3D%252Fshorts",
    cookieDomain: "youtube.com",
    sessionCookies: ["SAPISID", "__Secure-3PAPISID", "LOGIN_INFO"],
    loginHint: "Log in with your Google account. Your YouTube recommendations and likes come with it.",
    // Google refuses to show its login inside a frame, so it opens in its own window.
    loginInWindow: !0,
    css: `
#masthead-container, #guide, tp-yt-app-drawer, ytd-mini-guide-renderer, #guide-content { display: none !important; }
ytd-app { --ytd-masthead-height: 0px !important; }
#page-manager { margin: 0 !important; }`
  }
}, providerOf = (id) => SHORT_VIDEO_PROVIDERS[id] || SHORT_VIDEO_PROVIDERS.tiktok;
function feedUrlOf(providerId, feed) {
  let provider = providerOf(providerId);
  return provider.feeds?.[feed]?.[1] || provider.feedUrl;
}
var FRAME_DOMAINS = ["tiktok.com", "instagram.com", "facebook.com", "youtube.com", "google.com", "apple.com"], FRAME_BLOCKING_HEADERS = /^(x-frame-options|content-security-policy|content-security-policy-report-only|cross-origin-opener-policy|cross-origin-embedder-policy)$/i, framesEnabled = !1;
function enableShortVideoFrames() {
  if (framesEnabled) return !0;
  let webRequest = globalThis.chrome?.webRequest;
  if (!webRequest?.onHeadersReceived) return !1;
  try {
    webRequest.onHeadersReceived.addListener(
      (details) => ({ responseHeaders: details.responseHeaders.filter((header) => !FRAME_BLOCKING_HEADERS.test(header.name)) }),
      { urls: FRAME_DOMAINS.flatMap((domain) => [`*://${domain}/*`, `*://*.${domain}/*`]), types: ["sub_frame"] },
      ["blocking", "responseHeaders", "extraHeaders"]
    ), framesEnabled = !0;
  } catch {
    return !1;
  }
  return !0;
}
function openLoginWindow(url, title) {
  let nwWindow = globalThis.nw?.Window;
  return nwWindow?.open ? new Promise((resolve) => {
    try {
      nwWindow.open(url, { width: 500, height: 720, title, focus: !0 }, (win) => resolve(win || null));
    } catch {
      resolve(null);
    }
  }) : (window.open(url, "_blank", "width=500,height=720"), Promise.resolve(null));
}
function secureFrame(iframe) {
  iframe && (iframe.setAttribute("nwdisable", ""), iframe.setAttribute("nwfaketop", ""));
}
function isLoggedIn(providerId) {
  let provider = providerOf(providerId), cookies = globalThis.chrome?.cookies;
  return cookies?.getAll ? new Promise((resolve) => {
    try {
      cookies.getAll({ domain: provider.cookieDomain }, (list) => resolve((list || []).some((cookie) => provider.sessionCookies.includes(cookie.name) && cookie.value)));
    } catch {
      resolve(null);
    }
  }) : Promise.resolve(null);
}
var commandListeners = /* @__PURE__ */ new Set();
function subscribeShortVideoCommands(listener) {
  return commandListeners.add(listener), () => commandListeners.delete(listener);
}
function sendShortVideoCommand(action) {
  return commandListeners.forEach((listener) => listener(action)), commandListeners.size > 0;
}
var BASE_CSS = `
html, body { overflow: hidden !important; background: #000 !important; scrollbar-width: none !important; }
::-webkit-scrollbar { display: none !important; }`;
function frameDocument(iframe) {
  try {
    return iframe?.contentWindow?.document || null;
  } catch {
    return null;
  }
}
function stylePage(iframe, providerId, clean = !0) {
  let doc = frameDocument(iframe);
  if (!doc?.head) return;
  let existing = doc.getElementById("nhc-short-video-css");
  if (!clean) {
    existing?.remove();
    return;
  }
  if (existing) return;
  let style = doc.createElement("style");
  style.id = "nhc-short-video-css", style.textContent = BASE_CSS + providerOf(providerId).css, doc.head.appendChild(style);
}
function recoverFeed(iframe, providerId, memory) {
  if (providerId !== "tiktok") return;
  let doc = frameDocument(iframe);
  if (!doc) return;
  let error = doc.querySelector('[class*="--DivErrorContainer"]');
  if (!error || doc.querySelector("video")) {
    memory.errors = 0;
    return;
  }
  memory.errors = (memory.errors || 0) + 1, memory.errors === 2 && !memory.retried ? (memory.retried = !0, error.querySelector("button")?.click()) : memory.errors >= 5 && !memory.reloaded ? (memory.errors = 0, memory.reloaded = !0, doc.location.reload()) : memory.errors >= 5 && !doc.location.pathname.startsWith("/following") && (memory.errors = 0, doc.location.replace("https://www.tiktok.com/following"));
}
function currentVideo(doc) {
  let videos = [...doc.querySelectorAll("video")], playing = videos.find((video) => !video.paused && !video.ended);
  if (playing) return playing;
  let height = doc.defaultView?.innerHeight || 1, best = null, bestShown = 0;
  for (let video of videos) {
    let rect = video.getBoundingClientRect(), shown = Math.max(0, Math.min(rect.bottom, height) - Math.max(rect.top, 0));
    shown > bestShown && (best = video, bestShown = shown);
  }
  return best;
}
function scrollParent(element) {
  for (let node = element?.parentElement; node; node = node.parentElement) {
    let style = node.ownerDocument.defaultView.getComputedStyle(node);
    if (/(auto|scroll)/.test(style.overflowY) && node.scrollHeight > node.clientHeight + 10) return node;
  }
  return element?.ownerDocument?.scrollingElement || null;
}
var clickable = (button) => button && !button.disabled && !String(button.className).includes("disabled") && button.getAttribute("aria-disabled") !== "true";
function goTo(doc, providerId, direction) {
  let next = direction > 0, button = null;
  if (providerId === "tiktok") {
    let buttons = doc.querySelectorAll('[class*="--DivFeedNavigationContainer"] button');
    buttons.length >= 2 && (button = next ? buttons[buttons.length - 1] : buttons[0]);
  } else providerId === "shorts" && (button = doc.querySelector(next ? "#navigation-button-down button" : "#navigation-button-up button"));
  if (clickable(button)) {
    button.click();
    return;
  }
  let scroller = scrollParent(currentVideo(doc));
  scroller?.scrollBy({ top: (next ? 1 : -1) * scroller.clientHeight, behavior: "smooth" });
}
function tiktokButton(doc, video, hook) {
  let holder = (video?.closest?.("article") || doc).querySelector(`[data-e2e="${hook}"]`) || doc.querySelector(`[data-e2e="${hook}"]`);
  return holder?.tagName === "BUTTON" ? holder : holder?.querySelector("button") || holder;
}
function pauseAll(iframe) {
  let doc = frameDocument(iframe);
  if (!doc) {
    runInIsolatedFrame(iframe, "pauseAll");
    return;
  }
  doc.querySelectorAll("video").forEach((video) => {
    video.paused || video.pause();
  });
}
async function controlShortVideos(iframe, providerId, action) {
  let doc = frameDocument(iframe);
  if (!doc) return runInIsolatedFrame(iframe, action, providerId);
  let video = currentVideo(doc);
  if (action === "shortsVolumeUp" || action === "shortsVolumeDown") return changeVolume(doc, providerId, video, action === "shortsVolumeUp" ? 1 : -1);
  if (action === "shortsNext") goTo(doc, providerId, 1);
  else if (action === "shortsPrevious") goTo(doc, providerId, -1);
  else if (action === "shortsPause") {
    let button = providerId === "tiktok" && tiktokButton(doc, video, "anchoring-playback-control-play");
    button ? button.click() : video && (video.paused ? video.play().catch(() => {
    }) : video.pause());
  } else if (action === "shortsMute") {
    let button = providerId === "tiktok" && tiktokButton(doc, video, "cinema-playback-control-volume");
    button ? button.click() : video && (video.muted = !video.muted);
  }
}
var VOLUME_STEP = 0.1;
function changeVolume(doc, providerId, video, direction) {
  let win = doc.defaultView, from = video ? video.muted ? 0 : video.volume : win.__nhcVolume ?? 1, volume = Math.round(Math.min(1, Math.max(0, from + direction * VOLUME_STEP)) * 100) / 100;
  if (win.__nhcVolume = volume, doc.querySelectorAll("video").forEach((item) => {
    item.volume = volume, item.muted = volume === 0;
  }), providerId === "tiktok")
    try {
      win.localStorage.setItem("webapp-video-mute", JSON.stringify({ muted: volume === 0, volume }));
    } catch {
    }
  return volume;
}
function keepVolume(iframe) {
  let doc = frameDocument(iframe), win = doc?.defaultView;
  !win || win.__nhcVolume == null || (doc.__nhcVolumeHooks || (doc.__nhcVolumeHooks = !0, doc.addEventListener("pointerdown", () => {
    win.__nhcPressed = !0;
  }, !0), doc.addEventListener("pointerup", () => {
    win.__nhcPressed = !1, win.__nhcReleasedAt = Date.now();
  }, !0), doc.addEventListener("volumechange", (event) => {
    (win.__nhcPressed || Date.now() - (win.__nhcReleasedAt || 0) < 500) && !event.target.paused && event.target.currentTime > 0.5 && (win.__nhcVolume = event.target.volume);
  }, !0)), doc.querySelectorAll("video").forEach((video) => {
    Math.abs(video.volume - win.__nhcVolume) > 5e-3 && (video.volume = win.__nhcVolume);
  }));
}
var isEditable = (target2) => target2 && (target2.tagName === "INPUT" || target2.tagName === "TEXTAREA" || target2.tagName === "SELECT" || target2.isContentEditable), FORWARDED = ["key", "code", "keyCode", "which", "location", "repeat", "ctrlKey", "altKey", "shiftKey", "metaKey"];
function returnKeysToGame(iframe, gameWindow) {
  let doc = frameDocument(iframe);
  if (!doc || doc.__nhcKeysToGame) return () => {
  };
  let forward = (event) => {
    if (isEditable(event.target)) return;
    event.preventDefault(), event.stopImmediatePropagation();
    let init = {};
    FORWARDED.forEach((name) => {
      init[name] = event[name];
    }), forwardKeyToGame(event.type, init, gameWindow);
  };
  return doc.addEventListener("keydown", forward, !0), doc.addEventListener("keyup", forward, !0), doc.__nhcKeysToGame = !0, () => {
    doc.removeEventListener("keydown", forward, !0), doc.removeEventListener("keyup", forward, !0), doc.__nhcKeysToGame = !1;
  };
}
function forwardKeyToGame(type, init, gameWindow) {
  if (type !== "keydown" && type !== "keyup") return;
  let clean = { bubbles: !0, cancelable: !0 };
  FORWARDED.forEach((name) => {
    ["string", "number", "boolean"].includes(typeof init?.[name]) && (clean[name] = init[name]);
  });
  let gameDocument = gameWindow.document;
  gameDocument.querySelector("canvas")?.focus(), (gameDocument.activeElement || gameDocument.body).dispatchEvent(new gameWindow.KeyboardEvent(type, clean));
}
var tabIdPromise = null, hostOf = (url) => {
  try {
    return new URL(url).hostname;
  } catch {
    return "";
  }
};
async function isolatedFrameTarget(iframe) {
  tabIdPromise ||= new Promise((resolve) => globalThis.chrome.tabs.getCurrent((tab) => resolve(tab?.id ?? null)));
  let tabId = await tabIdPromise;
  if (tabId == null) return null;
  let frames = await new Promise((resolve) => globalThis.chrome.webNavigation.getAllFrames({ tabId }, resolve)) || [], own = frames.find((frame2) => frame2.url === window.location.href), site = hostOf(iframe.src).split(".").slice(-2).join("."), frame = site && frames.find((frame2) => (!own || frame2.parentFrameId === own.frameId) && hostOf(frame2.url).endsWith(site));
  return frame ? { tabId, frameIds: [frame.frameId] } : null;
}
async function runInIsolatedFrame(iframe, command, providerId = "", keysToGame = !1, clean = !0) {
  if (!(!iframe || frameDocument(iframe) || !globalThis.chrome?.scripting || !globalThis.chrome.webNavigation))
    try {
      let target2 = await isolatedFrameTarget(iframe);
      if (target2) return (await globalThis.chrome.scripting.executeScript({ target: target2, func: pageAgent, args: [command, providerId, clean ? BASE_CSS + (SHORT_VIDEO_PROVIDERS[providerId]?.css || "") : "", keysToGame] }))?.[0]?.result;
    } catch {
    }
}
function listenForPageKeys(iframe, gameWindow) {
  let onMessage = (event) => {
    event.source !== iframe.contentWindow || event.data?.type !== "nhc-shorts-key" || forwardKeyToGame(event.data.eventType, event.data.init, gameWindow);
  };
  return gameWindow.addEventListener("message", onMessage), () => gameWindow.removeEventListener("message", onMessage);
}
function pageAgent(command, providerId, css, keysToGame) {
  let doc = document, videos = [...doc.querySelectorAll("video")], current = () => {
    let playing = videos.find((video2) => !video2.paused && !video2.ended);
    if (playing) return playing;
    let best = null, bestShown = 0;
    for (let video2 of videos) {
      let rect = video2.getBoundingClientRect(), shown = Math.max(0, Math.min(rect.bottom, innerHeight) - Math.max(rect.top, 0));
      shown > bestShown && (best = video2, bestShown = shown);
    }
    return best;
  }, scroller = () => {
    for (let node = current()?.parentElement; node; node = node.parentElement)
      if (/(auto|scroll)/.test(getComputedStyle(node).overflowY) && node.scrollHeight > node.clientHeight + 10) return node;
    return doc.scrollingElement;
  };
  if (command === "setup") {
    if (!css) doc.getElementById("nhc-short-video-css")?.remove();
    else if (doc.head && !doc.getElementById("nhc-short-video-css")) {
      let style = doc.createElement("style");
      style.id = "nhc-short-video-css", style.textContent = css, doc.head.appendChild(style);
    }
    if (keysToGame && !window.__nhcKeys) {
      window.__nhcKeys = !0;
      let names = ["key", "code", "keyCode", "which", "location", "repeat", "ctrlKey", "altKey", "shiftKey", "metaKey"], forward = (event) => {
        let target2 = event.target;
        if (target2 && (target2.tagName === "INPUT" || target2.tagName === "TEXTAREA" || target2.tagName === "SELECT" || target2.isContentEditable)) return;
        event.preventDefault(), event.stopImmediatePropagation();
        let init = {};
        names.forEach((name) => {
          init[name] = event[name];
        }), parent.postMessage({ type: "nhc-shorts-key", eventType: event.type, init }, "*");
      };
      doc.addEventListener("keydown", forward, !0), doc.addEventListener("keyup", forward, !0);
    }
    if (window.__nhcVolume != null && videos.forEach((video2) => {
      Math.abs(video2.volume - window.__nhcVolume) > 5e-3 && (video2.volume = window.__nhcVolume);
    }), providerId === "reels" && doc.body) {
      let now = Date.now();
      window.__nhcLoadedAt ||= now;
      let unavailable = /no est[aá] disponible|isn't available|not available/i.test(doc.body.innerText.slice(0, 300));
      if (location.pathname.startsWith("/reels") && !unavailable || now - window.__nhcLoadedAt < 4e3 || now - (window.__nhcClickedAt || 0) < 4e3) return;
      let link = [...doc.querySelectorAll("a[href]")].find((a) => /^\/reels\/?$/.test(a.getAttribute("href")));
      link && (window.__nhcClickedAt = now, link.click());
    }
    return;
  }
  let video = current();
  if (command === "pauseAll") videos.forEach((item) => {
    item.paused || item.pause();
  });
  else if (command === "shortsNext" || command === "shortsPrevious") {
    let box = scroller();
    box?.scrollBy({ top: (command === "shortsNext" ? 1 : -1) * box.clientHeight, behavior: "smooth" });
  } else if (command === "shortsPause" && video)
    video.paused ? video.play().catch(() => {
    }) : video.pause();
  else if (command === "shortsMute" && video) video.muted = !video.muted;
  else if (command === "shortsVolumeUp" || command === "shortsVolumeDown") {
    let from = video ? video.muted ? 0 : video.volume : window.__nhcVolume ?? 1, volume = Math.round(Math.min(1, Math.max(0, from + (command === "shortsVolumeUp" ? 0.1 : -0.1))) * 100) / 100;
    return window.__nhcVolume = volume, videos.forEach((item) => {
      item.volume = volume, item.muted = volume === 0;
    }), volume;
  }
}

// plugins-src/hud/HudShortVideos.jsx
var MIN_PAGE_WIDTH = 420, promptedLogin = /* @__PURE__ */ new Set();
function SiteFrame({ url, width, height, frameRef, feedOf, keysToGame = !1, clean = !0, title }) {
  let localRef = useRef(null), ref = frameRef || localRef, cleanRef = useRef(clean), pageWidth = Math.max(width, MIN_PAGE_WIDTH), scale = width / pageWidth;
  return useEffect(() => {
    let iframe = ref.current;
    if (!iframe || (secureFrame(iframe), iframe.src = url, !feedOf)) return;
    let stopKeys = () => {
    }, memory = {}, apply = () => {
      stylePage(iframe, feedOf, cleanRef.current), recoverFeed(iframe, feedOf, memory), keepVolume(iframe), keysToGame && (stopKeys(), stopKeys = returnKeysToGame(iframe, window)), runInIsolatedFrame(iframe, "setup", feedOf, keysToGame, cleanRef.current);
    };
    iframe.addEventListener("load", apply);
    let interval = setInterval(apply, 1500), stopPageKeys = keysToGame ? listenForPageKeys(iframe, window) : () => {
    };
    return () => {
      iframe.removeEventListener("load", apply), clearInterval(interval), stopKeys(), stopPageKeys();
    };
  }, [ref, url, feedOf, keysToGame]), useEffect(() => {
    cleanRef.current = clean, feedOf && (stylePage(ref.current, feedOf, clean), runInIsolatedFrame(ref.current, "setup", feedOf, keysToGame, clean));
  }, [ref, feedOf, keysToGame, clean]), /* @__PURE__ */ jsx(
    "iframe",
    {
      ref,
      title,
      allow: "autoplay; fullscreen; encrypted-media; clipboard-write; picture-in-picture",
      style: { width: pageWidth, height: Math.round(height / scale), transform: scale === 1 ? void 0 : `scale(${scale})` }
    }
  );
}
function LoginWindow({ title, hint, url, onClose }) {
  let { height } = useWindowSize(), boxHeight = Math.min(780, height - 60);
  return createPortal(/* @__PURE__ */ jsx("div", { className: "hud-shorts-login", children: /* @__PURE__ */ jsxs("div", { className: "hud-shorts-login__box", style: { height: boxHeight }, children: [
    /* @__PURE__ */ jsxs("div", { className: "hud-shorts-login__head", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsx("strong", { children: title }),
        /* @__PURE__ */ jsx("small", { children: hint })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "button", onClick: onClose, "aria-label": "Close", children: "\xD7" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "hud-shorts-login__frame", children: /* @__PURE__ */ jsx(SiteFrame, { url, width: 460, height: boxHeight - 74, title }) })
  ] }) }), document.body);
}
function SeparateLoginWindow({ provider, onClose }) {
  let winRef = useRef(null), open = () => {
    try {
      winRef.current?.close(!0);
    } catch {
    }
    openLoginWindow(provider.loginUrl, `Log in to ${provider.label}`).then((win) => {
      winRef.current = win;
    });
  }, openRef = useRef(open);
  return useEffect(() => (openRef.current(), () => {
    try {
      winRef.current?.close(!0);
    } catch {
    }
  }), []), createPortal(/* @__PURE__ */ jsx("div", { className: "hud-shorts-login", children: /* @__PURE__ */ jsxs("div", { className: "hud-shorts-login__box hud-shorts-login__box--small", children: [
    /* @__PURE__ */ jsxs("div", { className: "hud-shorts-login__head", children: [
      /* @__PURE__ */ jsxs("div", { children: [
        /* @__PURE__ */ jsxs("strong", { children: [
          "Log in to ",
          provider.label
        ] }),
        /* @__PURE__ */ jsxs("small", { children: [
          provider.loginHint,
          " ",
          provider.label,
          " only allows its login in a separate window: finish there, it closes by itself once you are in."
        ] })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "button", onClick: onClose, "aria-label": "Close", children: "\xD7" })
    ] }),
    /* @__PURE__ */ jsx("div", { className: "hud-shorts-login__actions", children: /* @__PURE__ */ jsx("button", { type: "button", onClick: open, children: "Open the login window again" }) })
  ] }) }), document.body);
}
function LoginCard({ provider, checking, onLogin }) {
  return /* @__PURE__ */ jsxs("div", { className: "hud-shorts-card", children: [
    /* @__PURE__ */ jsx("strong", { children: provider.label }),
    checking ? /* @__PURE__ */ jsx("span", { children: "Checking your session\u2026" }) : /* @__PURE__ */ jsxs(Fragment2, { children: [
      /* @__PURE__ */ jsxs("span", { children: [
        "Log in to watch ",
        provider.label,
        " here. Your session is saved in the client, so it is needed only once."
      ] }),
      /* @__PURE__ */ jsx("button", { type: "button", onClick: onLogin, children: "Log in" })
    ] })
  ] });
}
function ShortVideosWidget({ options = {}, onOptionsChange }) {
  let providerId = options.provider || "tiktok", provider = providerOf(providerId), split = options.placement === "split", side = options.splitSide === "left" ? "left" : "right", keysToGame = options.keysToGame !== !1, clean = options.cleanScreen !== !1, frameRef = useRef(null), [supported] = useState(() => enableShortVideoFrames()), [hidden, setHidden] = useState(!1), [login, setLogin] = useState({ provider: providerId, state: "checking" }), [loginOpen, setLoginOpen] = useState(!1), [readout, setReadout] = useState(null), readoutTimer = useRef(null), windowSize = useWindowSize(), loginState = login.provider === providerId ? login.state : "checking", showFeed = loginState === "in" || loginState === "unknown";
  useEffect(() => {
    if (!supported) return;
    let stopped = !1, timer = null, check = async () => {
      let result = await isLoggedIn(providerId);
      if (stopped) return;
      let state = result === null ? "unknown" : result ? "in" : "out";
      setLogin((current) => current.provider === providerId && current.state === state ? current : { provider: providerId, state }), state === "out" && (timer = setTimeout(check, 2e3));
    };
    return check(), () => {
      stopped = !0, clearTimeout(timer);
    };
  }, [providerId, supported]), useEffect(() => {
    loginState === "out" && !promptedLogin.has(providerId) && (promptedLogin.add(providerId), setLoginOpen(!0)), loginState === "in" && setLoginOpen(!1);
  }, [loginState, providerId]), useEffect(() => subscribeShortVideoCommands((action) => {
    if (action === "shortsShow") {
      setHidden((value) => !value);
      return;
    }
    if (action === "shortsClean") {
      onOptionsChange?.({ cleanScreen: !clean });
      return;
    }
    hidden || controlShortVideos(frameRef.current, providerId, action).then((volume) => {
      typeof volume == "number" && (setReadout(`Volume ${Math.round(volume * 100)}%`), clearTimeout(readoutTimer.current), readoutTimer.current = setTimeout(() => setReadout(null), 1200));
    });
  }), [providerId, hidden, clean, onOptionsChange]), useEffect(() => () => clearTimeout(readoutTimer.current), []);
  let readoutBadge = readout && /* @__PURE__ */ jsx("div", { className: "hud-shorts-readout", children: readout }), activeSplit = useActiveSplit(), covered = split && activeSplit && activeSplit.id !== "shorts", [dragWidth, setDragWidth] = useState(null), defaultSplitWidth = Math.min(windowSize.height * 9 / 16, windowSize.width * 0.45), savedSplitWidth = options.splitRatio ? options.splitRatio * windowSize.width : defaultSplitWidth, splitWidth = clampSplitWidth(dragWidth ?? savedSplitWidth, windowSize.width);
  useEffect(() => {
    !split || hidden || claimSplit("shorts", side, splitWidth);
  }, [split, hidden, splitWidth, side]), useEffect(() => () => releaseSplit("shorts"), []), useEffect(() => {
    (!split || hidden) && releaseSplit("shorts");
  }, [split, hidden]), useEffect(() => {
    (hidden || covered) && pauseAll(frameRef.current);
  }, [hidden, covered]);
  let dragEdge = (event) => startSplitDrag(event, side, setDragWidth, (width2) => {
    setDragWidth(null), onOptionsChange?.({ splitRatio: Math.round(width2 / window.innerWidth * 1e3) / 1e3 });
  }), resetEdge = () => onOptionsChange?.({ splitRatio: null }), content = (width2, height2) => supported ? showFeed ? /* @__PURE__ */ jsx(SiteFrame, { url: feedUrlOf(providerId, options.feed), width: width2, height: height2, frameRef, feedOf: providerId, keysToGame, clean, title: provider.label }, `${providerId}-${keysToGame}`) : /* @__PURE__ */ jsx(LoginCard, { provider, checking: loginState === "checking", onLogin: () => setLoginOpen(!0) }) : /* @__PURE__ */ jsx("div", { className: "hud-shorts-card", children: /* @__PURE__ */ jsx("span", { children: "Short videos need the desktop client." }) }), loginWindow = /* @__PURE__ */ jsx(Fragment2, { children: loginOpen && loginState === "out" && (provider.loginInWindow ? /* @__PURE__ */ jsx(SeparateLoginWindow, { provider, onClose: () => setLoginOpen(!1) }) : /* @__PURE__ */ jsx(LoginWindow, { title: `Log in to ${provider.label}`, hint: `${provider.loginHint} This window closes by itself once you are in.`, url: provider.loginUrl, onClose: () => setLoginOpen(!1) })) });
  if (split)
    return /* @__PURE__ */ jsxs(Fragment2, { children: [
      /* @__PURE__ */ jsxs("div", { className: "hud-shorts-chip", children: [
        provider.label,
        " \xB7 split screen (",
        side,
        ")"
      ] }),
      createPortal(/* @__PURE__ */ jsxs("div", { className: `hud-shorts-split hud-shorts-split--${side}${dragWidth != null ? " dragging" : ""}`, style: { width: splitWidth, display: hidden || covered ? "none" : void 0 }, children: [
        content(splitWidth, windowSize.height),
        readoutBadge,
        /* @__PURE__ */ jsx("div", { className: "split-edge", title: "Drag to resize \xB7 double-click to reset", onPointerDown: dragEdge, onDoubleClick: resetEdge })
      ] }), document.body),
      loginWindow
    ] });
  let width = options.width || 300, height = Math.round(width * 16 / 9);
  return /* @__PURE__ */ jsxs("div", { className: `hud-shorts${hidden ? " hud-shorts--hidden" : ""}`, style: { width, height: hidden ? void 0 : height }, children: [
    hidden && /* @__PURE__ */ jsxs("span", { className: "hud-shorts__hidden", children: [
      provider.label,
      " hidden \xB7 paused"
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "hud-shorts__body", style: hidden ? { display: "none" } : void 0, children: [
      content(width, height),
      readoutBadge
    ] }),
    loginWindow
  ] });
}

// plugins-src/hud/HudProfileBar.jsx
function RenameInput({ initial, onDone }) {
  let [value, setValue] = useState(initial), ref = useRef(null);
  useEffect(() => {
    ref.current?.focus(), ref.current?.select();
  }, []);
  let finish = (save) => onDone(save ? value : null);
  return /* @__PURE__ */ jsx(
    "input",
    {
      ref,
      className: "hud-profiles__rename",
      value,
      maxLength: 32,
      "aria-label": "Profile name",
      onChange: (event) => setValue(event.target.value),
      onBlur: () => finish(!0),
      onKeyDown: (event) => {
        event.stopPropagation(), event.key === "Enter" && finish(!0), event.key === "Escape" && finish(!1);
      }
    }
  );
}
function HudProfileBar({ profiles, variant = "full" }) {
  let [renamingId, setRenamingId] = useState(null), [confirmDelete, setConfirmDelete] = useState(!1);
  useEffect(() => {
    setConfirmDelete(!1);
  }, [profiles.activeId]);
  let { items, activeId, active } = profiles;
  if (variant === "compact")
    return /* @__PURE__ */ jsxs("div", { className: "hud-profiles hud-profiles--compact", children: [
      /* @__PURE__ */ jsx("span", { children: "Profile" }),
      /* @__PURE__ */ jsx("select", { value: activeId, onChange: (event) => profiles.switchTo(event.target.value), "aria-label": "HUD profile", children: items.map((item) => /* @__PURE__ */ jsx("option", { value: item.id, children: item.name }, item.id)) }),
      /* @__PURE__ */ jsx("button", { type: "button", title: "Duplicate this profile", onClick: () => profiles.create(`${active?.name || "Profile"} copy`, "current"), children: "\u29C9" })
    ] });
  let finishRename = (id, name) => {
    name != null && profiles.rename(id, name), setRenamingId(null);
  }, createAndRename = (source) => setRenamingId(profiles.create(source === "current" ? `${active?.name || "Profile"} copy` : "New profile", source));
  return /* @__PURE__ */ jsxs("div", { className: "hud-profiles", children: [
    /* @__PURE__ */ jsxs("div", { className: "hud-profiles__header", children: [
      /* @__PURE__ */ jsx("strong", { children: "Profiles" }),
      /* @__PURE__ */ jsx("small", { children: "Layouts and colors only \xB7 separate from the theme" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "hud-profiles__list", role: "listbox", "aria-label": "HUD profiles", children: [
      items.map((item) => item.id === renamingId ? /* @__PURE__ */ jsx(RenameInput, { initial: item.name, onDone: (name) => finishRename(item.id, name) }, item.id) : /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          role: "option",
          "aria-selected": item.id === activeId,
          className: `hud-profiles__item${item.id === activeId ? " active" : ""}`,
          title: item.id === activeId ? "Active profile \xB7 double-click to rename" : `Switch to ${item.name}`,
          onClick: () => profiles.switchTo(item.id),
          onDoubleClick: () => setRenamingId(item.id),
          children: item.name
        },
        item.id
      )),
      /* @__PURE__ */ jsx("button", { type: "button", className: "hud-profiles__add", title: "New profile with the default layout", onClick: () => createAndRename("default"), children: "+ New" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "hud-profiles__actions", children: [
      /* @__PURE__ */ jsx("button", { type: "button", onClick: () => setRenamingId(activeId), children: "Rename" }),
      /* @__PURE__ */ jsx("button", { type: "button", onClick: () => createAndRename("current"), children: "Duplicate" }),
      /* @__PURE__ */ jsx(
        "button",
        {
          type: "button",
          className: confirmDelete ? "danger" : "",
          disabled: items.length < 2,
          title: items.length < 2 ? "You need at least one profile" : void 0,
          onClick: () => {
            confirmDelete ? (profiles.remove(activeId), setConfirmDelete(!1)) : setConfirmDelete(!0);
          },
          onBlur: () => setConfirmDelete(!1),
          children: confirmDelete ? `Delete "${active?.name}"?` : "Delete"
        }
      )
    ] })
  ] });
}

// plugins-src/hud/hudProfiles.js
var DEFAULT_ID = "default", MUSIC_ACCOUNT_KEYS = ["provider", "listenBrainzUsername", "libreFmUsername", "lastFmUsername", "lastFmApiKey", "spotifyClientId", "spotifyRefreshToken", "refreshSeconds"], createId = () => globalThis.crypto?.randomUUID?.() || `hud-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
function readHudProfiles(stored) {
  let items = Array.isArray(stored?.items) ? stored.items.filter((item) => item && typeof item.id == "string" && typeof item.name == "string") : [];
  return items.length ? { activeId: items.some((item) => item.id === stored.activeId) ? stored.activeId : items[0].id, items } : { activeId: DEFAULT_ID, items: [{ id: DEFAULT_ID, name: "Default", hud: null }] };
}
function snapshotHud(hud) {
  let copy = JSON.parse(JSON.stringify(hud));
  delete copy.enabled;
  let music = copy.widgets?.music?.options;
  return music && MUSIC_ACCOUNT_KEYS.forEach((key) => delete music[key]), copy;
}
function hudFromSnapshot(snapshot, currentHud) {
  let next = snapshot ? importHud({ hud: snapshot }) : cloneDefaultHud();
  next.enabled = currentHud?.enabled ?? next.enabled;
  let currentMusic = currentHud?.widgets?.music?.options;
  if (currentMusic && next.widgets.music) {
    let accounts = Object.fromEntries(MUSIC_ACCOUNT_KEYS.filter((key) => key in currentMusic).map((key) => [key, currentMusic[key]]));
    next.widgets.music = { ...next.widgets.music, options: { ...next.widgets.music.options, ...accounts } };
  }
  return next;
}
var saveActive = (profiles, hud) => ({
  ...profiles,
  items: profiles.items.map((item) => item.id === profiles.activeId ? { ...item, hud: snapshotHud(hud) } : item)
});
function uniqueProfileName(profiles, base) {
  let names = new Set(profiles.items.map((item) => item.name.toLowerCase()));
  if (!names.has(base.toLowerCase())) return base;
  for (let index = 2; ; index++) if (!names.has(`${base} ${index}`.toLowerCase())) return `${base} ${index}`;
}
function switchHudProfile(profiles, hud, targetId) {
  let target2 = profiles.items.find((item) => item.id === targetId);
  return !target2 || targetId === profiles.activeId ? null : { profiles: { ...saveActive(profiles, hud), activeId: targetId }, hud: hudFromSnapshot(target2.hud, hud) };
}
function createHudProfile(profiles, hud, name, source = "current") {
  let nextHud = source === "current" ? hud : hudFromSnapshot(source === "default" ? null : snapshotHud(source), hud), item = { id: createId(), name: uniqueProfileName(profiles, name), hud: snapshotHud(nextHud) }, saved = saveActive(profiles, hud);
  return { profiles: { activeId: item.id, items: [...saved.items, item] }, hud: nextHud, id: item.id };
}
function renameHudProfile(profiles, id, name) {
  let trimmed = String(name || "").trim().slice(0, 32);
  return trimmed ? { ...profiles, items: profiles.items.map((item) => item.id === id ? { ...item, name: trimmed } : item) } : profiles;
}
function deleteHudProfile(profiles, hud, id) {
  if (profiles.items.length < 2) return null;
  let remaining = profiles.items.filter((item) => item.id !== id);
  if (id !== profiles.activeId) return { profiles: { ...profiles, items: remaining }, hud };
  let next = remaining[0];
  return { profiles: { activeId: next.id, items: remaining }, hud: hudFromSnapshot(next.hud, hud) };
}
function useHudProfiles(player, setPlayerField) {
  let profiles = useMemo(() => readHudProfiles(player.hudProfiles), [player.hudProfiles]), latest2 = useRef();
  latest2.current = { profiles, hud: player.hud, setPlayerField };
  let commit = useCallback((result) => {
    if (!result) return;
    let { setPlayerField: set } = latest2.current;
    result.hud !== latest2.current.hud && set("hud", result.hud), set("hudProfiles", result.profiles);
  }, []), switchTo = useCallback((id) => commit(switchHudProfile(latest2.current.profiles, latest2.current.hud, id)), [commit]), create = useCallback((name, source) => {
    let result = createHudProfile(latest2.current.profiles, latest2.current.hud, name, source);
    return commit(result), result.id;
  }, [commit]), rename = useCallback((id, name) => latest2.current.setPlayerField("hudProfiles", renameHudProfile(latest2.current.profiles, id, name)), []), remove = useCallback((id) => commit(deleteHudProfile(latest2.current.profiles, latest2.current.hud, id)), [commit]);
  return useMemo(() => ({ ...profiles, active: profiles.items.find((item) => item.id === profiles.activeId), switchTo, create, rename, remove }), [create, profiles, remove, rename, switchTo]);
}

// plugins-src/hud/mediaControl.js
var SCRIPT2 = String.raw`
$ErrorActionPreference='SilentlyContinue'
try{(Get-Process -Id $PID).PriorityClass='Idle'}catch{}
[Console]::OutputEncoding=[Text.Encoding]::UTF8
Add-Type -Language CSharp -TypeDefinition @"
using System; using System.Runtime.InteropServices; using System.Collections.Generic; using System.Diagnostics;
namespace HaxMedia {
[Guid("BCDE0395-E52F-467C-8E3D-C4579291692E"), ComImport] class MMDeviceEnumeratorCo {}
[Guid("A95664D2-9614-4F35-A746-DE8DB63617E6"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IMMDeviceEnumerator { [PreserveSig] int EnumAudioEndpoints(int dataFlow, int stateMask, out IMMDeviceCollection c); }
[Guid("0BD7A1BE-7A1A-44DB-8397-CC5392387B5E"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IMMDeviceCollection { [PreserveSig] int GetCount(out int c); [PreserveSig] int Item(int i, out IMMDevice d); }
[Guid("D666063F-1587-4E43-81F1-B948E807363F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IMMDevice { [PreserveSig] int Activate(ref Guid iid, int dwClsCtx, IntPtr pActivationParams, [MarshalAs(UnmanagedType.IUnknown)] out object ppInterface); }
[Guid("77AA99A0-1BD6-484F-8BC7-2C654C9A9B6F"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IAudioSessionManager2 { int NotImpl1(); int NotImpl2(); [PreserveSig] int GetSessionEnumerator(out IAudioSessionEnumerator e); }
[Guid("E2F5BB11-0570-40CA-ACDD-3AA01277DEE8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IAudioSessionEnumerator { [PreserveSig] int GetCount(out int c); [PreserveSig] int GetSession(int i, out IAudioSessionControl2 s); }
[Guid("bfb7ff88-7239-4fc9-8fa2-07c950be9c6d"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface IAudioSessionControl2 {
  int NotImpl0(); int NotImpl1(); int NotImpl2(); int NotImpl3(); int NotImpl4(); int NotImpl5(); int NotImpl6(); int NotImpl7(); int NotImpl8();
  int NotImpl9(); int NotImpl10(); [PreserveSig] int GetProcessId(out uint pid); }
[Guid("87CE5498-68D6-44E5-9215-6DA47EF883D8"), InterfaceType(ComInterfaceType.InterfaceIsIUnknown)] interface ISimpleAudioVolume {
  [PreserveSig] int SetMasterVolume(float l, ref Guid ctx); [PreserveSig] int GetMasterVolume(out float l); [PreserveSig] int SetMute(bool m, ref Guid ctx); [PreserveSig] int GetMute(out bool m); }
public static class Audio {
  // Sessions of every active output device: an app may play on a device other than the default.
  static IEnumerable<KeyValuePair<string, IAudioSessionControl2>> Sessions() {
    var en = (IMMDeviceEnumerator)(new MMDeviceEnumeratorCo()); IMMDeviceCollection col;
    if (en.EnumAudioEndpoints(0, 1, out col) != 0) yield break; int dn; col.GetCount(out dn);
    for (int d = 0; d < dn; d++) { IMMDevice dev; col.Item(d, out dev); Guid iid = typeof(IAudioSessionManager2).GUID; object o;
      if (dev.Activate(ref iid, 23, IntPtr.Zero, out o) != 0) continue;
      IAudioSessionEnumerator se; ((IAudioSessionManager2)o).GetSessionEnumerator(out se); int n; se.GetCount(out n);
      for (int i = 0; i < n; i++) { IAudioSessionControl2 c; se.GetSession(i, out c); uint pid; c.GetProcessId(out pid); if (pid == 0) continue;
        string pn; try { pn = Process.GetProcessById((int)pid).ProcessName.ToLowerInvariant(); } catch { continue; }
        yield return new KeyValuePair<string, IAudioSessionControl2>(pn, c); } }
  }
  // delta: volume change (-1..1), NaN to keep; mute: -1 keep, 2 toggle. Returns "volume|muted", or "" without a session.
  public static string Change(string[] names, float delta, int mute) {
    var vols = new List<ISimpleAudioVolume>();
    foreach (var s in Sessions()) foreach (var name in names) if (name.Length > 0 && s.Key.Contains(name)) { vols.Add((ISimpleAudioVolume)s.Value); break; }
    if (vols.Count == 0) return "";
    float level; vols[0].GetMasterVolume(out level); bool muted; vols[0].GetMute(out muted); Guid g = Guid.Empty;
    if (!float.IsNaN(delta)) { level = Math.Max(0f, Math.Min(1f, level + delta)); foreach (var v in vols) v.SetMasterVolume(level, ref g);
      if (muted && delta > 0) { muted = false; foreach (var v in vols) v.SetMute(false, ref g); } }
    if (mute == 2) { muted = !muted; foreach (var v in vols) v.SetMute(muted, ref g); }
    return Math.Round(level * 100) + "|" + (muted ? 1 : 0);
  }
}}
"@
# Media keys: a separate type, so play/pause still works if the audio helper above cannot compile.
Add-Type -Language CSharp -TypeDefinition @"
using System; using System.Runtime.InteropServices;
namespace HaxKeys { public static class Keys {
  [DllImport("user32.dll")] static extern void keybd_event(byte vk, byte scan, uint flags, UIntPtr extra);
  public static bool Press(byte vk) { keybd_event(vk, 0, 1, UIntPtr.Zero); keybd_event(vk, 0, 3, UIntPtr.Zero); return true; }
}}
"@
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$asTask=[System.WindowsRuntimeSystemExtensions].GetMethods()|?{$_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation${"`"}1'}|select -First 1
function Wait-Op($op,[Type]$t){$task=$asTask.MakeGenericMethod($t).Invoke($null,@($op));[void]$task.Wait(3000);$task.Result}
# The player's own command; when there is no player session or it refuses, the media key.
function Invoke-Media($ses,[scriptblock]$call,[byte]$vk){
  if($ses){try{if([bool](Wait-Op (& $call $ses) ([bool]))){return @{ok=$true}}}catch{}}
  try{if([HaxKeys.Keys]::Press($vk)){return @{ok=$true;key=$true}}}catch{}
  return @{ok=$false;error='no-player'}
}
$mgr=$null
try{$TM=[Windows.Media.Control.GlobalSystemMediaTransportControlsSessionManager,Windows.Media.Control,ContentType=WindowsRuntime];$mgr=Wait-Op ($TM::RequestAsync()) $TM}catch{}
[Console]::Out.WriteLine('{"ready":true}');[Console]::Out.Flush()
while($null -ne ($line=[Console]::In.ReadLine())){
  $r=@{ok=$false}
  try{
    $c=$line|ConvertFrom-Json; $r.id=$c.id
    $ses=$null
    if($mgr){
      if($c.app){foreach($s in @($mgr.GetSessions())){if($s.SourceAppUserModelId -eq $c.app){$ses=$s;break}}}
      if(-not $ses){$ses=$mgr.GetCurrentSession()}
    }
    $names=@($c.processes|?{$_})
    if(-not $names.Count -and $ses){$names=@((([string]$ses.SourceAppUserModelId) -replace '\.exe$','' -split '[.!]')[0].ToLower())}
    $v=$null;$m=$null
    switch([string]$c.cmd){
      'toggle'{ $m=Invoke-Media $ses {param($s) $s.TryTogglePlayPauseAsync()} 0xB3 }
      'next'{ $m=Invoke-Media $ses {param($s) $s.TrySkipNextAsync()} 0xB0 }
      'previous'{ $m=Invoke-Media $ses {param($s) $s.TrySkipPreviousAsync()} 0xB1 }
      'volume'{ $v=[HaxMedia.Audio]::Change($names,[float]$c.delta,-1) }
      'mute'{ $v=[HaxMedia.Audio]::Change($names,[float]::NaN,2) }
      'status'{ $v=[HaxMedia.Audio]::Change($names,[float]::NaN,-1) }
    }
    if($m){$r.ok=$m.ok;if($m.error){$r.error=$m.error};if($m.key){$r.key=$true}}
    if($null -ne $v){ if($v){$p=$v -split '\|';$r.volume=[int]$p[0];$r.muted=($p[1] -eq '1');$r.ok=$true}else{$r.error='no-audio'} }
  }catch{ $r.error='failed' }
  [Console]::Out.WriteLine((ConvertTo-Json $r -Compress));[Console]::Out.Flush()
}
`;
function nodeRequire3() {
  for (let scope of typeof window > "u" ? [] : [window, window.parent, window.top])
    try {
      if (typeof scope?.require == "function") return scope.require;
    } catch {
    }
  return null;
}
function isMediaControlSupported() {
  let require2 = nodeRequire3();
  if (!require2) return !1;
  try {
    return require2("process").platform === "win32";
  } catch {
    return !1;
  }
}
var APP_PROCESSES = [
  [/spotify/i, ["spotify"]],
  [/th-ch\.youtube-music|youtube.?music|ytmusic/i, ["youtube music", "youtube-music"]],
  [/pear/i, ["pear"]],
  [/chrome/i, ["chrome"]],
  [/msedge|microsoftedge/i, ["msedge"]],
  [/firefox/i, ["firefox"]],
  [/brave/i, ["brave"]],
  [/opera/i, ["opera"]],
  [/vivaldi/i, ["vivaldi"]],
  [/zunemusic|media\.?player/i, ["microsoft.media.player", "zunemusic", "music.ui"]],
  [/vlc/i, ["vlc"]],
  [/foobar/i, ["foobar2000"]],
  [/aimp/i, ["aimp"]],
  [/apple.?music|itunes/i, ["applemusic", "itunes"]]
];
function processesForApp(app) {
  let id = String(app || "");
  if (!id) return [];
  let match = APP_PROCESSES.find(([pattern]) => pattern.test(id));
  return match ? match[1] : [id.replace(/\.exe$/i, "").split(/[.!]/)[0].toLowerCase()].filter(Boolean);
}
var child2 = null, ready = !1, buffer = "", nextId = 1, idleTimer = null, pending = /* @__PURE__ */ new Map(), target = null, listeners2 = /* @__PURE__ */ new Set();
function setMediaTarget(app) {
  target = app ? { app } : null;
}
function subscribeMediaFeedback(listener) {
  return listeners2.add(listener), () => listeners2.delete(listener);
}
function settle(id, result) {
  let entry = pending.get(id);
  entry && (pending.delete(id), clearTimeout(entry.timer), entry.resolve(result));
}
function stop2(error = "stopped") {
  let process2 = child2;
  child2 = null, ready = !1, buffer = "", clearTimeout(idleTimer);
  for (let id of [...pending.keys()]) settle(id, { ok: !1, error });
  try {
    process2?.stdin?.end(), process2?.kill();
  } catch {
  }
}
function scriptHash() {
  let hash = 5381;
  for (let i = 0; i < SCRIPT2.length; i++) hash = (hash << 5) + hash + SCRIPT2.charCodeAt(i) >>> 0;
  return hash.toString(36);
}
function scriptArgs(require2) {
  try {
    let fs = require2("fs"), file = require2("path").join(require2("os").tmpdir(), `haxballcito-media-${scriptHash()}.ps1`);
    return fs.existsSync(file) || fs.writeFileSync(file, `\uFEFF${SCRIPT2}`, "utf8"), ["-NoProfile", "-NonInteractive", "-ExecutionPolicy", "Bypass", "-File", file];
  } catch {
    return ["-NoProfile", "-NonInteractive", "-EncodedCommand", require2("buffer").Buffer.from(SCRIPT2, "utf16le").toString("base64")];
  }
}
function start2() {
  let require2 = nodeRequire3();
  if (!require2) return !1;
  try {
    child2 = require2("child_process").spawn("powershell.exe", scriptArgs(require2), { windowsHide: !0, stdio: ["pipe", "pipe", "pipe"] });
  } catch {
    return child2 = null, !1;
  }
  let process2 = child2;
  ready = !1, process2.stderr.setEncoding("utf8"), process2.stderr.on("data", (text2) => console.warn("[hud media]", String(text2).trim().slice(0, 300))), process2.stdout.setEncoding("utf8"), process2.stdout.on("data", (chunk) => {
    buffer += chunk;
    let newline;
    for (; (newline = buffer.indexOf(`
`)) >= 0; ) {
      let line = buffer.slice(0, newline).trim();
      if (buffer = buffer.slice(newline + 1), !!line)
        try {
          let result = JSON.parse(line);
          if (result.ready) {
            ready = !0;
            for (let [id, entry] of pending)
              clearTimeout(entry.timer), entry.timer = setTimeout(() => settle(id, { ok: !1, error: "timeout" }), 4e3);
          } else result.id && settle(result.id, result);
        } catch {
        }
    }
  });
  let onExit = () => {
    child2 === process2 && stop2(ready ? "stopped" : "blocked");
  };
  return process2.on("exit", onExit), process2.on("error", onExit), process2.stdin.on("error", onExit), !0;
}
function sendMediaCommand(action, app = target?.app) {
  if (!child2 && !start2()) return Promise.resolve({ ok: !1, error: "unsupported" });
  clearTimeout(idleTimer), idleTimer = setTimeout(stop2, 3e5);
  let id = nextId++, cmd = action === "volumeUp" || action === "volumeDown" ? "volume" : action, delta = action === "volumeUp" ? 0.05 : action === "volumeDown" ? -0.05 : void 0, result = new Promise((resolve) => {
    pending.set(id, { resolve, timer: setTimeout(() => settle(id, { ok: !1, error: "timeout" }), ready ? 4e3 : 2e4) });
  });
  try {
    child2.stdin.write(`${JSON.stringify({ id, cmd, delta, app: app || "", processes: processesForApp(app) })}
`);
  } catch {
    settle(id, { ok: !1, error: "failed" });
  }
  return result.then((value) => {
    if (action !== "status") for (let listener of listeners2) listener({ action, ...value });
    return value;
  });
}
typeof window < "u" && window.addEventListener("beforeunload", stop2);
var searchListeners = /* @__PURE__ */ new Set();
function subscribeSearchRequests(listener) {
  return searchListeners.add(listener), () => searchListeners.delete(listener);
}
function requestMusicSearch() {
  return searchListeners.forEach((listener) => listener()), searchListeners.size > 0;
}
function musicButtonGroups(options = {}) {
  return { player: options.showPlayerButtons ?? options.showControls !== !1, volume: options.showVolumeButtons ?? !1, search: options.showSearchButton ?? !1 };
}
var MEDIA_ACTIONS = [
  ["toggle", "Play / pause"],
  ["previous", "Previous track"],
  ["next", "Next track"],
  ["volumeUp", "Music volume up"],
  ["volumeDown", "Music volume down"],
  ["mute", "Mute music"],
  ["search", "Search song"]
], DEFAULT_MEDIA_SHORTCUTS = {
  toggle: ["Alt+KeyP"],
  previous: ["Alt+ArrowLeft"],
  next: ["Alt+ArrowRight"],
  volumeUp: ["Alt+ArrowUp"],
  volumeDown: ["Alt+ArrowDown"],
  mute: ["Alt+KeyM"],
  search: ["Alt+KeyF"]
}, MODIFIER_CODES = /* @__PURE__ */ new Set(["ControlLeft", "ControlRight", "AltLeft", "AltRight", "ShiftLeft", "ShiftRight", "MetaLeft", "MetaRight"]);
function shortcutFromEvent(event) {
  if (MODIFIER_CODES.has(event.code)) return null;
  let parts = [];
  return event.ctrlKey && parts.push("Ctrl"), event.altKey && parts.push("Alt"), event.shiftKey && parts.push("Shift"), event.metaKey && parts.push("Meta"), parts.push(event.code), parts.join("+");
}
var KEY_LABELS = { Space: "Space", ArrowUp: "\u2191", ArrowDown: "\u2193", ArrowLeft: "\u2190", ArrowRight: "\u2192", NumpadAdd: "Num +", NumpadSubtract: "Num -", Escape: "Esc" }, layoutMap = null;
try {
  navigator.keyboard?.getLayoutMap?.().then((map) => {
    layoutMap = map;
  }).catch(() => {
  });
} catch {
}
function keyLabel(code) {
  if (KEY_LABELS[code]) return KEY_LABELS[code];
  let local = layoutMap?.get(code);
  return local && local.trim() ? local.length === 1 ? local.toUpperCase() : local : code.replace(/^Key/, "").replace(/^Digit/, "").replace(/^Numpad/, "Num ");
}
function formatShortcut(shortcut) {
  return String(shortcut || "").split("+").map(keyLabel).join(" + ");
}
var SHORTS_ACTIONS = [
  ["shortsShow", "Show / hide short videos"],
  ["shortsNext", "Next video"],
  ["shortsPrevious", "Previous video"],
  ["shortsPause", "Pause video"],
  ["shortsMute", "Mute video"],
  ["shortsVolumeUp", "Video volume up"],
  ["shortsVolumeDown", "Video volume down"],
  ["shortsClean", "Clean screen / full site"]
], SHORTCUT_ACTIONS = [...MEDIA_ACTIONS, ...SHORTS_ACTIONS];
DEFAULT_MEDIA_SHORTCUTS.shortsShow = ["Alt+KeyT"];
DEFAULT_MEDIA_SHORTCUTS.shortsNext = ["Alt+KeyJ"];
DEFAULT_MEDIA_SHORTCUTS.shortsPrevious = ["Alt+KeyK"];
DEFAULT_MEDIA_SHORTCUTS.shortsPause = ["Alt+KeyL"];
DEFAULT_MEDIA_SHORTCUTS.shortsMute = ["Alt+KeyU"];
DEFAULT_MEDIA_SHORTCUTS.shortsClean = ["Alt+KeyI"];
DEFAULT_MEDIA_SHORTCUTS.shortsVolumeUp = ["Alt+Period"];
DEFAULT_MEDIA_SHORTCUTS.shortsVolumeDown = ["Alt+Comma"];
function mediaShortcuts(stored) {
  return Object.fromEntries(SHORTCUT_ACTIONS.map(([action]) => [action, Array.isArray(stored?.[action]) ? stored[action] : DEFAULT_MEDIA_SHORTCUTS[action]]));
}

// plugins-src/hud/musicSearch.js
var PEAR_URL = "http://127.0.0.1:26538", PEAR_CLIENT_ID = "haxballcito", TOKEN_KEY = "musicSearch.pearToken";
var MusicSearchError = class extends Error {
  constructor(code, message) {
    super(message), this.code = code;
  }
};
function openExternal2(url) {
  for (let scope of typeof window > "u" ? [] : [window, window.parent, window.top])
    try {
      if (scope?.nw?.Shell?.openExternal)
        return scope.nw.Shell.openExternal(url), !0;
    } catch {
    }
  return !1;
}
async function request(path, { method = "GET", body, token, timeout = 6e3 } = {}) {
  let controller = new AbortController(), timer = setTimeout(() => controller.abort(), timeout);
  try {
    return await fetch(`${PEAR_URL}${path}`, {
      method,
      signal: controller.signal,
      headers: { ...body ? { "Content-Type": "application/json" } : {}, ...token ? { Authorization: `Bearer ${token}` } : {} },
      body: body ? JSON.stringify(body) : void 0
    });
  } catch {
    throw new MusicSearchError("offline", "YouTube Music API is not running");
  } finally {
    clearTimeout(timer);
  }
}
async function isPearApiAvailable() {
  try {
    return (await request("/api/v1/song", { token: localStorage.getItem(TOKEN_KEY) || void 0, timeout: 1500 })).status < 500;
  } catch {
    return !1;
  }
}
async function pearToken(refresh = !1) {
  if (!refresh) {
    let saved = localStorage.getItem(TOKEN_KEY);
    if (saved) return saved;
  }
  let response = await request(`/auth/${PEAR_CLIENT_ID}`, { method: "POST", timeout: 6e4 });
  if (response.status === 403) throw new MusicSearchError("denied", "Access denied in YouTube Music");
  if (!response.ok) throw new MusicSearchError("failed", "YouTube Music did not answer");
  let { accessToken } = await response.json();
  if (!accessToken) throw new MusicSearchError("failed", "YouTube Music did not answer");
  return localStorage.setItem(TOKEN_KEY, accessToken), accessToken;
}
async function pearRequest(path, options = {}) {
  let response = await request(path, { ...options, token: await pearToken() });
  if ((response.status === 401 || response.status === 403) && (localStorage.removeItem(TOKEN_KEY), response = await request(path, { ...options, token: await pearToken(!0) })), !response.ok) throw new MusicSearchError("failed", `YouTube Music error ${response.status}`);
  return response;
}
var runsText = (runs) => (runs || []).map((run) => run.text).join("");
function bestThumbnail(renderer) {
  let thumbnails = renderer?.thumbnail?.musicThumbnailRenderer?.thumbnail?.thumbnails || renderer?.thumbnail?.thumbnails || [];
  return thumbnails.length ? thumbnails[Math.min(1, thumbnails.length - 1)].url : "";
}
function findVideoId(node, depth = 0) {
  if (!node || typeof node != "object" || depth > 8) return "";
  if (typeof node.videoId == "string" && node.videoId) return node.videoId;
  for (let value of Object.values(node)) {
    let found = findVideoId(value, depth + 1);
    if (found) return found;
  }
  return "";
}
function fromListItem(item) {
  let columns = (item.flexColumns || []).map((column) => column.musicResponsiveListItemFlexColumnRenderer?.text?.runs || []), title = runsText(columns[0]), details = runsText(columns[1]).split(" \u2022 ").map((part) => part.trim()).filter(Boolean), videoId = item.playlistItemData?.videoId || findVideoId(item.overlay) || findVideoId(columns[0]);
  if (!title || !videoId) return null;
  let kind = details.length > 1 && /^(song|video|canción|vídeo|video musical|episode|episodio)$/i.test(details[0]) ? details.shift() : "";
  return { videoId, title, artist: details[0] || "", detail: details.slice(1).join(" \u2022 "), kind, artwork: bestThumbnail(item) };
}
function fromCard(card) {
  let videoId = card.title?.runs?.[0]?.navigationEndpoint?.watchEndpoint?.videoId || findVideoId(card.thumbnailOverlay), title = runsText(card.title?.runs);
  if (!title || !videoId) return null;
  let details = runsText(card.subtitle?.runs).split(" \u2022 ").map((part) => part.trim()).filter(Boolean), kind = details.length > 1 ? details.shift() : "";
  return { videoId, title, artist: details[0] || "", detail: details.slice(1).join(" \u2022 "), kind, artwork: bestThumbnail(card) };
}
function parsePearSearch(response) {
  let results = [], seen = /* @__PURE__ */ new Set(), add = (result) => {
    result && !seen.has(result.videoId) && (seen.add(result.videoId), results.push(result));
  }, walk = (node, depth = 0) => {
    if (!(!node || typeof node != "object" || depth > 14 || results.length >= 12)) {
      if (node.musicCardShelfRenderer && add(fromCard(node.musicCardShelfRenderer)), node.musicResponsiveListItemRenderer) {
        add(fromListItem(node.musicResponsiveListItemRenderer));
        return;
      }
      for (let value of Array.isArray(node) ? node : Object.values(node)) walk(value, depth + 1);
    }
  };
  return walk(response), results.slice(0, 6);
}
async function searchYouTubeMusic(query) {
  let response = await pearRequest("/api/v1/search", { method: "POST", body: { query } });
  return parsePearSearch(await response.json());
}
async function playYouTubeMusic(videoId) {
  await pearRequest("/api/v1/queue", { method: "POST", body: { videoId, insertPosition: "INSERT_AFTER_CURRENT_VIDEO" } });
  for (let attempt = 0; attempt < 12; attempt++) {
    await new Promise((resolve) => setTimeout(resolve, 250));
    try {
      let response = await pearRequest("/api/v1/queue/next");
      if (response.status === 200 && (await response.json())?.videoId === videoId) break;
    } catch {
    }
  }
  await pearRequest("/api/v1/next", { method: "POST" });
}
function openSpotifySearch(query) {
  return openExternal2(`spotify:search:${encodeURIComponent(query)}`);
}
var YOUTUBE_APP = /youtube|ytmusic|pear/i, SPOTIFY_APP = /spotify/i;
async function pickSearchService(app) {
  return SPOTIFY_APP.test(app || "") ? "spotify" : await isPearApiAvailable() ? "youtube" : YOUTUBE_APP.test(app || "") ? "youtube-setup" : "spotify";
}

// plugins-src/hud/HudOverlay.jsx
var WEATHER_REFRESH_MS = 900 * 1e3, SNAP_POINTS = [0, 25, 50, 75, 96], WIDGET_IDS2 = Object.keys(HUD_WIDGET_DEFINITIONS), weatherIcons = { 0: "\u2600", 1: "\u{1F324}", 2: "\u26C5", 3: "\u2601", 45: "\u{1F32B}", 48: "\u{1F32B}", 51: "\u{1F326}", 53: "\u{1F326}", 55: "\u{1F327}", 61: "\u{1F327}", 63: "\u{1F327}", 65: "\u{1F327}", 71: "\u{1F328}", 73: "\u{1F328}", 75: "\u2744", 80: "\u{1F326}", 81: "\u{1F327}", 82: "\u26C8", 95: "\u26C8", 96: "\u26C8", 99: "\u26C8" };
function colorWithOpacity(hex, opacity) {
  let value = String(hex || "#111619").replace("#", ""), full = value.length === 3 ? value.split("").map((item) => item + item).join("") : value.padEnd(6, "0"), number = Number.parseInt(full, 16);
  return `rgba(${number >> 16 & 255}, ${number >> 8 & 255}, ${number & 255}, ${opacity})`;
}
function formatKey(code, fallback) {
  return code ? code.startsWith("Key") ? code.slice(3) : code.startsWith("Digit") ? code.slice(5) : { ArrowUp: "\u2191", ArrowDown: "\u2193", ArrowLeft: "\u2190", ArrowRight: "\u2192", Space: "SPACE" }[code] || (code.startsWith("Mouse") ? `M${Number(code.slice(5)) + 1}` : code.replace("Left", "").replace("Right", "").toUpperCase()) : fallback;
}
var fixed = (value, digits = 0) => Number.isFinite(value) ? value.toFixed(digits) : "N/D";
function formatMatchTime(seconds) {
  let safe = Math.max(0, Math.floor(seconds || 0));
  return `${Math.floor(safe / 60)}:${String(safe % 60).padStart(2, "0")}`;
}
function Metric({ label, value, suffix = "" }) {
  return /* @__PURE__ */ jsxs("span", { children: [
    /* @__PURE__ */ jsx("small", { children: label }),
    /* @__PURE__ */ jsx("strong", { children: value == null ? "N/D" : `${value}${suffix}` })
  ] });
}
var KEY_ACTIONS = ["up", "left", "down", "right", "kick"], KeystrokesWidget = memo(function({ keys, options = {} }) {
  let keyRefs = useRef({}), layout = options.layout || "classic", showKick = options.showKick !== !1, configuredKickKeys = keys?.kick || [], displayedKickKey = configuredKickKeys.includes(options.kickKey) ? options.kickKey : configuredKickKeys[0];
  useEffect(() => {
    let actionsByCode = /* @__PURE__ */ new Map();
    KEY_ACTIONS.forEach((action) => (keys?.[action] || []).forEach((code) => {
      actionsByCode.has(code) || actionsByCode.set(code, []), actionsByCode.get(code).push(action);
    }));
    let pressed = Object.fromEntries(KEY_ACTIONS.map((action) => [action, /* @__PURE__ */ new Set()])), render = (action) => keyRefs.current[action]?.classList.toggle("active", pressed[action].size > 0), change = (code, active) => {
      let actions = actionsByCode.get(code);
      actions && actions.forEach((action) => {
        let set = pressed[action], had = set.has(code);
        active !== had && (active ? set.add(code) : set.delete(code), render(action));
      });
    }, down = (event) => {
      event.repeat || change(event.code, !0);
    }, up = (event) => change(event.code, !1), mouseDown = (event) => change(`Mouse${event.button}`, !0), mouseUp = (event) => change(`Mouse${event.button}`, !1), reset = () => KEY_ACTIONS.forEach((action) => {
      pressed[action].clear(), render(action);
    });
    return reset(), window.addEventListener("keydown", down), window.addEventListener("keyup", up), window.addEventListener("mousedown", mouseDown), window.addEventListener("mouseup", mouseUp), window.addEventListener("blur", reset), () => {
      window.removeEventListener("keydown", down), window.removeEventListener("keyup", up), window.removeEventListener("mousedown", mouseDown), window.removeEventListener("mouseup", mouseUp), window.removeEventListener("blur", reset);
    };
  }, [keys, layout, showKick]);
  let key = (action, fallback, wide = !1, displayedCode) => /* @__PURE__ */ jsx("span", { ref: (element) => {
    keyRefs.current[action] = element;
  }, className: `hud-key${wide ? " hud-key--wide" : ""}`, children: formatKey(displayedCode || keys?.[action]?.[0], fallback) }), style = { "--hud-key-size": `${options.keySize || 25}px`, "--hud-key-active": options.pressedColor || "#8ed2ab" };
  return layout === "horizontal" ? /* @__PURE__ */ jsxs("div", { className: "hud-keystrokes hud-keystrokes--horizontal", style, children: [
    key("up", "W"),
    key("left", "A"),
    key("down", "S"),
    key("right", "D"),
    showKick && key("kick", "X", !0, displayedKickKey)
  ] }) : /* @__PURE__ */ jsxs("div", { className: "hud-keystrokes", style, children: [
    /* @__PURE__ */ jsx("div", { children: key("up", "W") }),
    /* @__PURE__ */ jsxs("div", { children: [
      key("left", "A"),
      key("down", "S"),
      key("right", "D")
    ] }),
    showKick && /* @__PURE__ */ jsx("div", { children: key("kick", "X", !0, displayedKickKey) })
  ] });
}), TeamShirtCanvas = memo(function({ palette, team }) {
  let canvasRef = useRef(null);
  return useEffect(() => {
    let context = canvasRef.current?.getContext("2d");
    if (!context) return;
    let colors = palette?.colors?.length ? palette.colors : [team === "red" ? "#E56E56" : "#5689E5"];
    context.clearRect(0, 0, 36, 36), context.save(), context.beginPath(), context.arc(18, 18, 15, 0, Math.PI * 2), context.clip(), context.translate(18, 18), context.rotate(Math.PI * (palette?.angle || 0) / 128), context.translate(-18, -18);
    let stripeWidth = 48 / colors.length;
    colors.forEach((color, index) => {
      context.fillStyle = color, context.fillRect(-6 + stripeWidth * index, -6, stripeWidth + 1, 48);
    }), context.restore(), context.beginPath(), context.arc(18, 18, 15, 0, Math.PI * 2), context.strokeStyle = "rgba(255,255,255,.7)", context.lineWidth = 1.5, context.stroke(), context.fillStyle = palette?.text || "#FFFFFF", context.font = "800 10px Open Sans, sans-serif", context.textAlign = "center", context.textBaseline = "middle", context.fillText(team === "red" ? "R" : "B", 18, 18);
  }, [palette, team]), /* @__PURE__ */ jsx("canvas", { ref: canvasRef, className: "hud-shirt-canvas", width: "36", height: "36", "aria-label": `${team} shirt preview` });
});
function TeamColorsWidget({ store }) {
  let teamColors = useHudValue(store, "teamColors");
  return /* @__PURE__ */ jsx("div", { className: "hud-team-colors", children: ["red", "blue"].map((team) => /* @__PURE__ */ jsxs("div", { className: "hud-team-palette", children: [
    /* @__PURE__ */ jsx(TeamShirtCanvas, { team, palette: teamColors[team] }),
    /* @__PURE__ */ jsxs("span", { children: [
      /* @__PURE__ */ jsx("strong", { children: team.toUpperCase() }),
      /* @__PURE__ */ jsx("small", { children: teamColors[team].colors.join(" / ") })
    ] })
  ] }, team)) });
}
function NickWidget({ store }) {
  let name = useHudValue(store, "playerName");
  return /* @__PURE__ */ jsxs(Fragment2, { children: [
    /* @__PURE__ */ jsx("span", { className: "hud-widget__label", children: "NICK" }),
    /* @__PURE__ */ jsx("strong", { children: name || "--" })
  ] });
}
function AvatarWidget({ store }) {
  let avatar = useHudValue(store, "playerAvatar");
  return /* @__PURE__ */ jsxs(Fragment2, { children: [
    /* @__PURE__ */ jsx("span", { className: "hud-avatar", children: avatar || "?" }),
    /* @__PURE__ */ jsx("strong", { children: "Avatar" })
  ] });
}
function MapWidget({ store }) {
  let map = useHudValue(store, "map");
  return /* @__PURE__ */ jsxs(Fragment2, { children: [
    /* @__PURE__ */ jsx("span", { className: "hud-widget__label", children: "MAP" }),
    /* @__PURE__ */ jsx("strong", { children: map })
  ] });
}
function LatencyWidget({ store, options = {}, language, detailsUp }) {
  let latency = useHudValue(store, "latency"), playerPing = useHudValue(store, "playerPing"), transportPing = useHudValue(store, "transportPing"), jitter = useHudValue(store, "jitter"), packetLoss = useHudValue(store, "packetLoss"), isHost = useHudValue(store, "isHost"), text2 = pingText(language), ping = isHost ? 0 : latency ?? playerPing, level = isHost ? 0 : pingLevel(ping), colored = options.showColors === !0, color = !colored || level == null ? void 0 : PING_LEVEL_COLORS[level], quality = isHost ? 0 : connectionLevel({ ping, jitter, packetLoss }), ms = (value2, digits = 0) => Number.isFinite(value2) ? `${value2.toFixed(digits)} ms` : text2.na, value = isHost ? text2.host : options.showBars === !0 ? /* @__PURE__ */ jsx("span", { className: "hud-ping__bars", "aria-label": Number.isFinite(ping) ? `${ping} ms` : text2.na, children: [0, 1, 2, 3].map((bar) => /* @__PURE__ */ jsx("i", { style: level != null && bar < 4 - level ? { background: color || "currentColor" } : void 0 }, bar)) }) : Number.isFinite(ping) ? `${ping} ms` : "N/D";
  return /* @__PURE__ */ jsxs(Fragment2, { children: [
    /* @__PURE__ */ jsxs("span", { children: [
      /* @__PURE__ */ jsx("small", { children: "PING" }),
      /* @__PURE__ */ jsx("strong", { style: { color }, children: value })
    ] }),
    options.showStatus === !0 && !isHost && level != null && /* @__PURE__ */ jsxs("span", { children: [
      /* @__PURE__ */ jsx("small", { children: text2.status }),
      /* @__PURE__ */ jsx("strong", { style: { color }, children: text2.levels[level] })
    ] }),
    options.showQuality === !0 && quality != null && /* @__PURE__ */ jsxs("span", { children: [
      /* @__PURE__ */ jsx("small", { children: text2.connection }),
      /* @__PURE__ */ jsx("strong", { style: { color: colored ? PING_LEVEL_COLORS[quality] : void 0 }, children: text2.levels[quality] })
    ] }),
    options.showDetails === !0 && /* @__PURE__ */ jsx("div", { className: `hud-ping__details${detailsUp ? " hud-ping__details--up" : ""}`, children: isHost ? /* @__PURE__ */ jsx("span", { children: text2.hostNote }) : /* @__PURE__ */ jsxs(Fragment2, { children: [
      /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx("small", { children: text2.ping }),
        /* @__PURE__ */ jsx("b", { children: ms(latency) })
      ] }),
      /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx("small", { children: text2.players }),
        /* @__PURE__ */ jsx("b", { children: ms(playerPing) })
      ] }),
      /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx("small", { children: text2.transport }),
        /* @__PURE__ */ jsx("b", { children: ms(transportPing) })
      ] }),
      /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx("small", { children: text2.jitter }),
        /* @__PURE__ */ jsx("b", { children: ms(jitter, 1) })
      ] }),
      /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx("small", { children: text2.loss }),
        /* @__PURE__ */ jsx("b", { children: Number.isFinite(packetLoss) ? `${packetLoss.toFixed(1)}%` : text2.na })
      ] })
    ] }) })
  ] });
}
function NetworkWidget({ store }) {
  let packetLoss = useHudValue(store, "packetLoss"), choke = useHudValue(store, "choke"), jitter = useHudValue(store, "jitter");
  return /* @__PURE__ */ jsxs(Fragment2, { children: [
    /* @__PURE__ */ jsx(Metric, { label: "LOSS", value: fixed(packetLoss, 1), suffix: "%" }),
    /* @__PURE__ */ jsx(Metric, { label: "CHOKE", value: fixed(choke, 1), suffix: "%" }),
    /* @__PURE__ */ jsx(Metric, { label: "JITTER", value: fixed(jitter, 1), suffix: " ms" })
  ] });
}
function FpsWidget({ store }) {
  return /* @__PURE__ */ jsx(Metric, { label: "FPS", value: useHudValue(store, "fps") });
}
function InputLagWidget({ store }) {
  return /* @__PURE__ */ jsx(Metric, { label: "INPUT", value: fixed(useHudValue(store, "inputLag"), 1), suffix: " ms" });
}
function RenderWidget({ store }) {
  return /* @__PURE__ */ jsx(Metric, { label: "RENDER", value: fixed(useHudValue(store, "renderTime"), 2), suffix: " ms" });
}
var SYSTEM_LABELS = { cpu: "CPU", gpu: "GPU", memory: "RAM", processMemory: "APP", vram: "VRAM", temperature: "TEMP", battery: "BAT" }, SYSTEM_SUFFIX = { cpu: "%", gpu: "%", memory: "%", processMemory: " MB", vram: " MB", temperature: "\xB0C", battery: "%" };
function SystemMetric({ store, id, showUnavailable }) {
  let value = useHudValue(store, id);
  return !showUnavailable && value == null ? null : /* @__PURE__ */ jsx(Metric, { label: SYSTEM_LABELS[id], value: value == null ? null : Math.round(value), suffix: SYSTEM_SUFFIX[id] });
}
function SystemWidget({ store, enabled, options = {} }) {
  let metrics = Object.keys(SYSTEM_LABELS).filter((id) => enabled?.[id]);
  return /* @__PURE__ */ jsxs("div", { className: `hud-system${options.layout === "grid" ? " hud-system--grid" : ""}`, children: [
    options.showTitle !== !1 && /* @__PURE__ */ jsx("strong", { className: "hud-system__title", children: "SYSTEM" }),
    metrics.map((id) => /* @__PURE__ */ jsx(SystemMetric, { store, id, showUnavailable: options.showUnavailable !== !1 }, id))
  ] });
}
function MatchWidget({ store }) {
  let red = useHudValue(store, "matchRed"), blue = useHudValue(store, "matchBlue"), time = useHudValue(store, "matchTime");
  return /* @__PURE__ */ jsxs(Fragment2, { children: [
    /* @__PURE__ */ jsx("strong", { className: "hud-match-red", children: red }),
    /* @__PURE__ */ jsx("span", { children: "\u2014" }),
    /* @__PURE__ */ jsx("strong", { className: "hud-match-blue", children: blue }),
    /* @__PURE__ */ jsx("span", { children: formatMatchTime(time) })
  ] });
}
function PossessionWidget({ store }) {
  let red = useHudValue(store, "possessionRed"), blue = useHudValue(store, "possessionBlue");
  return /* @__PURE__ */ jsxs(Fragment2, { children: [
    /* @__PURE__ */ jsx(Metric, { label: "RED POS", value: red, suffix: "%" }),
    /* @__PURE__ */ jsx(Metric, { label: "BLUE POS", value: blue, suffix: "%" })
  ] });
}
function ClockWidget() {
  let format = () => (/* @__PURE__ */ new Date()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), [time, setTime] = useState(format);
  return useEffect(() => {
    let interval = setInterval(() => setTime(format()), 1e3);
    return () => clearInterval(interval);
  }, []), /* @__PURE__ */ jsxs(Fragment2, { children: [
    /* @__PURE__ */ jsx("span", { className: "hud-widget__icon", children: "\u25F7" }),
    /* @__PURE__ */ jsx("strong", { children: time })
  ] });
}
function useWeather(geo, enabled) {
  let [weather, setWeather] = useState(null);
  return useEffect(() => {
    if (!enabled) return;
    let latitude = Number(geo?.lat), longitude = Number(geo?.lon);
    if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) {
      setWeather({ error: "No location" });
      return;
    }
    let cancelled = !1, load = async () => {
      try {
        let params = new URLSearchParams({ latitude: String(latitude), longitude: String(longitude), current: "temperature_2m,weather_code", timezone: "auto" }), result = await (await fetch(`https://api.open-meteo.com/v1/forecast?${params}`)).json();
        cancelled || setWeather(result.current || { error: "Unavailable" });
      } catch {
        cancelled || setWeather({ error: "Unavailable" });
      }
    };
    load();
    let interval = setInterval(load, WEATHER_REFRESH_MS);
    return () => {
      cancelled = !0, clearInterval(interval);
    };
  }, [enabled, geo?.lat, geo?.lon]), weather;
}
function WeatherWidget({ geo }) {
  let weather = useWeather(geo, !0);
  return weather?.temperature_2m != null ? /* @__PURE__ */ jsxs(Fragment2, { children: [
    /* @__PURE__ */ jsx("span", { children: weatherIcons[weather.weather_code] || "\u{1F321}" }),
    /* @__PURE__ */ jsxs("strong", { children: [
      Math.round(weather.temperature_2m),
      "\xB0C"
    ] })
  ] }) : /* @__PURE__ */ jsxs(Fragment2, { children: [
    /* @__PURE__ */ jsx("span", { children: "\u{1F321}" }),
    /* @__PURE__ */ jsx("strong", { children: weather?.error || "Loading" })
  ] });
}
var MEDIA_SUPPORTED = isMediaControlSupported(), MEDIA_ERRORS = { "no-player": "No player open", "no-audio": "App is silent", timeout: "No answer", unsupported: "Windows only", blocked: "PowerShell blocked", failed: "Failed" }, MEDIA_FEEDBACK_MS = 1600, stopPointer = (event) => {
  event.preventDefault(), event.stopPropagation();
}, SEARCH_SERVICES = { youtube: "YouTube Music", spotify: "Spotify" }, keepKeysHere = (event) => event.stopPropagation();
function MusicSearch({ app, onClose }) {
  let [query, setQuery] = useState(""), [service, setService] = useState(null), [state, setState] = useState({ status: "idle", results: [], searched: "" }), [index, setIndex] = useState(0), inputRef = useRef(null);
  useEffect(() => {
    inputRef.current?.focus();
    let cancelled = !1;
    return pickSearchService(app).then((picked) => {
      cancelled || setService(picked);
    }), () => {
      cancelled = !0;
    };
  }, [app]);
  let close = () => {
    onClose(), document.querySelector("canvas")?.focus();
  }, play = async (result) => {
    setState((current) => ({ ...current, status: "playing" }));
    try {
      await playYouTubeMusic(result.videoId), close();
    } catch (error) {
      setState((current) => ({ ...current, status: "error", error: error.message }));
    }
  }, run = async () => {
    let text2 = query.trim();
    if (!(!text2 || !service)) {
      if (service === "spotify") {
        openSpotifySearch(text2), close();
        return;
      }
      if (service !== "youtube-setup") {
        if (state.status === "done" && state.searched === text2 && state.results[index]) {
          play(state.results[index]);
          return;
        }
        setState({ status: "loading", results: [], searched: text2 });
        try {
          let results = await searchYouTubeMusic(text2);
          setState({ status: results.length ? "done" : "empty", results, searched: text2 }), setIndex(0);
        } catch (error) {
          setState({ status: "error", results: [], searched: text2, error: error.code === "offline" ? "YouTube Music API is not running" : error.message });
        }
      }
    }
  }, onKeyDown = (event) => {
    event.stopPropagation(), event.key === "Escape" ? (event.preventDefault(), close()) : event.key === "Enter" ? (event.preventDefault(), run()) : event.key === "ArrowDown" && state.results.length ? (event.preventDefault(), setIndex((value) => (value + 1) % state.results.length)) : event.key === "ArrowUp" && state.results.length && (event.preventDefault(), setIndex((value) => (value - 1 + state.results.length) % state.results.length));
  }, switchTo = (next) => {
    setService(next === "youtube" ? "youtube" : "spotify"), setState({ status: "idle", results: [], searched: "" }), inputRef.current?.focus();
  }, youtube = service === "youtube" || service === "youtube-setup";
  return /* @__PURE__ */ jsxs("div", { className: "hud-music-search", onMouseDown: keepKeysHere, onMouseUp: keepKeysHere, onPointerDown: keepKeysHere, children: [
    /* @__PURE__ */ jsxs("div", { className: "hud-music-search__services", children: [
      Object.entries(SEARCH_SERVICES).map(([id, label]) => /* @__PURE__ */ jsx("button", { type: "button", className: (id === "youtube" ? youtube : service === id) ? "active" : "", onMouseDown: (event) => event.preventDefault(), onClick: () => switchTo(id), children: label }, id)),
      /* @__PURE__ */ jsx("button", { type: "button", className: "hud-music-search__close", title: "Close (Esc)", onMouseDown: (event) => event.preventDefault(), onClick: close, children: "\u2715" })
    ] }),
    /* @__PURE__ */ jsx(
      "input",
      {
        ref: inputRef,
        value: query,
        placeholder: service === "spotify" ? "Search in Spotify\u2026 (Enter)" : "Search a song\u2026 (Enter)",
        spellCheck: !1,
        autoComplete: "off",
        onChange: (event) => setQuery(event.target.value),
        onKeyDown,
        onKeyUp: keepKeysHere
      }
    ),
    service === "youtube-setup" && /* @__PURE__ */ jsx("p", { children: "Turn on the API Server plugin in YouTube Music (Plugins \u2192 API Server), then search again. The first search asks you to allow this app there." }),
    service === "spotify" && /* @__PURE__ */ jsx("p", { children: "Spotify Free has no search API: Enter opens the search in the Spotify app." }),
    state.status === "loading" && /* @__PURE__ */ jsx("p", { children: "Searching\u2026" }),
    state.status === "playing" && /* @__PURE__ */ jsx("p", { children: "Starting\u2026" }),
    state.status === "empty" && /* @__PURE__ */ jsx("p", { children: "No songs found" }),
    state.status === "error" && /* @__PURE__ */ jsx("p", { className: "hud-music-search__error", children: state.error }),
    state.results.length > 0 && /* @__PURE__ */ jsx("div", { className: "hud-music-search__results", children: state.results.map((result, position) => /* @__PURE__ */ jsxs(
      "button",
      {
        type: "button",
        className: position === index ? "active" : "",
        onMouseDown: (event) => event.preventDefault(),
        onMouseEnter: () => setIndex(position),
        onClick: () => play(result),
        children: [
          result.artwork ? /* @__PURE__ */ jsx("img", { src: result.artwork, alt: "" }) : /* @__PURE__ */ jsx("span", { className: "hud-music-search__art", children: "\u266B" }),
          /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("strong", { children: result.title }),
            /* @__PURE__ */ jsx("small", { children: [result.artist, result.detail].filter(Boolean).join(" \u2022 ") })
          ] })
        ]
      },
      result.videoId
    )) })
  ] });
}
function MusicControls({ app, playing, shortcuts, groups }) {
  let [searching, setSearching] = useState(!1);
  useEffect(() => subscribeSearchRequests(() => setSearching(!0)), []);
  let [audio, setAudio] = useState(null), [notice, setNotice] = useState(""), volumeShownRef = useRef(groups.volume);
  volumeShownRef.current = groups.volume, useEffect(() => {
    if (setAudio(null), !groups.volume) return;
    let cancelled = !1;
    return sendMediaCommand("status", app).then((result) => {
      !cancelled && result.ok && setAudio({ volume: result.volume, muted: result.muted });
    }), () => {
      cancelled = !0;
    };
  }, [app, groups.volume]), useEffect(() => {
    let timer, unsubscribe = subscribeMediaFeedback((result) => {
      clearTimeout(timer), result.ok && result.volume != null && setAudio({ volume: result.volume, muted: result.muted });
      let text2 = result.ok ? result.volume != null && !volumeShownRef.current ? result.muted ? "Music muted" : `Music ${result.volume}%` : "" : MEDIA_ERRORS[result.error] || "Failed";
      setNotice(text2), text2 && (timer = setTimeout(() => setNotice(""), MEDIA_FEEDBACK_MS));
    });
    return () => {
      unsubscribe(), clearTimeout(timer);
    };
  }, []);
  let hint = (action) => {
    let keys = shortcuts?.[action];
    return keys?.length ? ` (${formatShortcut(keys[0])})` : "";
  }, button = (action, label, icon, extra = "") => /* @__PURE__ */ jsx(
    "button",
    {
      type: "button",
      className: `hud-music__control${extra}`,
      title: `${label}${hint(action)}`,
      "aria-label": label,
      onMouseDown: stopPointer,
      onMouseUp: stopPointer,
      onPointerDown: stopPointer,
      onClick: (event) => {
        event.stopPropagation(), sendMediaCommand(action, app);
      },
      children: icon
    }
  ), muted = audio?.muted, status = notice || (groups.volume && audio ? muted ? "Muted" : `${audio.volume}%` : ""), showRow = groups.player || groups.volume || groups.search || !!status;
  return /* @__PURE__ */ jsxs(Fragment2, { children: [
    showRow && /* @__PURE__ */ jsxs("div", { className: "hud-music__controls", children: [
      groups.player && /* @__PURE__ */ jsxs(Fragment2, { children: [
        button("previous", "Previous track", "\u23EE"),
        button("toggle", playing ? "Pause" : "Play", playing ? "\u23F8" : "\u25B6", " hud-music__control--main"),
        button("next", "Next track", "\u23ED")
      ] }),
      groups.player && groups.volume && /* @__PURE__ */ jsx("span", { className: "hud-music__divider" }),
      groups.volume && /* @__PURE__ */ jsxs(Fragment2, { children: [
        button("volumeDown", "Music volume down", "\u2212"),
        button("mute", muted ? "Unmute music" : "Mute music", muted ? "\u{1F507}" : "\u{1F50A}", muted ? " active" : ""),
        button("volumeUp", "Music volume up", "+")
      ] }),
      status && /* @__PURE__ */ jsx("span", { className: "hud-music__volume", children: status }),
      groups.search && /* @__PURE__ */ jsxs(Fragment2, { children: [
        (groups.player || groups.volume) && /* @__PURE__ */ jsx("span", { className: "hud-music__divider" }),
        /* @__PURE__ */ jsx(
          "button",
          {
            type: "button",
            className: `hud-music__control hud-music__control--search${searching ? " active" : ""}`,
            title: `Search song${hint("search")}`,
            "aria-label": "Search song",
            onMouseDown: stopPointer,
            onMouseUp: stopPointer,
            onPointerDown: stopPointer,
            onClick: (event) => {
              event.stopPropagation(), setSearching((value) => !value);
            },
            children: "\u2315"
          }
        )
      ] })
    ] }),
    searching && /* @__PURE__ */ jsx(MusicSearch, { app, onClose: () => setSearching(!1) })
  ] });
}
var MUSIC_DESIGNS = [
  ["classic", "Classic"],
  ["compact", "Compact (one line)"],
  ["card", "Card (big cover)"],
  ["wide", "Wide (cover beside buttons)"],
  ["vinyl", "Vinyl (spinning cover)"],
  ["pill", "Pill (rounded)"],
  ["neon", "Neon (glow)"],
  ["equalizer", "Equalizer (moving bars)"],
  ["minimal", "Minimal (text only)"]
], MUSIC_COVER_BACKGROUNDS = [["off", "Off"], ["blur", "Blurred cover"], ["color", "Cover color"]], MUSIC_ARTWORK_SHAPES = [["auto", "Design default"], ["square", "Square"], ["rounded", "Rounded"], ["circle", "Circle"]], ARTWORK_RADIUS = { square: "0", rounded: "8px", circle: "50%" }, musicDesign = (options) => MUSIC_DESIGNS.some(([id]) => id === options.design) ? options.design : "classic", coverColorCache = /* @__PURE__ */ new Map();
function useCoverColor(url, enabled) {
  let [color, setColor] = useState(() => url && coverColorCache.get(url) || "");
  return useEffect(() => {
    if (!enabled || !url) {
      setColor("");
      return;
    }
    if (coverColorCache.has(url)) {
      setColor(coverColorCache.get(url));
      return;
    }
    let cancelled = !1, image = new Image();
    return image.crossOrigin = "anonymous", image.onload = () => {
      let result = "";
      try {
        let canvas = document.createElement("canvas");
        canvas.width = canvas.height = 16;
        let context = canvas.getContext("2d", { willReadFrequently: !0 });
        context.drawImage(image, 0, 0, 16, 16);
        let data = context.getImageData(0, 0, 16, 16).data, r = 0, g = 0, b = 0, n = 0;
        for (let i = 0; i < data.length; i += 4)
          data[i + 3] < 128 || (r += data[i], g += data[i + 1], b += data[i + 2], n++);
        if (n) {
          let scale = Math.min(1, 150 / Math.max(1, r / n, g / n, b / n));
          result = `rgb(${Math.round(r / n * scale)}, ${Math.round(g / n * scale)}, ${Math.round(b / n * scale)})`;
        }
      } catch {
        result = "";
      }
      coverColorCache.set(url, result), cancelled || setColor(result);
    }, image.onerror = () => {
      coverColorCache.set(url, ""), cancelled || setColor("");
    }, image.src = url, () => {
      cancelled = !0;
    };
  }, [url, enabled]), enabled ? color : "";
}
function MusicText({ as = "span", text: text2, scroll }) {
  let ref = useRef(null), [overflow, setOverflow] = useState(0);
  useLayoutEffect(() => {
    let element = ref.current;
    if (!scroll || !element) {
      setOverflow(0);
      return;
    }
    let measure = () => {
      let inner = element.firstElementChild;
      setOverflow(inner ? Math.max(0, Math.ceil(inner.getBoundingClientRect().width / (element.getBoundingClientRect().width / element.clientWidth || 1)) - element.clientWidth) : 0);
    };
    if (measure(), typeof ResizeObserver != "function") return;
    let observer = new ResizeObserver(measure);
    return observer.observe(element), () => observer.disconnect();
  }, [scroll, text2]);
  let moving = scroll && overflow > 2;
  return react_default.createElement(as, {
    ref,
    title: text2,
    className: moving ? "hud-music__marquee" : void 0,
    style: moving ? { "--hud-marquee-shift": `-${overflow}px`, "--hud-marquee-time": `${Math.max(4, overflow / 18 + 3)}s` } : void 0
  }, /* @__PURE__ */ jsx("span", { children: text2 }));
}
function MusicWidget({ options = {}, onOptionsChange, mediaShortcuts: shortcuts }) {
  let music = useMusicNowPlaying(options, !0, onOptionsChange), track = music.track, app = isLocalMusicProvider(musicProvider(options)) && track?.app || "", groups = musicButtonGroups(options), controls = MEDIA_SUPPORTED;
  useEffect(() => {
    setMediaTarget(app);
  }, [app]), useEffect(() => () => setMediaTarget(""), []);
  let showTrack = track && (track.nowPlaying || track.paused || options.showLastPlayed !== !1), controlBar = controls && /* @__PURE__ */ jsx(MusicControls, { app, playing: !!track?.nowPlaying, shortcuts, groups }), design = musicDesign(options), coverBackground = MUSIC_COVER_BACKGROUNDS.some(([id]) => id === options.coverBackground) ? options.coverBackground : "off", artwork = showTrack ? track.artwork : "", coverColor = useCoverColor(artwork, coverBackground === "color"), scroll = options.scrollText === !0, wrapClass = `hud-music-wrap hud-music-wrap--${design}${track?.nowPlaying ? " hud-music-wrap--playing" : ""}${coverBackground !== "off" && artwork ? ` hud-music-wrap--cover-${coverBackground}` : ""}${options.animateInGame === !0 ? " hud-music-wrap--animated" : ""}`, wrapStyle = {};
  options.accentColor && (wrapStyle["--hud-music-accent"] = options.accentColor), coverBackground === "blur" && artwork && (wrapStyle["--hud-music-cover"] = `url("${String(artwork).replace(/["\\]/g, "\\$&")}")`), coverBackground === "color" && coverColor && (wrapStyle["--hud-music-cover-color"] = coverColor);
  let artworkStyle = {};
  options.artworkSize && design !== "card" && Object.assign(artworkStyle, { width: options.artworkSize, height: options.artworkSize, flexBasis: options.artworkSize, fontSize: Math.round(options.artworkSize * 0.45) }), ARTWORK_RADIUS[options.artworkShape] && (artworkStyle.borderRadius = ARTWORK_RADIUS[options.artworkShape]);
  let label = options.showLabel !== !1, bars = design === "equalizer" && /* @__PURE__ */ jsxs("span", { className: "hud-music__eq", "aria-hidden": "true", children: [
    /* @__PURE__ */ jsx("i", {}),
    /* @__PURE__ */ jsx("i", {}),
    /* @__PURE__ */ jsx("i", {}),
    /* @__PURE__ */ jsx("i", {})
  ] });
  return showTrack ? /* @__PURE__ */ jsxs("div", { className: wrapClass, style: wrapStyle, children: [
    /* @__PURE__ */ jsxs("div", { className: "hud-music", children: [
      options.showArtwork !== !1 && (track.artwork ? /* @__PURE__ */ jsx("img", { className: "hud-music__artwork", src: track.artwork, alt: "", style: artworkStyle }) : /* @__PURE__ */ jsx("span", { className: "hud-music__artwork hud-music__artwork--placeholder", style: artworkStyle, children: "\u266B" })),
      /* @__PURE__ */ jsxs("span", { className: "hud-music__copy", children: [
        (label || bars) && /* @__PURE__ */ jsxs("small", { children: [
          bars,
          label && (track.nowPlaying ? "NOW PLAYING" : track.paused ? "PAUSED" : "LAST PLAYED")
        ] }),
        /* @__PURE__ */ jsx(MusicText, { as: "strong", text: track.title, scroll }),
        /* @__PURE__ */ jsx(MusicText, { text: track.artist, scroll }),
        options.showAlbum !== !1 && track.album && /* @__PURE__ */ jsx(MusicText, { as: "em", text: track.album, scroll })
      ] })
    ] }),
    controlBar
  ] }) : /* @__PURE__ */ jsxs("div", { className: wrapClass, style: wrapStyle, children: [
    /* @__PURE__ */ jsxs("div", { className: "hud-music hud-music--empty", children: [
      /* @__PURE__ */ jsx("span", { className: "hud-music__note", children: "\u266B" }),
      /* @__PURE__ */ jsxs("span", { children: [
        label && /* @__PURE__ */ jsx("small", { children: "MUSIC" }),
        /* @__PURE__ */ jsx("strong", { children: music.message })
      ] })
    ] }),
    controlBar
  ] });
}
function renderWidgetContent(id, widget, context) {
  let { store, stats } = context;
  switch (id) {
    case "keystrokes":
      return /* @__PURE__ */ jsx(KeystrokesWidget, { keys: context.keys, options: widget.options });
    case "nick":
      return /* @__PURE__ */ jsx(NickWidget, { store });
    case "avatar":
      return /* @__PURE__ */ jsx(AvatarWidget, { store });
    case "room":
      return /* @__PURE__ */ jsxs(Fragment2, { children: [
        /* @__PURE__ */ jsx("span", { className: "hud-widget__label", children: "ROOM" }),
        /* @__PURE__ */ jsx("strong", { children: context.roomName || "--" })
      ] });
    case "map":
      return /* @__PURE__ */ jsx(MapWidget, { store });
    case "teamColors":
      return /* @__PURE__ */ jsx(TeamColorsWidget, { store });
    case "latency":
      return /* @__PURE__ */ jsx(LatencyWidget, { store, options: widget.options, language: context.language, detailsUp: widget.y > 60 });
    case "network":
      return /* @__PURE__ */ jsx(NetworkWidget, { store });
    case "extrapolation":
      return /* @__PURE__ */ jsx(Metric, { label: "EXTRAP", value: context.extrapolation ?? 0, suffix: " ms" });
    case "handicap":
      return /* @__PURE__ */ jsx(Metric, { label: "HANDICAP", value: context.handicap ?? 0, suffix: " ms" });
    case "fps":
      return /* @__PURE__ */ jsx(FpsWidget, { store });
    case "inputLag":
      return /* @__PURE__ */ jsx(InputLagWidget, { store });
    case "render":
      return /* @__PURE__ */ jsx(RenderWidget, { store });
    case "system":
      return /* @__PURE__ */ jsx(SystemWidget, { store, enabled: context.systemMetrics, options: widget.options });
    case "match":
      return /* @__PURE__ */ jsx(MatchWidget, { store });
    case "possession":
      return /* @__PURE__ */ jsx(PossessionWidget, { store });
    case "shots":
      return /* @__PURE__ */ jsxs(Fragment2, { children: [
        /* @__PURE__ */ jsx(Metric, { label: "RED SHOTS", value: stats.shots.red }),
        /* @__PURE__ */ jsx(Metric, { label: "BLUE SHOTS", value: stats.shots.blue })
      ] });
    case "streak":
      return /* @__PURE__ */ jsxs(Fragment2, { children: [
        /* @__PURE__ */ jsx("span", { className: "hud-widget__label", children: "STREAK" }),
        /* @__PURE__ */ jsx("strong", { className: stats.streak.teamId === 1 ? "hud-match-red" : "hud-match-blue", children: stats.streak.count ? `${stats.streak.teamId === 1 ? "RED" : "BLUE"} \xD7${stats.streak.count}` : "--" })
      ] });
    case "goalFeed":
      return /* @__PURE__ */ jsxs("div", { className: "hud-goal-feed", children: [
        /* @__PURE__ */ jsx("strong", { children: "GOALS" }),
        stats.goals.length ? stats.goals.slice(-4).reverse().map((goal) => /* @__PURE__ */ jsxs("span", { className: goal.teamId === 1 ? "hud-match-red" : "hud-match-blue", children: [
          goal.name,
          goal.ownGoal ? " (OG)" : ""
        ] }, goal.id)) : /* @__PURE__ */ jsx("span", { children: "--" })
      ] });
    case "ballSpeed":
      return /* @__PURE__ */ jsx(Metric, { label: "BALL SPEED", value: Math.round(stats.ballSpeed || 0), suffix: " px/s" });
    case "clock":
      return /* @__PURE__ */ jsx(ClockWidget, {});
    case "weather":
      return /* @__PURE__ */ jsx(WeatherWidget, { geo: context.geo });
    case "shorts":
      return /* @__PURE__ */ jsx(ShortVideosWidget, { options: widget.options, onOptionsChange: context.updateShortsOptions });
    case "radar":
      return /* @__PURE__ */ jsx(RadarWidget, { store, roomRef: context.roomRef, options: widget.options });
    case "music":
      return /* @__PURE__ */ jsx(MusicWidget, { options: widget.options, onOptionsChange: context.updateMusicOptions, mediaShortcuts: context.mediaShortcuts });
    default:
      return null;
  }
}
var CONTEXT_DEPENDENCIES = {
  keystrokes: ["keys"],
  latency: ["language"],
  room: ["roomName"],
  extrapolation: ["extrapolation"],
  handicap: ["handicap"],
  system: ["systemMetrics"],
  shots: ["stats"],
  streak: ["stats"],
  goalFeed: ["stats"],
  ballSpeed: ["stats"],
  weather: ["geo"],
  music: ["updateMusicOptions", "mediaShortcuts"],
  radar: ["roomRef"],
  shorts: ["updateShortsOptions"]
}, HudWidgetFrame = memo(function({ id, widget, selected, grouped, editMode, context, onStartAction, registerElement }) {
  let definition = HUD_WIDGET_DEFINITIONS[id], backgroundEnabled = widget.backgroundEnabled !== !1, sizeObserverRef = useRef(null), setRef = useCallback((element) => {
    if (registerElement(id, element), sizeObserverRef.current?.disconnect(), sizeObserverRef.current = null, !element || typeof ResizeObserver != "function") return;
    let observer = new ResizeObserver(() => {
      element.style.setProperty("--hud-w", `${element.offsetWidth}px`), element.style.setProperty("--hud-h", `${element.offsetHeight}px`);
    });
    observer.observe(element), sizeObserverRef.current = observer;
  }, [id, registerElement]), scale = widget.scale || 1;
  return /* @__PURE__ */ jsxs(
    "div",
    {
      ref: setRef,
      tabIndex: editMode ? 0 : void 0,
      "aria-label": editMode ? `${definition.label} HUD widget` : void 0,
      "data-hud-widget": id,
      title: editMode ? definition.description : void 0,
      className: `hud-widget hud-widget--${id}${selected ? " selected" : ""}${grouped ? " hud-widget--grouped" : ""}${backgroundEnabled ? "" : " hud-widget--no-background"}`,
      onPointerDown: editMode ? (event) => onStartAction(event, id) : void 0,
      style: { left: `max(0px, min(${widget.x}%, calc(100% - var(--hud-w, 0px) * ${scale})))`, top: `max(0px, min(${widget.y}%, calc(100% - var(--hud-h, 0px) * ${scale})))`, color: widget.textColor, backgroundColor: grouped || !backgroundEnabled ? "transparent" : colorWithOpacity(widget.backgroundColor, widget.backgroundOpacity ?? widget.opacity ?? 0.82), transform: `scale(${widget.scale})`, zIndex: widget.zIndex ?? 10 },
      children: [
        /* @__PURE__ */ jsx("div", { className: "hud-widget__content", style: { opacity: widget.contentOpacity ?? 1 }, children: renderWidgetContent(id, widget, context) }),
        selected && /* @__PURE__ */ jsx("button", { "aria-label": "Resize widget", className: "hud-resize-handle", onPointerDown: (event) => onStartAction(event, id, "resize") })
      ]
    }
  );
}, (previous, next) => previous.id !== next.id || previous.widget !== next.widget || previous.selected !== next.selected || previous.grouped !== next.grouped || previous.editMode !== next.editMode || previous.onStartAction !== next.onStartAction || previous.registerElement !== next.registerElement || previous.context.store !== next.context.store ? !1 : (CONTEXT_DEPENDENCIES[next.id] || []).every((key) => previous.context[key] === next.context[key])), MUSIC_PROVIDER_OPTIONS = [
  ["local", "This PC (free)"],
  ["youtube", "YouTube Music (free)"],
  ["listenbrainz", "ListenBrainz (free)"],
  ["librefm", "Libre.fm (free)"],
  ["spotify", "Spotify (Premium)"],
  ["lastfm", "Last.fm"]
], SCROBBLER_HELP = "Send your plays from YouTube Music, Spotify Free or any browser player with the Web Scrobbler extension (web-scrobbler.com)";
function MediaShortcutList({ shortcuts }) {
  return /* @__PURE__ */ jsxs("div", { className: "hud-media-shortcuts", children: [
    /* @__PURE__ */ jsx("strong", { children: "Media shortcuts" }),
    MEDIA_ACTIONS.map(([action, label]) => /* @__PURE__ */ jsxs("span", { children: [
      /* @__PURE__ */ jsx("span", { children: label }),
      /* @__PURE__ */ jsx("kbd", { children: shortcuts[action]?.length ? shortcuts[action].map(formatShortcut).join(" / ") : "\u2014" })
    ] }, action)),
    /* @__PURE__ */ jsx("small", { children: "Change them in Settings \u2192 Input. They work while you play, without pausing, even when their buttons are hidden." })
  ] });
}
function MusicGuide() {
  return /* @__PURE__ */ jsxs("details", { className: "hud-music-guide", open: !0, children: [
    /* @__PURE__ */ jsx("summary", { children: "How music works" }),
    /* @__PURE__ */ jsx("h4", { children: "What is playing" }),
    /* @__PURE__ */ jsxs("ul", { children: [
      /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx("b", { children: "This PC" }),
        ": reads the Windows media controls. Works with the Spotify app (Free or Premium), the YouTube Music desktop app, YouTube or other sites in your browser, and most players. No account needed."
      ] }),
      /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx("b", { children: "YouTube Music" }),
        ": the same, but only shows YouTube Music (desktop app or music.youtube.com)."
      ] }),
      /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx("b", { children: "ListenBrainz / Libre.fm / Last.fm" }),
        ": read your scrobbles online, so they can lag a few seconds behind. You need the Web Scrobbler extension or a player that scrobbles."
      ] }),
      /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx("b", { children: "Spotify (Premium)" }),
        ": uses the Spotify Web API, which Spotify only allows for Premium accounts."
      ] })
    ] }),
    /* @__PURE__ */ jsx("h4", { children: "Player and volume buttons" }),
    /* @__PURE__ */ jsxs("ul", { children: [
      /* @__PURE__ */ jsx("li", { children: "Play/pause, previous and next control the player shown in the widget, through Windows. They work with Spotify Free and Premium, YouTube Music, browsers and most players." }),
      /* @__PURE__ */ jsx("li", { children: "Volume changes only that app's volume, as in the Windows volume mixer. The game and the rest of your PC keep their volume. An app that is paused may have no volume to change until it plays." }),
      /* @__PURE__ */ jsx("li", { children: "Windows only. With an online provider (ListenBrainz, Libre.fm, Last.fm, Spotify Premium) the buttons control whatever Windows is playing." })
    ] }),
    /* @__PURE__ */ jsx("h4", { children: "Search" }),
    /* @__PURE__ */ jsxs("ul", { children: [
      /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx("b", { children: "YouTube Music" }),
        ": search and play inside the HUD, without leaving the game. Only works with the YouTube Music desktop app ",
        /* @__PURE__ */ jsx("b", { children: "Pear Desktop" }),
        " (pear-devs/pear-desktop, formerly th-ch/youtube-music) with its ",
        /* @__PURE__ */ jsx("b", { children: "API Server" }),
        " plugin turned on (port 26538). The first search asks you to allow this app in Pear. YouTube Music in a browser cannot be searched from here. No YouTube Premium needed."
      ] }),
      /* @__PURE__ */ jsxs("li", { children: [
        /* @__PURE__ */ jsx("b", { children: "Spotify" }),
        " (Free or Premium): Enter opens the search in the Spotify app, which comes to the front; pick the song there. Searching and playing inside the HUD is not available for Spotify."
      ] }),
      /* @__PURE__ */ jsx("li", { children: "The search picks the app the widget is showing; you can switch between YouTube Music and Spotify at the top of the search box." })
    ] })
  ] });
}
function MusicConnection({ options, onChange, onMusicOptionsChange, mediaShortcuts: mediaShortcutsForEditor }) {
  let provider = musicProvider(options), local = isLocalMusicProvider(provider), userField = (key, placeholder) => /* @__PURE__ */ jsxs("label", { children: [
    /* @__PURE__ */ jsx("span", { children: "Username" }),
    /* @__PURE__ */ jsx("input", { value: options[key] || "", placeholder, autoComplete: "off", spellCheck: !1, onChange: (event) => onChange({ [key]: event.target.value }) })
  ] });
  return /* @__PURE__ */ jsxs(Fragment2, { children: [
    /* @__PURE__ */ jsxs("label", { children: [
      /* @__PURE__ */ jsx("span", { children: "Provider" }),
      /* @__PURE__ */ jsx("select", { value: provider, onChange: (event) => onChange({ provider: event.target.value }), children: MUSIC_PROVIDER_OPTIONS.map(([value, label]) => /* @__PURE__ */ jsx("option", { value, children: label }, value)) })
    ] }),
    provider === "spotify" && /* @__PURE__ */ jsx(SpotifyConnection, { options, onOptionsChange: onMusicOptionsChange }),
    provider === "listenbrainz" && userField("listenBrainzUsername", "ListenBrainz username"),
    provider === "librefm" && userField("libreFmUsername", "Libre.fm username"),
    provider === "lastfm" && /* @__PURE__ */ jsxs(Fragment2, { children: [
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx("span", { children: "Username" }),
        /* @__PURE__ */ jsx(SensitiveInput_default, { value: options.lastFmUsername || "", placeholder: "Last.fm username", autoComplete: "off", onChange: (event) => onChange({ lastFmUsername: event.target.value }) })
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx("span", { children: "API key" }),
        /* @__PURE__ */ jsx(SensitiveInput_default, { value: options.lastFmApiKey || "", placeholder: "Last.fm API key", autoComplete: "off", onChange: (event) => onChange({ lastFmApiKey: event.target.value }) })
      ] })
    ] }),
    !local && /* @__PURE__ */ jsx(RangeNumber, { label: "Refresh", value: options.refreshSeconds || 15, min: 10, max: 120, step: 5, suffix: "s", onChange: (refreshSeconds) => onChange({ refreshSeconds }) }),
    /* @__PURE__ */ jsxs("label", { children: [
      /* @__PURE__ */ jsx("span", { children: "Design" }),
      /* @__PURE__ */ jsx("select", { value: musicDesign(options), onChange: (event) => onChange({ design: event.target.value }), children: MUSIC_DESIGNS.map(([value, label]) => /* @__PURE__ */ jsx("option", { value, children: label }, value)) })
    ] }),
    /* @__PURE__ */ jsx(OptionToggle, { label: "Own accent color", checked: !!options.accentColor, onChange: (enabled) => onChange({ accentColor: enabled ? "#8ed2ab" : "" }) }),
    options.accentColor && /* @__PURE__ */ jsxs("label", { children: [
      /* @__PURE__ */ jsx("span", { children: "Accent color" }),
      /* @__PURE__ */ jsx("input", { type: "color", value: options.accentColor, onChange: (event) => onChange({ accentColor: event.target.value }) })
    ] }),
    /* @__PURE__ */ jsxs("label", { children: [
      /* @__PURE__ */ jsx("span", { children: "Cover background" }),
      /* @__PURE__ */ jsx("select", { value: options.coverBackground || "off", onChange: (event) => onChange({ coverBackground: event.target.value }), children: MUSIC_COVER_BACKGROUNDS.map(([value, label]) => /* @__PURE__ */ jsx("option", { value, children: label }, value)) })
    ] }),
    options.coverBackground === "color" && /* @__PURE__ */ jsx("p", { children: "Some players' covers cannot be read for their color; then the widget keeps its own background." }),
    /* @__PURE__ */ jsx(OptionToggle, { label: "Album artwork", checked: options.showArtwork !== !1, onChange: (showArtwork) => onChange({ showArtwork }) }),
    options.showArtwork !== !1 && /* @__PURE__ */ jsxs(Fragment2, { children: [
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx("span", { children: "Cover shape" }),
        /* @__PURE__ */ jsx("select", { value: options.artworkShape || "auto", onChange: (event) => onChange({ artworkShape: event.target.value }), children: MUSIC_ARTWORK_SHAPES.map(([value, label]) => /* @__PURE__ */ jsx("option", { value, children: label }, value)) })
      ] }),
      musicDesign(options) !== "card" && /* @__PURE__ */ jsxs(Fragment2, { children: [
        /* @__PURE__ */ jsx(OptionToggle, { label: "Own cover size", checked: !!options.artworkSize, onChange: (enabled) => onChange({ artworkSize: enabled ? 42 : 0 }) }),
        !!options.artworkSize && /* @__PURE__ */ jsx(RangeNumber, { label: "Cover size", value: options.artworkSize, min: 20, max: 96, step: 1, suffix: "px", onChange: (artworkSize) => onChange({ artworkSize }) })
      ] })
    ] }),
    /* @__PURE__ */ jsx(OptionToggle, { label: "Status label", checked: options.showLabel !== !1, onChange: (showLabel) => onChange({ showLabel }) }),
    /* @__PURE__ */ jsx(OptionToggle, { label: "Scroll long titles", checked: options.scrollText === !0, onChange: (scrollText) => onChange({ scrollText }) }),
    /* @__PURE__ */ jsx(OptionToggle, { label: "Animate while playing", checked: options.animateInGame === !0, onChange: (animateInGame) => onChange({ animateInGame }) }),
    /* @__PURE__ */ jsx("p", { children: 'Scrolling titles, the spinning vinyl and the equalizer bars always move in this editor. While you play the HUD keeps still to save FPS; turn on "Animate while playing" to let them move in the game too. It can cost FPS on slower PCs.' }),
    /* @__PURE__ */ jsx(OptionToggle, { label: "Album name", checked: options.showAlbum !== !1, onChange: (showAlbum) => onChange({ showAlbum }) }),
    MEDIA_SUPPORTED && (() => {
      let groups = musicButtonGroups(options);
      return /* @__PURE__ */ jsxs(Fragment2, { children: [
        /* @__PURE__ */ jsx(OptionToggle, { label: "Player buttons", checked: groups.player, onChange: (showPlayerButtons) => onChange({ showPlayerButtons }) }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Volume buttons", checked: groups.volume, onChange: (showVolumeButtons) => onChange({ showVolumeButtons }) }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Search button", checked: groups.search, onChange: (showSearchButton) => onChange({ showSearchButton }) })
      ] });
    })(),
    MEDIA_SUPPORTED && /* @__PURE__ */ jsx(MediaShortcutList, { shortcuts: mediaShortcutsForEditor }),
    MEDIA_SUPPORTED && /* @__PURE__ */ jsx(MusicGuide, {}),
    !local && /* @__PURE__ */ jsx(OptionToggle, { label: "Last played", checked: options.showLastPlayed !== !1, onChange: (showLastPlayed) => onChange({ showLastPlayed }) }),
    provider === "local" && /* @__PURE__ */ jsx("p", { children: "Shows what is playing on this PC: the Spotify app (free accounts work), YouTube in a browser and other players that appear in the Windows volume flyout. No account or key needed." }),
    provider === "youtube" && /* @__PURE__ */ jsx("p", { children: "Shows YouTube Music playing on this PC, in the YouTube Music desktop app or in your browser (music.youtube.com). Google has no public API for what you are listening to, so this reads the Windows media controls. No account needed." }),
    provider === "listenbrainz" && /* @__PURE__ */ jsxs(Fragment2, { children: [
      /* @__PURE__ */ jsxs("p", { children: [
        "Free and open. ",
        SCROBBLER_HELP,
        ", connected to ListenBrainz, then enter your username here. Your listens must be public."
      ] }),
      /* @__PURE__ */ jsx("a", { href: "https://listenbrainz.org/login/", target: "_blank", rel: "noreferrer", children: "Create a ListenBrainz account" })
    ] }),
    provider === "librefm" && /* @__PURE__ */ jsxs(Fragment2, { children: [
      /* @__PURE__ */ jsxs("p", { children: [
        "Free Last.fm alternative, no API key needed. ",
        SCROBBLER_HELP,
        ", connected to Libre.fm, then enter your username here."
      ] }),
      /* @__PURE__ */ jsx("a", { href: "https://libre.fm/register.php", target: "_blank", rel: "noreferrer", children: "Create a Libre.fm account" })
    ] }),
    provider === "spotify" && /* @__PURE__ */ jsx("p", { children: 'Spotify only allows its Web API for accounts with Premium. Without Premium, use "This PC".' }),
    provider === "lastfm" && /* @__PURE__ */ jsxs(Fragment2, { children: [
      /* @__PURE__ */ jsx("p", { children: "Connect YouTube Music or another player to Last.fm, then enter your Last.fm username and API key here. Last.fm may require a Pro subscription for API access." }),
      /* @__PURE__ */ jsx("a", { href: "https://www.last.fm/api/account/create", target: "_blank", rel: "noreferrer", children: "Create a Last.fm API key" })
    ] })
  ] });
}
function SpotifyConnection({ options = {}, onOptionsChange }) {
  let [status, setStatus] = useState({ busy: !1, message: "" }), connected = !!options.spotifyRefreshToken, connect = async () => {
    setStatus({ busy: !0, message: "Waiting for Spotify in your browser\u2026" });
    try {
      let tokens = await connectSpotify(options.spotifyClientId);
      onOptionsChange({ spotifyRefreshToken: tokens.refreshToken }), setStatus({ busy: !1, message: "Connected" });
    } catch (error) {
      error?.detail && console.warn("[Music HUD] Spotify sign-in:", error.detail), setStatus({ busy: !1, message: error?.message || "Spotify sign-in failed" });
    }
  }, copyRedirect = () => navigator.clipboard?.writeText(SPOTIFY_REDIRECT_URI).then(() => setStatus((current) => ({ ...current, message: "Redirect URI copied" }))).catch(() => {
  });
  return /* @__PURE__ */ jsxs(Fragment2, { children: [
    /* @__PURE__ */ jsxs("label", { children: [
      /* @__PURE__ */ jsx("span", { children: "Client ID" }),
      /* @__PURE__ */ jsx(SensitiveInput_default, { value: options.spotifyClientId || "", placeholder: "Spotify app Client ID", autoComplete: "off", onChange: (event) => onOptionsChange({ spotifyClientId: event.target.value.trim(), spotifyRefreshToken: "" }) })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "hud-editor-spotify", children: [
      /* @__PURE__ */ jsx("span", { className: `hud-editor-spotify__state${connected ? " connected" : ""}`, children: connected ? "\u25CF Connected" : "\u25CB Not connected" }),
      /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx("button", { type: "button", disabled: status.busy || !options.spotifyClientId, onClick: connect, children: connected ? "Reconnect" : "Connect Spotify" }),
        connected && /* @__PURE__ */ jsx("button", { type: "button", disabled: status.busy, onClick: () => {
          onOptionsChange({ spotifyRefreshToken: "" }), setStatus({ busy: !1, message: "Disconnected" });
        }, children: "Disconnect" })
      ] })
    ] }),
    status.message && /* @__PURE__ */ jsx("p", { className: "hud-editor-spotify__message", children: status.message }),
    /* @__PURE__ */ jsx("p", { children: "Create an app at developer.spotify.com (Web API), add this Redirect URI, paste its Client ID and press Connect:" }),
    /* @__PURE__ */ jsx("button", { type: "button", className: "hud-editor-spotify__redirect", title: "Copy redirect URI", onClick: copyRedirect, children: SPOTIFY_REDIRECT_URI }),
    /* @__PURE__ */ jsx("a", { href: "https://developer.spotify.com/dashboard", target: "_blank", rel: "noreferrer", children: "Open Spotify developer dashboard" })
  ] });
}
function HudInspector({ hud, selectedIds, onChange, onToggle, onToggleMany, onEdit, editRequest, onClose, keys, onMusicOptionsChange, profiles, mediaShortcuts: shortcuts, pluginsApi }) {
  let [minimized, setMinimized] = useState(!1), [tab, setTab] = useState("elements");
  useEffect(() => {
    editRequest && setTab("edit");
  }, [editRequest]);
  let primaryId = selectedIds[0], widget = hud.widgets[primaryId], kickKeys = [...new Set(keys?.kick?.length ? keys.kick : ["KeyX"])], displayedKickKey = kickKeys.includes(widget?.options?.kickKey) ? widget.options.kickKey : kickKeys[0] || "KeyX";
  if (minimized) return /* @__PURE__ */ jsx("button", { className: "hud-editor-panel--minimized", onPointerDown: (e) => e.stopPropagation(), onClick: () => setMinimized(!1), children: "HUD editor \u25A3" });
  let selectionLabel = selectedIds.length > 1 ? `${selectedIds.length} elements` : HUD_WIDGET_DEFINITIONS[primaryId]?.label || "Nothing selected", change = (patch) => onChange(updateHudWidgets(hud, selectedIds, patch)), changeOptions = (patch) => change({ options: { ...widget.options, ...patch } }), changeSystemMetric = (id, enabled) => onChange({ ...hud, systemMetrics: { ...hud.systemMetrics, [id]: enabled } }), group = () => change({ groupId: `group-${Date.now()}` }), ungroup = () => change({ groupId: null });
  return /* @__PURE__ */ jsxs("aside", { className: "hud-editor-panel", onPointerDown: (event) => event.stopPropagation(), children: [
    /* @__PURE__ */ jsxs("div", { className: "hud-editor-panel__title", children: [
      /* @__PURE__ */ jsx("strong", { children: "HUD editor" }),
      /* @__PURE__ */ jsxs("span", { children: [
        /* @__PURE__ */ jsx("button", { className: "hud-editor-panel__minimize", title: "Minimize editor", onClick: () => setMinimized(!0), children: "\u2014" }),
        /* @__PURE__ */ jsx("button", { onClick: onClose, children: "Done" })
      ] })
    ] }),
    profiles && /* @__PURE__ */ jsx(HudProfileBar, { profiles, variant: "compact" }),
    /* @__PURE__ */ jsxs("div", { className: "hud-editor-tabs", role: "tablist", children: [
      /* @__PURE__ */ jsxs("button", { type: "button", role: "tab", "aria-selected": tab === "elements", className: tab === "elements" ? "active" : "", onClick: () => setTab("elements"), children: [
        "Elements",
        /* @__PURE__ */ jsx("span", { children: Object.values(hud.widgets).filter((item) => item.visible).length })
      ] }),
      /* @__PURE__ */ jsxs("button", { type: "button", role: "tab", "aria-selected": tab === "edit", className: tab === "edit" ? "active" : "", onClick: () => setTab("edit"), children: [
        "Edit",
        /* @__PURE__ */ jsx("span", { className: "hud-editor-tabs__selection", children: selectionLabel })
      ] }),
      pluginsApi && /* @__PURE__ */ jsx("button", { type: "button", role: "tab", "aria-selected": tab === "plugins", className: tab === "plugins" ? "active" : "", onClick: () => setTab("plugins"), children: "Plugins" })
    ] }),
    tab === "plugins" && /* @__PURE__ */ jsx(HudPlugins, { api: pluginsApi }),
    tab === "elements" && /* @__PURE__ */ jsxs(Fragment2, { children: [
      /* @__PURE__ */ jsx(HudElementPicker, { hud, onToggle, onToggleMany, selectedIds, onEdit }),
      /* @__PURE__ */ jsx("p", { className: "hud-editor-panel__hint", children: "Click a tile to show or hide it. \u270E or clicking it on screen opens its settings." }),
      /* @__PURE__ */ jsx(HudAllStyle, { hud, onChange })
    ] }),
    tab === "edit" && !widget && /* @__PURE__ */ jsx("p", { className: "hud-editor-panel__hint", children: "Turn on an element in the Elements tab, then click it on screen to edit it." }),
    tab === "edit" && widget && /* @__PURE__ */ jsxs(Fragment2, { children: [
      /* @__PURE__ */ jsx("h5", { className: "hud-editor-section", children: "Position" }),
      /* @__PURE__ */ jsx(RangeNumber, { label: "X", value: Math.round(widget.x * 10) / 10, min: 0, max: 96, step: 0.1, suffix: "%", onChange: (x) => change({ x }) }),
      /* @__PURE__ */ jsx(RangeNumber, { label: "Y", value: Math.round(widget.y * 10) / 10, min: 0, max: 92, step: 0.1, suffix: "%", onChange: (y) => change({ y }) }),
      /* @__PURE__ */ jsx(RangeNumber, { label: "Size", value: Math.round((widget.scale || 1) * 100), min: 40, max: 300, step: 1, suffix: "%", onChange: (value) => change({ scale: value / 100 }) }),
      /* @__PURE__ */ jsx(RangeNumber, { label: "Layer", value: widget.zIndex ?? 10, min: 1, max: 100, step: 1, onChange: (zIndex) => change({ zIndex }) }),
      /* @__PURE__ */ jsx("h5", { className: "hud-editor-section", children: "Look" }),
      /* @__PURE__ */ jsx(RangeNumber, { label: "Content", value: Math.round((widget.contentOpacity ?? 1) * 100), min: 0, max: 100, step: 1, suffix: "%", onChange: (value) => change({ contentOpacity: value / 100 }) }),
      /* @__PURE__ */ jsxs("label", { className: "hud-editor-checkbox", children: [
        /* @__PURE__ */ jsx("span", { children: "Background" }),
        /* @__PURE__ */ jsx("input", { type: "checkbox", checked: selectedIds.every((id) => hud.widgets[id]?.backgroundEnabled !== !1), onChange: (event) => change({ backgroundEnabled: event.target.checked }) })
      ] }),
      /* @__PURE__ */ jsx(RangeNumber, { label: "BG opacity", value: Math.round((widget.backgroundOpacity ?? widget.opacity ?? 0.82) * 100), min: 0, max: 100, step: 1, suffix: "%", onChange: (value) => change({ backgroundOpacity: value / 100 }) }),
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx("span", { children: "Text color" }),
        /* @__PURE__ */ jsx("input", { type: "color", value: widget.textColor, onChange: (e) => change({ textColor: e.target.value }) })
      ] }),
      /* @__PURE__ */ jsxs("label", { children: [
        /* @__PURE__ */ jsx("span", { children: "Background color" }),
        /* @__PURE__ */ jsx("input", { type: "color", value: widget.backgroundColor, onChange: (e) => change({ backgroundColor: e.target.value }) })
      ] }),
      selectedIds.length === 1 && primaryId === "shorts" && /* @__PURE__ */ jsxs("fieldset", { className: "hud-editor-advanced", children: [
        /* @__PURE__ */ jsx("legend", { children: "Short videos" }),
        /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Site" }),
          /* @__PURE__ */ jsx("select", { value: widget.options?.provider || "tiktok", onChange: (event) => changeOptions({ provider: event.target.value }), children: Object.entries(SHORT_VIDEO_PROVIDERS).map(([id, item]) => /* @__PURE__ */ jsx("option", { value: id, children: item.label }, id)) })
        ] }),
        (widget.options?.provider || "tiktok") === "tiktok" && /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Feed" }),
          /* @__PURE__ */ jsx("select", { value: widget.options?.feed || "foryou", onChange: (event) => changeOptions({ feed: event.target.value }), children: Object.entries(SHORT_VIDEO_PROVIDERS.tiktok.feeds).map(([id, [label]]) => /* @__PURE__ */ jsx("option", { value: id, children: label }, id)) })
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Show it" }),
          /* @__PURE__ */ jsxs("select", { value: widget.options?.placement || "overlay", onChange: (event) => changeOptions({ placement: event.target.value }), children: [
            /* @__PURE__ */ jsx("option", { value: "overlay", children: "On the HUD" }),
            /* @__PURE__ */ jsx("option", { value: "split", children: "Split screen" })
          ] })
        ] }),
        widget.options?.placement === "split" ? /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Side" }),
          /* @__PURE__ */ jsxs("select", { value: widget.options?.splitSide || "right", onChange: (event) => changeOptions({ splitSide: event.target.value }), children: [
            /* @__PURE__ */ jsx("option", { value: "right", children: "Right" }),
            /* @__PURE__ */ jsx("option", { value: "left", children: "Left" })
          ] })
        ] }) : /* @__PURE__ */ jsx(RangeNumber, { label: "Width", value: widget.options?.width || 300, min: 200, max: 480, step: 10, suffix: "px", onChange: (width) => changeOptions({ width }) }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Clean screen (videos only)", checked: widget.options?.cleanScreen !== !1, onChange: (cleanScreen) => changeOptions({ cleanScreen }) }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Keys back to the game", checked: widget.options?.keysToGame !== !1, onChange: (keysToGame) => changeOptions({ keysToGame }) }),
        /* @__PURE__ */ jsxs("details", { className: "hud-music-guide", open: !0, children: [
          /* @__PURE__ */ jsx("summary", { children: "How it works" }),
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("b", { children: "Login is required." }),
            ' The first time, a login window opens; it closes by itself once you are in, and the session stays saved in the client. TikTok: fastest with "Use QR code" from the phone app. Reels: Instagram account. Shorts: Google account. Instagram and Google only allow their login in a separate window, so it opens next to the game.'
          ] }),
          /* @__PURE__ */ jsx("p", { children: "The session of your normal browser (Chrome, Edge, Brave\u2026) cannot be reused: those browsers encrypt it so only they can read it." }),
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("b", { children: "On the HUD" }),
            ": a vertical window you move and resize like any element. ",
            /* @__PURE__ */ jsx("b", { children: "Split screen" }),
            ": a full-height column on one side; the field, HUD and chat shrink to the rest."
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("b", { children: "Clean screen" }),
            ": only the videos. Off, the whole site shows: search, profiles, comments, the For You / Following tabs. The shortcut switches it while you play."
          ] }),
          /* @__PURE__ */ jsxs("p", { children: [
            /* @__PURE__ */ jsx("b", { children: "Keys back to the game" }),
            ": after a click on the video, the keys you press move your player instead of the site (its search and comment boxes still get them)."
          ] }),
          /* @__PURE__ */ jsx("p", { children: `If TikTok's For You feed fails ("Something went wrong"), it is retried and reloaded; if it still fails, Following opens instead.` }),
          /* @__PURE__ */ jsx("p", { children: "Hiding it with the shortcut pauses the video. Playing video costs some FPS on slower PCs." })
        ] }),
        /* @__PURE__ */ jsxs("div", { className: "hud-media-shortcuts", children: [
          /* @__PURE__ */ jsx("strong", { children: "Shortcuts" }),
          SHORTS_ACTIONS.map(([action, label]) => /* @__PURE__ */ jsxs("span", { children: [
            /* @__PURE__ */ jsx("span", { children: label }),
            /* @__PURE__ */ jsx("kbd", { children: shortcuts[action]?.length ? shortcuts[action].map(formatShortcut).join(" / ") : "\u2014" })
          ] }, action)),
          /* @__PURE__ */ jsx("small", { children: "Change them in Settings \u2192 Input." })
        ] })
      ] }),
      selectedIds.length === 1 && primaryId === "radar" && /* @__PURE__ */ jsxs("fieldset", { className: "hud-editor-advanced", children: [
        /* @__PURE__ */ jsx("legend", { children: "Radar" }),
        /* @__PURE__ */ jsx(RangeNumber, { label: "Width", value: widget.options?.size || 220, min: 120, max: 420, step: 10, suffix: "px", onChange: (size) => changeOptions({ size }) }),
        /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Refresh" }),
          /* @__PURE__ */ jsxs("select", { value: widget.options?.fps || 30, onChange: (event) => changeOptions({ fps: Number(event.target.value) }), children: [
            /* @__PURE__ */ jsx("option", { value: 15, children: "15 fps (lightest)" }),
            /* @__PURE__ */ jsx("option", { value: 30, children: "30 fps" }),
            /* @__PURE__ */ jsx("option", { value: 60, children: "60 fps (smoothest)" })
          ] })
        ] }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Show ball", checked: widget.options?.showBall !== !1, onChange: (showBall) => changeOptions({ showBall }) }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Highlight me", checked: widget.options?.highlightMe !== !1, onChange: (highlightMe) => changeOptions({ highlightMe }) }),
        /* @__PURE__ */ jsx("p", { children: "Shows the whole pitch of the current map with every player in their team color, you with a white ring, and the ball. Works with any map." })
      ] }),
      selectedIds.length === 1 && primaryId === "latency" && /* @__PURE__ */ jsxs("fieldset", { className: "hud-editor-advanced", children: [
        /* @__PURE__ */ jsx("legend", { children: "Ping" }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Colors by ping", checked: widget.options?.showColors === !0, onChange: (showColors) => changeOptions({ showColors }) }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Status in words", checked: widget.options?.showStatus === !0, onChange: (showStatus) => changeOptions({ showStatus }) }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Signal bars", checked: widget.options?.showBars === !0, onChange: (showBars) => changeOptions({ showBars }) }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Connection quality", checked: widget.options?.showQuality === !0, onChange: (showQuality) => changeOptions({ showQuality }) }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Details on hover", checked: widget.options?.showDetails === !0, onChange: (showDetails) => changeOptions({ showDetails }) }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Lag notice in chat", checked: widget.options?.lagNotice !== !1, onChange: (lagNotice) => changeOptions({ lagNotice }) }),
        /* @__PURE__ */ jsxs("p", { children: [
          /* @__PURE__ */ jsx("b", { style: { color: PING_LEVEL_COLORS[0] }, children: "Green" }),
          " up to 50 ms, ",
          /* @__PURE__ */ jsx("b", { style: { color: PING_LEVEL_COLORS[1] }, children: "yellow" }),
          " up to 100, ",
          /* @__PURE__ */ jsx("b", { style: { color: PING_LEVEL_COLORS[2] }, children: "orange" }),
          " up to 150, ",
          /* @__PURE__ */ jsx("b", { style: { color: PING_LEVEL_COLORS[3] }, children: "red" }),
          " above. Connection quality also weighs jitter and packet loss. Details on hover: the technical numbers when the mouse is over the element."
        ] }),
        /* @__PURE__ */ jsx("p", { children: "Lag notice: a chat message only you see when your ping stays red for 2 seconds." })
      ] }),
      selectedIds.length === 1 && primaryId === "keystrokes" && /* @__PURE__ */ jsxs("fieldset", { className: "hud-editor-advanced", children: [
        /* @__PURE__ */ jsx("legend", { children: "Keystrokes settings" }),
        /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Layout" }),
          /* @__PURE__ */ jsxs("select", { value: widget.options?.layout || "classic", onChange: (event) => changeOptions({ layout: event.target.value }), children: [
            /* @__PURE__ */ jsx("option", { value: "classic", children: "Classic" }),
            /* @__PURE__ */ jsx("option", { value: "horizontal", children: "Horizontal" })
          ] })
        ] }),
        /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Displayed kick key" }),
          /* @__PURE__ */ jsx("select", { value: displayedKickKey, onChange: (event) => changeOptions({ kickKey: event.target.value }), children: kickKeys.map((code) => /* @__PURE__ */ jsx("option", { value: code, children: formatKey(code, code) }, code)) })
        ] }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Show kick", checked: widget.options?.showKick !== !1, onChange: (showKick) => changeOptions({ showKick }) }),
        /* @__PURE__ */ jsx(RangeNumber, { label: "Key size", value: widget.options?.keySize || 25, min: 18, max: 44, step: 1, suffix: "px", onChange: (keySize) => changeOptions({ keySize }) }),
        /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Pressed color" }),
          /* @__PURE__ */ jsx("input", { type: "color", value: widget.options?.pressedColor || "#8ed2ab", onChange: (event) => changeOptions({ pressedColor: event.target.value }) })
        ] })
      ] }),
      selectedIds.length === 1 && primaryId === "system" && /* @__PURE__ */ jsxs("fieldset", { className: "hud-editor-advanced", children: [
        /* @__PURE__ */ jsx("legend", { children: "System settings" }),
        /* @__PURE__ */ jsxs("label", { children: [
          /* @__PURE__ */ jsx("span", { children: "Layout" }),
          /* @__PURE__ */ jsxs("select", { value: widget.options?.layout || "rows", onChange: (event) => changeOptions({ layout: event.target.value }), children: [
            /* @__PURE__ */ jsx("option", { value: "rows", children: "Rows" }),
            /* @__PURE__ */ jsx("option", { value: "grid", children: "Grid" })
          ] })
        ] }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Show title", checked: widget.options?.showTitle !== !1, onChange: (showTitle) => changeOptions({ showTitle }) }),
        /* @__PURE__ */ jsx(OptionToggle, { label: "Show unavailable", checked: widget.options?.showUnavailable !== !1, onChange: (showUnavailable) => changeOptions({ showUnavailable }) }),
        /* @__PURE__ */ jsxs("div", { className: "hud-editor-metrics", children: [
          /* @__PURE__ */ jsx("strong", { children: "Metrics" }),
          Object.entries({ cpu: "CPU", gpu: "GPU", memory: "RAM", processMemory: "App memory", vram: "VRAM", temperature: "Temperature", battery: "Battery" }).map(([id, label]) => /* @__PURE__ */ jsx(OptionToggle, { label, checked: hud.systemMetrics?.[id] === !0, onChange: (enabled) => changeSystemMetric(id, enabled) }, id))
        ] })
      ] }),
      selectedIds.length === 1 && primaryId === "music" && /* @__PURE__ */ jsxs("fieldset", { className: "hud-editor-advanced hud-editor-music", children: [
        /* @__PURE__ */ jsx("legend", { children: "Music connection" }),
        /* @__PURE__ */ jsx(MusicConnection, { options: widget.options || {}, onChange: changeOptions, onMusicOptionsChange, mediaShortcuts: shortcuts })
      ] }),
      /* @__PURE__ */ jsx("h5", { className: "hud-editor-section", children: "Group" }),
      /* @__PURE__ */ jsxs("div", { className: "hud-editor-panel__actions", children: [
        /* @__PURE__ */ jsx("button", { disabled: selectedIds.length < 2, onClick: group, children: "Group" }),
        /* @__PURE__ */ jsx("button", { onClick: ungroup, children: "Ungroup" })
      ] }),
      /* @__PURE__ */ jsx("p", { className: "hud-editor-panel__hint", children: "Shift/Ctrl + click selects several elements. Arrow keys move them (Shift = faster). Drag the corner to resize." })
    ] }),
    tab === "elements" && /* @__PURE__ */ jsx("button", { className: "hud-editor-panel__reset", title: "Reset this profile to the default layout", onClick: () => onChange(hudFromSnapshot(null, hud)), children: "Reset profile" })
  ] });
}
var EMPTY_STATS = { shots: { red: 0, blue: 0 }, streak: { teamId: 0, count: 0 }, goals: [], ballSpeed: 0 }, EMPTY_PREVIEW = {}, NO_GUIDES = { x: null, y: null }, sameGroupBounds = (a, b) => a.length === b.length && a.every((group, index) => {
  let other = b[index];
  return group.groupId === other.groupId && Math.abs(group.left - other.left) < 0.5 && Math.abs(group.top - other.top) < 0.5 && Math.abs(group.width - other.width) < 0.5 && Math.abs(group.height - other.height) < 0.5 && group.backgroundEnabled === other.backgroundEnabled && group.color === other.color && group.opacity === other.opacity && group.zIndex === other.zIndex;
});
function HudOverlay({ hud, onHudChange, editMode, onCloseEditor, roomRef, roomName, latency, handicap: handicap2, extrapolation, keys, geo, matchStats: matchStats2, profiles, mediaShortcuts: storedMediaShortcuts, pluginsApi, language }) {
  let overlayRef = useRef(null), actionRef = useRef(null), widgetRefs = useRef({}), [groupBounds, setGroupBounds] = useState([]), [selectedIds, setSelectedIds] = useState(["keystrokes"]), [editRequest, setEditRequest] = useState(0), [preview, setPreview] = useState(EMPTY_PREVIEW), [guides, setGuides] = useState(NO_GUIDES), active = hud.enabled || editMode, activeWidgetIds = WIDGET_IDS2.filter((id) => hud.widgets[id]?.visible), activeWidgetKey = activeWidgetIds.join("|"), store = useHudTelemetry(roomRef, latency, active, active && hud.widgets.system?.visible), hudRef = useRef(hud);
  hudRef.current = hud;
  let selectedRef = useRef(selectedIds);
  selectedRef.current = selectedIds;
  let onHudChangeRef = useRef(onHudChange);
  onHudChangeRef.current = onHudChange;
  let stats = matchStats2 || EMPTY_STATS, updateMusicOptions = useCallback((patch) => {
    let latest2 = hudRef.current, music = latest2.widgets.music;
    !music || Object.entries(patch).every(([key, value]) => music.options?.[key] === value) || onHudChangeRef.current(updateHudWidgets(latest2, ["music"], { options: { ...music.options, ...patch } }));
  }, []), updateShortsOptions = useCallback((patch) => {
    let latest2 = hudRef.current, shorts = latest2.widgets.shorts;
    !shorts || Object.entries(patch).every(([key, value]) => shorts.options?.[key] === value) || onHudChangeRef.current(updateHudWidgets(latest2, ["shorts"], { options: { ...shorts.options, ...patch } }));
  }, []), shortcuts = useMemo(() => mediaShortcuts(storedMediaShortcuts), [storedMediaShortcuts]), context = useMemo(
    () => ({ store, keys, roomName, extrapolation, handicap: handicap2, systemMetrics: hud.systemMetrics, stats, geo, updateMusicOptions, updateShortsOptions, mediaShortcuts: shortcuts, roomRef, language }),
    [store, keys, roomName, extrapolation, handicap2, hud.systemMetrics, stats, geo, updateMusicOptions, updateShortsOptions, shortcuts, roomRef, language]
  ), toggleWidgets = useCallback((ids, visible) => onHudChangeRef.current(updateHudWidgets(hudRef.current, ids, { visible })), []), toggleWidget = useCallback((id, visible) => toggleWidgets([id], visible), [toggleWidgets]), editWidget = useCallback((id) => {
    setSelectedIds([id]), setEditRequest((value) => value + 1);
  }, []);
  useEffect(() => {
    editMode || (setPreview(EMPTY_PREVIEW), setGuides(NO_GUIDES));
  }, [editMode]), useEffect(() => {
    editMode && setSelectedIds((current) => {
      let stillActive = current.filter((id) => hud.widgets[id]?.visible);
      return stillActive.length ? stillActive : activeWidgetIds.slice(0, 1);
    });
  }, [activeWidgetKey, editMode]);
  let registerElement = useCallback((id, element) => {
    element ? widgetRefs.current[id] = element : delete widgetRefs.current[id];
  }, []), groupedIdsKey = WIDGET_IDS2.filter((id) => {
    let widget = preview[id] || hud.widgets[id];
    return widget?.visible && widget.groupId;
  }).join("|");
  useLayoutEffect(() => {
    let groupedIds2 = groupedIdsKey ? groupedIdsKey.split("|") : [];
    if (!groupedIds2.length) {
      setGroupBounds((current) => current.length ? [] : current);
      return;
    }
    let frame = 0, measure = () => {
      frame = 0;
      let overlayBounds = overlayRef.current?.getBoundingClientRect();
      if (!overlayBounds) return;
      let currentHud = hudRef.current, groups = {};
      groupedIds2.forEach((id) => {
        let widget = preview[id] || currentHud.widgets[id], element = widgetRefs.current[id];
        !widget || !element || (groups[widget.groupId] ||= []).push({ widget, bounds: element.getBoundingClientRect() });
      });
      let next = Object.entries(groups).filter(([, items]) => items.length > 1).map(([groupId, items]) => {
        let left = Math.min(...items.map((item) => item.bounds.left)) - overlayBounds.left - 4, top = Math.min(...items.map((item) => item.bounds.top)) - overlayBounds.top - 4, right = Math.max(...items.map((item) => item.bounds.right)) - overlayBounds.left + 4, bottom = Math.max(...items.map((item) => item.bounds.bottom)) - overlayBounds.top + 4, backgroundWidget = items.find((item) => item.widget.backgroundEnabled !== !1)?.widget || items[0].widget;
        return { groupId, left, top, width: right - left, height: bottom - top, backgroundEnabled: items.some((item) => item.widget.backgroundEnabled !== !1), color: backgroundWidget.backgroundColor, opacity: backgroundWidget.backgroundOpacity ?? backgroundWidget.opacity ?? 0.82, zIndex: Math.max(0, Math.min(...items.map((item) => item.widget.zIndex ?? 10)) - 1) };
      });
      setGroupBounds((current) => sameGroupBounds(current, next) ? current : next);
    }, schedule = () => {
      frame || (frame = requestAnimationFrame(measure));
    };
    measure();
    let observer = new ResizeObserver(schedule);
    return groupedIds2.forEach((id) => widgetRefs.current[id] && observer.observe(widgetRefs.current[id])), window.addEventListener("resize", schedule), () => {
      observer.disconnect(), window.removeEventListener("resize", schedule), frame && cancelAnimationFrame(frame);
    };
  }, [groupedIdsKey, hud.widgets, preview]), useEffect(() => {
    if (!editMode) return;
    let moveSelection = (event) => {
      if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(event.key) || event.target instanceof Element && event.target.closest("input, select, textarea, button, [contenteditable=true]")) return;
      let ids = selectedIds.filter((id) => hud.widgets[id]?.visible);
      if (!ids.length) return;
      event.preventDefault();
      let step = event.shiftKey ? 2 : event.ctrlKey || event.metaKey ? 0.1 : 0.5, dx = event.key === "ArrowLeft" ? -step : event.key === "ArrowRight" ? step : 0, dy = event.key === "ArrowUp" ? -step : event.key === "ArrowDown" ? step : 0, selectedWidgets = ids.map((id) => hud.widgets[id]);
      dx = Math.max(-Math.min(...selectedWidgets.map((item) => item.x)), Math.min(96 - Math.max(...selectedWidgets.map((item) => item.x)), dx)), dy = Math.max(-Math.min(...selectedWidgets.map((item) => item.y)), Math.min(92 - Math.max(...selectedWidgets.map((item) => item.y)), dy)), onHudChange(updateHudWidgets(hud, ids, (item) => ({ x: Math.round((item.x + dx) * 10) / 10, y: Math.round((item.y + dy) * 10) / 10 })));
    };
    return window.addEventListener("keydown", moveSelection), () => window.removeEventListener("keydown", moveSelection);
  }, [editMode, hud, onHudChange, selectedIds]);
  let startAction = useCallback((event, id, mode = "move") => {
    let currentHud = hudRef.current;
    if (!overlayRef.current) return;
    event.preventDefault(), event.stopPropagation();
    let groupId = currentHud.widgets[id]?.groupId, groupIds = groupId ? Object.keys(currentHud.widgets).filter((key) => currentHud.widgets[key].visible && currentHud.widgets[key].groupId === groupId) : null, additive = event.shiftKey || event.ctrlKey || event.metaKey;
    setSelectedIds((current) => additive ? [.../* @__PURE__ */ new Set([...current, ...groupIds || [id]])] : groupIds || [id]), setEditRequest((value) => value + 1), mode === "move" && event.currentTarget.focus({ preventScroll: !0 });
    let ids = groupIds || (selectedRef.current.includes(id) ? selectedRef.current : [id]), initial = Object.fromEntries(ids.map((key) => [key, { ...currentHud.widgets[key] }]));
    actionRef.current = { mode, id, ids, initial, startX: event.clientX, startY: event.clientY, frame: 0 };
    let flush = () => {
      let action = actionRef.current;
      action && (action.frame = 0, setPreview(action.latest), setGuides((current) => current.x === action.guides.x && current.y === action.guides.y ? current : action.guides));
    }, move = (moveEvent) => {
      let action = actionRef.current, bounds = overlayRef.current?.getBoundingClientRect();
      if (!(!action || !bounds)) {
        if (action.mode === "resize") {
          let delta = (moveEvent.clientX - action.startX) / 140, scale = Math.min(3, Math.max(0.4, action.initial[action.id].scale + delta));
          action.latest = Object.fromEntries(action.ids.map((key) => [key, { ...action.initial[key], scale }])), action.guides = NO_GUIDES;
        } else {
          let dx = (moveEvent.clientX - action.startX) / bounds.width * 100, dy = (moveEvent.clientY - action.startY) / bounds.height * 100, x = Math.min(96, Math.max(0, action.initial[action.id].x + dx)), y = Math.min(92, Math.max(0, action.initial[action.id].y + dy)), guideX = null, guideY = null, latestHud = hudRef.current;
          if (latestHud.snapping !== !1) {
            let others = Object.entries(latestHud.widgets).filter(([key, item]) => item.visible && !action.ids.includes(key)), xs = [...SNAP_POINTS, ...others.map(([, item]) => item.x)], ys = [...SNAP_POINTS, ...others.map(([, item]) => item.y)], nearX = xs.find((point) => Math.abs(point - x) < 0.8), nearY = ys.find((point) => Math.abs(point - y) < 0.8);
            nearX != null && (dx += nearX - x, guideX = nearX), nearY != null && (dy += nearY - y, guideY = nearY);
          }
          action.guides = guideX == null && guideY == null ? NO_GUIDES : { x: guideX, y: guideY }, action.latest = Object.fromEntries(action.ids.map((key) => [key, { ...action.initial[key], x: Math.min(96, Math.max(0, action.initial[key].x + dx)), y: Math.min(92, Math.max(0, action.initial[key].y + dy)) }]));
        }
        action.frame || (action.frame = requestAnimationFrame(flush));
      }
    }, end = () => {
      let action = actionRef.current;
      action?.frame && cancelAnimationFrame(action.frame), action?.latest && onHudChangeRef.current(updateHudWidgets(hudRef.current, action.ids, (_, key) => action.latest[key])), actionRef.current = null, setPreview(EMPTY_PREVIEW), setGuides(NO_GUIDES), window.removeEventListener("pointermove", move), window.removeEventListener("pointerup", end);
    };
    window.addEventListener("pointermove", move), window.addEventListener("pointerup", end, { once: !0 });
  }, []);
  if (!active) return null;
  let groupedIds = new Set(groupBounds.map((group) => group.groupId));
  return /* @__PURE__ */ jsxs("div", { ref: overlayRef, className: `hud-overlay${editMode ? " hud-overlay--editing" : ""}`, onPointerDown: editMode ? () => setSelectedIds((current) => [current[0]]) : void 0, children: [
    guides.x != null && /* @__PURE__ */ jsx("i", { className: "hud-snap-guide hud-snap-guide--vertical", style: { left: `${guides.x}%` } }),
    guides.y != null && /* @__PURE__ */ jsx("i", { className: "hud-snap-guide hud-snap-guide--horizontal", style: { top: `${guides.y}%` } }),
    groupBounds.filter((group) => group.backgroundEnabled).map((group) => /* @__PURE__ */ jsx("div", { className: "hud-widget-group-background", style: { left: group.left, top: group.top, width: group.width, height: group.height, backgroundColor: colorWithOpacity(group.color, group.opacity), zIndex: group.zIndex } }, group.groupId)),
    WIDGET_IDS2.map((id) => {
      let widget = preview[id] || hud.widgets[id];
      return widget?.visible ? /* @__PURE__ */ jsx(
        HudWidgetFrame,
        {
          id,
          widget,
          selected: editMode && selectedIds.includes(id),
          grouped: !!widget.groupId && groupedIds.has(widget.groupId),
          editMode,
          context,
          onStartAction: startAction,
          registerElement
        },
        id
      ) : null;
    }),
    editMode && /* @__PURE__ */ jsxs(Fragment2, { children: [
      /* @__PURE__ */ jsx("div", { className: "hud-editor-banner", children: "HUD editor \xB7 drag, arrows, multi-select and resize" }),
      /* @__PURE__ */ jsx(HudInspector, { hud, selectedIds, onChange: onHudChange, onToggle: toggleWidget, onToggleMany: toggleWidgets, onEdit: editWidget, editRequest, onClose: onCloseEditor, keys, onMusicOptionsChange: updateMusicOptions, profiles, mediaShortcuts: shortcuts, pluginsApi })
    ] })
  ] });
}
var HudOverlay_default = memo(HudOverlay);

// plugins-src/hud/HudContent.jsx
var TOTAL_WIDGETS = Object.keys(HUD_WIDGET_DEFINITIONS).length;
function HudContent({ player, setPlayerField, onOpenEditor }) {
  let fileInputRef = useRef(null), [importError, setImportError] = useState(""), [importNotice, setImportNotice] = useState(""), hud = player.hud, profiles = useHudProfiles(player, setPlayerField), setHud = (nextHud) => setPlayerField("hud", nextHud), hudRef = useRef(hud);
  hudRef.current = hud;
  let setHudRef = useRef(setHud);
  setHudRef.current = setHud;
  let toggleMany = useCallback((ids, visible) => setHudRef.current(updateHudWidgets(hudRef.current, ids, { visible })), []), toggleOne = useCallback((id, visible) => toggleMany([id], visible), [toggleMany]), setSystemMetric = useCallback((metric, enabled) => setHudRef.current({ ...hudRef.current, systemMetrics: { ...hudRef.current.systemMetrics, [metric]: enabled } }), []), activeCount = Object.values(hud.widgets).filter((widget) => widget.visible).length, handleExport = () => {
    let json = exportHud(hud), url = URL.createObjectURL(new Blob([json], { type: "application/json" })), anchor = document.createElement("a");
    anchor.href = url;
    let safeName = (profiles.active?.name || "hud").replace(/[^\p{L}\p{N}_-]+/gu, "-").replace(/^-+|-+$/g, "") || "hud";
    anchor.download = `haxballcito-hud-${safeName}.json`, anchor.click(), URL.revokeObjectURL(url), setImportError(""), setImportNotice(`"${profiles.active?.name}" exported`);
  }, handleImport = (event) => {
    let file = event.target.files?.[0];
    if (event.target.value = "", !file) return;
    let reader = new FileReader();
    reader.onload = () => {
      try {
        let name = file.name.replace(/\.json$/i, "").replace(/^node-haxball-hud-?/, "") || "Imported";
        profiles.create(name, importHud(reader.result)), setImportError(""), setImportNotice("Imported as a new profile");
      } catch {
        setImportNotice(""), setImportError("Invalid HUD file");
      }
    }, reader.onerror = () => {
      setImportNotice(""), setImportError("Could not read HUD file");
    }, reader.readAsText(file);
  };
  return /* @__PURE__ */ jsxs("div", { className: "section selected hud-settings", children: [
    /* @__PURE__ */ jsxs("div", { className: `hud-settings__hero${hud.enabled ? "" : " hud-settings__hero--off"}`, children: [
      /* @__PURE__ */ jsxs("button", { type: "button", className: "hud-settings__power", "aria-pressed": hud.enabled, onClick: () => setHud({ ...hud, enabled: !hud.enabled }), children: [
        /* @__PURE__ */ jsx(HudSwitch, { on: hud.enabled }),
        /* @__PURE__ */ jsxs("span", { children: [
          /* @__PURE__ */ jsxs("strong", { children: [
            "HUD ",
            hud.enabled ? "on" : "off"
          ] }),
          /* @__PURE__ */ jsxs("small", { children: [
            activeCount,
            " of ",
            TOTAL_WIDGETS,
            " elements shown"
          ] })
        ] })
      ] }),
      /* @__PURE__ */ jsx("button", { type: "button", className: "hud-settings__edit", onClick: onOpenEditor, disabled: !onOpenEditor, title: onOpenEditor ? "Move and style the elements on screen" : "Available from the room list or a game", children: "Edit layout" })
    ] }),
    /* @__PURE__ */ jsxs("div", { className: "hud-settings__options", children: [
      /* @__PURE__ */ jsxs("button", { type: "button", "aria-pressed": hud.showDefaultScoreboard, onClick: () => setHud({ ...hud, showDefaultScoreboard: !hud.showDefaultScoreboard }), children: [
        /* @__PURE__ */ jsx(HudSwitch, { on: hud.showDefaultScoreboard }),
        "Default scoreboard"
      ] }),
      /* @__PURE__ */ jsxs("button", { type: "button", "aria-pressed": hud.snapping !== !1, onClick: () => setHud({ ...hud, snapping: hud.snapping === !1 }), children: [
        /* @__PURE__ */ jsx(HudSwitch, { on: hud.snapping !== !1 }),
        "Magnetic snapping"
      ] })
    ] }),
    /* @__PURE__ */ jsx(HudProfileBar, { profiles }),
    /* @__PURE__ */ jsx(HudElementPicker, { hud, detailed: !0, onToggle: toggleOne, onToggleMany: toggleMany, onSystemMetric: setSystemMetric }),
    /* @__PURE__ */ jsxs("div", { className: "hud-settings__footer", children: [
      /* @__PURE__ */ jsx("button", { type: "button", onClick: handleExport, children: "Export" }),
      /* @__PURE__ */ jsx("button", { type: "button", onClick: () => fileInputRef.current?.click(), children: "Import" }),
      /* @__PURE__ */ jsx("input", { ref: fileInputRef, type: "file", accept: "application/json,.json", onChange: handleImport, hidden: !0 }),
      /* @__PURE__ */ jsx("button", { type: "button", className: "hud-settings__reset", title: "Reset this profile to the default layout", onClick: () => setHud(hudFromSnapshot(null, hud)), children: "Reset profile" }),
      (importNotice || importError) && /* @__PURE__ */ jsx("span", { className: `hud-settings__status${importError ? " hud-settings__status--error" : ""}`, children: importError || importNotice })
    ] })
  ] });
}

// plugins-src/hud/useMediaShortcuts.js
var REPEATABLE = /* @__PURE__ */ new Set(["volumeUp", "volumeDown"]), paused = 0;
function pauseMediaShortcuts() {
  return paused++, () => {
    paused = Math.max(0, paused - 1);
  };
}
function useMediaShortcuts(stored) {
  useEffect(() => {
    let mediaSupported = isMediaControlSupported(), actions = /* @__PURE__ */ new Map();
    if (Object.entries(mediaShortcuts(stored)).forEach(([action, list]) => {
      (mediaSupported || action.startsWith("shorts")) && list.forEach((shortcut) => actions.set(shortcut, action));
    }), !actions.size) return;
    let onKeyDown = (event) => {
      if (paused) return;
      let target2 = event.target;
      if (target2 && (target2.tagName === "INPUT" || target2.tagName === "TEXTAREA" || target2.tagName === "SELECT" || target2.isContentEditable)) return;
      let shortcut = shortcutFromEvent(event), action = shortcut && actions.get(shortcut);
      if (action && !(action === "search" && !requestMusicSearch())) {
        if (action.startsWith("shorts")) {
          if (event.repeat || !sendShortVideoCommand(action)) return;
          event.preventDefault(), event.stopImmediatePropagation();
          return;
        }
        event.preventDefault(), event.stopImmediatePropagation(), !(action === "search" || event.repeat && !REPEATABLE.has(action)) && sendMediaCommand(action);
      }
    };
    return window.addEventListener("keydown", onKeyDown, !0), () => window.removeEventListener("keydown", onKeyDown, !0);
  }, [stored]);
}

// plugins-src/hud/MediaShortcutsEditor.jsx
function MediaShortcutsEditor({ stored, setPlayerField }) {
  let shortcuts = mediaShortcuts(stored), [recording, setRecording] = useState(null), [conflict, setConflict] = useState("");
  useEffect(() => {
    if (!recording) return;
    let resume = pauseMediaShortcuts(), onKeyDown = (event) => {
      if (event.preventDefault(), event.stopImmediatePropagation(), event.code === "Escape") {
        setRecording(null);
        return;
      }
      let shortcut = shortcutFromEvent(event);
      if (!shortcut) return;
      let owner = SHORTCUT_ACTIONS.find(([action]) => action !== recording && shortcuts[action].includes(shortcut));
      if (owner) {
        setConflict(`${formatShortcut(shortcut)} is already used for "${owner[1]}"`);
        return;
      }
      setConflict(""), shortcuts[recording].includes(shortcut) || setPlayerField("mediaShortcuts", { ...shortcuts, [recording]: [...shortcuts[recording], shortcut] }), setRecording(null);
    };
    return window.addEventListener("keydown", onKeyDown, !0), () => {
      window.removeEventListener("keydown", onKeyDown, !0), resume();
    };
  }, [recording, shortcuts, setPlayerField]);
  let remove = (action, shortcut) => setPlayerField("mediaShortcuts", { ...shortcuts, [action]: shortcuts[action].filter((value) => value !== shortcut) });
  return /* @__PURE__ */ jsxs("div", { className: "media-shortcuts", children: [
    /* @__PURE__ */ jsxs("div", { className: "media-shortcuts__head", children: [
      /* @__PURE__ */ jsx("strong", { children: "Music and short-video controls" }),
      /* @__PURE__ */ jsx("button", { type: "button", onClick: () => {
        setConflict(""), setPlayerField("mediaShortcuts", { ...DEFAULT_MEDIA_SHORTCUTS });
      }, children: "Reset" })
    ] }),
    isMediaControlSupported() && /* @__PURE__ */ jsx("p", { children: "Control the music shown in the Music HUD while you play, without pausing. They work even when the widget's buttons are hidden. Volume changes only the music app's volume. Search plays inside the HUD with the YouTube Music desktop app Pear Desktop (API Server plugin on); for Spotify it opens the search in the Spotify app. Combine a key with Alt, Ctrl or Shift so it never clashes with your game keys." }),
    recording && /* @__PURE__ */ jsxs("div", { className: "media-shortcuts__recording", children: [
      "Press the new shortcut for \u201C",
      SHORTCUT_ACTIONS.find(([action]) => action === recording)?.[1],
      "\u201D\u2026 (Esc cancels)"
    ] }),
    conflict && /* @__PURE__ */ jsx("div", { className: "media-shortcuts__conflict", children: conflict }),
    isMediaControlSupported() && MEDIA_ACTIONS.map(([action, label]) => /* @__PURE__ */ jsxs("div", { className: "inputrow", children: [
      /* @__PURE__ */ jsx("div", { children: label }),
      shortcuts[action].map((shortcut) => /* @__PURE__ */ jsxs("div", { children: [
        formatShortcut(shortcut),
        /* @__PURE__ */ jsx("i", { onClick: () => remove(action, shortcut), className: "icon-cancel" })
      ] }, shortcut)),
      /* @__PURE__ */ jsx("i", { onClick: () => {
        setConflict(""), setRecording(action);
      }, className: "icon-plus", title: "Add shortcut" })
    ] }, action)),
    /* @__PURE__ */ jsx("strong", { className: "media-shortcuts__group", children: "Short videos (TikTok / Reels / Shorts)" }),
    /* @__PURE__ */ jsx("p", { children: 'For the "Short videos" HUD element: show or hide it (hiding pauses the video and, in split screen, gives the game the whole window back), change video, pause and mute, without leaving the game.' }),
    SHORTS_ACTIONS.map(([action, label]) => /* @__PURE__ */ jsxs("div", { className: "inputrow", children: [
      /* @__PURE__ */ jsx("div", { children: label }),
      shortcuts[action].map((shortcut) => /* @__PURE__ */ jsxs("div", { children: [
        formatShortcut(shortcut),
        /* @__PURE__ */ jsx("i", { onClick: () => remove(action, shortcut), className: "icon-cancel" })
      ] }, shortcut)),
      /* @__PURE__ */ jsx("i", { onClick: () => {
        setConflict(""), setRecording(action);
      }, className: "icon-plus", title: "Add shortcut" })
    ] }, action))
  ] });
}

// plugins-src/_shared/compat.js
var LOCAL_EVENTS = ["dataChanged", "instanceChanged"], SCREEN_OF_PLACE = { game: (screen) => screen === "game", roomList: (screen) => screen === "roomList", app: () => !0 };
function readJson(key, fallback) {
  try {
    let value = localStorage.getItem(key);
    return value == null ? fallback : JSON.parse(value);
  } catch {
    return fallback;
  }
}
function promptDialog({ title = "", message = "", placeholder = "", inputType = "text", submitText = "OK", cancelText = "Cancel" } = {}) {
  return new Promise((resolve) => {
    let back = document.createElement("div");
    back.style.cssText = "position:fixed;inset:0;z-index:2147483000;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,.45);font:14px 'Segoe UI',system-ui,sans-serif";
    let box = document.createElement("form");
    box.style.cssText = "min-width:300px;max-width:90vw;padding:14px 16px;border-radius:6px;background:#1a2125;color:#fff;box-shadow:0 6px 24px rgba(0,0,0,.5)";
    let heading = document.createElement("h3");
    heading.textContent = title, heading.style.cssText = "margin:0 0 6px;font-size:16px";
    let text2 = document.createElement("p");
    text2.textContent = message, text2.style.cssText = "margin:0 0 10px;opacity:.85";
    let input = document.createElement("input");
    input.type = inputType === "password" ? "password" : "text", input.placeholder = placeholder, input.style.cssText = "width:100%;box-sizing:border-box;padding:6px 8px;border:1px solid #3a4a55;border-radius:4px;background:#11171a;color:#fff";
    let row = document.createElement("div");
    row.style.cssText = "display:flex;gap:8px;justify-content:flex-end;margin-top:12px";
    let cancel = document.createElement("button");
    cancel.type = "button", cancel.textContent = cancelText;
    let ok = document.createElement("button");
    ok.type = "submit", ok.textContent = submitText;
    for (let button of [cancel, ok]) button.style.cssText = "padding:5px 12px;border:0;border-radius:4px;background:#244967;color:#fff;cursor:pointer";
    row.append(cancel, ok), box.append(...title ? [heading] : [], ...message ? [text2] : [], input, row), back.append(box);
    let finish = (value) => {
      back.remove(), resolve(value);
    };
    box.addEventListener("submit", (event) => {
      event.preventDefault(), finish(input.value);
    }), cancel.addEventListener("click", () => finish(null)), input.addEventListener("keydown", (event) => {
      event.stopPropagation(), event.key === "Escape" && finish(null);
    }), document.body.append(back), input.focus();
  });
}
async function selectedRoomFromList() {
  let row = document.querySelector("tr.selected");
  if (!row) return null;
  let name = row.querySelector('[data-hook="name"]')?.textContent ?? "", players = row.querySelector('[data-hook="players"]')?.textContent ?? "", flag = (row.querySelector('[data-hook="flag"]')?.className.match(/\bf-(\S+)/) ?? [])[1], rooms = [];
  try {
    rooms = await globalThis.API?.Utils?.getRoomList?.() ?? [];
  } catch {
    return null;
  }
  let same = rooms.filter((room) => room.data?.name === name);
  return same.find((room) => `${room.data.players}/${room.data.maxPlayers}` === players && (!flag || room.data.flag === flag)) ?? same[0] ?? null;
}
var holdNote = null;
function showHold(lines) {
  holdNote || (holdNote = document.createElement("div"), holdNote.style.cssText = "position:fixed;left:50%;bottom:18%;transform:translateX(-50%);z-index:2147482000;padding:8px 14px;border-radius:6px;background:rgba(0,0,0,.7);color:#fff;font:14px 'Segoe UI',system-ui,sans-serif;text-align:center;pointer-events:none;white-space:pre-line", document.body.append(holdNote)), holdNote.textContent = [].concat(lines ?? []).join(`
`);
}
function hideHold() {
  holdNote?.remove(), holdNote = null;
}
function withCompat(app, name) {
  if (!app || app.instance !== void 0) return app;
  let listeners3 = new Map(LOCAL_EVENTS.map((event) => [event, /* @__PURE__ */ new Set()])), cleanups = /* @__PURE__ */ new Set(), dataKey = `haxballcito-plugin:${name}`, panels = /* @__PURE__ */ new Set(), showPanels = () => {
    let screen = app.screen;
    for (let panel of panels) {
      let visible = SCREEN_OF_PLACE[panel.place]?.(screen) ?? !1;
      if (visible && !panel.container) {
        panel.container = document.createElement("div"), panel.container.className = `plugin-panel plugin-panel--${name}`, panel.container.style.cssText = `position:fixed;inset:0;pointer-events:none;z-index:${1e3 + (panel.order ?? 0)}`, document.body.append(panel.container);
        try {
          panel.cleanup = panel.render(panel.container);
        } catch (error) {
          console.error(`[plugin ${name}] panel failed`, error);
        }
      } else if (!visible && panel.container) {
        try {
          panel.cleanup?.();
        } catch (error) {
          console.error(`[plugin ${name}] panel cleanup failed`, error);
        }
        panel.container.remove(), panel.container = panel.cleanup = null;
      }
    }
  }, offScreen = null, poly = {
    get instance() {
      return { id: "main", active: !0 };
    },
    get data() {
      return readJson(dataKey, null);
    },
    setData(value) {
      localStorage.setItem(dataKey, JSON.stringify(value ?? null)), listeners3.get("dataChanged").forEach((fn) => fn({}));
    },
    get player() {
      return readJson("playerData", {});
    },
    get selectedRoom() {
      return null;
    },
    get gameAudio() {
      return null;
    },
    get plugins() {
      return null;
    },
    get ui() {
      return globalThis.__nodeHaxballClientUi ?? null;
    },
    getNetworkStats: async () => null,
    prompt: promptDialog,
    addSettingsTab: () => () => {
    },
    hideScoreboard() {
      let style = document.createElement("style");
      style.textContent = ".game-state-view .bar-container{visibility:hidden!important}", document.head.append(style);
      let remove = () => {
        style.remove(), cleanups.delete(remove);
      };
      return cleanups.add(remove), remove;
    },
    addPanel({ place, render, order = 0 }) {
      if (typeof render != "function") throw new Error("addPanel: render must be a function");
      let panel = { place, render, order, container: null, cleanup: null };
      panels.add(panel), offScreen ??= app.on("screenChanged", showPanels), showPanels();
      let remove = () => {
        if (panels.delete(panel), panel.container) {
          try {
            panel.cleanup?.();
          } catch {
          }
          panel.container.remove();
        }
        cleanups.delete(remove);
      };
      return cleanups.add(remove), remove;
    },
    addButton(options) {
      let onClick = options?.onClick;
      return typeof onClick != "function" || options.place !== "roomList" ? app.addButton(options) : app.addButton({ ...options, onClick: async () => onClick({ selectedRoom: await selectedRoomFromList() }) });
    },
    on(event, fn) {
      return listeners3.has(event) ? (listeners3.get(event).add(fn), () => listeners3.get(event).delete(fn)) : event === "joinFailed" ? app.on(event, (e) => fn(e.hold ? e : { ...e, hold: showHold })) : event === "screenChanged" || event === "roomJoined" ? app.on(event, (e) => {
        (event === "roomJoined" || e?.screen !== "joining") && hideHold(), fn(e);
      }) : app.on(event, fn);
    },
    // Everything the stand-ins added, removed when the plugin stops (its client part returns this too).
    disposeCompat() {
      [...cleanups].forEach((remove) => remove()), hideHold(), offScreen?.(), offScreen = null;
    }
  };
  return new Proxy(app, {
    get(target2, prop) {
      return prop === "on" || prop === "addButton" || prop === "disposeCompat" ? poly[prop] : prop in target2 ? Reflect.get(target2, prop) : prop in poly ? poly[prop] : void 0;
    }
  });
}

// plugins-src/hud/plugin.jsx
function createStore(initial) {
  let value = initial, listeners3 = /* @__PURE__ */ new Set();
  return {
    get: () => value,
    set(next) {
      value = typeof next == "function" ? next(value) : next, listeners3.forEach((listener) => listener());
    },
    subscribe(listener) {
      return listeners3.add(listener), () => listeners3.delete(listener);
    }
  };
}
var useStore = (store) => useSyncExternalStore(store.subscribe, store.get, store.get), EMPTY_STATS2 = { shots: { red: 0, blue: 0 }, streak: { teamId: 0, count: 0 }, goals: [], ballSpeed: 0 }, matchStats = createStore(EMPTY_STATS2), handicap = createStore(0), editor = createStore(!1);
function Hud(API) {
  let { AllowFlags, Plugin } = API;
  Object.setPrototypeOf(this, Plugin.prototype), Plugin.call(this, "hud", !1, {
    version: "2.0",
    author: "EduMejorado",
    description: `A HUD over the game you lay out yourself: score, timer, keystrokes, ping, FPS, system usage, match stats, radar, weather, music and more.
Set it up in Settings > HUD; edit the layout with the HUD button in a game or /hud.`,
    allowFlags: AllowFlags.CreateRoom | AllowFlags.JoinRoom
  });
  let that = this, lastKicker = null, playerInfo = (id) => {
    let player = that.room?.getPlayer?.(id);
    return { id, name: player?.name || `Player ${id}`, teamId: player?.team?.id };
  };
  this.onGameStart = () => {
    lastKicker = null, matchStats.set((current) => ({ ...current, shots: { red: 0, blue: 0 }, goals: [], ballSpeed: 0 }));
  }, this.onGameEnd = (winningTeamId) => {
    matchStats.set((current) => ({
      ...current,
      streak: current.streak.teamId === winningTeamId ? { teamId: winningTeamId, count: current.streak.count + 1 } : { teamId: winningTeamId, count: 1 }
    }));
  }, this.onTeamGoal = (teamId) => {
    let scorer = lastKicker;
    matchStats.set((current) => ({
      ...current,
      goals: [...current.goals, {
        id: `${Date.now()}-${current.goals.length}`,
        teamId,
        name: scorer?.name || "Unknown",
        ownGoal: !!(scorer?.teamId && scorer.teamId !== teamId)
      }].slice(-8)
    }));
  }, this.onPlayerBallKick = (playerId) => {
    let room = that.room, kicker = room?.getPlayer?.(playerId), ball = room?.gameState?.physicsState?.discs?.[0], speed = ball?.speed ? Math.hypot(ball.speed.x, ball.speed.y) * 60 : 0;
    lastKicker = playerInfo(playerId);
    let onTarget = !1;
    if (ball?.speed && kicker?.team?.id) {
      let projected = { x: ball.pos.x + ball.speed.x * 240, y: ball.pos.y + ball.speed.y * 240 }, targetGoal = room.gameState?.stadium?.goals?.find((goal) => goal.team?.id && goal.team.id !== kicker.team.id);
      try {
        onTarget = !!targetGoal?.check?.(ball.pos, projected);
      } catch {
        onTarget = !1;
      }
    }
    let side = kicker?.team?.id === 1 ? "red" : "blue";
    matchStats.set((current) => ({
      ...current,
      ballSpeed: speed,
      shots: onTarget ? { ...current.shots, [side]: current.shots[side] + 1 } : current.shots
    }));
  }, this.onCollisionDiscVsDisc = (discId1, discPlayerId1, discId2, discPlayerId2) => {
    let playerId = discId1 === 0 ? discPlayerId2 : discId2 === 0 ? discPlayerId1 : null;
    playerId == null || lastKicker?.id === playerId || (lastKicker = playerInfo(playerId));
  }, this.onHandicapChange = (value) => handicap.set(Number(value) || 0);
}
var DATA_FIELDS = ["hud", "hudProfiles", "mediaShortcuts"];
function readData(app) {
  let stored = app.data && typeof app.data == "object" ? app.data : null, legacy = stored ? null : app.player ?? {}, source = stored ?? legacy, hud;
  try {
    hud = source.hud ? importHud({ hud: source.hud }) : cloneDefaultHud();
  } catch {
    hud = cloneDefaultHud();
  }
  return { hud, hudProfiles: source.hudProfiles ?? null, mediaShortcuts: source.mediaShortcuts ?? null };
}
function createSettings(app) {
  let store = createStore(readData(app));
  return { store, setField: (field, value) => {
    DATA_FIELDS.includes(field) && (store.set((current) => ({ ...current, [field]: value })), app.setData(store.get()));
  }, reload: () => store.set(readData(app)) };
}
function useSettings(settings) {
  return useStore(settings.store);
}
function usePlayer(app, playerStore) {
  return useStore(playerStore) ?? app.player ?? {};
}
function MediaShortcuts({ settings }) {
  let { mediaShortcuts: mediaShortcuts2 } = useSettings(settings);
  return useMediaShortcuts(mediaShortcuts2), null;
}
function useRoomName(app) {
  let [name, setName] = useState(() => app.room?.name ?? "");
  return useEffect(() => {
    let timer = setInterval(() => setName(app.room?.name ?? ""), 1e3);
    return () => clearInterval(timer);
  }, [app]), name;
}
function GameHud({ app, settings, playerStore, latencyStore, languageStore }) {
  let data = useSettings(settings), player = usePlayer(app, playerStore), editing = useStore(editor), stats = useStore(matchStats), handicapValue = useStore(handicap), latency = useStore(latencyStore), language = useStore(languageStore), roomName = useRoomName(app), roomRef = useRef(app.room);
  roomRef.current = app.room;
  let profiles = useHudProfiles(data, settings.setField);
  return !data.hud.enabled && !editing ? null : /* @__PURE__ */ jsx(
    HudOverlay_default,
    {
      profiles,
      mediaShortcuts: data.mediaShortcuts,
      hud: data.hud,
      onHudChange: (hud) => settings.setField("hud", hud),
      editMode: editing,
      onCloseEditor: () => editor.set(!1),
      pluginsApi: app.plugins ?? null,
      roomRef,
      roomName,
      latency,
      language,
      handicap: handicapValue,
      extrapolation: player.extrapolation,
      keys: player.keys,
      geo: player.geo,
      matchStats: stats
    }
  );
}
function previewRoom(player) {
  let currentPlayer = {
    id: 1,
    name: player.name || "Player preview",
    avatar: player.avatar,
    avatarNumber: player.avatar || 1,
    ping: null,
    team: { id: 1 },
    disc: { pos: { x: -12, y: 0 } }
  }, players = [currentPlayer];
  return {
    currentPlayer,
    players,
    renderer: { fps: () => null, inputLag: () => null, renderTime: () => null },
    stadium: { name: "Map preview" },
    state: {
      teamColors: [
        null,
        { angle: 0, text: 16777215, inner: [15035990, 16777215] },
        { angle: 64, text: 16777215, inner: [5671397, 1916792, 16777215] }
      ]
    },
    gameState: {
      redScore: 2,
      blueScore: 1,
      timeElapsed: 95,
      stadium: { name: "Map preview" },
      players,
      physicsState: { discs: [{ pos: { x: 0, y: 0 }, radius: 10 }] }
    }
  };
}
var PREVIEW_STATS = { shots: { red: 4, blue: 2 }, streak: { teamId: 1, count: 2 }, goals: [], ballSpeed: 720 };
function StandaloneEditor({ app, settings, playerStore, languageStore }) {
  let data = useSettings(settings), player = usePlayer(app, playerStore), editing = useStore(editor), roomRef = useRef(null);
  roomRef.current = previewRoom(player);
  let language = useStore(languageStore), profiles = useHudProfiles(data, settings.setField);
  return editing ? /* @__PURE__ */ jsxs("div", { className: "hud-standalone-editor", children: [
    /* @__PURE__ */ jsx("div", { className: "hud-standalone-editor__field", "aria-hidden": "true" }),
    /* @__PURE__ */ jsx("div", { className: "hud-standalone-editor__note", children: "Preview data \xB7 changes are saved to the active profile" }),
    /* @__PURE__ */ jsx(
      HudOverlay_default,
      {
        profiles,
        mediaShortcuts: data.mediaShortcuts,
        hud: data.hud,
        onHudChange: (hud) => settings.setField("hud", hud),
        editMode: !0,
        onCloseEditor: () => editor.set(!1),
        pluginsApi: app.plugins ?? null,
        roomRef,
        roomName: "Room name preview",
        latency: null,
        language,
        handicap: 0,
        extrapolation: player.extrapolation,
        keys: player.keys,
        geo: player.geo,
        matchStats: PREVIEW_STATS
      }
    )
  ] }) : null;
}
function SettingsTab({ app, settings, close }) {
  let data = useSettings(settings), canEdit = app.screen === "game" || app.screen === "roomList";
  return /* @__PURE__ */ jsxs(Fragment2, { children: [
    /* @__PURE__ */ jsx(
      HudContent,
      {
        player: data,
        setPlayerField: settings.setField,
        onOpenEditor: canEdit ? () => {
          close(), editor.set(!0);
        } : null
      }
    ),
    /* @__PURE__ */ jsx("div", { className: "hud-settings hud-settings--shortcuts", children: /* @__PURE__ */ jsx(MediaShortcutsEditor, { stored: data.mediaShortcuts, setPlayerField: settings.setField }) }),
    app.plugins && // Every plugin, also those with no HUD element, with the HUD editor's controls.
    /* @__PURE__ */ jsx("div", { className: "hud-settings hud-settings--plugins hud-editor-panel hud-editor-panel--inline", children: /* @__PURE__ */ jsx(HudPlugins, { api: app.plugins, detailed: !0 }) })
  ] });
}
var mount = (container, element) => {
  let root = createRoot(container);
  return root.render(element), () => setTimeout(() => root.unmount(), 0);
};
Hud.client = function(app) {
  app = withCompat(app, "hud");
  let removeStyle = addStyle("hud", hud_default), settings = createSettings(app), playerStore = createStore(app.player), latencyStore = createStore(null), languageStore = createStore(app.language), restoreScoreboard = null, restoreClientHud = null, syncHiding = () => {
    let { hud } = settings.store.get(), hideScoreboard = hud.enabled && !hud.showDefaultScoreboard;
    hideScoreboard && !restoreScoreboard && (restoreScoreboard = app.hideScoreboard()), !hideScoreboard && restoreScoreboard && (restoreScoreboard(), restoreScoreboard = null), hud.enabled && !restoreClientHud && (restoreClientHud = app.hideHud()), !hud.enabled && restoreClientHud && (restoreClientHud(), restoreClientHud = null);
  }, unsubscribe = settings.store.subscribe(syncHiding);
  syncHiding(), app.on("dataChanged", () => {
    playerStore.set(app.player);
    let stored = app.data;
    stored && JSON.stringify(stored) !== JSON.stringify(settings.store.get()) && settings.reload();
  }), app.on("ping", ({ ping }) => {
    Number.isFinite(ping) && ping >= 0 && latencyStore.set(Math.round(ping));
  }), app.on("languageChanged", ({ language }) => languageStore.set(language));
  let isHost = !1;
  app.on("roomJoined", ({ isHost: host }) => {
    isHost = !!host, latencyStore.set(isHost ? 0 : null), matchStats.set(EMPTY_STATS2), handicap.set(0);
  }), app.on("roomLeft", () => {
    isHost = !1, latencyStore.set(null);
  });
  let redSince = null, warned = !1, calmSince = null, lagTimer = setInterval(() => {
    let { hud } = settings.store.get(), widget = hud?.widgets?.latency, ping = latencyStore.get();
    if (!(app.room && !isHost && hud?.enabled && widget?.visible && widget.options?.lagNotice !== !1) || !Number.isFinite(ping)) {
      redSince = null;
      return;
    }
    let now = Date.now();
    ping > LAG_PING ? (calmSince = null, redSince ??= now, !warned && now - redSince >= 2e3 && (warned = !0, app.notice(pingText(languageStore.get()).lag(ping)))) : (redSince = null, warned && now - (calmSince ??= now) >= 1e4 && (warned = !1, calmSince = null));
  }, 500);
  return app.on("screenChanged", ({ screen }) => {
    screen !== "game" && screen !== "roomList" && editor.set(!1);
  }), app.data || app.setData(settings.store.get()), app.addPanel({ id: "overlay", place: "game", render: (container) => mount(container, /* @__PURE__ */ jsx(GameHud, { app, settings, playerStore, latencyStore, languageStore })) }), app.addPanel({ id: "editor", place: "roomList", render: (container) => mount(container, /* @__PURE__ */ jsx(StandaloneEditor, { app, settings, playerStore, languageStore })) }), app.addPanel({ id: "shortcuts", place: "app", render: (container) => mount(container, /* @__PURE__ */ jsx(MediaShortcuts, { settings })) }), app.addSettingsTab({ id: "hud", label: "HUD", render: (container, { close }) => mount(container, /* @__PURE__ */ jsx(SettingsTab, { app, settings, close })) }), app.addButton({ place: "game", label: "HUD", icon: "popup", iconOnly: !0, title: "HUD: edit the layout [/hud]", onClick: () => editor.set(!0) }), app.addButton({ place: "roomList", label: "HUD", icon: "popup", title: "Edit the HUD layout", onClick: () => editor.set(!0) }), app.addChatCommand("hud", () => editor.set(!0), { description: "Edit the HUD layout" }), () => {
    clearInterval(lagTimer), unsubscribe(), editor.set(!1), restoreScoreboard?.(), restoreClientHud?.(), removeStyle(), app.disposeCompat?.();
  };
};
var plugin_default = Hud;
module.exports = module.exports.default;
