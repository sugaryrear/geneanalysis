var Pi = { exports: {} }, wr = {}, zi = { exports: {} }, $ = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var za;
function Uf() {
  if (za) return $;
  za = 1;
  var x = Symbol.for("react.element"), z = Symbol.for("react.portal"), h = Symbol.for("react.fragment"), R = Symbol.for("react.strict_mode"), I = Symbol.for("react.profiler"), ee = Symbol.for("react.provider"), ie = Symbol.for("react.context"), W = Symbol.for("react.forward_ref"), A = Symbol.for("react.suspense"), ue = Symbol.for("react.memo"), fe = Symbol.for("react.lazy"), Q = Symbol.iterator;
  function F(c) {
    return c === null || typeof c != "object" ? null : (c = Q && c[Q] || c["@@iterator"], typeof c == "function" ? c : null);
  }
  var J = { isMounted: function() {
    return !1;
  }, enqueueForceUpdate: function() {
  }, enqueueReplaceState: function() {
  }, enqueueSetState: function() {
  } }, xe = Object.assign, K = {};
  function B(c, y, U) {
    this.props = c, this.context = y, this.refs = K, this.updater = U || J;
  }
  B.prototype.isReactComponent = {}, B.prototype.setState = function(c, y) {
    if (typeof c != "object" && typeof c != "function" && c != null) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
    this.updater.enqueueSetState(this, c, y, "setState");
  }, B.prototype.forceUpdate = function(c) {
    this.updater.enqueueForceUpdate(this, c, "forceUpdate");
  };
  function ke() {
  }
  ke.prototype = B.prototype;
  function Ae(c, y, U) {
    this.props = c, this.context = y, this.refs = K, this.updater = U || J;
  }
  var Se = Ae.prototype = new ke();
  Se.constructor = Ae, xe(Se, B.prototype), Se.isPureReactComponent = !0;
  var de = Array.isArray, Be = Object.prototype.hasOwnProperty, Ee = { current: null }, _e = { key: !0, ref: !0, __self: !0, __source: !0 };
  function ye(c, y, U) {
    var V, Y = {}, G = null, te = null;
    if (y != null) for (V in y.ref !== void 0 && (te = y.ref), y.key !== void 0 && (G = "" + y.key), y) Be.call(y, V) && !_e.hasOwnProperty(V) && (Y[V] = y[V]);
    var q = arguments.length - 2;
    if (q === 1) Y.children = U;
    else if (1 < q) {
      for (var ae = Array(q), qe = 0; qe < q; qe++) ae[qe] = arguments[qe + 2];
      Y.children = ae;
    }
    if (c && c.defaultProps) for (V in q = c.defaultProps, q) Y[V] === void 0 && (Y[V] = q[V]);
    return { $$typeof: x, type: c, key: G, ref: te, props: Y, _owner: Ee.current };
  }
  function D(c, y) {
    return { $$typeof: x, type: c.type, key: y, ref: c.ref, props: c.props, _owner: c._owner };
  }
  function se(c) {
    return typeof c == "object" && c !== null && c.$$typeof === x;
  }
  function Me(c) {
    var y = { "=": "=0", ":": "=2" };
    return "$" + c.replace(/[=:]/g, function(U) {
      return y[U];
    });
  }
  var H = /\/+/g;
  function re(c, y) {
    return typeof c == "object" && c !== null && c.key != null ? Me("" + c.key) : y.toString(36);
  }
  function $e(c, y, U, V, Y) {
    var G = typeof c;
    (G === "undefined" || G === "boolean") && (c = null);
    var te = !1;
    if (c === null) te = !0;
    else switch (G) {
      case "string":
      case "number":
        te = !0;
        break;
      case "object":
        switch (c.$$typeof) {
          case x:
          case z:
            te = !0;
        }
    }
    if (te) return te = c, Y = Y(te), c = V === "" ? "." + re(te, 0) : V, de(Y) ? (U = "", c != null && (U = c.replace(H, "$&/") + "/"), $e(Y, y, U, "", function(qe) {
      return qe;
    })) : Y != null && (se(Y) && (Y = D(Y, U + (!Y.key || te && te.key === Y.key ? "" : ("" + Y.key).replace(H, "$&/") + "/") + c)), y.push(Y)), 1;
    if (te = 0, V = V === "" ? "." : V + ":", de(c)) for (var q = 0; q < c.length; q++) {
      G = c[q];
      var ae = V + re(G, q);
      te += $e(G, y, U, ae, Y);
    }
    else if (ae = F(c), typeof ae == "function") for (c = ae.call(c), q = 0; !(G = c.next()).done; ) G = G.value, ae = V + re(G, q++), te += $e(G, y, U, ae, Y);
    else if (G === "object") throw y = String(c), Error("Objects are not valid as a React child (found: " + (y === "[object Object]" ? "object with keys {" + Object.keys(c).join(", ") + "}" : y) + "). If you meant to render a collection of children, use an array instead.");
    return te;
  }
  function De(c, y, U) {
    if (c == null) return c;
    var V = [], Y = 0;
    return $e(c, V, "", "", function(G) {
      return y.call(U, G, Y++);
    }), V;
  }
  function Qe(c) {
    if (c._status === -1) {
      var y = c._result;
      y = y(), y.then(function(U) {
        (c._status === 0 || c._status === -1) && (c._status = 1, c._result = U);
      }, function(U) {
        (c._status === 0 || c._status === -1) && (c._status = 2, c._result = U);
      }), c._status === -1 && (c._status = 0, c._result = y);
    }
    if (c._status === 1) return c._result.default;
    throw c._result;
  }
  var he = { current: null }, S = { transition: null }, M = { ReactCurrentDispatcher: he, ReactCurrentBatchConfig: S, ReactCurrentOwner: Ee };
  function _() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return $.Children = { map: De, forEach: function(c, y, U) {
    De(c, function() {
      y.apply(this, arguments);
    }, U);
  }, count: function(c) {
    var y = 0;
    return De(c, function() {
      y++;
    }), y;
  }, toArray: function(c) {
    return De(c, function(y) {
      return y;
    }) || [];
  }, only: function(c) {
    if (!se(c)) throw Error("React.Children.only expected to receive a single React element child.");
    return c;
  } }, $.Component = B, $.Fragment = h, $.Profiler = I, $.PureComponent = Ae, $.StrictMode = R, $.Suspense = A, $.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = M, $.act = _, $.cloneElement = function(c, y, U) {
    if (c == null) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + c + ".");
    var V = xe({}, c.props), Y = c.key, G = c.ref, te = c._owner;
    if (y != null) {
      if (y.ref !== void 0 && (G = y.ref, te = Ee.current), y.key !== void 0 && (Y = "" + y.key), c.type && c.type.defaultProps) var q = c.type.defaultProps;
      for (ae in y) Be.call(y, ae) && !_e.hasOwnProperty(ae) && (V[ae] = y[ae] === void 0 && q !== void 0 ? q[ae] : y[ae]);
    }
    var ae = arguments.length - 2;
    if (ae === 1) V.children = U;
    else if (1 < ae) {
      q = Array(ae);
      for (var qe = 0; qe < ae; qe++) q[qe] = arguments[qe + 2];
      V.children = q;
    }
    return { $$typeof: x, type: c.type, key: Y, ref: G, props: V, _owner: te };
  }, $.createContext = function(c) {
    return c = { $$typeof: ie, _currentValue: c, _currentValue2: c, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null }, c.Provider = { $$typeof: ee, _context: c }, c.Consumer = c;
  }, $.createElement = ye, $.createFactory = function(c) {
    var y = ye.bind(null, c);
    return y.type = c, y;
  }, $.createRef = function() {
    return { current: null };
  }, $.forwardRef = function(c) {
    return { $$typeof: W, render: c };
  }, $.isValidElement = se, $.lazy = function(c) {
    return { $$typeof: fe, _payload: { _status: -1, _result: c }, _init: Qe };
  }, $.memo = function(c, y) {
    return { $$typeof: ue, type: c, compare: y === void 0 ? null : y };
  }, $.startTransition = function(c) {
    var y = S.transition;
    S.transition = {};
    try {
      c();
    } finally {
      S.transition = y;
    }
  }, $.unstable_act = _, $.useCallback = function(c, y) {
    return he.current.useCallback(c, y);
  }, $.useContext = function(c) {
    return he.current.useContext(c);
  }, $.useDebugValue = function() {
  }, $.useDeferredValue = function(c) {
    return he.current.useDeferredValue(c);
  }, $.useEffect = function(c, y) {
    return he.current.useEffect(c, y);
  }, $.useId = function() {
    return he.current.useId();
  }, $.useImperativeHandle = function(c, y, U) {
    return he.current.useImperativeHandle(c, y, U);
  }, $.useInsertionEffect = function(c, y) {
    return he.current.useInsertionEffect(c, y);
  }, $.useLayoutEffect = function(c, y) {
    return he.current.useLayoutEffect(c, y);
  }, $.useMemo = function(c, y) {
    return he.current.useMemo(c, y);
  }, $.useReducer = function(c, y, U) {
    return he.current.useReducer(c, y, U);
  }, $.useRef = function(c) {
    return he.current.useRef(c);
  }, $.useState = function(c) {
    return he.current.useState(c);
  }, $.useSyncExternalStore = function(c, y, U) {
    return he.current.useSyncExternalStore(c, y, U);
  }, $.useTransition = function() {
    return he.current.useTransition();
  }, $.version = "18.3.1", $;
}
var La;
function Di() {
  return La || (La = 1, zi.exports = Uf()), zi.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ta;
function Af() {
  if (Ta) return wr;
  Ta = 1;
  var x = Di(), z = Symbol.for("react.element"), h = Symbol.for("react.fragment"), R = Object.prototype.hasOwnProperty, I = x.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, ee = { key: !0, ref: !0, __self: !0, __source: !0 };
  function ie(W, A, ue) {
    var fe, Q = {}, F = null, J = null;
    ue !== void 0 && (F = "" + ue), A.key !== void 0 && (F = "" + A.key), A.ref !== void 0 && (J = A.ref);
    for (fe in A) R.call(A, fe) && !ee.hasOwnProperty(fe) && (Q[fe] = A[fe]);
    if (W && W.defaultProps) for (fe in A = W.defaultProps, A) Q[fe] === void 0 && (Q[fe] = A[fe]);
    return { $$typeof: z, type: W, key: F, ref: J, props: Q, _owner: I.current };
  }
  return wr.Fragment = h, wr.jsx = ie, wr.jsxs = ie, wr;
}
var Ra;
function $f() {
  return Ra || (Ra = 1, Pi.exports = Af()), Pi.exports;
}
var d = $f(), kt = Di(), Rl = {}, Li = { exports: {} }, Ze = {}, Ti = { exports: {} }, Ri = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Ma;
function Hf() {
  return Ma || (Ma = 1, (function(x) {
    function z(S, M) {
      var _ = S.length;
      S.push(M);
      e: for (; 0 < _; ) {
        var c = _ - 1 >>> 1, y = S[c];
        if (0 < I(y, M)) S[c] = M, S[_] = y, _ = c;
        else break e;
      }
    }
    function h(S) {
      return S.length === 0 ? null : S[0];
    }
    function R(S) {
      if (S.length === 0) return null;
      var M = S[0], _ = S.pop();
      if (_ !== M) {
        S[0] = _;
        e: for (var c = 0, y = S.length, U = y >>> 1; c < U; ) {
          var V = 2 * (c + 1) - 1, Y = S[V], G = V + 1, te = S[G];
          if (0 > I(Y, _)) G < y && 0 > I(te, Y) ? (S[c] = te, S[G] = _, c = G) : (S[c] = Y, S[V] = _, c = V);
          else if (G < y && 0 > I(te, _)) S[c] = te, S[G] = _, c = G;
          else break e;
        }
      }
      return M;
    }
    function I(S, M) {
      var _ = S.sortIndex - M.sortIndex;
      return _ !== 0 ? _ : S.id - M.id;
    }
    if (typeof performance == "object" && typeof performance.now == "function") {
      var ee = performance;
      x.unstable_now = function() {
        return ee.now();
      };
    } else {
      var ie = Date, W = ie.now();
      x.unstable_now = function() {
        return ie.now() - W;
      };
    }
    var A = [], ue = [], fe = 1, Q = null, F = 3, J = !1, xe = !1, K = !1, B = typeof setTimeout == "function" ? setTimeout : null, ke = typeof clearTimeout == "function" ? clearTimeout : null, Ae = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" && navigator.scheduling !== void 0 && navigator.scheduling.isInputPending !== void 0 && navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function Se(S) {
      for (var M = h(ue); M !== null; ) {
        if (M.callback === null) R(ue);
        else if (M.startTime <= S) R(ue), M.sortIndex = M.expirationTime, z(A, M);
        else break;
        M = h(ue);
      }
    }
    function de(S) {
      if (K = !1, Se(S), !xe) if (h(A) !== null) xe = !0, Qe(Be);
      else {
        var M = h(ue);
        M !== null && he(de, M.startTime - S);
      }
    }
    function Be(S, M) {
      xe = !1, K && (K = !1, ke(ye), ye = -1), J = !0;
      var _ = F;
      try {
        for (Se(M), Q = h(A); Q !== null && (!(Q.expirationTime > M) || S && !Me()); ) {
          var c = Q.callback;
          if (typeof c == "function") {
            Q.callback = null, F = Q.priorityLevel;
            var y = c(Q.expirationTime <= M);
            M = x.unstable_now(), typeof y == "function" ? Q.callback = y : Q === h(A) && R(A), Se(M);
          } else R(A);
          Q = h(A);
        }
        if (Q !== null) var U = !0;
        else {
          var V = h(ue);
          V !== null && he(de, V.startTime - M), U = !1;
        }
        return U;
      } finally {
        Q = null, F = _, J = !1;
      }
    }
    var Ee = !1, _e = null, ye = -1, D = 5, se = -1;
    function Me() {
      return !(x.unstable_now() - se < D);
    }
    function H() {
      if (_e !== null) {
        var S = x.unstable_now();
        se = S;
        var M = !0;
        try {
          M = _e(!0, S);
        } finally {
          M ? re() : (Ee = !1, _e = null);
        }
      } else Ee = !1;
    }
    var re;
    if (typeof Ae == "function") re = function() {
      Ae(H);
    };
    else if (typeof MessageChannel < "u") {
      var $e = new MessageChannel(), De = $e.port2;
      $e.port1.onmessage = H, re = function() {
        De.postMessage(null);
      };
    } else re = function() {
      B(H, 0);
    };
    function Qe(S) {
      _e = S, Ee || (Ee = !0, re());
    }
    function he(S, M) {
      ye = B(function() {
        S(x.unstable_now());
      }, M);
    }
    x.unstable_IdlePriority = 5, x.unstable_ImmediatePriority = 1, x.unstable_LowPriority = 4, x.unstable_NormalPriority = 3, x.unstable_Profiling = null, x.unstable_UserBlockingPriority = 2, x.unstable_cancelCallback = function(S) {
      S.callback = null;
    }, x.unstable_continueExecution = function() {
      xe || J || (xe = !0, Qe(Be));
    }, x.unstable_forceFrameRate = function(S) {
      0 > S || 125 < S ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : D = 0 < S ? Math.floor(1e3 / S) : 5;
    }, x.unstable_getCurrentPriorityLevel = function() {
      return F;
    }, x.unstable_getFirstCallbackNode = function() {
      return h(A);
    }, x.unstable_next = function(S) {
      switch (F) {
        case 1:
        case 2:
        case 3:
          var M = 3;
          break;
        default:
          M = F;
      }
      var _ = F;
      F = M;
      try {
        return S();
      } finally {
        F = _;
      }
    }, x.unstable_pauseExecution = function() {
    }, x.unstable_requestPaint = function() {
    }, x.unstable_runWithPriority = function(S, M) {
      switch (S) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          S = 3;
      }
      var _ = F;
      F = S;
      try {
        return M();
      } finally {
        F = _;
      }
    }, x.unstable_scheduleCallback = function(S, M, _) {
      var c = x.unstable_now();
      switch (typeof _ == "object" && _ !== null ? (_ = _.delay, _ = typeof _ == "number" && 0 < _ ? c + _ : c) : _ = c, S) {
        case 1:
          var y = -1;
          break;
        case 2:
          y = 250;
          break;
        case 5:
          y = 1073741823;
          break;
        case 4:
          y = 1e4;
          break;
        default:
          y = 5e3;
      }
      return y = _ + y, S = { id: fe++, callback: M, priorityLevel: S, startTime: _, expirationTime: y, sortIndex: -1 }, _ > c ? (S.sortIndex = _, z(ue, S), h(A) === null && S === h(ue) && (K ? (ke(ye), ye = -1) : K = !0, he(de, _ - c))) : (S.sortIndex = y, z(A, S), xe || J || (xe = !0, Qe(Be))), S;
    }, x.unstable_shouldYield = Me, x.unstable_wrapCallback = function(S) {
      var M = F;
      return function() {
        var _ = F;
        F = M;
        try {
          return S.apply(this, arguments);
        } finally {
          F = _;
        }
      };
    };
  })(Ri)), Ri;
}
var Da;
function Vf() {
  return Da || (Da = 1, Ti.exports = Hf()), Ti.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Oa;
function Bf() {
  if (Oa) return Ze;
  Oa = 1;
  var x = Di(), z = Vf();
  function h(e) {
    for (var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1; n < arguments.length; n++) t += "&args[]=" + encodeURIComponent(arguments[n]);
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  var R = /* @__PURE__ */ new Set(), I = {};
  function ee(e, t) {
    ie(e, t), ie(e + "Capture", t);
  }
  function ie(e, t) {
    for (I[e] = t, e = 0; e < t.length; e++) R.add(t[e]);
  }
  var W = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), A = Object.prototype.hasOwnProperty, ue = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/, fe = {}, Q = {};
  function F(e) {
    return A.call(Q, e) ? !0 : A.call(fe, e) ? !1 : ue.test(e) ? Q[e] = !0 : (fe[e] = !0, !1);
  }
  function J(e, t, n, r) {
    if (n !== null && n.type === 0) return !1;
    switch (typeof t) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return r ? !1 : n !== null ? !n.acceptsBooleans : (e = e.toLowerCase().slice(0, 5), e !== "data-" && e !== "aria-");
      default:
        return !1;
    }
  }
  function xe(e, t, n, r) {
    if (t === null || typeof t > "u" || J(e, t, n, r)) return !0;
    if (r) return !1;
    if (n !== null) switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
    return !1;
  }
  function K(e, t, n, r, l, o, i) {
    this.acceptsBooleans = t === 2 || t === 3 || t === 4, this.attributeName = r, this.attributeNamespace = l, this.mustUseProperty = n, this.propertyName = e, this.type = t, this.sanitizeURL = o, this.removeEmptyString = i;
  }
  var B = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(e) {
    B[e] = new K(e, 0, !1, e, null, !1, !1);
  }), [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(e) {
    var t = e[0];
    B[t] = new K(t, 1, !1, e[1], null, !1, !1);
  }), ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(e) {
    B[e] = new K(e, 2, !1, e.toLowerCase(), null, !1, !1);
  }), ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(e) {
    B[e] = new K(e, 2, !1, e, null, !1, !1);
  }), "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(e) {
    B[e] = new K(e, 3, !1, e.toLowerCase(), null, !1, !1);
  }), ["checked", "multiple", "muted", "selected"].forEach(function(e) {
    B[e] = new K(e, 3, !0, e, null, !1, !1);
  }), ["capture", "download"].forEach(function(e) {
    B[e] = new K(e, 4, !1, e, null, !1, !1);
  }), ["cols", "rows", "size", "span"].forEach(function(e) {
    B[e] = new K(e, 6, !1, e, null, !1, !1);
  }), ["rowSpan", "start"].forEach(function(e) {
    B[e] = new K(e, 5, !1, e.toLowerCase(), null, !1, !1);
  });
  var ke = /[\-:]([a-z])/g;
  function Ae(e) {
    return e[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(e) {
    var t = e.replace(
      ke,
      Ae
    );
    B[t] = new K(t, 1, !1, e, null, !1, !1);
  }), "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(e) {
    var t = e.replace(ke, Ae);
    B[t] = new K(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  }), ["xml:base", "xml:lang", "xml:space"].forEach(function(e) {
    var t = e.replace(ke, Ae);
    B[t] = new K(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
  }), ["tabIndex", "crossOrigin"].forEach(function(e) {
    B[e] = new K(e, 1, !1, e.toLowerCase(), null, !1, !1);
  }), B.xlinkHref = new K("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1), ["src", "href", "action", "formAction"].forEach(function(e) {
    B[e] = new K(e, 1, !1, e.toLowerCase(), null, !0, !0);
  });
  function Se(e, t, n, r) {
    var l = B.hasOwnProperty(t) ? B[t] : null;
    (l !== null ? l.type !== 0 : r || !(2 < t.length) || t[0] !== "o" && t[0] !== "O" || t[1] !== "n" && t[1] !== "N") && (xe(t, n, l, r) && (n = null), r || l === null ? F(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n)) : l.mustUseProperty ? e[l.propertyName] = n === null ? l.type === 3 ? !1 : "" : n : (t = l.attributeName, r = l.attributeNamespace, n === null ? e.removeAttribute(t) : (l = l.type, n = l === 3 || l === 4 && n === !0 ? "" : "" + n, r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
  }
  var de = x.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED, Be = Symbol.for("react.element"), Ee = Symbol.for("react.portal"), _e = Symbol.for("react.fragment"), ye = Symbol.for("react.strict_mode"), D = Symbol.for("react.profiler"), se = Symbol.for("react.provider"), Me = Symbol.for("react.context"), H = Symbol.for("react.forward_ref"), re = Symbol.for("react.suspense"), $e = Symbol.for("react.suspense_list"), De = Symbol.for("react.memo"), Qe = Symbol.for("react.lazy"), he = Symbol.for("react.offscreen"), S = Symbol.iterator;
  function M(e) {
    return e === null || typeof e != "object" ? null : (e = S && e[S] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var _ = Object.assign, c;
  function y(e) {
    if (c === void 0) try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      c = t && t[1] || "";
    }
    return `
` + c + e;
  }
  var U = !1;
  function V(e, t) {
    if (!e || U) return "";
    U = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (t) if (t = function() {
        throw Error();
      }, Object.defineProperty(t.prototype, "props", { set: function() {
        throw Error();
      } }), typeof Reflect == "object" && Reflect.construct) {
        try {
          Reflect.construct(t, []);
        } catch (m) {
          var r = m;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (m) {
          r = m;
        }
        e.call(t.prototype);
      }
      else {
        try {
          throw Error();
        } catch (m) {
          r = m;
        }
        e();
      }
    } catch (m) {
      if (m && r && typeof m.stack == "string") {
        for (var l = m.stack.split(`
`), o = r.stack.split(`
`), i = l.length - 1, u = o.length - 1; 1 <= i && 0 <= u && l[i] !== o[u]; ) u--;
        for (; 1 <= i && 0 <= u; i--, u--) if (l[i] !== o[u]) {
          if (i !== 1 || u !== 1)
            do
              if (i--, u--, 0 > u || l[i] !== o[u]) {
                var s = `
` + l[i].replace(" at new ", " at ");
                return e.displayName && s.includes("<anonymous>") && (s = s.replace("<anonymous>", e.displayName)), s;
              }
            while (1 <= i && 0 <= u);
          break;
        }
      }
    } finally {
      U = !1, Error.prepareStackTrace = n;
    }
    return (e = e ? e.displayName || e.name : "") ? y(e) : "";
  }
  function Y(e) {
    switch (e.tag) {
      case 5:
        return y(e.type);
      case 16:
        return y("Lazy");
      case 13:
        return y("Suspense");
      case 19:
        return y("SuspenseList");
      case 0:
      case 2:
      case 15:
        return e = V(e.type, !1), e;
      case 11:
        return e = V(e.type.render, !1), e;
      case 1:
        return e = V(e.type, !0), e;
      default:
        return "";
    }
  }
  function G(e) {
    if (e == null) return null;
    if (typeof e == "function") return e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case _e:
        return "Fragment";
      case Ee:
        return "Portal";
      case D:
        return "Profiler";
      case ye:
        return "StrictMode";
      case re:
        return "Suspense";
      case $e:
        return "SuspenseList";
    }
    if (typeof e == "object") switch (e.$$typeof) {
      case Me:
        return (e.displayName || "Context") + ".Consumer";
      case se:
        return (e._context.displayName || "Context") + ".Provider";
      case H:
        var t = e.render;
        return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
      case De:
        return t = e.displayName || null, t !== null ? t : G(e.type) || "Memo";
      case Qe:
        t = e._payload, e = e._init;
        try {
          return G(e(t));
        } catch {
        }
    }
    return null;
  }
  function te(e) {
    var t = e.type;
    switch (e.tag) {
      case 24:
        return "Cache";
      case 9:
        return (t.displayName || "Context") + ".Consumer";
      case 10:
        return (t._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return e = t.render, e = e.displayName || e.name || "", t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef");
      case 7:
        return "Fragment";
      case 5:
        return t;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return G(t);
      case 8:
        return t === ye ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof t == "function") return t.displayName || t.name || null;
        if (typeof t == "string") return t;
    }
    return null;
  }
  function q(e) {
    switch (typeof e) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return e;
      case "object":
        return e;
      default:
        return "";
    }
  }
  function ae(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function qe(e) {
    var t = ae(e) ? "checked" : "value", n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t), r = "" + e[t];
    if (!e.hasOwnProperty(t) && typeof n < "u" && typeof n.get == "function" && typeof n.set == "function") {
      var l = n.get, o = n.set;
      return Object.defineProperty(e, t, { configurable: !0, get: function() {
        return l.call(this);
      }, set: function(i) {
        r = "" + i, o.call(this, i);
      } }), Object.defineProperty(e, t, { enumerable: n.enumerable }), { getValue: function() {
        return r;
      }, setValue: function(i) {
        r = "" + i;
      }, stopTracking: function() {
        e._valueTracker = null, delete e[t];
      } };
    }
  }
  function Sr(e) {
    e._valueTracker || (e._valueTracker = qe(e));
  }
  function Oi(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), r = "";
    return e && (r = ae(e) ? e.checked ? "true" : "false" : e.value), e = r, e !== n ? (t.setValue(e), !0) : !1;
  }
  function Er(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Dl(e, t) {
    var n = t.checked;
    return _({}, t, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: n ?? e._wrapperState.initialChecked });
  }
  function Fi(e, t) {
    var n = t.defaultValue == null ? "" : t.defaultValue, r = t.checked != null ? t.checked : t.defaultChecked;
    n = q(t.value != null ? t.value : n), e._wrapperState = { initialChecked: r, initialValue: n, controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null };
  }
  function Ii(e, t) {
    t = t.checked, t != null && Se(e, "checked", t, !1);
  }
  function Ol(e, t) {
    Ii(e, t);
    var n = q(t.value), r = t.type;
    if (n != null) r === "number" ? (n === 0 && e.value === "" || e.value != n) && (e.value = "" + n) : e.value !== "" + n && (e.value = "" + n);
    else if (r === "submit" || r === "reset") {
      e.removeAttribute("value");
      return;
    }
    t.hasOwnProperty("value") ? Fl(e, t.type, n) : t.hasOwnProperty("defaultValue") && Fl(e, t.type, q(t.defaultValue)), t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked);
  }
  function Ui(e, t, n) {
    if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
      var r = t.type;
      if (!(r !== "submit" && r !== "reset" || t.value !== void 0 && t.value !== null)) return;
      t = "" + e._wrapperState.initialValue, n || t === e.value || (e.value = t), e.defaultValue = t;
    }
    n = e.name, n !== "" && (e.name = ""), e.defaultChecked = !!e._wrapperState.initialChecked, n !== "" && (e.name = n);
  }
  function Fl(e, t, n) {
    (t !== "number" || Er(e.ownerDocument) !== e) && (n == null ? e.defaultValue = "" + e._wrapperState.initialValue : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
  }
  var Dn = Array.isArray;
  function an(e, t, n, r) {
    if (e = e.options, t) {
      t = {};
      for (var l = 0; l < n.length; l++) t["$" + n[l]] = !0;
      for (n = 0; n < e.length; n++) l = t.hasOwnProperty("$" + e[n].value), e[n].selected !== l && (e[n].selected = l), l && r && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + q(n), t = null, l = 0; l < e.length; l++) {
        if (e[l].value === n) {
          e[l].selected = !0, r && (e[l].defaultSelected = !0);
          return;
        }
        t !== null || e[l].disabled || (t = e[l]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Il(e, t) {
    if (t.dangerouslySetInnerHTML != null) throw Error(h(91));
    return _({}, t, { value: void 0, defaultValue: void 0, children: "" + e._wrapperState.initialValue });
  }
  function Ai(e, t) {
    var n = t.value;
    if (n == null) {
      if (n = t.children, t = t.defaultValue, n != null) {
        if (t != null) throw Error(h(92));
        if (Dn(n)) {
          if (1 < n.length) throw Error(h(93));
          n = n[0];
        }
        t = n;
      }
      t == null && (t = ""), n = t;
    }
    e._wrapperState = { initialValue: q(n) };
  }
  function $i(e, t) {
    var n = q(t.value), r = q(t.defaultValue);
    n != null && (n = "" + n, n !== e.value && (e.value = n), t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)), r != null && (e.defaultValue = "" + r);
  }
  function Hi(e) {
    var t = e.textContent;
    t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
  }
  function Vi(e) {
    switch (e) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Ul(e, t) {
    return e == null || e === "http://www.w3.org/1999/xhtml" ? Vi(t) : e === "http://www.w3.org/2000/svg" && t === "foreignObject" ? "http://www.w3.org/1999/xhtml" : e;
  }
  var Cr, Bi = (function(e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction ? function(t, n, r, l) {
      MSApp.execUnsafeLocalFunction(function() {
        return e(t, n, r, l);
      });
    } : e;
  })(function(e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (Cr = Cr || document.createElement("div"), Cr.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>", t = Cr.firstChild; e.firstChild; ) e.removeChild(e.firstChild);
      for (; t.firstChild; ) e.appendChild(t.firstChild);
    }
  });
  function On(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Fn = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  }, Ha = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Fn).forEach(function(e) {
    Ha.forEach(function(t) {
      t = t + e.charAt(0).toUpperCase() + e.substring(1), Fn[t] = Fn[e];
    });
  });
  function Qi(e, t, n) {
    return t == null || typeof t == "boolean" || t === "" ? "" : n || typeof t != "number" || t === 0 || Fn.hasOwnProperty(e) && Fn[e] ? ("" + t).trim() : t + "px";
  }
  function Wi(e, t) {
    e = e.style;
    for (var n in t) if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0, l = Qi(n, t[n], r);
      n === "float" && (n = "cssFloat"), r ? e.setProperty(n, l) : e[n] = l;
    }
  }
  var Va = _({ menuitem: !0 }, { area: !0, base: !0, br: !0, col: !0, embed: !0, hr: !0, img: !0, input: !0, keygen: !0, link: !0, meta: !0, param: !0, source: !0, track: !0, wbr: !0 });
  function Al(e, t) {
    if (t) {
      if (Va[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(h(137, e));
      if (t.dangerouslySetInnerHTML != null) {
        if (t.children != null) throw Error(h(60));
        if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML)) throw Error(h(61));
      }
      if (t.style != null && typeof t.style != "object") throw Error(h(62));
    }
  }
  function $l(e, t) {
    if (e.indexOf("-") === -1) return typeof t.is == "string";
    switch (e) {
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
  var Hl = null;
  function Vl(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var Bl = null, cn = null, fn = null;
  function Ki(e) {
    if (e = lr(e)) {
      if (typeof Bl != "function") throw Error(h(280));
      var t = e.stateNode;
      t && (t = Xr(t), Bl(e.stateNode, e.type, t));
    }
  }
  function Xi(e) {
    cn ? fn ? fn.push(e) : fn = [e] : cn = e;
  }
  function Yi() {
    if (cn) {
      var e = cn, t = fn;
      if (fn = cn = null, Ki(e), t) for (e = 0; e < t.length; e++) Ki(t[e]);
    }
  }
  function Gi(e, t) {
    return e(t);
  }
  function Zi() {
  }
  var Ql = !1;
  function Ji(e, t, n) {
    if (Ql) return e(t, n);
    Ql = !0;
    try {
      return Gi(e, t, n);
    } finally {
      Ql = !1, (cn !== null || fn !== null) && (Zi(), Yi());
    }
  }
  function In(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var r = Xr(n);
    if (r === null) return null;
    n = r[t];
    e: switch (t) {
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
        (r = !r.disabled) || (e = e.type, r = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !r;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function") throw Error(h(231, t, typeof n));
    return n;
  }
  var Wl = !1;
  if (W) try {
    var Un = {};
    Object.defineProperty(Un, "passive", { get: function() {
      Wl = !0;
    } }), window.addEventListener("test", Un, Un), window.removeEventListener("test", Un, Un);
  } catch {
    Wl = !1;
  }
  function Ba(e, t, n, r, l, o, i, u, s) {
    var m = Array.prototype.slice.call(arguments, 3);
    try {
      t.apply(n, m);
    } catch (g) {
      this.onError(g);
    }
  }
  var An = !1, _r = null, Nr = !1, Kl = null, Qa = { onError: function(e) {
    An = !0, _r = e;
  } };
  function Wa(e, t, n, r, l, o, i, u, s) {
    An = !1, _r = null, Ba.apply(Qa, arguments);
  }
  function Ka(e, t, n, r, l, o, i, u, s) {
    if (Wa.apply(this, arguments), An) {
      if (An) {
        var m = _r;
        An = !1, _r = null;
      } else throw Error(h(198));
      Nr || (Nr = !0, Kl = m);
    }
  }
  function Gt(e) {
    var t = e, n = e;
    if (e.alternate) for (; t.return; ) t = t.return;
    else {
      e = t;
      do
        t = e, (t.flags & 4098) !== 0 && (n = t.return), e = t.return;
      while (e);
    }
    return t.tag === 3 ? n : null;
  }
  function qi(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function bi(e) {
    if (Gt(e) !== e) throw Error(h(188));
  }
  function Xa(e) {
    var t = e.alternate;
    if (!t) {
      if (t = Gt(e), t === null) throw Error(h(188));
      return t !== e ? null : e;
    }
    for (var n = e, r = t; ; ) {
      var l = n.return;
      if (l === null) break;
      var o = l.alternate;
      if (o === null) {
        if (r = l.return, r !== null) {
          n = r;
          continue;
        }
        break;
      }
      if (l.child === o.child) {
        for (o = l.child; o; ) {
          if (o === n) return bi(l), e;
          if (o === r) return bi(l), t;
          o = o.sibling;
        }
        throw Error(h(188));
      }
      if (n.return !== r.return) n = l, r = o;
      else {
        for (var i = !1, u = l.child; u; ) {
          if (u === n) {
            i = !0, n = l, r = o;
            break;
          }
          if (u === r) {
            i = !0, r = l, n = o;
            break;
          }
          u = u.sibling;
        }
        if (!i) {
          for (u = o.child; u; ) {
            if (u === n) {
              i = !0, n = o, r = l;
              break;
            }
            if (u === r) {
              i = !0, r = o, n = l;
              break;
            }
            u = u.sibling;
          }
          if (!i) throw Error(h(189));
        }
      }
      if (n.alternate !== r) throw Error(h(190));
    }
    if (n.tag !== 3) throw Error(h(188));
    return n.stateNode.current === n ? e : t;
  }
  function eu(e) {
    return e = Xa(e), e !== null ? tu(e) : null;
  }
  function tu(e) {
    if (e.tag === 5 || e.tag === 6) return e;
    for (e = e.child; e !== null; ) {
      var t = tu(e);
      if (t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  var nu = z.unstable_scheduleCallback, ru = z.unstable_cancelCallback, Ya = z.unstable_shouldYield, Ga = z.unstable_requestPaint, ge = z.unstable_now, Za = z.unstable_getCurrentPriorityLevel, Xl = z.unstable_ImmediatePriority, lu = z.unstable_UserBlockingPriority, jr = z.unstable_NormalPriority, Ja = z.unstable_LowPriority, ou = z.unstable_IdlePriority, Pr = null, vt = null;
  function qa(e) {
    if (vt && typeof vt.onCommitFiberRoot == "function") try {
      vt.onCommitFiberRoot(Pr, e, void 0, (e.current.flags & 128) === 128);
    } catch {
    }
  }
  var at = Math.clz32 ? Math.clz32 : tc, ba = Math.log, ec = Math.LN2;
  function tc(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (ba(e) / ec | 0) | 0;
  }
  var zr = 64, Lr = 4194304;
  function $n(e) {
    switch (e & -e) {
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
        return e & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return e & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return e;
    }
  }
  function Tr(e, t) {
    var n = e.pendingLanes;
    if (n === 0) return 0;
    var r = 0, l = e.suspendedLanes, o = e.pingedLanes, i = n & 268435455;
    if (i !== 0) {
      var u = i & ~l;
      u !== 0 ? r = $n(u) : (o &= i, o !== 0 && (r = $n(o)));
    } else i = n & ~l, i !== 0 ? r = $n(i) : o !== 0 && (r = $n(o));
    if (r === 0) return 0;
    if (t !== 0 && t !== r && (t & l) === 0 && (l = r & -r, o = t & -t, l >= o || l === 16 && (o & 4194240) !== 0)) return t;
    if ((r & 4) !== 0 && (r |= n & 16), t = e.entangledLanes, t !== 0) for (e = e.entanglements, t &= r; 0 < t; ) n = 31 - at(t), l = 1 << n, r |= e[n], t &= ~l;
    return r;
  }
  function nc(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
        return t + 250;
      case 8:
      case 16:
      case 32:
      case 64:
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
        return t + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function rc(e, t) {
    for (var n = e.suspendedLanes, r = e.pingedLanes, l = e.expirationTimes, o = e.pendingLanes; 0 < o; ) {
      var i = 31 - at(o), u = 1 << i, s = l[i];
      s === -1 ? ((u & n) === 0 || (u & r) !== 0) && (l[i] = nc(u, t)) : s <= t && (e.expiredLanes |= u), o &= ~u;
    }
  }
  function Yl(e) {
    return e = e.pendingLanes & -1073741825, e !== 0 ? e : e & 1073741824 ? 1073741824 : 0;
  }
  function iu() {
    var e = zr;
    return zr <<= 1, (zr & 4194240) === 0 && (zr = 64), e;
  }
  function Gl(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function Hn(e, t, n) {
    e.pendingLanes |= t, t !== 536870912 && (e.suspendedLanes = 0, e.pingedLanes = 0), e = e.eventTimes, t = 31 - at(t), e[t] = n;
  }
  function lc(e, t) {
    var n = e.pendingLanes & ~t;
    e.pendingLanes = t, e.suspendedLanes = 0, e.pingedLanes = 0, e.expiredLanes &= t, e.mutableReadLanes &= t, e.entangledLanes &= t, t = e.entanglements;
    var r = e.eventTimes;
    for (e = e.expirationTimes; 0 < n; ) {
      var l = 31 - at(n), o = 1 << l;
      t[l] = 0, r[l] = -1, e[l] = -1, n &= ~o;
    }
  }
  function Zl(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var r = 31 - at(n), l = 1 << r;
      l & t | e[r] & t && (e[r] |= t), n &= ~l;
    }
  }
  var b = 0;
  function uu(e) {
    return e &= -e, 1 < e ? 4 < e ? (e & 268435455) !== 0 ? 16 : 536870912 : 4 : 1;
  }
  var su, Jl, au, cu, fu, ql = !1, Rr = [], Lt = null, Tt = null, Rt = null, Vn = /* @__PURE__ */ new Map(), Bn = /* @__PURE__ */ new Map(), Mt = [], oc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
  function du(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Lt = null;
        break;
      case "dragenter":
      case "dragleave":
        Tt = null;
        break;
      case "mouseover":
      case "mouseout":
        Rt = null;
        break;
      case "pointerover":
      case "pointerout":
        Vn.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Bn.delete(t.pointerId);
    }
  }
  function Qn(e, t, n, r, l, o) {
    return e === null || e.nativeEvent !== o ? (e = { blockedOn: t, domEventName: n, eventSystemFlags: r, nativeEvent: o, targetContainers: [l] }, t !== null && (t = lr(t), t !== null && Jl(t)), e) : (e.eventSystemFlags |= r, t = e.targetContainers, l !== null && t.indexOf(l) === -1 && t.push(l), e);
  }
  function ic(e, t, n, r, l) {
    switch (t) {
      case "focusin":
        return Lt = Qn(Lt, e, t, n, r, l), !0;
      case "dragenter":
        return Tt = Qn(Tt, e, t, n, r, l), !0;
      case "mouseover":
        return Rt = Qn(Rt, e, t, n, r, l), !0;
      case "pointerover":
        var o = l.pointerId;
        return Vn.set(o, Qn(Vn.get(o) || null, e, t, n, r, l)), !0;
      case "gotpointercapture":
        return o = l.pointerId, Bn.set(o, Qn(Bn.get(o) || null, e, t, n, r, l)), !0;
    }
    return !1;
  }
  function pu(e) {
    var t = Zt(e.target);
    if (t !== null) {
      var n = Gt(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = qi(n), t !== null) {
            e.blockedOn = t, fu(e.priority, function() {
              au(n);
            });
            return;
          }
        } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Mr(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = eo(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var r = new n.constructor(n.type, n);
        Hl = r, n.target.dispatchEvent(r), Hl = null;
      } else return t = lr(n), t !== null && Jl(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function mu(e, t, n) {
    Mr(e) && n.delete(t);
  }
  function uc() {
    ql = !1, Lt !== null && Mr(Lt) && (Lt = null), Tt !== null && Mr(Tt) && (Tt = null), Rt !== null && Mr(Rt) && (Rt = null), Vn.forEach(mu), Bn.forEach(mu);
  }
  function Wn(e, t) {
    e.blockedOn === t && (e.blockedOn = null, ql || (ql = !0, z.unstable_scheduleCallback(z.unstable_NormalPriority, uc)));
  }
  function Kn(e) {
    function t(l) {
      return Wn(l, e);
    }
    if (0 < Rr.length) {
      Wn(Rr[0], e);
      for (var n = 1; n < Rr.length; n++) {
        var r = Rr[n];
        r.blockedOn === e && (r.blockedOn = null);
      }
    }
    for (Lt !== null && Wn(Lt, e), Tt !== null && Wn(Tt, e), Rt !== null && Wn(Rt, e), Vn.forEach(t), Bn.forEach(t), n = 0; n < Mt.length; n++) r = Mt[n], r.blockedOn === e && (r.blockedOn = null);
    for (; 0 < Mt.length && (n = Mt[0], n.blockedOn === null); ) pu(n), n.blockedOn === null && Mt.shift();
  }
  var dn = de.ReactCurrentBatchConfig, Dr = !0;
  function sc(e, t, n, r) {
    var l = b, o = dn.transition;
    dn.transition = null;
    try {
      b = 1, bl(e, t, n, r);
    } finally {
      b = l, dn.transition = o;
    }
  }
  function ac(e, t, n, r) {
    var l = b, o = dn.transition;
    dn.transition = null;
    try {
      b = 4, bl(e, t, n, r);
    } finally {
      b = l, dn.transition = o;
    }
  }
  function bl(e, t, n, r) {
    if (Dr) {
      var l = eo(e, t, n, r);
      if (l === null) go(e, t, r, Or, n), du(e, r);
      else if (ic(l, e, t, n, r)) r.stopPropagation();
      else if (du(e, r), t & 4 && -1 < oc.indexOf(e)) {
        for (; l !== null; ) {
          var o = lr(l);
          if (o !== null && su(o), o = eo(e, t, n, r), o === null && go(e, t, r, Or, n), o === l) break;
          l = o;
        }
        l !== null && r.stopPropagation();
      } else go(e, t, r, null, n);
    }
  }
  var Or = null;
  function eo(e, t, n, r) {
    if (Or = null, e = Vl(r), e = Zt(e), e !== null) if (t = Gt(e), t === null) e = null;
    else if (n = t.tag, n === 13) {
      if (e = qi(t), e !== null) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated) return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
    return Or = e, null;
  }
  function hu(e) {
    switch (e) {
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
        return 1;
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
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (Za()) {
          case Xl:
            return 1;
          case lu:
            return 4;
          case jr:
          case Ja:
            return 16;
          case ou:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Dt = null, to = null, Fr = null;
  function vu() {
    if (Fr) return Fr;
    var e, t = to, n = t.length, r, l = "value" in Dt ? Dt.value : Dt.textContent, o = l.length;
    for (e = 0; e < n && t[e] === l[e]; e++) ;
    var i = n - e;
    for (r = 1; r <= i && t[n - r] === l[o - r]; r++) ;
    return Fr = l.slice(e, 1 < r ? 1 - r : void 0);
  }
  function Ir(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ur() {
    return !0;
  }
  function yu() {
    return !1;
  }
  function be(e) {
    function t(n, r, l, o, i) {
      this._reactName = n, this._targetInst = l, this.type = r, this.nativeEvent = o, this.target = i, this.currentTarget = null;
      for (var u in e) e.hasOwnProperty(u) && (n = e[u], this[u] = n ? n(o) : o[u]);
      return this.isDefaultPrevented = (o.defaultPrevented != null ? o.defaultPrevented : o.returnValue === !1) ? Ur : yu, this.isPropagationStopped = yu, this;
    }
    return _(t.prototype, { preventDefault: function() {
      this.defaultPrevented = !0;
      var n = this.nativeEvent;
      n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Ur);
    }, stopPropagation: function() {
      var n = this.nativeEvent;
      n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Ur);
    }, persist: function() {
    }, isPersistent: Ur }), t;
  }
  var pn = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e) {
    return e.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, no = be(pn), Xn = _({}, pn, { view: 0, detail: 0 }), cc = be(Xn), ro, lo, Yn, Ar = _({}, Xn, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: io, button: 0, buttons: 0, relatedTarget: function(e) {
    return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
  }, movementX: function(e) {
    return "movementX" in e ? e.movementX : (e !== Yn && (Yn && e.type === "mousemove" ? (ro = e.screenX - Yn.screenX, lo = e.screenY - Yn.screenY) : lo = ro = 0, Yn = e), ro);
  }, movementY: function(e) {
    return "movementY" in e ? e.movementY : lo;
  } }), gu = be(Ar), fc = _({}, Ar, { dataTransfer: 0 }), dc = be(fc), pc = _({}, Xn, { relatedTarget: 0 }), oo = be(pc), mc = _({}, pn, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }), hc = be(mc), vc = _({}, pn, { clipboardData: function(e) {
    return "clipboardData" in e ? e.clipboardData : window.clipboardData;
  } }), yc = be(vc), gc = _({}, pn, { data: 0 }), wu = be(gc), wc = {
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
  }, xc = {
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
  }, kc = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
  function Sc(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = kc[e]) ? !!t[e] : !1;
  }
  function io() {
    return Sc;
  }
  var Ec = _({}, Xn, { key: function(e) {
    if (e.key) {
      var t = wc[e.key] || e.key;
      if (t !== "Unidentified") return t;
    }
    return e.type === "keypress" ? (e = Ir(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? xc[e.keyCode] || "Unidentified" : "";
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: io, charCode: function(e) {
    return e.type === "keypress" ? Ir(e) : 0;
  }, keyCode: function(e) {
    return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  }, which: function(e) {
    return e.type === "keypress" ? Ir(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
  } }), Cc = be(Ec), _c = _({}, Ar, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 }), xu = be(_c), Nc = _({}, Xn, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: io }), jc = be(Nc), Pc = _({}, pn, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }), zc = be(Pc), Lc = _({}, Ar, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), Tc = be(Lc), Rc = [9, 13, 27, 32], uo = W && "CompositionEvent" in window, Gn = null;
  W && "documentMode" in document && (Gn = document.documentMode);
  var Mc = W && "TextEvent" in window && !Gn, ku = W && (!uo || Gn && 8 < Gn && 11 >= Gn), Su = " ", Eu = !1;
  function Cu(e, t) {
    switch (e) {
      case "keyup":
        return Rc.indexOf(t.keyCode) !== -1;
      case "keydown":
        return t.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function _u(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var mn = !1;
  function Dc(e, t) {
    switch (e) {
      case "compositionend":
        return _u(t);
      case "keypress":
        return t.which !== 32 ? null : (Eu = !0, Su);
      case "textInput":
        return e = t.data, e === Su && Eu ? null : e;
      default:
        return null;
    }
  }
  function Oc(e, t) {
    if (mn) return e === "compositionend" || !uo && Cu(e, t) ? (e = vu(), Fr = to = Dt = null, mn = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length) return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return ku && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var Fc = { color: !0, date: !0, datetime: !0, "datetime-local": !0, email: !0, month: !0, number: !0, password: !0, range: !0, search: !0, tel: !0, text: !0, time: !0, url: !0, week: !0 };
  function Nu(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!Fc[e.type] : t === "textarea";
  }
  function ju(e, t, n, r) {
    Xi(r), t = Qr(t, "onChange"), 0 < t.length && (n = new no("onChange", "change", null, n, r), e.push({ event: n, listeners: t }));
  }
  var Zn = null, Jn = null;
  function Ic(e) {
    Wu(e, 0);
  }
  function $r(e) {
    var t = wn(e);
    if (Oi(t)) return e;
  }
  function Uc(e, t) {
    if (e === "change") return t;
  }
  var Pu = !1;
  if (W) {
    var so;
    if (W) {
      var ao = "oninput" in document;
      if (!ao) {
        var zu = document.createElement("div");
        zu.setAttribute("oninput", "return;"), ao = typeof zu.oninput == "function";
      }
      so = ao;
    } else so = !1;
    Pu = so && (!document.documentMode || 9 < document.documentMode);
  }
  function Lu() {
    Zn && (Zn.detachEvent("onpropertychange", Tu), Jn = Zn = null);
  }
  function Tu(e) {
    if (e.propertyName === "value" && $r(Jn)) {
      var t = [];
      ju(t, Jn, e, Vl(e)), Ji(Ic, t);
    }
  }
  function Ac(e, t, n) {
    e === "focusin" ? (Lu(), Zn = t, Jn = n, Zn.attachEvent("onpropertychange", Tu)) : e === "focusout" && Lu();
  }
  function $c(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown") return $r(Jn);
  }
  function Hc(e, t) {
    if (e === "click") return $r(t);
  }
  function Vc(e, t) {
    if (e === "input" || e === "change") return $r(t);
  }
  function Bc(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var ct = typeof Object.is == "function" ? Object.is : Bc;
  function qn(e, t) {
    if (ct(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
    var n = Object.keys(e), r = Object.keys(t);
    if (n.length !== r.length) return !1;
    for (r = 0; r < n.length; r++) {
      var l = n[r];
      if (!A.call(t, l) || !ct(e[l], t[l])) return !1;
    }
    return !0;
  }
  function Ru(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Mu(e, t) {
    var n = Ru(e);
    e = 0;
    for (var r; n; ) {
      if (n.nodeType === 3) {
        if (r = e + n.textContent.length, e <= t && r >= t) return { node: n, offset: t - e };
        e = r;
      }
      e: {
        for (; n; ) {
          if (n.nextSibling) {
            n = n.nextSibling;
            break e;
          }
          n = n.parentNode;
        }
        n = void 0;
      }
      n = Ru(n);
    }
  }
  function Du(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Du(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function Ou() {
    for (var e = window, t = Er(); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Er(e.document);
    }
    return t;
  }
  function co(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  function Qc(e) {
    var t = Ou(), n = e.focusedElem, r = e.selectionRange;
    if (t !== n && n && n.ownerDocument && Du(n.ownerDocument.documentElement, n)) {
      if (r !== null && co(n)) {
        if (t = r.start, e = r.end, e === void 0 && (e = t), "selectionStart" in n) n.selectionStart = t, n.selectionEnd = Math.min(e, n.value.length);
        else if (e = (t = n.ownerDocument || document) && t.defaultView || window, e.getSelection) {
          e = e.getSelection();
          var l = n.textContent.length, o = Math.min(r.start, l);
          r = r.end === void 0 ? o : Math.min(r.end, l), !e.extend && o > r && (l = r, r = o, o = l), l = Mu(n, o);
          var i = Mu(
            n,
            r
          );
          l && i && (e.rangeCount !== 1 || e.anchorNode !== l.node || e.anchorOffset !== l.offset || e.focusNode !== i.node || e.focusOffset !== i.offset) && (t = t.createRange(), t.setStart(l.node, l.offset), e.removeAllRanges(), o > r ? (e.addRange(t), e.extend(i.node, i.offset)) : (t.setEnd(i.node, i.offset), e.addRange(t)));
        }
      }
      for (t = [], e = n; e = e.parentNode; ) e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
      for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++) e = t[n], e.element.scrollLeft = e.left, e.element.scrollTop = e.top;
    }
  }
  var Wc = W && "documentMode" in document && 11 >= document.documentMode, hn = null, fo = null, bn = null, po = !1;
  function Fu(e, t, n) {
    var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    po || hn == null || hn !== Er(r) || (r = hn, "selectionStart" in r && co(r) ? r = { start: r.selectionStart, end: r.selectionEnd } : (r = (r.ownerDocument && r.ownerDocument.defaultView || window).getSelection(), r = { anchorNode: r.anchorNode, anchorOffset: r.anchorOffset, focusNode: r.focusNode, focusOffset: r.focusOffset }), bn && qn(bn, r) || (bn = r, r = Qr(fo, "onSelect"), 0 < r.length && (t = new no("onSelect", "select", null, t, n), e.push({ event: t, listeners: r }), t.target = hn)));
  }
  function Hr(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var vn = { animationend: Hr("Animation", "AnimationEnd"), animationiteration: Hr("Animation", "AnimationIteration"), animationstart: Hr("Animation", "AnimationStart"), transitionend: Hr("Transition", "TransitionEnd") }, mo = {}, Iu = {};
  W && (Iu = document.createElement("div").style, "AnimationEvent" in window || (delete vn.animationend.animation, delete vn.animationiteration.animation, delete vn.animationstart.animation), "TransitionEvent" in window || delete vn.transitionend.transition);
  function Vr(e) {
    if (mo[e]) return mo[e];
    if (!vn[e]) return e;
    var t = vn[e], n;
    for (n in t) if (t.hasOwnProperty(n) && n in Iu) return mo[e] = t[n];
    return e;
  }
  var Uu = Vr("animationend"), Au = Vr("animationiteration"), $u = Vr("animationstart"), Hu = Vr("transitionend"), Vu = /* @__PURE__ */ new Map(), Bu = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
  function Ot(e, t) {
    Vu.set(e, t), ee(t, [e]);
  }
  for (var ho = 0; ho < Bu.length; ho++) {
    var vo = Bu[ho], Kc = vo.toLowerCase(), Xc = vo[0].toUpperCase() + vo.slice(1);
    Ot(Kc, "on" + Xc);
  }
  Ot(Uu, "onAnimationEnd"), Ot(Au, "onAnimationIteration"), Ot($u, "onAnimationStart"), Ot("dblclick", "onDoubleClick"), Ot("focusin", "onFocus"), Ot("focusout", "onBlur"), Ot(Hu, "onTransitionEnd"), ie("onMouseEnter", ["mouseout", "mouseover"]), ie("onMouseLeave", ["mouseout", "mouseover"]), ie("onPointerEnter", ["pointerout", "pointerover"]), ie("onPointerLeave", ["pointerout", "pointerover"]), ee("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" ")), ee("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")), ee("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]), ee("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" ")), ee("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" ")), ee("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
  var er = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "), Yc = new Set("cancel close invalid load scroll toggle".split(" ").concat(er));
  function Qu(e, t, n) {
    var r = e.type || "unknown-event";
    e.currentTarget = n, Ka(r, t, void 0, e), e.currentTarget = null;
  }
  function Wu(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var r = e[n], l = r.event;
      r = r.listeners;
      e: {
        var o = void 0;
        if (t) for (var i = r.length - 1; 0 <= i; i--) {
          var u = r[i], s = u.instance, m = u.currentTarget;
          if (u = u.listener, s !== o && l.isPropagationStopped()) break e;
          Qu(l, u, m), o = s;
        }
        else for (i = 0; i < r.length; i++) {
          if (u = r[i], s = u.instance, m = u.currentTarget, u = u.listener, s !== o && l.isPropagationStopped()) break e;
          Qu(l, u, m), o = s;
        }
      }
    }
    if (Nr) throw e = Kl, Nr = !1, Kl = null, e;
  }
  function le(e, t) {
    var n = t[Co];
    n === void 0 && (n = t[Co] = /* @__PURE__ */ new Set());
    var r = e + "__bubble";
    n.has(r) || (Ku(t, e, 2, !1), n.add(r));
  }
  function yo(e, t, n) {
    var r = 0;
    t && (r |= 4), Ku(n, e, r, t);
  }
  var Br = "_reactListening" + Math.random().toString(36).slice(2);
  function tr(e) {
    if (!e[Br]) {
      e[Br] = !0, R.forEach(function(n) {
        n !== "selectionchange" && (Yc.has(n) || yo(n, !1, e), yo(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Br] || (t[Br] = !0, yo("selectionchange", !1, t));
    }
  }
  function Ku(e, t, n, r) {
    switch (hu(t)) {
      case 1:
        var l = sc;
        break;
      case 4:
        l = ac;
        break;
      default:
        l = bl;
    }
    n = l.bind(null, t, n, e), l = void 0, !Wl || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (l = !0), r ? l !== void 0 ? e.addEventListener(t, n, { capture: !0, passive: l }) : e.addEventListener(t, n, !0) : l !== void 0 ? e.addEventListener(t, n, { passive: l }) : e.addEventListener(t, n, !1);
  }
  function go(e, t, n, r, l) {
    var o = r;
    if ((t & 1) === 0 && (t & 2) === 0 && r !== null) e: for (; ; ) {
      if (r === null) return;
      var i = r.tag;
      if (i === 3 || i === 4) {
        var u = r.stateNode.containerInfo;
        if (u === l || u.nodeType === 8 && u.parentNode === l) break;
        if (i === 4) for (i = r.return; i !== null; ) {
          var s = i.tag;
          if ((s === 3 || s === 4) && (s = i.stateNode.containerInfo, s === l || s.nodeType === 8 && s.parentNode === l)) return;
          i = i.return;
        }
        for (; u !== null; ) {
          if (i = Zt(u), i === null) return;
          if (s = i.tag, s === 5 || s === 6) {
            r = o = i;
            continue e;
          }
          u = u.parentNode;
        }
      }
      r = r.return;
    }
    Ji(function() {
      var m = o, g = Vl(n), w = [];
      e: {
        var v = Vu.get(e);
        if (v !== void 0) {
          var E = no, N = e;
          switch (e) {
            case "keypress":
              if (Ir(n) === 0) break e;
            case "keydown":
            case "keyup":
              E = Cc;
              break;
            case "focusin":
              N = "focus", E = oo;
              break;
            case "focusout":
              N = "blur", E = oo;
              break;
            case "beforeblur":
            case "afterblur":
              E = oo;
              break;
            case "click":
              if (n.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              E = gu;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              E = dc;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              E = jc;
              break;
            case Uu:
            case Au:
            case $u:
              E = hc;
              break;
            case Hu:
              E = zc;
              break;
            case "scroll":
              E = cc;
              break;
            case "wheel":
              E = Tc;
              break;
            case "copy":
            case "cut":
            case "paste":
              E = yc;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              E = xu;
          }
          var j = (t & 4) !== 0, we = !j && e === "scroll", f = j ? v !== null ? v + "Capture" : null : v;
          j = [];
          for (var a = m, p; a !== null; ) {
            p = a;
            var k = p.stateNode;
            if (p.tag === 5 && k !== null && (p = k, f !== null && (k = In(a, f), k != null && j.push(nr(a, k, p)))), we) break;
            a = a.return;
          }
          0 < j.length && (v = new E(v, N, null, n, g), w.push({ event: v, listeners: j }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (v = e === "mouseover" || e === "pointerover", E = e === "mouseout" || e === "pointerout", v && n !== Hl && (N = n.relatedTarget || n.fromElement) && (Zt(N) || N[St])) break e;
          if ((E || v) && (v = g.window === g ? g : (v = g.ownerDocument) ? v.defaultView || v.parentWindow : window, E ? (N = n.relatedTarget || n.toElement, E = m, N = N ? Zt(N) : null, N !== null && (we = Gt(N), N !== we || N.tag !== 5 && N.tag !== 6) && (N = null)) : (E = null, N = m), E !== N)) {
            if (j = gu, k = "onMouseLeave", f = "onMouseEnter", a = "mouse", (e === "pointerout" || e === "pointerover") && (j = xu, k = "onPointerLeave", f = "onPointerEnter", a = "pointer"), we = E == null ? v : wn(E), p = N == null ? v : wn(N), v = new j(k, a + "leave", E, n, g), v.target = we, v.relatedTarget = p, k = null, Zt(g) === m && (j = new j(f, a + "enter", N, n, g), j.target = p, j.relatedTarget = we, k = j), we = k, E && N) t: {
              for (j = E, f = N, a = 0, p = j; p; p = yn(p)) a++;
              for (p = 0, k = f; k; k = yn(k)) p++;
              for (; 0 < a - p; ) j = yn(j), a--;
              for (; 0 < p - a; ) f = yn(f), p--;
              for (; a--; ) {
                if (j === f || f !== null && j === f.alternate) break t;
                j = yn(j), f = yn(f);
              }
              j = null;
            }
            else j = null;
            E !== null && Xu(w, v, E, j, !1), N !== null && we !== null && Xu(w, we, N, j, !0);
          }
        }
        e: {
          if (v = m ? wn(m) : window, E = v.nodeName && v.nodeName.toLowerCase(), E === "select" || E === "input" && v.type === "file") var P = Uc;
          else if (Nu(v)) if (Pu) P = Vc;
          else {
            P = $c;
            var L = Ac;
          }
          else (E = v.nodeName) && E.toLowerCase() === "input" && (v.type === "checkbox" || v.type === "radio") && (P = Hc);
          if (P && (P = P(e, m))) {
            ju(w, P, n, g);
            break e;
          }
          L && L(e, v, m), e === "focusout" && (L = v._wrapperState) && L.controlled && v.type === "number" && Fl(v, "number", v.value);
        }
        switch (L = m ? wn(m) : window, e) {
          case "focusin":
            (Nu(L) || L.contentEditable === "true") && (hn = L, fo = m, bn = null);
            break;
          case "focusout":
            bn = fo = hn = null;
            break;
          case "mousedown":
            po = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            po = !1, Fu(w, n, g);
            break;
          case "selectionchange":
            if (Wc) break;
          case "keydown":
          case "keyup":
            Fu(w, n, g);
        }
        var T;
        if (uo) e: {
          switch (e) {
            case "compositionstart":
              var O = "onCompositionStart";
              break e;
            case "compositionend":
              O = "onCompositionEnd";
              break e;
            case "compositionupdate":
              O = "onCompositionUpdate";
              break e;
          }
          O = void 0;
        }
        else mn ? Cu(e, n) && (O = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (O = "onCompositionStart");
        O && (ku && n.locale !== "ko" && (mn || O !== "onCompositionStart" ? O === "onCompositionEnd" && mn && (T = vu()) : (Dt = g, to = "value" in Dt ? Dt.value : Dt.textContent, mn = !0)), L = Qr(m, O), 0 < L.length && (O = new wu(O, e, null, n, g), w.push({ event: O, listeners: L }), T ? O.data = T : (T = _u(n), T !== null && (O.data = T)))), (T = Mc ? Dc(e, n) : Oc(e, n)) && (m = Qr(m, "onBeforeInput"), 0 < m.length && (g = new wu("onBeforeInput", "beforeinput", null, n, g), w.push({ event: g, listeners: m }), g.data = T));
      }
      Wu(w, t);
    });
  }
  function nr(e, t, n) {
    return { instance: e, listener: t, currentTarget: n };
  }
  function Qr(e, t) {
    for (var n = t + "Capture", r = []; e !== null; ) {
      var l = e, o = l.stateNode;
      l.tag === 5 && o !== null && (l = o, o = In(e, n), o != null && r.unshift(nr(e, o, l)), o = In(e, t), o != null && r.push(nr(e, o, l))), e = e.return;
    }
    return r;
  }
  function yn(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5);
    return e || null;
  }
  function Xu(e, t, n, r, l) {
    for (var o = t._reactName, i = []; n !== null && n !== r; ) {
      var u = n, s = u.alternate, m = u.stateNode;
      if (s !== null && s === r) break;
      u.tag === 5 && m !== null && (u = m, l ? (s = In(n, o), s != null && i.unshift(nr(n, s, u))) : l || (s = In(n, o), s != null && i.push(nr(n, s, u)))), n = n.return;
    }
    i.length !== 0 && e.push({ event: t, listeners: i });
  }
  var Gc = /\r\n?/g, Zc = /\u0000|\uFFFD/g;
  function Yu(e) {
    return (typeof e == "string" ? e : "" + e).replace(Gc, `
`).replace(Zc, "");
  }
  function Wr(e, t, n) {
    if (t = Yu(t), Yu(e) !== t && n) throw Error(h(425));
  }
  function Kr() {
  }
  var wo = null, xo = null;
  function ko(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var So = typeof setTimeout == "function" ? setTimeout : void 0, Jc = typeof clearTimeout == "function" ? clearTimeout : void 0, Gu = typeof Promise == "function" ? Promise : void 0, qc = typeof queueMicrotask == "function" ? queueMicrotask : typeof Gu < "u" ? function(e) {
    return Gu.resolve(null).then(e).catch(bc);
  } : So;
  function bc(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Eo(e, t) {
    var n = t, r = 0;
    do {
      var l = n.nextSibling;
      if (e.removeChild(n), l && l.nodeType === 8) if (n = l.data, n === "/$") {
        if (r === 0) {
          e.removeChild(l), Kn(t);
          return;
        }
        r--;
      } else n !== "$" && n !== "$?" && n !== "$!" || r++;
      n = l;
    } while (n);
    Kn(t);
  }
  function Ft(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?") break;
        if (t === "/$") return null;
      }
    }
    return e;
  }
  function Zu(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?") {
          if (t === 0) return e;
          t--;
        } else n === "/$" && t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  var gn = Math.random().toString(36).slice(2), yt = "__reactFiber$" + gn, rr = "__reactProps$" + gn, St = "__reactContainer$" + gn, Co = "__reactEvents$" + gn, ef = "__reactListeners$" + gn, tf = "__reactHandles$" + gn;
  function Zt(e) {
    var t = e[yt];
    if (t) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[St] || n[yt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null) for (e = Zu(e); e !== null; ) {
          if (n = e[yt]) return n;
          e = Zu(e);
        }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function lr(e) {
    return e = e[yt] || e[St], !e || e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3 ? null : e;
  }
  function wn(e) {
    if (e.tag === 5 || e.tag === 6) return e.stateNode;
    throw Error(h(33));
  }
  function Xr(e) {
    return e[rr] || null;
  }
  var _o = [], xn = -1;
  function It(e) {
    return { current: e };
  }
  function oe(e) {
    0 > xn || (e.current = _o[xn], _o[xn] = null, xn--);
  }
  function ne(e, t) {
    xn++, _o[xn] = e.current, e.current = t;
  }
  var Ut = {}, Oe = It(Ut), We = It(!1), Jt = Ut;
  function kn(e, t) {
    var n = e.type.contextTypes;
    if (!n) return Ut;
    var r = e.stateNode;
    if (r && r.__reactInternalMemoizedUnmaskedChildContext === t) return r.__reactInternalMemoizedMaskedChildContext;
    var l = {}, o;
    for (o in n) l[o] = t[o];
    return r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = t, e.__reactInternalMemoizedMaskedChildContext = l), l;
  }
  function Ke(e) {
    return e = e.childContextTypes, e != null;
  }
  function Yr() {
    oe(We), oe(Oe);
  }
  function Ju(e, t, n) {
    if (Oe.current !== Ut) throw Error(h(168));
    ne(Oe, t), ne(We, n);
  }
  function qu(e, t, n) {
    var r = e.stateNode;
    if (t = t.childContextTypes, typeof r.getChildContext != "function") return n;
    r = r.getChildContext();
    for (var l in r) if (!(l in t)) throw Error(h(108, te(e) || "Unknown", l));
    return _({}, n, r);
  }
  function Gr(e) {
    return e = (e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext || Ut, Jt = Oe.current, ne(Oe, e), ne(We, We.current), !0;
  }
  function bu(e, t, n) {
    var r = e.stateNode;
    if (!r) throw Error(h(169));
    n ? (e = qu(e, t, Jt), r.__reactInternalMemoizedMergedChildContext = e, oe(We), oe(Oe), ne(Oe, e)) : oe(We), ne(We, n);
  }
  var Et = null, Zr = !1, No = !1;
  function es(e) {
    Et === null ? Et = [e] : Et.push(e);
  }
  function nf(e) {
    Zr = !0, es(e);
  }
  function At() {
    if (!No && Et !== null) {
      No = !0;
      var e = 0, t = b;
      try {
        var n = Et;
        for (b = 1; e < n.length; e++) {
          var r = n[e];
          do
            r = r(!0);
          while (r !== null);
        }
        Et = null, Zr = !1;
      } catch (l) {
        throw Et !== null && (Et = Et.slice(e + 1)), nu(Xl, At), l;
      } finally {
        b = t, No = !1;
      }
    }
    return null;
  }
  var Sn = [], En = 0, Jr = null, qr = 0, rt = [], lt = 0, qt = null, Ct = 1, _t = "";
  function bt(e, t) {
    Sn[En++] = qr, Sn[En++] = Jr, Jr = e, qr = t;
  }
  function ts(e, t, n) {
    rt[lt++] = Ct, rt[lt++] = _t, rt[lt++] = qt, qt = e;
    var r = Ct;
    e = _t;
    var l = 32 - at(r) - 1;
    r &= ~(1 << l), n += 1;
    var o = 32 - at(t) + l;
    if (30 < o) {
      var i = l - l % 5;
      o = (r & (1 << i) - 1).toString(32), r >>= i, l -= i, Ct = 1 << 32 - at(t) + l | n << l | r, _t = o + e;
    } else Ct = 1 << o | n << l | r, _t = e;
  }
  function jo(e) {
    e.return !== null && (bt(e, 1), ts(e, 1, 0));
  }
  function Po(e) {
    for (; e === Jr; ) Jr = Sn[--En], Sn[En] = null, qr = Sn[--En], Sn[En] = null;
    for (; e === qt; ) qt = rt[--lt], rt[lt] = null, _t = rt[--lt], rt[lt] = null, Ct = rt[--lt], rt[lt] = null;
  }
  var et = null, tt = null, ce = !1, ft = null;
  function ns(e, t) {
    var n = st(5, null, null, 0);
    n.elementType = "DELETED", n.stateNode = t, n.return = e, t = e.deletions, t === null ? (e.deletions = [n], e.flags |= 16) : t.push(n);
  }
  function rs(e, t) {
    switch (e.tag) {
      case 5:
        var n = e.type;
        return t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t, t !== null ? (e.stateNode = t, et = e, tt = Ft(t.firstChild), !0) : !1;
      case 6:
        return t = e.pendingProps === "" || t.nodeType !== 3 ? null : t, t !== null ? (e.stateNode = t, et = e, tt = null, !0) : !1;
      case 13:
        return t = t.nodeType !== 8 ? null : t, t !== null ? (n = qt !== null ? { id: Ct, overflow: _t } : null, e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }, n = st(18, null, null, 0), n.stateNode = t, n.return = e, e.child = n, et = e, tt = null, !0) : !1;
      default:
        return !1;
    }
  }
  function zo(e) {
    return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
  }
  function Lo(e) {
    if (ce) {
      var t = tt;
      if (t) {
        var n = t;
        if (!rs(e, t)) {
          if (zo(e)) throw Error(h(418));
          t = Ft(n.nextSibling);
          var r = et;
          t && rs(e, t) ? ns(r, n) : (e.flags = e.flags & -4097 | 2, ce = !1, et = e);
        }
      } else {
        if (zo(e)) throw Error(h(418));
        e.flags = e.flags & -4097 | 2, ce = !1, et = e;
      }
    }
  }
  function ls(e) {
    for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13; ) e = e.return;
    et = e;
  }
  function br(e) {
    if (e !== et) return !1;
    if (!ce) return ls(e), ce = !0, !1;
    var t;
    if ((t = e.tag !== 3) && !(t = e.tag !== 5) && (t = e.type, t = t !== "head" && t !== "body" && !ko(e.type, e.memoizedProps)), t && (t = tt)) {
      if (zo(e)) throw os(), Error(h(418));
      for (; t; ) ns(e, t), t = Ft(t.nextSibling);
    }
    if (ls(e), e.tag === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(h(317));
      e: {
        for (e = e.nextSibling, t = 0; e; ) {
          if (e.nodeType === 8) {
            var n = e.data;
            if (n === "/$") {
              if (t === 0) {
                tt = Ft(e.nextSibling);
                break e;
              }
              t--;
            } else n !== "$" && n !== "$!" && n !== "$?" || t++;
          }
          e = e.nextSibling;
        }
        tt = null;
      }
    } else tt = et ? Ft(e.stateNode.nextSibling) : null;
    return !0;
  }
  function os() {
    for (var e = tt; e; ) e = Ft(e.nextSibling);
  }
  function Cn() {
    tt = et = null, ce = !1;
  }
  function To(e) {
    ft === null ? ft = [e] : ft.push(e);
  }
  var rf = de.ReactCurrentBatchConfig;
  function or(e, t, n) {
    if (e = n.ref, e !== null && typeof e != "function" && typeof e != "object") {
      if (n._owner) {
        if (n = n._owner, n) {
          if (n.tag !== 1) throw Error(h(309));
          var r = n.stateNode;
        }
        if (!r) throw Error(h(147, e));
        var l = r, o = "" + e;
        return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === o ? t.ref : (t = function(i) {
          var u = l.refs;
          i === null ? delete u[o] : u[o] = i;
        }, t._stringRef = o, t);
      }
      if (typeof e != "string") throw Error(h(284));
      if (!n._owner) throw Error(h(290, e));
    }
    return e;
  }
  function el(e, t) {
    throw e = Object.prototype.toString.call(t), Error(h(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e));
  }
  function is(e) {
    var t = e._init;
    return t(e._payload);
  }
  function us(e) {
    function t(f, a) {
      if (e) {
        var p = f.deletions;
        p === null ? (f.deletions = [a], f.flags |= 16) : p.push(a);
      }
    }
    function n(f, a) {
      if (!e) return null;
      for (; a !== null; ) t(f, a), a = a.sibling;
      return null;
    }
    function r(f, a) {
      for (f = /* @__PURE__ */ new Map(); a !== null; ) a.key !== null ? f.set(a.key, a) : f.set(a.index, a), a = a.sibling;
      return f;
    }
    function l(f, a) {
      return f = Xt(f, a), f.index = 0, f.sibling = null, f;
    }
    function o(f, a, p) {
      return f.index = p, e ? (p = f.alternate, p !== null ? (p = p.index, p < a ? (f.flags |= 2, a) : p) : (f.flags |= 2, a)) : (f.flags |= 1048576, a);
    }
    function i(f) {
      return e && f.alternate === null && (f.flags |= 2), f;
    }
    function u(f, a, p, k) {
      return a === null || a.tag !== 6 ? (a = Si(p, f.mode, k), a.return = f, a) : (a = l(a, p), a.return = f, a);
    }
    function s(f, a, p, k) {
      var P = p.type;
      return P === _e ? g(f, a, p.props.children, k, p.key) : a !== null && (a.elementType === P || typeof P == "object" && P !== null && P.$$typeof === Qe && is(P) === a.type) ? (k = l(a, p.props), k.ref = or(f, a, p), k.return = f, k) : (k = Cl(p.type, p.key, p.props, null, f.mode, k), k.ref = or(f, a, p), k.return = f, k);
    }
    function m(f, a, p, k) {
      return a === null || a.tag !== 4 || a.stateNode.containerInfo !== p.containerInfo || a.stateNode.implementation !== p.implementation ? (a = Ei(p, f.mode, k), a.return = f, a) : (a = l(a, p.children || []), a.return = f, a);
    }
    function g(f, a, p, k, P) {
      return a === null || a.tag !== 7 ? (a = sn(p, f.mode, k, P), a.return = f, a) : (a = l(a, p), a.return = f, a);
    }
    function w(f, a, p) {
      if (typeof a == "string" && a !== "" || typeof a == "number") return a = Si("" + a, f.mode, p), a.return = f, a;
      if (typeof a == "object" && a !== null) {
        switch (a.$$typeof) {
          case Be:
            return p = Cl(a.type, a.key, a.props, null, f.mode, p), p.ref = or(f, null, a), p.return = f, p;
          case Ee:
            return a = Ei(a, f.mode, p), a.return = f, a;
          case Qe:
            var k = a._init;
            return w(f, k(a._payload), p);
        }
        if (Dn(a) || M(a)) return a = sn(a, f.mode, p, null), a.return = f, a;
        el(f, a);
      }
      return null;
    }
    function v(f, a, p, k) {
      var P = a !== null ? a.key : null;
      if (typeof p == "string" && p !== "" || typeof p == "number") return P !== null ? null : u(f, a, "" + p, k);
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case Be:
            return p.key === P ? s(f, a, p, k) : null;
          case Ee:
            return p.key === P ? m(f, a, p, k) : null;
          case Qe:
            return P = p._init, v(
              f,
              a,
              P(p._payload),
              k
            );
        }
        if (Dn(p) || M(p)) return P !== null ? null : g(f, a, p, k, null);
        el(f, p);
      }
      return null;
    }
    function E(f, a, p, k, P) {
      if (typeof k == "string" && k !== "" || typeof k == "number") return f = f.get(p) || null, u(a, f, "" + k, P);
      if (typeof k == "object" && k !== null) {
        switch (k.$$typeof) {
          case Be:
            return f = f.get(k.key === null ? p : k.key) || null, s(a, f, k, P);
          case Ee:
            return f = f.get(k.key === null ? p : k.key) || null, m(a, f, k, P);
          case Qe:
            var L = k._init;
            return E(f, a, p, L(k._payload), P);
        }
        if (Dn(k) || M(k)) return f = f.get(p) || null, g(a, f, k, P, null);
        el(a, k);
      }
      return null;
    }
    function N(f, a, p, k) {
      for (var P = null, L = null, T = a, O = a = 0, Le = null; T !== null && O < p.length; O++) {
        T.index > O ? (Le = T, T = null) : Le = T.sibling;
        var Z = v(f, T, p[O], k);
        if (Z === null) {
          T === null && (T = Le);
          break;
        }
        e && T && Z.alternate === null && t(f, T), a = o(Z, a, O), L === null ? P = Z : L.sibling = Z, L = Z, T = Le;
      }
      if (O === p.length) return n(f, T), ce && bt(f, O), P;
      if (T === null) {
        for (; O < p.length; O++) T = w(f, p[O], k), T !== null && (a = o(T, a, O), L === null ? P = T : L.sibling = T, L = T);
        return ce && bt(f, O), P;
      }
      for (T = r(f, T); O < p.length; O++) Le = E(T, f, O, p[O], k), Le !== null && (e && Le.alternate !== null && T.delete(Le.key === null ? O : Le.key), a = o(Le, a, O), L === null ? P = Le : L.sibling = Le, L = Le);
      return e && T.forEach(function(Yt) {
        return t(f, Yt);
      }), ce && bt(f, O), P;
    }
    function j(f, a, p, k) {
      var P = M(p);
      if (typeof P != "function") throw Error(h(150));
      if (p = P.call(p), p == null) throw Error(h(151));
      for (var L = P = null, T = a, O = a = 0, Le = null, Z = p.next(); T !== null && !Z.done; O++, Z = p.next()) {
        T.index > O ? (Le = T, T = null) : Le = T.sibling;
        var Yt = v(f, T, Z.value, k);
        if (Yt === null) {
          T === null && (T = Le);
          break;
        }
        e && T && Yt.alternate === null && t(f, T), a = o(Yt, a, O), L === null ? P = Yt : L.sibling = Yt, L = Yt, T = Le;
      }
      if (Z.done) return n(
        f,
        T
      ), ce && bt(f, O), P;
      if (T === null) {
        for (; !Z.done; O++, Z = p.next()) Z = w(f, Z.value, k), Z !== null && (a = o(Z, a, O), L === null ? P = Z : L.sibling = Z, L = Z);
        return ce && bt(f, O), P;
      }
      for (T = r(f, T); !Z.done; O++, Z = p.next()) Z = E(T, f, O, Z.value, k), Z !== null && (e && Z.alternate !== null && T.delete(Z.key === null ? O : Z.key), a = o(Z, a, O), L === null ? P = Z : L.sibling = Z, L = Z);
      return e && T.forEach(function(If) {
        return t(f, If);
      }), ce && bt(f, O), P;
    }
    function we(f, a, p, k) {
      if (typeof p == "object" && p !== null && p.type === _e && p.key === null && (p = p.props.children), typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case Be:
            e: {
              for (var P = p.key, L = a; L !== null; ) {
                if (L.key === P) {
                  if (P = p.type, P === _e) {
                    if (L.tag === 7) {
                      n(f, L.sibling), a = l(L, p.props.children), a.return = f, f = a;
                      break e;
                    }
                  } else if (L.elementType === P || typeof P == "object" && P !== null && P.$$typeof === Qe && is(P) === L.type) {
                    n(f, L.sibling), a = l(L, p.props), a.ref = or(f, L, p), a.return = f, f = a;
                    break e;
                  }
                  n(f, L);
                  break;
                } else t(f, L);
                L = L.sibling;
              }
              p.type === _e ? (a = sn(p.props.children, f.mode, k, p.key), a.return = f, f = a) : (k = Cl(p.type, p.key, p.props, null, f.mode, k), k.ref = or(f, a, p), k.return = f, f = k);
            }
            return i(f);
          case Ee:
            e: {
              for (L = p.key; a !== null; ) {
                if (a.key === L) if (a.tag === 4 && a.stateNode.containerInfo === p.containerInfo && a.stateNode.implementation === p.implementation) {
                  n(f, a.sibling), a = l(a, p.children || []), a.return = f, f = a;
                  break e;
                } else {
                  n(f, a);
                  break;
                }
                else t(f, a);
                a = a.sibling;
              }
              a = Ei(p, f.mode, k), a.return = f, f = a;
            }
            return i(f);
          case Qe:
            return L = p._init, we(f, a, L(p._payload), k);
        }
        if (Dn(p)) return N(f, a, p, k);
        if (M(p)) return j(f, a, p, k);
        el(f, p);
      }
      return typeof p == "string" && p !== "" || typeof p == "number" ? (p = "" + p, a !== null && a.tag === 6 ? (n(f, a.sibling), a = l(a, p), a.return = f, f = a) : (n(f, a), a = Si(p, f.mode, k), a.return = f, f = a), i(f)) : n(f, a);
    }
    return we;
  }
  var _n = us(!0), ss = us(!1), tl = It(null), nl = null, Nn = null, Ro = null;
  function Mo() {
    Ro = Nn = nl = null;
  }
  function Do(e) {
    var t = tl.current;
    oe(tl), e._currentValue = t;
  }
  function Oo(e, t, n) {
    for (; e !== null; ) {
      var r = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, r !== null && (r.childLanes |= t)) : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function jn(e, t) {
    nl = e, Ro = Nn = null, e = e.dependencies, e !== null && e.firstContext !== null && ((e.lanes & t) !== 0 && (Xe = !0), e.firstContext = null);
  }
  function ot(e) {
    var t = e._currentValue;
    if (Ro !== e) if (e = { context: e, memoizedValue: t, next: null }, Nn === null) {
      if (nl === null) throw Error(h(308));
      Nn = e, nl.dependencies = { lanes: 0, firstContext: e };
    } else Nn = Nn.next = e;
    return t;
  }
  var en = null;
  function Fo(e) {
    en === null ? en = [e] : en.push(e);
  }
  function as(e, t, n, r) {
    var l = t.interleaved;
    return l === null ? (n.next = n, Fo(t)) : (n.next = l.next, l.next = n), t.interleaved = n, Nt(e, r);
  }
  function Nt(e, t) {
    e.lanes |= t;
    var n = e.alternate;
    for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null; ) e.childLanes |= t, n = e.alternate, n !== null && (n.childLanes |= t), n = e, e = e.return;
    return n.tag === 3 ? n.stateNode : null;
  }
  var $t = !1;
  function Io(e) {
    e.updateQueue = { baseState: e.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
  }
  function cs(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = { baseState: e.baseState, firstBaseUpdate: e.firstBaseUpdate, lastBaseUpdate: e.lastBaseUpdate, shared: e.shared, effects: e.effects });
  }
  function jt(e, t) {
    return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
  }
  function Ht(e, t, n) {
    var r = e.updateQueue;
    if (r === null) return null;
    if (r = r.shared, (X & 2) !== 0) {
      var l = r.pending;
      return l === null ? t.next = t : (t.next = l.next, l.next = t), r.pending = t, Nt(e, n);
    }
    return l = r.interleaved, l === null ? (t.next = t, Fo(r)) : (t.next = l.next, l.next = t), r.interleaved = t, Nt(e, n);
  }
  function rl(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194240) !== 0)) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Zl(e, n);
    }
  }
  function fs(e, t) {
    var n = e.updateQueue, r = e.alternate;
    if (r !== null && (r = r.updateQueue, n === r)) {
      var l = null, o = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var i = { eventTime: n.eventTime, lane: n.lane, tag: n.tag, payload: n.payload, callback: n.callback, next: null };
          o === null ? l = o = i : o = o.next = i, n = n.next;
        } while (n !== null);
        o === null ? l = o = t : o = o.next = t;
      } else l = o = t;
      n = { baseState: r.baseState, firstBaseUpdate: l, lastBaseUpdate: o, shared: r.shared, effects: r.effects }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  function ll(e, t, n, r) {
    var l = e.updateQueue;
    $t = !1;
    var o = l.firstBaseUpdate, i = l.lastBaseUpdate, u = l.shared.pending;
    if (u !== null) {
      l.shared.pending = null;
      var s = u, m = s.next;
      s.next = null, i === null ? o = m : i.next = m, i = s;
      var g = e.alternate;
      g !== null && (g = g.updateQueue, u = g.lastBaseUpdate, u !== i && (u === null ? g.firstBaseUpdate = m : u.next = m, g.lastBaseUpdate = s));
    }
    if (o !== null) {
      var w = l.baseState;
      i = 0, g = m = s = null, u = o;
      do {
        var v = u.lane, E = u.eventTime;
        if ((r & v) === v) {
          g !== null && (g = g.next = {
            eventTime: E,
            lane: 0,
            tag: u.tag,
            payload: u.payload,
            callback: u.callback,
            next: null
          });
          e: {
            var N = e, j = u;
            switch (v = t, E = n, j.tag) {
              case 1:
                if (N = j.payload, typeof N == "function") {
                  w = N.call(E, w, v);
                  break e;
                }
                w = N;
                break e;
              case 3:
                N.flags = N.flags & -65537 | 128;
              case 0:
                if (N = j.payload, v = typeof N == "function" ? N.call(E, w, v) : N, v == null) break e;
                w = _({}, w, v);
                break e;
              case 2:
                $t = !0;
            }
          }
          u.callback !== null && u.lane !== 0 && (e.flags |= 64, v = l.effects, v === null ? l.effects = [u] : v.push(u));
        } else E = { eventTime: E, lane: v, tag: u.tag, payload: u.payload, callback: u.callback, next: null }, g === null ? (m = g = E, s = w) : g = g.next = E, i |= v;
        if (u = u.next, u === null) {
          if (u = l.shared.pending, u === null) break;
          v = u, u = v.next, v.next = null, l.lastBaseUpdate = v, l.shared.pending = null;
        }
      } while (!0);
      if (g === null && (s = w), l.baseState = s, l.firstBaseUpdate = m, l.lastBaseUpdate = g, t = l.shared.interleaved, t !== null) {
        l = t;
        do
          i |= l.lane, l = l.next;
        while (l !== t);
      } else o === null && (l.shared.lanes = 0);
      rn |= i, e.lanes = i, e.memoizedState = w;
    }
  }
  function ds(e, t, n) {
    if (e = t.effects, t.effects = null, e !== null) for (t = 0; t < e.length; t++) {
      var r = e[t], l = r.callback;
      if (l !== null) {
        if (r.callback = null, r = n, typeof l != "function") throw Error(h(191, l));
        l.call(r);
      }
    }
  }
  var ir = {}, gt = It(ir), ur = It(ir), sr = It(ir);
  function tn(e) {
    if (e === ir) throw Error(h(174));
    return e;
  }
  function Uo(e, t) {
    switch (ne(sr, t), ne(ur, e), ne(gt, ir), e = t.nodeType, e) {
      case 9:
      case 11:
        t = (t = t.documentElement) ? t.namespaceURI : Ul(null, "");
        break;
      default:
        e = e === 8 ? t.parentNode : t, t = e.namespaceURI || null, e = e.tagName, t = Ul(t, e);
    }
    oe(gt), ne(gt, t);
  }
  function Pn() {
    oe(gt), oe(ur), oe(sr);
  }
  function ps(e) {
    tn(sr.current);
    var t = tn(gt.current), n = Ul(t, e.type);
    t !== n && (ne(ur, e), ne(gt, n));
  }
  function Ao(e) {
    ur.current === e && (oe(gt), oe(ur));
  }
  var pe = It(0);
  function ol(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || n.data === "$?" || n.data === "$!")) return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
        if ((t.flags & 128) !== 0) return t;
      } else if (t.child !== null) {
        t.child.return = t, t = t.child;
        continue;
      }
      if (t === e) break;
      for (; t.sibling === null; ) {
        if (t.return === null || t.return === e) return null;
        t = t.return;
      }
      t.sibling.return = t.return, t = t.sibling;
    }
    return null;
  }
  var $o = [];
  function Ho() {
    for (var e = 0; e < $o.length; e++) $o[e]._workInProgressVersionPrimary = null;
    $o.length = 0;
  }
  var il = de.ReactCurrentDispatcher, Vo = de.ReactCurrentBatchConfig, nn = 0, me = null, Ne = null, Pe = null, ul = !1, ar = !1, cr = 0, lf = 0;
  function Fe() {
    throw Error(h(321));
  }
  function Bo(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++) if (!ct(e[n], t[n])) return !1;
    return !0;
  }
  function Qo(e, t, n, r, l, o) {
    if (nn = o, me = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, il.current = e === null || e.memoizedState === null ? af : cf, e = n(r, l), ar) {
      o = 0;
      do {
        if (ar = !1, cr = 0, 25 <= o) throw Error(h(301));
        o += 1, Pe = Ne = null, t.updateQueue = null, il.current = ff, e = n(r, l);
      } while (ar);
    }
    if (il.current = cl, t = Ne !== null && Ne.next !== null, nn = 0, Pe = Ne = me = null, ul = !1, t) throw Error(h(300));
    return e;
  }
  function Wo() {
    var e = cr !== 0;
    return cr = 0, e;
  }
  function wt() {
    var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return Pe === null ? me.memoizedState = Pe = e : Pe = Pe.next = e, Pe;
  }
  function it() {
    if (Ne === null) {
      var e = me.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ne.next;
    var t = Pe === null ? me.memoizedState : Pe.next;
    if (t !== null) Pe = t, Ne = e;
    else {
      if (e === null) throw Error(h(310));
      Ne = e, e = { memoizedState: Ne.memoizedState, baseState: Ne.baseState, baseQueue: Ne.baseQueue, queue: Ne.queue, next: null }, Pe === null ? me.memoizedState = Pe = e : Pe = Pe.next = e;
    }
    return Pe;
  }
  function fr(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Ko(e) {
    var t = it(), n = t.queue;
    if (n === null) throw Error(h(311));
    n.lastRenderedReducer = e;
    var r = Ne, l = r.baseQueue, o = n.pending;
    if (o !== null) {
      if (l !== null) {
        var i = l.next;
        l.next = o.next, o.next = i;
      }
      r.baseQueue = l = o, n.pending = null;
    }
    if (l !== null) {
      o = l.next, r = r.baseState;
      var u = i = null, s = null, m = o;
      do {
        var g = m.lane;
        if ((nn & g) === g) s !== null && (s = s.next = { lane: 0, action: m.action, hasEagerState: m.hasEagerState, eagerState: m.eagerState, next: null }), r = m.hasEagerState ? m.eagerState : e(r, m.action);
        else {
          var w = {
            lane: g,
            action: m.action,
            hasEagerState: m.hasEagerState,
            eagerState: m.eagerState,
            next: null
          };
          s === null ? (u = s = w, i = r) : s = s.next = w, me.lanes |= g, rn |= g;
        }
        m = m.next;
      } while (m !== null && m !== o);
      s === null ? i = r : s.next = u, ct(r, t.memoizedState) || (Xe = !0), t.memoizedState = r, t.baseState = i, t.baseQueue = s, n.lastRenderedState = r;
    }
    if (e = n.interleaved, e !== null) {
      l = e;
      do
        o = l.lane, me.lanes |= o, rn |= o, l = l.next;
      while (l !== e);
    } else l === null && (n.lanes = 0);
    return [t.memoizedState, n.dispatch];
  }
  function Xo(e) {
    var t = it(), n = t.queue;
    if (n === null) throw Error(h(311));
    n.lastRenderedReducer = e;
    var r = n.dispatch, l = n.pending, o = t.memoizedState;
    if (l !== null) {
      n.pending = null;
      var i = l = l.next;
      do
        o = e(o, i.action), i = i.next;
      while (i !== l);
      ct(o, t.memoizedState) || (Xe = !0), t.memoizedState = o, t.baseQueue === null && (t.baseState = o), n.lastRenderedState = o;
    }
    return [o, r];
  }
  function ms() {
  }
  function hs(e, t) {
    var n = me, r = it(), l = t(), o = !ct(r.memoizedState, l);
    if (o && (r.memoizedState = l, Xe = !0), r = r.queue, Yo(gs.bind(null, n, r, e), [e]), r.getSnapshot !== t || o || Pe !== null && Pe.memoizedState.tag & 1) {
      if (n.flags |= 2048, dr(9, ys.bind(null, n, r, l, t), void 0, null), ze === null) throw Error(h(349));
      (nn & 30) !== 0 || vs(n, t, l);
    }
    return l;
  }
  function vs(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = me.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, me.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function ys(e, t, n, r) {
    t.value = n, t.getSnapshot = r, ws(t) && xs(e);
  }
  function gs(e, t, n) {
    return n(function() {
      ws(t) && xs(e);
    });
  }
  function ws(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !ct(e, n);
    } catch {
      return !0;
    }
  }
  function xs(e) {
    var t = Nt(e, 1);
    t !== null && ht(t, e, 1, -1);
  }
  function ks(e) {
    var t = wt();
    return typeof e == "function" && (e = e()), t.memoizedState = t.baseState = e, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: fr, lastRenderedState: e }, t.queue = e, e = e.dispatch = sf.bind(null, me, e), [t.memoizedState, e];
  }
  function dr(e, t, n, r) {
    return e = { tag: e, create: t, destroy: n, deps: r, next: null }, t = me.updateQueue, t === null ? (t = { lastEffect: null, stores: null }, me.updateQueue = t, t.lastEffect = e.next = e) : (n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (r = n.next, n.next = e, e.next = r, t.lastEffect = e)), e;
  }
  function Ss() {
    return it().memoizedState;
  }
  function sl(e, t, n, r) {
    var l = wt();
    me.flags |= e, l.memoizedState = dr(1 | t, n, void 0, r === void 0 ? null : r);
  }
  function al(e, t, n, r) {
    var l = it();
    r = r === void 0 ? null : r;
    var o = void 0;
    if (Ne !== null) {
      var i = Ne.memoizedState;
      if (o = i.destroy, r !== null && Bo(r, i.deps)) {
        l.memoizedState = dr(t, n, o, r);
        return;
      }
    }
    me.flags |= e, l.memoizedState = dr(1 | t, n, o, r);
  }
  function Es(e, t) {
    return sl(8390656, 8, e, t);
  }
  function Yo(e, t) {
    return al(2048, 8, e, t);
  }
  function Cs(e, t) {
    return al(4, 2, e, t);
  }
  function _s(e, t) {
    return al(4, 4, e, t);
  }
  function Ns(e, t) {
    if (typeof t == "function") return e = e(), t(e), function() {
      t(null);
    };
    if (t != null) return e = e(), t.current = e, function() {
      t.current = null;
    };
  }
  function js(e, t, n) {
    return n = n != null ? n.concat([e]) : null, al(4, 4, Ns.bind(null, t, e), n);
  }
  function Go() {
  }
  function Ps(e, t) {
    var n = it();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Bo(t, r[1]) ? r[0] : (n.memoizedState = [e, t], e);
  }
  function zs(e, t) {
    var n = it();
    t = t === void 0 ? null : t;
    var r = n.memoizedState;
    return r !== null && t !== null && Bo(t, r[1]) ? r[0] : (e = e(), n.memoizedState = [e, t], e);
  }
  function Ls(e, t, n) {
    return (nn & 21) === 0 ? (e.baseState && (e.baseState = !1, Xe = !0), e.memoizedState = n) : (ct(n, t) || (n = iu(), me.lanes |= n, rn |= n, e.baseState = !0), t);
  }
  function of(e, t) {
    var n = b;
    b = n !== 0 && 4 > n ? n : 4, e(!0);
    var r = Vo.transition;
    Vo.transition = {};
    try {
      e(!1), t();
    } finally {
      b = n, Vo.transition = r;
    }
  }
  function Ts() {
    return it().memoizedState;
  }
  function uf(e, t, n) {
    var r = Wt(e);
    if (n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }, Rs(e)) Ms(t, n);
    else if (n = as(e, t, n, r), n !== null) {
      var l = Ve();
      ht(n, e, r, l), Ds(n, t, r);
    }
  }
  function sf(e, t, n) {
    var r = Wt(e), l = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
    if (Rs(e)) Ms(t, l);
    else {
      var o = e.alternate;
      if (e.lanes === 0 && (o === null || o.lanes === 0) && (o = t.lastRenderedReducer, o !== null)) try {
        var i = t.lastRenderedState, u = o(i, n);
        if (l.hasEagerState = !0, l.eagerState = u, ct(u, i)) {
          var s = t.interleaved;
          s === null ? (l.next = l, Fo(t)) : (l.next = s.next, s.next = l), t.interleaved = l;
          return;
        }
      } catch {
      } finally {
      }
      n = as(e, t, l, r), n !== null && (l = Ve(), ht(n, e, r, l), Ds(n, t, r));
    }
  }
  function Rs(e) {
    var t = e.alternate;
    return e === me || t !== null && t === me;
  }
  function Ms(e, t) {
    ar = ul = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function Ds(e, t, n) {
    if ((n & 4194240) !== 0) {
      var r = t.lanes;
      r &= e.pendingLanes, n |= r, t.lanes = n, Zl(e, n);
    }
  }
  var cl = { readContext: ot, useCallback: Fe, useContext: Fe, useEffect: Fe, useImperativeHandle: Fe, useInsertionEffect: Fe, useLayoutEffect: Fe, useMemo: Fe, useReducer: Fe, useRef: Fe, useState: Fe, useDebugValue: Fe, useDeferredValue: Fe, useTransition: Fe, useMutableSource: Fe, useSyncExternalStore: Fe, useId: Fe, unstable_isNewReconciler: !1 }, af = { readContext: ot, useCallback: function(e, t) {
    return wt().memoizedState = [e, t === void 0 ? null : t], e;
  }, useContext: ot, useEffect: Es, useImperativeHandle: function(e, t, n) {
    return n = n != null ? n.concat([e]) : null, sl(
      4194308,
      4,
      Ns.bind(null, t, e),
      n
    );
  }, useLayoutEffect: function(e, t) {
    return sl(4194308, 4, e, t);
  }, useInsertionEffect: function(e, t) {
    return sl(4, 2, e, t);
  }, useMemo: function(e, t) {
    var n = wt();
    return t = t === void 0 ? null : t, e = e(), n.memoizedState = [e, t], e;
  }, useReducer: function(e, t, n) {
    var r = wt();
    return t = n !== void 0 ? n(t) : t, r.memoizedState = r.baseState = t, e = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: e, lastRenderedState: t }, r.queue = e, e = e.dispatch = uf.bind(null, me, e), [r.memoizedState, e];
  }, useRef: function(e) {
    var t = wt();
    return e = { current: e }, t.memoizedState = e;
  }, useState: ks, useDebugValue: Go, useDeferredValue: function(e) {
    return wt().memoizedState = e;
  }, useTransition: function() {
    var e = ks(!1), t = e[0];
    return e = of.bind(null, e[1]), wt().memoizedState = e, [t, e];
  }, useMutableSource: function() {
  }, useSyncExternalStore: function(e, t, n) {
    var r = me, l = wt();
    if (ce) {
      if (n === void 0) throw Error(h(407));
      n = n();
    } else {
      if (n = t(), ze === null) throw Error(h(349));
      (nn & 30) !== 0 || vs(r, t, n);
    }
    l.memoizedState = n;
    var o = { value: n, getSnapshot: t };
    return l.queue = o, Es(gs.bind(
      null,
      r,
      o,
      e
    ), [e]), r.flags |= 2048, dr(9, ys.bind(null, r, o, n, t), void 0, null), n;
  }, useId: function() {
    var e = wt(), t = ze.identifierPrefix;
    if (ce) {
      var n = _t, r = Ct;
      n = (r & ~(1 << 32 - at(r) - 1)).toString(32) + n, t = ":" + t + "R" + n, n = cr++, 0 < n && (t += "H" + n.toString(32)), t += ":";
    } else n = lf++, t = ":" + t + "r" + n.toString(32) + ":";
    return e.memoizedState = t;
  }, unstable_isNewReconciler: !1 }, cf = {
    readContext: ot,
    useCallback: Ps,
    useContext: ot,
    useEffect: Yo,
    useImperativeHandle: js,
    useInsertionEffect: Cs,
    useLayoutEffect: _s,
    useMemo: zs,
    useReducer: Ko,
    useRef: Ss,
    useState: function() {
      return Ko(fr);
    },
    useDebugValue: Go,
    useDeferredValue: function(e) {
      var t = it();
      return Ls(t, Ne.memoizedState, e);
    },
    useTransition: function() {
      var e = Ko(fr)[0], t = it().memoizedState;
      return [e, t];
    },
    useMutableSource: ms,
    useSyncExternalStore: hs,
    useId: Ts,
    unstable_isNewReconciler: !1
  }, ff = { readContext: ot, useCallback: Ps, useContext: ot, useEffect: Yo, useImperativeHandle: js, useInsertionEffect: Cs, useLayoutEffect: _s, useMemo: zs, useReducer: Xo, useRef: Ss, useState: function() {
    return Xo(fr);
  }, useDebugValue: Go, useDeferredValue: function(e) {
    var t = it();
    return Ne === null ? t.memoizedState = e : Ls(t, Ne.memoizedState, e);
  }, useTransition: function() {
    var e = Xo(fr)[0], t = it().memoizedState;
    return [e, t];
  }, useMutableSource: ms, useSyncExternalStore: hs, useId: Ts, unstable_isNewReconciler: !1 };
  function dt(e, t) {
    if (e && e.defaultProps) {
      t = _({}, t), e = e.defaultProps;
      for (var n in e) t[n] === void 0 && (t[n] = e[n]);
      return t;
    }
    return t;
  }
  function Zo(e, t, n, r) {
    t = e.memoizedState, n = n(r, t), n = n == null ? t : _({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var fl = { isMounted: function(e) {
    return (e = e._reactInternals) ? Gt(e) === e : !1;
  }, enqueueSetState: function(e, t, n) {
    e = e._reactInternals;
    var r = Ve(), l = Wt(e), o = jt(r, l);
    o.payload = t, n != null && (o.callback = n), t = Ht(e, o, l), t !== null && (ht(t, e, l, r), rl(t, e, l));
  }, enqueueReplaceState: function(e, t, n) {
    e = e._reactInternals;
    var r = Ve(), l = Wt(e), o = jt(r, l);
    o.tag = 1, o.payload = t, n != null && (o.callback = n), t = Ht(e, o, l), t !== null && (ht(t, e, l, r), rl(t, e, l));
  }, enqueueForceUpdate: function(e, t) {
    e = e._reactInternals;
    var n = Ve(), r = Wt(e), l = jt(n, r);
    l.tag = 2, t != null && (l.callback = t), t = Ht(e, l, r), t !== null && (ht(t, e, r, n), rl(t, e, r));
  } };
  function Os(e, t, n, r, l, o, i) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(r, o, i) : t.prototype && t.prototype.isPureReactComponent ? !qn(n, r) || !qn(l, o) : !0;
  }
  function Fs(e, t, n) {
    var r = !1, l = Ut, o = t.contextType;
    return typeof o == "object" && o !== null ? o = ot(o) : (l = Ke(t) ? Jt : Oe.current, r = t.contextTypes, o = (r = r != null) ? kn(e, l) : Ut), t = new t(n, o), e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null, t.updater = fl, e.stateNode = t, t._reactInternals = e, r && (e = e.stateNode, e.__reactInternalMemoizedUnmaskedChildContext = l, e.__reactInternalMemoizedMaskedChildContext = o), t;
  }
  function Is(e, t, n, r) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, r), t.state !== e && fl.enqueueReplaceState(t, t.state, null);
  }
  function Jo(e, t, n, r) {
    var l = e.stateNode;
    l.props = n, l.state = e.memoizedState, l.refs = {}, Io(e);
    var o = t.contextType;
    typeof o == "object" && o !== null ? l.context = ot(o) : (o = Ke(t) ? Jt : Oe.current, l.context = kn(e, o)), l.state = e.memoizedState, o = t.getDerivedStateFromProps, typeof o == "function" && (Zo(e, t, o, n), l.state = e.memoizedState), typeof t.getDerivedStateFromProps == "function" || typeof l.getSnapshotBeforeUpdate == "function" || typeof l.UNSAFE_componentWillMount != "function" && typeof l.componentWillMount != "function" || (t = l.state, typeof l.componentWillMount == "function" && l.componentWillMount(), typeof l.UNSAFE_componentWillMount == "function" && l.UNSAFE_componentWillMount(), t !== l.state && fl.enqueueReplaceState(l, l.state, null), ll(e, n, l, r), l.state = e.memoizedState), typeof l.componentDidMount == "function" && (e.flags |= 4194308);
  }
  function zn(e, t) {
    try {
      var n = "", r = t;
      do
        n += Y(r), r = r.return;
      while (r);
      var l = n;
    } catch (o) {
      l = `
Error generating stack: ` + o.message + `
` + o.stack;
    }
    return { value: e, source: t, stack: l, digest: null };
  }
  function qo(e, t, n) {
    return { value: e, source: null, stack: n ?? null, digest: t ?? null };
  }
  function bo(e, t) {
    try {
      console.error(t.value);
    } catch (n) {
      setTimeout(function() {
        throw n;
      });
    }
  }
  var df = typeof WeakMap == "function" ? WeakMap : Map;
  function Us(e, t, n) {
    n = jt(-1, n), n.tag = 3, n.payload = { element: null };
    var r = t.value;
    return n.callback = function() {
      gl || (gl = !0, mi = r), bo(e, t);
    }, n;
  }
  function As(e, t, n) {
    n = jt(-1, n), n.tag = 3;
    var r = e.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var l = t.value;
      n.payload = function() {
        return r(l);
      }, n.callback = function() {
        bo(e, t);
      };
    }
    var o = e.stateNode;
    return o !== null && typeof o.componentDidCatch == "function" && (n.callback = function() {
      bo(e, t), typeof r != "function" && (Bt === null ? Bt = /* @__PURE__ */ new Set([this]) : Bt.add(this));
      var i = t.stack;
      this.componentDidCatch(t.value, { componentStack: i !== null ? i : "" });
    }), n;
  }
  function $s(e, t, n) {
    var r = e.pingCache;
    if (r === null) {
      r = e.pingCache = new df();
      var l = /* @__PURE__ */ new Set();
      r.set(t, l);
    } else l = r.get(t), l === void 0 && (l = /* @__PURE__ */ new Set(), r.set(t, l));
    l.has(n) || (l.add(n), e = Nf.bind(null, e, t, n), t.then(e, e));
  }
  function Hs(e) {
    do {
      var t;
      if ((t = e.tag === 13) && (t = e.memoizedState, t = t !== null ? t.dehydrated !== null : !0), t) return e;
      e = e.return;
    } while (e !== null);
    return null;
  }
  function Vs(e, t, n, r, l) {
    return (e.mode & 1) === 0 ? (e === t ? e.flags |= 65536 : (e.flags |= 128, n.flags |= 131072, n.flags &= -52805, n.tag === 1 && (n.alternate === null ? n.tag = 17 : (t = jt(-1, 1), t.tag = 2, Ht(n, t, 1))), n.lanes |= 1), e) : (e.flags |= 65536, e.lanes = l, e);
  }
  var pf = de.ReactCurrentOwner, Xe = !1;
  function He(e, t, n, r) {
    t.child = e === null ? ss(t, null, n, r) : _n(t, e.child, n, r);
  }
  function Bs(e, t, n, r, l) {
    n = n.render;
    var o = t.ref;
    return jn(t, l), r = Qo(e, t, n, r, o, l), n = Wo(), e !== null && !Xe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Pt(e, t, l)) : (ce && n && jo(t), t.flags |= 1, He(e, t, r, l), t.child);
  }
  function Qs(e, t, n, r, l) {
    if (e === null) {
      var o = n.type;
      return typeof o == "function" && !ki(o) && o.defaultProps === void 0 && n.compare === null && n.defaultProps === void 0 ? (t.tag = 15, t.type = o, Ws(e, t, o, r, l)) : (e = Cl(n.type, null, r, t, t.mode, l), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (o = e.child, (e.lanes & l) === 0) {
      var i = o.memoizedProps;
      if (n = n.compare, n = n !== null ? n : qn, n(i, r) && e.ref === t.ref) return Pt(e, t, l);
    }
    return t.flags |= 1, e = Xt(o, r), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Ws(e, t, n, r, l) {
    if (e !== null) {
      var o = e.memoizedProps;
      if (qn(o, r) && e.ref === t.ref) if (Xe = !1, t.pendingProps = r = o, (e.lanes & l) !== 0) (e.flags & 131072) !== 0 && (Xe = !0);
      else return t.lanes = e.lanes, Pt(e, t, l);
    }
    return ei(e, t, n, r, l);
  }
  function Ks(e, t, n) {
    var r = t.pendingProps, l = r.children, o = e !== null ? e.memoizedState : null;
    if (r.mode === "hidden") if ((t.mode & 1) === 0) t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, ne(Tn, nt), nt |= n;
    else {
      if ((n & 1073741824) === 0) return e = o !== null ? o.baseLanes | n : n, t.lanes = t.childLanes = 1073741824, t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }, t.updateQueue = null, ne(Tn, nt), nt |= e, null;
      t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, r = o !== null ? o.baseLanes : n, ne(Tn, nt), nt |= r;
    }
    else o !== null ? (r = o.baseLanes | n, t.memoizedState = null) : r = n, ne(Tn, nt), nt |= r;
    return He(e, t, l, n), t.child;
  }
  function Xs(e, t) {
    var n = t.ref;
    (e === null && n !== null || e !== null && e.ref !== n) && (t.flags |= 512, t.flags |= 2097152);
  }
  function ei(e, t, n, r, l) {
    var o = Ke(n) ? Jt : Oe.current;
    return o = kn(t, o), jn(t, l), n = Qo(e, t, n, r, o, l), r = Wo(), e !== null && !Xe ? (t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l, Pt(e, t, l)) : (ce && r && jo(t), t.flags |= 1, He(e, t, n, l), t.child);
  }
  function Ys(e, t, n, r, l) {
    if (Ke(n)) {
      var o = !0;
      Gr(t);
    } else o = !1;
    if (jn(t, l), t.stateNode === null) pl(e, t), Fs(t, n, r), Jo(t, n, r, l), r = !0;
    else if (e === null) {
      var i = t.stateNode, u = t.memoizedProps;
      i.props = u;
      var s = i.context, m = n.contextType;
      typeof m == "object" && m !== null ? m = ot(m) : (m = Ke(n) ? Jt : Oe.current, m = kn(t, m));
      var g = n.getDerivedStateFromProps, w = typeof g == "function" || typeof i.getSnapshotBeforeUpdate == "function";
      w || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== r || s !== m) && Is(t, i, r, m), $t = !1;
      var v = t.memoizedState;
      i.state = v, ll(t, r, i, l), s = t.memoizedState, u !== r || v !== s || We.current || $t ? (typeof g == "function" && (Zo(t, n, g, r), s = t.memoizedState), (u = $t || Os(t, n, u, r, v, s, m)) ? (w || typeof i.UNSAFE_componentWillMount != "function" && typeof i.componentWillMount != "function" || (typeof i.componentWillMount == "function" && i.componentWillMount(), typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount()), typeof i.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = r, t.memoizedState = s), i.props = r, i.state = s, i.context = m, r = u) : (typeof i.componentDidMount == "function" && (t.flags |= 4194308), r = !1);
    } else {
      i = t.stateNode, cs(e, t), u = t.memoizedProps, m = t.type === t.elementType ? u : dt(t.type, u), i.props = m, w = t.pendingProps, v = i.context, s = n.contextType, typeof s == "object" && s !== null ? s = ot(s) : (s = Ke(n) ? Jt : Oe.current, s = kn(t, s));
      var E = n.getDerivedStateFromProps;
      (g = typeof E == "function" || typeof i.getSnapshotBeforeUpdate == "function") || typeof i.UNSAFE_componentWillReceiveProps != "function" && typeof i.componentWillReceiveProps != "function" || (u !== w || v !== s) && Is(t, i, r, s), $t = !1, v = t.memoizedState, i.state = v, ll(t, r, i, l);
      var N = t.memoizedState;
      u !== w || v !== N || We.current || $t ? (typeof E == "function" && (Zo(t, n, E, r), N = t.memoizedState), (m = $t || Os(t, n, m, r, v, N, s) || !1) ? (g || typeof i.UNSAFE_componentWillUpdate != "function" && typeof i.componentWillUpdate != "function" || (typeof i.componentWillUpdate == "function" && i.componentWillUpdate(r, N, s), typeof i.UNSAFE_componentWillUpdate == "function" && i.UNSAFE_componentWillUpdate(r, N, s)), typeof i.componentDidUpdate == "function" && (t.flags |= 4), typeof i.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof i.componentDidUpdate != "function" || u === e.memoizedProps && v === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && v === e.memoizedState || (t.flags |= 1024), t.memoizedProps = r, t.memoizedState = N), i.props = r, i.state = N, i.context = s, r = m) : (typeof i.componentDidUpdate != "function" || u === e.memoizedProps && v === e.memoizedState || (t.flags |= 4), typeof i.getSnapshotBeforeUpdate != "function" || u === e.memoizedProps && v === e.memoizedState || (t.flags |= 1024), r = !1);
    }
    return ti(e, t, n, r, o, l);
  }
  function ti(e, t, n, r, l, o) {
    Xs(e, t);
    var i = (t.flags & 128) !== 0;
    if (!r && !i) return l && bu(t, n, !1), Pt(e, t, o);
    r = t.stateNode, pf.current = t;
    var u = i && typeof n.getDerivedStateFromError != "function" ? null : r.render();
    return t.flags |= 1, e !== null && i ? (t.child = _n(t, e.child, null, o), t.child = _n(t, null, u, o)) : He(e, t, u, o), t.memoizedState = r.state, l && bu(t, n, !0), t.child;
  }
  function Gs(e) {
    var t = e.stateNode;
    t.pendingContext ? Ju(e, t.pendingContext, t.pendingContext !== t.context) : t.context && Ju(e, t.context, !1), Uo(e, t.containerInfo);
  }
  function Zs(e, t, n, r, l) {
    return Cn(), To(l), t.flags |= 256, He(e, t, n, r), t.child;
  }
  var ni = { dehydrated: null, treeContext: null, retryLane: 0 };
  function ri(e) {
    return { baseLanes: e, cachePool: null, transitions: null };
  }
  function Js(e, t, n) {
    var r = t.pendingProps, l = pe.current, o = !1, i = (t.flags & 128) !== 0, u;
    if ((u = i) || (u = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0), u ? (o = !0, t.flags &= -129) : (e === null || e.memoizedState !== null) && (l |= 1), ne(pe, l & 1), e === null)
      return Lo(t), e = t.memoizedState, e !== null && (e = e.dehydrated, e !== null) ? ((t.mode & 1) === 0 ? t.lanes = 1 : e.data === "$!" ? t.lanes = 8 : t.lanes = 1073741824, null) : (i = r.children, e = r.fallback, o ? (r = t.mode, o = t.child, i = { mode: "hidden", children: i }, (r & 1) === 0 && o !== null ? (o.childLanes = 0, o.pendingProps = i) : o = _l(i, r, 0, null), e = sn(e, r, n, null), o.return = t, e.return = t, o.sibling = e, t.child = o, t.child.memoizedState = ri(n), t.memoizedState = ni, e) : li(t, i));
    if (l = e.memoizedState, l !== null && (u = l.dehydrated, u !== null)) return mf(e, t, i, r, u, l, n);
    if (o) {
      o = r.fallback, i = t.mode, l = e.child, u = l.sibling;
      var s = { mode: "hidden", children: r.children };
      return (i & 1) === 0 && t.child !== l ? (r = t.child, r.childLanes = 0, r.pendingProps = s, t.deletions = null) : (r = Xt(l, s), r.subtreeFlags = l.subtreeFlags & 14680064), u !== null ? o = Xt(u, o) : (o = sn(o, i, n, null), o.flags |= 2), o.return = t, r.return = t, r.sibling = o, t.child = r, r = o, o = t.child, i = e.child.memoizedState, i = i === null ? ri(n) : { baseLanes: i.baseLanes | n, cachePool: null, transitions: i.transitions }, o.memoizedState = i, o.childLanes = e.childLanes & ~n, t.memoizedState = ni, r;
    }
    return o = e.child, e = o.sibling, r = Xt(o, { mode: "visible", children: r.children }), (t.mode & 1) === 0 && (r.lanes = n), r.return = t, r.sibling = null, e !== null && (n = t.deletions, n === null ? (t.deletions = [e], t.flags |= 16) : n.push(e)), t.child = r, t.memoizedState = null, r;
  }
  function li(e, t) {
    return t = _l({ mode: "visible", children: t }, e.mode, 0, null), t.return = e, e.child = t;
  }
  function dl(e, t, n, r) {
    return r !== null && To(r), _n(t, e.child, null, n), e = li(t, t.pendingProps.children), e.flags |= 2, t.memoizedState = null, e;
  }
  function mf(e, t, n, r, l, o, i) {
    if (n)
      return t.flags & 256 ? (t.flags &= -257, r = qo(Error(h(422))), dl(e, t, i, r)) : t.memoizedState !== null ? (t.child = e.child, t.flags |= 128, null) : (o = r.fallback, l = t.mode, r = _l({ mode: "visible", children: r.children }, l, 0, null), o = sn(o, l, i, null), o.flags |= 2, r.return = t, o.return = t, r.sibling = o, t.child = r, (t.mode & 1) !== 0 && _n(t, e.child, null, i), t.child.memoizedState = ri(i), t.memoizedState = ni, o);
    if ((t.mode & 1) === 0) return dl(e, t, i, null);
    if (l.data === "$!") {
      if (r = l.nextSibling && l.nextSibling.dataset, r) var u = r.dgst;
      return r = u, o = Error(h(419)), r = qo(o, r, void 0), dl(e, t, i, r);
    }
    if (u = (i & e.childLanes) !== 0, Xe || u) {
      if (r = ze, r !== null) {
        switch (i & -i) {
          case 4:
            l = 2;
            break;
          case 16:
            l = 8;
            break;
          case 64:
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
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            l = 32;
            break;
          case 536870912:
            l = 268435456;
            break;
          default:
            l = 0;
        }
        l = (l & (r.suspendedLanes | i)) !== 0 ? 0 : l, l !== 0 && l !== o.retryLane && (o.retryLane = l, Nt(e, l), ht(r, e, l, -1));
      }
      return xi(), r = qo(Error(h(421))), dl(e, t, i, r);
    }
    return l.data === "$?" ? (t.flags |= 128, t.child = e.child, t = jf.bind(null, e), l._reactRetry = t, null) : (e = o.treeContext, tt = Ft(l.nextSibling), et = t, ce = !0, ft = null, e !== null && (rt[lt++] = Ct, rt[lt++] = _t, rt[lt++] = qt, Ct = e.id, _t = e.overflow, qt = t), t = li(t, r.children), t.flags |= 4096, t);
  }
  function qs(e, t, n) {
    e.lanes |= t;
    var r = e.alternate;
    r !== null && (r.lanes |= t), Oo(e.return, t, n);
  }
  function oi(e, t, n, r, l) {
    var o = e.memoizedState;
    o === null ? e.memoizedState = { isBackwards: t, rendering: null, renderingStartTime: 0, last: r, tail: n, tailMode: l } : (o.isBackwards = t, o.rendering = null, o.renderingStartTime = 0, o.last = r, o.tail = n, o.tailMode = l);
  }
  function bs(e, t, n) {
    var r = t.pendingProps, l = r.revealOrder, o = r.tail;
    if (He(e, t, r.children, n), r = pe.current, (r & 2) !== 0) r = r & 1 | 2, t.flags |= 128;
    else {
      if (e !== null && (e.flags & 128) !== 0) e: for (e = t.child; e !== null; ) {
        if (e.tag === 13) e.memoizedState !== null && qs(e, n, t);
        else if (e.tag === 19) qs(e, n, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
      r &= 1;
    }
    if (ne(pe, r), (t.mode & 1) === 0) t.memoizedState = null;
    else switch (l) {
      case "forwards":
        for (n = t.child, l = null; n !== null; ) e = n.alternate, e !== null && ol(e) === null && (l = n), n = n.sibling;
        n = l, n === null ? (l = t.child, t.child = null) : (l = n.sibling, n.sibling = null), oi(t, !1, l, n, o);
        break;
      case "backwards":
        for (n = null, l = t.child, t.child = null; l !== null; ) {
          if (e = l.alternate, e !== null && ol(e) === null) {
            t.child = l;
            break;
          }
          e = l.sibling, l.sibling = n, n = l, l = e;
        }
        oi(t, !0, n, null, o);
        break;
      case "together":
        oi(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
    return t.child;
  }
  function pl(e, t) {
    (t.mode & 1) === 0 && e !== null && (e.alternate = null, t.alternate = null, t.flags |= 2);
  }
  function Pt(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), rn |= t.lanes, (n & t.childLanes) === 0) return null;
    if (e !== null && t.child !== e.child) throw Error(h(153));
    if (t.child !== null) {
      for (e = t.child, n = Xt(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; ) e = e.sibling, n = n.sibling = Xt(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function hf(e, t, n) {
    switch (t.tag) {
      case 3:
        Gs(t), Cn();
        break;
      case 5:
        ps(t);
        break;
      case 1:
        Ke(t.type) && Gr(t);
        break;
      case 4:
        Uo(t, t.stateNode.containerInfo);
        break;
      case 10:
        var r = t.type._context, l = t.memoizedProps.value;
        ne(tl, r._currentValue), r._currentValue = l;
        break;
      case 13:
        if (r = t.memoizedState, r !== null)
          return r.dehydrated !== null ? (ne(pe, pe.current & 1), t.flags |= 128, null) : (n & t.child.childLanes) !== 0 ? Js(e, t, n) : (ne(pe, pe.current & 1), e = Pt(e, t, n), e !== null ? e.sibling : null);
        ne(pe, pe.current & 1);
        break;
      case 19:
        if (r = (n & t.childLanes) !== 0, (e.flags & 128) !== 0) {
          if (r) return bs(e, t, n);
          t.flags |= 128;
        }
        if (l = t.memoizedState, l !== null && (l.rendering = null, l.tail = null, l.lastEffect = null), ne(pe, pe.current), r) break;
        return null;
      case 22:
      case 23:
        return t.lanes = 0, Ks(e, t, n);
    }
    return Pt(e, t, n);
  }
  var ea, ii, ta, na;
  ea = function(e, t) {
    for (var n = t.child; n !== null; ) {
      if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
      else if (n.tag !== 4 && n.child !== null) {
        n.child.return = n, n = n.child;
        continue;
      }
      if (n === t) break;
      for (; n.sibling === null; ) {
        if (n.return === null || n.return === t) return;
        n = n.return;
      }
      n.sibling.return = n.return, n = n.sibling;
    }
  }, ii = function() {
  }, ta = function(e, t, n, r) {
    var l = e.memoizedProps;
    if (l !== r) {
      e = t.stateNode, tn(gt.current);
      var o = null;
      switch (n) {
        case "input":
          l = Dl(e, l), r = Dl(e, r), o = [];
          break;
        case "select":
          l = _({}, l, { value: void 0 }), r = _({}, r, { value: void 0 }), o = [];
          break;
        case "textarea":
          l = Il(e, l), r = Il(e, r), o = [];
          break;
        default:
          typeof l.onClick != "function" && typeof r.onClick == "function" && (e.onclick = Kr);
      }
      Al(n, r);
      var i;
      n = null;
      for (m in l) if (!r.hasOwnProperty(m) && l.hasOwnProperty(m) && l[m] != null) if (m === "style") {
        var u = l[m];
        for (i in u) u.hasOwnProperty(i) && (n || (n = {}), n[i] = "");
      } else m !== "dangerouslySetInnerHTML" && m !== "children" && m !== "suppressContentEditableWarning" && m !== "suppressHydrationWarning" && m !== "autoFocus" && (I.hasOwnProperty(m) ? o || (o = []) : (o = o || []).push(m, null));
      for (m in r) {
        var s = r[m];
        if (u = l != null ? l[m] : void 0, r.hasOwnProperty(m) && s !== u && (s != null || u != null)) if (m === "style") if (u) {
          for (i in u) !u.hasOwnProperty(i) || s && s.hasOwnProperty(i) || (n || (n = {}), n[i] = "");
          for (i in s) s.hasOwnProperty(i) && u[i] !== s[i] && (n || (n = {}), n[i] = s[i]);
        } else n || (o || (o = []), o.push(
          m,
          n
        )), n = s;
        else m === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, u = u ? u.__html : void 0, s != null && u !== s && (o = o || []).push(m, s)) : m === "children" ? typeof s != "string" && typeof s != "number" || (o = o || []).push(m, "" + s) : m !== "suppressContentEditableWarning" && m !== "suppressHydrationWarning" && (I.hasOwnProperty(m) ? (s != null && m === "onScroll" && le("scroll", e), o || u === s || (o = [])) : (o = o || []).push(m, s));
      }
      n && (o = o || []).push("style", n);
      var m = o;
      (t.updateQueue = m) && (t.flags |= 4);
    }
  }, na = function(e, t, n, r) {
    n !== r && (t.flags |= 4);
  };
  function pr(e, t) {
    if (!ce) switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null; ) t.alternate !== null && (n = t), t = t.sibling;
        n === null ? e.tail = null : n.sibling = null;
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null; ) n.alternate !== null && (r = n), n = n.sibling;
        r === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : r.sibling = null;
    }
  }
  function Ie(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, r = 0;
    if (t) for (var l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags & 14680064, r |= l.flags & 14680064, l.return = e, l = l.sibling;
    else for (l = e.child; l !== null; ) n |= l.lanes | l.childLanes, r |= l.subtreeFlags, r |= l.flags, l.return = e, l = l.sibling;
    return e.subtreeFlags |= r, e.childLanes = n, t;
  }
  function vf(e, t, n) {
    var r = t.pendingProps;
    switch (Po(t), t.tag) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ie(t), null;
      case 1:
        return Ke(t.type) && Yr(), Ie(t), null;
      case 3:
        return r = t.stateNode, Pn(), oe(We), oe(Oe), Ho(), r.pendingContext && (r.context = r.pendingContext, r.pendingContext = null), (e === null || e.child === null) && (br(t) ? t.flags |= 4 : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, ft !== null && (yi(ft), ft = null))), ii(e, t), Ie(t), null;
      case 5:
        Ao(t);
        var l = tn(sr.current);
        if (n = t.type, e !== null && t.stateNode != null) ta(e, t, n, r, l), e.ref !== t.ref && (t.flags |= 512, t.flags |= 2097152);
        else {
          if (!r) {
            if (t.stateNode === null) throw Error(h(166));
            return Ie(t), null;
          }
          if (e = tn(gt.current), br(t)) {
            r = t.stateNode, n = t.type;
            var o = t.memoizedProps;
            switch (r[yt] = t, r[rr] = o, e = (t.mode & 1) !== 0, n) {
              case "dialog":
                le("cancel", r), le("close", r);
                break;
              case "iframe":
              case "object":
              case "embed":
                le("load", r);
                break;
              case "video":
              case "audio":
                for (l = 0; l < er.length; l++) le(er[l], r);
                break;
              case "source":
                le("error", r);
                break;
              case "img":
              case "image":
              case "link":
                le(
                  "error",
                  r
                ), le("load", r);
                break;
              case "details":
                le("toggle", r);
                break;
              case "input":
                Fi(r, o), le("invalid", r);
                break;
              case "select":
                r._wrapperState = { wasMultiple: !!o.multiple }, le("invalid", r);
                break;
              case "textarea":
                Ai(r, o), le("invalid", r);
            }
            Al(n, o), l = null;
            for (var i in o) if (o.hasOwnProperty(i)) {
              var u = o[i];
              i === "children" ? typeof u == "string" ? r.textContent !== u && (o.suppressHydrationWarning !== !0 && Wr(r.textContent, u, e), l = ["children", u]) : typeof u == "number" && r.textContent !== "" + u && (o.suppressHydrationWarning !== !0 && Wr(
                r.textContent,
                u,
                e
              ), l = ["children", "" + u]) : I.hasOwnProperty(i) && u != null && i === "onScroll" && le("scroll", r);
            }
            switch (n) {
              case "input":
                Sr(r), Ui(r, o, !0);
                break;
              case "textarea":
                Sr(r), Hi(r);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof o.onClick == "function" && (r.onclick = Kr);
            }
            r = l, t.updateQueue = r, r !== null && (t.flags |= 4);
          } else {
            i = l.nodeType === 9 ? l : l.ownerDocument, e === "http://www.w3.org/1999/xhtml" && (e = Vi(n)), e === "http://www.w3.org/1999/xhtml" ? n === "script" ? (e = i.createElement("div"), e.innerHTML = "<script><\/script>", e = e.removeChild(e.firstChild)) : typeof r.is == "string" ? e = i.createElement(n, { is: r.is }) : (e = i.createElement(n), n === "select" && (i = e, r.multiple ? i.multiple = !0 : r.size && (i.size = r.size))) : e = i.createElementNS(e, n), e[yt] = t, e[rr] = r, ea(e, t, !1, !1), t.stateNode = e;
            e: {
              switch (i = $l(n, r), n) {
                case "dialog":
                  le("cancel", e), le("close", e), l = r;
                  break;
                case "iframe":
                case "object":
                case "embed":
                  le("load", e), l = r;
                  break;
                case "video":
                case "audio":
                  for (l = 0; l < er.length; l++) le(er[l], e);
                  l = r;
                  break;
                case "source":
                  le("error", e), l = r;
                  break;
                case "img":
                case "image":
                case "link":
                  le(
                    "error",
                    e
                  ), le("load", e), l = r;
                  break;
                case "details":
                  le("toggle", e), l = r;
                  break;
                case "input":
                  Fi(e, r), l = Dl(e, r), le("invalid", e);
                  break;
                case "option":
                  l = r;
                  break;
                case "select":
                  e._wrapperState = { wasMultiple: !!r.multiple }, l = _({}, r, { value: void 0 }), le("invalid", e);
                  break;
                case "textarea":
                  Ai(e, r), l = Il(e, r), le("invalid", e);
                  break;
                default:
                  l = r;
              }
              Al(n, l), u = l;
              for (o in u) if (u.hasOwnProperty(o)) {
                var s = u[o];
                o === "style" ? Wi(e, s) : o === "dangerouslySetInnerHTML" ? (s = s ? s.__html : void 0, s != null && Bi(e, s)) : o === "children" ? typeof s == "string" ? (n !== "textarea" || s !== "") && On(e, s) : typeof s == "number" && On(e, "" + s) : o !== "suppressContentEditableWarning" && o !== "suppressHydrationWarning" && o !== "autoFocus" && (I.hasOwnProperty(o) ? s != null && o === "onScroll" && le("scroll", e) : s != null && Se(e, o, s, i));
              }
              switch (n) {
                case "input":
                  Sr(e), Ui(e, r, !1);
                  break;
                case "textarea":
                  Sr(e), Hi(e);
                  break;
                case "option":
                  r.value != null && e.setAttribute("value", "" + q(r.value));
                  break;
                case "select":
                  e.multiple = !!r.multiple, o = r.value, o != null ? an(e, !!r.multiple, o, !1) : r.defaultValue != null && an(
                    e,
                    !!r.multiple,
                    r.defaultValue,
                    !0
                  );
                  break;
                default:
                  typeof l.onClick == "function" && (e.onclick = Kr);
              }
              switch (n) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  r = !!r.autoFocus;
                  break e;
                case "img":
                  r = !0;
                  break e;
                default:
                  r = !1;
              }
            }
            r && (t.flags |= 4);
          }
          t.ref !== null && (t.flags |= 512, t.flags |= 2097152);
        }
        return Ie(t), null;
      case 6:
        if (e && t.stateNode != null) na(e, t, e.memoizedProps, r);
        else {
          if (typeof r != "string" && t.stateNode === null) throw Error(h(166));
          if (n = tn(sr.current), tn(gt.current), br(t)) {
            if (r = t.stateNode, n = t.memoizedProps, r[yt] = t, (o = r.nodeValue !== n) && (e = et, e !== null)) switch (e.tag) {
              case 3:
                Wr(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 && Wr(r.nodeValue, n, (e.mode & 1) !== 0);
            }
            o && (t.flags |= 4);
          } else r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r), r[yt] = t, t.stateNode = r;
        }
        return Ie(t), null;
      case 13:
        if (oe(pe), r = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (ce && tt !== null && (t.mode & 1) !== 0 && (t.flags & 128) === 0) os(), Cn(), t.flags |= 98560, o = !1;
          else if (o = br(t), r !== null && r.dehydrated !== null) {
            if (e === null) {
              if (!o) throw Error(h(318));
              if (o = t.memoizedState, o = o !== null ? o.dehydrated : null, !o) throw Error(h(317));
              o[yt] = t;
            } else Cn(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ie(t), o = !1;
          } else ft !== null && (yi(ft), ft = null), o = !0;
          if (!o) return t.flags & 65536 ? t : null;
        }
        return (t.flags & 128) !== 0 ? (t.lanes = n, t) : (r = r !== null, r !== (e !== null && e.memoizedState !== null) && r && (t.child.flags |= 8192, (t.mode & 1) !== 0 && (e === null || (pe.current & 1) !== 0 ? je === 0 && (je = 3) : xi())), t.updateQueue !== null && (t.flags |= 4), Ie(t), null);
      case 4:
        return Pn(), ii(e, t), e === null && tr(t.stateNode.containerInfo), Ie(t), null;
      case 10:
        return Do(t.type._context), Ie(t), null;
      case 17:
        return Ke(t.type) && Yr(), Ie(t), null;
      case 19:
        if (oe(pe), o = t.memoizedState, o === null) return Ie(t), null;
        if (r = (t.flags & 128) !== 0, i = o.rendering, i === null) if (r) pr(o, !1);
        else {
          if (je !== 0 || e !== null && (e.flags & 128) !== 0) for (e = t.child; e !== null; ) {
            if (i = ol(e), i !== null) {
              for (t.flags |= 128, pr(o, !1), r = i.updateQueue, r !== null && (t.updateQueue = r, t.flags |= 4), t.subtreeFlags = 0, r = n, n = t.child; n !== null; ) o = n, e = r, o.flags &= 14680066, i = o.alternate, i === null ? (o.childLanes = 0, o.lanes = e, o.child = null, o.subtreeFlags = 0, o.memoizedProps = null, o.memoizedState = null, o.updateQueue = null, o.dependencies = null, o.stateNode = null) : (o.childLanes = i.childLanes, o.lanes = i.lanes, o.child = i.child, o.subtreeFlags = 0, o.deletions = null, o.memoizedProps = i.memoizedProps, o.memoizedState = i.memoizedState, o.updateQueue = i.updateQueue, o.type = i.type, e = i.dependencies, o.dependencies = e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }), n = n.sibling;
              return ne(pe, pe.current & 1 | 2), t.child;
            }
            e = e.sibling;
          }
          o.tail !== null && ge() > Rn && (t.flags |= 128, r = !0, pr(o, !1), t.lanes = 4194304);
        }
        else {
          if (!r) if (e = ol(i), e !== null) {
            if (t.flags |= 128, r = !0, n = e.updateQueue, n !== null && (t.updateQueue = n, t.flags |= 4), pr(o, !0), o.tail === null && o.tailMode === "hidden" && !i.alternate && !ce) return Ie(t), null;
          } else 2 * ge() - o.renderingStartTime > Rn && n !== 1073741824 && (t.flags |= 128, r = !0, pr(o, !1), t.lanes = 4194304);
          o.isBackwards ? (i.sibling = t.child, t.child = i) : (n = o.last, n !== null ? n.sibling = i : t.child = i, o.last = i);
        }
        return o.tail !== null ? (t = o.tail, o.rendering = t, o.tail = t.sibling, o.renderingStartTime = ge(), t.sibling = null, n = pe.current, ne(pe, r ? n & 1 | 2 : n & 1), t) : (Ie(t), null);
      case 22:
      case 23:
        return wi(), r = t.memoizedState !== null, e !== null && e.memoizedState !== null !== r && (t.flags |= 8192), r && (t.mode & 1) !== 0 ? (nt & 1073741824) !== 0 && (Ie(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ie(t), null;
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(h(156, t.tag));
  }
  function yf(e, t) {
    switch (Po(t), t.tag) {
      case 1:
        return Ke(t.type) && Yr(), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Pn(), oe(We), oe(Oe), Ho(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 5:
        return Ao(t), null;
      case 13:
        if (oe(pe), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null) throw Error(h(340));
          Cn();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return oe(pe), null;
      case 4:
        return Pn(), null;
      case 10:
        return Do(t.type._context), null;
      case 22:
      case 23:
        return wi(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var ml = !1, Ue = !1, gf = typeof WeakSet == "function" ? WeakSet : Set, C = null;
  function Ln(e, t) {
    var n = e.ref;
    if (n !== null) if (typeof n == "function") try {
      n(null);
    } catch (r) {
      ve(e, t, r);
    }
    else n.current = null;
  }
  function ui(e, t, n) {
    try {
      n();
    } catch (r) {
      ve(e, t, r);
    }
  }
  var ra = !1;
  function wf(e, t) {
    if (wo = Dr, e = Ou(), co(e)) {
      if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
      else e: {
        n = (n = e.ownerDocument) && n.defaultView || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var l = r.anchorOffset, o = r.focusNode;
          r = r.focusOffset;
          try {
            n.nodeType, o.nodeType;
          } catch {
            n = null;
            break e;
          }
          var i = 0, u = -1, s = -1, m = 0, g = 0, w = e, v = null;
          t: for (; ; ) {
            for (var E; w !== n || l !== 0 && w.nodeType !== 3 || (u = i + l), w !== o || r !== 0 && w.nodeType !== 3 || (s = i + r), w.nodeType === 3 && (i += w.nodeValue.length), (E = w.firstChild) !== null; )
              v = w, w = E;
            for (; ; ) {
              if (w === e) break t;
              if (v === n && ++m === l && (u = i), v === o && ++g === r && (s = i), (E = w.nextSibling) !== null) break;
              w = v, v = w.parentNode;
            }
            w = E;
          }
          n = u === -1 || s === -1 ? null : { start: u, end: s };
        } else n = null;
      }
      n = n || { start: 0, end: 0 };
    } else n = null;
    for (xo = { focusedElem: e, selectionRange: n }, Dr = !1, C = t; C !== null; ) if (t = C, e = t.child, (t.subtreeFlags & 1028) !== 0 && e !== null) e.return = t, C = e;
    else for (; C !== null; ) {
      t = C;
      try {
        var N = t.alternate;
        if ((t.flags & 1024) !== 0) switch (t.tag) {
          case 0:
          case 11:
          case 15:
            break;
          case 1:
            if (N !== null) {
              var j = N.memoizedProps, we = N.memoizedState, f = t.stateNode, a = f.getSnapshotBeforeUpdate(t.elementType === t.type ? j : dt(t.type, j), we);
              f.__reactInternalSnapshotBeforeUpdate = a;
            }
            break;
          case 3:
            var p = t.stateNode.containerInfo;
            p.nodeType === 1 ? p.textContent = "" : p.nodeType === 9 && p.documentElement && p.removeChild(p.documentElement);
            break;
          case 5:
          case 6:
          case 4:
          case 17:
            break;
          default:
            throw Error(h(163));
        }
      } catch (k) {
        ve(t, t.return, k);
      }
      if (e = t.sibling, e !== null) {
        e.return = t.return, C = e;
        break;
      }
      C = t.return;
    }
    return N = ra, ra = !1, N;
  }
  function mr(e, t, n) {
    var r = t.updateQueue;
    if (r = r !== null ? r.lastEffect : null, r !== null) {
      var l = r = r.next;
      do {
        if ((l.tag & e) === e) {
          var o = l.destroy;
          l.destroy = void 0, o !== void 0 && ui(t, n, o);
        }
        l = l.next;
      } while (l !== r);
    }
  }
  function hl(e, t) {
    if (t = t.updateQueue, t = t !== null ? t.lastEffect : null, t !== null) {
      var n = t = t.next;
      do {
        if ((n.tag & e) === e) {
          var r = n.create;
          n.destroy = r();
        }
        n = n.next;
      } while (n !== t);
    }
  }
  function si(e) {
    var t = e.ref;
    if (t !== null) {
      var n = e.stateNode;
      switch (e.tag) {
        case 5:
          e = n;
          break;
        default:
          e = n;
      }
      typeof t == "function" ? t(e) : t.current = e;
    }
  }
  function la(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, la(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && (delete t[yt], delete t[rr], delete t[Co], delete t[ef], delete t[tf])), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  function oa(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 4;
  }
  function ia(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || oa(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function ai(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.nodeType === 8 ? n.parentNode.insertBefore(e, t) : n.insertBefore(e, t) : (n.nodeType === 8 ? (t = n.parentNode, t.insertBefore(e, n)) : (t = n, t.appendChild(e)), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = Kr));
    else if (r !== 4 && (e = e.child, e !== null)) for (ai(e, t, n), e = e.sibling; e !== null; ) ai(e, t, n), e = e.sibling;
  }
  function ci(e, t, n) {
    var r = e.tag;
    if (r === 5 || r === 6) e = e.stateNode, t ? n.insertBefore(e, t) : n.appendChild(e);
    else if (r !== 4 && (e = e.child, e !== null)) for (ci(e, t, n), e = e.sibling; e !== null; ) ci(e, t, n), e = e.sibling;
  }
  var Te = null, pt = !1;
  function Vt(e, t, n) {
    for (n = n.child; n !== null; ) ua(e, t, n), n = n.sibling;
  }
  function ua(e, t, n) {
    if (vt && typeof vt.onCommitFiberUnmount == "function") try {
      vt.onCommitFiberUnmount(Pr, n);
    } catch {
    }
    switch (n.tag) {
      case 5:
        Ue || Ln(n, t);
      case 6:
        var r = Te, l = pt;
        Te = null, Vt(e, t, n), Te = r, pt = l, Te !== null && (pt ? (e = Te, n = n.stateNode, e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n)) : Te.removeChild(n.stateNode));
        break;
      case 18:
        Te !== null && (pt ? (e = Te, n = n.stateNode, e.nodeType === 8 ? Eo(e.parentNode, n) : e.nodeType === 1 && Eo(e, n), Kn(e)) : Eo(Te, n.stateNode));
        break;
      case 4:
        r = Te, l = pt, Te = n.stateNode.containerInfo, pt = !0, Vt(e, t, n), Te = r, pt = l;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (!Ue && (r = n.updateQueue, r !== null && (r = r.lastEffect, r !== null))) {
          l = r = r.next;
          do {
            var o = l, i = o.destroy;
            o = o.tag, i !== void 0 && ((o & 2) !== 0 || (o & 4) !== 0) && ui(n, t, i), l = l.next;
          } while (l !== r);
        }
        Vt(e, t, n);
        break;
      case 1:
        if (!Ue && (Ln(n, t), r = n.stateNode, typeof r.componentWillUnmount == "function")) try {
          r.props = n.memoizedProps, r.state = n.memoizedState, r.componentWillUnmount();
        } catch (u) {
          ve(n, t, u);
        }
        Vt(e, t, n);
        break;
      case 21:
        Vt(e, t, n);
        break;
      case 22:
        n.mode & 1 ? (Ue = (r = Ue) || n.memoizedState !== null, Vt(e, t, n), Ue = r) : Vt(e, t, n);
        break;
      default:
        Vt(e, t, n);
    }
  }
  function sa(e) {
    var t = e.updateQueue;
    if (t !== null) {
      e.updateQueue = null;
      var n = e.stateNode;
      n === null && (n = e.stateNode = new gf()), t.forEach(function(r) {
        var l = Pf.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(l, l));
      });
    }
  }
  function mt(e, t) {
    var n = t.deletions;
    if (n !== null) for (var r = 0; r < n.length; r++) {
      var l = n[r];
      try {
        var o = e, i = t, u = i;
        e: for (; u !== null; ) {
          switch (u.tag) {
            case 5:
              Te = u.stateNode, pt = !1;
              break e;
            case 3:
              Te = u.stateNode.containerInfo, pt = !0;
              break e;
            case 4:
              Te = u.stateNode.containerInfo, pt = !0;
              break e;
          }
          u = u.return;
        }
        if (Te === null) throw Error(h(160));
        ua(o, i, l), Te = null, pt = !1;
        var s = l.alternate;
        s !== null && (s.return = null), l.return = null;
      } catch (m) {
        ve(l, t, m);
      }
    }
    if (t.subtreeFlags & 12854) for (t = t.child; t !== null; ) aa(t, e), t = t.sibling;
  }
  function aa(e, t) {
    var n = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (mt(t, e), xt(e), r & 4) {
          try {
            mr(3, e, e.return), hl(3, e);
          } catch (j) {
            ve(e, e.return, j);
          }
          try {
            mr(5, e, e.return);
          } catch (j) {
            ve(e, e.return, j);
          }
        }
        break;
      case 1:
        mt(t, e), xt(e), r & 512 && n !== null && Ln(n, n.return);
        break;
      case 5:
        if (mt(t, e), xt(e), r & 512 && n !== null && Ln(n, n.return), e.flags & 32) {
          var l = e.stateNode;
          try {
            On(l, "");
          } catch (j) {
            ve(e, e.return, j);
          }
        }
        if (r & 4 && (l = e.stateNode, l != null)) {
          var o = e.memoizedProps, i = n !== null ? n.memoizedProps : o, u = e.type, s = e.updateQueue;
          if (e.updateQueue = null, s !== null) try {
            u === "input" && o.type === "radio" && o.name != null && Ii(l, o), $l(u, i);
            var m = $l(u, o);
            for (i = 0; i < s.length; i += 2) {
              var g = s[i], w = s[i + 1];
              g === "style" ? Wi(l, w) : g === "dangerouslySetInnerHTML" ? Bi(l, w) : g === "children" ? On(l, w) : Se(l, g, w, m);
            }
            switch (u) {
              case "input":
                Ol(l, o);
                break;
              case "textarea":
                $i(l, o);
                break;
              case "select":
                var v = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!o.multiple;
                var E = o.value;
                E != null ? an(l, !!o.multiple, E, !1) : v !== !!o.multiple && (o.defaultValue != null ? an(
                  l,
                  !!o.multiple,
                  o.defaultValue,
                  !0
                ) : an(l, !!o.multiple, o.multiple ? [] : "", !1));
            }
            l[rr] = o;
          } catch (j) {
            ve(e, e.return, j);
          }
        }
        break;
      case 6:
        if (mt(t, e), xt(e), r & 4) {
          if (e.stateNode === null) throw Error(h(162));
          l = e.stateNode, o = e.memoizedProps;
          try {
            l.nodeValue = o;
          } catch (j) {
            ve(e, e.return, j);
          }
        }
        break;
      case 3:
        if (mt(t, e), xt(e), r & 4 && n !== null && n.memoizedState.isDehydrated) try {
          Kn(t.containerInfo);
        } catch (j) {
          ve(e, e.return, j);
        }
        break;
      case 4:
        mt(t, e), xt(e);
        break;
      case 13:
        mt(t, e), xt(e), l = e.child, l.flags & 8192 && (o = l.memoizedState !== null, l.stateNode.isHidden = o, !o || l.alternate !== null && l.alternate.memoizedState !== null || (pi = ge())), r & 4 && sa(e);
        break;
      case 22:
        if (g = n !== null && n.memoizedState !== null, e.mode & 1 ? (Ue = (m = Ue) || g, mt(t, e), Ue = m) : mt(t, e), xt(e), r & 8192) {
          if (m = e.memoizedState !== null, (e.stateNode.isHidden = m) && !g && (e.mode & 1) !== 0) for (C = e, g = e.child; g !== null; ) {
            for (w = C = g; C !== null; ) {
              switch (v = C, E = v.child, v.tag) {
                case 0:
                case 11:
                case 14:
                case 15:
                  mr(4, v, v.return);
                  break;
                case 1:
                  Ln(v, v.return);
                  var N = v.stateNode;
                  if (typeof N.componentWillUnmount == "function") {
                    r = v, n = v.return;
                    try {
                      t = r, N.props = t.memoizedProps, N.state = t.memoizedState, N.componentWillUnmount();
                    } catch (j) {
                      ve(r, n, j);
                    }
                  }
                  break;
                case 5:
                  Ln(v, v.return);
                  break;
                case 22:
                  if (v.memoizedState !== null) {
                    da(w);
                    continue;
                  }
              }
              E !== null ? (E.return = v, C = E) : da(w);
            }
            g = g.sibling;
          }
          e: for (g = null, w = e; ; ) {
            if (w.tag === 5) {
              if (g === null) {
                g = w;
                try {
                  l = w.stateNode, m ? (o = l.style, typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none") : (u = w.stateNode, s = w.memoizedProps.style, i = s != null && s.hasOwnProperty("display") ? s.display : null, u.style.display = Qi("display", i));
                } catch (j) {
                  ve(e, e.return, j);
                }
              }
            } else if (w.tag === 6) {
              if (g === null) try {
                w.stateNode.nodeValue = m ? "" : w.memoizedProps;
              } catch (j) {
                ve(e, e.return, j);
              }
            } else if ((w.tag !== 22 && w.tag !== 23 || w.memoizedState === null || w === e) && w.child !== null) {
              w.child.return = w, w = w.child;
              continue;
            }
            if (w === e) break e;
            for (; w.sibling === null; ) {
              if (w.return === null || w.return === e) break e;
              g === w && (g = null), w = w.return;
            }
            g === w && (g = null), w.sibling.return = w.return, w = w.sibling;
          }
        }
        break;
      case 19:
        mt(t, e), xt(e), r & 4 && sa(e);
        break;
      case 21:
        break;
      default:
        mt(
          t,
          e
        ), xt(e);
    }
  }
  function xt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        e: {
          for (var n = e.return; n !== null; ) {
            if (oa(n)) {
              var r = n;
              break e;
            }
            n = n.return;
          }
          throw Error(h(160));
        }
        switch (r.tag) {
          case 5:
            var l = r.stateNode;
            r.flags & 32 && (On(l, ""), r.flags &= -33);
            var o = ia(e);
            ci(e, o, l);
            break;
          case 3:
          case 4:
            var i = r.stateNode.containerInfo, u = ia(e);
            ai(e, u, i);
            break;
          default:
            throw Error(h(161));
        }
      } catch (s) {
        ve(e, e.return, s);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function xf(e, t, n) {
    C = e, ca(e);
  }
  function ca(e, t, n) {
    for (var r = (e.mode & 1) !== 0; C !== null; ) {
      var l = C, o = l.child;
      if (l.tag === 22 && r) {
        var i = l.memoizedState !== null || ml;
        if (!i) {
          var u = l.alternate, s = u !== null && u.memoizedState !== null || Ue;
          u = ml;
          var m = Ue;
          if (ml = i, (Ue = s) && !m) for (C = l; C !== null; ) i = C, s = i.child, i.tag === 22 && i.memoizedState !== null ? pa(l) : s !== null ? (s.return = i, C = s) : pa(l);
          for (; o !== null; ) C = o, ca(o), o = o.sibling;
          C = l, ml = u, Ue = m;
        }
        fa(e);
      } else (l.subtreeFlags & 8772) !== 0 && o !== null ? (o.return = l, C = o) : fa(e);
    }
  }
  function fa(e) {
    for (; C !== null; ) {
      var t = C;
      if ((t.flags & 8772) !== 0) {
        var n = t.alternate;
        try {
          if ((t.flags & 8772) !== 0) switch (t.tag) {
            case 0:
            case 11:
            case 15:
              Ue || hl(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !Ue) if (n === null) r.componentDidMount();
              else {
                var l = t.elementType === t.type ? n.memoizedProps : dt(t.type, n.memoizedProps);
                r.componentDidUpdate(l, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
              }
              var o = t.updateQueue;
              o !== null && ds(t, o, r);
              break;
            case 3:
              var i = t.updateQueue;
              if (i !== null) {
                if (n = null, t.child !== null) switch (t.child.tag) {
                  case 5:
                    n = t.child.stateNode;
                    break;
                  case 1:
                    n = t.child.stateNode;
                }
                ds(t, i, n);
              }
              break;
            case 5:
              var u = t.stateNode;
              if (n === null && t.flags & 4) {
                n = u;
                var s = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    s.autoFocus && n.focus();
                    break;
                  case "img":
                    s.src && (n.src = s.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var m = t.alternate;
                if (m !== null) {
                  var g = m.memoizedState;
                  if (g !== null) {
                    var w = g.dehydrated;
                    w !== null && Kn(w);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(h(163));
          }
          Ue || t.flags & 512 && si(t);
        } catch (v) {
          ve(t, t.return, v);
        }
      }
      if (t === e) {
        C = null;
        break;
      }
      if (n = t.sibling, n !== null) {
        n.return = t.return, C = n;
        break;
      }
      C = t.return;
    }
  }
  function da(e) {
    for (; C !== null; ) {
      var t = C;
      if (t === e) {
        C = null;
        break;
      }
      var n = t.sibling;
      if (n !== null) {
        n.return = t.return, C = n;
        break;
      }
      C = t.return;
    }
  }
  function pa(e) {
    for (; C !== null; ) {
      var t = C;
      try {
        switch (t.tag) {
          case 0:
          case 11:
          case 15:
            var n = t.return;
            try {
              hl(4, t);
            } catch (s) {
              ve(t, n, s);
            }
            break;
          case 1:
            var r = t.stateNode;
            if (typeof r.componentDidMount == "function") {
              var l = t.return;
              try {
                r.componentDidMount();
              } catch (s) {
                ve(t, l, s);
              }
            }
            var o = t.return;
            try {
              si(t);
            } catch (s) {
              ve(t, o, s);
            }
            break;
          case 5:
            var i = t.return;
            try {
              si(t);
            } catch (s) {
              ve(t, i, s);
            }
        }
      } catch (s) {
        ve(t, t.return, s);
      }
      if (t === e) {
        C = null;
        break;
      }
      var u = t.sibling;
      if (u !== null) {
        u.return = t.return, C = u;
        break;
      }
      C = t.return;
    }
  }
  var kf = Math.ceil, vl = de.ReactCurrentDispatcher, fi = de.ReactCurrentOwner, ut = de.ReactCurrentBatchConfig, X = 0, ze = null, Ce = null, Re = 0, nt = 0, Tn = It(0), je = 0, hr = null, rn = 0, yl = 0, di = 0, vr = null, Ye = null, pi = 0, Rn = 1 / 0, zt = null, gl = !1, mi = null, Bt = null, wl = !1, Qt = null, xl = 0, yr = 0, hi = null, kl = -1, Sl = 0;
  function Ve() {
    return (X & 6) !== 0 ? ge() : kl !== -1 ? kl : kl = ge();
  }
  function Wt(e) {
    return (e.mode & 1) === 0 ? 1 : (X & 2) !== 0 && Re !== 0 ? Re & -Re : rf.transition !== null ? (Sl === 0 && (Sl = iu()), Sl) : (e = b, e !== 0 || (e = window.event, e = e === void 0 ? 16 : hu(e.type)), e);
  }
  function ht(e, t, n, r) {
    if (50 < yr) throw yr = 0, hi = null, Error(h(185));
    Hn(e, n, r), ((X & 2) === 0 || e !== ze) && (e === ze && ((X & 2) === 0 && (yl |= n), je === 4 && Kt(e, Re)), Ge(e, r), n === 1 && X === 0 && (t.mode & 1) === 0 && (Rn = ge() + 500, Zr && At()));
  }
  function Ge(e, t) {
    var n = e.callbackNode;
    rc(e, t);
    var r = Tr(e, e === ze ? Re : 0);
    if (r === 0) n !== null && ru(n), e.callbackNode = null, e.callbackPriority = 0;
    else if (t = r & -r, e.callbackPriority !== t) {
      if (n != null && ru(n), t === 1) e.tag === 0 ? nf(ha.bind(null, e)) : es(ha.bind(null, e)), qc(function() {
        (X & 6) === 0 && At();
      }), n = null;
      else {
        switch (uu(r)) {
          case 1:
            n = Xl;
            break;
          case 4:
            n = lu;
            break;
          case 16:
            n = jr;
            break;
          case 536870912:
            n = ou;
            break;
          default:
            n = jr;
        }
        n = Ea(n, ma.bind(null, e));
      }
      e.callbackPriority = t, e.callbackNode = n;
    }
  }
  function ma(e, t) {
    if (kl = -1, Sl = 0, (X & 6) !== 0) throw Error(h(327));
    var n = e.callbackNode;
    if (Mn() && e.callbackNode !== n) return null;
    var r = Tr(e, e === ze ? Re : 0);
    if (r === 0) return null;
    if ((r & 30) !== 0 || (r & e.expiredLanes) !== 0 || t) t = El(e, r);
    else {
      t = r;
      var l = X;
      X |= 2;
      var o = ya();
      (ze !== e || Re !== t) && (zt = null, Rn = ge() + 500, on(e, t));
      do
        try {
          Cf();
          break;
        } catch (u) {
          va(e, u);
        }
      while (!0);
      Mo(), vl.current = o, X = l, Ce !== null ? t = 0 : (ze = null, Re = 0, t = je);
    }
    if (t !== 0) {
      if (t === 2 && (l = Yl(e), l !== 0 && (r = l, t = vi(e, l))), t === 1) throw n = hr, on(e, 0), Kt(e, r), Ge(e, ge()), n;
      if (t === 6) Kt(e, r);
      else {
        if (l = e.current.alternate, (r & 30) === 0 && !Sf(l) && (t = El(e, r), t === 2 && (o = Yl(e), o !== 0 && (r = o, t = vi(e, o))), t === 1)) throw n = hr, on(e, 0), Kt(e, r), Ge(e, ge()), n;
        switch (e.finishedWork = l, e.finishedLanes = r, t) {
          case 0:
          case 1:
            throw Error(h(345));
          case 2:
            un(e, Ye, zt);
            break;
          case 3:
            if (Kt(e, r), (r & 130023424) === r && (t = pi + 500 - ge(), 10 < t)) {
              if (Tr(e, 0) !== 0) break;
              if (l = e.suspendedLanes, (l & r) !== r) {
                Ve(), e.pingedLanes |= e.suspendedLanes & l;
                break;
              }
              e.timeoutHandle = So(un.bind(null, e, Ye, zt), t);
              break;
            }
            un(e, Ye, zt);
            break;
          case 4:
            if (Kt(e, r), (r & 4194240) === r) break;
            for (t = e.eventTimes, l = -1; 0 < r; ) {
              var i = 31 - at(r);
              o = 1 << i, i = t[i], i > l && (l = i), r &= ~o;
            }
            if (r = l, r = ge() - r, r = (120 > r ? 120 : 480 > r ? 480 : 1080 > r ? 1080 : 1920 > r ? 1920 : 3e3 > r ? 3e3 : 4320 > r ? 4320 : 1960 * kf(r / 1960)) - r, 10 < r) {
              e.timeoutHandle = So(un.bind(null, e, Ye, zt), r);
              break;
            }
            un(e, Ye, zt);
            break;
          case 5:
            un(e, Ye, zt);
            break;
          default:
            throw Error(h(329));
        }
      }
    }
    return Ge(e, ge()), e.callbackNode === n ? ma.bind(null, e) : null;
  }
  function vi(e, t) {
    var n = vr;
    return e.current.memoizedState.isDehydrated && (on(e, t).flags |= 256), e = El(e, t), e !== 2 && (t = Ye, Ye = n, t !== null && yi(t)), e;
  }
  function yi(e) {
    Ye === null ? Ye = e : Ye.push.apply(Ye, e);
  }
  function Sf(e) {
    for (var t = e; ; ) {
      if (t.flags & 16384) {
        var n = t.updateQueue;
        if (n !== null && (n = n.stores, n !== null)) for (var r = 0; r < n.length; r++) {
          var l = n[r], o = l.getSnapshot;
          l = l.value;
          try {
            if (!ct(o(), l)) return !1;
          } catch {
            return !1;
          }
        }
      }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null) n.return = t, t = n;
      else {
        if (t === e) break;
        for (; t.sibling === null; ) {
          if (t.return === null || t.return === e) return !0;
          t = t.return;
        }
        t.sibling.return = t.return, t = t.sibling;
      }
    }
    return !0;
  }
  function Kt(e, t) {
    for (t &= ~di, t &= ~yl, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes; 0 < t; ) {
      var n = 31 - at(t), r = 1 << n;
      e[n] = -1, t &= ~r;
    }
  }
  function ha(e) {
    if ((X & 6) !== 0) throw Error(h(327));
    Mn();
    var t = Tr(e, 0);
    if ((t & 1) === 0) return Ge(e, ge()), null;
    var n = El(e, t);
    if (e.tag !== 0 && n === 2) {
      var r = Yl(e);
      r !== 0 && (t = r, n = vi(e, r));
    }
    if (n === 1) throw n = hr, on(e, 0), Kt(e, t), Ge(e, ge()), n;
    if (n === 6) throw Error(h(345));
    return e.finishedWork = e.current.alternate, e.finishedLanes = t, un(e, Ye, zt), Ge(e, ge()), null;
  }
  function gi(e, t) {
    var n = X;
    X |= 1;
    try {
      return e(t);
    } finally {
      X = n, X === 0 && (Rn = ge() + 500, Zr && At());
    }
  }
  function ln(e) {
    Qt !== null && Qt.tag === 0 && (X & 6) === 0 && Mn();
    var t = X;
    X |= 1;
    var n = ut.transition, r = b;
    try {
      if (ut.transition = null, b = 1, e) return e();
    } finally {
      b = r, ut.transition = n, X = t, (X & 6) === 0 && At();
    }
  }
  function wi() {
    nt = Tn.current, oe(Tn);
  }
  function on(e, t) {
    e.finishedWork = null, e.finishedLanes = 0;
    var n = e.timeoutHandle;
    if (n !== -1 && (e.timeoutHandle = -1, Jc(n)), Ce !== null) for (n = Ce.return; n !== null; ) {
      var r = n;
      switch (Po(r), r.tag) {
        case 1:
          r = r.type.childContextTypes, r != null && Yr();
          break;
        case 3:
          Pn(), oe(We), oe(Oe), Ho();
          break;
        case 5:
          Ao(r);
          break;
        case 4:
          Pn();
          break;
        case 13:
          oe(pe);
          break;
        case 19:
          oe(pe);
          break;
        case 10:
          Do(r.type._context);
          break;
        case 22:
        case 23:
          wi();
      }
      n = n.return;
    }
    if (ze = e, Ce = e = Xt(e.current, null), Re = nt = t, je = 0, hr = null, di = yl = rn = 0, Ye = vr = null, en !== null) {
      for (t = 0; t < en.length; t++) if (n = en[t], r = n.interleaved, r !== null) {
        n.interleaved = null;
        var l = r.next, o = n.pending;
        if (o !== null) {
          var i = o.next;
          o.next = l, r.next = i;
        }
        n.pending = r;
      }
      en = null;
    }
    return e;
  }
  function va(e, t) {
    do {
      var n = Ce;
      try {
        if (Mo(), il.current = cl, ul) {
          for (var r = me.memoizedState; r !== null; ) {
            var l = r.queue;
            l !== null && (l.pending = null), r = r.next;
          }
          ul = !1;
        }
        if (nn = 0, Pe = Ne = me = null, ar = !1, cr = 0, fi.current = null, n === null || n.return === null) {
          je = 1, hr = t, Ce = null;
          break;
        }
        e: {
          var o = e, i = n.return, u = n, s = t;
          if (t = Re, u.flags |= 32768, s !== null && typeof s == "object" && typeof s.then == "function") {
            var m = s, g = u, w = g.tag;
            if ((g.mode & 1) === 0 && (w === 0 || w === 11 || w === 15)) {
              var v = g.alternate;
              v ? (g.updateQueue = v.updateQueue, g.memoizedState = v.memoizedState, g.lanes = v.lanes) : (g.updateQueue = null, g.memoizedState = null);
            }
            var E = Hs(i);
            if (E !== null) {
              E.flags &= -257, Vs(E, i, u, o, t), E.mode & 1 && $s(o, m, t), t = E, s = m;
              var N = t.updateQueue;
              if (N === null) {
                var j = /* @__PURE__ */ new Set();
                j.add(s), t.updateQueue = j;
              } else N.add(s);
              break e;
            } else {
              if ((t & 1) === 0) {
                $s(o, m, t), xi();
                break e;
              }
              s = Error(h(426));
            }
          } else if (ce && u.mode & 1) {
            var we = Hs(i);
            if (we !== null) {
              (we.flags & 65536) === 0 && (we.flags |= 256), Vs(we, i, u, o, t), To(zn(s, u));
              break e;
            }
          }
          o = s = zn(s, u), je !== 4 && (je = 2), vr === null ? vr = [o] : vr.push(o), o = i;
          do {
            switch (o.tag) {
              case 3:
                o.flags |= 65536, t &= -t, o.lanes |= t;
                var f = Us(o, s, t);
                fs(o, f);
                break e;
              case 1:
                u = s;
                var a = o.type, p = o.stateNode;
                if ((o.flags & 128) === 0 && (typeof a.getDerivedStateFromError == "function" || p !== null && typeof p.componentDidCatch == "function" && (Bt === null || !Bt.has(p)))) {
                  o.flags |= 65536, t &= -t, o.lanes |= t;
                  var k = As(o, u, t);
                  fs(o, k);
                  break e;
                }
            }
            o = o.return;
          } while (o !== null);
        }
        wa(n);
      } catch (P) {
        t = P, Ce === n && n !== null && (Ce = n = n.return);
        continue;
      }
      break;
    } while (!0);
  }
  function ya() {
    var e = vl.current;
    return vl.current = cl, e === null ? cl : e;
  }
  function xi() {
    (je === 0 || je === 3 || je === 2) && (je = 4), ze === null || (rn & 268435455) === 0 && (yl & 268435455) === 0 || Kt(ze, Re);
  }
  function El(e, t) {
    var n = X;
    X |= 2;
    var r = ya();
    (ze !== e || Re !== t) && (zt = null, on(e, t));
    do
      try {
        Ef();
        break;
      } catch (l) {
        va(e, l);
      }
    while (!0);
    if (Mo(), X = n, vl.current = r, Ce !== null) throw Error(h(261));
    return ze = null, Re = 0, je;
  }
  function Ef() {
    for (; Ce !== null; ) ga(Ce);
  }
  function Cf() {
    for (; Ce !== null && !Ya(); ) ga(Ce);
  }
  function ga(e) {
    var t = Sa(e.alternate, e, nt);
    e.memoizedProps = e.pendingProps, t === null ? wa(e) : Ce = t, fi.current = null;
  }
  function wa(e) {
    var t = e;
    do {
      var n = t.alternate;
      if (e = t.return, (t.flags & 32768) === 0) {
        if (n = vf(n, t, nt), n !== null) {
          Ce = n;
          return;
        }
      } else {
        if (n = yf(n, t), n !== null) {
          n.flags &= 32767, Ce = n;
          return;
        }
        if (e !== null) e.flags |= 32768, e.subtreeFlags = 0, e.deletions = null;
        else {
          je = 6, Ce = null;
          return;
        }
      }
      if (t = t.sibling, t !== null) {
        Ce = t;
        return;
      }
      Ce = t = e;
    } while (t !== null);
    je === 0 && (je = 5);
  }
  function un(e, t, n) {
    var r = b, l = ut.transition;
    try {
      ut.transition = null, b = 1, _f(e, t, n, r);
    } finally {
      ut.transition = l, b = r;
    }
    return null;
  }
  function _f(e, t, n, r) {
    do
      Mn();
    while (Qt !== null);
    if ((X & 6) !== 0) throw Error(h(327));
    n = e.finishedWork;
    var l = e.finishedLanes;
    if (n === null) return null;
    if (e.finishedWork = null, e.finishedLanes = 0, n === e.current) throw Error(h(177));
    e.callbackNode = null, e.callbackPriority = 0;
    var o = n.lanes | n.childLanes;
    if (lc(e, o), e === ze && (Ce = ze = null, Re = 0), (n.subtreeFlags & 2064) === 0 && (n.flags & 2064) === 0 || wl || (wl = !0, Ea(jr, function() {
      return Mn(), null;
    })), o = (n.flags & 15990) !== 0, (n.subtreeFlags & 15990) !== 0 || o) {
      o = ut.transition, ut.transition = null;
      var i = b;
      b = 1;
      var u = X;
      X |= 4, fi.current = null, wf(e, n), aa(n, e), Qc(xo), Dr = !!wo, xo = wo = null, e.current = n, xf(n), Ga(), X = u, b = i, ut.transition = o;
    } else e.current = n;
    if (wl && (wl = !1, Qt = e, xl = l), o = e.pendingLanes, o === 0 && (Bt = null), qa(n.stateNode), Ge(e, ge()), t !== null) for (r = e.onRecoverableError, n = 0; n < t.length; n++) l = t[n], r(l.value, { componentStack: l.stack, digest: l.digest });
    if (gl) throw gl = !1, e = mi, mi = null, e;
    return (xl & 1) !== 0 && e.tag !== 0 && Mn(), o = e.pendingLanes, (o & 1) !== 0 ? e === hi ? yr++ : (yr = 0, hi = e) : yr = 0, At(), null;
  }
  function Mn() {
    if (Qt !== null) {
      var e = uu(xl), t = ut.transition, n = b;
      try {
        if (ut.transition = null, b = 16 > e ? 16 : e, Qt === null) var r = !1;
        else {
          if (e = Qt, Qt = null, xl = 0, (X & 6) !== 0) throw Error(h(331));
          var l = X;
          for (X |= 4, C = e.current; C !== null; ) {
            var o = C, i = o.child;
            if ((C.flags & 16) !== 0) {
              var u = o.deletions;
              if (u !== null) {
                for (var s = 0; s < u.length; s++) {
                  var m = u[s];
                  for (C = m; C !== null; ) {
                    var g = C;
                    switch (g.tag) {
                      case 0:
                      case 11:
                      case 15:
                        mr(8, g, o);
                    }
                    var w = g.child;
                    if (w !== null) w.return = g, C = w;
                    else for (; C !== null; ) {
                      g = C;
                      var v = g.sibling, E = g.return;
                      if (la(g), g === m) {
                        C = null;
                        break;
                      }
                      if (v !== null) {
                        v.return = E, C = v;
                        break;
                      }
                      C = E;
                    }
                  }
                }
                var N = o.alternate;
                if (N !== null) {
                  var j = N.child;
                  if (j !== null) {
                    N.child = null;
                    do {
                      var we = j.sibling;
                      j.sibling = null, j = we;
                    } while (j !== null);
                  }
                }
                C = o;
              }
            }
            if ((o.subtreeFlags & 2064) !== 0 && i !== null) i.return = o, C = i;
            else e: for (; C !== null; ) {
              if (o = C, (o.flags & 2048) !== 0) switch (o.tag) {
                case 0:
                case 11:
                case 15:
                  mr(9, o, o.return);
              }
              var f = o.sibling;
              if (f !== null) {
                f.return = o.return, C = f;
                break e;
              }
              C = o.return;
            }
          }
          var a = e.current;
          for (C = a; C !== null; ) {
            i = C;
            var p = i.child;
            if ((i.subtreeFlags & 2064) !== 0 && p !== null) p.return = i, C = p;
            else e: for (i = a; C !== null; ) {
              if (u = C, (u.flags & 2048) !== 0) try {
                switch (u.tag) {
                  case 0:
                  case 11:
                  case 15:
                    hl(9, u);
                }
              } catch (P) {
                ve(u, u.return, P);
              }
              if (u === i) {
                C = null;
                break e;
              }
              var k = u.sibling;
              if (k !== null) {
                k.return = u.return, C = k;
                break e;
              }
              C = u.return;
            }
          }
          if (X = l, At(), vt && typeof vt.onPostCommitFiberRoot == "function") try {
            vt.onPostCommitFiberRoot(Pr, e);
          } catch {
          }
          r = !0;
        }
        return r;
      } finally {
        b = n, ut.transition = t;
      }
    }
    return !1;
  }
  function xa(e, t, n) {
    t = zn(n, t), t = Us(e, t, 1), e = Ht(e, t, 1), t = Ve(), e !== null && (Hn(e, 1, t), Ge(e, t));
  }
  function ve(e, t, n) {
    if (e.tag === 3) xa(e, e, n);
    else for (; t !== null; ) {
      if (t.tag === 3) {
        xa(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (typeof t.type.getDerivedStateFromError == "function" || typeof r.componentDidCatch == "function" && (Bt === null || !Bt.has(r))) {
          e = zn(n, e), e = As(t, e, 1), t = Ht(t, e, 1), e = Ve(), t !== null && (Hn(t, 1, e), Ge(t, e));
          break;
        }
      }
      t = t.return;
    }
  }
  function Nf(e, t, n) {
    var r = e.pingCache;
    r !== null && r.delete(t), t = Ve(), e.pingedLanes |= e.suspendedLanes & n, ze === e && (Re & n) === n && (je === 4 || je === 3 && (Re & 130023424) === Re && 500 > ge() - pi ? on(e, 0) : di |= n), Ge(e, t);
  }
  function ka(e, t) {
    t === 0 && ((e.mode & 1) === 0 ? t = 1 : (t = Lr, Lr <<= 1, (Lr & 130023424) === 0 && (Lr = 4194304)));
    var n = Ve();
    e = Nt(e, t), e !== null && (Hn(e, t, n), Ge(e, n));
  }
  function jf(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), ka(e, n);
  }
  function Pf(e, t) {
    var n = 0;
    switch (e.tag) {
      case 13:
        var r = e.stateNode, l = e.memoizedState;
        l !== null && (n = l.retryLane);
        break;
      case 19:
        r = e.stateNode;
        break;
      default:
        throw Error(h(314));
    }
    r !== null && r.delete(t), ka(e, n);
  }
  var Sa;
  Sa = function(e, t, n) {
    if (e !== null) if (e.memoizedProps !== t.pendingProps || We.current) Xe = !0;
    else {
      if ((e.lanes & n) === 0 && (t.flags & 128) === 0) return Xe = !1, hf(e, t, n);
      Xe = (e.flags & 131072) !== 0;
    }
    else Xe = !1, ce && (t.flags & 1048576) !== 0 && ts(t, qr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 2:
        var r = t.type;
        pl(e, t), e = t.pendingProps;
        var l = kn(t, Oe.current);
        jn(t, n), l = Qo(null, t, r, e, l, n);
        var o = Wo();
        return t.flags |= 1, typeof l == "object" && l !== null && typeof l.render == "function" && l.$$typeof === void 0 ? (t.tag = 1, t.memoizedState = null, t.updateQueue = null, Ke(r) ? (o = !0, Gr(t)) : o = !1, t.memoizedState = l.state !== null && l.state !== void 0 ? l.state : null, Io(t), l.updater = fl, t.stateNode = l, l._reactInternals = t, Jo(t, r, e, n), t = ti(null, t, r, !0, o, n)) : (t.tag = 0, ce && o && jo(t), He(null, t, l, n), t = t.child), t;
      case 16:
        r = t.elementType;
        e: {
          switch (pl(e, t), e = t.pendingProps, l = r._init, r = l(r._payload), t.type = r, l = t.tag = Lf(r), e = dt(r, e), l) {
            case 0:
              t = ei(null, t, r, e, n);
              break e;
            case 1:
              t = Ys(null, t, r, e, n);
              break e;
            case 11:
              t = Bs(null, t, r, e, n);
              break e;
            case 14:
              t = Qs(null, t, r, dt(r.type, e), n);
              break e;
          }
          throw Error(h(
            306,
            r,
            ""
          ));
        }
        return t;
      case 0:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : dt(r, l), ei(e, t, r, l, n);
      case 1:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : dt(r, l), Ys(e, t, r, l, n);
      case 3:
        e: {
          if (Gs(t), e === null) throw Error(h(387));
          r = t.pendingProps, o = t.memoizedState, l = o.element, cs(e, t), ll(t, r, null, n);
          var i = t.memoizedState;
          if (r = i.element, o.isDehydrated) if (o = { element: r, isDehydrated: !1, cache: i.cache, pendingSuspenseBoundaries: i.pendingSuspenseBoundaries, transitions: i.transitions }, t.updateQueue.baseState = o, t.memoizedState = o, t.flags & 256) {
            l = zn(Error(h(423)), t), t = Zs(e, t, r, n, l);
            break e;
          } else if (r !== l) {
            l = zn(Error(h(424)), t), t = Zs(e, t, r, n, l);
            break e;
          } else for (tt = Ft(t.stateNode.containerInfo.firstChild), et = t, ce = !0, ft = null, n = ss(t, null, r, n), t.child = n; n; ) n.flags = n.flags & -3 | 4096, n = n.sibling;
          else {
            if (Cn(), r === l) {
              t = Pt(e, t, n);
              break e;
            }
            He(e, t, r, n);
          }
          t = t.child;
        }
        return t;
      case 5:
        return ps(t), e === null && Lo(t), r = t.type, l = t.pendingProps, o = e !== null ? e.memoizedProps : null, i = l.children, ko(r, l) ? i = null : o !== null && ko(r, o) && (t.flags |= 32), Xs(e, t), He(e, t, i, n), t.child;
      case 6:
        return e === null && Lo(t), null;
      case 13:
        return Js(e, t, n);
      case 4:
        return Uo(t, t.stateNode.containerInfo), r = t.pendingProps, e === null ? t.child = _n(t, null, r, n) : He(e, t, r, n), t.child;
      case 11:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : dt(r, l), Bs(e, t, r, l, n);
      case 7:
        return He(e, t, t.pendingProps, n), t.child;
      case 8:
        return He(e, t, t.pendingProps.children, n), t.child;
      case 12:
        return He(e, t, t.pendingProps.children, n), t.child;
      case 10:
        e: {
          if (r = t.type._context, l = t.pendingProps, o = t.memoizedProps, i = l.value, ne(tl, r._currentValue), r._currentValue = i, o !== null) if (ct(o.value, i)) {
            if (o.children === l.children && !We.current) {
              t = Pt(e, t, n);
              break e;
            }
          } else for (o = t.child, o !== null && (o.return = t); o !== null; ) {
            var u = o.dependencies;
            if (u !== null) {
              i = o.child;
              for (var s = u.firstContext; s !== null; ) {
                if (s.context === r) {
                  if (o.tag === 1) {
                    s = jt(-1, n & -n), s.tag = 2;
                    var m = o.updateQueue;
                    if (m !== null) {
                      m = m.shared;
                      var g = m.pending;
                      g === null ? s.next = s : (s.next = g.next, g.next = s), m.pending = s;
                    }
                  }
                  o.lanes |= n, s = o.alternate, s !== null && (s.lanes |= n), Oo(
                    o.return,
                    n,
                    t
                  ), u.lanes |= n;
                  break;
                }
                s = s.next;
              }
            } else if (o.tag === 10) i = o.type === t.type ? null : o.child;
            else if (o.tag === 18) {
              if (i = o.return, i === null) throw Error(h(341));
              i.lanes |= n, u = i.alternate, u !== null && (u.lanes |= n), Oo(i, n, t), i = o.sibling;
            } else i = o.child;
            if (i !== null) i.return = o;
            else for (i = o; i !== null; ) {
              if (i === t) {
                i = null;
                break;
              }
              if (o = i.sibling, o !== null) {
                o.return = i.return, i = o;
                break;
              }
              i = i.return;
            }
            o = i;
          }
          He(e, t, l.children, n), t = t.child;
        }
        return t;
      case 9:
        return l = t.type, r = t.pendingProps.children, jn(t, n), l = ot(l), r = r(l), t.flags |= 1, He(e, t, r, n), t.child;
      case 14:
        return r = t.type, l = dt(r, t.pendingProps), l = dt(r.type, l), Qs(e, t, r, l, n);
      case 15:
        return Ws(e, t, t.type, t.pendingProps, n);
      case 17:
        return r = t.type, l = t.pendingProps, l = t.elementType === r ? l : dt(r, l), pl(e, t), t.tag = 1, Ke(r) ? (e = !0, Gr(t)) : e = !1, jn(t, n), Fs(t, r, l), Jo(t, r, l, n), ti(null, t, r, !0, e, n);
      case 19:
        return bs(e, t, n);
      case 22:
        return Ks(e, t, n);
    }
    throw Error(h(156, t.tag));
  };
  function Ea(e, t) {
    return nu(e, t);
  }
  function zf(e, t, n, r) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function st(e, t, n, r) {
    return new zf(e, t, n, r);
  }
  function ki(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Lf(e) {
    if (typeof e == "function") return ki(e) ? 1 : 0;
    if (e != null) {
      if (e = e.$$typeof, e === H) return 11;
      if (e === De) return 14;
    }
    return 2;
  }
  function Xt(e, t) {
    var n = e.alternate;
    return n === null ? (n = st(e.tag, t, e.key, e.mode), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 14680064, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n;
  }
  function Cl(e, t, n, r, l, o) {
    var i = 2;
    if (r = e, typeof e == "function") ki(e) && (i = 1);
    else if (typeof e == "string") i = 5;
    else e: switch (e) {
      case _e:
        return sn(n.children, l, o, t);
      case ye:
        i = 8, l |= 8;
        break;
      case D:
        return e = st(12, n, t, l | 2), e.elementType = D, e.lanes = o, e;
      case re:
        return e = st(13, n, t, l), e.elementType = re, e.lanes = o, e;
      case $e:
        return e = st(19, n, t, l), e.elementType = $e, e.lanes = o, e;
      case he:
        return _l(n, l, o, t);
      default:
        if (typeof e == "object" && e !== null) switch (e.$$typeof) {
          case se:
            i = 10;
            break e;
          case Me:
            i = 9;
            break e;
          case H:
            i = 11;
            break e;
          case De:
            i = 14;
            break e;
          case Qe:
            i = 16, r = null;
            break e;
        }
        throw Error(h(130, e == null ? e : typeof e, ""));
    }
    return t = st(i, n, t, l), t.elementType = e, t.type = r, t.lanes = o, t;
  }
  function sn(e, t, n, r) {
    return e = st(7, e, r, t), e.lanes = n, e;
  }
  function _l(e, t, n, r) {
    return e = st(22, e, r, t), e.elementType = he, e.lanes = n, e.stateNode = { isHidden: !1 }, e;
  }
  function Si(e, t, n) {
    return e = st(6, e, null, t), e.lanes = n, e;
  }
  function Ei(e, t, n) {
    return t = st(4, e.children !== null ? e.children : [], e.key, t), t.lanes = n, t.stateNode = { containerInfo: e.containerInfo, pendingChildren: null, implementation: e.implementation }, t;
  }
  function Tf(e, t, n, r, l) {
    this.tag = t, this.containerInfo = e, this.finishedWork = this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.pendingContext = this.context = null, this.callbackPriority = 0, this.eventTimes = Gl(0), this.expirationTimes = Gl(-1), this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Gl(0), this.identifierPrefix = r, this.onRecoverableError = l, this.mutableSourceEagerHydrationData = null;
  }
  function Ci(e, t, n, r, l, o, i, u, s) {
    return e = new Tf(e, t, n, u, s), t === 1 ? (t = 1, o === !0 && (t |= 8)) : t = 0, o = st(3, null, null, t), e.current = o, o.stateNode = e, o.memoizedState = { element: r, isDehydrated: n, cache: null, transitions: null, pendingSuspenseBoundaries: null }, Io(o), e;
  }
  function Rf(e, t, n) {
    var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return { $$typeof: Ee, key: r == null ? null : "" + r, children: e, containerInfo: t, implementation: n };
  }
  function Ca(e) {
    if (!e) return Ut;
    e = e._reactInternals;
    e: {
      if (Gt(e) !== e || e.tag !== 1) throw Error(h(170));
      var t = e;
      do {
        switch (t.tag) {
          case 3:
            t = t.stateNode.context;
            break e;
          case 1:
            if (Ke(t.type)) {
              t = t.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        t = t.return;
      } while (t !== null);
      throw Error(h(171));
    }
    if (e.tag === 1) {
      var n = e.type;
      if (Ke(n)) return qu(e, n, t);
    }
    return t;
  }
  function _a(e, t, n, r, l, o, i, u, s) {
    return e = Ci(n, r, !0, e, l, o, i, u, s), e.context = Ca(null), n = e.current, r = Ve(), l = Wt(n), o = jt(r, l), o.callback = t ?? null, Ht(n, o, l), e.current.lanes = l, Hn(e, l, r), Ge(e, r), e;
  }
  function Nl(e, t, n, r) {
    var l = t.current, o = Ve(), i = Wt(l);
    return n = Ca(n), t.context === null ? t.context = n : t.pendingContext = n, t = jt(o, i), t.payload = { element: e }, r = r === void 0 ? null : r, r !== null && (t.callback = r), e = Ht(l, t, i), e !== null && (ht(e, l, i, o), rl(e, l, i)), i;
  }
  function jl(e) {
    if (e = e.current, !e.child) return null;
    switch (e.child.tag) {
      case 5:
        return e.child.stateNode;
      default:
        return e.child.stateNode;
    }
  }
  function Na(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function _i(e, t) {
    Na(e, t), (e = e.alternate) && Na(e, t);
  }
  function Mf() {
    return null;
  }
  var ja = typeof reportError == "function" ? reportError : function(e) {
    console.error(e);
  };
  function Ni(e) {
    this._internalRoot = e;
  }
  Pl.prototype.render = Ni.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(h(409));
    Nl(e, t, null, null);
  }, Pl.prototype.unmount = Ni.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      ln(function() {
        Nl(null, e, null, null);
      }), t[St] = null;
    }
  };
  function Pl(e) {
    this._internalRoot = e;
  }
  Pl.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = cu();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Mt.length && t !== 0 && t < Mt[n].priority; n++) ;
      Mt.splice(n, 0, e), n === 0 && pu(e);
    }
  };
  function ji(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function zl(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11 && (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "));
  }
  function Pa() {
  }
  function Df(e, t, n, r, l) {
    if (l) {
      if (typeof r == "function") {
        var o = r;
        r = function() {
          var m = jl(i);
          o.call(m);
        };
      }
      var i = _a(t, r, e, 0, null, !1, !1, "", Pa);
      return e._reactRootContainer = i, e[St] = i.current, tr(e.nodeType === 8 ? e.parentNode : e), ln(), i;
    }
    for (; l = e.lastChild; ) e.removeChild(l);
    if (typeof r == "function") {
      var u = r;
      r = function() {
        var m = jl(s);
        u.call(m);
      };
    }
    var s = Ci(e, 0, !1, null, null, !1, !1, "", Pa);
    return e._reactRootContainer = s, e[St] = s.current, tr(e.nodeType === 8 ? e.parentNode : e), ln(function() {
      Nl(t, s, n, r);
    }), s;
  }
  function Ll(e, t, n, r, l) {
    var o = n._reactRootContainer;
    if (o) {
      var i = o;
      if (typeof l == "function") {
        var u = l;
        l = function() {
          var s = jl(i);
          u.call(s);
        };
      }
      Nl(t, i, e, l);
    } else i = Df(n, t, e, l, r);
    return jl(i);
  }
  su = function(e) {
    switch (e.tag) {
      case 3:
        var t = e.stateNode;
        if (t.current.memoizedState.isDehydrated) {
          var n = $n(t.pendingLanes);
          n !== 0 && (Zl(t, n | 1), Ge(t, ge()), (X & 6) === 0 && (Rn = ge() + 500, At()));
        }
        break;
      case 13:
        ln(function() {
          var r = Nt(e, 1);
          if (r !== null) {
            var l = Ve();
            ht(r, e, 1, l);
          }
        }), _i(e, 1);
    }
  }, Jl = function(e) {
    if (e.tag === 13) {
      var t = Nt(e, 134217728);
      if (t !== null) {
        var n = Ve();
        ht(t, e, 134217728, n);
      }
      _i(e, 134217728);
    }
  }, au = function(e) {
    if (e.tag === 13) {
      var t = Wt(e), n = Nt(e, t);
      if (n !== null) {
        var r = Ve();
        ht(n, e, t, r);
      }
      _i(e, t);
    }
  }, cu = function() {
    return b;
  }, fu = function(e, t) {
    var n = b;
    try {
      return b = e, t();
    } finally {
      b = n;
    }
  }, Bl = function(e, t, n) {
    switch (t) {
      case "input":
        if (Ol(e, n), t = n.name, n.type === "radio" && t != null) {
          for (n = e; n.parentNode; ) n = n.parentNode;
          for (n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0; t < n.length; t++) {
            var r = n[t];
            if (r !== e && r.form === e.form) {
              var l = Xr(r);
              if (!l) throw Error(h(90));
              Oi(r), Ol(r, l);
            }
          }
        }
        break;
      case "textarea":
        $i(e, n);
        break;
      case "select":
        t = n.value, t != null && an(e, !!n.multiple, t, !1);
    }
  }, Gi = gi, Zi = ln;
  var Of = { usingClientEntryPoint: !1, Events: [lr, wn, Xr, Xi, Yi, gi] }, gr = { findFiberByHostInstance: Zt, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" }, Ff = { bundleType: gr.bundleType, version: gr.version, rendererPackageName: gr.rendererPackageName, rendererConfig: gr.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: de.ReactCurrentDispatcher, findHostInstanceByFiber: function(e) {
    return e = eu(e), e === null ? null : e.stateNode;
  }, findFiberByHostInstance: gr.findFiberByHostInstance || Mf, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Tl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Tl.isDisabled && Tl.supportsFiber) try {
      Pr = Tl.inject(Ff), vt = Tl;
    } catch {
    }
  }
  return Ze.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Of, Ze.createPortal = function(e, t) {
    var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!ji(t)) throw Error(h(200));
    return Rf(e, t, null, n);
  }, Ze.createRoot = function(e, t) {
    if (!ji(e)) throw Error(h(299));
    var n = !1, r = "", l = ja;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (r = t.identifierPrefix), t.onRecoverableError !== void 0 && (l = t.onRecoverableError)), t = Ci(e, 1, !1, null, null, n, !1, r, l), e[St] = t.current, tr(e.nodeType === 8 ? e.parentNode : e), new Ni(t);
  }, Ze.findDOMNode = function(e) {
    if (e == null) return null;
    if (e.nodeType === 1) return e;
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(h(188)) : (e = Object.keys(e).join(","), Error(h(268, e)));
    return e = eu(t), e = e === null ? null : e.stateNode, e;
  }, Ze.flushSync = function(e) {
    return ln(e);
  }, Ze.hydrate = function(e, t, n) {
    if (!zl(t)) throw Error(h(200));
    return Ll(null, e, t, !0, n);
  }, Ze.hydrateRoot = function(e, t, n) {
    if (!ji(e)) throw Error(h(405));
    var r = n != null && n.hydratedSources || null, l = !1, o = "", i = ja;
    if (n != null && (n.unstable_strictMode === !0 && (l = !0), n.identifierPrefix !== void 0 && (o = n.identifierPrefix), n.onRecoverableError !== void 0 && (i = n.onRecoverableError)), t = _a(t, null, e, 1, n ?? null, l, !1, o, i), e[St] = t.current, tr(e), r) for (e = 0; e < r.length; e++) n = r[e], l = n._getVersion, l = l(n._source), t.mutableSourceEagerHydrationData == null ? t.mutableSourceEagerHydrationData = [n, l] : t.mutableSourceEagerHydrationData.push(
      n,
      l
    );
    return new Pl(t);
  }, Ze.render = function(e, t, n) {
    if (!zl(t)) throw Error(h(200));
    return Ll(null, e, t, !1, n);
  }, Ze.unmountComponentAtNode = function(e) {
    if (!zl(e)) throw Error(h(40));
    return e._reactRootContainer ? (ln(function() {
      Ll(null, null, e, !1, function() {
        e._reactRootContainer = null, e[St] = null;
      });
    }), !0) : !1;
  }, Ze.unstable_batchedUpdates = gi, Ze.unstable_renderSubtreeIntoContainer = function(e, t, n, r) {
    if (!zl(n)) throw Error(h(200));
    if (e == null || e._reactInternals === void 0) throw Error(h(38));
    return Ll(e, t, n, !1, r);
  }, Ze.version = "18.3.1-next-f1338f8080-20240426", Ze;
}
var Fa;
function Qf() {
  if (Fa) return Li.exports;
  Fa = 1;
  function x() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(x);
      } catch (z) {
        console.error(z);
      }
  }
  return x(), Li.exports = Bf(), Li.exports;
}
var Ia;
function Wf() {
  if (Ia) return Rl;
  Ia = 1;
  var x = Qf();
  return Rl.createRoot = x.createRoot, Rl.hydrateRoot = x.hydrateRoot, Rl;
}
var Kf = Wf();
const Ua = {
  orange: { fill: "#f59e0b", text: "#3b2300" },
  yellow: { fill: "#eab308", text: "#332600" },
  blue: { fill: "#67c9e8", text: "#0f3442" },
  teal: { fill: "#13b5b1", text: "#073836" },
  red: { fill: "#e5532d", text: "#3a1005" },
  green: { fill: "#5cb868", text: "#113318" }
}, Je = ({ cx: x, cy: z, r: h, color: R, label: I, fontSize: ee = 12 }) => /* @__PURE__ */ d.jsxs("g", { children: [
  /* @__PURE__ */ d.jsx("circle", { cx: x, cy: z, r: h, fill: Ua[R].fill }),
  /* @__PURE__ */ d.jsx(
    "text",
    {
      x,
      y: z + ee * 0.35,
      textAnchor: "middle",
      fontSize: ee,
      fontWeight: "700",
      fill: Ua[R].text,
      children: I
    }
  )
] });
function Xf({ type: x = "endorphin", size: z = 190 }) {
  const h = kt.useId().replace(/:/g, ""), R = `atom-shadow-${h}`, I = `molecule-center-${h}`;
  return /* @__PURE__ */ d.jsxs(
    "svg",
    {
      className: "wedge-molecule",
      viewBox: "0 0 230 175",
      width: z,
      height: z * 0.76,
      "aria-hidden": "true",
      style: { overflow: "visible" },
      children: [
        /* @__PURE__ */ d.jsxs("defs", { children: [
          /* @__PURE__ */ d.jsx("filter", { id: R, x: "-30%", y: "-30%", width: "160%", height: "160%", children: /* @__PURE__ */ d.jsx("feDropShadow", { dx: "0", dy: "3", stdDeviation: "2.5", floodColor: "#000", floodOpacity: "0.16" }) }),
          /* @__PURE__ */ d.jsxs("radialGradient", { id: I, cx: "35%", cy: "30%", r: "70%", children: [
            x === "dopamine" && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
              /* @__PURE__ */ d.jsx("stop", { offset: "0%", stopColor: "#5eead4" }),
              /* @__PURE__ */ d.jsx("stop", { offset: "100%", stopColor: "#2ec4b6" })
            ] }),
            x === "endorphin" && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
              /* @__PURE__ */ d.jsx("stop", { offset: "0%", stopColor: "#ffe659" }),
              /* @__PURE__ */ d.jsx("stop", { offset: "100%", stopColor: "#f5be16" })
            ] }),
            x === "oxytocin" && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
              /* @__PURE__ */ d.jsx("stop", { offset: "0%", stopColor: "#ffe659" }),
              /* @__PURE__ */ d.jsx("stop", { offset: "100%", stopColor: "#f0b90b" })
            ] }),
            x === "serotonin" && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
              /* @__PURE__ */ d.jsx("stop", { offset: "0%", stopColor: "#fbcfe8" }),
              /* @__PURE__ */ d.jsx("stop", { offset: "100%", stopColor: "#f48fb1" })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ d.jsx("g", { filter: `url(#${R})`, children: /* @__PURE__ */ d.jsxs("g", { stroke: "#4a5568", strokeWidth: "7", strokeLinecap: "round", children: [
          x === "dopamine" && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
            /* @__PURE__ */ d.jsx("line", { x1: "110", y1: "95", x2: "52", y2: "52" }),
            /* @__PURE__ */ d.jsx("line", { x1: "110", y1: "95", x2: "165", y2: "45" }),
            /* @__PURE__ */ d.jsx("line", { x1: "110", y1: "95", x2: "155", y2: "145" })
          ] }),
          x === "endorphin" && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
            /* @__PURE__ */ d.jsx("line", { x1: "115", y1: "95", x2: "52", y2: "48" }),
            /* @__PURE__ */ d.jsx("line", { x1: "115", y1: "95", x2: "172", y2: "42" }),
            /* @__PURE__ */ d.jsx("line", { x1: "115", y1: "95", x2: "168", y2: "94" }),
            /* @__PURE__ */ d.jsx("line", { x1: "115", y1: "95", x2: "146", y2: "130" }),
            /* @__PURE__ */ d.jsx("line", { x1: "115", y1: "95", x2: "58", y2: "135" })
          ] }),
          x === "oxytocin" && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
            /* @__PURE__ */ d.jsx("line", { x1: "112", y1: "105", x2: "52", y2: "55" }),
            /* @__PURE__ */ d.jsx("line", { x1: "112", y1: "105", x2: "162", y2: "90" }),
            /* @__PURE__ */ d.jsx("line", { x1: "112", y1: "105", x2: "145", y2: "142" })
          ] }),
          x === "serotonin" && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
            /* @__PURE__ */ d.jsx("line", { x1: "125", y1: "95", x2: "68", y2: "55" }),
            /* @__PURE__ */ d.jsx("line", { x1: "125", y1: "95", x2: "168", y2: "55" }),
            /* @__PURE__ */ d.jsx("line", { x1: "125", y1: "95", x2: "62", y2: "142" })
          ] })
        ] }) }),
        /* @__PURE__ */ d.jsxs("g", { filter: `url(#${R})`, children: [
          x === "dopamine" && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
            /* @__PURE__ */ d.jsx(Je, { cx: 48, cy: 48, r: 20, color: "orange", label: "HO", fontSize: 11 }),
            /* @__PURE__ */ d.jsx(Je, { cx: 168, cy: 44, r: 20, color: "yellow", label: "NH2", fontSize: 10 }),
            /* @__PURE__ */ d.jsx(Je, { cx: 158, cy: 148, r: 18, color: "blue", label: "HO", fontSize: 11 })
          ] }),
          x === "endorphin" && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
            /* @__PURE__ */ d.jsx(Je, { cx: 48, cy: 44, r: 22, color: "orange", label: "HO", fontSize: 11 }),
            /* @__PURE__ */ d.jsx(Je, { cx: 174, cy: 40, r: 20, color: "blue", label: "CH3", fontSize: 10 }),
            /* @__PURE__ */ d.jsx(Je, { cx: 170, cy: 94, r: 14, color: "teal", label: "N" }),
            /* @__PURE__ */ d.jsx(Je, { cx: 148, cy: 131, r: 14, color: "red", label: "H" }),
            /* @__PURE__ */ d.jsx(Je, { cx: 54, cy: 136, r: 16, color: "green", label: "O" })
          ] }),
          x === "oxytocin" && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
            /* @__PURE__ */ d.jsx(Je, { cx: 48, cy: 50, r: 24, color: "orange", label: "N", fontSize: 16 }),
            /* @__PURE__ */ d.jsx(Je, { cx: 166, cy: 90, r: 14, color: "teal", label: "HO", fontSize: 10 }),
            /* @__PURE__ */ d.jsx(Je, { cx: 148, cy: 146, r: 14, color: "red", label: "HO", fontSize: 10 })
          ] }),
          x === "serotonin" && /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
            /* @__PURE__ */ d.jsx(Je, { cx: 64, cy: 50, r: 20, color: "yellow", label: "NH2", fontSize: 10 }),
            /* @__PURE__ */ d.jsx(Je, { cx: 172, cy: 52, r: 14, color: "orange", label: "NH", fontSize: 10 }),
            /* @__PURE__ */ d.jsx(Je, { cx: 58, cy: 144, r: 18, color: "blue", label: "HO", fontSize: 11 })
          ] })
        ] }),
        /* @__PURE__ */ d.jsxs("g", { filter: `url(#${R})`, children: [
          x === "dopamine" && /* @__PURE__ */ d.jsxs("g", { children: [
            /* @__PURE__ */ d.jsx("circle", { cx: "110", cy: "95", r: "28", fill: `url(#${I})` }),
            /* @__PURE__ */ d.jsx("circle", { cx: "95", cy: "101", r: "5", fill: "#f79c8b", opacity: "0.8" }),
            /* @__PURE__ */ d.jsx("circle", { cx: "125", cy: "101", r: "5", fill: "#f79c8b", opacity: "0.8" }),
            /* @__PURE__ */ d.jsx("circle", { cx: "101", cy: "88", r: "2.7", fill: "#12312d" }),
            /* @__PURE__ */ d.jsx("circle", { cx: "119", cy: "88", r: "2.7", fill: "#12312d" }),
            /* @__PURE__ */ d.jsx("path", { d: "M 97 98 Q 110 120 123 98 Z", fill: "#7f1d1d" }),
            /* @__PURE__ */ d.jsx("path", { d: "M 100 99 Q 110 104 120 99 Z", fill: "#ffffff" })
          ] }),
          x === "endorphin" && /* @__PURE__ */ d.jsxs("g", { children: [
            /* @__PURE__ */ d.jsx("circle", { cx: "115", cy: "96", r: "28", fill: `url(#${I})` }),
            /* @__PURE__ */ d.jsx("circle", { cx: "97", cy: "101", r: "5", fill: "#f79c8b", opacity: "0.75" }),
            /* @__PURE__ */ d.jsx("circle", { cx: "133", cy: "101", r: "5", fill: "#f79c8b", opacity: "0.75" }),
            /* @__PURE__ */ d.jsx("circle", { cx: "104", cy: "91", r: "2.7", fill: "#3a2c0a" }),
            /* @__PURE__ */ d.jsx("circle", { cx: "126", cy: "91", r: "2.7", fill: "#3a2c0a" }),
            /* @__PURE__ */ d.jsx("path", { d: "M 101 103 Q 115 115 129 103", fill: "none", stroke: "#3a2c0a", strokeWidth: "2.8", strokeLinecap: "round" })
          ] }),
          x === "oxytocin" && /* @__PURE__ */ d.jsxs("g", { children: [
            /* @__PURE__ */ d.jsx("circle", { cx: "112", cy: "105", r: "29", fill: `url(#${I})` }),
            /* @__PURE__ */ d.jsx("circle", { cx: "95", cy: "111", r: "5", fill: "#f79c8b", opacity: "0.75" }),
            /* @__PURE__ */ d.jsx("circle", { cx: "129", cy: "111", r: "5", fill: "#f79c8b", opacity: "0.75" }),
            /* @__PURE__ */ d.jsx("path", { d: "M 97 92 c -2 -4 -8 -2 -6 3 l 6 6 l 6 -6 c 2 -5 -4 -7 -6 -3 z", fill: "#ef4444" }),
            /* @__PURE__ */ d.jsx("path", { d: "M 119 92 c -2 -4 -8 -2 -6 3 l 6 6 l 6 -6 c 2 -5 -4 -7 -6 -3 z", fill: "#ef4444" }),
            /* @__PURE__ */ d.jsx("path", { d: "M 101 108 Q 112 126 123 108 Z", fill: "#7f1d1d" }),
            /* @__PURE__ */ d.jsx("path", { d: "M 104 113 Q 112 119 120 113 Z", fill: "#fb7185" })
          ] }),
          x === "serotonin" && /* @__PURE__ */ d.jsxs("g", { children: [
            /* @__PURE__ */ d.jsx("circle", { cx: "125", cy: "95", r: "27", fill: `url(#${I})` }),
            /* @__PURE__ */ d.jsx("circle", { cx: "110", cy: "100", r: "4.5", fill: "#f87171", opacity: "0.65" }),
            /* @__PURE__ */ d.jsx("circle", { cx: "140", cy: "100", r: "4.5", fill: "#f87171", opacity: "0.65" }),
            /* @__PURE__ */ d.jsx("circle", { cx: "116", cy: "89", r: "2.6", fill: "#4a1d28" }),
            /* @__PURE__ */ d.jsx("circle", { cx: "134", cy: "89", r: "2.6", fill: "#4a1d28" }),
            /* @__PURE__ */ d.jsx("path", { d: "M 113 101 Q 125 112 137 101", fill: "none", stroke: "#4a1d28", strokeWidth: "2.8", strokeLinecap: "round" })
          ] })
        ] })
      ]
    }
  );
}
function Yf(x) {
  if (typeof x == "number") return Number.isFinite(x) ? x : 0;
  const z = x.trim(), h = z.match(/^(-?\d+(?:\.\d+)?)\s*h(?:ours?)?\s*(?:(\d+(?:\.\d+)?)\s*m(?:in(?:utes?)?)?)?$/i) ?? z.match(/^(\d+(?:\.\d+)?)\s*m(?:in(?:utes?)?)?$/i);
  if (h)
    return h.length === 2 ? Number(h[1]) / 60 : Number(h[1] || 0) + Number(h[2] || 0) / 60;
  const R = Number(z);
  return Number.isFinite(R) ? R : 0;
}
function Aa(x) {
  const z = Math.round(x * 60), h = z < 0 ? "−" : "", R = Math.abs(z);
  return `${h}${Math.floor(R / 60)}h ${R % 60}m`;
}
const Gf = ({
  min: x = 5,
  max: z = 10,
  value: h = 7.35,
  onChange: R,
  ticks: I = [7, 8],
  editable: ee = !0,
  snapMinutes: ie = 1,
  showEndLabels: W = !0,
  ariaLabel: A = "Time range"
}) => {
  const ue = kt.useRef(null), [fe, Q] = kt.useState(!1), F = Number.isFinite(x) ? x : 0, J = Number.isFinite(z) && z > F ? z : F + 1, xe = J - F, K = Math.min(J, Math.max(F, Yf(h))), B = ee && !!R, ke = I.filter((D) => Number.isFinite(D) && D >= F && D <= J), Ae = (K - F) / xe * 100, Se = (D) => {
    const se = Math.min(J, Math.max(F, D)), Me = Number.isFinite(ie) && ie > 0 ? ie : 1, H = Math.round(se * 60 / Me) * Me / 60;
    return Number(Math.min(J, Math.max(F, H)).toFixed(8));
  }, de = (D) => {
    if (!B || !ue.current || !R) return;
    const se = ue.current.getBoundingClientRect();
    if (se.width <= 0) return;
    const Me = Math.min(1, Math.max(0, (D - se.left) / se.width));
    R(Se(F + Me * xe));
  }, Be = (D) => {
    B && (D.currentTarget.setPointerCapture(D.pointerId), Q(!0), de(D.clientX));
  }, Ee = (D) => {
    fe && de(D.clientX);
  }, _e = (D) => {
    if (!B || !R || D.key !== "ArrowLeft" && D.key !== "ArrowRight") return;
    D.preventDefault();
    const se = (D.shiftKey ? 10 : 1) * (D.key === "ArrowRight" ? 1 : -1);
    R(Se(K + se / 60));
  }, ye = ke.map((D) => ({
    value: D,
    endpoint: Math.abs(D - F) < 1e-8 ? "min" : Math.abs(D - J) < 1e-8 ? "max" : null
  }));
  return W && (ye.some(({ value: D }) => Math.abs(D - F) < 1e-8) || ye.push({ value: F, endpoint: "min" }), ye.some(({ value: D }) => Math.abs(D - J) < 1e-8) || ye.push({ value: J, endpoint: "max" })), ye.sort((D, se) => D.value - se.value), /* @__PURE__ */ d.jsxs("div", { className: "timebar-root", children: [
    /* @__PURE__ */ d.jsxs("div", { className: "timebar-indicator", style: { left: `${Ae}%` }, "aria-hidden": "true", children: [
      /* @__PURE__ */ d.jsx("div", { className: "timebar-value", children: Aa(K) }),
      /* @__PURE__ */ d.jsx("div", { className: "timebar-arrow" })
    ] }),
    /* @__PURE__ */ d.jsxs(
      "div",
      {
        ref: ue,
        className: `timebar-track${B ? " is-editable" : ""}${fe ? " is-dragging" : ""}`,
        role: "slider",
        tabIndex: B ? 0 : -1,
        "aria-label": A,
        "aria-valuemin": F,
        "aria-valuemax": J,
        "aria-valuenow": Number(K.toFixed(4)),
        "aria-valuetext": Aa(K),
        onPointerDown: Be,
        onPointerMove: Ee,
        onPointerUp: () => Q(!1),
        onPointerCancel: () => Q(!1),
        onLostPointerCapture: () => Q(!1),
        onKeyDown: _e,
        children: [
          /* @__PURE__ */ d.jsx("div", { className: "timebar-gradient" }),
          ke.map((D) => /* @__PURE__ */ d.jsx(
            "div",
            {
              className: "timebar-tick",
              style: { left: `${(D - F) / xe * 100}%` },
              "aria-hidden": "true"
            },
            D
          ))
        ]
      }
    ),
    /* @__PURE__ */ d.jsx("div", { className: "timebar-labels", "aria-hidden": "true", children: ye.map(({ value: D, endpoint: se }, Me) => {
      const H = (D - F) / xe * 100, re = se === "min" ? { left: 0, transform: "none" } : se === "max" ? { left: "100%", transform: "translateX(-100%)" } : { left: `${H}%`, transform: "translateX(-50%)" };
      return /* @__PURE__ */ d.jsx("span", { className: "timebar-label", style: re, children: D }, `${D}-${Me}`);
    }) })
  ] });
}, Zf = [
  { max: 29, label: "Low" },
  { max: 39, label: "Average/Low" },
  { max: 74, label: "Average" },
  { max: 100, label: "High" }
];
function Mi(x, z) {
  var R;
  const h = [...z].sort((I, ee) => I.max - ee.max).find((I) => x <= I.max);
  return (h == null ? void 0 : h.label) ?? ((R = z[z.length - 1]) == null ? void 0 : R.label) ?? "";
}
const Jf = ({
  title: x = "Endorphin levels",
  description: z = "Pleasure and sport hormone",
  value: h = 36,
  onChange: R,
  levelLabel: I,
  thresholds: ee = [30, 68],
  zones: ie = Zf,
  editable: W = !0,
  molecule: A = "endorphin",
  imageSrc: ue,
  graphic: fe
}) => {
  const Q = kt.useRef(null), [F, J] = kt.useState(!1), xe = kt.useId().replace(/:/g, ""), K = `wedge-clip-${xe}`, B = `wedge-active-gradient-${xe}`, ke = Number.isFinite(h) ? Math.min(100, Math.max(0, h)) : 0, Ae = I ?? Mi(ke, ie), Se = W && !!R, de = 8, Ee = 272 - de, _e = (H) => de + H / 100 * Ee, ye = _e(ke), D = (H) => {
    if (!Se || !R || !Q.current) return;
    const re = Q.current.getBoundingClientRect();
    if (re.width <= 0) return;
    const $e = (H - re.left) / re.width * 280, De = Math.min(100, Math.max(0, Math.round(($e - de) / Ee * 100)));
    R(De, Mi(De, ie));
  }, se = (H) => {
    Se && (H.currentTarget.setPointerCapture(H.pointerId), J(!0), D(H.clientX));
  }, Me = (H) => {
    if (!Se || !R || H.key !== "ArrowLeft" && H.key !== "ArrowRight") return;
    H.preventDefault();
    const re = H.shiftKey ? 10 : 2, $e = H.key === "ArrowRight" ? re : -re, De = Math.min(100, Math.max(0, ke + $e));
    R(De, Mi(De, ie));
  };
  return /* @__PURE__ */ d.jsxs("div", { className: "wedge-card", children: [
    /* @__PURE__ */ d.jsx("h3", { className: "wedge-title", children: x }),
    /* @__PURE__ */ d.jsx("div", { className: "wedge-graphic-wrap", children: fe ?? (ue ? /* @__PURE__ */ d.jsx("img", { className: "wedge-molecule", src: ue, alt: x }) : /* @__PURE__ */ d.jsx(Xf, { type: A })) }),
    /* @__PURE__ */ d.jsxs(
      "svg",
      {
        ref: Q,
        className: `wedge-svg${Se ? " is-editable" : ""}${F ? " is-dragging" : ""}`,
        viewBox: "0 0 280 62",
        role: "slider",
        tabIndex: Se ? 0 : -1,
        "aria-label": x,
        "aria-valuemin": 0,
        "aria-valuemax": 100,
        "aria-valuenow": ke,
        "aria-valuetext": `${ke}, ${Ae}`,
        onPointerDown: se,
        onPointerMove: (H) => {
          F && D(H.clientX);
        },
        onPointerUp: () => J(!1),
        onPointerCancel: () => J(!1),
        onLostPointerCapture: () => J(!1),
        onKeyDown: Me,
        children: [
          /* @__PURE__ */ d.jsxs("defs", { children: [
            /* @__PURE__ */ d.jsx("clipPath", { id: K, children: /* @__PURE__ */ d.jsx("path", { d: "M 16 41 L 260 4 Q 272 2 272 14 L 272 48 Q 272 56 262 56 L 16 56 Q 6 56 6 49 Q 6 41 16 41 Z" }) }),
            /* @__PURE__ */ d.jsx("linearGradient", { id: B, x1: "0%", y1: "0%", x2: "100%", y2: "0%", children: ke <= 39 ? /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
              /* @__PURE__ */ d.jsx("stop", { offset: "0%", stopColor: "#a41e22" }),
              /* @__PURE__ */ d.jsx("stop", { offset: "45%", stopColor: "#e63e17" }),
              /* @__PURE__ */ d.jsx("stop", { offset: "75%", stopColor: "#f59e0b" }),
              /* @__PURE__ */ d.jsx("stop", { offset: "100%", stopColor: "#facc15" })
            ] }) : ke <= 74 ? /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
              /* @__PURE__ */ d.jsx("stop", { offset: "0%", stopColor: "#facc15" }),
              /* @__PURE__ */ d.jsx("stop", { offset: "100%", stopColor: "#84cc16" })
            ] }) : /* @__PURE__ */ d.jsxs(d.Fragment, { children: [
              /* @__PURE__ */ d.jsx("stop", { offset: "0%", stopColor: "#84cc16" }),
              /* @__PURE__ */ d.jsx("stop", { offset: "100%", stopColor: "#22c55e" })
            ] }) })
          ] }),
          /* @__PURE__ */ d.jsxs("g", { clipPath: `url(#${K})`, children: [
            /* @__PURE__ */ d.jsx("rect", { x: "0", y: "0", width: "280", height: "62", fill: "#d8f3f0" }),
            /* @__PURE__ */ d.jsx("rect", { x: "0", y: "0", width: ye, height: "62", fill: `url(#${B})` }),
            ee.filter((H) => Number.isFinite(H) && H >= 0 && H <= 100).map((H) => {
              const re = _e(H);
              return /* @__PURE__ */ d.jsx("line", { x1: re, y1: "0", x2: re, y2: "62", stroke: "#fff", strokeWidth: "2", strokeDasharray: "4 4", opacity: "0.9" }, H);
            })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ d.jsx("div", { className: "wedge-status", "aria-live": "polite", children: Ae }),
    /* @__PURE__ */ d.jsx("div", { className: "wedge-desc", children: z })
  ] });
}, xr = {
  dopamine: {
    title: "Dopamine levels",
    value: 18,
    description: "Motivation hormone",
    explanation: 'Dopamine plays an important role in our cognitive functions. It is involved in movement, motivation, our state of mind ... It is one of the components of the "happy hormone quartet" and like the rest it is necessary to be bound to its corresponding receptors to cause an effect in our system. Our analysis is based on genetic variants associated with the number of dopamine receptors and with the catalytic capacity of the COMT enzyme (dopamine levels).'
  },
  serotonin: {
    title: "Serotonin levels",
    value: 46,
    description: "Hormone against depression",
    explanation: "Serotonin is a neurotransmitter synthesis from tryptophan (aminoacid). A neurotransmitter is a molecule responsible for transporting a signal from a donor to an acceptor neuron through a process known as synapse. The donor neuron generate neurotransmitter molecules and stores them in packages called vesicles. After receiving stimulus, the neuron releases the contents of the vesicles (neurotransmitters) that bind to their receptors on the acceptor neuron. For this reason, we analyse variants associated with serotonin receptors and the enzyme responsible for the synthesis of serotonin (tryptophan)."
  },
  oxytocin: {
    title: "Oxytocin levels",
    value: 46,
    description: "Love or hug hormone",
    explanation: 'Oxytocin is one of the hormones involved on "happy hormone quartet." It takes action in numerous human functions such as learning ability, contractions at the time of childbirth, social activity... This analysis focuses on oxytocin as a hormone involved in the feeling of happiness. It is related to emotional ties, trust, love... There are three genes involved in social behaviours: OXT (oxytocin structural gene), OXTR (oxytocin receptor) and CD38 (oxytocin secretes). After the secretion of oxytocin, the latter neuropeptide must bind to its respective receptors to have an impact on our body. For this reason, our analysis is based on the presence or absence of genetic variants associated with oxytocin receptors.'
  },
  endorphin: {
    title: "Endorphin levels",
    value: 36,
    description: "Pleasure and sport hormone",
    explanation: 'Endorphin is a chemical in our body responsible for relieving pain, reducing stress and increasing the feeling of well-being. For this reason it is one of the components of the "happy hormone quartet". The results of this analysis are based on a scientific study that associates a single genetic variant with changes in protein levels in the German population. However, the study was replicated in Asian and Arab populations, making this genetic variant a robust insight.'
  }
}, kr = [
  { id: "dopamine", label: "Dopamine Levels" },
  { id: "serotonin", label: "Serotonin Levels" },
  { id: "oxytocin", label: "Oxytocin Levels" },
  { id: "endorphin", label: "Endorphin Levels" }
];
function qf() {
  kt.useEffect(() => {
    var W;
    (W = document.querySelector("[data-demo-hormone-app] [data-demo-hormone-fallback]")) == null || W.setAttribute("hidden", "");
  }, []);
  const [x, z] = kt.useState("dopamine"), [h, R] = kt.useState({
    dopamine: xr.dopamine.value,
    serotonin: xr.serotonin.value,
    oxytocin: xr.oxytocin.value,
    endorphin: xr.endorphin.value
  }), I = xr[x], ee = h[x] ?? 0, ie = ee <= 29 ? "Low" : ee <= 39 ? "Average/Low" : ee <= 74 ? "Average" : "High";
  return /* @__PURE__ */ d.jsxs("section", { className: "demo-hormone-page", "aria-labelledby": "demo-hormone-title", children: [
    /* @__PURE__ */ d.jsxs("header", { className: "demo-hormone-header", children: [
      /* @__PURE__ */ d.jsx("h1", { id: "demo-hormone-title", children: "Hormone Levels" }),
      /* @__PURE__ */ d.jsx("p", { children: "Genetic traits related to hormone and neurotransmitter levels" })
    ] }),
    /* @__PURE__ */ d.jsx("div", { className: "demo-hormone-tabs", role: "tablist", "aria-label": "Hormone level traits", children: kr.map((W) => /* @__PURE__ */ d.jsx(
      "button",
      {
        className: "demo-hormone-tab",
        type: "button",
        role: "tab",
        id: `hormone-tab-${W.id}`,
        "aria-controls": "hormone-level-panel",
        "aria-selected": x === W.id,
        tabIndex: x === W.id ? 0 : -1,
        onClick: () => z(W.id),
        onKeyDown: (A) => {
          var F;
          if (A.key !== "ArrowLeft" && A.key !== "ArrowRight") return;
          A.preventDefault();
          const ue = kr.findIndex((J) => J.id === x), fe = A.key === "ArrowRight" ? 1 : -1, Q = kr[(ue + fe + kr.length) % kr.length];
          z(Q.id), (F = document.getElementById(`hormone-tab-${Q.id}`)) == null || F.focus();
        },
        children: W.label
      },
      W.id
    )) }),
    I && /* @__PURE__ */ d.jsx(
      Jf,
      {
        title: I.title,
        value: h[x],
        molecule: x,
        onChange: (W) => R((A) => ({ ...A, [x]: W })),
        description: I.description
      }
    ),
    /* @__PURE__ */ d.jsx("section", { className: "demo-hormone-card", id: "hormone-level-panel", role: "tabpanel", "aria-labelledby": `hormone-tab-${x}`, tabIndex: 0, children: I && /* @__PURE__ */ d.jsxs("div", { className: "demo-hormone-card-body", children: [
      /* @__PURE__ */ d.jsxs("h2", { children: [
        I.title,
        ": ",
        ie
      ] }),
      /* @__PURE__ */ d.jsx("p", { children: I.explanation }),
      /* @__PURE__ */ d.jsx("p", { className: "demo-hormone-note", children: "This is an educational genetic-trait summary, not a medical diagnosis or treatment recommendation." })
    ] }) })
  ] });
}
function bf() {
  const [x, z] = kt.useState(7.35);
  return /* @__PURE__ */ d.jsx(Gf, { min: 5, max: 10, value: x, onChange: z, ticks: [7, 8], ariaLabel: "Hours of sleep" });
}
const Ml = /* @__PURE__ */ new Map();
function $a() {
  const x = Array.from(document.querySelectorAll("[data-demo-hormone-app] [data-demo-hormone-react-root]")), z = Array.from(document.querySelectorAll("[data-sleep-timebar]")), h = /* @__PURE__ */ new Set([...x, ...z]);
  for (const [R, I] of Ml)
    (!R.isConnected || !h.has(R)) && (I.unmount(), Ml.delete(R));
  for (const R of h) {
    if (Ml.has(R)) continue;
    const I = Kf.createRoot(R);
    Ml.set(R, I), I.render(R.hasAttribute("data-sleep-timebar") ? /* @__PURE__ */ d.jsx(bf, {}) : /* @__PURE__ */ d.jsx(qf, {}));
  }
}
$a();
new MutationObserver($a).observe(document.body, { childList: !0, subtree: !0 });
