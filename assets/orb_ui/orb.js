(function(){"use strict";var Uc={exports:{}},lo={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var kp;function BS(){if(kp)return lo;kp=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.fragment");function a(s,u,f){var d=null;if(f!==void 0&&(d=""+f),u.key!==void 0&&(d=""+u.key),"key"in u){f={};for(var h in u)h!=="key"&&(f[h]=u[h])}else f=u;return u=f.ref,{$$typeof:o,type:s,key:d,ref:u!==void 0?u:null,props:f}}return lo.Fragment=e,lo.jsx=a,lo.jsxs=a,lo}var Wp;function FS(){return Wp||(Wp=1,Uc.exports=BS()),Uc.exports}var xl=FS(),Lc={exports:{}},se={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var qp;function HS(){if(qp)return se;qp=1;var o=Symbol.for("react.transitional.element"),e=Symbol.for("react.portal"),a=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),u=Symbol.for("react.profiler"),f=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),g=Symbol.for("react.suspense"),m=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),_=Symbol.for("react.activity"),v=Symbol.for("react.view_transition"),y=Symbol.iterator;function R(C){return C===null||typeof C!="object"?null:(C=y&&C[y]||C["@@iterator"],typeof C=="function"?C:null)}var N={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,x={};function D(C,Q,St){this.props=C,this.context=Q,this.refs=x,this.updater=St||N}D.prototype.isReactComponent={},D.prototype.setState=function(C,Q){if(typeof C!="object"&&typeof C!="function"&&C!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,C,Q,"setState")},D.prototype.forceUpdate=function(C){this.updater.enqueueForceUpdate(this,C,"forceUpdate")};function I(){}I.prototype=D.prototype;function U(C,Q,St){this.props=C,this.context=Q,this.refs=x,this.updater=St||N}var z=U.prototype=new I;z.constructor=U,E(z,D.prototype),z.isPureReactComponent=!0;var O=Array.isArray;function M(){}var w={H:null,A:null,T:null,S:null},J=Object.prototype.hasOwnProperty;function V(C,Q,St){var Et=St.ref;return{$$typeof:o,type:C,key:Q,ref:Et!==void 0?Et:null,props:St}}function Y(C,Q){return V(C.type,Q,C.props)}function rt(C){return typeof C=="object"&&C!==null&&C.$$typeof===o}function ft(C){var Q={"=":"=0",":":"=2"};return"$"+C.replace(/[=:]/g,function(St){return Q[St]})}var F=/\/+/g;function j(C,Q){return typeof C=="object"&&C!==null&&C.key!=null?ft(""+C.key):Q.toString(36)}function X(C){switch(C.status){case"fulfilled":return C.value;case"rejected":throw C.reason;default:switch(typeof C.status=="string"?C.then(M,M):(C.status="pending",C.then(function(Q){C.status==="pending"&&(C.status="fulfilled",C.value=Q)},function(Q){C.status==="pending"&&(C.status="rejected",C.reason=Q)})),C.status){case"fulfilled":return C.value;case"rejected":throw C.reason}}throw C}function k(C,Q,St,Et,yt){var Ft=typeof C;(Ft==="undefined"||Ft==="boolean")&&(C=null);var te=!1;if(C===null)te=!0;else switch(Ft){case"bigint":case"string":case"number":te=!0;break;case"object":switch(C.$$typeof){case o:case e:te=!0;break;case S:return te=C._init,k(te(C._payload),Q,St,Et,yt)}}if(te)return yt=yt(C),te=Et===""?"."+j(C,0):Et,O(yt)?(St="",te!=null&&(St=te.replace(F,"$&/")+"/"),k(yt,Q,St,"",function(ve){return ve})):yt!=null&&(rt(yt)&&(yt=Y(yt,St+(yt.key==null||C&&C.key===yt.key?"":(""+yt.key).replace(F,"$&/")+"/")+te)),Q.push(yt)),1;te=0;var Mt=Et===""?".":Et+":";if(O(C))for(var Ht=0;Ht<C.length;Ht++)Et=C[Ht],Ft=Mt+j(Et,Ht),te+=k(Et,Q,St,Ft,yt);else if(Ht=R(C),typeof Ht=="function")for(C=Ht.call(C),Ht=0;!(Et=C.next()).done;)Et=Et.value,Ft=Mt+j(Et,Ht++),te+=k(Et,Q,St,Ft,yt);else if(Ft==="object"){if(typeof C.then=="function")return k(X(C),Q,St,Et,yt);throw Q=String(C),Error("Objects are not valid as a React child (found: "+(Q==="[object Object]"?"object with keys {"+Object.keys(C).join(", ")+"}":Q)+"). If you meant to render a collection of children, use an array instead.")}return te}function lt(C,Q,St){if(C==null)return C;var Et=[],yt=0;return k(C,Et,"","",function(Ft){return Q.call(St,Ft,yt++)}),Et}function nt(C){if(C._status===-1){var Q=C._result,St=Q();St.then(function(Et){(C._status===0||C._status===-1)&&(C._status=1,C._result=Et,St.status===void 0&&(St.status="fulfilled",St.value=Et))},function(Et){(C._status===0||C._status===-1)&&(C._status=2,C._result=Et,St.status===void 0&&(St.status="rejected",St.reason=Et))}),C._status===-1&&(C._status=0,C._result=St)}if(C._status===1)return C._result.default;throw C._result}var ut=typeof reportError=="function"?reportError:function(C){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Q=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof C=="object"&&C!==null&&typeof C.message=="string"?String(C.message):String(C),error:C});if(!window.dispatchEvent(Q))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",C);return}console.error(C)};function xt(C){var Q=w.T,St={};St.types=Q!==null?Q.types:null,w.T=St;try{var Et=C(),yt=w.S;yt!==null&&yt(St,Et),typeof Et=="object"&&Et!==null&&typeof Et.then=="function"&&Et.then(M,ut)}catch(Ft){ut(Ft)}finally{Q!==null&&St.types!==null&&(Q.types=St.types),w.T=Q}}function Vt(C){var Q=w.T;if(Q!==null){var St=Q.types;St===null?Q.types=[C]:St.indexOf(C)===-1&&St.push(C)}else xt(Vt.bind(null,C))}var jt={map:lt,forEach:function(C,Q,St){lt(C,function(){Q.apply(this,arguments)},St)},count:function(C){var Q=0;return lt(C,function(){Q++}),Q},toArray:function(C){return lt(C,function(Q){return Q})||[]},only:function(C){if(!rt(C))throw Error("React.Children.only expected to receive a single React element child.");return C}};return se.Activity=_,se.Children=jt,se.Component=D,se.Fragment=a,se.Profiler=u,se.PureComponent=U,se.StrictMode=s,se.Suspense=g,se.ViewTransition=v,se.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=w,se.__COMPILER_RUNTIME={__proto__:null,c:function(C){return w.H.useMemoCache(C)}},se.addTransitionType=Vt,se.cache=function(C){return function(){return C.apply(null,arguments)}},se.cacheSignal=function(){return null},se.cloneElement=function(C,Q,St){if(C==null)throw Error("The argument must be a React element, but you passed "+C+".");var Et=E({},C.props),yt=C.key;if(Q!=null)for(Ft in Q.key!==void 0&&(yt=""+Q.key),Q)!J.call(Q,Ft)||Ft==="key"||Ft==="__self"||Ft==="__source"||Ft==="ref"&&Q.ref===void 0||(Et[Ft]=Q[Ft]);var Ft=arguments.length-2;if(Ft===1)Et.children=St;else if(1<Ft){for(var te=Array(Ft),Mt=0;Mt<Ft;Mt++)te[Mt]=arguments[Mt+2];Et.children=te}return V(C.type,yt,Et)},se.createContext=function(C){return C={$$typeof:d,_currentValue:C,_currentValue2:C,_threadCount:0,Provider:null,Consumer:null},C.Provider=C,C.Consumer={$$typeof:f,_context:C},C},se.createElement=function(C,Q,St){var Et,yt={},Ft=null;if(Q!=null)for(Et in Q.key!==void 0&&(Ft=""+Q.key),Q)J.call(Q,Et)&&Et!=="key"&&Et!=="__self"&&Et!=="__source"&&(yt[Et]=Q[Et]);var te=arguments.length-2;if(te===1)yt.children=St;else if(1<te){for(var Mt=Array(te),Ht=0;Ht<te;Ht++)Mt[Ht]=arguments[Ht+2];yt.children=Mt}if(C&&C.defaultProps)for(Et in te=C.defaultProps,te)yt[Et]===void 0&&(yt[Et]=te[Et]);return V(C,Ft,yt)},se.createRef=function(){return{current:null}},se.forwardRef=function(C){return{$$typeof:h,render:C}},se.isValidElement=rt,se.lazy=function(C){return{$$typeof:S,_payload:{_status:-1,_result:C},_init:nt}},se.memo=function(C,Q){return{$$typeof:m,type:C,compare:Q===void 0?null:Q}},se.startTransition=xt,se.unstable_useCacheRefresh=function(){return w.H.useCacheRefresh()},se.use=function(C){return w.H.use(C)},se.useActionState=function(C,Q,St){return w.H.useActionState(C,Q,St)},se.useCallback=function(C,Q){return w.H.useCallback(C,Q)},se.useContext=function(C){return w.H.useContext(C)},se.useDebugValue=function(){},se.useDeferredValue=function(C,Q){return w.H.useDeferredValue(C,Q)},se.useEffect=function(C,Q){return w.H.useEffect(C,Q)},se.useEffectEvent=function(C){return w.H.useEffectEvent(C)},se.useId=function(){return w.H.useId()},se.useImperativeHandle=function(C,Q,St){return w.H.useImperativeHandle(C,Q,St)},se.useInsertionEffect=function(C,Q){return w.H.useInsertionEffect(C,Q)},se.useLayoutEffect=function(C,Q){return w.H.useLayoutEffect(C,Q)},se.useMemo=function(C,Q){return w.H.useMemo(C,Q)},se.useOptimistic=function(C,Q){return w.H.useOptimistic(C,Q)},se.useReducer=function(C,Q,St){return w.H.useReducer(C,Q,St)},se.useRef=function(C){return w.H.useRef(C)},se.useState=function(C){return w.H.useState(C)},se.useSyncExternalStore=function(C,Q,St){return w.H.useSyncExternalStore(C,Q,St)},se.useTransition=function(){return w.H.useTransition()},se.version="19.3.1",se}var Yp;function Oc(){return Yp||(Yp=1,Lc.exports=HS()),Lc.exports}var Na=Oc(),Pc={exports:{}},uo={},Ic={exports:{}},zc={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Zp;function GS(){return Zp||(Zp=1,(function(o){function e(X,k){var lt=X.length;X.push(k);t:for(;0<lt;){var nt=lt-1>>>1,ut=X[nt];if(0<u(ut,k))X[nt]=k,X[lt]=ut,lt=nt;else break t}}function a(X){return X.length===0?null:X[0]}function s(X){if(X.length===0)return null;var k=X[0],lt=X.pop();if(lt!==k){X[0]=lt;t:for(var nt=0,ut=X.length,xt=ut>>>1;nt<xt;){var Vt=2*(nt+1)-1,jt=X[Vt],C=Vt+1,Q=X[C];if(0>u(jt,lt))C<ut&&0>u(Q,jt)?(X[nt]=Q,X[C]=lt,nt=C):(X[nt]=jt,X[Vt]=lt,nt=Vt);else if(C<ut&&0>u(Q,lt))X[nt]=Q,X[C]=lt,nt=C;else break t}}return k}function u(X,k){var lt=X.sortIndex-k.sortIndex;return lt!==0?lt:X.id-k.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var f=performance;o.unstable_now=function(){return f.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var g=[],m=[],S=1,_=null,v=3,y=!1,R=!1,N=!1,E=!1,x=typeof setTimeout=="function"?setTimeout:null,D=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function U(X){for(var k=a(m);k!==null;){if(k.callback===null)s(m);else if(k.startTime<=X)s(m),k.sortIndex=k.expirationTime,e(g,k);else break;k=a(m)}}function z(X){if(N=!1,U(X),!R)if(a(g)!==null)R=!0,O||(O=!0,rt());else{var k=a(m);k!==null&&j(z,k.startTime-X)}}var O=!1,M=-1,w=5,J=-1;function V(){return E?!0:!(o.unstable_now()-J<w)}function Y(){if(E=!1,O){var X=o.unstable_now();J=X;var k=!0;try{t:{R=!1,N&&(N=!1,D(M),M=-1),y=!0;var lt=v;try{e:{for(U(X),_=a(g);_!==null&&!(_.expirationTime>X&&V());){var nt=_.callback;if(typeof nt=="function"){_.callback=null,v=_.priorityLevel;var ut=nt(_.expirationTime<=X);if(X=o.unstable_now(),typeof ut=="function"){_.callback=ut,U(X),k=!0;break e}_===a(g)&&s(g),U(X)}else s(g);_=a(g)}if(_!==null)k=!0;else{var xt=a(m);xt!==null&&j(z,xt.startTime-X),k=!1}}break t}finally{_=null,v=lt,y=!1}k=void 0}}finally{k?rt():O=!1}}}var rt;if(typeof I=="function")rt=function(){I(Y)};else if(typeof MessageChannel<"u"){var ft=new MessageChannel,F=ft.port2;ft.port1.onmessage=Y,rt=function(){F.postMessage(null)}}else rt=function(){x(Y,0)};function j(X,k){M=x(function(){X(o.unstable_now())},k)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(X){X.callback=null},o.unstable_forceFrameRate=function(X){0>X||125<X?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):w=0<X?Math.floor(1e3/X):5},o.unstable_getCurrentPriorityLevel=function(){return v},o.unstable_next=function(X){switch(v){case 1:case 2:case 3:var k=3;break;default:k=v}var lt=v;v=k;try{return X()}finally{v=lt}},o.unstable_requestPaint=function(){E=!0},o.unstable_runWithPriority=function(X,k){switch(X){case 1:case 2:case 3:case 4:case 5:break;default:X=3}var lt=v;v=X;try{return k()}finally{v=lt}},o.unstable_scheduleCallback=function(X,k,lt){var nt=o.unstable_now();switch(typeof lt=="object"&&lt!==null?(lt=lt.delay,lt=typeof lt=="number"&&0<lt?nt+lt:nt):lt=nt,X){case 1:var ut=-1;break;case 2:ut=250;break;case 5:ut=1073741823;break;case 4:ut=1e4;break;default:ut=5e3}return ut=lt+ut,X={id:S++,callback:k,priorityLevel:X,startTime:lt,expirationTime:ut,sortIndex:-1},lt>nt?(X.sortIndex=lt,e(m,X),a(g)===null&&X===a(m)&&(N?(D(M),M=-1):N=!0,j(z,lt-nt))):(X.sortIndex=ut,e(g,X),R||y||(R=!0,O||(O=!0,rt()))),X},o.unstable_shouldYield=V,o.unstable_wrapCallback=function(X){var k=v;return function(){var lt=v;v=k;try{return X.apply(this,arguments)}finally{v=lt}}}})(zc)),zc}var Kp;function VS(){return Kp||(Kp=1,Ic.exports=GS()),Ic.exports}var Bc={exports:{}},An={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Qp;function XS(){if(Qp)return An;Qp=1;var o=Oc();function e(S){var _="https://react.dev/errors/"+S;if(1<arguments.length){_+="?args[]="+encodeURIComponent(arguments[1]);for(var v=2;v<arguments.length;v++)_+="&args[]="+encodeURIComponent(arguments[v])}return"Minified React error #"+S+"; visit "+_+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function a(){}var s={d:{f:a,r:function(){throw Error(e(522))},D:a,C:a,L:a,m:a,X:a,S:a,M:a},p:0,findDOMNode:null},u=Symbol.for("react.portal"),f=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(S,_,v){var y=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:u,key:y==null?null:y===d?d:""+y,children:S,containerInfo:_,implementation:v}}var g=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function m(S,_){if(S==="font")return"";if(typeof _=="string")return _==="use-credentials"?_:""}return An.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,An.browser=function(S){return{$$typeof:f,_reason:S}},An.createPortal=function(S,_){var v=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!_||_.nodeType!==1&&_.nodeType!==9&&_.nodeType!==11)throw Error(e(299));return h(S,_,null,v)},An.flushSync=function(S){var _=g.T,v=s.p;try{if(g.T=null,s.p=2,S)return S()}finally{g.T=_,s.p=v,s.d.f()}},An.preconnect=function(S,_){typeof S=="string"&&(_?(_=_.crossOrigin,_=typeof _=="string"?_==="use-credentials"?_:"":void 0):_=null,s.d.C(S,_))},An.prefetchDNS=function(S){typeof S=="string"&&s.d.D(S)},An.preinit=function(S,_){if(typeof S=="string"&&_&&typeof _.as=="string"){var v=_.as,y=m(v,_.crossOrigin),R=typeof _.integrity=="string"?_.integrity:void 0,N=typeof _.fetchPriority=="string"?_.fetchPriority:void 0;v==="style"?s.d.S(S,typeof _.precedence=="string"?_.precedence:void 0,{crossOrigin:y,integrity:R,fetchPriority:N}):v==="script"&&s.d.X(S,{crossOrigin:y,integrity:R,fetchPriority:N,nonce:typeof _.nonce=="string"?_.nonce:void 0})}},An.preinitModule=function(S,_){if(typeof S=="string")if(typeof _=="object"&&_!==null){if(_.as==null||_.as==="script"){var v=m(_.as,_.crossOrigin);s.d.M(S,{crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}}else _==null&&s.d.M(S)},An.preload=function(S,_){if(typeof S=="string"&&typeof _=="object"&&_!==null&&typeof _.as=="string"){var v=_.as,y=m(v,_.crossOrigin);s.d.L(S,v,{crossOrigin:y,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,type:typeof _.type=="string"?_.type:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0,referrerPolicy:typeof _.referrerPolicy=="string"?_.referrerPolicy:void 0,imageSrcSet:typeof _.imageSrcSet=="string"?_.imageSrcSet:void 0,imageSizes:typeof _.imageSizes=="string"?_.imageSizes:void 0,media:typeof _.media=="string"?_.media:void 0})}},An.preloadModule=function(S,_){if(typeof S=="string")if(_){var v=m(_.as,_.crossOrigin);s.d.m(S,{as:typeof _.as=="string"&&_.as!=="script"?_.as:void 0,crossOrigin:v,integrity:typeof _.integrity=="string"?_.integrity:void 0,nonce:typeof _.nonce=="string"?_.nonce:void 0,fetchPriority:typeof _.fetchPriority=="string"?_.fetchPriority:void 0})}else s.d.m(S)},An.requestFormReset=function(S){s.d.r(S)},An.unstable_batchedUpdates=function(S,_){return S(_)},An.useFormState=function(S,_,v){return g.H.useFormState(S,_,v)},An.useFormStatus=function(){return g.H.useHostTransitionStatus()},An.version="19.3.1",An}var Jp;function kS(){if(Jp)return Bc.exports;Jp=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Bc.exports=XS(),Bc.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var jp;function WS(){if(jp)return uo;jp=1;var o=VS(),e=Oc(),a=kS();function s(t){var n="https://react.dev/errors/"+t;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var i=2;i<arguments.length;i++)n+="&args[]="+encodeURIComponent(arguments[i])}return"Minified React error #"+t+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function u(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function f(t){for(var n=t,i=n;i&&!i.alternate;)n=i,(n.flags&4098)!==0&&(t=n.return),i=n.return;for(;n.return;)n=n.return;return n.tag===3?t:null}function d(t){if(t.tag===13){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function h(t){if(t.tag===31){var n=t.memoizedState;if(n===null&&(t=t.alternate,t!==null&&(n=t.memoizedState)),n!==null)return n.dehydrated}return null}function g(t){if(f(t)!==t)throw Error(s(188))}function m(t){var n=t.alternate;if(!n){if(n=f(t),n===null)throw Error(s(188));return n!==t?null:t}for(var i=t,r=n;;){var l=i.return;if(l===null)break;var c=l.alternate;if(c===null){if(r=l.return,r!==null){i=r;continue}break}if(l.child===c.child){for(c=l.child;c;){if(c===i)return g(l),t;if(c===r)return g(l),n;c=c.sibling}throw Error(s(188))}if(i.return!==r.return)i=l,r=c;else{for(var p=!1,b=l.child;b;){if(b===i){p=!0,i=l,r=c;break}if(b===r){p=!0,r=l,i=c;break}b=b.sibling}if(!p){for(b=c.child;b;){if(b===i){p=!0,i=c,r=l;break}if(b===r){p=!0,r=c,i=l;break}b=b.sibling}if(!p)throw Error(s(189))}}if(i.alternate!==r)throw Error(s(190))}if(i.tag!==3)throw Error(s(188));return i.stateNode.current===i?t:n}function S(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t;for(t=t.child;t!==null;){if(n=S(t),n!==null)return n;t=t.sibling}return null}function _(t,n,i,r,l,c){for(;t!==null;){if((t.tag===5||t.tag===27||t.tag===6)&&i(t,r,l,c)||(t.tag!==22||t.memoizedState===null)&&(n||t.tag!==5&&t.tag!==27)&&_(t.child,n,i,r,l,c))return!0;t=t.sibling}return!1}function v(t){for(t=t.return;t!==null;){if(t.tag===3||t.tag===5||t.tag===27)return t;t=t.return}return null}function y(t){var n=!1;for(t=t.return;t!==null&&(t.tag===4&&(n=!0),!(t.tag===3||t.tag===5||t.tag===27));)t=t.return;return n}function R(t){var n=[null,null],i=v(t);return i===null||N(n,t,i.child,{foundSelf:!1}),n}function N(t,n,i,r){for(;i!==null;){if(i===n)r.foundSelf=!0;else if(i.tag===5||i.tag===27||i.tag===6){if(r.foundSelf)return t[1]=i,!0;t[0]=i}else if((i.tag!==22||i.memoizedState===null)&&N(t,n,i.child,r))return!0;i=i.sibling}return!1}function E(t){switch(t.tag){case 5:case 27:case 6:return t.stateNode;case 3:return t.stateNode.containerInfo;default:throw Error(s(559))}}var x=null,D=null;function I(t,n,i){return t===i?!0:t===n?(x=t,!0):!1}function U(t,n,i){return t===i?(D=t,!1):t===n?(D!==null&&(x=t),!0):!1}function z(t){if(t===null)return null;do t=t===null?null:t.return;while(t&&t.tag!==5&&t.tag!==27&&t.tag!==3);return t||null}function O(t,n,i){for(var r=0,l=t;l;l=i(l))r++;l=0;for(var c=n;c;c=i(c))l++;for(;0<r-l;)t=i(t),r--;for(;0<l-r;)n=i(n),l--;for(;r--;){if(t===n||n!==null&&t===n.alternate)return t;t=i(t),n=i(n)}return null}var M=Object.assign,w=Symbol.for("react.element"),J=Symbol.for("react.transitional.element"),V=Symbol.for("react.portal"),Y=Symbol.for("react.fragment"),rt=Symbol.for("react.strict_mode"),ft=Symbol.for("react.profiler"),F=Symbol.for("react.consumer"),j=Symbol.for("react.context"),X=Symbol.for("react.forward_ref"),k=Symbol.for("react.suspense"),lt=Symbol.for("react.suspense_list"),nt=Symbol.for("react.memo"),ut=Symbol.for("react.lazy"),xt=Symbol.for("react.activity"),Vt=Symbol.for("react.legacy_hidden"),jt=Symbol.for("react.memo_cache_sentinel"),C=Symbol.for("react.view_transition"),Q=Symbol.for("react.recoverable"),St=Symbol.iterator;function Et(t){return t===null||typeof t!="object"?null:(t=St&&t[St]||t["@@iterator"],typeof t=="function"?t:null)}var yt=Symbol.for("react.client.reference");function Ft(t){if(t==null)return null;if(typeof t=="function")return t.$$typeof===yt?null:t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Y:return"Fragment";case ft:return"Profiler";case rt:return"StrictMode";case k:return"Suspense";case lt:return"SuspenseList";case xt:return"Activity";case C:return"ViewTransition"}if(typeof t=="object")switch(t.$$typeof){case V:return"Portal";case j:return t.displayName||"Context";case F:return(t._context.displayName||"Context")+".Consumer";case X:var n=t.render;return t=t.displayName,t||(t=n.displayName||n.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case nt:return n=t.displayName||null,n!==null?n:Ft(t.type)||"Memo";case ut:n=t._payload,t=t._init;try{return Ft(t(n))}catch{}}return null}var te=Array.isArray,Mt=e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ht=a.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ve={pending:!1,data:null,method:null,action:null},me=[],Qe=-1;function Pe(t){return{current:t}}function Ce(t){0>Qe||(t.current=me[Qe],me[Qe]=null,Qe--)}function ee(t,n){Qe++,me[Qe]=t.current,t.current=n}var un=Pe(null),Je=Pe(null),cn=Pe(null),Cn=Pe(null);function wn(t,n){switch(ee(cn,n),ee(Je,t),ee(un,null),n.nodeType){case 9:case 11:t=(t=n.documentElement)&&(t=t.namespaceURI)?Yv(t):0;break;default:if(t=n.tagName,n=n.namespaceURI)n=Yv(n),t=Zv(n,t);else switch(t){case"svg":t=1;break;case"math":t=2;break;default:t=0}}Ce(un),ee(un,t)}function W(){Ce(un),Ce(Je),Ce(cn)}function Bn(t){var n=t.memoizedState;n!==null&&(ro._currentValue=n.memoizedState,ee(Cn,t)),n=un.current;var i=Zv(n,t.type);n!==i&&(ee(Je,t),ee(un,i))}function Be(t){Je.current===t&&(Ce(un),Ce(Je)),Cn.current===t&&(Ce(Cn),ro._currentValue=ve)}var Xe,Pt;function ke(t){if(Xe===void 0)try{throw Error()}catch(i){var n=i.stack.trim().match(/\n( *(at )?)/);Xe=n&&n[1]||"",Pt=-1<i.stack.indexOf(`
    at`)?" (<anonymous>)":-1<i.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Xe+t+Pt}var Jt=!1;function ae(t,n){if(!t||Jt)return"";Jt=!0;var i=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var _t=function(){throw Error()};if(Object.defineProperty(_t.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(_t,[])}catch(zt){var q=zt}Reflect.construct(t,[],_t)}else{try{_t.call()}catch(zt){q=zt}_t=!1;try{var at=Object.getOwnPropertyDescriptor(t.prototype,"props");Object.defineProperty(t.prototype,"props",{configurable:!0,set:function(){throw Error()}}),_t=!0,new t}finally{_t&&(at!==void 0?Object.defineProperty(t.prototype,"props",at):delete t.prototype.props)}}}else{try{throw Error()}catch(zt){q=zt}(_t=t())&&typeof _t.catch=="function"&&_t.catch(function(){})}}catch(zt){if(zt&&q&&typeof zt.stack=="string")return[zt.stack,q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var l=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");l&&l.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var c=r.DetermineComponentFrameRoot(),p=c[0],b=c[1];if(p&&b){var P=p.split(`
`),K=b.split(`
`);for(l=r=0;r<P.length&&!P[r].includes("DetermineComponentFrameRoot");)r++;for(;l<K.length&&!K[l].includes("DetermineComponentFrameRoot");)l++;if(r===P.length||l===K.length)for(r=P.length-1,l=K.length-1;1<=r&&0<=l&&P[r]!==K[l];)l--;for(;1<=r&&0<=l;r--,l--)if(P[r]!==K[l]){if(r!==1||l!==1)do if(r--,l--,0>l||P[r]!==K[l]){var st=`
`+P[r].replace(" at new "," at ");return t.displayName&&st.includes("<anonymous>")&&(st=st.replace("<anonymous>",t.displayName)),st}while(1<=r&&0<=l);break}}}finally{Jt=!1,Error.prepareStackTrace=i}return(i=t?t.displayName||t.name:"")?ke(i):""}function L(t,n){switch(t.tag){case 26:case 27:case 5:return ke(t.type);case 16:return ke("Lazy");case 13:return t.child!==n&&n!==null?ke("Suspense Fallback"):ke("Suspense");case 19:return ke("SuspenseList");case 0:case 15:return ae(t.type,!1);case 11:return ae(t.type.render,!1);case 1:return ae(t.type,!0);case 31:return ke("Activity");case 30:return ke("ViewTransition");default:return""}}function T(t){try{var n="",i=null;do n+=L(t,i),i=t,t=t.return;while(t);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var tt=Object.prototype.hasOwnProperty,bt=o.unstable_scheduleCallback,vt=o.unstable_cancelCallback,wt=o.unstable_shouldYield,Lt=o.unstable_requestPaint,dt=o.unstable_now,mt=o.unstable_getCurrentPriorityLevel,Dt=o.unstable_ImmediatePriority,B=o.unstable_UserBlockingPriority,pt=o.unstable_NormalPriority,ht=o.unstable_LowPriority,Nt=o.unstable_IdlePriority,At=o.log,Ut=o.unstable_setDisableYieldValue,Kt=null,$t=null;function Tt(t){if(typeof At=="function"&&Ut(t),$t&&typeof $t.setStrictMode=="function")try{$t.setStrictMode(Kt,t)}catch{}}var kt=Math.clz32?Math.clz32:Ne,ue=Math.log,Bt=Math.LN2;function Ne(t){return t>>>=0,t===0?32:31-(ue(t)/Bt|0)|0}var $e=256,ai=262144,Cr=4194304;function Li(t){var n=t&42;if(n!==0)return n;switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return t&-t;case 262144:case 524288:case 1048576:case 2097152:return t&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return t&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return t}}function vs(t,n,i){var r=t.pendingLanes;if(r===0)return 0;var l=0,c=t.suspendedLanes,p=t.pingedLanes;t=t.warmLanes;var b=r&134217727;return b!==0?(r=b&~c,r!==0?l=Li(r):(p&=b,p!==0?l=Li(p):i||(i=b&~t,i!==0&&(l=Li(i))))):(b=r&~c,b!==0?l=Li(b):p!==0?l=Li(p):i||(i=r&~t,i!==0&&(l=Li(i)))),l===0?0:n!==0&&n!==l&&(n&c)===0&&(c=l&-l,i=n&-n,c>=i||c===32&&(i&4194048)!==0)?n:l}function ka(t,n){return(t.pendingLanes&~(t.suspendedLanes&~t.pingedLanes)&n)===0}function Ro(t,n){(n&8)!==0&&(n|=n&32);var i=t.entangledLanes;if(i!==0)for(t=t.entanglements,i&=n;0<i;){var r=31-kt(i),l=1<<r;n|=t[r],i&=~l}return n}function ga(t,n){switch(t){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ss(){var t=Cr;return Cr<<=1,(Cr&62914560)===0&&(Cr=4194304),t}function xs(t){for(var n=[],i=0;31>i;i++)n.push(t);return n}function Wa(t,n){t.pendingLanes|=n,n!==268435456&&(t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0)}function Ms(t,n,i,r,l,c){var p=t.pendingLanes;t.pendingLanes=i,t.suspendedLanes=0,t.pingedLanes=0,t.warmLanes=0,t.expiredLanes&=i,t.entangledLanes&=i,t.errorRecoveryDisabledLanes&=i,t.shellSuspendCounter=0;var b=t.entanglements,P=t.expirationTimes,K=t.hiddenUpdates;for(i=p&~i;0<i;){var st=31-kt(i),_t=1<<st;b[st]=0,P[st]=-1;var q=K[st];if(q!==null)for(K[st]=null,st=0;st<q.length;st++){var at=q[st];at!==null&&(at.lane&=-536870913)}i&=~_t}r!==0&&Co(t,r,0),c!==0&&l===0&&t.tag!==0&&(t.suspendedLanes|=c&~(p&~n))}function Co(t,n,i){t.pendingLanes|=n,t.suspendedLanes&=~n;var r=31-kt(n);t.entangledLanes|=n,t.entanglements[r]=t.entanglements[r]|1073741824|i&261930}function wo(t,n){var i=t.entangledLanes|=n;for(t=t.entanglements;i;){var r=31-kt(i),l=1<<r;l&n|t[r]&n&&(t[r]|=n),i&=~l}}function qa(t,n){var i=n&-n;return i=(i&42)!==0?1:Do(i),(i&(t.suspendedLanes|n))!==0?0:i}function Do(t){switch(t){case 2:t=1;break;case 8:t=4;break;case 32:t=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:t=128;break;case 268435456:t=134217728;break;default:t=0}return t}function Es(t){return t&=-t,2<t?8<t?(t&134217727)!==0?32:268435456:8:2}function No(){var t=Ht.p;return t!==0?t:(t=window.event,t===void 0?32:NS(t.type))}function du(t,n){var i=Ht.p;try{return Ht.p=t,n()}finally{Ht.p=i}}var Oi=Math.random().toString(36).slice(2),Sn="__reactFiber$"+Oi,Dn="__reactProps$"+Oi,A="__reactContainer$"+Oi,H="__reactEvents$"+Oi,ot="__reactListeners$"+Oi,et="__reactHandles$"+Oi,it="__reactResources$"+Oi,Rt="__reactMarker$"+Oi,Xt="__reactLoad$"+Oi;function Ct(t){delete t[Sn],delete t[Dn],delete t[ot],delete t[et]}function It(t){var n;if(n=t[Sn])return n;for(var i=t.parentNode;i;){if(n=i[A]||i[Sn]){if(i=n.alternate,n.child!==null||i!==null&&i.child!==null)for(t=fS(t);t!==null;){if(i=t[Sn])return i;t=fS(t)}return n}t=i,i=t.parentNode}return null}function qt(t){if(t=t[Sn]||t[A]){var n=t.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return t}return null}function ne(t){var n=t.tag;if(n===5||n===26||n===27||n===6)return t.stateNode;throw Error(s(33))}function ce(t){var n=t[it];return n||(n=t[it]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Ot(t){t[Rt]=!0}function ge(t){t[Xt]=void 0}var tn=new Set,Fe={};function be(t,n){en(t,n),en(t+"Capture",n)}function en(t,n){for(Fe[t]=n,t=0;t<n.length;t++)tn.add(n[t])}var Yt=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),En={},Ae={};function _a(t){return tt.call(Ae,t)?!0:tt.call(En,t)?!1:Yt.test(t)?Ae[t]=!0:(En[t]=!0,!1)}var re=!1;function wr(){var t=re;return re=!1,t}function ri(t,n,i){if(_a(n))if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":t.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){t.removeAttribute(n);return}}t.setAttribute(n,i)}}function gi(t,n,i){if(i===null)t.removeAttribute(n);else{switch(typeof i){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(n);return}t.setAttribute(n,i)}}function fe(t,n,i,r){if(r===null)t.removeAttribute(i);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":t.removeAttribute(i);return}t.setAttributeNS(n,i,r)}}function Ue(t){switch(typeof t){case"bigint":case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Zn(t){var n=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function Ke(t,n,i){var r=Object.getOwnPropertyDescriptor(t.constructor.prototype,n);if(!t.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var l=r.get,c=r.set;return Object.defineProperty(t,n,{configurable:!0,get:function(){return l.call(this)},set:function(p){i=""+p,c.call(this,p)}}),Object.defineProperty(t,n,{enumerable:r.enumerable}),{getValue:function(){return i},setValue:function(p){i=""+p},stopTracking:function(){t._valueTracker=null,delete t[n]}}}}function rn(t){if(!t._valueTracker){var n=Zn(t)?"checked":"value";t._valueTracker=Ke(t,n,""+t[n])}}function _i(t){if(!t)return!1;var n=t._valueTracker;if(!n)return!0;var i=n.getValue(),r="";return t&&(r=Zn(t)?t.checked?"true":"false":t.value),t=r,t!==i?(n.setValue(t),!0):!1}var hu=/[\n"\\]/g;function vi(t){return t.replace(hu,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Md(t,n,i,r,l,c,p,b){t.name="",p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"?t.type=p:t.removeAttribute("type"),n!=null?p==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+Ue(n)):t.value!==""+Ue(n)&&(t.value=""+Ue(n)):p!=="submit"&&p!=="reset"||t.removeAttribute("value"),n!=null?p==="number"&&t.value==n?Ed(t,Ue(t.value)):Ed(t,Ue(n)):i!=null?Ed(t,Ue(i)):r!=null&&t.removeAttribute("value"),l==null&&c!=null&&(t.defaultChecked=!!c),l!=null&&(t.checked=l&&typeof l!="function"&&typeof l!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?t.name=""+Ue(b):t.removeAttribute("name")}function Ig(t,n,i,r,l,c,p,b){if(c!=null&&typeof c!="function"&&typeof c!="symbol"&&typeof c!="boolean"&&(t.type=c),n!=null||i!=null){if(!(c!=="submit"&&c!=="reset"||n!=null)){rn(t);return}i=i!=null?""+Ue(i):"",n=n!=null?""+Ue(n):i,b||n===t.value||(t.value=n),t.defaultValue=n}r=r??l,r=typeof r!="function"&&typeof r!="symbol"&&!!r,t.checked=b?t.checked:!!r,t.defaultChecked=!!r,p!=null&&typeof p!="function"&&typeof p!="symbol"&&typeof p!="boolean"&&(t.name=p),rn(t)}function Ed(t,n){t.defaultValue!==""+n&&(t.defaultValue=""+n)}function ys(t,n,i,r){if(t=t.options,n){n={};for(var l=0;l<i.length;l++)n["$"+i[l]]=!0;for(i=0;i<t.length;i++)l=n.hasOwnProperty("$"+t[i].value),t[i].selected!==l&&(t[i].selected=l),l&&r&&(t[i].defaultSelected=!0)}else{for(i=""+Ue(i),n=null,l=0;l<t.length;l++){if(t[l].value===i){t[l].selected=!0,r&&(t[l].defaultSelected=!0);return}n!==null||t[l].disabled||(n=t[l])}n!==null&&(n.selected=!0)}}function zg(t,n,i){if(n!=null&&(n=""+Ue(n),n!==t.value&&(t.value=n),i==null)){t.defaultValue!==n&&(t.defaultValue=n);return}t.defaultValue=i!=null?""+Ue(i):""}function Bg(t,n,i,r){if(n==null){if(r!=null){if(i!=null)throw Error(s(92));if(te(r)){if(1<r.length)throw Error(s(93));r=r[0]}i=r}i==null&&(i=""),n=i}i=Ue(n),t.defaultValue=i,r=t.textContent,r===i&&r!==""&&r!==null&&(t.value=r),rn(t)}function Ts(t,n){if(n){var i=t.firstChild;if(i&&i===t.lastChild&&i.nodeType===3){i.nodeValue=n;return}}t.textContent=n}var Pb=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Fg(t,n,i){var r=n.indexOf("--")===0;i==null||typeof i=="boolean"||i===""?r?t.setProperty(n,""):n==="float"?t.cssFloat="":t[n]="":r?t.setProperty(n,i):typeof i!="number"||i===0||Pb.has(n)?n==="float"?t.cssFloat=i:t[n]=(""+i).trim():t[n]=i+"px"}function Hg(t,n,i){if(n!=null&&typeof n!="object")throw Error(s(62));if(t=t.style,i!=null){for(var r in i)!i.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?t.setProperty(r,""):r==="float"?t.cssFloat="":t[r]="",re=!0);for(var l in n)r=n[l],n.hasOwnProperty(l)&&i[l]!==r&&(Fg(t,l,r),re=!0)}else for(var c in n)n.hasOwnProperty(c)&&Fg(t,c,n[c])}function yd(t){if(t.indexOf("-")===-1)return!1;switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ib=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),zb=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function pu(t){return zb.test(""+t)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":t}function Qi(){}var Td=null;function bd(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var bs=null,As=null;function Gg(t){var n=qt(t);if(n&&(t=n.stateNode)){var i=t[Dn]||null;t:switch(t=n.stateNode,n.type){case"input":if(Md(t,i.value,i.defaultValue,i.defaultValue,i.checked,i.defaultChecked,i.type,i.name),n=i.name,i.type==="radio"&&n!=null){for(i=t;i.parentNode;)i=i.parentNode;for(i=i.querySelectorAll('input[name="'+vi(""+n)+'"][type="radio"]'),n=0;n<i.length;n++){var r=i[n];if(r!==t&&r.form===t.form){var l=r[Dn]||null;if(!l)throw Error(s(90));Md(r,l.value,l.defaultValue,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name)}}for(n=0;n<i.length;n++)r=i[n],r.form===t.form&&_i(r)}break t;case"textarea":zg(t,i.value,i.defaultValue);break t;case"select":n=i.value,n!=null&&ys(t,!!i.multiple,n,!1)}}}var Ad=!1;function Vg(t,n,i){if(Ad)return t(n,i);Ad=!0;try{var r=t(n);return r}finally{if(Ad=!1,(bs!==null||As!==null)&&(pc(),bs&&(n=bs,t=As,As=bs=null,Gg(n),t)))for(n=0;n<t.length;n++)Gg(t[n])}}function Uo(t,n){var i=t.stateNode;if(i===null)return null;var r=i[Dn]||null;if(r===null)return null;i=r[n];t:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break t;default:t=!1}if(t)return null;if(i&&typeof i!="function")throw Error(s(231,n,typeof i));return i}var va=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Rd=!1;if(va)try{var Lo={};Object.defineProperty(Lo,"passive",{get:function(){Rd=!0}}),window.addEventListener("test",Lo,Lo),window.removeEventListener("test",Lo,Lo)}catch{Rd=!1}var Ya=null,Cd=null,mu=null;function Xg(){if(mu)return mu;var t,n=Cd,i=n.length,r,l="value"in Ya?Ya.value:Ya.textContent,c=l.length;for(t=0;t<i&&n[t]===l[t];t++);var p=i-t;for(r=1;r<=p&&n[i-r]===l[c-r];r++);return mu=l.slice(t,1<r?1-r:void 0)}function gu(t){var n=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&n===13&&(t=13)):t=n,t===10&&(t=13),32<=t||t===13?t:0}function _u(){return!0}function kg(){return!1}function Xn(t){function n(i,r,l,c,p){this._reactName=i,this._targetInst=l,this.type=r,this.nativeEvent=c,this.target=p,this.currentTarget=null;for(var b in t)t.hasOwnProperty(b)&&(i=t[b],this[b]=i?i(c):c[b]);return this.isDefaultPrevented=(c.defaultPrevented!=null?c.defaultPrevented:c.returnValue===!1)?_u:kg,this.isPropagationStopped=kg,this}return M(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var i=this.nativeEvent;i&&(i.preventDefault?i.preventDefault():typeof i.returnValue!="unknown"&&(i.returnValue=!1),this.isDefaultPrevented=_u)},stopPropagation:function(){var i=this.nativeEvent;i&&(i.stopPropagation?i.stopPropagation():typeof i.cancelBubble!="unknown"&&(i.cancelBubble=!0),this.isPropagationStopped=_u)},persist:function(){},isPersistent:_u}),n}var Za={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},vu=Xn(Za),Oo=M({},Za,{view:0,detail:0}),Bb=Xn(Oo),wd,Dd,Po,Su=M({},Oo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Ud,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Po&&(Po&&t.type==="mousemove"?(wd=t.screenX-Po.screenX,Dd=t.screenY-Po.screenY):Dd=wd=0,Po=t),wd)},movementY:function(t){return"movementY"in t?t.movementY:Dd}}),Wg=Xn(Su),Fb=M({},Su,{dataTransfer:0}),Hb=Xn(Fb),Gb=M({},Oo,{relatedTarget:0}),Nd=Xn(Gb),Vb=M({},Za,{animationName:0,elapsedTime:0,pseudoElement:0}),Xb=Xn(Vb),kb=M({},Za,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),Wb=Xn(kb),qb=M({},Za,{data:0}),qg=Xn(qb),Yb={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Zb={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Kb={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Qb(t){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(t):(t=Kb[t])?!!n[t]:!1}function Ud(){return Qb}var Jb=M({},Oo,{key:function(t){if(t.key){var n=Yb[t.key]||t.key;if(n!=="Unidentified")return n}return t.type==="keypress"?(t=gu(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Zb[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Ud,charCode:function(t){return t.type==="keypress"?gu(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?gu(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),jb=Xn(Jb),$b=M({},Su,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Yg=Xn($b),tA=M({},Za,{submitter:0}),eA=Xn(tA),nA=M({},Oo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Ud}),iA=Xn(nA),aA=M({},Za,{propertyName:0,elapsedTime:0,pseudoElement:0}),rA=Xn(aA),sA=M({},Su,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),oA=Xn(sA),lA=M({},Za,{newState:0,oldState:0,source:0}),uA=Xn(lA),cA=[9,13,27,32],Ld=va&&"CompositionEvent"in window,Io=null;va&&"documentMode"in document&&(Io=document.documentMode);var fA=va&&"TextEvent"in window&&!Io,Zg=va&&(!Ld||Io&&8<Io&&11>=Io),Kg=" ",Qg=!1;function Jg(t,n){switch(t){case"keyup":return cA.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function jg(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Rs=!1;function dA(t,n){switch(t){case"compositionend":return jg(n);case"keypress":return n.which!==32?null:(Qg=!0,Kg);case"textInput":return t=n.data,t===Kg&&Qg?null:t;default:return null}}function hA(t,n){if(Rs)return t==="compositionend"||!Ld&&Jg(t,n)?(t=Xg(),mu=Cd=Ya=null,Rs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return Zg&&n.locale!=="ko"?null:n.data;default:return null}}var pA={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function $g(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n==="input"?!!pA[t.type]:n==="textarea"}function t0(t,n,i,r){bs?As?As.push(r):As=[r]:bs=r,n=xc(n,"onChange"),0<n.length&&(i=new vu("onChange","change",null,i,r),t.push({event:i,listeners:n}))}var zo=null,Bo=null;function mA(t){Gv(t,0)}function xu(t){var n=ne(t);if(_i(n))return t}function e0(t,n){if(t==="change")return n}var n0=!1;if(va){var Od;if(va){var Pd="oninput"in document;if(!Pd){var i0=document.createElement("div");i0.setAttribute("oninput","return;"),Pd=typeof i0.oninput=="function"}Od=Pd}else Od=!1;n0=Od&&(!document.documentMode||9<document.documentMode)}function a0(){zo&&(zo.detachEvent("onpropertychange",r0),Bo=zo=null)}function r0(t){if(t.propertyName==="value"&&xu(Bo)){var n=[];t0(n,Bo,t,bd(t)),Vg(mA,n)}}function gA(t,n,i){t==="focusin"?(a0(),zo=n,Bo=i,zo.attachEvent("onpropertychange",r0)):t==="focusout"&&a0()}function _A(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return xu(Bo)}function vA(t,n){if(t==="click")return xu(n)}function SA(t,n){if(t==="input"||t==="change")return xu(n)}function xA(t,n){return t===n&&(t!==0||1/t===1/n)||t!==t&&n!==n}var si=typeof Object.is=="function"?Object.is:xA;function Fo(t,n){if(si(t,n))return!0;if(typeof t!="object"||t===null||typeof n!="object"||n===null)return!1;var i=Object.keys(t),r=Object.keys(n);if(i.length!==r.length)return!1;for(r=0;r<i.length;r++){var l=i[r];if(!tt.call(n,l)||!si(t[l],n[l]))return!1}return!0}function Id(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function s0(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function o0(t,n){var i=s0(t);t=0;for(var r;i;){if(i.nodeType===3){if(r=t+i.textContent.length,t<=n&&r>=n)return{node:i,offset:n-t};t=r}t:{for(;i;){if(i.nextSibling){i=i.nextSibling;break t}i=i.parentNode}i=void 0}i=s0(i)}}function l0(t,n){return t&&n?t===n?!0:t&&t.nodeType===3?!1:n&&n.nodeType===3?l0(t,n.parentNode):"contains"in t?t.contains(n):t.compareDocumentPosition?!!(t.compareDocumentPosition(n)&16):!1:!1}function u0(t){t=t!=null&&t.ownerDocument!=null&&t.ownerDocument.defaultView!=null?t.ownerDocument.defaultView:window;for(var n=Id(t.document);n instanceof t.HTMLIFrameElement;){try{var i=typeof n.contentWindow.location.href=="string"}catch{i=!1}if(i)t=n.contentWindow;else break;n=Id(t.document)}return n}function zd(t){var n=t&&t.nodeName&&t.nodeName.toLowerCase();return n&&(n==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||n==="textarea"||t.contentEditable==="true")}var MA=va&&"documentMode"in document&&11>=document.documentMode,Cs=null,Bd=null,Ho=null,Fd=!1;function c0(t,n,i){var r=i.window===i?i.document:i.nodeType===9?i:i.ownerDocument;Fd||Cs==null||Cs!==Id(r)||(r=Cs,"selectionStart"in r&&zd(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Ho&&Fo(Ho,r)||(Ho=r,r=xc(Bd,"onSelect"),0<r.length&&(n=new vu("onSelect","select",null,n,i),t.push({event:n,listeners:r}),n.target=Cs)))}function Dr(t,n){var i={};return i[t.toLowerCase()]=n.toLowerCase(),i["Webkit"+t]="webkit"+n,i["Moz"+t]="moz"+n,i}var ws={animationend:Dr("Animation","AnimationEnd"),animationiteration:Dr("Animation","AnimationIteration"),animationstart:Dr("Animation","AnimationStart"),transitionrun:Dr("Transition","TransitionRun"),transitionstart:Dr("Transition","TransitionStart"),transitioncancel:Dr("Transition","TransitionCancel"),transitionend:Dr("Transition","TransitionEnd")},Hd={},f0={};va&&(f0=document.createElement("div").style,"AnimationEvent"in window||(delete ws.animationend.animation,delete ws.animationiteration.animation,delete ws.animationstart.animation),"TransitionEvent"in window||delete ws.transitionend.transition);function Nr(t){if(Hd[t])return Hd[t];if(!ws[t])return t;var n=ws[t],i;for(i in n)if(n.hasOwnProperty(i)&&i in f0)return Hd[t]=n[i];return t}var d0=Nr("animationend"),h0=Nr("animationiteration"),p0=Nr("animationstart"),EA=Nr("transitionrun"),yA=Nr("transitionstart"),TA=Nr("transitioncancel"),m0=Nr("transitionend"),g0=new Map,Gd="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Gd.push("scrollEnd");function Pi(t,n){g0.set(t,n),be(n,[t])}var bA=0;function Sa(t,n){if(t.name!=null&&t.name!=="auto")return t.name;if(n.autoName!==null)return n.autoName;t=Fi.identifierPrefix;var i=bA++;return t="_"+t+"t_"+i.toString(32)+"_",n.autoName=t}function _0(t){if(t==null||typeof t=="string")return t;var n=null,i=Ks;if(i!==null)for(var r=0;r<i.length;r++){var l=t[i[r]];if(l!=null){if(l==="none")return"none";n=n==null?l:n+(" "+l)}}return n??t.default}function xa(t,n){return t=_0(t),n=_0(n),n==null?t==="auto"?null:t:n==="auto"?null:n}var Mu=typeof reportError=="function"?reportError:function(t){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof t=="object"&&t!==null&&typeof t.message=="string"?String(t.message):String(t),error:t});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",t);return}console.error(t)},Si=[],Ds=0,Vd=0;function Eu(){for(var t=Ds,n=Vd=Ds=0;n<t;){var i=Si[n];Si[n++]=null;var r=Si[n];Si[n++]=null;var l=Si[n];Si[n++]=null;var c=Si[n];if(Si[n++]=null,r!==null&&l!==null){var p=r.pending;p===null?l.next=l:(l.next=p.next,p.next=l),r.pending=l}c!==0&&v0(i,l,c)}}function yu(t,n,i,r){Si[Ds++]=t,Si[Ds++]=n,Si[Ds++]=i,Si[Ds++]=r,Vd|=r,t.lanes|=r,t=t.alternate,t!==null&&(t.lanes|=r)}function Xd(t,n,i,r){return yu(t,n,i,r),Tu(t)}function Ur(t,n){return yu(t,null,null,n),Tu(t)}function v0(t,n,i){t.lanes|=i;var r=t.alternate;r!==null&&(r.lanes|=i);for(var l=!1,c=t.return;c!==null;)c.childLanes|=i,r=c.alternate,r!==null&&(r.childLanes|=i),c.tag===22&&(t=c.stateNode,t===null||t._visibility&1||(l=!0)),t=c,c=c.return;return t.tag===3?(c=t.stateNode,l&&n!==null&&(l=31-kt(i),t=c.hiddenUpdates,r=t[l],r===null?t[l]=[n]:r.push(n),n.lane=i|536870912),c):null}function Tu(t){if(50<ll)throw ll=0,hc=null,Error(s(185));for(var n=t.return;n!==null;)t=n,n=t.return;return t.tag===3?t.stateNode:null}var Ns={};function AA(t,n,i,r){this.tag=t,this.key=i,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Kn(t,n,i,r){return new AA(t,n,i,r)}function kd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function Ma(t,n){var i=t.alternate;return i===null?(i=Kn(t.tag,n,t.key,t.mode),i.elementType=t.elementType,i.type=t.type,i.stateNode=t.stateNode,i.alternate=t,t.alternate=i):(i.pendingProps=n,i.type=t.type,i.flags=0,i.subtreeFlags=0,i.deletions=null),i.flags=t.flags&1206910976,i.childLanes=t.childLanes,i.lanes=t.lanes,i.child=t.child,i.memoizedProps=t.memoizedProps,i.memoizedState=t.memoizedState,i.updateQueue=t.updateQueue,n=t.dependencies,i.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},i.sibling=t.sibling,i.index=t.index,i.ref=t.ref,i.refCleanup=t.refCleanup,i}function S0(t,n){t.flags&=1206910978;var i=t.alternate;return i===null?(t.childLanes=0,t.lanes=n,t.child=null,t.subtreeFlags=0,t.memoizedProps=null,t.memoizedState=null,t.updateQueue=null,t.dependencies=null,t.stateNode=null):(t.childLanes=i.childLanes,t.lanes=i.lanes,t.child=i.child,t.subtreeFlags=0,t.deletions=null,t.memoizedProps=i.memoizedProps,t.memoizedState=i.memoizedState,t.updateQueue=i.updateQueue,t.type=i.type,n=i.dependencies,t.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),t}function bu(t,n,i,r,l,c){var p=0;if(r=t,typeof r=="function")kd(r)&&(p=1);else if(typeof r=="string")p=tR(t,i,un.current)?26:t==="html"||t==="head"||t==="body"?27:5;else t:switch(r){case xt:return t=Kn(31,i,n,l),t.elementType=xt,t.lanes=c,t;case Y:return Lr(i.children,l,c,n);case rt:p=8,l|=24;break;case ft:return t=Kn(12,i,n,l|2),t.elementType=ft,t.lanes=c,t;case k:return t=Kn(13,i,n,l),t.elementType=k,t.lanes=c,t;case lt:return t=Kn(19,i,n,l),t.elementType=lt,t.lanes=c,t;case Vt:case C:return t=l|32,t=Kn(30,i,n,t),t.elementType=C,t.lanes=c,t.stateNode={autoName:null,paired:null,clones:null,ref:null},t;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case j:p=10;break t;case F:p=9;break t;case X:p=11;break t;case nt:p=14;break t;case ut:p=16,r=null;break t}p=29,i=Error(s(130,t===null?"null":typeof t,"")),r=null}return n=Kn(p,i,n,l),n.elementType=t,n.type=r,n.lanes=c,n}function Lr(t,n,i,r){return t=Kn(7,t,r,n),t.lanes=i,t}function Wd(t,n,i){return t=Kn(6,t,null,n),t.lanes=i,t}function x0(t){var n=Kn(18,null,null,0);return n.stateNode=t,n}function qd(t,n,i){return n=Kn(4,t.children!==null?t.children:[],t.key,n),n.lanes=i,n.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},n}var M0=new WeakMap;function xi(t,n){if(typeof t=="object"&&t!==null){var i=M0.get(t);return i!==void 0?i:(n={value:t,source:n,stack:T(n)},M0.set(t,n),n)}return{value:t,source:n,stack:T(n)}}var Us=[],Ls=0,Au=null,Go=0,Mi=[],Ei=0,Ka=null,Ji=1,ji="";function Ea(t,n){Us[Ls++]=Go,Us[Ls++]=Au,Au=t,Go=n}function E0(t,n,i){Mi[Ei++]=Ji,Mi[Ei++]=ji,Mi[Ei++]=Ka,Ka=t;var r=Ji;t=ji;var l=32-kt(r)-1;r&=~(1<<l),i+=1;var c=32-kt(n)+l;if(30<c){var p=l-l%5;c=(r&(1<<p)-1).toString(32),r>>=p,l-=p,Ji=1<<32-kt(n)+l|i<<l|r,ji=c+t}else Ji=1<<c|i<<l|r,ji=t}function Ru(t){t.return!==null&&(Ea(t,1),E0(t,1,0))}function Yd(t){for(;t===Au;)Au=Us[--Ls],Us[Ls]=null,Go=Us[--Ls],Us[Ls]=null;for(;t===Ka;)Ka=Mi[--Ei],Mi[Ei]=null,ji=Mi[--Ei],Mi[Ei]=null,Ji=Mi[--Ei],Mi[Ei]=null}function y0(t,n){Mi[Ei++]=Ji,Mi[Ei++]=ji,Mi[Ei++]=Ka,Ji=n.id,ji=n.overflow,Ka=t}var yn=null,Ye=null,_e=!1,Qa=null,yi=!1,Zd=Error(s(519));function Ja(t){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Vo(xi(n,t)),Zd}function T0(t){var n=t.stateNode,i=t.type,r=t.memoizedProps;switch(n[Sn]=t,n[Dn]=r,i){case"dialog":xe("cancel",n),xe("close",n);break;case"iframe":case"object":case"embed":xe("load",n);break;case"video":case"audio":for(i=0;i<cl.length;i++)xe(cl[i],n);break;case"source":xe("error",n);break;case"img":case"image":case"link":xe("error",n),xe("load",n);break;case"details":xe("toggle",n);break;case"input":xe("invalid",n),Ig(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":xe("invalid",n);break;case"textarea":xe("invalid",n),Bg(n,r.value,r.defaultValue,r.children)}i=r.children,typeof i!="string"&&typeof i!="number"&&typeof i!="bigint"||n.textContent===""+i||r.suppressHydrationWarning===!0||Wv(n.textContent,i)?(r.popover!=null&&(xe("beforetoggle",n),xe("toggle",n)),r.onScroll!=null&&xe("scroll",n),r.onScrollEnd!=null&&xe("scrollend",n),r.onClick!=null&&(n.onclick=Qi),n=!0):n=!1,n||Ja(t,!0)}function Cu(t){for(yn=t.return;yn;)switch(yn.tag){case 5:case 31:case 13:yi=!1;return;case 27:case 3:yi=!0;return;default:yn=yn.return}}function Os(t){if(t!==yn)return!1;if(!_e)return Cu(t),_e=!0,!1;var n=t.tag,i;if((i=n!==3&&n!==27)&&((i=n===5)&&(i=t.type,i=!(i!=="form"&&i!=="button")||Tp(t.type,t.memoizedProps)),i=!i),i&&Ye&&Ja(t),Cu(t),n===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ye=cS(t)}else if(n===31){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(317));Ye=cS(t)}else n===27?(n=Ye,hr(t.type)?(t=Lp,Lp=null,Ye=t):Ye=n):Ye=yn?bi(t.stateNode.nextSibling):null;return!0}function Or(){Ye=yn=null,_e=!1}function Kd(){var t=Qa;return t!==null&&(jn===null?jn=t:jn.push.apply(jn,t),Qa=null),t}function Vo(t){Qa===null?Qa=[t]:Qa.push(t)}var Qd=Pe(null),Pr=null,ya=null;function ja(t,n,i){ee(Qd,n._currentValue),n._currentValue=i}function Ta(t){t._currentValue=Qd.current,Ce(Qd)}function wu(t,n,i){for(;t!==null;){var r=t.alternate;if((t.childLanes&n)!==n?(t.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),t===i)break;t=t.return}}function Jd(t,n,i,r){var l=t.child;for(l!==null&&(l.return=t);l!==null;){var c=l.dependencies;if(c!==null){var p=l.child;c=c.firstContext;t:for(;c!==null;){var b=c;c=l;for(var P=0;P<n.length;P++)if(b.context===n[P]){c.lanes|=i,b=c.alternate,b!==null&&(b.lanes|=i),wu(c.return,i,t),r||(p=null);break t}c=b.next}}else if(l.tag===18){if(p=l.return,p===null)throw Error(s(341));p.lanes|=i,c=p.alternate,c!==null&&(c.lanes|=i),wu(p,i,t),p=null}else l.tag===13&&l.memoizedState!==null&&l.memoizedState.dehydrated===null?(l.lanes|=i,p=l.alternate,p!==null&&(p.lanes|=i),wu(l.return,i,t),p=l.child,p=p!==null?p.sibling:null):p=l.child;if(p!==null)p.return=l;else for(p=l;p!==null;){if(p===t){p=null;break}if(l=p.sibling,l!==null){l.return=p.return,p=l;break}p=p.return}l=p}}function Ir(t,n,i,r){t=null;for(var l=n,c=!1;l!==null;){if(!c){if((l.flags&524288)!==0)c=!0;else if((l.flags&262144)!==0)break}if(l.tag===10){var p=l.alternate;if(p===null)throw Error(s(387));if(p=p.memoizedProps,p!==null){var b=l.type;si(l.pendingProps.value,p.value)||(t!==null?t.push(b):t=[b])}}else if(l===Cn.current){if(p=l.alternate,p===null)throw Error(s(387));p.memoizedState.memoizedState!==l.memoizedState.memoizedState&&(t!==null?t.push(ro):t=[ro])}l=l.return}return t!==null&&Jd(n,t,i,r),n.flags|=262144,t!==null}function Du(t){for(t=t.firstContext;t!==null;){if(!si(t.context._currentValue,t.memoizedValue))return!0;t=t.next}return!1}function zr(t){Pr=t,ya=null,t=t.dependencies,t!==null&&(t.firstContext=null)}function Nn(t){return b0(Pr,t)}function Nu(t,n){return Pr===null&&zr(t),b0(t,n)}function b0(t,n){var i=n._currentValue;if(n={context:n,memoizedValue:i,next:null},ya===null){if(t===null)throw Error(s(308));ya=n,t.dependencies={lanes:0,firstContext:n},t.flags|=524288}else ya=ya.next=n;return i}var RA=typeof AbortController<"u"?AbortController:function(){var t=[],n=this.signal={aborted:!1,addEventListener:function(i,r){t.push(r)}};this.abort=function(){n.aborted=!0,t.forEach(function(i){return i()})}},CA=o.unstable_scheduleCallback,wA=o.unstable_NormalPriority,hn={$$typeof:j,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function jd(){return{controller:new RA,data:new Map,refCount:0}}function Xo(t){t.refCount--,t.refCount===0&&CA(wA,function(){t.controller.abort()})}function A0(t,n){if((t.pendingLanes&4194048)!==0){var i=t.transitionTypes;for(i===null&&(i=t.transitionTypes=[]),t=0;t<n.length;t++){var r=n[t];i.indexOf(r)===-1&&i.push(r)}}}var ko=null;function DA(t){var n=t.transitionTypes;return t.transitionTypes=null,n}var Wo=null,$d=0,Br=0,Ps=null;function NA(t,n){if(Wo===null){var i=Wo=[];$d=0,Br=mp(),Ps={status:"pending",value:void 0,then:function(r){i.push(r)}}}return $d++,n.then(R0,R0),n}function R0(){if(--$d===0&&(ko=null,Wo!==null)){Ps!==null&&(Ps.status="fulfilled");var t=Wo;Wo=null,Br=0,Ps=null;for(var n=0;n<t.length;n++)(0,t[n])()}}function UA(t,n){var i=[],r={status:"pending",value:null,reason:null,then:function(l){i.push(l)}};return t.then(function(){r.status="fulfilled",r.value=n;for(var l=0;l<i.length;l++)(0,i[l])(n)},function(l){for(r.status="rejected",r.reason=l,l=0;l<i.length;l++)(0,i[l])(void 0)}),r}var C0=Mt.S;Mt.S=function(t,n){if(xv=dt(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&NA(t,n),ko!==null)for(var i=$s;i!==null;)A0(i,ko),i=i.next;if(i=t.types,i!==null){for(var r=$s;r!==null;)A0(r,i),r=r.next;if(Br!==0){r=ko,r===null&&(r=ko=[]);for(var l=0;l<i.length;l++){var c=i[l];r.indexOf(c)===-1&&r.push(c)}}}C0!==null&&C0(t,n)};var Fr=Pe(null);function th(){var t=Fr.current;return t!==null?t:qe.pooledCache}function Uu(t,n){n===null?ee(Fr,Fr.current):ee(Fr,n.pool)}function w0(){var t=th();return t===null?null:{parent:hn._currentValue,pool:t}}var Is=Error(s(460)),eh=Error(s(474)),Lu=Error(s(542)),Ou={then:function(){}};function D0(t){return t=t.status,t==="fulfilled"||t==="rejected"}function N0(t,n,i){switch(i=t[i],i===void 0?t.push(n):i!==n&&(n.then(Qi,Qi),n=i),n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,L0(t),t===void 0&&!("reason"in n)?Error(s(600)):t;default:if(typeof n.status=="string")n.then(Qi,Qi);else{if(t=qe,t!==null&&100<t.shellSuspendCounter)throw Error(s(482));t=n,t.status="pending",t.then(function(r){if(n.status==="pending"){var l=n;l.status="fulfilled",l.value=r}},function(r){if(n.status==="pending"){var l=n;l.status="rejected",l.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw t=n.reason,L0(t),t}throw Gr=n,Is}}function Hr(t){try{var n=t._init;return n(t._payload)}catch(i){throw i!==null&&typeof i=="object"&&typeof i.then=="function"?(Gr=i,Is):i}}var Gr=null;function U0(){if(Gr===null)throw Error(s(459));var t=Gr;return Gr=null,t}function L0(t){if(t===Is||t===Lu)throw Error(s(483))}var zs=null,qo=0;function Pu(t){var n=qo;return qo+=1,zs===null&&(zs=[]),N0(zs,t,n)}function $a(t,n){n=n.props.ref,t.ref=n!==void 0?n:null}function Iu(t,n){throw n.$$typeof===w?Error(s(525)):(t=Object.prototype.toString.call(n),Error(s(31,t==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":t)))}function O0(t){function n(Z,G){if(t){var $=Z.deletions;$===null?(Z.deletions=[G],Z.flags|=16):$.push(G)}}function i(Z,G){if(!t)return null;for(;G!==null;)n(Z,G),G=G.sibling;return null}function r(Z){for(var G=new Map;Z!==null;)Z.key===null?G.set(Z.index,Z):G.set(Z.key,Z),Z=Z.sibling;return G}function l(Z,G){return Z=Ma(Z,G),Z.index=0,Z.sibling=null,Z}function c(Z,G,$){return Z.index=$,t?($=Z.alternate,$!==null?($=$.index,$<G?(Z.flags|=2,G):$):(Z.flags|=134217730,G)):(Z.flags|=1048576,G)}function p(Z){return t&&Z.alternate===null&&(Z.flags|=134217730),Z}function b(Z,G,$,gt){return G===null||G.tag!==6?(G=Wd($,Z.mode,gt),G.return=Z,G):(G=l(G,$),G.return=Z,G)}function P(Z,G,$,gt){var Wt=$.type;return Wt===Y?(Z=st(Z,G,$.props.children,gt,$.key),$a(Z,$),Z):G!==null&&(G.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===ut&&Hr(Wt)===G.type)?(G=l(G,$.props),$a(G,$),G.return=Z,G):(G=bu($.type,$.key,$.props,null,Z.mode,gt),$a(G,$),G.return=Z,G)}function K(Z,G,$,gt){return G===null||G.tag!==4||G.stateNode.containerInfo!==$.containerInfo||G.stateNode.implementation!==$.implementation?(G=qd($,Z.mode,gt),G.return=Z,G):(G=l(G,$.children||[]),G.return=Z,G)}function st(Z,G,$,gt,Wt){return G===null||G.tag!==7?(G=Lr($,Z.mode,gt,Wt),G.return=Z,G):(G=l(G,$),G.return=Z,G)}function _t(Z,G,$){if(typeof G=="string"&&G!==""||typeof G=="number"||typeof G=="bigint")return G=Wd(""+G,Z.mode,$),G.return=Z,G;if(typeof G=="object"&&G!==null){switch(G.$$typeof){case J:return $=bu(G.type,G.key,G.props,null,Z.mode,$),$a($,G),$.return=Z,$;case V:return G=qd(G,Z.mode,$),G.return=Z,G;case ut:return G=Hr(G),_t(Z,G,$)}if(te(G)||Et(G))return G=Lr(G,Z.mode,$,null),G.return=Z,G;if(typeof G.then=="function")return _t(Z,Pu(G),$);if(G.$$typeof===j)return _t(Z,Nu(Z,G),$);Iu(Z,G)}return null}function q(Z,G,$,gt){var Wt=G!==null?G.key:null;if(typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint")return Wt!==null?null:b(Z,G,""+$,gt);if(typeof $=="object"&&$!==null){switch($.$$typeof){case J:return $.key===Wt?P(Z,G,$,gt):null;case V:return $.key===Wt?K(Z,G,$,gt):null;case ut:return $=Hr($),q(Z,G,$,gt)}if(te($)||Et($))return Wt!==null?null:st(Z,G,$,gt,null);if(typeof $.then=="function")return q(Z,G,Pu($),gt);if($.$$typeof===j)return q(Z,G,Nu(Z,$),gt);Iu(Z,$)}return null}function at(Z,G,$,gt,Wt){if(typeof gt=="string"&&gt!==""||typeof gt=="number"||typeof gt=="bigint")return Z=Z.get($)||null,b(G,Z,""+gt,Wt);if(typeof gt=="object"&&gt!==null){switch(gt.$$typeof){case J:return Z=Z.get(gt.key===null?$:gt.key)||null,P(G,Z,gt,Wt);case V:return Z=Z.get(gt.key===null?$:gt.key)||null,K(G,Z,gt,Wt);case ut:return gt=Hr(gt),at(Z,G,$,gt,Wt)}if(te(gt)||Et(gt))return Z=Z.get($)||null,st(G,Z,gt,Wt,null);if(typeof gt.then=="function")return at(Z,G,$,Pu(gt),Wt);if(gt.$$typeof===j)return at(Z,G,$,Nu(G,gt),Wt);Iu(G,gt)}return null}function zt(Z,G,$,gt){for(var Wt=null,Ee=null,Qt=G,ie=G=0,gn=null;Qt!==null&&ie<$.length;ie++){Qt.index>ie?(gn=Qt,Qt=null):gn=Qt.sibling;var Re=q(Z,Qt,$[ie],gt);if(Re===null){Qt===null&&(Qt=gn);break}t&&Qt&&Re.alternate===null&&n(Z,Qt),G=c(Re,G,ie),Ee===null?Wt=Re:Ee.sibling=Re,Ee=Re,Qt=gn}if(ie===$.length)return i(Z,Qt),_e&&Ea(Z,ie),Wt;if(Qt===null){for(;ie<$.length;ie++)Qt=_t(Z,$[ie],gt),Qt!==null&&(G=c(Qt,G,ie),Ee===null?Wt=Qt:Ee.sibling=Qt,Ee=Qt);return _e&&Ea(Z,ie),Wt}for(Qt=r(Qt);ie<$.length;ie++)gn=at(Qt,Z,ie,$[ie],gt),gn!==null&&(t&&(Re=gn.alternate,Re!==null&&Qt.delete(Re.key===null?ie:Re.key)),G=c(gn,G,ie),Ee===null?Wt=gn:Ee.sibling=gn,Ee=gn);return t&&Qt.forEach(function(vr){return n(Z,vr)}),_e&&Ea(Z,ie),Wt}function Zt(Z,G,$,gt){if($==null)throw Error(s(151));for(var Wt=null,Ee=null,Qt=G,ie=G=0,gn=null,Re=$.next();Qt!==null&&!Re.done;ie++,Re=$.next()){Qt.index>ie?(gn=Qt,Qt=null):gn=Qt.sibling;var vr=q(Z,Qt,Re.value,gt);if(vr===null){Qt===null&&(Qt=gn);break}t&&Qt&&vr.alternate===null&&n(Z,Qt),G=c(vr,G,ie),Ee===null?Wt=vr:Ee.sibling=vr,Ee=vr,Qt=gn}if(Re.done)return i(Z,Qt),_e&&Ea(Z,ie),Wt;if(Qt===null){for(;!Re.done;ie++,Re=$.next())Re=_t(Z,Re.value,gt),Re!==null&&(G=c(Re,G,ie),Ee===null?Wt=Re:Ee.sibling=Re,Ee=Re);return _e&&Ea(Z,ie),Wt}for(Qt=r(Qt);!Re.done;ie++,Re=$.next())Re=at(Qt,Z,ie,Re.value,gt),Re!==null&&(t&&(gn=Re.alternate,gn!==null&&Qt.delete(gn.key===null?ie:gn.key)),G=c(Re,G,ie),Ee===null?Wt=Re:Ee.sibling=Re,Ee=Re);return t&&Qt.forEach(function(dR){return n(Z,dR)}),_e&&Ea(Z,ie),Wt}function he(Z,G,$,gt){if(typeof $=="object"&&$!==null&&$.type===Y&&$.key===null&&$.props.ref===void 0&&($=$.props.children),typeof $=="object"&&$!==null){switch($.$$typeof){case J:t:{for(var Wt=$.key;G!==null;){if(G.key===Wt){if(Wt=$.type,Wt===Y){if(G.tag===7){i(Z,G.sibling),gt=l(G,$.props.children),$a(gt,$),gt.return=Z,Z=gt;break t}}else if(G.elementType===Wt||typeof Wt=="object"&&Wt!==null&&Wt.$$typeof===ut&&Hr(Wt)===G.type){i(Z,G.sibling),gt=l(G,$.props),$a(gt,$),gt.return=Z,Z=gt;break t}i(Z,G);break}else n(Z,G);G=G.sibling}$.type===Y?(gt=Lr($.props.children,Z.mode,gt,$.key),$a(gt,$),gt.return=Z,Z=gt):(gt=bu($.type,$.key,$.props,null,Z.mode,gt),$a(gt,$),gt.return=Z,Z=gt)}return p(Z);case V:t:{for(Wt=$.key;G!==null;){if(G.key===Wt)if(G.tag===4&&G.stateNode.containerInfo===$.containerInfo&&G.stateNode.implementation===$.implementation){i(Z,G.sibling),gt=l(G,$.children||[]),gt.return=Z,Z=gt;break t}else{i(Z,G);break}else n(Z,G);G=G.sibling}gt=qd($,Z.mode,gt),gt.return=Z,Z=gt}return p(Z);case ut:return $=Hr($),he(Z,G,$,gt)}if(te($))return zt(Z,G,$,gt);if(Et($)){if(Wt=Et($),typeof Wt!="function")throw Error(s(150));return $=Wt.call($),Zt(Z,G,$,gt)}if(typeof $.then=="function")return he(Z,G,Pu($),gt);if($.$$typeof===j)return he(Z,G,Nu(Z,$),gt);Iu(Z,$)}return typeof $=="string"&&$!==""||typeof $=="number"||typeof $=="bigint"?($=""+$,G!==null&&G.tag===6?(i(Z,G.sibling),gt=l(G,$),gt.return=Z,Z=gt):(i(Z,G),gt=Wd($,Z.mode,gt),gt.return=Z,Z=gt),p(Z)):i(Z,G)}return function(Z,G,$,gt){try{qo=0;var Wt=he(Z,G,$,gt);return zs=null,Wt}catch(Qt){if(Qt===Is||Qt===Lu)throw Qt;var Ee=Kn(29,Qt,null,Z.mode);return Ee.lanes=gt,Ee.return=Z,Ee}finally{}}}var Vr=O0(!0),P0=O0(!1),tr=!1;function nh(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function ih(t,n){t=t.updateQueue,n.updateQueue===t&&(n.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,callbacks:null})}function er(t){return{lane:t,tag:0,payload:null,callback:null,next:null}}function nr(t,n,i){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,(Le&2)!==0){var l=r.pending;return l===null?n.next=n:(n.next=l.next,l.next=n),r.pending=n,n=Tu(t),v0(t,null,i),n}return yu(t,r,n,i),Tu(t)}function Yo(t,n,i){if(n=n.updateQueue,n!==null&&(n=n.shared,(i&4194048)!==0)){var r=n.lanes;r&=t.pendingLanes,i|=r,n.lanes=i,wo(t,i)}}function ah(t,n){var i=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,i===r)){var l=null,c=null;if(i=i.firstBaseUpdate,i!==null){do{var p={lane:i.lane,tag:i.tag,payload:i.payload,callback:null,next:null};c===null?l=c=p:c=c.next=p,i=i.next}while(i!==null);c===null?l=c=n:c=c.next=n}else l=c=n;i={baseState:r.baseState,firstBaseUpdate:l,lastBaseUpdate:c,shared:r.shared,callbacks:r.callbacks},t.updateQueue=i;return}t=i.lastBaseUpdate,t===null?i.firstBaseUpdate=n:t.next=n,i.lastBaseUpdate=n}var rh=!1;function Zo(){if(rh){var t=Ps;if(t!==null)throw t}}function Ko(t,n,i,r){rh=!1;var l=t.updateQueue;tr=!1;var c=l.firstBaseUpdate,p=l.lastBaseUpdate,b=l.shared.pending;if(b!==null){l.shared.pending=null;var P=b,K=P.next;P.next=null,p===null?c=K:p.next=K,p=P;var st=t.alternate;st!==null&&(st=st.updateQueue,b=st.lastBaseUpdate,b!==p&&(b===null?st.firstBaseUpdate=K:b.next=K,st.lastBaseUpdate=P))}if(c!==null){var _t=l.baseState;p=0,st=K=P=null,b=c;do{var q=b.lane&-536870913,at=q!==b.lane;if(at?(Me&q)===q:(r&q)===q){q!==0&&q===Br&&(rh=!0),st!==null&&(st=st.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var zt=t,Zt=b;q=n;var he=i;switch(Zt.tag){case 1:if(zt=Zt.payload,typeof zt=="function"){_t=zt.call(he,_t,q);break t}_t=zt;break t;case 3:zt.flags=zt.flags&-65537|128;case 0:if(zt=Zt.payload,q=typeof zt=="function"?zt.call(he,_t,q):zt,q==null)break t;_t=M({},_t,q);break t;case 2:tr=!0}}q=b.callback,q!==null&&(t.flags|=64,at&&(t.flags|=8192),at=l.callbacks,at===null?l.callbacks=[q]:at.push(q))}else at={lane:q,tag:b.tag,payload:b.payload,callback:b.callback,next:null},st===null?(K=st=at,P=_t):st=st.next=at,p|=q;if(b=b.next,b===null){if(b=l.shared.pending,b===null)break;at=b,b=at.next,at.next=null,l.lastBaseUpdate=at,l.shared.pending=null}}while(!0);st===null&&(P=_t),l.baseState=P,l.firstBaseUpdate=K,l.lastBaseUpdate=st,c===null&&(l.shared.lanes=0),ur|=p,t.lanes=p,t.memoizedState=_t}}function I0(t,n){if(typeof t!="function")throw Error(s(191,t));t.call(n)}function z0(t,n){var i=t.callbacks;if(i!==null)for(t.callbacks=null,t=0;t<i.length;t++)I0(i[t],n)}var ir=Pe(null),zu=Pe(0);function B0(t,n){t=wa,ee(zu,t),ee(ir,n),wa=t|n.baseLanes}function sh(){ee(zu,wa),ee(ir,ir.current)}function oh(){wa=zu.current,Ce(ir),Ce(zu)}var Un=Pe(null),Fn=null;function ar(t){var n=t.alternate;ee(Ln,Ln.current&1),ee(Un,t),Fn===null&&(n===null||ir.current!==null||n.memoizedState!==null)&&(Fn=t)}function lh(t){ee(Ln,Ln.current),ee(Un,t),Fn===null&&(Fn=t)}function F0(t){t.tag===22?(ee(Ln,Ln.current),ee(Un,t),Fn===null&&(Fn=t)):rr()}function rr(){ee(Ln,Ln.current),ee(Un,Un.current)}function oi(t){Ce(Un),Fn===t&&(Fn=null),Ce(Ln)}var Ln=Pe(0);function Qo(t,n){ee(Un,Un.current),ee(Ln,n)}function uh(t){Ce(Ln),Ce(Un),Fn===t&&(Fn=null)}function Bu(t){for(var n=t;n!==null;){if(n.tag===13){var i=n.memoizedState;if(i!==null&&(i=i.dehydrated,i===null||Np(i)||Up(i)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var ba=0,de=null,We=null,pn=null,Fu=!1,Bs=!1,Xr=!1,Hu=0,Jo=0,Fs=null,LA=0;function sn(){throw Error(s(321))}function ch(t,n){if(n===null)return!1;for(var i=0;i<n.length&&i<t.length;i++)if(!si(t[i],n[i]))return!1;return!0}function fh(t,n,i,r,l,c){return ba=c,de=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Mt.H=t===null||t.memoizedState===null?E_:y_,Xr=!1,c=i(r,l),Xr=!1,Bs&&(c=G0(n,i,r,l)),H0(t),c}function H0(t){Mt.H=Yu;var n=We!==null&&We.next!==null;if(ba=0,pn=We=de=null,Fu=!1,Jo=0,Fs=null,n)throw Error(s(300));t===null||mn||(t=t.dependencies,t!==null&&Du(t)&&(mn=!0))}function G0(t,n,i,r){de=t;var l=0;do{if(Bs&&(Fs=null),Jo=0,Bs=!1,25<=l)throw Error(s(301));if(l+=1,pn=We=null,t.updateQueue!=null){var c=t.updateQueue;c.lastEffect=null,c.events=null,c.stores=null,c.memoCache!=null&&(c.memoCache.index=0)}Mt.H=GA,c=n(i,r)}while(Bs);return c}function OA(){var t=Mt.H,n=t.useState()[0];return n=typeof n.then=="function"?jo(n):n,t=t.useState()[0],(We!==null?We.memoizedState:null)!==t&&(de.flags|=1024),n}function dh(){var t=Hu!==0;return Hu=0,t}function hh(t,n,i){n.updateQueue=t.updateQueue,n.flags&=-2053,t.lanes&=~i}function ph(t){if(Fu){for(t=t.memoizedState;t!==null;){var n=t.queue;n!==null&&(n.pending=null),t=t.next}Fu=!1}ba=0,pn=We=de=null,Bs=!1,Jo=Hu=0,Fs=null}function kn(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return pn===null?de.memoizedState=pn=t:pn=pn.next=t,pn}function fn(){if(We===null){var t=de.alternate;t=t!==null?t.memoizedState:null}else t=We.next;var n=pn===null?de.memoizedState:pn.next;if(n!==null)pn=n,We=t;else{if(t===null)throw de.alternate===null?Error(s(467)):Error(s(310));We=t,t={memoizedState:We.memoizedState,baseState:We.baseState,baseQueue:We.baseQueue,queue:We.queue,next:null},pn===null?de.memoizedState=pn=t:pn=pn.next=t}return pn}function Gu(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function jo(t){var n=Jo;return Jo+=1,Fs===null&&(Fs=[]),t=N0(Fs,t,n),n=de,(pn===null?n.memoizedState:pn.next)===null&&(n=n.alternate,Mt.H=n===null||n.memoizedState===null?E_:y_),t}function Vu(t){if(t!==null&&typeof t=="object"){if(typeof t.then=="function")return jo(t);if(t.$$typeof===Q)return;if(t.$$typeof===j)return Nn(t)}throw Error(s(438,String(t)))}function mh(t){var n=null,i=de.updateQueue;if(i!==null&&(n=i.memoCache),n==null){var r=de.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(l){return l.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),i===null&&(i=Gu(),de.updateQueue=i),i.memoCache=n,i=n.data[n.index],i===void 0)for(i=n.data[n.index]=Array(t),r=0;r<t;r++)i[r]=jt;return n.index++,i}function Aa(t,n){return typeof n=="function"?n(t):n}function Xu(t){var n=fn();return gh(n,We,t)}function gh(t,n,i){var r=t.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=i;var l=t.baseQueue,c=r.pending;if(c!==null){if(l!==null){var p=l.next;l.next=c.next,c.next=p}n.baseQueue=l=c,r.pending=null}if(c=t.baseState,l===null)t.memoizedState=c;else{n=l.next;var b=p=null,P=null,K=n,st=!1;do{var _t=K.lane&-536870913;if(_t!==K.lane?(Me&_t)===_t:(ba&_t)===_t){var q=K.revertLane;if(q===0)P!==null&&(P=P.next={lane:0,revertLane:0,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null}),_t===Br&&(st=!0);else if((ba&q)===q){K=K.next,q===Br&&(st=!0);continue}else _t={lane:0,revertLane:K.revertLane,gesture:null,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},P===null?(b=P=_t,p=c):P=P.next=_t,de.lanes|=q,ur|=q;_t=K.action,Xr&&i(c,_t),c=K.hasEagerState?K.eagerState:i(c,_t)}else q={lane:_t,revertLane:K.revertLane,gesture:K.gesture,action:K.action,hasEagerState:K.hasEagerState,eagerState:K.eagerState,next:null},P===null?(b=P=q,p=c):P=P.next=q,de.lanes|=_t,ur|=_t;K=K.next}while(K!==null&&K!==n);if(P===null?p=c:P.next=b,!si(c,t.memoizedState)&&(mn=!0,st&&(i=Ps,i!==null)))throw i;t.memoizedState=c,t.baseState=p,t.baseQueue=P,r.lastRenderedState=c}return l===null&&(r.lanes=0),[t.memoizedState,r.dispatch]}function _h(t){var n=fn(),i=n.queue;if(i===null)throw Error(s(311));i.lastRenderedReducer=t;var r=i.dispatch,l=i.pending,c=n.memoizedState;if(l!==null){i.pending=null;var p=l=l.next;do c=t(c,p.action),p=p.next;while(p!==l);si(c,n.memoizedState)||(mn=!0),n.memoizedState=c,n.baseQueue===null&&(n.baseState=c),i.lastRenderedState=c}return[c,r]}function V0(t,n,i){var r=de,l=fn(),c=_e;if(c){if(i===void 0)throw Error(s(407));i=i()}else i=n();var p=!si((We||l).memoizedState,i);if(p&&(l.memoizedState=i,mn=!0),l=l.queue,xh(W0.bind(null,r,l,t),[t]),t=l.getSnapshot!==n||p||pn!==null&&(pn.memoizedState.tag&1)!==0,Hs(t?9:8,{destroy:void 0},k0.bind(null,r,l,i,n),null),t){if(r.flags|=2048,qe===null)throw Error(s(349));c||(ba&127)!==0||X0(r,n,i)}return i}function X0(t,n,i){t.flags|=16384,t={getSnapshot:n,value:i},n=de.updateQueue,n===null?(n=Gu(),de.updateQueue=n,n.stores=[t]):(i=n.stores,i===null?n.stores=[t]:i.push(t))}function k0(t,n,i,r){n.value=i,n.getSnapshot=r,q0(n)&&Y0(t)}function W0(t,n,i){return i(function(){q0(n)&&Y0(t)})}function q0(t){var n=t.getSnapshot;t=t.value;try{var i=n();return!si(t,i)}catch{return!0}}function Y0(t){var n=Ur(t,2);n!==null&&$n(n,t,2)}function vh(t){var n=kn();if(typeof t=="function"){var i=t;if(t=i(),Xr){Tt(!0);try{i()}finally{Tt(!1)}}}return n.memoizedState=n.baseState=t,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:t},n}function Z0(t,n,i,r){return t.baseState=i,gh(t,We,typeof r=="function"?r:Aa)}function PA(t,n,i,r,l){if(qu(t))throw Error(s(485));if(t=n.action,t!==null){var c={payload:l,action:t,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(p){c.listeners.push(p)}};Mt.T!==null?i(!0):c.isTransition=!1,r(c),i=n.pending,i===null?(c.next=n.pending=c,K0(n,c)):(c.next=i.next,n.pending=i.next=c)}}function K0(t,n){var i=n.action,r=n.payload,l=t.state;if(n.isTransition){var c=Mt.T,p={};p.types=c!==null?c.types:null,Mt.T=p;try{var b=i(l,r),P=Mt.S;P!==null&&P(p,b),Q0(t,n,b)}catch(K){Sh(t,n,K)}finally{c!==null&&p.types!==null&&(c.types=p.types),Mt.T=c}}else try{c=i(l,r),Q0(t,n,c)}catch(K){Sh(t,n,K)}}function Q0(t,n,i){i!==null&&typeof i=="object"&&typeof i.then=="function"?i.then(function(r){J0(t,n,r)},function(r){return Sh(t,n,r)}):J0(t,n,i)}function J0(t,n,i){n.status="fulfilled",n.value=i,j0(n),t.state=i,n=t.pending,n!==null&&(i=n.next,i===n?t.pending=null:(i=i.next,n.next=i,K0(t,i)))}function Sh(t,n,i){var r=t.pending;if(t.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=i,j0(n),n=n.next;while(n!==r)}t.action=null}function j0(t){t=t.listeners;for(var n=0;n<t.length;n++)(0,t[n])()}function $0(t,n){return n}function t_(t,n){if(_e){var i=qe.formState;if(i!==null){t:{var r=de;if(_e){if(Ye){e:{for(var l=Ye,c=yi;l.nodeType!==8;){if(!c){l=null;break e}if(l=bi(l.nextSibling),l===null){l=null;break e}}c=l.data,l=c==="F!"||c==="F"?l:null}if(l){Ye=bi(l.nextSibling),r=l.data==="F!";break t}}Ja(r)}r=!1}r&&(n=i[0])}}return i=kn(),i.memoizedState=i.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:$0,lastRenderedState:n},i.queue=r,i=S_.bind(null,de,r),r.dispatch=i,r=vh(!1),c=bh.bind(null,de,!1,r.queue),r=kn(),l={state:n,dispatch:null,action:t,pending:null},r.queue=l,i=PA.bind(null,de,l,c,i),l.dispatch=i,r.memoizedState=t,[n,i,!1]}function e_(t){var n=fn();return n_(n,We,t)}function n_(t,n,i){if(n=gh(t,n,$0)[0],t=Xu(Aa)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=jo(n)}catch(p){throw p===Is?Lu:p}else r=n;n=fn();var l=n.queue,c=l.dispatch;return i!==n.memoizedState&&(de.flags|=2048,Hs(9,{destroy:void 0},IA.bind(null,l,i),null)),[r,c,t]}function IA(t,n){t.action=n}function i_(t){var n=fn(),i=We;if(i!==null)return n_(n,i,t);fn(),n=n.memoizedState,i=fn();var r=i.queue.dispatch;return i.memoizedState=t,[n,r,!1]}function Hs(t,n,i,r){return t={tag:t,create:i,deps:r,inst:n,next:null},n=de.updateQueue,n===null&&(n=Gu(),de.updateQueue=n),i=n.lastEffect,i===null?n.lastEffect=t.next=t:(r=i.next,i.next=t,t.next=r,n.lastEffect=t),t}function a_(){return fn().memoizedState}function ku(t,n,i,r){var l=kn();de.flags|=t,l.memoizedState=Hs(1|n,{destroy:void 0},i,r===void 0?null:r)}function Wu(t,n,i,r){var l=fn();r=r===void 0?null:r;var c=l.memoizedState.inst;We!==null&&r!==null&&ch(r,We.memoizedState.deps)?l.memoizedState=Hs(n,c,i,r):(de.flags|=t,l.memoizedState=Hs(1|n,c,i,r))}function r_(t,n){ku(8390656,8,t,n)}function xh(t,n){Wu(2048,8,t,n)}function zA(t){de.flags|=4;var n=de.updateQueue;if(n===null)n=Gu(),de.updateQueue=n,n.events=[t];else{var i=n.events;i===null?n.events=[t]:i.push(t)}}function s_(t){var n=fn().memoizedState;return zA({ref:n,nextImpl:t}),function(){if((Le&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function o_(t,n){return Wu(4,2,t,n)}function l_(t,n){return Wu(4,4,t,n)}function u_(t,n){if(typeof n=="function"){t=t();var i=n(t);return function(){typeof i=="function"?i():n(null)}}if(n!=null)return t=t(),n.current=t,function(){n.current=null}}function c_(t,n,i){i=i!=null?i.concat([t]):null,Wu(4,4,u_.bind(null,n,t),i)}function Mh(){}function f_(t,n){var i=fn();n=n===void 0?null:n;var r=i.memoizedState;return n!==null&&ch(n,r[1])?r[0]:(i.memoizedState=[t,n],t)}function d_(t,n){var i=fn();n=n===void 0?null:n;var r=i.memoizedState;if(n!==null&&ch(n,r[1]))return r[0];if(r=t(),Xr){Tt(!0);try{t()}finally{Tt(!1)}}return i.memoizedState=[r,n],r}function Eh(t,n,i){return i===void 0||(ba&1073741824)!==0&&(Me&261930)===0?t.memoizedState=n:(t.memoizedState=i,t=Ev(),de.lanes|=t,ur|=t,i)}function h_(t,n,i,r){return si(i,n)?i:ir.current!==null?(t=Eh(t,i,r),si(t,n)||(mn=!0),t):(ba&106)===0||(ba&1073741824)!==0&&(Me&261930)===0?(mn=!0,t.memoizedState=i):(t=Ev(),de.lanes|=t,ur|=t,n)}function p_(t,n,i,r,l){var c=Ht.p;Ht.p=c!==0&&8>c?c:8;var p=Mt.T,b={};b.types=p!==null?p.types:null,Mt.T=b,bh(t,!1,n,i);try{var P=l(),K=Mt.S;if(K!==null&&K(b,P),P!==null&&typeof P=="object"&&typeof P.then=="function"){var st=UA(P,r);$o(t,n,st,fi(t))}else $o(t,n,r,fi(t))}catch(_t){$o(t,n,{then:function(){},status:"rejected",reason:_t},fi())}finally{Ht.p=c,p!==null&&b.types!==null&&(p.types=b.types),Mt.T=p}}function BA(){}function yh(t,n,i,r){if(t.tag!==5)throw Error(s(476));var l=m_(t).queue;p_(t,l,n,ve,i===null?BA:function(){return g_(t),i(r)})}function m_(t){var n=t.memoizedState;if(n!==null)return n;n={memoizedState:ve,baseState:ve,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:ve},next:null};var i={};return n.next={memoizedState:i,baseState:i,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Aa,lastRenderedState:i},next:null},t.memoizedState=n,t=t.alternate,t!==null&&(t.memoizedState=n),n}function g_(t){var n=m_(t);n.next===null&&(n=t.alternate.memoizedState),$o(t,n.next.queue,{},fi())}function Th(){return Nn(ro)}function __(){return fn().memoizedState}function v_(){return fn().memoizedState}function FA(t){for(var n=t.return;n!==null;){switch(n.tag){case 24:case 3:var i=fi();t=er(i);var r=nr(n,t,i);r!==null&&($n(r,n,i),Yo(r,n,i)),n={cache:jd()},t.payload=n;return}n=n.return}}function HA(t,n,i){var r=fi();i={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null},qu(t)?x_(n,i):(i=Xd(t,n,i,r),i!==null&&($n(i,t,r),M_(i,n,r)))}function S_(t,n,i){var r=fi();$o(t,n,i,r)}function $o(t,n,i,r){var l={lane:r,revertLane:0,gesture:null,action:i,hasEagerState:!1,eagerState:null,next:null};if(qu(t))x_(n,l);else{var c=t.alternate;if(t.lanes===0&&(c===null||c.lanes===0)&&(c=n.lastRenderedReducer,c!==null))try{var p=n.lastRenderedState,b=c(p,i);if(l.hasEagerState=!0,l.eagerState=b,si(b,p))return yu(t,n,l,0),qe===null&&Eu(),!1}catch{}finally{}if(i=Xd(t,n,l,r),i!==null)return $n(i,t,r),M_(i,n,r),!0}return!1}function bh(t,n,i,r){if(r={lane:2,revertLane:mp(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},qu(t)){if(n)throw Error(s(479))}else n=Xd(t,i,r,2),n!==null&&$n(n,t,2)}function qu(t){var n=t.alternate;return t===de||n!==null&&n===de}function x_(t,n){Bs=Fu=!0;var i=t.pending;i===null?n.next=n:(n.next=i.next,i.next=n),t.pending=n}function M_(t,n,i){if((i&4194048)!==0){var r=n.lanes;r&=t.pendingLanes,i|=r,n.lanes=i,wo(t,i)}}var Yu={readContext:Nn,use:Vu,useCallback:sn,useContext:sn,useEffect:sn,useImperativeHandle:sn,useLayoutEffect:sn,useInsertionEffect:sn,useMemo:sn,useReducer:sn,useRef:sn,useState:sn,useDebugValue:sn,useDeferredValue:sn,useTransition:sn,useSyncExternalStore:sn,useId:sn,useHostTransitionStatus:sn,useFormState:sn,useActionState:sn,useOptimistic:sn,useMemoCache:sn,useCacheRefresh:sn,useEffectEvent:sn},E_={readContext:Nn,use:Vu,useCallback:function(t,n){return kn().memoizedState=[t,n===void 0?null:n],t},useContext:Nn,useEffect:r_,useImperativeHandle:function(t,n,i){i=i!=null?i.concat([t]):null,ku(4194308,4,u_.bind(null,n,t),i)},useLayoutEffect:function(t,n){return ku(4194308,4,t,n)},useInsertionEffect:function(t,n){ku(4,2,t,n)},useMemo:function(t,n){var i=kn();n=n===void 0?null:n;var r=t();if(Xr){Tt(!0);try{t()}finally{Tt(!1)}}return i.memoizedState=[r,n],r},useReducer:function(t,n,i){var r=kn();if(i!==void 0){var l=i(n);if(Xr){Tt(!0);try{i(n)}finally{Tt(!1)}}}else l=n;return r.memoizedState=r.baseState=l,t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:l},r.queue=t,t=t.dispatch=HA.bind(null,de,t),[r.memoizedState,t]},useRef:function(t){var n=kn();return t={current:t},n.memoizedState=t},useState:function(t){t=vh(t);var n=t.queue,i=S_.bind(null,de,n);return n.dispatch=i,[t.memoizedState,i]},useDebugValue:Mh,useDeferredValue:function(t,n){var i=kn();return Eh(i,t,n)},useTransition:function(){var t=vh(!1);return t=p_.bind(null,de,t.queue,!0,!1),kn().memoizedState=t,[!1,t]},useSyncExternalStore:function(t,n,i){var r=de,l=kn();if(_e){if(i===void 0)throw Error(s(407));i=i()}else{if(i=n(),qe===null)throw Error(s(349));(Me&127)!==0||X0(r,n,i)}l.memoizedState=i;var c={value:i,getSnapshot:n};return l.queue=c,r_(W0.bind(null,r,c,t),[t]),r.flags|=2048,Hs(9,{destroy:void 0},k0.bind(null,r,c,i,n),null),i},useId:function(){var t=kn(),n=qe.identifierPrefix;if(_e){var i=ji,r=Ji;i=(r&~(1<<32-kt(r)-1)).toString(32)+i,n="_"+n+"R_"+i,i=Hu++,0<i&&(n+="H"+i.toString(32)),n+="_"}else i=LA++,n="_"+n+"r_"+i.toString(32)+"_";return t.memoizedState=n},useHostTransitionStatus:Th,useFormState:t_,useActionState:t_,useOptimistic:function(t){var n=kn();n.memoizedState=n.baseState=t;var i={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=i,n=bh.bind(null,de,!0,i),i.dispatch=n,[t,n]},useMemoCache:mh,useCacheRefresh:function(){return kn().memoizedState=FA.bind(null,de)},useEffectEvent:function(t){var n=kn(),i={impl:t};return n.memoizedState=i,function(){if((Le&2)!==0)throw Error(s(440));return i.impl.apply(void 0,arguments)}}},y_={readContext:Nn,use:Vu,useCallback:f_,useContext:Nn,useEffect:xh,useImperativeHandle:c_,useInsertionEffect:o_,useLayoutEffect:l_,useMemo:d_,useReducer:Xu,useRef:a_,useState:function(){return Xu(Aa)},useDebugValue:Mh,useDeferredValue:function(t,n){var i=fn();return h_(i,We.memoizedState,t,n)},useTransition:function(){var t=Xu(Aa)[0],n=fn().memoizedState;return[typeof t=="boolean"?t:jo(t),n]},useSyncExternalStore:V0,useId:__,useHostTransitionStatus:Th,useFormState:e_,useActionState:e_,useOptimistic:function(t,n){var i=fn();return Z0(i,We,t,n)},useMemoCache:mh,useCacheRefresh:v_,useEffectEvent:s_},GA={readContext:Nn,use:Vu,useCallback:f_,useContext:Nn,useEffect:xh,useImperativeHandle:c_,useInsertionEffect:o_,useLayoutEffect:l_,useMemo:d_,useReducer:_h,useRef:a_,useState:function(){return _h(Aa)},useDebugValue:Mh,useDeferredValue:function(t,n){var i=fn();return We===null?Eh(i,t,n):h_(i,We.memoizedState,t,n)},useTransition:function(){var t=_h(Aa)[0],n=fn().memoizedState;return[typeof t=="boolean"?t:jo(t),n]},useSyncExternalStore:V0,useId:__,useHostTransitionStatus:Th,useFormState:i_,useActionState:i_,useOptimistic:function(t,n){var i=fn();return We!==null?Z0(i,We,t,n):(i.baseState=t,[t,i.queue.dispatch])},useMemoCache:mh,useCacheRefresh:v_,useEffectEvent:s_};function Ah(t,n,i,r){n=t.memoizedState,i=i(r,n),i=i==null?n:M({},n,i),t.memoizedState=i,t.lanes===0&&(t.updateQueue.baseState=i)}var Rh={enqueueSetState:function(t,n,i){t=t._reactInternals;var r=fi(),l=er(r);l.payload=n,i!=null&&(l.callback=i),n=nr(t,l,r),n!==null&&($n(n,t,r),Yo(n,t,r))},enqueueReplaceState:function(t,n,i){t=t._reactInternals;var r=fi(),l=er(r);l.tag=1,l.payload=n,i!=null&&(l.callback=i),n=nr(t,l,r),n!==null&&($n(n,t,r),Yo(n,t,r))},enqueueForceUpdate:function(t,n){t=t._reactInternals;var i=fi(),r=er(i);r.tag=2,n!=null&&(r.callback=n),n=nr(t,r,i),n!==null&&($n(n,t,i),Yo(n,t,i))}};function T_(t,n,i,r,l,c,p){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,c,p):n.prototype&&n.prototype.isPureReactComponent?!Fo(i,r)||!Fo(l,c):!0}function b_(t,n,i,r){t=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(i,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(i,r),n.state!==t&&Rh.enqueueReplaceState(n,n.state,null)}function kr(t,n){var i=n;if("ref"in n){i={};for(var r in n)r!=="ref"&&(i[r]=n[r])}if(t=t.defaultProps){i===n&&(i=M({},i));for(var l in t)i[l]===void 0&&(i[l]=t[l])}return i}function A_(t){Mu(t)}function R_(t){console.error(t)}function C_(t){Mu(t)}function Zu(t,n){try{var i=t.onUncaughtError;i(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function w_(t,n,i){try{var r=t.onCaughtError;r(i.value,{componentStack:i.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(l){setTimeout(function(){throw l})}}function Ch(t,n,i){return i=er(i),i.tag=3,i.payload={element:null},i.callback=function(){Zu(t,n)},i}function D_(t){return t=er(t),t.tag=3,t}function N_(t,n,i,r){var l=i.type.getDerivedStateFromError;if(typeof l=="function"){var c=r.value;t.payload=function(){return l(c)},t.callback=function(){w_(n,i,r)}}var p=i.stateNode;p!==null&&typeof p.componentDidCatch=="function"&&(t.callback=function(){w_(n,i,r),typeof l!="function"&&(cr===null?cr=new Set([this]):cr.add(this));var b=r.stack;this.componentDidCatch(r.value,{componentStack:b!==null?b:""})})}function VA(t,n,i,r,l){if(i.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=i.alternate,n!==null&&Ir(n,i,l,!0),i=Un.current,i!==null){switch(i.tag){case 31:case 13:case 19:return Fn===null?mc():i.alternate===null&&on===0&&(on=3),i.flags&=-257,i.flags|=65536,i.lanes=l,r===Ou?i.flags|=16384:(n=i.updateQueue,n===null?i.updateQueue=new Set([r]):n.add(r),dp(t,r,l)),!1;case 22:return i.flags|=65536,r===Ou?i.flags|=16384:(n=i.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},i.updateQueue=n):(i=n.retryQueue,i===null?n.retryQueue=new Set([r]):i.add(r)),dp(t,r,l)),!1}throw Error(s(435,i.tag))}return dp(t,r,l),mc(),!1}if(_e)return n=Un.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=l,r!==Zd&&(t=Error(s(422),{cause:r}),Vo(xi(t,i)))):(r!==Zd&&(n=Error(s(423),{cause:r}),Vo(xi(n,i))),t=t.current.alternate,t.flags|=65536,l&=-l,t.lanes|=l,r=xi(r,i),l=Ch(t.stateNode,r,l),ah(t,l),on!==4&&(on=2)),!1;var c=Error(s(520),{cause:r});if(c=xi(c,i),ol===null?ol=[c]:ol.push(c),on!==4&&(on=2),n===null)return!0;r=xi(r,i),i=n;do{switch(i.tag){case 3:return i.flags|=65536,t=l&-l,i.lanes|=t,t=Ch(i.stateNode,r,t),ah(i,t),!1;case 1:if(n=i.type,c=i.stateNode,(i.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||c!==null&&typeof c.componentDidCatch=="function"&&(cr===null||!cr.has(c))))return i.flags|=65536,l&=-l,i.lanes|=l,l=D_(l),N_(l,t,i,r),ah(i,l),!1;break;case 22:if(i.memoizedState!==null)return i.flags|=65536,!1}i=i.return}while(i!==null);return!1}var wh=Error(s(461)),mn=!1;function xn(t,n,i,r){n.child=t===null?P0(n,null,i,r):Vr(n,t.child,i,r)}function U_(t,n,i,r,l){i=i.render;var c=n.ref;if("ref"in r){var p={};for(var b in r)b!=="ref"&&(p[b]=r[b])}else p=r;return zr(n),r=fh(t,n,i,p,c,l),b=dh(),t!==null&&!mn?(hh(t,n,l),Ra(t,n,l)):(_e&&b&&Ru(n),n.flags|=1,xn(t,n,r,l),n.child)}function L_(t,n,i,r,l){if(t===null){var c=i.type;return typeof c=="function"&&!kd(c)&&c.defaultProps===void 0&&i.compare===null?(n.tag=15,n.type=c,O_(t,n,c,r,l)):(t=bu(i.type,null,r,n,n.mode,l),t.ref=n.ref,t.return=n,n.child=t)}if(c=t.child,!zh(t,l)){var p=c.memoizedProps;if(i=i.compare,i=i!==null?i:Fo,i(p,r)&&t.ref===n.ref)return Ra(t,n,l)}return n.flags|=1,t=Ma(c,r),t.ref=n.ref,t.return=n,n.child=t}function O_(t,n,i,r,l){if(t!==null){var c=t.memoizedProps;if(Fo(c,r)&&t.ref===n.ref)if(mn=!1,n.pendingProps=r=c,zh(t,l))(t.flags&131072)!==0&&(mn=!0);else return n.lanes=t.lanes,Ra(t,n,l)}return Dh(t,n,i,r,l)}function P_(t,n,i,r){var l=r.children,c=t!==null?t.memoizedState:null;if(t===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(c=c!==null?c.baseLanes|i:i,t!==null){for(r=n.child=t.child,l=0;r!==null;)l=l|r.lanes|r.childLanes,r=r.sibling;r=l&~c}else r=0,n.child=null;return I_(t,n,c,i,r)}if((i&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},t!==null&&Uu(n,c!==null?c.cachePool:null),c!==null?B0(n,c):sh(),F0(n);else return r=n.lanes=536870912,I_(t,n,c!==null?c.baseLanes|i:i,i,r)}else c!==null?(Uu(n,c.cachePool),B0(n,c),rr(),n.memoizedState=null):(t!==null&&Uu(n,null),sh(),rr());return xn(t,n,l,i),n.child}function tl(t,n){return t!==null&&t.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function I_(t,n,i,r,l){var c=th();return c=c===null?null:{parent:hn._currentValue,pool:c},n.memoizedState={baseLanes:i,cachePool:c},t!==null&&Uu(n,null),sh(),F0(n),t!==null&&Ir(t,n,r,!0),n.childLanes=l,null}function Ku(t,n){return n=Qu({mode:n.mode,children:n.children},t.mode),n.ref=t.ref,t.child=n,n.return=t,n}function z_(t,n,i){return Vr(n,t.child,null,i),t=Ku(n,n.pendingProps),t.flags|=2,oi(n),n.memoizedState=null,t}function XA(t,n,i){var r=n.pendingProps,l=(n.flags&128)!==0;if(n.flags&=-129,t===null){if(_e){if(r.mode==="hidden")return t=Ku(n,r),n.lanes=536870912,t.memoizedState={baseLanes:0,cachePool:null},tl(null,t);if(lh(n),(t=Ye)?(t=uS(t,yi),t=t!==null&&t.data==="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ka!==null?{id:Ji,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},i=x0(t),i.return=n,n.child=i,yn=n,Ye=null)):t=null,t===null)throw Ja(n);return n.lanes=536870912,null}return Ku(n,r)}var c=t.memoizedState;if(c!==null){var p=c.dehydrated;if(lh(n),l)if(n.flags&256)n.flags&=-257,n=z_(t,n,i);else if(n.memoizedState!==null)n.child=t.child,n.flags|=128,n=null;else throw Error(s(558));else if(mn||Ir(t,n,i,!1),l=(i&t.childLanes)!==0,mn||l){if(ir.current===null){if(r=qe,r!==null&&(p=qa(r,i),p!==0&&p!==c.retryLane))throw c.retryLane=p,Ur(t,p),$n(r,t,p),wh;mc()}n=z_(t,n,i)}else t=c.treeContext,Ye=bi(p.nextSibling),yn=n,_e=!0,Qa=null,yi=!1,t!==null&&y0(n,t),n=Ku(n,r),n.flags|=134221824;return n}return t=Ma(t.child,{mode:r.mode,children:r.children}),t.ref=n.ref,n.child=t,t.return=n,t}function Gs(t,n){var i=n.ref;if(i===null)t!==null&&t.ref!==null&&(n.flags|=4194816);else{if(typeof i!="function"&&typeof i!="object")throw Error(s(284));(t===null||t.ref!==i)&&(n.flags|=4194816)}}function Dh(t,n,i,r,l){return zr(n),i=fh(t,n,i,r,void 0,l),r=dh(),t!==null&&!mn?(hh(t,n,l),Ra(t,n,l)):(_e&&r&&Ru(n),n.flags|=1,xn(t,n,i,l),n.child)}function B_(t,n,i,r,l,c){return zr(n),n.updateQueue=null,i=G0(n,r,i,l),H0(t),r=dh(),t!==null&&!mn?(hh(t,n,c),Ra(t,n,c)):(_e&&r&&Ru(n),n.flags|=1,xn(t,n,i,c),n.child)}function F_(t,n,i,r,l){if(zr(n),n.stateNode===null){var c=Ns,p=i.contextType;typeof p=="object"&&p!==null&&(c=Nn(p)),c=new i(r,c),n.memoizedState=c.state!==null&&c.state!==void 0?c.state:null,c.updater=Rh,n.stateNode=c,c._reactInternals=n,c=n.stateNode,c.props=r,c.state=n.memoizedState,c.refs={},nh(n),p=i.contextType,c.context=typeof p=="object"&&p!==null?Nn(p):Ns,c.state=n.memoizedState,p=i.getDerivedStateFromProps,typeof p=="function"&&(Ah(n,i,p,r),c.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof c.getSnapshotBeforeUpdate=="function"||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(p=c.state,typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount(),p!==c.state&&Rh.enqueueReplaceState(c,c.state,null),Ko(n,r,c,l),Zo(),c.state=n.memoizedState),typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(t===null){c=n.stateNode;var b=n.memoizedProps,P=kr(i,b);c.props=P;var K=c.context,st=i.contextType;p=Ns,typeof st=="object"&&st!==null&&(p=Nn(st));var _t=i.getDerivedStateFromProps;st=typeof _t=="function"||typeof c.getSnapshotBeforeUpdate=="function",b=n.pendingProps!==b,st||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(b||K!==p)&&b_(n,c,r,p),tr=!1;var q=n.memoizedState;c.state=q,Ko(n,r,c,l),Zo(),K=n.memoizedState,b||q!==K||tr?(typeof _t=="function"&&(Ah(n,i,_t,r),K=n.memoizedState),(P=tr||T_(n,i,P,r,q,K,p))?(st||typeof c.UNSAFE_componentWillMount!="function"&&typeof c.componentWillMount!="function"||(typeof c.componentWillMount=="function"&&c.componentWillMount(),typeof c.UNSAFE_componentWillMount=="function"&&c.UNSAFE_componentWillMount()),typeof c.componentDidMount=="function"&&(n.flags|=4194308)):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=K),c.props=r,c.state=K,c.context=p,r=P):(typeof c.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{c=n.stateNode,ih(t,n),p=n.memoizedProps,st=kr(i,p),c.props=st,_t=n.pendingProps,q=c.context,K=i.contextType,P=Ns,typeof K=="object"&&K!==null&&(P=Nn(K)),b=i.getDerivedStateFromProps,(K=typeof b=="function"||typeof c.getSnapshotBeforeUpdate=="function")||typeof c.UNSAFE_componentWillReceiveProps!="function"&&typeof c.componentWillReceiveProps!="function"||(p!==_t||q!==P)&&b_(n,c,r,P),tr=!1,q=n.memoizedState,c.state=q,Ko(n,r,c,l),Zo();var at=n.memoizedState;p!==_t||q!==at||tr||t!==null&&t.dependencies!==null&&Du(t.dependencies)?(typeof b=="function"&&(Ah(n,i,b,r),at=n.memoizedState),(st=tr||T_(n,i,st,r,q,at,P)||t!==null&&t.dependencies!==null&&Du(t.dependencies))?(K||typeof c.UNSAFE_componentWillUpdate!="function"&&typeof c.componentWillUpdate!="function"||(typeof c.componentWillUpdate=="function"&&c.componentWillUpdate(r,at,P),typeof c.UNSAFE_componentWillUpdate=="function"&&c.UNSAFE_componentWillUpdate(r,at,P)),typeof c.componentDidUpdate=="function"&&(n.flags|=4),typeof c.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=at),c.props=r,c.state=at,c.context=P,r=st):(typeof c.componentDidUpdate!="function"||p===t.memoizedProps&&q===t.memoizedState||(n.flags|=4),typeof c.getSnapshotBeforeUpdate!="function"||p===t.memoizedProps&&q===t.memoizedState||(n.flags|=1024),r=!1)}return c=r,Gs(t,n),r=(n.flags&128)!==0,c||r?(c=n.stateNode,i=r&&typeof i.getDerivedStateFromError!="function"?null:c.render(),n.flags|=1,t!==null&&r?(n.child=Vr(n,t.child,null,l),n.child=Vr(n,null,i,l)):xn(t,n,i,l),n.memoizedState=c.state,t=n.child):t=Ra(t,n,l),t}function H_(t,n,i,r){return Or(),n.flags|=256,xn(t,n,i,r),n.child}var Nh={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Uh(t){return{baseLanes:t,cachePool:w0()}}function Lh(t,n,i){return t=t!==null?t.childLanes&~i:0,n&&(t|=ci),t}function G_(t,n,i){var r=n.pendingProps,l=!1,c=(n.flags&128)!==0,p;if((p=c)||(p=t!==null&&t.memoizedState===null?!1:(Ln.current&2)!==0),p&&(l=!0,n.flags&=-129),p=(n.flags&32)!==0,n.flags&=-33,t===null){if(_e){if(l?ar(n):rr(),(t=Ye)?(t=uS(t,yi),t=t!==null&&t.data!=="&"?t:null,t!==null&&(n.memoizedState={dehydrated:t,treeContext:Ka!==null?{id:Ji,overflow:ji}:null,retryLane:536870912,hydrationErrors:null},i=x0(t),i.return=n,n.child=i,yn=n,Ye=null)):t=null,t===null)throw Ja(n);return Up(t)?n.lanes=32:n.lanes=536870912,null}return c=r.children,r=r.fallback,l?(rr(),l=n.mode,c=Qu({mode:"hidden",children:c},l),r=Lr(r,l,i,null),c.return=n,r.return=n,c.sibling=r,n.child=c,r=n.child,r.memoizedState=Uh(i),r.childLanes=Lh(t,p,i),n.memoizedState=Nh,tl(null,r)):(ar(n),Oh(n,c))}var b=t.memoizedState;if(b!==null){var P=b.dehydrated;if(P!==null)return kA(t,n,c,p,r,P,b,i)}return l?(rr(),l=r.fallback,c=n.mode,b=t.child,P=b.sibling,r=Ma(b,{mode:"hidden",children:r.children}),r.subtreeFlags=b.subtreeFlags&1206910976,P!==null?l=Ma(P,l):(l=Lr(l,c,i,null),l.flags|=2),l.return=n,r.return=n,r.sibling=l,n.child=r,tl(null,r),r=n.child,l=t.child.memoizedState,l===null?l=Uh(i):(c=l.cachePool,c!==null?(b=hn._currentValue,c=c.parent!==b?{parent:b,pool:b}:c):c=w0(),l={baseLanes:l.baseLanes|i,cachePool:c}),r.memoizedState=l,r.childLanes=Lh(t,p,i),n.memoizedState=Nh,tl(t.child,r)):(ar(n),i=t.child,t=i.sibling,i=Ma(i,{mode:"visible",children:r.children}),i.return=n,i.sibling=null,t!==null&&(p=n.deletions,p===null?(n.deletions=[t],n.flags|=16):p.push(t)),n.child=i,n.memoizedState=null,i)}function Oh(t,n){return n=Qu({mode:"visible",children:n},t.mode),n.return=t,t.child=n}function Qu(t,n){return t=Kn(22,t,null,n),t.lanes=0,t}function Ju(t,n,i){return Vr(n,t.child,null,i),t=Oh(n,n.pendingProps.children),t.flags|=2,n.memoizedState=null,t}function kA(t,n,i,r,l,c,p,b){if(i)return n.flags&256?(ar(n),n.flags&=-257,Ju(t,n,b)):n.memoizedState!==null?(rr(),n.child=t.child,n.flags|=128,null):(rr(),c=l.fallback,p=n.mode,l=Qu({mode:"visible",children:l.children},p),c=Lr(c,p,b,null),c.flags|=2,l.return=n,c.return=n,l.sibling=c,n.child=l,Vr(n,t.child,null,b),l=n.child,l.memoizedState=Uh(b),l.childLanes=Lh(t,r,b),n.memoizedState=Nh,tl(null,l));if(ar(n),Up(c)){if(r=c.nextSibling&&c.nextSibling.dataset,r)var P=r.dgst;return r=P,r!==""&&(l=Error(s(419)),l.stack="",l.digest=r,Vo({value:l,source:null,stack:null})),Ju(t,n,b)}if(mn||Ir(t,n,b,!1),r=(b&t.childLanes)!==0,mn||r){if(ir.current!==null)return Ju(t,n,b);if(r=qe,r!==null&&(l=qa(r,b),l!==0&&l!==p.retryLane))throw p.retryLane=l,Ur(t,l),$n(r,t,l),wh;return Np(c)||mc(),Ju(t,n,b)}return Np(c)?(n.flags|=192,n.child=t.child,null):(t=p.treeContext,Ye=bi(c.nextSibling),yn=n,_e=!0,Qa=null,yi=!1,t!==null&&y0(n,t),n=Oh(n,l.children),n.flags|=134221824,n)}function V_(t,n,i){t.lanes|=n;var r=t.alternate;r!==null&&(r.lanes|=n),wu(t.return,n,i)}function X_(t){for(var n=null;t!==null;){var i=t.alternate;i!==null&&Bu(i)===null&&(n=t),t=t.sibling}return n}function ju(t,n,i,r,l,c){var p=t.memoizedState;p===null?t.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:i,tailMode:l,treeForkCount:c}:(p.isBackwards=n,p.rendering=null,p.renderingStartTime=0,p.last=r,p.tail=i,p.tailMode=l,p.treeForkCount=c)}function Ph(t){var n=t.child;for(t.child=null;n!==null;){var i=n.sibling;n.sibling=t.child,t.child=n,n=i}}function Ih(t,n,i){var r=n.pendingProps,l=r.revealOrder,c=r.tail;r=r.children;var p=Ln.current;if(n.flags&128)return Qo(n,p),null;var b=(p&2)!==0;if(b?(p=p&1|2,n.flags|=128):p&=1,Qo(n,p),l==="backwards"&&t!==null?(Ph(t),xn(t,n,r,i),Ph(t)):xn(t,n,r,i),r=_e?Go:0,!b&&t!==null&&(t.flags&128)!==0)t:for(t=n.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&V_(t,i,n);else if(t.tag===19)V_(t,i,n);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===n)break t;for(;t.sibling===null;){if(t.return===null||t.return===n)break t;t=t.return}t.sibling.return=t.return,t=t.sibling}switch(l){case"backwards":i=X_(n.child),i===null?(l=n.child,n.child=null):(l=i.sibling,i.sibling=null,Ph(n)),ju(n,!0,l,null,c,r);break;case"unstable_legacy-backwards":for(i=null,l=n.child,n.child=null;l!==null;){if(t=l.alternate,t!==null&&Bu(t)===null){n.child=l;break}t=l.sibling,l.sibling=i,i=l,l=t}ju(n,!0,i,null,c,r);break;case"together":ju(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:i=X_(n.child),i===null?(l=n.child,n.child=null):(l=i.sibling,i.sibling=null),ju(n,!1,l,i,c,r)}return n.child}function k_(t,n,i){var r=n.pendingProps;return ja(n,n.type,r.value),xn(t,n,r.children,i),n.child}function Ra(t,n,i){if(t!==null&&(n.dependencies=t.dependencies),ur|=n.lanes,(i&n.childLanes)===0)if(t!==null){if(Ir(t,n,i,!1),(i&n.childLanes)===0)return null}else return null;if(t!==null&&n.child!==t.child)throw Error(s(153));if(n.child!==null){for(t=n.child,i=Ma(t,t.pendingProps),n.child=i,i.return=n;t.sibling!==null;)t=t.sibling,i=i.sibling=Ma(t,t.pendingProps),i.return=n;i.sibling=null}return n.child}function zh(t,n){return(t.lanes&n)!==0?!0:(t=t.dependencies,!!(t!==null&&Du(t)))}function WA(t,n,i){switch(n.tag){case 3:wn(n,n.stateNode.containerInfo),ja(n,hn,t.memoizedState.cache),Or();break;case 27:case 5:Bn(n);break;case 4:wn(n,n.stateNode.containerInfo);break;case 10:ja(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,lh(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return ar(n),n.flags|=128,null;r=Ir(t,n,i,!1);var l=n.child.childLanes;return r||(i&l)!==0?G_(t,n,i):(ar(n),t=Ra(t,n,i),t!==null?t.sibling:null)}ar(n);break;case 19:if(n.flags&128)return Ih(t,n,i);if(l=(t.flags&128)!==0,r=(i&n.childLanes)!==0,r||(Ir(t,n,i,!1),r=(i&n.childLanes)!==0),l){if(r)return Ih(t,n,i);n.flags|=128}if(l=n.memoizedState,l!==null&&(l.rendering=null,l.tail=null,l.lastEffect=null),Qo(n,Ln.current),r)break;return null;case 22:return n.lanes=0,P_(t,n,i,n.pendingProps);case 24:ja(n,hn,t.memoizedState.cache)}return Ra(t,n,i)}function W_(t,n,i){if(t!==null)if(t.memoizedProps!==n.pendingProps)mn=!0;else{if(!zh(t,i)&&(n.flags&128)===0)return mn=!1,WA(t,n,i);mn=(t.flags&131072)!==0}else mn=!1,_e&&(n.flags&1048576)!==0&&E0(n,Go,n.index);switch(n.lanes=0,n.tag){case 16:t:{var r=n.pendingProps;if(t=Hr(n.elementType),n.type=t,typeof t=="function")kd(t)?(r=kr(t,r),n.tag=1,n=F_(null,n,t,r,i)):(n.tag=0,n=Dh(null,n,t,r,i));else{if(t!=null){var l=t.$$typeof;if(l===X){n.tag=11,n=U_(null,n,t,r,i);break t}else if(l===nt){n.tag=14,n=L_(null,n,t,r,i);break t}else if(l===j){n.tag=10,n.type=t,n=k_(null,n,i);break t}}throw n=Ft(t)||t,Error(s(306,n,""))}}return n;case 0:return Dh(t,n,n.type,n.pendingProps,i);case 1:return r=n.type,l=kr(r,n.pendingProps),F_(t,n,r,l,i);case 3:t:{if(wn(n,n.stateNode.containerInfo),t===null)throw Error(s(387));r=n.pendingProps;var c=n.memoizedState;l=c.element,ih(t,n),Ko(n,r,null,i);var p=n.memoizedState;if(r=p.cache,ja(n,hn,r),r!==c.cache&&Jd(n,[hn],i,!0),Zo(),r=p.element,c.isDehydrated)if(c={element:r,isDehydrated:!1,cache:p.cache},n.updateQueue.baseState=c,n.memoizedState=c,n.flags&256){n=H_(t,n,r,i);break t}else if(r!==l){l=xi(Error(s(424)),n),Vo(l),n=H_(t,n,r,i);break t}else{switch(t=n.stateNode.containerInfo,t.nodeType){case 9:t=t.body;break;default:t=t.nodeName==="HTML"?t.ownerDocument.body:t}for(Ye=bi(t.firstChild),yn=n,_e=!0,Qa=null,yi=!0,i=P0(n,null,r,i),n.child=i;i;)i.flags=i.flags&-3|134221824,i=i.sibling}else{if(Or(),r===l){n=Ra(t,n,i);break t}xn(t,n,r,i)}n=n.child}return n;case 26:return Gs(t,n),t===null?(i=gS(n.type,null,n.pendingProps,null))?n.memoizedState=i:_e||(n.stateNode=Kv(n.type,n.pendingProps,cn.current,n)):n.memoizedState=gS(n.type,t.memoizedProps,n.pendingProps,t.memoizedState),null;case 27:return Bn(n),t===null&&_e&&(r=n.stateNode=dS(n.type,n.pendingProps,cn.current),yn=n,yi=!0,l=Ye,hr(n.type)?(Lp=l,Ye=bi(r.firstChild)):Ye=l),xn(t,n,n.pendingProps.children,i),Gs(t,n),t===null&&(n.flags|=4194304),n.child;case 5:return t===null&&_e&&((l=r=Ye)&&(r=F1(r,n.type,n.pendingProps,yi),r!==null?(n.stateNode=r,yn=n,Ye=bi(r.firstChild),yi=!1,l=!0):l=!1),l||Ja(n)),Bn(n),l=n.type,c=n.pendingProps,p=t!==null?t.memoizedProps:null,r=c.children,Tp(l,c)?r=null:p!==null&&Tp(l,p)&&(n.flags|=32),n.memoizedState!==null&&(l=fh(t,n,OA,null,null,i),ro._currentValue=l),Gs(t,n),xn(t,n,r,i),n.child;case 6:return t===null&&_e&&((t=i=Ye)&&(i=H1(i,n.pendingProps,yi),i!==null?(n.stateNode=i,yn=n,Ye=null,t=!0):t=!1),t||Ja(n)),null;case 13:return G_(t,n,i);case 4:return wn(n,n.stateNode.containerInfo),r=n.pendingProps,t===null?n.child=Vr(n,null,r,i):xn(t,n,r,i),n.child;case 11:return U_(t,n,n.type,n.pendingProps,i);case 7:return r=n.pendingProps,Gs(t,n),xn(t,n,r,i),n.child;case 8:return xn(t,n,n.pendingProps.children,i),n.child;case 12:return xn(t,n,n.pendingProps.children,i),n.child;case 10:return k_(t,n,i);case 9:return l=n.type._context,r=n.pendingProps.children,zr(n),l=Nn(l),r=r(l),n.flags|=1,xn(t,n,r,i),n.child;case 14:return L_(t,n,n.type,n.pendingProps,i);case 15:return O_(t,n,n.type,n.pendingProps,i);case 19:return Ih(t,n,i);case 31:return XA(t,n,i);case 22:return P_(t,n,i,n.pendingProps);case 24:return zr(n),r=Nn(hn),t===null?(l=th(),l===null&&(l=qe,c=jd(),l.pooledCache=c,c.refCount++,c!==null&&(l.pooledCacheLanes|=i),l=c),n.memoizedState={parent:r,cache:l},nh(n),ja(n,hn,l)):((t.lanes&i)!==0&&(ih(t,n),Ko(n,null,null,i),Zo()),l=t.memoizedState,c=n.memoizedState,l.parent!==r?(l={parent:r,cache:r},n.memoizedState=l,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=l),ja(n,hn,r)):(r=c.cache,ja(n,hn,r),r!==l.cache&&Jd(n,[hn],i,!0))),xn(t,n,n.pendingProps.children,i),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=t===null?18882560:18874368:_e&&Ru(n),t!==null&&t.memoizedProps.name!==r.name?n.flags|=4194816:Gs(t,n),xn(t,n,r.children,i),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ca(t){t.flags|=4}function Bh(t,n,i,r,l){var c;if((c=(t.mode&32)!==0)&&(c=i===null?xS(n,r):xS(n,r)&&(r.src!==i.src||r.srcSet!==i.srcSet)),c){if(t.flags|=16777216,(l&335544128)===l)if(t.stateNode.complete)t.flags|=8192;else if(Av())t.flags|=8192;else throw Gr=Ou,eh}else t.flags&=-16777217}function q_(t,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)t.flags&=-16777217;else if(t.flags|=16777216,!MS(n))if(Av())t.flags|=8192;else throw Gr=Ou,eh}function $u(t,n){n!==null&&(t.flags|=4),t.flags&16384&&(n=t.tag!==22?Ss():536870912,t.lanes|=n,qs|=n)}function el(t,n){if(!_e)switch(t.tailMode){case"visible":break;case"collapsed":for(var i=t.tail,r=null;i!==null;)i.alternate!==null&&(r=i),i=i.sibling;r===null?n||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null;break;default:for(n=t.tail,i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?t.tail=null:i.sibling=null}}function Ze(t){var n=t.alternate!==null&&t.alternate.child===t.child,i=0,r=0;if(n)for(var l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags&1206910976,r|=l.flags&1206910976,l.return=t,l=l.sibling;else for(l=t.child;l!==null;)i|=l.lanes|l.childLanes,r|=l.subtreeFlags,r|=l.flags,l.return=t,l=l.sibling;return t.subtreeFlags|=r,t.childLanes=i,n}function qA(t,n,i){var r=n.pendingProps;switch(Yd(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ze(n),null;case 1:return Ze(n),null;case 3:return i=n.stateNode,r=null,t!==null&&(r=t.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),Ta(hn),W(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(Os(n)?Ca(n):t===null||t.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,Kd())),Ze(n),null;case 26:var l=n.type,c=n.memoizedState;return t===null?(Ca(n),c!==null?(Ze(n),q_(n,c)):(Ze(n),Bh(n,l,null,r,i))):c?c!==t.memoizedState?(Ca(n),Ze(n),q_(n,c)):(Ze(n),n.flags&=-16777217):(t=t.memoizedProps,t!==r&&Ca(n),Ze(n),Bh(n,l,t,r,i)),null;case 27:if(Be(n),i=cn.current,l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ca(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ze(n),n.subtreeFlags&=-33554433,null}t=un.current,Os(n)?T0(n):(t=dS(l,r,i),n.stateNode=t,Ca(n))}return Ze(n),n.subtreeFlags&=-33554433,null;case 5:if(Be(n),l=n.type,t!==null&&n.stateNode!=null)t.memoizedProps!==r&&Ca(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return Ze(n),n.subtreeFlags&=-33554433,null}if(c=un.current,Os(n))T0(n);else{var p=dl(cn.current);switch(c){case 1:c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case 2:c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;default:switch(l){case"svg":c=p.createElementNS("http://www.w3.org/2000/svg",l);break;case"math":c=p.createElementNS("http://www.w3.org/1998/Math/MathML",l);break;case"script":c=p.createElement("div"),c.innerHTML="<script><\/script>",c=c.removeChild(c.firstChild);break;case"select":c=typeof r.is=="string"?p.createElement("select",{is:r.is}):p.createElement("select"),r.multiple?c.multiple=!0:r.size&&(c.size=r.size);break;default:c=typeof r.is=="string"?p.createElement(l,{is:r.is}):p.createElement(l)}}c[Sn]=n,c[Dn]=r;t:for(p=n.child;p!==null;){if(p.tag===5||p.tag===6)c.appendChild(p.stateNode);else if(p.tag!==4&&p.tag!==27&&p.child!==null){p.child.return=p,p=p.child;continue}if(p===n)break t;for(;p.sibling===null;){if(p.return===null||p.return===n)break t;p=p.return}p.sibling.return=p.return,p=p.sibling}n.stateNode=c;t:switch(Pn(c,l,r),l){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break t;case"img":r=!0;break t;default:r=!1}r&&Ca(n)}}return Ze(n),n.subtreeFlags&=-33554433,Bh(n,n.type,t===null?null:t.memoizedProps,n.pendingProps,i),null;case 6:if(t&&n.stateNode!=null)t.memoizedProps!==r&&Ca(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(t=cn.current,Os(n)){if(t=n.stateNode,i=n.memoizedProps,r=null,l=yn,l!==null)switch(l.tag){case 27:case 5:r=l.memoizedProps}t[Sn]=n,t=!!(t.nodeValue===i||r!==null&&r.suppressHydrationWarning===!0||Wv(t.nodeValue,i)),t||Ja(n,!0)}else t=dl(t).createTextNode(r),t[Sn]=n,n.stateNode=t}return Ze(n),null;case 31:if(i=n.memoizedState,t===null||t.memoizedState!==null){if(r=Os(n),i!==null){if(t===null){if(!r)throw Error(s(318));if(t=n.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(s(557));t[Sn]=n}else Or(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ze(n),t=!1}else i=Kd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=i),t=!0;if(!t)return n.flags&256?(oi(n),n):(oi(n),null);if((n.flags&128)!==0)throw Error(s(558))}return Ze(n),null;case 13:if(r=n.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(l=Os(n),r!==null&&r.dehydrated!==null){if(t===null){if(!l)throw Error(s(318));if(l=n.memoizedState,l=l!==null?l.dehydrated:null,!l)throw Error(s(317));l[Sn]=n}else Or(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;Ze(n),l=!1}else l=Kd(),t!==null&&t.memoizedState!==null&&(t.memoizedState.hydrationErrors=l),l=!0;if(!l)return n.flags&256?(oi(n),n):(oi(n),null)}return oi(n),(n.flags&128)!==0?(n.lanes=i,n):(i=r!==null,t=t!==null&&t.memoizedState!==null,i&&(r=n.child,l=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(l=r.alternate.memoizedState.cachePool.pool),c=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(c=r.memoizedState.cachePool.pool),c!==l&&(r.flags|=2048)),i!==t&&i&&(n.child.flags|=8192),$u(n,n.updateQueue),Ze(n),null);case 4:return W(),t===null&&Sp(n.stateNode.containerInfo),n.flags|=67108864,Ze(n),null;case 10:return Ta(n.type),Ze(n),null;case 19:if(uh(n),r=n.memoizedState,r===null)return Ze(n),null;if(l=(n.flags&128)!==0,c=r.rendering,c===null)if(l)el(r,!1);else{if(on!==0||t!==null&&(t.flags&128)!==0)for(t=n.child;t!==null;){if(c=Bu(t),c!==null){for(n.flags|=128,el(r,!1),t=c.updateQueue,n.updateQueue=t,$u(n,t),n.subtreeFlags=0,t=i,i=n.child;i!==null;)S0(i,t),i=i.sibling;return Qo(n,Ln.current&1|2),_e&&Ea(n,r.treeForkCount),n.child}t=t.sibling}r.tail!==null&&dt()>fc&&(n.flags|=128,l=!0,el(r,!1),n.lanes=4194304)}else{if(!l)if(t=Bu(c),t!==null){if(n.flags|=128,l=!0,t=t.updateQueue,n.updateQueue=t,$u(n,t),el(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!c.alternate&&!_e)return Ze(n),null}else 2*dt()-r.renderingStartTime>fc&&i!==536870912&&(n.flags|=128,l=!0,el(r,!1),n.lanes=4194304);r.isBackwards?(c.sibling=n.child,n.child=c):(t=r.last,t!==null?t.sibling=c:n.child=c,r.last=c)}if(r.tail!==null){t=r.tail;t:{for(i=t;i!==null;){if(i.alternate!==null){i=!1;break t}i=i.sibling}i=!0}return r.rendering=t,r.tail=t.sibling,r.renderingStartTime=dt(),t.sibling=null,c=Ln.current,c=l?c&1|2:c&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!i||_e?Qo(n,c):(i=c,ee(Un,n),ee(Ln,i),Fn===null&&(Fn=n)),_e&&Ea(n,r.treeForkCount),t}return Ze(n),null;case 22:case 23:return oi(n),oh(),r=n.memoizedState!==null,t!==null?t.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(i&536870912)!==0&&(n.flags&128)===0&&(Ze(n),n.subtreeFlags&6&&(n.flags|=8192)):Ze(n),i=n.updateQueue,i!==null&&$u(n,i.retryQueue),i=null,t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==i&&(n.flags|=2048),t!==null&&Ce(Fr),null;case 24:return i=null,t!==null&&(i=t.memoizedState.cache),n.memoizedState.cache!==i&&(n.flags|=2048),Ta(hn),Ze(n),null;case 25:return null;case 30:return n.flags|=33554432,Ze(n),null}throw Error(s(156,n.tag))}function YA(t,n){switch(Yd(n),n.tag){case 1:return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 3:return Ta(hn),W(),t=n.flags,(t&65536)!==0&&(t&128)===0?(n.flags=t&-65537|128,n):null;case 26:case 27:case 5:return Be(n),null;case 31:if(n.memoizedState!==null){if(oi(n),n.alternate===null)throw Error(s(340));Or()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 13:if(oi(n),t=n.memoizedState,t!==null&&t.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Or()}return t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 19:return uh(n),t=n.flags,t&65536?(n.flags=t&-65537|128,t=n.memoizedState,t!==null&&(t.rendering=null,t.tail=null),n.flags|=4,n):null;case 4:return W(),null;case 10:return Ta(n.type),null;case 22:case 23:return oi(n),oh(),t!==null&&Ce(Fr),t=n.flags,t&65536?(n.flags=t&-65537|128,n):null;case 24:return Ta(hn),null;case 25:return null;default:return null}}function Y_(t,n){switch(Yd(n),n.tag){case 3:Ta(hn),W();break;case 26:case 27:case 5:Be(n);break;case 4:W();break;case 31:n.memoizedState!==null&&oi(n);break;case 13:oi(n);break;case 19:uh(n);break;case 10:Ta(n.type);break;case 22:case 23:oi(n),oh(),t!==null&&Ce(Fr);break;case 24:Ta(hn)}}function nl(t,n){try{var i=n.updateQueue,r=i!==null?i.lastEffect:null;if(r!==null){var l=r.next;i=l;do{if((i.tag&t)===t){r=void 0;var c=i.create,p=i.inst;r=c(),p.destroy=r}i=i.next}while(i!==l)}}catch(b){Ge(n,n.return,b)}}function sr(t,n,i){try{var r=n.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var c=l.next;r=c;do{if((r.tag&t)===t){var p=r.inst,b=p.destroy;if(b!==void 0){p.destroy=void 0,l=n;var P=i,K=b;try{K()}catch(st){Ge(l,P,st)}}}r=r.next}while(r!==c)}}catch(st){Ge(n,n.return,st)}}function Z_(t){var n=t.updateQueue;if(n!==null){var i=t.stateNode;try{z0(n,i)}catch(r){Ge(t,t.return,r)}}}function K_(t,n,i){i.props=kr(t.type,t.memoizedProps),i.state=t.memoizedState;try{i.componentWillUnmount()}catch(r){Ge(t,n,r)}}function $i(t,n){try{var i=t.ref;if(i!==null){switch(t.tag){case 26:case 27:case 5:var r=t.stateNode;break;case 30:var l=t.stateNode,c=Sa(t.memoizedProps,l);(l.ref===null||l.ref.name!==c)&&(l.ref=nS(c)),r=l.ref;break;case 7:if(t.stateNode===null){var p=new di(t);_(t.child,!1,z1,p,void 0,void 0),t.stateNode=p}r=t.stateNode;break;default:r=t.stateNode}typeof i=="function"?t.refCleanup=i(r):i.current=r}}catch(b){Ge(t,n,b)}}function On(t,n){var i=t.ref,r=t.refCleanup;if(i!==null)if(typeof r=="function")try{r()}catch(l){Ge(t,n,l)}finally{t.refCleanup=null,t=t.alternate,t!=null&&(t.refCleanup=null)}else if(typeof i=="function")try{i(null)}catch(l){Ge(t,n,l)}else i.current=null}function tc(t,n){if((t.tag===5||t.tag===27||t.tag===6)&&t.alternate===null&&n!==null)for(var i=0;i<n.length;i++)lS(t.stateNode,n[i])}function Q_(t){for(var n=t.return;n!==null&&(Hh(n)&&lS(t.stateNode,n.stateNode),!Fh(n));)n=n.return}function il(t){for(var n=t.return;n!==null&&(Hh(n)&&B1(t.stateNode,n.stateNode),!Fh(n));)n=n.return}function Fh(t){return t.tag===5||t.tag===3||t.tag===27}function Hh(t){return t&&t.tag===7&&t.stateNode!==null}function Gh(t){var n=t.type,i=t.memoizedProps,r=t.stateNode;try{t:switch(n){case"button":case"input":case"select":case"textarea":i.autoFocus&&r.focus();break t;case"img":i.src?r.src=i.src:i.srcSet&&(r.srcset=i.srcSet)}}catch(l){Ge(t,t.return,l)}}function Vh(t,n,i){try{var r=t.stateNode;S1(r,t.type,i,n),r[Dn]=n}catch(l){Ge(t,t.return,l)}}function J_(t){return t.tag===5||t.tag===3||t.tag===26||t.tag===27&&hr(t.type)||t.tag===4}function Xh(t){t:for(;;){for(;t.sibling===null;){if(t.return===null||J_(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.tag===27&&hr(t.type)||t.flags&2||t.child===null||t.tag===4)continue t;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function kh(t,n,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?(i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i).insertBefore(l,n):(n=i.nodeType===9?i.body:i.nodeName==="HTML"?i.ownerDocument.body:i,n.appendChild(l),i=i._reactRootContainer,i!=null||n.onclick!==null||(n.onclick=Qi)),tc(t,r),re=!0;else if(l!==4&&(l===27&&(tc(t,r),r=null,hr(t.type)&&(i=t.stateNode,n=null)),t=t.child,t!==null))for(kh(t,n,i,r),t=t.sibling;t!==null;)kh(t,n,i,r),t=t.sibling}function ec(t,n,i,r){var l=t.tag;if(l===5||l===6)l=t.stateNode,n?i.insertBefore(l,n):i.appendChild(l),tc(t,r),re=!0;else if(l!==4&&(l===27&&(tc(t,r),r=null,hr(t.type)&&(i=t.stateNode)),t=t.child,t!==null))for(ec(t,n,i,r),t=t.sibling;t!==null;)ec(t,n,i,r),t=t.sibling}function j_(t){var n=t.stateNode,i=t.memoizedProps;try{for(var r=t.type,l=n.attributes;l.length;)n.removeAttributeNode(l[0]);Pn(n,r,i),n[Sn]=t,n[Dn]=i}catch(c){Ge(t,t.return,c)}}var nc=!1,li=null;function $_(t){(t.tag===30||(t.subtreeFlags&33554432)!==0)&&(nc=!0)}var ta=null;function tv(){var t=ta;return ta=null,t}var Qn=0;function Vs(t,n,i,r,l){return Qn=0,ev(t.child,n,i,r,l)}function ev(t,n,i,r,l){for(var c=!1;t!==null;){if(t.tag===5){var p=t.stateNode;if(r!==null){var b=Rp(p);r.push(b),b.view&&(c=!0)}else c||Rp(p).view&&(c=!0);nc=!0,tS(p,Qn===0?n:n+"_"+Qn,i),Qn++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&l||ev(t.child,n,i,r,l)&&(c=!0));t=t.sibling}return c}function ea(t,n){for(;t!==null;)t.tag===5?eS(t.stateNode,t.memoizedProps):(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&n||ea(t.child,n)),t=t.sibling}function ic(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if((t.tag!==22||t.memoizedState===null)&&(ic(t),t.tag===30&&(t.flags&18874368)!==0&&t.stateNode.paired)){var n=t.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var i=n.name;n=xa(n.default,n.share),n!=="none"&&(Vs(t,i,n,null,!1)||ea(t.child,!1))}t=t.sibling}}function Wh(t,n){if(t.tag===30){var i=t.stateNode,r=t.memoizedProps,l=Sa(r,i),c=xa(r.default,i.paired?r.share:r.enter);c!=="none"?Vs(t,l,c,null,!1)?(ic(t),i.paired||n||Qs(t,r.onEnter)):ea(t.child,!1):ic(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Wh(t,n),t=t.sibling;else ic(t)}function qh(t){if(li!==null&&li.size!==0){var n=li;if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var i=t.memoizedProps,r=i.name;if(r!=null&&r!=="auto"){var l=n.get(r);if(l!==void 0){var c=xa(i.default,i.share);if(c!=="none"&&(Vs(t,r,c,null,!1)?(c=t.stateNode,l.paired=c,c.paired=l,Qs(t,i.onShare)):ea(t.child,!1)),n.delete(r),n.size===0)break}}}qh(t)}t=t.sibling}}}function Yh(t){if(t.tag===30){var n=t.memoizedProps,i=Sa(n,t.stateNode),r=li!==null?li.get(i):void 0,l=xa(n.default,r!==void 0?n.share:n.exit);l!=="none"&&(Vs(t,i,l,null,!1)?r!==void 0?(l=t.stateNode,r.paired=l,l.paired=r,li.delete(i),Qs(t,n.onShare)):Qs(t,n.onExit):ea(t.child,!1)),li!==null&&qh(t)}else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)Yh(t),t=t.sibling;else li!==null&&qh(t)}function nv(t){for(t=t.child;t!==null;){if(t.tag===30){var n=t.memoizedProps,i=Sa(n,t.stateNode);n=xa(n.default,n.update),t.flags&=-5,n!=="none"&&Vs(t,i,n,t.memoizedState=[],!1)}else(t.subtreeFlags&33554432)!==0&&nv(t);t=t.sibling}}function Zh(t){if((t.subtreeFlags&18874368)!==0)for(t=t.child;t!==null;){if(t.tag!==22||t.memoizedState===null){if(t.tag===30&&(t.flags&18874368)!==0){var n=t.stateNode;n.paired!==null&&(n.paired=null,ea(t.child,!1))}Zh(t)}t=t.sibling}}function ac(t){if(t.tag===30)t.stateNode.paired=null,ea(t.child,!1),Zh(t);else if((t.subtreeFlags&33554432)!==0)for(t=t.child;t!==null;)ac(t),t=t.sibling;else Zh(t)}function iv(t){for(t=t.child;t!==null;)t.tag===30?ea(t.child,!1):(t.subtreeFlags&33554432)!==0&&iv(t),t=t.sibling}function Kh(t,n,i,r,l,c,p){for(var b=!1;n!==null;){if(n.tag===5){var P=n.stateNode;if(c!==null&&Qn<c.length){var K=c[Qn],st=Rp(P);(K.view||st.view)&&(b=!0);var _t;if(_t=(t.flags&4)===0)if(st.clip)_t=!0;else{_t=K.rect;var q=st.rect;_t=_t.y!==q.y||_t.x!==q.x||_t.height!==q.height||_t.width!==q.width}_t&&(t.flags|=4),st.abs?st=!K.abs:(K=K.rect,st=st.rect,st=K.height!==st.height||K.width!==st.width),st&&(t.flags|=32)}else t.flags|=32;(t.flags&4)!==0&&tS(P,Qn===0?i:i+"_"+Qn,l),b&&(t.flags&4)!==0||(ta===null&&(ta=[]),ta.push(P,Qn===0?r:r+"_"+Qn,n.memoizedProps)),Qn++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&p?t.flags|=n.flags&32:Kh(t,n.child,i,r,l,c,p)&&(b=!0));n=n.sibling}return b}function av(t,n){for(t=t.child;t!==null;){if(t.tag===30){var i=t.memoizedProps,r=t.stateNode,l=Sa(i,r),c=xa(i.default,i.update),p;p=t.memoizedState,t.memoizedState=null,r=t;var b=t.child;Qn=0,l=Kh(r,b,l,l,c,p,!1),(t.flags&4)!==0&&l&&Qs(t,i.onUpdate)}else(t.subtreeFlags&33554432)!==0&&av(t);t=t.sibling}}var Tn=!1,Ie=!1,na=!1,Qh=!1,rv=typeof WeakSet=="function"?WeakSet:Set,bn=null,ia=!1,al=!1,rc=!1,Jh=!1;function ZA(t,n,i){if(t=t.containerInfo,Ep=so,t=u0(t),zd(t)){if("selectionStart"in t)var r={start:t.selectionStart,end:t.selectionEnd};else t:{r=(r=t.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var c=l.anchorOffset,p=l.focusNode;l=l.focusOffset;try{r.nodeType,p.nodeType}catch{r=null;break t}var b=0,P=-1,K=-1,st=0,_t=0,q=t,at=null;e:for(;;){for(var zt;q!==r||c!==0&&q.nodeType!==3||(P=b+c),q!==p||l!==0&&q.nodeType!==3||(K=b+l),q.nodeType===3&&(b+=q.nodeValue.length),(zt=q.firstChild)!==null;)at=q,q=zt;for(;;){if(q===t)break e;if(at===r&&++st===c&&(P=b),at===p&&++_t===l&&(K=b),(zt=q.nextSibling)!==null)break;q=at,at=q.parentNode}q=zt}r=P===-1||K===-1?null:{start:P,end:K}}else r=null}r=r||{start:0,end:0}}else r=null;for(yp={focusedElem:t,selectionRange:r},so=!1,i=(i&335544064)===i,bn=n,n=i?9270:1024;bn!==null;){if(t=bn,i&&(r=t.deletions,r!==null))for(c=0;c<r.length;c++)i&&Yh(r[c]);if(t.alternate===null&&(t.flags&2)!==0)i&&$_(t),sc(i);else{if(t.tag===22){if(r=t.alternate,t.memoizedState!==null){r!==null&&r.memoizedState===null&&i&&Yh(r),sc(i);continue}else if(r!==null&&r.memoizedState!==null){i&&$_(t),sc(i);continue}}r=t.child,(t.subtreeFlags&n)!==0&&r!==null?(r.return=t,bn=r):(i&&nv(t),sc(i))}}li=null}function sc(t){for(;bn!==null;){var n=bn,i=t,r=n.alternate,l=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((l&1024)!==0&&r!==null){i=void 0,l=r.memoizedProps,r=r.memoizedState;var c=n.stateNode;try{var p=kr(n.type,l);i=c.getSnapshotBeforeUpdate(p,r),c.__reactInternalSnapshotBeforeUpdate=i}catch(b){Ge(n,n.return,b)}}break;case 3:if((l&1024)!==0){if(r=n.stateNode.containerInfo,i=r.nodeType,i===9)Dp(r);else if(i===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":Dp(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:i&&r!==null&&(i=Sa(r.memoizedProps,r.stateNode),l=n.memoizedProps,l=xa(l.default,l.update),l!=="none"&&Vs(r,i,l,r.memoizedState=[],!0));break;default:if((l&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,bn=r;break}bn=n.return}}function sv(t,n,i){var r=i.flags;switch(i.tag){case 0:case 11:case 15:aa(t,i),r&4&&nl(5,i);break;case 1:if(aa(t,i),r&4)if(t=i.stateNode,n===null)try{t.componentDidMount()}catch(p){Ge(i,i.return,p)}else{var l=kr(i.type,n.memoizedProps);n=n.memoizedState;try{t.componentDidUpdate(l,n,t.__reactInternalSnapshotBeforeUpdate)}catch(p){Ge(i,i.return,p)}}r&64&&Z_(i),r&512&&$i(i,i.return);break;case 3:if(aa(t,i),r&64&&(t=i.updateQueue,t!==null)){if(n=null,i.child!==null)switch(i.child.tag){case 27:case 5:n=i.child.stateNode;break;case 1:n=i.child.stateNode}try{z0(t,n)}catch(p){Ge(i,i.return,p)}}break;case 27:n===null&&r&4&&j_(i);case 26:case 5:aa(t,i),n===null&&r&4&&Gh(i),r&512&&$i(i,i.return);break;case 12:aa(t,i);break;case 31:aa(t,i),r&4&&cv(t,i);break;case 13:aa(t,i),r&4&&fv(t,i),r&64&&(t=i.memoizedState,t!==null&&(t=t.dehydrated,t!==null&&(i=s1.bind(null,i),G1(t,i))));break;case 22:if(r=i.memoizedState!==null||Tn,!r){var c=n!==null&&n.memoizedState!==null||Ie;n=Tn,l=Ie,Tn=r,(Ie=c)&&!l?(r=2,(i.subtreeFlags&8772)!==0&&(r|=1),Bi(t,i,r)):aa(t,i),Tn=n,Ie=l}break;case 30:aa(t,i),r&512&&$i(i,i.return);break;case 7:r&512&&$i(i,i.return);default:aa(t,i)}}function jh(t,n){for(t=t.child;t!==null;)ov(t,n),t=t.sibling}function ov(t,n){switch(t.tag){case 5:case 26:try{var i=t.stateNode;if(n){var r=i.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var l=t.stateNode,c=t.memoizedProps.style,p=c!=null&&c.hasOwnProperty("display")?c.display:null;l.style.display=p==null||typeof p=="boolean"?"":(""+p).trim()}}catch(P){Ge(t,t.return,P)}$h(t,n);break;case 6:try{t.stateNode.nodeValue=n?"":t.memoizedProps,re=!0}catch(P){Ge(t,t.return,P)}break;case 18:try{var b=t.stateNode;n?$v(b,!0):$v(t.stateNode,!1)}catch(P){Ge(t,t.return,P)}break;case 22:case 23:t.memoizedState===null&&jh(t,n);break;default:jh(t,n)}}function $h(t,n){if(t.subtreeFlags&67108864)for(t=t.child;t!==null;){t:{var i=t,r=n;switch(i.tag){case 4:ov(i,r);break t;case 22:i.memoizedState===null&&$h(i,r);break t;default:$h(i,r)}}t=t.sibling}}function lv(t){var n=t.alternate;n!==null&&(t.alternate=null,lv(n)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(n=t.stateNode,n!==null&&Ct(n)),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}var je=null,Jn=!1;function Ii(t,n,i){for(i=i.child;i!==null;)uv(t,n,i),i=i.sibling}function uv(t,n,i){if($t&&typeof $t.onCommitFiberUnmount=="function")try{$t.onCommitFiberUnmount(Kt,i)}catch{}switch(i.tag){case 26:Ie||On(i,n),Ii(t,n,i),i.memoizedState?i.memoizedState.count--:i.stateNode&&!Ie&&(i=i.stateNode,i.parentNode.removeChild(i));break;case 27:Ie||On(i,n),il(i);var r=je,l=Jn;hr(i.type)&&(je=i.stateNode,Jn=!1),Ii(t,n,i),hS(i.stateNode,i.type,i.memoizedProps),je=r,Jn=l;break;case 5:Ie||On(i,n),il(i);case 6:if(i.tag===6&&il(i),r=je,l=Jn,je=null,Ii(t,n,i),je=r,Jn=l,je!==null)if(Jn)try{(je.nodeType===9?je.body:je.nodeName==="HTML"?je.ownerDocument.body:je).removeChild(i.stateNode),re=!0}catch(c){Ge(i,n,c)}else try{je.removeChild(i.stateNode),re=!0}catch(c){Ge(i,n,c)}break;case 18:je!==null&&(Jn?(t=je,jv(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,i.stateNode),oo(t)):jv(je,i.stateNode));break;case 4:r=je,l=Jn,je=i.stateNode.containerInfo,Jn=!0,Ii(t,n,i),je=r,Jn=l;break;case 0:case 11:case 14:case 15:sr(2,i,n),Ie||sr(4,i,n),Ii(t,n,i);break;case 1:Ie||(On(i,n),r=i.stateNode,typeof r.componentWillUnmount=="function"&&K_(i,n,r)),Ii(t,n,i);break;case 21:Ii(t,n,i);break;case 22:Ie=(r=Ie)||i.memoizedState!==null,Ii(t,n,i),Ie=r;break;case 30:On(i,n),Ii(t,n,i);break;case 7:Ie||On(i,n),Ii(t,n,i);break;default:Ii(t,n,i)}}function cv(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null))){t=t.dehydrated;try{oo(t)}catch(i){Ge(n,n.return,i)}}}function fv(t,n){if(n.memoizedState===null&&(t=n.alternate,t!==null&&(t=t.memoizedState,t!==null&&(t=t.dehydrated,t!==null))))try{oo(t)}catch(i){Ge(n,n.return,i)}}function KA(t){switch(t.tag){case 31:case 13:case 19:var n=t.stateNode;return n===null&&(n=t.stateNode=new rv),n;case 22:return t=t.stateNode,n=t._retryCache,n===null&&(n=t._retryCache=new rv),n;default:throw Error(s(435,t.tag))}}function oc(t,n){var i=KA(t);n.forEach(function(r){if(!i.has(r)){i.add(r);var l=o1.bind(null,t,r);r.then(l,l)}})}function Wn(t,n,i){var r=n.deletions;if(r!==null)for(var l=0;l<r.length;l++){var c=r[l],p=t,b=n,P=b;t:for(;P!==null;){switch(P.tag){case 27:if(hr(P.type)){je=P.stateNode,Jn=!1;break t}break;case 5:je=P.stateNode,Jn=!1;break t;case 3:case 4:je=P.stateNode.containerInfo,Jn=!0;break t}P=P.return}if(je===null)throw Error(s(160));uv(p,b,c),je=null,Jn=!1,p=c.alternate,p!==null&&(p.return=null),c.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)dv(n,t,i),n=n.sibling}var zi=null;function dv(t,n,i){var r=t.alternate,l=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(l&4&&(r=t.updateQueue,r=r!==null?r.events:null,r!==null))for(var c=0;c<r.length;c++){var p=r[c];p.ref.impl=p.nextImpl}Wn(n,t,i),qn(t),l&4&&(sr(3,t,t.return),nl(3,t),sr(5,t,t.return));break;case 1:Wn(n,t,i),qn(t),l&512&&(Ie||r===null||On(r,r.return)),l&64&&Tn&&(t=t.updateQueue,t!==null&&(n=t.callbacks,n!==null&&(i=t.shared.hiddenCallbacks,t.shared.hiddenCallbacks=i===null?n:i.concat(n))));break;case 26:if(c=zi,Wn(n,t,i),qn(t),l&512&&(Ie||r===null||On(r,r.return)),l&4)if(l=r!==null?r.memoizedState:null,i=t.memoizedState,r===null)if(i===null)if(t.stateNode===null)if(Tn)t.stateNode=Kv(t.type,t.memoizedProps,n.containerInfo,t);else{t:{n=t.type,i=t.memoizedProps,l=c.ownerDocument||c;e:switch(n){case"title":r=l.getElementsByTagName("title")[0],(!r||r[Rt]||r[Sn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=l.createElement(n),l.head.insertBefore(r,l.querySelector("head > title"))),Pn(r,n,i),r[Sn]=t,Ot(r),n=r;break t;case"link":if(c=SS("link","href",l).get(n+(i.href||""))){for(p=0;p<c.length;p++)if(r=c[p],r.getAttribute("href")===(i.href==null||i.href===""?null:i.href)&&r.getAttribute("rel")===(i.rel==null?null:i.rel)&&r.getAttribute("title")===(i.title==null?null:i.title)&&r.getAttribute("crossorigin")===(i.crossOrigin==null?null:i.crossOrigin)){c.splice(p,1);break e}}r=l.createElement(n),Pn(r,n,i),l.head.appendChild(r);break;case"meta":if(c=SS("meta","content",l).get(n+(i.content||""))){for(p=0;p<c.length;p++)if(r=c[p],r.getAttribute("content")===(i.content==null?null:""+i.content)&&r.getAttribute("name")===(i.name==null?null:i.name)&&r.getAttribute("property")===(i.property==null?null:i.property)&&r.getAttribute("http-equiv")===(i.httpEquiv==null?null:i.httpEquiv)&&r.getAttribute("charset")===(i.charSet==null?null:i.charSet)){c.splice(p,1);break e}}r=l.createElement(n),Pn(r,n,i),l.head.appendChild(r);break;default:throw Error(s(468,n))}r[Sn]=t,Ot(r),n=r}t.stateNode=n}else Tn||zp(c,t.type,t.stateNode);else t.stateNode=vS(c,i,t.memoizedProps);else l!==i?(l===null?(n=r.stateNode,n===null||Ie||n.parentNode.removeChild(n)):l.count--,i===null?Tn||zp(c,t.type,t.stateNode):vS(c,i,t.memoizedProps)):i===null&&t.stateNode!==null&&Vh(t,t.memoizedProps,r.memoizedProps);break;case 27:Wn(n,t,i),qn(t),l&512&&(Ie||r===null||On(r,r.return)),r!==null&&l&4&&Vh(t,t.memoizedProps,r.memoizedProps);break;case 5:if(c=na,na=!1,Wn(n,t,i),na=c,qn(t),l&512&&(Ie||r===null||On(r,r.return)),t.flags&32){n=t.stateNode;try{Ts(n,""),re=!0}catch(st){Ge(t,t.return,st)}}l&4&&t.stateNode!=null&&(n=t.memoizedProps,Vh(t,n,r!==null?r.memoizedProps:n)),l&1024&&(Qh=!0);break;case 6:if(Wn(n,t,i),qn(t),l&4){if(t.stateNode===null)throw Error(s(162));n=t.memoizedProps,i=t.stateNode;try{i.nodeValue=n,re=!0}catch(st){Ge(t,t.return,st)}}break;case 3:if(re=!1,Ec=null,c=zi,zi=hl(n.containerInfo),Wn(n,t,i),zi=c,qn(t),l&4&&r!==null&&r.memoizedState.isDehydrated)try{oo(n.containerInfo)}catch(st){Ge(t,t.return,st)}Qh&&(Qh=!1,hv(t)),re=!1;break;case 4:l=na,na=Tn,r=wr(),c=zi,zi=hl(t.stateNode.containerInfo),Wn(n,t,i),qn(t),zi=c,re&&al&&(rc=!0),re=r,na=l;break;case 12:Wn(n,t,i),qn(t);break;case 31:Wn(n,t,i),qn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,oc(t,n)));break;case 13:Wn(n,t,i),qn(t),t.child.flags&8192&&t.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(cc=dt()),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,oc(t,n)));break;case 22:c=t.memoizedState!==null,p=r!==null&&r.memoizedState!==null;var b=Tn,P=Ie,K=na;Tn=b||c,na=K||c,Ie=P||p,Wn(n,t,i),Ie=P,na=K,Tn=b,qn(t),l&8192&&(n=t.stateNode,n._visibility=c?n._visibility&-2:n._visibility|1,!c||r===null||p||Tn||Ie||(n=p||Ie,i=Tn,r=Ie,Tn=c||Tn,Ie=n,or(t,2),Tn=i,Ie=r),!c&&na||jh(t,c)),l&4&&(n=t.updateQueue,n!==null&&(i=n.retryQueue,i!==null&&(n.retryQueue=null,oc(t,i))));break;case 19:Wn(n,t,i),qn(t),l&4&&(n=t.updateQueue,n!==null&&(t.updateQueue=null,oc(t,n)));break;case 30:l&512&&(Ie||r===null||On(r,r.return)),l=wr(),c=al,p=(i&335544064)===i,b=t.memoizedProps,al=p&&xa(b.default,b.update)!=="none",Wn(n,t,i),qn(t),p&&r!==null&&re&&(t.flags|=4),al=c,re=l;break;case 21:break;case 7:l&512&&(Ie||r===null||On(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=t);default:Wn(n,t,i),qn(t)}}function qn(t){var n=t.flags;if(n&2){try{for(var i,r=t.return;r!==null;){if(J_(r)){i=r;break}r=r.return}r=null;for(var l=t.return;l!==null;){if(Hh(l)){var c=l.stateNode;r===null?r=[c]:r.push(c)}if(Fh(l))break;l=l.return}var p=r;if(i==null)throw Error(s(160));switch(i.tag){case 27:var b=i.stateNode,P=Xh(t);ec(t,P,b,p);break;case 5:var K=i.stateNode;i.flags&32&&(Ts(K,""),i.flags&=-33);var st=Xh(t);ec(t,st,K,p);break;case 3:case 4:var _t=i.stateNode.containerInfo,q=Xh(t);kh(t,q,_t,p);break;default:throw Error(s(161))}}catch(at){Ge(t,t.return,at)}t.flags&=-3}n&4096&&(t.flags&=-4097)}function hv(t){if(t.subtreeFlags&1024)for(t=t.child;t!==null;){var n=t;hv(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,so=!0,n.reset(),so=!1),t=t.sibling}}function Xs(t,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)pv(n,t),n=n.sibling;else av(n)}function pv(t,n){var i=t.alternate;if(i===null)Wh(t,!1);else switch(t.tag){case 3:if(Jh=ia=!1,tv(),Xs(n,t),!ia&&!rc){if(t=ta,t!==null)for(var r=0;r<t.length;r+=3){i=t[r];var l=t[r+1];eS(i,t[r+2]),i=i.ownerDocument.documentElement,i!==null&&i.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+l+")"})}t=n.containerInfo,t=t.nodeType===9?t.documentElement:t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName===""&&(t.style.viewTransitionName="none",t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),t.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),Jh=!0}ta=null;break;case 5:Xs(n,t);break;case 4:r=ia,ia=!1,Xs(n,t),ia&&(rc=!0),ia=r;break;case 22:t.memoizedState===null&&(i.memoizedState!==null?Wh(t,!1):Xs(n,t));break;case 30:r=ia,l=tv(),ia=!1,Xs(n,t),ia&&(t.flags|=4);var c=t.memoizedProps,p=t.stateNode;n=Sa(c,p),p=Sa(i.memoizedProps,p);var b=xa(c.default,c.update);b==="none"?n=!1:(c=i.memoizedState,i.memoizedState=null,i=t.child,Qn=0,n=Kh(t,i,n,p,b,c,!0),Qn!==(c===null?0:c.length)&&(t.flags|=32)),(t.flags&4)!==0&&n?(Qs(t,t.memoizedProps.onUpdate),ta=l):l!==null&&(l.push.apply(l,ta),ta=l),ia=(t.flags&32)!==0?!0:r;break;default:Xs(n,t)}}function aa(t,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)sv(t,n.alternate,n),n=n.sibling}function or(t,n){for(t=t.child;t!==null;){var i=t,r=n;switch(i.tag){case 0:case 11:case 14:case 15:sr(4,i,i.return),or(i,r);break;case 1:On(i,i.return);var l=i.stateNode;typeof l.componentWillUnmount=="function"&&K_(i,i.return,l),or(i,r);break;case 27:(r&2)!==0&&hS(i.stateNode,i.type,i.memoizedProps);case 5:On(i,i.return),i.tag!==5&&i.tag!==27||il(i),or(i,r);break;case 6:il(i);break;case 26:On(i,i.return),l=i.stateNode,i.memoizedState!==null||l===null||Ie||l.parentNode.removeChild(l),or(i,r);break;case 22:i.memoizedState===null&&or(i,r);break;case 30:On(i,i.return),or(i,r);break;case 7:On(i,i.return);default:or(i,r)}t=t.sibling}}function Bi(t,n,i){for(i=(n.subtreeFlags&8772)!==0?i:i&-2,n=n.child;n!==null;){var r=n.alternate,l=t,c=n,p=c.flags,b=(i&1)!==0;switch(c.tag){case 0:case 11:case 15:Bi(l,c,i),nl(4,c);break;case 1:if(Bi(l,c,i),r=c,l=r.stateNode,typeof l.componentDidMount=="function")try{l.componentDidMount()}catch(st){Ge(r,r.return,st)}if(r=c,l=r.updateQueue,l!==null){var P=r.stateNode;try{var K=l.shared.hiddenCallbacks;if(K!==null)for(l.shared.hiddenCallbacks=null,l=0;l<K.length;l++)I0(K[l],P)}catch(st){Ge(r,r.return,st)}}b&&p&64&&Z_(c),$i(c,c.return);break;case 27:(i&2)!==0&&j_(c);case 5:c.tag!==5&&c.tag!==27||Q_(c),Bi(l,c,i),b&&r===null&&p&4&&Gh(c),$i(c,c.return);break;case 6:Q_(c);break;case 26:P=c.stateNode,c.memoizedState!==null||P===null||Tn||zp(hl(P.ownerDocument),c.type,P),Bi(l,c,i),b&&r===null&&p&4&&Gh(c),$i(c,c.return);break;case 12:Bi(l,c,i);break;case 31:Bi(l,c,i),b&&p&4&&cv(l,c);break;case 13:Bi(l,c,i),b&&p&4&&fv(l,c);break;case 22:c.memoizedState===null&&Bi(l,c,i),$i(c,c.return);break;case 30:Bi(l,c,i),$i(c,c.return);break;case 7:$i(c,c.return);default:Bi(l,c,i)}n=n.sibling}}function tp(t,n){var i=null;t!==null&&t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(i=t.memoizedState.cachePool.pool),t=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(t=n.memoizedState.cachePool.pool),t!==i&&(t!=null&&t.refCount++,i!=null&&Xo(i))}function ep(t,n){t=null,n.alternate!==null&&(t=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==t&&(n.refCount++,t!=null&&Xo(t))}function Ti(t,n,i,r){var l=(i&335544064)===i;if(n.subtreeFlags&(l?10262:10256))for(n=n.child;n!==null;)mv(t,n,i,r),n=n.sibling;else l&&iv(n)}function mv(t,n,i,r){var l=(i&335544064)===i;l&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&ac(n);var c=n.flags;switch(n.tag){case 0:case 11:case 15:Ti(t,n,i,r),c&2048&&nl(9,n);break;case 1:Ti(t,n,i,r);break;case 3:Ti(t,n,i,r),l&&Jh&&(t=t.containerInfo,t=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,t.style.viewTransitionName==="root"&&(t.style.viewTransitionName=""),t=t.ownerDocument.documentElement,t!==null&&t.style.viewTransitionName==="none"&&(t.style.viewTransitionName="")),c&2048&&(c=null,n.alternate!==null&&(c=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==c&&(n.refCount++,c!=null&&Xo(c)));break;case 12:if(c&2048){Ti(t,n,i,r),c=n.stateNode;try{var p=n.memoizedProps,b=p.id,P=p.onPostCommit;typeof P=="function"&&P(b,n.alternate===null?"mount":"update",c.passiveEffectDuration,-0)}catch(K){Ge(n,n.return,K)}}else Ti(t,n,i,r);break;case 31:Ti(t,n,i,r);break;case 13:Ti(t,n,i,r);break;case 23:break;case 22:p=n.stateNode,b=n.alternate,n.memoizedState!==null?(l&&b!==null&&b.memoizedState===null&&ac(b),p._visibility&2?Ti(t,n,i,r):rl(t,n)):(l&&b!==null&&b.memoizedState!==null&&ac(n),p._visibility&2?Ti(t,n,i,r):(p._visibility|=2,ks(t,n,i,r,(n.subtreeFlags&10256)!==0||!1))),c&2048&&tp(b,n);break;case 24:Ti(t,n,i,r),c&2048&&ep(n.alternate,n);break;case 30:l&&(c=n.alternate,c!==null&&(ea(c.child,!0),ea(n.child,!0))),Ti(t,n,i,r);break;default:Ti(t,n,i,r)}}function ks(t,n,i,r,l){for(l=l&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var c=t,p=n,b=i,P=r,K=p.flags;switch(p.tag){case 0:case 11:case 15:ks(c,p,b,P,l),nl(8,p);break;case 23:break;case 22:var st=p.stateNode;p.memoizedState!==null?st._visibility&2?ks(c,p,b,P,l):rl(c,p):(st._visibility|=2,ks(c,p,b,P,l)),l&&K&2048&&tp(p.alternate,p);break;case 24:ks(c,p,b,P,l),l&&K&2048&&ep(p.alternate,p);break;default:ks(c,p,b,P,l)}n=n.sibling}}function rl(t,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var i=t,r=n,l=r.flags;switch(r.tag){case 22:rl(i,r),l&2048&&tp(r.alternate,r);break;case 24:rl(i,r),l&2048&&ep(r.alternate,r);break;default:rl(i,r)}n=n.sibling}}var Wr=8192;function qr(t,n,i){if(t.subtreeFlags&Wr)for(t=t.child;t!==null;)gv(t,n,i),t=t.sibling}function gv(t,n,i){switch(t.tag){case 26:qr(t,n,i),t.flags&Wr&&(t.memoizedState!==null?eR(i,zi,t.memoizedState,t.memoizedProps):(t=t.stateNode,(n&335544128)===n&&yS(i,t)));break;case 5:qr(t,n,i),t.flags&Wr&&(t=t.stateNode,(n&335544128)===n&&yS(i,t));break;case 3:case 4:var r=zi;zi=hl(t.stateNode.containerInfo),qr(t,n,i),zi=r;break;case 22:t.memoizedState===null&&(r=t.alternate,r!==null&&r.memoizedState!==null?(r=Wr,Wr=16777216,qr(t,n,i),Wr=r):qr(t,n,i));break;case 30:if((t.flags&Wr)!==0&&(r=t.memoizedProps.name,r!=null&&r!=="auto")){var l=t.stateNode;l.paired=null,li===null&&(li=new Map),li.set(r,l)}qr(t,n,i);break;default:qr(t,n,i)}}function _v(t){var n=t.alternate;if(n!==null&&(t=n.child,t!==null)){n.child=null;do n=t.sibling,t.sibling=null,t=n;while(t!==null)}}function sl(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];bn=r,Sv(r,t)}_v(t)}if(t.subtreeFlags&10256)for(t=t.child;t!==null;)vv(t),t=t.sibling}function vv(t){switch(t.tag){case 0:case 11:case 15:sl(t),t.flags&2048&&sr(9,t,t.return);break;case 3:sl(t);break;case 12:sl(t);break;case 22:var n=t.stateNode;t.memoizedState!==null&&n._visibility&2&&(t.return===null||t.return.tag!==13)?(n._visibility&=-3,lc(t)):sl(t);break;default:sl(t)}}function lc(t){var n=t.deletions;if((t.flags&16)!==0){if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];bn=r,Sv(r,t)}_v(t)}for(t=t.child;t!==null;){switch(n=t,n.tag){case 0:case 11:case 15:sr(8,n,n.return),lc(n);break;case 22:i=n.stateNode,i._visibility&2&&(i._visibility&=-3,lc(n));break;default:lc(n)}t=t.sibling}}function Sv(t,n){for(;bn!==null;){var i=bn;switch(i.tag){case 0:case 11:case 15:sr(8,i,n);break;case 23:case 22:if(i.memoizedState!==null&&i.memoizedState.cachePool!==null){var r=i.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Xo(i.memoizedState.cache)}if(r=i.child,r!==null)r.return=i,bn=r;else t:for(i=t;bn!==null;){r=bn;var l=r.sibling,c=r.return;if(lv(r),r===i){bn=null;break t}if(l!==null){l.return=c,bn=l;break t}bn=c}}}var QA={getCacheForType:function(t){var n=Nn(hn),i=n.data.get(t);return i===void 0&&(i=t(),n.data.set(t,i)),i},cacheSignal:function(){return Nn(hn).controller.signal}},JA=typeof WeakMap=="function"?WeakMap:Map,Le=0,qe=null,Se=null,Me=0,He=0,ui=null,lr=!1,Ws=!1,np=!1,wa=0,on=0,ur=0,Yr=0,uc=0,ci=0,qs=0,ol=null,jn=null,ip=!1,cc=0,xv=0,fc=1/0,dc=null,cr=null,nn=0,Fi=null,Zr=null,ra=0,ap=0,rp=null,Mv=null,Ys=null,Zs=null,Ks=null,ll=0,hc=null;function fi(){return(Le&2)!==0&&Me!==0?Me&-Me:Mt.T!==null?mp():No()}function Ev(){if(ci===0)if((Me&536870912)===0||_e){var t=ai;ai<<=1,(ai&3932160)===0&&(ai=262144),ci=t}else ci=536870912;return t=Un.current,t!==null&&(t.flags|=32),ci}function Qs(t,n){if(n!=null){var i=t.stateNode,r=i.ref;r===null&&(r=i.ref=nS(Sa(t.memoizedProps,i))),Zs===null&&(Zs=[]),Zs.push(n.bind(null,r))}}function $n(t,n,i){(t===qe&&(He===2||He===9)||t.cancelPendingCommit!==null)&&(Js(t,0),fr(t,Me,ci,!1)),Wa(t,i),((Le&2)===0||t!==qe)&&(t===qe&&((Le&2)===0&&(Yr|=i),on===4&&fr(t,Me,ci,!1)),sa(t))}function yv(t,n,i){if((Le&6)!==0)throw Error(s(327));var r=!i&&(n&127)===0&&(n&t.expiredLanes)===0||ka(t,n),l=r?t1(t,n):op(t,n,!0),c=r;do{if(l===0){Ws&&!r&&fr(t,n,0,!1);break}else{if(i=t.current.alternate,c&&!jA(i)){l=op(t,n,!1),c=!1;continue}if(l===2){if(c=n,t.errorRecoveryDisabledLanes&c)var p=0;else p=t.pendingLanes&-536870913,p=p!==0?p:p&536870912?536870912:0;if(p!==0){n=p;t:{var b=t;l=ol;var P=b.current.memoizedState.isDehydrated;if(P&&(Js(b,p).flags|=256),p=op(b,p,!1),p!==2&&p!==6){if(np&&!P){b.errorRecoveryDisabledLanes|=c,Yr|=c,l=4;break t}c=jn,jn=l,c!==null&&(jn===null?jn=c:jn.push.apply(jn,c))}l=p}if(c=!1,l!==2)continue}}if(l===1){Js(t,0),fr(t,n,0,!0);break}t:{switch(r=t,c=l,c){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:fr(r,n,ci,!lr);break t;case 2:jn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(l=cc+300-dt(),10<l)){if(fr(r,n,ci,!lr),vs(r,0,!0)!==0)break t;ra=n,r.timeoutHandle=Ap(Tv.bind(null,r,i,jn,dc,ip,n,ci,Yr,qs,lr,c,"Throttled",-0,0),l);break t}Tv(r,i,jn,dc,ip,n,ci,Yr,qs,lr,c,null,-0,0)}}break}while(!0);sa(t)}function Tv(t,n,i,r,l,c,p,b,P,K,st,_t,q,at){t.timeoutHandle=-1;var zt=n.subtreeFlags,Zt=(c&335544064)===c;if(_t=null,(Zt||zt&8192||(zt&16785408)===16785408)&&(_t={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Qi},li=null,gv(n,c,_t),Zt&&(zt=_t,Zt=t.containerInfo,Zt=(Zt.nodeType===9?Zt:Zt.ownerDocument).__reactViewTransition,Zt!=null&&(zt.count++,zt.waitingForViewTransition=!0,zt=gl.bind(zt),Zt.finished.then(zt,zt))),zt=(c&62914560)===c?cc-dt():(c&4194048)===c?xv-dt():0,zt=nR(_t,zt),zt!==null)){ra=c,t.cancelPendingCommit=zt(Uv.bind(null,t,n,c,i,r,l,p,b,P,K,st,_t,null,q,at)),fr(t,c,p,!K);return}Uv(t,n,c,i,r,l,p,b,P,K,st,_t)}function jA(t){for(var n=t;;){var i=n.tag;if((i===0||i===11||i===15)&&n.flags&16384&&(i=n.updateQueue,i!==null&&(i=i.stores,i!==null)))for(var r=0;r<i.length;r++){var l=i[r],c=l.getSnapshot;l=l.value;try{if(!si(c(),l))return!1}catch{return!1}}if(i=n.child,n.subtreeFlags&16384&&i!==null)i.return=n,n=i;else{if(n===t)break;for(;n.sibling===null;){if(n.return===null||n.return===t)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function fr(t,n,i,r){n=Ro(t,n),n&=~uc,n&=~Yr,t.suspendedLanes|=n,t.pingedLanes&=~n,r&&(t.warmLanes|=n),r=t.expirationTimes;for(var l=n;0<l;){var c=31-kt(l),p=1<<c;r[c]=-1,l&=~p}i!==0&&Co(t,i,n)}function pc(){return(Le&6)===0?(ul(0),!1):!0}function sp(){if(Se!==null){if(He===0)var t=Se.return;else t=Se,ya=Pr=null,ph(t),zs=null,qo=0,t=Se;for(;t!==null;)Y_(t.alternate,t),t=t.return;Se=null}}function Js(t,n){var i=t.timeoutHandle;return i!==-1&&(t.timeoutHandle=-1,E1(i)),i=t.cancelPendingCommit,i!==null&&(t.cancelPendingCommit=null,i()),ra=0,sp(),qe=t,Se=i=Ma(t.current,null),Me=n,He=0,ui=null,lr=!1,Ws=ka(t,n),np=!1,qs=ci=uc=Yr=ur=on=0,jn=ol=null,ip=!1,wa=Ro(t,n),Eu(),i}function bv(t,n){de=null,Mt.H=Yu,n===Is||n===Lu?(n=U0(),He=3):n===eh?(n=U0(),He=4):He=n===wh?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,ui=n,Se===null&&(on=1,Zu(t,xi(n,t.current)))}function Av(){var t=Un.current;return t===null?!0:(Me&4194048)===Me?Fn===null:(Me&62914560)===Me||(Me&536870912)!==0?t===Fn:!1}function Rv(){var t=Mt.H;return Mt.H=Yu,t===null?Yu:t}function Cv(){var t=Mt.A;return Mt.A=QA,t}function mc(){on=4,lr||(Me&4194048)!==Me&&Un.current!==null||(Ws=!0),(ur&134217727)===0&&(Yr&134217727)===0||qe===null||fr(qe,Me,ci,!1)}function op(t,n,i){var r=Le;Le|=2;var l=Rv(),c=Cv();(qe!==t||Me!==n)&&(dc=null,Js(t,n)),n=!1;var p=on;t:do try{if(He!==0&&Se!==null){var b=Se,P=ui;switch(He){case 8:sp(),p=6;break t;case 3:case 2:case 9:case 6:Un.current===null&&(n=!0);var K=He;if(He=0,ui=null,js(t,b,P,K),i&&Ws){p=0;break t}break;default:K=He,He=0,ui=null,js(t,b,P,K)}}$A(),p=on;break}catch(st){bv(t,st)}while(!0);return n&&t.shellSuspendCounter++,ya=Pr=null,Le=r,Mt.H=l,Mt.A=c,Se===null&&(qe=null,Me=0,Eu()),p}function $A(){for(;Se!==null;)wv(Se)}function t1(t,n){var i=Le;Le|=2;var r=Rv(),l=Cv();qe!==t||Me!==n?(dc=null,fc=dt()+500,Js(t,n)):Ws=ka(t,n);t:do try{if(He!==0&&Se!==null){n=Se;var c=ui;e:switch(He){case 1:He=0,ui=null,js(t,n,c,1);break;case 2:case 9:if(D0(c)){He=0,ui=null,Dv(n);break}n=function(){He!==2&&He!==9||qe!==t||(He=7),sa(t)},c.then(n,n);break t;case 3:He=7;break t;case 4:He=5;break t;case 7:D0(c)?(He=0,ui=null,Dv(n)):(He=0,ui=null,js(t,n,c,7));break;case 5:var p=null;switch(Se.tag){case 26:p=Se.memoizedState;case 5:case 27:var b=Se;if(p?MS(p):b.stateNode.complete){He=0,ui=null;var P=b.sibling;if(P!==null)Se=P;else{var K=b.return;K!==null?(Se=K,gc(K)):Se=null}break e}}He=0,ui=null,js(t,n,c,5);break;case 6:He=0,ui=null,js(t,n,c,6);break;case 8:sp(),on=6;break t;default:throw Error(s(462))}}e1();break}catch(st){bv(t,st)}while(!0);return ya=Pr=null,Mt.H=r,Mt.A=l,Le=i,Se!==null?0:(qe=null,Me=0,Eu(),on)}function e1(){for(;Se!==null&&!wt();)wv(Se)}function wv(t){var n=W_(t.alternate,t,wa);t.memoizedProps=t.pendingProps,n===null?gc(t):Se=n}function Dv(t){var n=t,i=n.alternate;switch(n.tag){case 15:case 0:n=B_(i,n,n.pendingProps,n.type,void 0,Me);break;case 11:n=B_(i,n,n.pendingProps,n.type.render,n.ref,Me);break;case 5:ph(n);var r=n;r===yn&&(_e?(Cu(r),r.tag===5&&r.stateNode!=null&&(Ye=r.stateNode)):(Cu(r),_e=!0));default:Y_(i,n),n=Se=S0(n,wa),n=W_(i,n,wa)}t.memoizedProps=t.pendingProps,n===null?gc(t):Se=n}function js(t,n,i,r){ya=Pr=null,ph(n),zs=null,qo=0;var l=n.return;try{if(VA(t,l,n,i,Me)){on=1,Zu(t,xi(i,t.current)),Se=null;return}}catch(c){if(l!==null)throw Se=l,c;on=1,Zu(t,xi(i,t.current)),Se=null;return}n.flags&32768?(_e||r===1?t=!0:Ws||(Me&536870912)!==0?t=!1:(lr=t=!0,(r===2||r===9||r===3||r===6)&&(r=Un.current,r!==null&&r.tag===13&&(r.flags|=16384))),Nv(n,t)):gc(n)}function gc(t){var n=t;do{if((n.flags&32768)!==0){Nv(n,lr);return}t=n.return;var i=qA(n.alternate,n,wa);if(i!==null){Se=i;return}if(n=n.sibling,n!==null){Se=n;return}Se=n=t}while(n!==null);on===0&&(on=5)}function Nv(t,n){do{var i=YA(t.alternate,t);if(i!==null){i.flags&=32767,Se=i;return}if(i=t.return,i!==null&&(i.flags|=32768,i.subtreeFlags=0,i.deletions=null),!n&&(t=t.sibling,t!==null)){Se=t;return}Se=t=i}while(t!==null);on=6,Se=null}function Uv(t,n,i,r,l,c,p,b,P,K,st,_t){t.cancelPendingCommit=null;do _c();while(nn!==0);if((Le&6)!==0)throw Error(s(327));if(n!==null){if(n===t.current)throw Error(s(177));t===qe&&(Se=qe=null,Me=0),Zr=n,Fi=t,ra=i,rp=l,Mv=r,n1(t,n,i,p,b,P,_t)}}function n1(t,n,i,r,l,c,p){var b=n.lanes|n.childLanes;if(ap=b,b|=Vd,Ms(t,i,b,r,l,c),Zs=null,(i&335544064)===i?(Ks=DA(t),r=10262):(Ks=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(t.callbackNode=null,t.callbackPriority=0,l1(pt,function(){return fp(),null})):(t.callbackNode=null,t.callbackPriority=0),nc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null,l=Ht.p,Ht.p=2,c=Le,Le|=4;try{ZA(t,n,i)}finally{Le=c,Ht.p=l,Mt.T=r}}nn=1,nc?Ys=C1(p,t.containerInfo,Ks,lp,up,a1,cp,fp,i1):(lp(),up(),cp())}function i1(t){if(nn!==0){var n=Fi.onRecoverableError;n(t,{componentStack:null})}}function a1(){nn===3&&(nn=0,pv(Zr,Fi),nn=4)}function lp(){if(nn===1){nn=0;var t=Fi,n=Zr,i=ra,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Mt.T,Mt.T=null;var l=Ht.p;Ht.p=2;var c=Le;Le|=4;try{al=rc=!1,dv(n,t,i),i=yp;var p=u0(t.containerInfo),b=i.focusedElem,P=i.selectionRange;if(p!==b&&b&&b.ownerDocument&&l0(b.ownerDocument.documentElement,b)){if(P!==null&&zd(b)){var K=P.start,st=P.end;if(st===void 0&&(st=K),"selectionStart"in b)b.selectionStart=K,b.selectionEnd=Math.min(st,b.value.length);else{var _t=b.ownerDocument||document,q=_t&&_t.defaultView||window;if(q.getSelection){var at=q.getSelection(),zt=b.textContent.length,Zt=Math.min(P.start,zt),he=P.end===void 0?Zt:Math.min(P.end,zt);!at.extend&&Zt>he&&(p=he,he=Zt,Zt=p);var Z=o0(b,Zt),G=o0(b,he);if(Z&&G&&(at.rangeCount!==1||at.anchorNode!==Z.node||at.anchorOffset!==Z.offset||at.focusNode!==G.node||at.focusOffset!==G.offset)){var $=_t.createRange();$.setStart(Z.node,Z.offset),at.removeAllRanges(),Zt>he?(at.addRange($),at.extend(G.node,G.offset)):($.setEnd(G.node,G.offset),at.addRange($))}}}}for(_t=[],at=b;at=at.parentNode;)at.nodeType===1&&_t.push({element:at,left:at.scrollLeft,top:at.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<_t.length;b++){var gt=_t[b];gt.element.scrollLeft=gt.left,gt.element.scrollTop=gt.top}}so=!!Ep,yp=Ep=null}finally{Le=c,Ht.p=l,Mt.T=r}}t.current=n,nn=2}}function up(){if(nn===2){nn=0;var t=Fi,n=Zr,i=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||i){i=Mt.T,Mt.T=null;var r=Ht.p;Ht.p=2;var l=Le;Le|=4;try{sv(t,n.alternate,n)}finally{Le=l,Ht.p=r,Mt.T=i}}nn=3}}function cp(){if(nn===4||nn===3){nn=0;var t=Ys;Ys=null,Lt();var n=Fi,i=Zr,r=ra,l=Mv,c=(r&335544064)===r?10262:10256;if((i.subtreeFlags&c)!==0||(i.flags&c)!==0?nn=5:(nn=0,Zr=Fi=null,Lv(n,n.pendingLanes)),c=n.pendingLanes,c===0&&(cr=null),Es(r),i=i.stateNode,$t&&typeof $t.onCommitFiberRoot=="function")try{$t.onCommitFiberRoot(Kt,i,void 0,(i.current.flags&128)===128)}catch{}if(l!==null){i=Mt.T,c=Ht.p,Ht.p=2,Mt.T=null;try{for(var p=n.onRecoverableError,b=0;b<l.length;b++){var P=l[b];p(P.value,{componentStack:P.stack})}}finally{Mt.T=i,Ht.p=c}}if(l=Zs,p=Ks,Ks=null,l!==null&&(Zs=null,p===null&&(p=[]),t!==null))for(P=0;P<l.length;P++)i=(0,l[P])(p),i!==void 0&&t.finished.finally(i);(ra&3)!==0&&_c(),sa(n),c=n.pendingLanes,(r&261930)!==0&&(c&42)!==0?n===hc?ll++:(ll=0,hc=n):(ll=0,hc=null),ul(0)}}function Lv(t,n){(t.pooledCacheLanes&=n)===0&&(n=t.pooledCache,n!=null&&(t.pooledCache=null,Xo(n)))}function _c(){return Ys!==null&&(Ys.skipTransition(),Ys=null),lp(),up(),cp(),fp()}function fp(){if(nn!==5)return!1;var t=Fi,n=ap;ap=0;var i=Es(ra),r=Mt.T,l=Ht.p;try{Ht.p=32>i?32:i,Mt.T=null,i=rp,rp=null;var c=Fi,p=ra;if(nn=0,Zr=Fi=null,ra=0,(Le&6)!==0)throw Error(s(331));var b=Le;if(Le|=4,vv(c.current),mv(c,c.current,p,i),Le=b,ul(0,!1),$t&&typeof $t.onPostCommitFiberRoot=="function")try{$t.onPostCommitFiberRoot(Kt,c)}catch{}return!0}finally{Ht.p=l,Mt.T=r,Lv(t,n)}}function Ov(t,n,i){n=xi(i,n),n=Ch(t.stateNode,n,2),t=nr(t,n,2),t!==null&&(Wa(t,2),sa(t))}function Ge(t,n,i){if(t.tag===3)Ov(t,t,i);else for(;n!==null;){if(n.tag===3){Ov(n,t,i);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(cr===null||!cr.has(r))){t=xi(i,t),i=D_(2),r=nr(n,i,2),r!==null&&(N_(i,r,n,t),Wa(r,2),sa(r));break}}n=n.return}}function dp(t,n,i){var r=t.pingCache;if(r===null){r=t.pingCache=new JA;var l=new Set;r.set(n,l)}else l=r.get(n),l===void 0&&(l=new Set,r.set(n,l));l.has(i)||(np=!0,l.add(i),t=r1.bind(null,t,n,i),n.then(t,t))}function r1(t,n,i){var r=t.pingCache;r!==null&&r.delete(n),t.pingedLanes|=t.suspendedLanes&i,t.warmLanes&=~i,qe===t&&(Me&i)===i&&((on===4||on===3&&(Me&62914560)===Me&&300>dt()-cc)&&(Le&2)===0?Js(t,0):uc|=i,qs===Me&&(qs=0)),sa(t)}function Pv(t,n){n===0&&(n=Ss()),t=Ur(t,n),t!==null&&(Wa(t,n),sa(t))}function s1(t){var n=t.memoizedState,i=0;n!==null&&(i=n.retryLane),Pv(t,i)}function o1(t,n){var i=0;switch(t.tag){case 31:case 13:var r=t.stateNode,l=t.memoizedState;l!==null&&(i=l.retryLane);break;case 19:r=t.stateNode;break;case 22:r=t.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Pv(t,i)}function l1(t,n){return bt(t,n)}var $s=null,to=null,hp=!1,vc=!1,pp=!1,dr=0;function sa(t){t!==to&&t.next===null&&(to===null?$s=to=t:to=to.next=t),vc=!0,hp||(hp=!0,c1())}function ul(t,n){if(!pp&&vc){pp=!0;do for(var i=!1,r=$s;r!==null;){if(t!==0){var l=r.pendingLanes;if(l===0)var c=0;else{var p=r.suspendedLanes,b=r.pingedLanes;c=(1<<31-kt(42|t)+1)-1,c&=l&~(p&~b),c=c&201326741?c&201326741|1:c?c|2:0}c!==0&&(i=!0,Fv(r,c))}else c=Me,c=vs(r,r===qe?c:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(c&3)===0||ka(r,c)||(i=!0,Fv(r,c));r=r.next}while(i);pp=!1}}function u1(){Iv()}function Iv(){vc=hp=!1;var t=0;dr!==0&&M1()&&(t=dr);for(var n=dt(),i=null,r=$s;r!==null;){var l=r.next,c=zv(r,n);c===0?(r.next=null,i===null?$s=l:i.next=l,l===null&&(to=i)):(i=r,(t!==0||(c&3)!==0)&&(vc=!0)),r=l}nn!==0&&nn!==5||ul(t),dr!==0&&(dr=0)}function zv(t,n){for(var i=t.suspendedLanes,r=t.pingedLanes,l=t.expirationTimes,c=t.pendingLanes&-62914561;0<c;){var p=31-kt(c),b=1<<p,P=l[p];P===-1?((b&i)===0||(b&r)!==0)&&(l[p]=ga(b,n)):P<=n&&(t.expiredLanes|=b),c&=~b}if(n=qe,i=Me,i=vs(t,t===n?i:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r=t.callbackNode,i===0||t===n&&(He===2||He===9)||t.cancelPendingCommit!==null)return r!==null&&r!==null&&vt(r),t.callbackNode=null,t.callbackPriority=0;if((i&3)===0||ka(t,i)){if(n=i&-i,n===t.callbackPriority)return n;switch(r!==null&&vt(r),Es(i)){case 2:case 8:i=B;break;case 32:i=pt;break;case 268435456:i=Nt;break;default:i=pt}return r=Bv.bind(null,t),i=bt(i,r),t.callbackPriority=n,t.callbackNode=i,n}return r!==null&&r!==null&&vt(r),t.callbackPriority=2,t.callbackNode=null,2}function Bv(t,n){if(nn!==0&&nn!==5)return t.callbackNode=null,t.callbackPriority=0,null;var i=t.callbackNode;if(_c()&&t.callbackNode!==i)return null;var r=Me;return r=vs(t,t===qe?r:0,t.cancelPendingCommit!==null||t.timeoutHandle!==-1),r===0?null:(yv(t,r,n),zv(t,dt()),t.callbackNode!=null&&t.callbackNode===i?Bv.bind(null,t):null)}function Fv(t,n){if(_c())return null;yv(t,n,!0)}function c1(){y1(function(){(Le&6)!==0?bt(Dt,u1):Iv()})}function mp(){if(dr===0){var t=Br;t===0&&(t=$e,$e<<=1,($e&261888)===0&&($e=256)),dr=t}return dr}function Hv(t){return t==null||typeof t=="symbol"||typeof t=="boolean"?null:typeof t=="function"?t:pu(t)}function f1(t,n,i,r,l){if(n==="submit"&&i&&i.stateNode===l){var c=Hv((l[Dn]||null).action),p=r.submitter;p&&(n=(n=p[Dn]||null)?Hv(n.formAction):p.getAttribute("formAction"),n!==null&&(c=n,p=null));var b=new vu("action","action",null,r,l);t.push({event:b,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(dr!==0){var P=new FormData(l,p);yh(i,{pending:!0,data:P,method:l.method,action:c},null,P)}}else typeof c=="function"&&(b.preventDefault(),P=new FormData(l,p),yh(i,{pending:!0,data:P,method:l.method,action:c},c,P))},currentTarget:l}]})}}for(var gp=0;gp<Gd.length;gp++){var _p=Gd[gp],d1=_p.toLowerCase(),h1=_p[0].toUpperCase()+_p.slice(1);Pi(d1,"on"+h1)}Pi(d0,"onAnimationEnd"),Pi(h0,"onAnimationIteration"),Pi(p0,"onAnimationStart"),Pi("dblclick","onDoubleClick"),Pi("focusin","onFocus"),Pi("focusout","onBlur"),Pi(EA,"onTransitionRun"),Pi(yA,"onTransitionStart"),Pi(TA,"onTransitionCancel"),Pi(m0,"onTransitionEnd"),en("onMouseEnter",["mouseout","mouseover"]),en("onMouseLeave",["mouseout","mouseover"]),en("onPointerEnter",["pointerout","pointerover"]),en("onPointerLeave",["pointerout","pointerover"]),be("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),be("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),be("onBeforeInput",["compositionend","keypress","textInput","paste"]),be("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),be("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),be("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var cl="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),p1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(cl));function Gv(t,n){n=(n&4)!==0;for(var i=0;i<t.length;i++){var r=t[i],l=r.event;r=r.listeners;t:{var c=void 0;if(n)for(var p=r.length-1;0<=p;p--){var b=r[p],P=b.instance,K=b.currentTarget;if(b=b.listener,P!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=K;try{c(l)}catch(st){Mu(st)}l.currentTarget=null,c=P}else for(p=0;p<r.length;p++){if(b=r[p],P=b.instance,K=b.currentTarget,b=b.listener,P!==c&&l.isPropagationStopped())break t;c=b,l.currentTarget=K;try{c(l)}catch(st){Mu(st)}l.currentTarget=null,c=P}}}}function xe(t,n){var i=n[H];i===void 0&&(i=n[H]=new Set);var r=t+"__bubble";i.has(r)||(Vv(n,t,2,!1),i.add(r))}function vp(t,n,i){var r=0;n&&(r|=4),Vv(i,t,r,n)}var Sc="_reactListening"+Math.random().toString(36).slice(2);function Sp(t){if(!t[Sc]){t[Sc]=!0,tn.forEach(function(i){i!=="selectionchange"&&(p1.has(i)||vp(i,!1,t),vp(i,!0,t))});var n=t.nodeType===9?t:t.ownerDocument;n===null||n[Sc]||(n[Sc]=!0,vp("selectionchange",!1,n))}}function Vv(t,n,i,r){switch(NS(n)){case 2:var l=sR;break;case 8:l=oR;break;default:l=Fp}i=l.bind(null,n,i,t),l=void 0,!Rd||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(l=!0),r?l!==void 0?t.addEventListener(n,i,{capture:!0,passive:l}):t.addEventListener(n,i,!0):l!==void 0?t.addEventListener(n,i,{passive:l}):t.addEventListener(n,i,!1)}function xp(t,n,i,r,l){var c=r;if((n&1)===0&&(n&2)===0&&r!==null)t:for(;;){if(r===null)return;var p=r.tag;if(p===3||p===4){var b=r.stateNode.containerInfo;if(b===l)break;if(p===4)for(p=r.return;p!==null;){var P=p.tag;if((P===3||P===4)&&p.stateNode.containerInfo===l)return;p=p.return}for(;b!==null;){if(p=It(b),p===null)return;if(P=p.tag,P===5||P===6||P===26||P===27){r=c=p;continue t}b=b.parentNode}}r=r.return}Vg(function(){var K=c,st=bd(i),_t=[];t:{var q=g0.get(t);if(q!==void 0){var at=vu,zt=t;switch(t){case"keypress":if(gu(i)===0)break t;case"keydown":case"keyup":at=jb;break;case"focusin":zt="focus",at=Nd;break;case"focusout":zt="blur",at=Nd;break;case"beforeblur":case"afterblur":at=Nd;break;case"click":if(i.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":at=Wg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":at=Hb;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":at=iA;break;case d0:case h0:case p0:at=Xb;break;case m0:at=rA;break;case"scroll":case"scrollend":at=Bb;break;case"wheel":at=oA;break;case"copy":case"cut":case"paste":at=Wb;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":at=Yg;break;case"submit":at=eA;break;case"toggle":case"beforetoggle":at=uA}var Zt=(n&4)!==0,he=!Zt&&(t==="scroll"||t==="scrollend"),Z=Zt?q!==null?q+"Capture":null:q;Zt=[];for(var G=K,$;G!==null;){var gt=G;if($=gt.stateNode,gt=gt.tag,gt!==5&&gt!==26&&gt!==27||$===null||Z===null||(gt=Uo(G,Z),gt!=null&&Zt.push(fl(G,gt,$))),he)break;G=G.return}0<Zt.length&&(q=new at(q,zt,null,i,st),_t.push({event:q,listeners:Zt}))}}if((n&7)===0){t:{if(at=t==="mouseover"||t==="pointerover",q=t==="mouseout"||t==="pointerout",at&&i!==Td&&(zt=i.relatedTarget||i.fromElement)&&(It(zt)||zt[A]))break t;(q||at)&&(zt=st.window===st?st:(at=st.ownerDocument)?at.defaultView||at.parentWindow:window,q?(at=i.relatedTarget||i.toElement,q=K,at=at?It(at):null,at!==null&&(he=f(at),Zt=at.tag,at!==he||Zt!==5&&Zt!==27&&Zt!==6)&&(at=null)):(q=null,at=K),q!==at&&(Zt=Wg,gt="onMouseLeave",Z="onMouseEnter",G="mouse",(t==="pointerout"||t==="pointerover")&&(Zt=Yg,gt="onPointerLeave",Z="onPointerEnter",G="pointer"),he=q==null?zt:ne(q),$=at==null?zt:ne(at),zt=new Zt(gt,G+"leave",q,i,st),zt.target=he,zt.relatedTarget=$,gt=null,It(st)===K&&(Zt=new Zt(Z,G+"enter",at,i,st),Zt.target=$,Zt.relatedTarget=he,gt=Zt),he=gt,Zt=q&&at?O(q,at,m1):null,q!==null&&Xv(_t,zt,q,Zt,!1),at!==null&&he!==null&&Xv(_t,he,at,Zt,!0)))}t:{if(q=K?ne(K):window,at=q.nodeName&&q.nodeName.toLowerCase(),at==="select"||at==="input"&&q.type==="file")var Wt=e0;else if($g(q))if(n0)Wt=SA;else{Wt=_A;var Ee=gA}else at=q.nodeName,!at||at.toLowerCase()!=="input"||q.type!=="checkbox"&&q.type!=="radio"?K&&yd(K.elementType)&&(Wt=e0):Wt=vA;if(Wt&&(Wt=Wt(t,K))){t0(_t,Wt,i,st);break t}Ee&&Ee(t,q,K)}switch(Ee=K?ne(K):window,t){case"focusin":($g(Ee)||Ee.contentEditable==="true")&&(Cs=Ee,Bd=K,Ho=null);break;case"focusout":Ho=Bd=Cs=null;break;case"mousedown":Fd=!0;break;case"contextmenu":case"mouseup":case"dragend":Fd=!1,c0(_t,i,st);break;case"selectionchange":if(MA)break;case"keydown":case"keyup":c0(_t,i,st)}var Qt;if(Ld)t:{switch(t){case"compositionstart":var ie="onCompositionStart";break t;case"compositionend":ie="onCompositionEnd";break t;case"compositionupdate":ie="onCompositionUpdate";break t}ie=void 0}else Rs?Jg(t,i)&&(ie="onCompositionEnd"):t==="keydown"&&i.keyCode===229&&(ie="onCompositionStart");ie&&(Zg&&i.locale!=="ko"&&(Rs||ie!=="onCompositionStart"?ie==="onCompositionEnd"&&Rs&&(Qt=Xg()):(Ya=st,Cd="value"in Ya?Ya.value:Ya.textContent,Rs=!0)),Ee=xc(K,ie),0<Ee.length&&(ie=new qg(ie,t,null,i,st),_t.push({event:ie,listeners:Ee}),Qt?ie.data=Qt:(Qt=jg(i),Qt!==null&&(ie.data=Qt)))),(Qt=fA?dA(t,i):hA(t,i))&&(ie=xc(K,"onBeforeInput"),0<ie.length&&(Ee=new qg("onBeforeInput","beforeinput",null,i,st),_t.push({event:Ee,listeners:ie}),Ee.data=Qt)),f1(_t,t,K,i,st)}Gv(_t,n)})}function fl(t,n,i){return{instance:t,listener:n,currentTarget:i}}function xc(t,n){for(var i=n+"Capture",r=[];t!==null;){var l=t,c=l.stateNode;if(l=l.tag,l!==5&&l!==26&&l!==27||c===null||(l=Uo(t,i),l!=null&&r.unshift(fl(t,l,c)),l=Uo(t,n),l!=null&&r.push(fl(t,l,c))),t.tag===3)return r;t=t.return}return[]}function m1(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5&&t.tag!==27);return t||null}function Xv(t,n,i,r,l){for(var c=n._reactName,p=[];i!==null&&i!==r;){var b=i,P=b.alternate,K=b.stateNode;if(b=b.tag,P!==null&&P===r)break;b!==5&&b!==26&&b!==27||K===null||(P=K,l?(K=Uo(i,c),K!=null&&p.unshift(fl(i,K,P))):l||(K=Uo(i,c),K!=null&&p.push(fl(i,K,P)))),i=i.return}p.length!==0&&t.push({event:n,listeners:p})}var g1=/\r\n?/g,_1=/\u0000|\uFFFD/g;function kv(t){return(typeof t=="string"?t:""+t).replace(g1,`
`).replace(_1,"")}function Wv(t,n){return n=kv(n),kv(t)===n}function Ve(t,n,i,r,l,c){switch(i){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||Ts(t,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&Ts(t,""+r);else return;break;case"className":gi(t,"class",r);break;case"tabIndex":gi(t,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":gi(t,i,r);break;case"style":Hg(t,r,c);return;case"data":if(n!=="object"){gi(t,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||i!=="href")){t.removeAttribute(i);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=pu(r),t.setAttribute(i,r);break;case"action":case"formAction":if(typeof r=="function"){t.setAttribute(i,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof c=="function"&&(i==="formAction"?(n!=="input"&&Ve(t,n,"name",l.name,l,null),Ve(t,n,"formEncType",l.formEncType,l,null),Ve(t,n,"formMethod",l.formMethod,l,null),Ve(t,n,"formTarget",l.formTarget,l,null)):(Ve(t,n,"encType",l.encType,l,null),Ve(t,n,"method",l.method,l,null),Ve(t,n,"target",l.target,l,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){t.removeAttribute(i);break}r=pu(r),t.setAttribute(i,r);break;case"onClick":r!=null&&(t.onclick=Qi);return;case"onScroll":r!=null&&xe("scroll",t);return;case"onScrollEnd":r!=null&&xe("scrollend",t);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"multiple":t.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":t.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){t.removeAttribute("xlink:href");break}i=pu(r),t.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",i);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,""):t.removeAttribute(i);break;case"capture":case"download":r===!0?t.setAttribute(i,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?t.setAttribute(i,r):t.removeAttribute(i);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?t.setAttribute(i,r):t.removeAttribute(i);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?t.removeAttribute(i):t.setAttribute(i,r);break;case"popover":xe("beforetoggle",t),xe("toggle",t),ri(t,"popover",r);break;case"xlinkActuate":fe(t,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":fe(t,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":fe(t,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":fe(t,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":fe(t,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":fe(t,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":fe(t,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":fe(t,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":fe(t,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ri(t,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")i=Ib.get(i)||i,ri(t,i,r);else return}re=!0}function Mp(t,n,i,r,l,c){switch(i){case"style":Hg(t,r,c);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(i=r.__html,i!=null){if(l.children!=null)throw Error(s(60));(c!=null?c.__html:void 0)!==i&&(t.innerHTML=i)}}break;case"children":if(typeof r=="string")Ts(t,r);else if(typeof r=="number"||typeof r=="bigint")Ts(t,""+r);else return;break;case"onScroll":r!=null&&xe("scroll",t);return;case"onScrollEnd":r!=null&&xe("scrollend",t);return;case"onClick":r!=null&&(t.onclick=Qi);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Fe.hasOwnProperty(i))t:{if(i[0]==="o"&&i[1]==="n"&&(l=i.endsWith("Capture"),c=i.slice(2,l?i.length-7:void 0),n=t[Dn]||null,n=n!=null?n[i]:null,typeof n=="function"&&t.removeEventListener(c,n,l),typeof r=="function")){typeof n!="function"&&n!==null&&(i in t?t[i]=null:t.hasAttribute(i)&&t.removeAttribute(i)),t.addEventListener(c,r,l);break t}re=!0,i in t?t[i]=r:r===!0?t.setAttribute(i,""):ri(t,i,r)}return}re=!0}function Pn(t,n,i){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xe("error",t),xe("load",t);var r=!1,l=!1,c;for(c in i)if(i.hasOwnProperty(c)){var p=i[c];if(p!=null)switch(c){case"src":r=!0;break;case"srcSet":l=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ve(t,n,c,p,i,null)}}l&&Ve(t,n,"srcSet",i.srcSet,i,null),r&&Ve(t,n,"src",i.src,i,null);return;case"input":xe("invalid",t);var b=c=p=l=null,P=null,K=null;for(r in i)if(i.hasOwnProperty(r)){var st=i[r];if(st!=null)switch(r){case"name":l=st;break;case"type":p=st;break;case"checked":P=st;break;case"defaultChecked":K=st;break;case"value":c=st;break;case"defaultValue":b=st;break;case"children":case"dangerouslySetInnerHTML":if(st!=null)throw Error(s(137,n));break;default:Ve(t,n,r,st,i,null)}}Ig(t,c,b,P,K,p,l,!1);return;case"select":xe("invalid",t),r=p=c=null;for(l in i)if(i.hasOwnProperty(l)&&(b=i[l],b!=null))switch(l){case"value":c=b;break;case"defaultValue":p=b;break;case"multiple":r=b;default:Ve(t,n,l,b,i,null)}n=c,i=p,t.multiple=!!r,n!=null?ys(t,!!r,n,!1):i!=null&&ys(t,!!r,i,!0);return;case"textarea":xe("invalid",t),c=l=r=null;for(p in i)if(i.hasOwnProperty(p)&&(b=i[p],b!=null))switch(p){case"value":r=b;break;case"defaultValue":l=b;break;case"children":c=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Ve(t,n,p,b,i,null)}Bg(t,r,l,c);return;case"option":for(P in i)if(i.hasOwnProperty(P)&&(r=i[P],r!=null))switch(P){case"selected":t.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:Ve(t,n,P,r,i,null)}return;case"dialog":xe("beforetoggle",t),xe("toggle",t),xe("cancel",t),xe("close",t);break;case"iframe":case"object":xe("load",t);break;case"video":case"audio":for(r=0;r<cl.length;r++)xe(cl[r],t);break;case"image":xe("error",t),xe("load",t);break;case"details":xe("toggle",t);break;case"embed":case"source":case"link":xe("error",t),xe("load",t);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(K in i)if(i.hasOwnProperty(K)&&(r=i[K],r!=null))switch(K){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:Ve(t,n,K,r,i,null)}return;default:if(yd(n)){for(st in i)i.hasOwnProperty(st)&&(r=i[st],r!==void 0&&Mp(t,n,st,r,i,void 0));return}}for(b in i)i.hasOwnProperty(b)&&(r=i[b],r!=null&&Ve(t,n,b,r,i,null))}var v1={};function S1(t,n,i,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var l=null,c=null,p=null,b=null,P=null,K=null,st=null;for(at in i){var _t=i[at];if(i.hasOwnProperty(at)&&_t!=null)switch(at){case"checked":break;case"value":break;case"defaultValue":P=_t;default:r.hasOwnProperty(at)||Ve(t,n,at,null,r,_t)}}for(var q in r){var at=r[q];if(_t=i[q],r.hasOwnProperty(q)&&(at!=null||_t!=null))switch(q){case"type":at!==_t&&(re=!0),c=at;break;case"name":at!==_t&&(re=!0),l=at;break;case"checked":at!==_t&&(re=!0),K=at;break;case"defaultChecked":at!==_t&&(re=!0),st=at;break;case"value":at!==_t&&(re=!0),p=at;break;case"defaultValue":at!==_t&&(re=!0),b=at;break;case"children":case"dangerouslySetInnerHTML":if(at!=null)throw Error(s(137,n));break;default:at!==_t&&Ve(t,n,q,at,r,_t)}}Md(t,p,b,P,K,st,c,l);return;case"select":at=p=b=q=null;for(c in i)if(P=i[c],i.hasOwnProperty(c)&&P!=null)switch(c){case"value":break;case"multiple":at=P;default:r.hasOwnProperty(c)||Ve(t,n,c,null,r,P)}for(l in r)if(c=r[l],P=i[l],r.hasOwnProperty(l)&&(c!=null||P!=null))switch(l){case"value":c!==P&&(re=!0),q=c;break;case"defaultValue":c!==P&&(re=!0),b=c;break;case"multiple":c!==P&&(re=!0),p=c;default:c!==P&&Ve(t,n,l,c,r,P)}n=b,i=p,r=at,q!=null?ys(t,!!i,q,!1):!!r!=!!i&&(n!=null?ys(t,!!i,n,!0):ys(t,!!i,i?[]:"",!1));return;case"textarea":at=q=null;for(b in i)if(l=i[b],i.hasOwnProperty(b)&&l!=null&&!r.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Ve(t,n,b,null,r,l)}for(p in r)if(l=r[p],c=i[p],r.hasOwnProperty(p)&&(l!=null||c!=null))switch(p){case"value":l!==c&&(re=!0),q=l;break;case"defaultValue":l!==c&&(re=!0),at=l;break;case"children":break;case"dangerouslySetInnerHTML":if(l!=null)throw Error(s(91));break;default:l!==c&&Ve(t,n,p,l,r,c)}zg(t,q,at);return;case"option":for(var zt in i)if(q=i[zt],i.hasOwnProperty(zt)&&q!=null&&!r.hasOwnProperty(zt))switch(zt){case"selected":t.selected=!1;break;default:Ve(t,n,zt,null,r,q)}for(P in r)if(q=r[P],at=i[P],r.hasOwnProperty(P)&&q!==at&&(q!=null||at!=null))switch(P){case"selected":q!==at&&(re=!0),t.selected=q&&typeof q!="function"&&typeof q!="symbol";break;default:Ve(t,n,P,q,r,at)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Zt in i)q=i[Zt],i.hasOwnProperty(Zt)&&q!=null&&!r.hasOwnProperty(Zt)&&Ve(t,n,Zt,null,r,q);for(K in r)if(q=r[K],at=i[K],r.hasOwnProperty(K)&&q!==at&&(q!=null||at!=null))switch(K){case"children":case"dangerouslySetInnerHTML":if(q!=null)throw Error(s(137,n));break;default:Ve(t,n,K,q,r,at)}return;default:if(yd(n)){for(var he in i)q=i[he],i.hasOwnProperty(he)&&q!==void 0&&!r.hasOwnProperty(he)&&Mp(t,n,he,void 0,r,q);for(st in r)q=r[st],at=i[st],!r.hasOwnProperty(st)||q===at||q===void 0&&at===void 0||Mp(t,n,st,q,r,at);return}}for(var Z in i)q=i[Z],i.hasOwnProperty(Z)&&q!=null&&!r.hasOwnProperty(Z)&&Ve(t,n,Z,null,r,q);for(_t in r)q=r[_t],at=i[_t],!r.hasOwnProperty(_t)||q===at||q==null&&at==null||Ve(t,n,_t,q,r,at)}function qv(t){switch(t){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function x1(){if(typeof performance.getEntriesByType=="function"){for(var t=0,n=0,i=performance.getEntriesByType("resource"),r=0;r<i.length;r++){var l=i[r],c=l.transferSize,p=l.initiatorType,b=l.duration;if(c&&b&&qv(p)){for(p=0,b=l.responseEnd,r+=1;r<i.length;r++){var P=i[r],K=P.startTime;if(K>b)break;var st=P.transferSize,_t=P.initiatorType;st&&qv(_t)&&(P=P.responseEnd,p+=st*(P<b?1:(b-K)/(P-K)))}if(--r,n+=8*(c+p)/(l.duration/1e3),t++,10<t)break}}if(0<t)return n/t/1e6}return navigator.connection&&(t=navigator.connection.downlink,typeof t=="number")?t:5}var Ep=null,yp=null;function dl(t){return t.nodeType===9?t:t.ownerDocument}function Yv(t){switch(t){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Zv(t,n){if(t===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return t===1&&n==="foreignObject"?0:t}function Kv(t,n,i,r){return i=dl(i).createElement(t),i[Sn]=r,i[Dn]=n,Pn(i,t,n),Ot(i),i}function Tp(t,n){return t==="textarea"||t==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var bp=null;function M1(){var t=window.event;return t&&t.type==="popstate"?t===bp?!1:(bp=t,!0):(bp=null,!1)}var Ap=typeof setTimeout=="function"?setTimeout:void 0,E1=typeof clearTimeout=="function"?clearTimeout:void 0,Qv=typeof Promise=="function"?Promise:void 0,Jv=typeof requestAnimationFrame=="function"?requestAnimationFrame:Ap,y1=typeof queueMicrotask=="function"?queueMicrotask:typeof Qv<"u"?function(t){return Qv.resolve(null).then(t).catch(T1)}:Ap;function T1(t){setTimeout(function(){throw t})}function hr(t){return t==="head"}function jv(t,n){var i=n,r=0;do{var l=i.nextSibling;if(t.removeChild(i),l&&l.nodeType===8)if(i=l.data,i==="/$"||i==="/&"){if(r===0){t.removeChild(l),oo(n);return}r--}else if(i==="$"||i==="$?"||i==="$~"||i==="$!"||i==="&")r++;else if(i==="html")Op(t.ownerDocument.documentElement);else if(i==="head"){i=t.ownerDocument.head,Op(i);for(var c=i.firstChild;c;){var p=c.nextSibling,b=c.nodeName;c[Rt]||b==="SCRIPT"||b==="STYLE"||b==="LINK"&&c.rel.toLowerCase()==="stylesheet"||i.removeChild(c),c=p}}else i==="body"&&Op(t.ownerDocument.body);i=l}while(i);oo(n)}function $v(t,n){var i=t;t=0;do{var r=i.nextSibling;if(i.nodeType===1?n?(i._stashedDisplay=i.style.display,i.style.display="none"):(i.style.display=i._stashedDisplay||"",i.getAttribute("style")===""&&i.removeAttribute("style")):i.nodeType===3&&(n?(i._stashedText=i.nodeValue,i.nodeValue=""):i.nodeValue=i._stashedText||""),r&&r.nodeType===8)if(i=r.data,i==="/$"){if(t===0)break;t--}else i!=="$"&&i!=="$?"&&i!=="$~"&&i!=="$!"||t++;i=r}while(i)}function tS(t,n,i){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,t.style.viewTransitionName=n,i!=null&&(t.style.viewTransitionClass=i),i=getComputedStyle(t),i.display==="inline"){if(n=t.getClientRects(),n.length===1)var r=1;else for(var l=r=0;l<n.length;l++){var c=n[l];0<c.width&&0<c.height&&r++}r===1&&(t=t.style,t.display=n.length===1?"inline-block":"block",t.marginTop="-"+i.paddingTop,t.marginBottom="-"+i.paddingBottom)}}function eS(t,n){t=t.style,n=n.style;var i=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;t.viewTransitionName=i==null||typeof i=="boolean"?"":(""+i).trim(),i=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,t.viewTransitionClass=i==null||typeof i=="boolean"?"":(""+i).trim(),t.display==="inline-block"&&(n==null?t.display=t.margin="":(i=n.display,t.display=i==null||typeof i=="boolean"?"":i,i=n.margin,i!=null?t.margin=i:(i=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],t.marginTop=i==null||typeof i=="boolean"?"":i,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],t.marginBottom=n==null||typeof n=="boolean"?"":n)))}function b1(t,n,i){return i=i.ownerDocument.defaultView,{rect:t,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=t.bottom&&0<=t.right&&t.top<=i.innerHeight&&t.left<=i.innerWidth}}function Rp(t){var n=t.getBoundingClientRect(),i=getComputedStyle(t);return b1(n,i,t)}function A1(t){return t.documentElement.clientHeight}function R1(t){this.addEventListener("load",t),this.addEventListener("error",t)}function C1(t,n,i,r,l,c,p,b,P){var K=n.nodeType===9?n:n.ownerDocument;try{var st=K.startViewTransition({update:function(){var q=K.defaultView,at=q.navigation&&q.navigation.transition,zt=K.fonts.status;r();var Zt=[];if(zt==="loaded"&&(A1(K),K.fonts.status==="loading"&&Zt.push(K.fonts.ready)),zt=Zt.length,t!==null)for(var he=t.suspenseyImages,Z=0,G=0;G<he.length;G++){var $=he[G];if(!$.complete){var gt=$.getBoundingClientRect();if(0<gt.bottom&&0<gt.right&&gt.top<q.innerHeight&&gt.left<q.innerWidth){if(Z+=ES($),Z>yc){Zt.length=zt;break}$=new Promise(R1.bind($)),Zt.push($)}}}if(0<Zt.length)return q=Promise.race([Promise.all(Zt),new Promise(function(Wt){return setTimeout(Wt,500)})]).then(l,l),(at?Promise.allSettled([at.finished,q]):q).then(c,c);if(l(),at)return at.finished.then(c,c);c()},types:i});K.__reactViewTransition=st;var _t=[];return st.ready.then(function(){for(var q=K.documentElement.getAnimations({subtree:!0}),at=0;at<q.length;at++){var zt=q[at],Zt=zt.effect,he=Zt.pseudoElement;if(he!=null&&he.startsWith("::view-transition")){_t.push(zt),zt=Zt.getKeyframes();for(var Z=he=void 0,G=!0,$=0;$<zt.length;$++){var gt=zt[$],Wt=gt.width;if(he===void 0)he=Wt;else if(he!==Wt){G=!1;break}if(Wt=gt.height,Z===void 0)Z=Wt;else if(Z!==Wt){G=!1;break}delete gt.width,delete gt.height,gt.transform==="none"&&delete gt.transform}G&&he!==void 0&&Z!==void 0&&(Zt.setKeyframes(zt),G=getComputedStyle(Zt.target,Zt.pseudoElement),G.width!==he||G.height!==Z)&&(G=zt[0],G.width=he,G.height=Z,G=zt[zt.length-1],G.width=he,G.height=Z,Zt.setKeyframes(zt))}}p()},function(q){K.__reactViewTransition===st&&(K.__reactViewTransition=null);try{if(typeof q=="object"&&q!==null)switch(q.name){case"InvalidStateError":(q.message==="View transition was skipped because document visibility state is hidden."||q.message==="Skipping view transition because document visibility state has become hidden."||q.message==="Skipping view transition because viewport size changed."||q.message==="Transition was aborted because of invalid state")&&(q=null)}q!==null&&P(q)}finally{r(),l(),p()}}),st.finished.finally(function(){for(var q=0;q<_t.length;q++)_t[q].cancel();K.__reactViewTransition===st&&(K.__reactViewTransition=null),b()}),st}catch{return r(),l(),p(),null}}function Kr(t,n){this._scope=document.documentElement,this._selector="::view-transition-"+t+"("+n+")"}Kr.prototype.animate=function(t,n){return n=typeof n=="number"?{duration:n}:M({},n),n.pseudoElement=this._selector,this._scope.animate(t,n)},Kr.prototype.getAnimations=function(){for(var t=this._scope,n=this._selector,i=t.getAnimations({subtree:!0}),r=[],l=0;l<i.length;l++){var c=i[l].effect;c!==null&&c.target===t&&c.pseudoElement===n&&r.push(i[l])}return r},Kr.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function nS(t){return{name:t,group:new Kr("group",t),imagePair:new Kr("image-pair",t),old:new Kr("old",t),new:new Kr("new",t)}}function di(t){this._fragmentFiber=t,this._observers=this._eventListeners=null}di.prototype.addEventListener=function(t,n,i){var r=null,l=null;if(!(i!=null&&typeof i!="boolean"&&(r=i.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var c=this._eventListeners;if(aS(c,t,n,i)===-1){var p=this,b=n;i!=null&&typeof i!="boolean"&&i.once===!0&&(b=function(P){p.removeEventListener(t,n,i),typeof n=="function"?n.call(this,P):n.handleEvent(P)}),r!==null&&(l=p.removeEventListener.bind(p,t,n,i),r.addEventListener("abort",l,{once:!0}),l=r.removeEventListener.bind(r,"abort",l)),r=eo(i),c.push({type:t,listener:n,optionsOrUseCapture:i,attachedListener:b,cleanup:l}),_(this._fragmentFiber.child,!1,w1,t,b,r)}this._eventListeners=c}};function w1(t,n,i,r){return E(t).addEventListener(n,i,r),!1}di.prototype.removeEventListener=function(t,n,i){var r=this._eventListeners;if(r!==null&&(n=aS(r,t,n,i),n!==-1)){var l=r[n];i=l.attachedListener;var c=l.cleanup;l=eo(l.optionsOrUseCapture),_(this._fragmentFiber.child,!1,D1,t,i,l),r.splice(n,1),c!==null&&c()}};function D1(t,n,i,r){return E(t).removeEventListener(n,i,r),!1}function eo(t){return t!=null&&typeof t!="boolean"&&(t.once===!0||t.signal instanceof AbortSignal)?{capture:t.capture,passive:t.passive}:t}function iS(t){return t==null?"c=0":typeof t=="boolean"?"c="+(t?"1":"0"):"c="+(t.capture?"1":"0")}function aS(t,n,i,r){if(t.length===0)return-1;r=iS(r);for(var l=0;l<t.length;l++){var c=t[l];if(c.type===n&&c.listener===i&&iS(c.optionsOrUseCapture)===r)return l}return-1}di.prototype.dispatchEvent=function(t){var n=v(this._fragmentFiber);if(n===null)return!0;n=E(n);var i=this._eventListeners;if(i!==null&&0<i.length||!t.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(i)for(var l=0;l<i.length;l++){var c=i[l];r.addEventListener(c.type,c.attachedListener,eo(c.optionsOrUseCapture))}if(n.appendChild(r),t=r.dispatchEvent(t),i)for(l=0;l<i.length;l++)c=i[l],r.removeEventListener(c.type,c.attachedListener,eo(c.optionsOrUseCapture));return n.removeChild(r),t}return n.dispatchEvent(t)},di.prototype.focus=function(t){_(this._fragmentFiber.child,!0,rS,t,void 0,void 0)};function rS(t,n){return t.tag===6?!1:(t=E(t),V1(t,n))}di.prototype.focusLast=function(t){var n=[];_(this._fragmentFiber.child,!0,Cp,n,void 0,void 0);for(var i=n.length-1;0<=i&&!rS(n[i],t);i--);};function Cp(t,n){return n.push(t),!1}di.prototype.blur=function(){var t=v(this._fragmentFiber);t!==null&&(t=E(t),t=dl(t).activeElement,t!==null&&_(this._fragmentFiber.child,!1,N1,t,void 0,void 0))};function N1(t,n){return t.tag===6?!1:(t=E(t),t===n||t.contains(n)?(n.blur(),!0):!1)}di.prototype.observeUsing=function(t){this._observers===null&&(this._observers=new Set),this._observers.add(t),_(this._fragmentFiber.child,!1,U1,t,void 0,void 0)};function U1(t,n){return t.tag===6||(t=E(t),n.observe(t)),!1}di.prototype.unobserveUsing=function(t){var n=this._observers;if(n!==null&&n.has(t)){n.delete(t),_(this._fragmentFiber.child,!1,L1,t,void 0,void 0);for(var i=n=0;i<Hi.length;i++){var r=Hi[i];r.fragmentInstance===this&&r.observer===t?t.unobserve(r.instance):Hi[n++]=r}Hi.length=n}};function L1(t,n){return t.tag===6||(t=E(t),n.unobserve(t)),!1}var Hi=[],wp=!1;function O1(t,n,i){Hi.push({fragmentInstance:t,observer:n,instance:i}),wp||(wp=!0,X1(function(){wp=!1;var r=Hi;Hi=[];for(var l=0;l<r.length;l++){var c=r[l];c.observer.unobserve(c.instance)}}))}di.prototype.getClientRects=function(){var t=[];return _(this._fragmentFiber.child,!1,P1,t,void 0,void 0),t};function P1(t,n){if(t.tag===6){t=t.stateNode;var i=t.ownerDocument.createRange();i.selectNodeContents(t),n.push.apply(n,i.getClientRects())}else t=E(t),n.push.apply(n,t.getClientRects());return!1}di.prototype.getRootNode=function(t){var n=v(this._fragmentFiber);return n===null?this:E(n).getRootNode(t)},di.prototype.compareDocumentPosition=function(t){var n=v(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var i=[];_(this._fragmentFiber.child,!1,Cp,i,void 0,void 0);var r=E(n);if(i.length===0){if(i=r,y(this._fragmentFiber)){t:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break t}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(i=n)}n=this._fragmentFiber;var l=r=i.compareDocumentPosition(t);return i===t?l=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(i=R(n)[1],i===null?l=Node.DOCUMENT_POSITION_PRECEDING:(t=E(i).compareDocumentPosition(t),l=t===0||t&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),l|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=E(i[0]),l=E(i[i.length-1]);var c=y(this._fragmentFiber)?n.parentElement:r;if(c==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=c.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,c=c.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_CONTAINED_BY;var p=n.compareDocumentPosition(t),b=l.compareDocumentPosition(t),P=p&Node.DOCUMENT_POSITION_CONTAINED_BY||b&Node.DOCUMENT_POSITION_CONTAINED_BY;return b=r&&c&&p&Node.DOCUMENT_POSITION_FOLLOWING&&b&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===t||c&&l===t||P||b?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===t||!c&&l===t?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:p,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||I1(n,this._fragmentFiber,i[0],i[i.length-1],t)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function I1(t,n,i,r,l){var c=It(l);if(t&Node.DOCUMENT_POSITION_CONTAINED_BY){if(i=!!c)t:{for(;c!==null;){if(c.tag===7&&(c===n||c.alternate===n)){i=!0;break t}c=c.return}i=!1}return i}if(t&Node.DOCUMENT_POSITION_CONTAINS){if(c===null)return c=l.ownerDocument,l===c||l===c.documentElement||l===c.body;t:{for(c=n,n=v(n);c!==null;){if(!(c.tag!==5&&c.tag!==3&&c.tag!==27||c!==n&&c.alternate!==n)){c=!0;break t}c=c.return}c=!1}return c}return t&Node.DOCUMENT_POSITION_PRECEDING?((n=!!c)&&!(n=c===i)&&(n=O(i,c,z),n===null?n=!1:(_(n,!0,I,c,i),c=x,x=null,n=c!==null)),n):t&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!c)&&!(n=c===r)&&(n=O(r,c,z),n===null?n=!1:(_(n,!0,U,c,r),c=x,D=x=null,n=c!==null)),n):!1}function sS(t,n){var i=t.ownerDocument.createRange();i.selectNodeContents(t),t=i.getBoundingClientRect(),window.scrollTo(window.scrollX+t.left,n?window.scrollY+t.top:window.scrollY+t.bottom-window.innerHeight)}di.prototype.scrollIntoView=function(t){if(typeof t=="object")throw Error(s(566));var n=[];_(this._fragmentFiber.child,!1,Cp,n,void 0,void 0);var i=t!==!1;if(n.length===0){var r=R(this._fragmentFiber);if(r=i?r[1]||r[0]||v(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){t=E(r),sS(t,i);return}if(r=E(r),r.nodeType!==9){if(r.nodeType===11){i="host"in r?r.host:null,i!==null&&i.scrollIntoView(t);return}r.scrollIntoView(t)}}for(r=i?n.length-1:0;r!==(i?-1:n.length);){var l=n[r];l.tag===6?(l=E(l),sS(l,i)):E(l).scrollIntoView(t),r+=i?-1:1}};function z1(t,n){return t=E(t),oS(t,n),!1}function oS(t,n){t.reactFragments==null&&(t.reactFragments=new Set),t.reactFragments.add(n)}function lS(t,n){var i=n._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.addEventListener(l.type,l.attachedListener,eo(l.optionsOrUseCapture))}t.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(c){for(var p=0,b=0;b<Hi.length;b++){var P=Hi[b];(P.fragmentInstance!==n||P.observer!==c||P.instance!==t)&&(Hi[p++]=P)}Hi.length=p,c.observe(t)}),oS(t,n))}function B1(t,n){var i=n._eventListeners;if(i!==null)for(var r=0;r<i.length;r++){var l=i[r];t.removeEventListener(l.type,l.attachedListener,eo(l.optionsOrUseCapture))}t.nodeType!==3&&(i=n._observers,i!==null&&i.forEach(function(c){typeof c.rootMargin=="string"?O1(n,c,t):c.unobserve(t)}),t.reactFragments!=null&&t.reactFragments.delete(n))}function Dp(t){var n=t.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var i=n;switch(n=n.nextSibling,i.nodeName){case"HTML":case"HEAD":case"BODY":Dp(i),Ct(i);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(i.rel.toLowerCase()==="stylesheet")continue}t.removeChild(i)}}function F1(t,n,i,r){for(;t.nodeType===1;){var l=i;if(t.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(t.nodeName!=="INPUT"||t.type!=="hidden"))break}else if(r){if(!t[Rt])switch(n){case"meta":if(!t.hasAttribute("itemprop"))break;return t;case"link":if(c=t.getAttribute("rel"),c==="stylesheet"&&t.hasAttribute("data-precedence"))break;if(c!==l.rel||t.getAttribute("href")!==(l.href==null||l.href===""?null:l.href)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin)||t.getAttribute("title")!==(l.title==null?null:l.title))break;return t;case"style":if(t.hasAttribute("data-precedence"))break;return t;case"script":if(c=t.getAttribute("src"),(c!==(l.src==null?null:l.src)||t.getAttribute("type")!==(l.type==null?null:l.type)||t.getAttribute("crossorigin")!==(l.crossOrigin==null?null:l.crossOrigin))&&c&&t.hasAttribute("async")&&!t.hasAttribute("itemprop"))break;return t;default:return t}}else if(n==="input"&&t.type==="hidden"){var c=l.name==null?null:""+l.name;if(l.type==="hidden"&&t.getAttribute("name")===c)return t}else return t;if(t=bi(t.nextSibling),t===null)break}return null}function H1(t,n,i){if(n==="")return null;for(;t.nodeType!==3;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!i||(t=bi(t.nextSibling),t===null))return null;return t}function uS(t,n){for(;t.nodeType!==8;)if((t.nodeType!==1||t.nodeName!=="INPUT"||t.type!=="hidden")&&!n||(t=bi(t.nextSibling),t===null))return null;return t}function Np(t){return t.data==="$?"||t.data==="$~"}function Up(t){return t.data==="$!"||t.data==="$?"&&t.ownerDocument.readyState!=="loading"}function G1(t,n){var i=t.ownerDocument;if(t.data==="$~")t._reactRetry=n;else if(t.data!=="$?"||i.readyState!=="loading")n();else{var r=function(){n(),i.removeEventListener("DOMContentLoaded",r)};i.addEventListener("DOMContentLoaded",r),t._reactRetry=r}}function bi(t){for(;t!=null;t=t.nextSibling){var n=t.nodeType;if(n===1||n===3)break;if(n===8){if(n=t.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return t}var Lp=null;function cS(t){t=t.nextSibling;for(var n=0;t;){if(t.nodeType===8){var i=t.data;if(i==="/$"||i==="/&"){if(n===0)return bi(t.nextSibling);n--}else i!=="$"&&i!=="$!"&&i!=="$?"&&i!=="$~"&&i!=="&"||n++}t=t.nextSibling}return null}function fS(t){t=t.previousSibling;for(var n=0;t;){if(t.nodeType===8){var i=t.data;if(i==="$"||i==="$!"||i==="$?"||i==="$~"||i==="&"){if(n===0)return t;n--}else i!=="/$"&&i!=="/&"||n++}t=t.previousSibling}return null}function V1(t,n){function i(){r=!0}if(t.ownerDocument.activeElement===t)return!0;var r=!1;try{t.ownerDocument.addEventListener("focus",i,!0),(t.focus||HTMLElement.prototype.focus).call(t,n)}finally{t.ownerDocument.removeEventListener("focus",i,!0)}return r}function X1(t){Jv(function(){Jv(function(n){return t(n)})})}function dS(t,n,i){switch(n=dl(i),t){case"html":if(t=n.documentElement,!t)throw Error(s(452));return t;case"head":if(t=n.head,!t)throw Error(s(453));return t;case"body":if(t=n.body,!t)throw Error(s(454));return t;default:throw Error(s(451))}}function hS(t,n,i){for(var r in i){var l=i[r];i.hasOwnProperty(r)&&l!=null&&Ve(t,n,r,null,v1,l)}i.dangerouslySetInnerHTML!=null&&(t.textContent=""),t.onclick===Qi&&(t.onclick=null),Ct(t)}function Op(t){for(var n=t.attributes;n.length;)t.removeAttributeNode(n[0]);Ct(t)}var Ai=new Map,pS=new Set;function hl(t){if(typeof t.getRootNode=="function"){var n=t.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return t.nodeType===9?t:t.ownerDocument}var Da=Ht.d;Ht.d={f:k1,r:W1,D:q1,C:Y1,L:Z1,m:K1,X:J1,S:Q1,M:j1};function k1(){var t=Da.f(),n=pc();return t||n}function W1(t){var n=qt(t);n!==null&&n.tag===5&&n.type==="form"?g_(n):Da.r(t)}var no=typeof document>"u"?null:document;function mS(t,n,i){var r=no;if(r&&typeof n=="string"&&n){var l=vi(n);l='link[rel="'+t+'"][href="'+l+'"]',typeof i=="string"&&(l+='[crossorigin="'+i+'"]'),pS.has(l)||(pS.add(l),t={rel:t,crossOrigin:i,href:n},r.querySelector(l)===null&&(n=r.createElement("link"),Pn(n,"link",t),Ot(n),r.head.appendChild(n)))}}function q1(t){Da.D(t),mS("dns-prefetch",t,null)}function Y1(t,n){Da.C(t,n),mS("preconnect",t,n)}function Z1(t,n,i){Da.L(t,n,i);var r=no;if(r&&t&&n){var l='link[rel="preload"][as="'+vi(n)+'"]';n==="image"&&i&&i.imageSrcSet?(l+='[imagesrcset="'+vi(i.imageSrcSet)+'"]',typeof i.imageSizes=="string"&&(l+='[imagesizes="'+vi(i.imageSizes)+'"]')):l+='[href="'+vi(t)+'"]';var c=l;switch(n){case"style":c=io(t);break;case"script":c=ao(t)}if(!(Ai.has(c)||(t=M({rel:"preload",href:n==="image"&&i&&i.imageSrcSet?void 0:t,as:n},i),Ai.set(c,t),r.querySelector(l)!==null||n==="style"&&r.querySelector(pl(c))||n==="script"&&r.querySelector(ml(c))))){var p=r.createElement("link");Pn(p,"link",t),n==="style"&&(p[Xt]=!0,p.onload=p.onerror=function(){ge(p)}),Ot(p),r.head.appendChild(p)}}}function K1(t,n){Da.m(t,n);var i=no;if(i&&t){var r=n&&typeof n.as=="string"?n.as:"script",l='link[rel="modulepreload"][as="'+vi(r)+'"][href="'+vi(t)+'"]',c=l;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":c=ao(t)}if(!Ai.has(c)&&(t=M({rel:"modulepreload",href:t},n),Ai.set(c,t),i.querySelector(l)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(i.querySelector(ml(c)))return}r=i.createElement("link"),Pn(r,"link",t),Ot(r),i.head.appendChild(r)}}}function Q1(t,n,i){Da.S(t,n,i);var r=no;if(r&&t){var l=ce(r).hoistableStyles,c=io(t);n=n||"default";var p=l.get(c);if(!p){var b={loading:0,preload:null};if(p=r.querySelector(pl(c)))b.loading=5;else{t=M({rel:"stylesheet",href:t,"data-precedence":n},i),(i=Ai.get(c))&&Pp(t,i);var P=p=r.createElement("link");Ot(P),Pn(P,"link",t),P._p=new Promise(function(K,st){P.onload=K,P.onerror=st}),P.addEventListener("load",function(){b.loading|=1}),P.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Mc(p,n,r)}p={type:"stylesheet",instance:p,count:1,state:b},l.set(c,p)}}}function J1(t,n){Da.X(t,n);var i=no;if(i&&t){var r=ce(i).hoistableScripts,l=ao(t),c=r.get(l);c||(c=i.querySelector(ml(l)),c||(t=M({src:t,async:!0},n),(n=Ai.get(l))&&Ip(t,n),c=i.createElement("script"),Ot(c),Pn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function j1(t,n){Da.M(t,n);var i=no;if(i&&t){var r=ce(i).hoistableScripts,l=ao(t),c=r.get(l);c||(c=i.querySelector(ml(l)),c||(t=M({src:t,async:!0,type:"module"},n),(n=Ai.get(l))&&Ip(t,n),c=i.createElement("script"),Ot(c),Pn(c,"link",t),i.head.appendChild(c)),c={type:"script",instance:c,count:1,state:null},r.set(l,c))}}function gS(t,n,i,r){var l=(l=cn.current)?hl(l):null;if(!l)throw Error(s(446));switch(t){case"meta":case"title":return null;case"style":return typeof i.precedence=="string"&&typeof i.href=="string"?(i=io(i.href),n=ce(l).hoistableStyles,r=n.get(i),r||(r={type:"style",instance:null,count:0,state:null},n.set(i,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(i.rel==="stylesheet"&&typeof i.href=="string"&&typeof i.precedence=="string"){t=io(i.href);var c=ce(l).hoistableStyles,p=c.get(t);if(p||(l=l.ownerDocument||l,p={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},c.set(t,p),(c=l.querySelector(pl(t)))?c._p||(p.instance=c,p.state.loading=5):(c=Ai.get(t),c||(c={rel:"preload",as:"style",href:i.href,crossOrigin:i.crossOrigin,integrity:i.integrity,media:i.media,hrefLang:i.hrefLang,referrerPolicy:i.referrerPolicy},Ai.set(t,c)),$1(l,t,c,p.state))),n&&r===null)throw Error(s(528,""));return p}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=i.async,i=i.src,typeof i=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(i=ao(i),n=ce(l).hoistableScripts,r=n.get(i),r||(r={type:"script",instance:null,count:0,state:null},n.set(i,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,t))}}function io(t){return'href="'+vi(t)+'"'}function pl(t){return'link[rel="stylesheet"]['+t+"]"}function _S(t){return M({},t,{"data-precedence":t.precedence,precedence:null})}function $1(t,n,i,r){if(n=t.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Xt]!==!0){r.loading=1;return}}else n=t.createElement("link"),n[Xt]=!0,n.onload=n.onerror=ge.bind(null,n),Pn(n,"link",i),Ot(n),t.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function ao(t){return'[src="'+vi(t)+'"]'}function ml(t){return"script[async]"+t}function vS(t,n,i){if(n.count++,n.instance===null)switch(n.type){case"style":var r=t.querySelector('style[data-href~="'+vi(i.href)+'"]');if(r)return n.instance=r,Ot(r),r;var l=M({},i,{"data-href":i.href,"data-precedence":i.precedence,href:null,precedence:null});return r=(t.ownerDocument||t).createElement("style"),Ot(r),Pn(r,"style",l),Mc(r,i.precedence,t),n.instance=r;case"stylesheet":l=io(i.href);var c=t.querySelector(pl(l));if(c)return n.state.loading|=4,n.instance=c,Ot(c),c;r=_S(i),(l=Ai.get(l))&&Pp(r,l),c=(t.ownerDocument||t).createElement("link"),Ot(c);var p=c;return p._p=new Promise(function(b,P){p.onload=b,p.onerror=P}),Pn(c,"link",r),n.state.loading|=4,Mc(c,i.precedence,t),n.instance=c;case"script":return c=ao(i.src),(l=t.querySelector(ml(c)))?(n.instance=l,Ot(l),l):(r=i,(l=Ai.get(c))&&(r=M({},i),Ip(r,l)),t=t.ownerDocument||t,l=t.createElement("script"),Ot(l),Pn(l,"link",r),t.head.appendChild(l),n.instance=l);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Mc(r,i.precedence,t));return n.instance}function Mc(t,n,i){for(var r=i.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),l=r.length?r[r.length-1]:null,c=l,p=0;p<r.length;p++){var b=r[p];if(b.dataset.precedence===n)c=b;else if(c!==l)break}c?c.parentNode.insertBefore(t,c.nextSibling):(n=i.nodeType===9?i.head:i,n.insertBefore(t,n.firstChild))}function Pp(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.title==null&&(t.title=n.title)}function Ip(t,n){t.crossOrigin==null&&(t.crossOrigin=n.crossOrigin),t.referrerPolicy==null&&(t.referrerPolicy=n.referrerPolicy),t.integrity==null&&(t.integrity=n.integrity)}var Ec=null;function SS(t,n,i){if(Ec===null){var r=new Map,l=Ec=new Map;l.set(i,r)}else l=Ec,r=l.get(i),r||(r=new Map,l.set(i,r));if(r.has(t))return r;for(r.set(t,null),i=i.getElementsByTagName(t),l=0;l<i.length;l++){var c=i[l];if(!(c[Rt]||c[Sn]||t==="link"&&c.getAttribute("rel")==="stylesheet")&&c.namespaceURI!=="http://www.w3.org/2000/svg"){var p=c.getAttribute(n)||"";p=t+p;var b=r.get(p);b?b.push(c):r.set(p,[c])}}return r}function zp(t,n,i){t=t.ownerDocument||t,t.head.insertBefore(i,n==="title"?t.querySelector("head > title"):null)}function tR(t,n,i){if(i===1||n.itemProp!=null)return!1;switch(t){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return t=n.disabled,typeof n.precedence=="string"&&t==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function xS(t,n){return t==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function MS(t){return!(t.type==="stylesheet"&&(t.state.loading&3)===0)}function ES(t){return(t.width||100)*(t.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function yS(t,n){typeof n.decode=="function"&&(t.imgCount++,n.complete||(t.imgBytes+=ES(n),t.suspenseyImages.push(n)),t=iR.bind(t),n.decode().then(t,t))}function eR(t,n,i,r){if(i.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(i.state.loading&4)===0){if(i.instance===null){var l=io(r.href),c=n.querySelector(pl(l));if(c){n=c._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(t.count++,t=gl.bind(t),n.then(t,t)),i.state.loading|=4,i.instance=c,Ot(c);return}c=n.ownerDocument||n,r=_S(r),(l=Ai.get(l))&&Pp(r,l),c=c.createElement("link"),Ot(c);var p=c;p._p=new Promise(function(b,P){p.onload=b,p.onerror=P}),Pn(c,"link",r),i.instance=c}t.stylesheets===null&&(t.stylesheets=new Map),t.stylesheets.set(i,n),(n=i.state.preload)&&(i.state.loading&3)===0&&(t.count++,i=gl.bind(t),n.addEventListener("load",i),n.addEventListener("error",i))}}var yc=0;function nR(t,n){return t.stylesheets&&t.count===0&&bc(t,t.stylesheets),0<t.count||0<t.imgCount?function(i){var r=setTimeout(function(){if(t.stylesheets&&bc(t,t.stylesheets),t.unsuspend){var c=t.unsuspend;t.unsuspend=null,c()}},6e4+n);0<t.imgBytes&&yc===0&&(yc=62500*x1());var l=setTimeout(function(){if(t.waitingForImages=!1,t.count===0&&(t.stylesheets&&bc(t,t.stylesheets),t.unsuspend)){var c=t.unsuspend;t.unsuspend=null,c()}},(t.imgBytes>yc?50:800)+n);return t.unsuspend=i,function(){t.unsuspend=null,clearTimeout(r),clearTimeout(l)}}:null}function TS(t){if(t.count===0&&(t.imgCount===0||!t.waitingForImages)){if(t.stylesheets)bc(t,t.stylesheets);else if(t.unsuspend){var n=t.unsuspend;t.unsuspend=null,n()}}}function gl(){this.count--,TS(this)}function iR(){this.imgCount--,TS(this)}var Tc=null;function bc(t,n){t.stylesheets=null,t.unsuspend!==null&&(t.count++,Tc=new Map,n.forEach(aR,t),Tc=null,gl.call(t))}function aR(t,n){if(!(n.state.loading&4)){var i=Tc.get(t);if(i)var r=i.get(null);else{i=new Map,Tc.set(t,i);for(var l=t.querySelectorAll("link[data-precedence],style[data-precedence]"),c=0;c<l.length;c++){var p=l[c];(p.nodeName==="LINK"||p.getAttribute("media")!=="not all")&&(i.set(p.dataset.precedence,p),r=p)}r&&i.set(null,r)}l=n.instance,p=l.getAttribute("data-precedence"),c=i.get(p)||r,c===r&&i.set(null,l),i.set(p,l),this.count++,r=gl.bind(this),l.addEventListener("load",r),l.addEventListener("error",r),c?c.parentNode.insertBefore(l,c.nextSibling):(t=t.nodeType===9?t.head:t,t.insertBefore(l,t.firstChild)),n.state.loading|=4}}var ro={$$typeof:j,Provider:null,Consumer:null,_currentValue:ve,_currentValue2:ve,_threadCount:0};function rR(t,n,i,r,l,c,p,b,P){this.tag=1,this.containerInfo=t,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=xs(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xs(0),this.hiddenUpdates=xs(null),this.identifierPrefix=r,this.onUncaughtError=l,this.onCaughtError=c,this.onRecoverableError=p,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=P,this.transitionTypes=null,this.incompleteTransitions=new Map}function bS(t,n,i,r,l,c,p,b,P,K,st,_t){return t=new rR(t,n,i,p,P,K,st,_t,b),n=1,c===!0&&(n|=24),c=Kn(3,null,null,n),t.current=c,c.stateNode=t,n=jd(),n.refCount++,t.pooledCache=n,n.refCount++,c.memoizedState={element:r,isDehydrated:i,cache:n},nh(c),t}function AS(t){return t?(t=Ns,t):Ns}function RS(t,n,i,r,l,c){l=AS(l),r.context===null?r.context=l:r.pendingContext=l,r=er(n),r.payload={element:i},c=c===void 0?null:c,c!==null&&(r.callback=c),i=nr(t,r,n),i!==null&&($n(i,t,n),Yo(i,t,n))}function CS(t,n){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var i=t.retryLane;t.retryLane=i!==0&&i<n?i:n}}function Bp(t,n){CS(t,n),(t=t.alternate)&&CS(t,n)}function wS(t){if(t.tag===13||t.tag===31){var n=Ur(t,67108864);n!==null&&$n(n,t,67108864),Bp(t,67108864)}}function DS(t){if(t.tag===13||t.tag===31){var n=fi();n=Do(n);var i=Ur(t,n);i!==null&&$n(i,t,n),Bp(t,n)}}var so=!0;function sR(t,n,i,r){var l=Mt.T;Mt.T=null;var c=Ht.p;try{Ht.p=2,Fp(t,n,i,r)}finally{Ht.p=c,Mt.T=l}}function oR(t,n,i,r){var l=Mt.T;Mt.T=null;var c=Ht.p;try{Ht.p=8,Fp(t,n,i,r)}finally{Ht.p=c,Mt.T=l}}function Fp(t,n,i,r){if(so){var l=Hp(r);if(l===null)xp(t,n,r,Ac,i),US(t,r);else if(uR(l,t,n,i,r))r.stopPropagation();else if(US(t,r),n&4&&-1<lR.indexOf(t)){for(;l!==null;){var c=qt(l);if(c!==null)switch(c.tag){case 3:if(c=c.stateNode,c.current.memoizedState.isDehydrated){var p=Li(c.pendingLanes);if(p!==0){var b=c;for(b.pendingLanes|=2,b.entangledLanes|=2;p;){var P=1<<31-kt(p);b.entanglements[1]|=P,p&=~P}sa(c),(Le&6)===0&&(fc=dt()+500,ul(0))}}break;case 31:case 13:b=Ur(c,2),b!==null&&$n(b,c,2),pc(),Bp(c,2)}if(c=Hp(r),c===null&&xp(t,n,r,Ac,i),c===l)break;l=c}l!==null&&r.stopPropagation()}else xp(t,n,r,null,i)}}function Hp(t){return t=bd(t),Gp(t)}var Ac=null;function Gp(t){if(Ac=null,t=It(t),t!==null){var n=f(t);if(n===null)t=null;else{var i=n.tag;if(i===13){if(t=d(n),t!==null)return t;t=null}else if(i===31){if(t=h(n),t!==null)return t;t=null}else if(i===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;t=null}else n!==t&&(t=null)}}return Ac=t,null}function NS(t){switch(t){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(mt()){case Dt:return 2;case B:return 8;case pt:case ht:return 32;case Nt:return 268435456;default:return 32}default:return 32}}var Vp=!1,pr=null,mr=null,gr=null,_l=new Map,vl=new Map,_r=[],lR="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function US(t,n){switch(t){case"focusin":case"focusout":pr=null;break;case"dragenter":case"dragleave":mr=null;break;case"mouseover":case"mouseout":gr=null;break;case"pointerover":case"pointerout":_l.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":vl.delete(n.pointerId)}}function Sl(t,n,i,r,l,c){return t===null||t.nativeEvent!==c?(t={blockedOn:n,domEventName:i,eventSystemFlags:r,nativeEvent:c,targetContainers:[l]},n!==null&&(n=qt(n),n!==null&&wS(n)),t):(t.eventSystemFlags|=r,n=t.targetContainers,l!==null&&n.indexOf(l)===-1&&n.push(l),t)}function uR(t,n,i,r,l){switch(n){case"focusin":return pr=Sl(pr,t,n,i,r,l),!0;case"dragenter":return mr=Sl(mr,t,n,i,r,l),!0;case"mouseover":return gr=Sl(gr,t,n,i,r,l),!0;case"pointerover":var c=l.pointerId;return _l.set(c,Sl(_l.get(c)||null,t,n,i,r,l)),!0;case"gotpointercapture":return c=l.pointerId,vl.set(c,Sl(vl.get(c)||null,t,n,i,r,l)),!0}return!1}function LS(t){var n=It(t.target);if(n!==null){var i=f(n);if(i!==null){if(n=i.tag,n===13){if(n=d(i),n!==null){t.blockedOn=n,du(t.priority,function(){DS(i)});return}}else if(n===31){if(n=h(i),n!==null){t.blockedOn=n,du(t.priority,function(){DS(i)});return}}else if(n===3&&i.stateNode.current.memoizedState.isDehydrated){t.blockedOn=i.tag===3?i.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Rc(t){if(t.blockedOn!==null)return!1;for(var n=t.targetContainers;0<n.length;){var i=Hp(t.nativeEvent);if(i===null){i=t.nativeEvent;var r=new i.constructor(i.type,i);Td=r,i.target.dispatchEvent(r),Td=null}else return n=qt(i),n!==null&&wS(n),t.blockedOn=i,!1;n.shift()}return!0}function OS(t,n,i){Rc(t)&&i.delete(n)}function cR(){Vp=!1,pr!==null&&Rc(pr)&&(pr=null),mr!==null&&Rc(mr)&&(mr=null),gr!==null&&Rc(gr)&&(gr=null),_l.forEach(OS),vl.forEach(OS)}function Cc(t,n){t.blockedOn===n&&(t.blockedOn=null,Vp||(Vp=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,cR)))}var wc=null;function PS(t){wc!==t&&(wc=t,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){wc===t&&(wc=null);for(var n=0;n<t.length;n+=3){var i=t[n],r=t[n+1],l=t[n+2];if(typeof r!="function"){if(Gp(r||i)===null)continue;break}var c=qt(i);c!==null&&(t.splice(n,3),n-=3,yh(c,{pending:!0,data:l,method:i.method,action:r},r,l))}}))}function oo(t){function n(P){return Cc(P,t)}pr!==null&&Cc(pr,t),mr!==null&&Cc(mr,t),gr!==null&&Cc(gr,t),_l.forEach(n),vl.forEach(n);for(var i=0;i<_r.length;i++){var r=_r[i];r.blockedOn===t&&(r.blockedOn=null)}for(;0<_r.length&&(i=_r[0],i.blockedOn===null);)LS(i),i.blockedOn===null&&_r.shift();if(i=(t.ownerDocument||t).$$reactFormReplay,i!=null)for(r=0;r<i.length;r+=3){var l=i[r],c=i[r+1],p=l[Dn]||null;if(typeof c=="function")p||PS(i);else if(p){var b=null;if(c&&c.hasAttribute("formAction")){if(l=c,p=c[Dn]||null)b=p.formAction;else if(Gp(l)!==null)continue}else b=p.action;typeof b=="function"?i[r+1]=b:(i.splice(r,3),r-=3),PS(i)}}}function IS(){function t(c){c.canIntercept&&c.info==="react-transition"&&c.intercept({handler:function(){return new Promise(function(p){return l=p})},focusReset:"manual",scroll:"manual"})}function n(){l!==null&&(l(),l=null),r||setTimeout(i,20)}function i(){if(!r&&!navigation.transition){var c=navigation.currentEntry;c&&c.url!=null&&navigation.navigate(c.url,{state:c.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,l=null;return navigation.addEventListener("navigate",t),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(i,100),function(){r=!0,navigation.removeEventListener("navigate",t),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),l!==null&&(l(),l=null)}}}function Xp(t){this._internalRoot=t}Dc.prototype.render=Xp.prototype.render=function(t){var n=this._internalRoot;if(n===null)throw Error(s(409));var i=n.current,r=fi();RS(i,r,t,n,null,null)},Dc.prototype.unmount=Xp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var n=t.containerInfo;RS(t.current,2,null,t,null,null),pc(),n[A]=null}};function Dc(t){this._internalRoot=t}Dc.prototype.unstable_scheduleHydration=function(t){if(t){var n=No();t={blockedOn:null,target:t,priority:n};for(var i=0;i<_r.length&&n!==0&&n<_r[i].priority;i++);_r.splice(i,0,t),i===0&&LS(t)}};var zS=e.version;if(zS!=="19.3.1")throw Error(s(527,zS,"19.3.1"));Ht.findDOMNode=function(t){var n=t._reactInternals;if(n===void 0)throw typeof t.render=="function"?Error(s(188)):(t=Object.keys(t).join(","),Error(s(268,t)));return t=m(n),t=t!==null?S(t):null,t=t===null?null:t.stateNode,t};var fR={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Mt,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Nc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Nc.isDisabled&&Nc.supportsFiber)try{Kt=Nc.inject(fR),$t=Nc}catch{}}return uo.createRoot=function(t,n){if(!u(t))throw Error(s(299));var i=!1,r="",l=A_,c=R_,p=C_;return n!=null&&(n.unstable_strictMode===!0&&(i=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(l=n.onUncaughtError),n.onCaughtError!==void 0&&(c=n.onCaughtError),n.onRecoverableError!==void 0&&(p=n.onRecoverableError)),n=bS(t,1,!1,null,null,i,r,null,l,c,p,IS),t[A]=n.current,Sp(t),new Xp(n)},uo.hydrateRoot=function(t,n,i){if(!u(t))throw Error(s(299));var r=!1,l="",c=A_,p=R_,b=C_,P=null;return i!=null&&(i.unstable_strictMode===!0&&(r=!0),i.identifierPrefix!==void 0&&(l=i.identifierPrefix),i.onUncaughtError!==void 0&&(c=i.onUncaughtError),i.onCaughtError!==void 0&&(p=i.onCaughtError),i.onRecoverableError!==void 0&&(b=i.onRecoverableError),i.formState!==void 0&&(P=i.formState)),n=bS(t,1,!0,n,i??null,r,l,P,c,p,b,IS),n.context=AS(null),i=n.current,r=fi(),r=Do(r),l=er(r),l.callback=null,nr(i,l,r),i=r,n.current.lanes=i,Wa(n,i),sa(n),t[A]=n.current,Sp(t),new Dc(n)},uo.version="19.3.1",uo}var $p;function qS(){if($p)return Pc.exports;$p=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(e){console.error(e)}}return o(),Pc.exports=WS(),Pc.exports}var YS=qS();/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Fc="187",ZS=0,tm=1,KS=2,Ml=1,QS=2,co=3,Sr=0,Hn=1,oa=2,Qr=0,fo=1,El=2,em=3,nm=4,JS=5,Jr=100,jS=101,$S=102,tx=103,ex=104,nx=200,ix=201,ax=202,rx=203,im=204,am=205,sx=206,ox=207,lx=208,ux=209,cx=210,fx=211,dx=212,hx=213,px=214,Hc=0,Gc=1,Vc=2,ho=3,Xc=4,kc=5,Wc=6,qc=7,rm=0,mx=1,gx=2,la=0,sm=1,om=2,lm=3,Yc=4,um=5,cm=6,fm=7,dm=300,jr=301,po=302,Zc=303,Kc=304,Qc=1e3,ua=1001,Jc=1002,Rn=1003,_x=1004,yl=1005,Yn=1006,jc=1007,Ua=1008,hi=1009,hm=1010,pm=1011,mo=1012,$c=1013,Gi=1014,Vi=1015,Xi=1016,tf=1017,ef=1018,$r=1020,mm=35902,gm=35899,_m=1021,vm=1022,ki=1023,La=1026,Oa=1027,Sm=1028,nf=1029,xr=1030,af=1031,rf=1033,Tl=33776,bl=33777,Al=33778,Rl=33779,sf=35840,of=35841,lf=35842,uf=35843,cf=36196,ff=37492,df=37496,hf=37488,pf=37489,Cl=37490,mf=37491,gf=37808,_f=37809,vf=37810,Sf=37811,xf=37812,Mf=37813,Ef=37814,yf=37815,Tf=37816,bf=37817,Af=37818,Rf=37819,Cf=37820,wf=37821,Df=36492,Nf=36494,Uf=36495,Lf=36283,Of=36284,wl=36285,Pf=36286,vx=3200,xm=0,Sx=1,Pa="",ti="srgb",Dl="srgb-linear",Nl="linear",ze="srgb",If=7680,xx=519,Mx=512,Ex=513,yx=514,Mm=515,Tx=516,bx=517,Em=518,ym=519,Ax=35044,Tm="300 es",Ri=2e3,Ul=2001;function Rx(o){for(let e=o.length-1;e>=0;--e)if(o[e]>=65535)return!0;return!1}function Ll(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function Cx(){const o=Ll("canvas");return o.style.display="block",o}const bm={};function Am(...o){const e="THREE."+o.shift();console.log(e,...o)}function Rm(o){const e=o[0];if(typeof e=="string"&&e.startsWith("TSL:")){const a=o[1];a&&a.isStackTrace?o[0]+=" "+a.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function oe(...o){o=Rm(o);const e="THREE."+o.shift();{const a=o[0];a&&a.isStackTrace?console.warn(a.getError(e)):console.warn(e,...o)}}function we(...o){o=Rm(o);const e="THREE."+o.shift();{const a=o[0];a&&a.isStackTrace?console.error(a.getError(e)):console.error(e,...o)}}function Ol(...o){const e=o.join(" ");e in bm||(bm[e]=!0,oe(...o))}function wx(o,e,a){return new Promise(function(s,u){function f(){switch(o.clientWaitSync(e,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:u();break;case o.TIMEOUT_EXPIRED:setTimeout(f,a);break;default:s()}}setTimeout(f,a)})}const Dx={[Hc]:Hc,[Vc]:Wc,[Xc]:Xc,[ho]:kc,[Gc]:Gc,[Wc]:Vc,[qc]:qc,[kc]:ho};class Mr{addEventListener(e,a){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[e]===void 0&&(s[e]=[]),s[e].indexOf(a)===-1&&s[e].push(a)}hasEventListener(e,a){const s=this._listeners;return s===void 0?!1:s[e]!==void 0&&s[e].indexOf(a)!==-1}removeEventListener(e,a){const s=this._listeners;if(s===void 0)return;const u=s[e];if(u!==void 0){const f=u.indexOf(a);f!==-1&&u.splice(f,1)}}dispatchEvent(e){const a=this._listeners;if(a===void 0)return;const s=a[e.type];if(s!==void 0){e.target=this;const u=s.slice(0);for(let f=0,d=u.length;f<d;f++)u[f].call(this,e);e.target=null}}}const In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zf=Math.PI/180,Bf=180/Math.PI;function go(){const o=Math.random()*4294967295|0,e=Math.random()*4294967295|0,a=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(In[o&255]+In[o>>8&255]+In[o>>16&255]+In[o>>24&255]+"-"+In[e&255]+In[e>>8&255]+"-"+In[e>>16&15|64]+In[e>>24&255]+"-"+In[a&63|128]+In[a>>8&255]+"-"+In[a>>16&255]+In[a>>24&255]+In[s&255]+In[s>>8&255]+In[s>>16&255]+In[s>>24&255]).toLowerCase()}function ye(o,e,a){return Math.max(e,Math.min(a,o))}function Nx(o,e){return(o%e+e)%e}function Ff(o,e,a){return(1-a)*o+a*e}function Ux(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Hf(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Lx(o,e){if(e.constructor===Float32Array)return o;const a=Hf(e);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/a,-1)}function Ox(o,e){if(e.constructor===Float32Array)return o;const a=Hf(e);if(a===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*a)}const _d=class _d{constructor(e=0,a=0){this.x=e,this.y=a}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,a){return this.x=e,this.y=a,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const a=this.x,s=this.y,u=e.elements;return this.x=u[0]*a+u[3]*s+u[6],this.y=u[1]*a+u[4]*s+u[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,a){return this.x=ye(this.x,e.x,a.x),this.y=ye(this.y,e.y,a.y),this}clampScalar(e,a){return this.x=ye(this.x,e,a),this.y=ye(this.y,e,a),this}clampLength(e,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ye(s,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(e)/a;return Math.acos(ye(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const a=this.x-e.x,s=this.y-e.y;return a*a+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this}lerpVectors(e,a,s){return this.x=e.x+(a.x-e.x)*s,this.y=e.y+(a.y-e.y)*s,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this}rotateAround(e,a){const s=Math.cos(a),u=Math.sin(a),f=this.x-e.x,d=this.y-e.y;return this.x=f*s-d*u+e.x,this.y=f*u+d*s+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};_d.prototype.isVector2=!0;let De=_d;class ts{constructor(e=0,a=0,s=0,u=1){this.isQuaternion=!0,this._x=e,this._y=a,this._z=s,this._w=u}static slerpFlat(e,a,s,u,f,d,h){let g=s[u+0],m=s[u+1],S=s[u+2],_=s[u+3],v=f[d+0],y=f[d+1],R=f[d+2],N=f[d+3];if(_!==N||g!==v||m!==y||S!==R){let E=g*v+m*y+S*R+_*N;E<0&&(v=-v,y=-y,R=-R,N=-N,E=-E);let x=1-h;if(E<.9995){const D=Math.acos(E),I=Math.sin(D);x=Math.sin(x*D)/I,h=Math.sin(h*D)/I,g=g*x+v*h,m=m*x+y*h,S=S*x+R*h,_=_*x+N*h}else{g=g*x+v*h,m=m*x+y*h,S=S*x+R*h,_=_*x+N*h;const D=1/Math.sqrt(g*g+m*m+S*S+_*_);g*=D,m*=D,S*=D,_*=D}}e[a]=g,e[a+1]=m,e[a+2]=S,e[a+3]=_}static multiplyQuaternionsFlat(e,a,s,u,f,d){const h=s[u],g=s[u+1],m=s[u+2],S=s[u+3],_=f[d],v=f[d+1],y=f[d+2],R=f[d+3];return e[a]=h*R+S*_+g*y-m*v,e[a+1]=g*R+S*v+m*_-h*y,e[a+2]=m*R+S*y+h*v-g*_,e[a+3]=S*R-h*_-g*v-m*y,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,a,s,u){return this._x=e,this._y=a,this._z=s,this._w=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,a=!0){const s=e._x,u=e._y,f=e._z,d=e._order,h=Math.cos,g=Math.sin,m=h(s/2),S=h(u/2),_=h(f/2),v=g(s/2),y=g(u/2),R=g(f/2);switch(d){case"XYZ":this._x=v*S*_+m*y*R,this._y=m*y*_-v*S*R,this._z=m*S*R+v*y*_,this._w=m*S*_-v*y*R;break;case"YXZ":this._x=v*S*_+m*y*R,this._y=m*y*_-v*S*R,this._z=m*S*R-v*y*_,this._w=m*S*_+v*y*R;break;case"ZXY":this._x=v*S*_-m*y*R,this._y=m*y*_+v*S*R,this._z=m*S*R+v*y*_,this._w=m*S*_-v*y*R;break;case"ZYX":this._x=v*S*_-m*y*R,this._y=m*y*_+v*S*R,this._z=m*S*R-v*y*_,this._w=m*S*_+v*y*R;break;case"YZX":this._x=v*S*_+m*y*R,this._y=m*y*_+v*S*R,this._z=m*S*R-v*y*_,this._w=m*S*_-v*y*R;break;case"XZY":this._x=v*S*_-m*y*R,this._y=m*y*_-v*S*R,this._z=m*S*R+v*y*_,this._w=m*S*_+v*y*R;break;default:oe("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return a===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,a){const s=a/2,u=Math.sin(s);return this._x=e.x*u,this._y=e.y*u,this._z=e.z*u,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(e){const a=e.elements,s=a[0],u=a[4],f=a[8],d=a[1],h=a[5],g=a[9],m=a[2],S=a[6],_=a[10],v=s+h+_;if(v>0){const y=.5/Math.sqrt(v+1);this._w=.25/y,this._x=(S-g)*y,this._y=(f-m)*y,this._z=(d-u)*y}else if(s>h&&s>_){const y=2*Math.sqrt(1+s-h-_);this._w=(S-g)/y,this._x=.25*y,this._y=(u+d)/y,this._z=(f+m)/y}else if(h>_){const y=2*Math.sqrt(1+h-s-_);this._w=(f-m)/y,this._x=(u+d)/y,this._y=.25*y,this._z=(g+S)/y}else{const y=2*Math.sqrt(1+_-s-h);this._w=(d-u)/y,this._x=(f+m)/y,this._y=(g+S)/y,this._z=.25*y}return this._onChangeCallback(),this}setFromUnitVectors(e,a){let s=e.dot(a)+1;return s<1e-8?(s=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=s):(this._x=0,this._y=-e.z,this._z=e.y,this._w=s)):(this._x=e.y*a.z-e.z*a.y,this._y=e.z*a.x-e.x*a.z,this._z=e.x*a.y-e.y*a.x,this._w=s),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ye(this.dot(e),-1,1)))}rotateTowards(e,a){const s=this.angleTo(e);if(s===0)return this;const u=Math.min(1,a/s);return this.slerp(e,u),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,a){const s=e._x,u=e._y,f=e._z,d=e._w,h=a._x,g=a._y,m=a._z,S=a._w;return this._x=s*S+d*h+u*m-f*g,this._y=u*S+d*g+f*h-s*m,this._z=f*S+d*m+s*g-u*h,this._w=d*S-s*h-u*g-f*m,this._onChangeCallback(),this}slerp(e,a){let s=e._x,u=e._y,f=e._z,d=e._w,h=this.dot(e);h<0&&(s=-s,u=-u,f=-f,d=-d,h=-h);let g=1-a;if(h<.9995){const m=Math.acos(h),S=Math.sin(m);g=Math.sin(g*m)/S,a=Math.sin(a*m)/S,this._x=this._x*g+s*a,this._y=this._y*g+u*a,this._z=this._z*g+f*a,this._w=this._w*g+d*a,this._onChangeCallback()}else this._x=this._x*g+s*a,this._y=this._y*g+u*a,this._z=this._z*g+f*a,this._w=this._w*g+d*a,this.normalize();return this}slerpQuaternions(e,a,s){return this.copy(e).slerp(a,s)}random(){const e=2*Math.PI*Math.random(),a=2*Math.PI*Math.random(),s=Math.random(),u=Math.sqrt(1-s),f=Math.sqrt(s);return this.set(u*Math.sin(e),u*Math.cos(e),f*Math.sin(a),f*Math.cos(a))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,a=0){return this._x=e[a],this._y=e[a+1],this._z=e[a+2],this._w=e[a+3],this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._w,e}fromBufferAttribute(e,a){return this._x=e.getX(a),this._y=e.getY(a),this._z=e.getZ(a),this._w=e.getW(a),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const vd=class vd{constructor(e=0,a=0,s=0){this.x=e,this.y=a,this.z=s}set(e,a,s){return s===void 0&&(s=this.z),this.x=e,this.y=a,this.z=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,a){return this.x=e.x*a.x,this.y=e.y*a.y,this.z=e.z*a.z,this}applyEuler(e){return this.applyQuaternion(Cm.setFromEuler(e))}applyAxisAngle(e,a){return this.applyQuaternion(Cm.setFromAxisAngle(e,a))}applyMatrix3(e){const a=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*a+f[3]*s+f[6]*u,this.y=f[1]*a+f[4]*s+f[7]*u,this.z=f[2]*a+f[5]*s+f[8]*u,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const a=this.x,s=this.y,u=this.z,f=e.elements,d=1/(f[3]*a+f[7]*s+f[11]*u+f[15]);return this.x=(f[0]*a+f[4]*s+f[8]*u+f[12])*d,this.y=(f[1]*a+f[5]*s+f[9]*u+f[13])*d,this.z=(f[2]*a+f[6]*s+f[10]*u+f[14])*d,this}applyQuaternion(e){const a=this.x,s=this.y,u=this.z,f=e.x,d=e.y,h=e.z,g=e.w,m=2*(d*u-h*s),S=2*(h*a-f*u),_=2*(f*s-d*a);return this.x=a+g*m+d*_-h*S,this.y=s+g*S+h*m-f*_,this.z=u+g*_+f*S-d*m,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const a=this.x,s=this.y,u=this.z,f=e.elements;return this.x=f[0]*a+f[4]*s+f[8]*u,this.y=f[1]*a+f[5]*s+f[9]*u,this.z=f[2]*a+f[6]*s+f[10]*u,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,a){return this.x=ye(this.x,e.x,a.x),this.y=ye(this.y,e.y,a.y),this.z=ye(this.z,e.z,a.z),this}clampScalar(e,a){return this.x=ye(this.x,e,a),this.y=ye(this.y,e,a),this.z=ye(this.z,e,a),this}clampLength(e,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ye(s,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this}lerpVectors(e,a,s){return this.x=e.x+(a.x-e.x)*s,this.y=e.y+(a.y-e.y)*s,this.z=e.z+(a.z-e.z)*s,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,a){const s=e.x,u=e.y,f=e.z,d=a.x,h=a.y,g=a.z;return this.x=u*g-f*h,this.y=f*d-s*g,this.z=s*h-u*d,this}projectOnVector(e){const a=e.lengthSq();if(a===0)return this.set(0,0,0);const s=e.dot(this)/a;return this.copy(e).multiplyScalar(s)}projectOnPlane(e){return Gf.copy(this).projectOnVector(e),this.sub(Gf)}reflect(e){return this.sub(Gf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const a=Math.sqrt(this.lengthSq()*e.lengthSq());if(a===0)return Math.PI/2;const s=this.dot(e)/a;return Math.acos(ye(s,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const a=this.x-e.x,s=this.y-e.y,u=this.z-e.z;return a*a+s*s+u*u}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,a,s){const u=Math.sin(a)*e;return this.x=u*Math.sin(s),this.y=Math.cos(a)*e,this.z=u*Math.cos(s),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,a,s){return this.x=e*Math.sin(a),this.y=s,this.z=e*Math.cos(a),this}setFromMatrixPosition(e){const a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this}setFromMatrixScale(e){const a=this.setFromMatrixColumn(e,0).length(),s=this.setFromMatrixColumn(e,1).length(),u=this.setFromMatrixColumn(e,2).length();return this.x=a,this.y=s,this.z=u,this}setFromMatrixColumn(e,a){return this.fromArray(e.elements,a*4)}setFromMatrix3Column(e,a){return this.fromArray(e.elements,a*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,a=Math.random()*2-1,s=Math.sqrt(1-a*a);return this.x=s*Math.cos(e),this.y=a,this.z=s*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};vd.prototype.isVector3=!0;let ct=vd;const Gf=new ct,Cm=new ts,Sd=class Sd{constructor(e,a,s,u,f,d,h,g,m){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,a,s,u,f,d,h,g,m)}set(e,a,s,u,f,d,h,g,m){const S=this.elements;return S[0]=e,S[1]=u,S[2]=h,S[3]=a,S[4]=f,S[5]=g,S[6]=s,S[7]=d,S[8]=m,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const a=this.elements,s=e.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],this}extractBasis(e,a,s){return e.setFromMatrix3Column(this,0),a.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const a=e.elements;return this.set(a[0],a[4],a[8],a[1],a[5],a[9],a[2],a[6],a[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){const s=e.elements,u=a.elements,f=this.elements,d=s[0],h=s[3],g=s[6],m=s[1],S=s[4],_=s[7],v=s[2],y=s[5],R=s[8],N=u[0],E=u[3],x=u[6],D=u[1],I=u[4],U=u[7],z=u[2],O=u[5],M=u[8];return f[0]=d*N+h*D+g*z,f[3]=d*E+h*I+g*O,f[6]=d*x+h*U+g*M,f[1]=m*N+S*D+_*z,f[4]=m*E+S*I+_*O,f[7]=m*x+S*U+_*M,f[2]=v*N+y*D+R*z,f[5]=v*E+y*I+R*O,f[8]=v*x+y*U+R*M,this}multiplyScalar(e){const a=this.elements;return a[0]*=e,a[3]*=e,a[6]*=e,a[1]*=e,a[4]*=e,a[7]*=e,a[2]*=e,a[5]*=e,a[8]*=e,this}determinant(){const e=this.elements,a=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],S=e[8];return a*d*S-a*h*m-s*f*S+s*h*g+u*f*m-u*d*g}invert(){const e=this.elements,a=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],S=e[8],_=S*d-h*m,v=h*g-S*f,y=m*f-d*g,R=a*_+s*v+u*y;if(R===0)return this.set(0,0,0,0,0,0,0,0,0);const N=1/R;return e[0]=_*N,e[1]=(u*m-S*s)*N,e[2]=(h*s-u*d)*N,e[3]=v*N,e[4]=(S*a-u*g)*N,e[5]=(u*f-h*a)*N,e[6]=y*N,e[7]=(s*g-m*a)*N,e[8]=(d*a-s*f)*N,this}transpose(){let e;const a=this.elements;return e=a[1],a[1]=a[3],a[3]=e,e=a[2],a[2]=a[6],a[6]=e,e=a[5],a[5]=a[7],a[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const a=this.elements;return e[0]=a[0],e[1]=a[3],e[2]=a[6],e[3]=a[1],e[4]=a[4],e[5]=a[7],e[6]=a[2],e[7]=a[5],e[8]=a[8],this}setUvTransform(e,a,s,u,f,d,h){const g=Math.cos(f),m=Math.sin(f);return this.set(s*g,s*m,-s*(g*d+m*h)+d+e,-u*m,u*g,-u*(-m*d+g*h)+h+a,0,0,1),this}scale(e,a){return Ol("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Vf.makeScale(e,a)),this}rotate(e){return Ol("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Vf.makeRotation(-e)),this}translate(e,a){return Ol("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Vf.makeTranslation(e,a)),this}makeTranslation(e,a){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,a,0,0,1),this}makeRotation(e){const a=Math.cos(e),s=Math.sin(e);return this.set(a,-s,0,s,a,0,0,0,1),this}makeScale(e,a){return this.set(e,0,0,0,a,0,0,0,1),this}equals(e){const a=this.elements,s=e.elements;for(let u=0;u<9;u++)if(a[u]!==s[u])return!1;return!0}fromArray(e,a=0){for(let s=0;s<9;s++)this.elements[s]=e[s+a];return this}toArray(e=[],a=0){const s=this.elements;return e[a]=s[0],e[a+1]=s[1],e[a+2]=s[2],e[a+3]=s[3],e[a+4]=s[4],e[a+5]=s[5],e[a+6]=s[6],e[a+7]=s[7],e[a+8]=s[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sd.prototype.isMatrix3=!0;let le=Sd;const Vf=new le,wm=new le().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Dm=new le().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Px(){const o={enabled:!0,workingColorSpace:Dl,spaces:{},convert:function(u,f,d){return this.enabled===!1||f===d||!f||!d||(this.spaces[f].transfer===ze&&(u.r=ca(u.r),u.g=ca(u.g),u.b=ca(u.b)),this.spaces[f].primaries!==this.spaces[d].primaries&&(u.applyMatrix3(this.spaces[f].toXYZ),u.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===ze&&(u.r=es(u.r),u.g=es(u.g),u.b=es(u.b))),u},workingToColorSpace:function(u,f){return this.convert(u,this.workingColorSpace,f)},colorSpaceToWorking:function(u,f){return this.convert(u,f,this.workingColorSpace)},getPrimaries:function(u){return this.spaces[u].primaries},getTransfer:function(u){return u===Pa?Nl:this.spaces[u].transfer},getToneMappingMode:function(u){return this.spaces[u].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(u,f=this.workingColorSpace){return u.fromArray(this.spaces[f].luminanceCoefficients)},define:function(u){Object.assign(this.spaces,u)},_getMatrix:function(u,f,d){return u.copy(this.spaces[d].fromXYZ).multiply(this.spaces[f].toXYZ)},_getDrawingBufferColorSpace:function(u){return this.spaces[u].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(u=this.workingColorSpace){return this.spaces[u].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],a=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[Dl]:{primaries:e,whitePoint:s,transfer:Nl,toXYZ:wm,fromXYZ:Dm,luminanceCoefficients:a,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:e,whitePoint:s,transfer:ze,toXYZ:wm,fromXYZ:Dm,luminanceCoefficients:a,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),o}const Te=Px();function ca(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function es(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let ns;class Ix{static getDataURL(e,a="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let s;if(e instanceof HTMLCanvasElement)s=e;else{ns===void 0&&(ns=Ll("canvas")),ns.width=e.width,ns.height=e.height;const u=ns.getContext("2d");e instanceof ImageData?u.putImageData(e,0,0):u.drawImage(e,0,0,e.width,e.height),s=ns}return s.toDataURL(a)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const a=Ll("canvas");a.width=e.width,a.height=e.height;const s=a.getContext("2d");s.drawImage(e,0,0,e.width,e.height);const u=s.getImageData(0,0,e.width,e.height),f=u.data;for(let d=0;d<f.length;d++)f[d]=ca(f[d]/255)*255;return s.putImageData(u,0,0),a}else if(e.data){const a=e.data.slice(0);for(let s=0;s<a.length;s++)a instanceof Uint8Array||a instanceof Uint8ClampedArray?a[s]=Math.floor(ca(a[s]/255)*255):a[s]=ca(a[s]);return{data:a,width:e.width,height:e.height}}else return oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let zx=0;class Xf{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:zx++}),this.uuid=go(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const a=this.data;return typeof HTMLVideoElement<"u"&&a instanceof HTMLVideoElement?e.set(a.videoWidth,a.videoHeight,0):typeof VideoFrame<"u"&&a instanceof VideoFrame?e.set(a.displayWidth,a.displayHeight,0):a!==null?e.set(a.width||0,a.height||0,a.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const a=e===void 0||typeof e=="string";if(!a&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const s={uuid:this.uuid,url:""},u=this.data;if(u!==null){let f;if(Array.isArray(u)){f=[];for(let d=0,h=u.length;d<h;d++)u[d].isDataTexture?f.push(kf(u[d].image)):f.push(kf(u[d]))}else f=kf(u);s.url=f}return a||(e.images[this.uuid]=s),s}}function kf(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?Ix.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(oe("Texture: Unable to serialize Texture."),{})}let Bx=0;const Wf=new ct;class Gn extends Mr{constructor(e=Gn.DEFAULT_IMAGE,a=Gn.DEFAULT_MAPPING,s=ua,u=ua,f=Yn,d=Ua,h=ki,g=hi,m=Gn.DEFAULT_ANISOTROPY,S=Pa){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=go(),this.name="",this.source=new Xf(e),this.mipmaps=[],this.mapping=a,this.channel=0,this.wrapS=s,this.wrapT=u,this.magFilter=f,this.minFilter=d,this.anisotropy=m,this.format=h,this.internalFormat=null,this.type=g,this.offset=new De(0,0),this.repeat=new De(1,1),this.center=new De(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Wf).x}get height(){return this.source.getSize(Wf).y}get depth(){return this.source.getSize(Wf).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const a in e){const s=e[a];if(s===void 0){oe(`Texture.setValues(): parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){oe(`Texture.setValues(): property '${a}' does not exist.`);continue}u&&s&&u.isVector2&&s.isVector2||u&&s&&u.isVector3&&s.isVector3||u&&s&&u.isMatrix3&&s.isMatrix3?u.copy(s):this[a]=s}}toJSON(e){const a=e===void 0||typeof e=="string";if(!a&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),a||(e.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==dm)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qc:e.x=e.x-Math.floor(e.x);break;case ua:e.x=e.x<0?0:1;break;case Jc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qc:e.y=e.y-Math.floor(e.y);break;case ua:e.y=e.y<0?0:1;break;case Jc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null,Gn.DEFAULT_MAPPING=dm,Gn.DEFAULT_ANISOTROPY=1;const xd=class xd{constructor(e=0,a=0,s=0,u=1){this.x=e,this.y=a,this.z=s,this.w=u}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,a,s,u){return this.x=e,this.y=a,this.z=s,this.w=u,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,a){switch(e){case 0:this.x=a;break;case 1:this.y=a;break;case 2:this.z=a;break;case 3:this.w=a;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,a){return this.x=e.x+a.x,this.y=e.y+a.y,this.z=e.z+a.z,this.w=e.w+a.w,this}addScaledVector(e,a){return this.x+=e.x*a,this.y+=e.y*a,this.z+=e.z*a,this.w+=e.w*a,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,a){return this.x=e.x-a.x,this.y=e.y-a.y,this.z=e.z-a.z,this.w=e.w-a.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const a=this.x,s=this.y,u=this.z,f=this.w,d=e.elements;return this.x=d[0]*a+d[4]*s+d[8]*u+d[12]*f,this.y=d[1]*a+d[5]*s+d[9]*u+d[13]*f,this.z=d[2]*a+d[6]*s+d[10]*u+d[14]*f,this.w=d[3]*a+d[7]*s+d[11]*u+d[15]*f,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const a=Math.sqrt(1-e.w*e.w);return a<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/a,this.y=e.y/a,this.z=e.z/a),this}setAxisAngleFromRotationMatrix(e){let a,s,u,f;const g=e.elements,m=g[0],S=g[4],_=g[8],v=g[1],y=g[5],R=g[9],N=g[2],E=g[6],x=g[10];if(Math.abs(S-v)<.01&&Math.abs(_-N)<.01&&Math.abs(R-E)<.01){if(Math.abs(S+v)<.1&&Math.abs(_+N)<.1&&Math.abs(R+E)<.1&&Math.abs(m+y+x-3)<.1)return this.set(1,0,0,0),this;a=Math.PI;const I=(m+1)/2,U=(y+1)/2,z=(x+1)/2,O=(S+v)/4,M=(_+N)/4,w=(R+E)/4;return I>U&&I>z?I<.01?(s=0,u=.707106781,f=.707106781):(s=Math.sqrt(I),u=O/s,f=M/s):U>z?U<.01?(s=.707106781,u=0,f=.707106781):(u=Math.sqrt(U),s=O/u,f=w/u):z<.01?(s=.707106781,u=.707106781,f=0):(f=Math.sqrt(z),s=M/f,u=w/f),this.set(s,u,f,a),this}let D=Math.sqrt((E-R)*(E-R)+(_-N)*(_-N)+(v-S)*(v-S));return Math.abs(D)<.001&&(D=1),this.x=(E-R)/D,this.y=(_-N)/D,this.z=(v-S)/D,this.w=Math.acos((m+y+x-1)/2),this}setFromMatrixPosition(e){const a=e.elements;return this.x=a[12],this.y=a[13],this.z=a[14],this.w=a[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,a){return this.x=ye(this.x,e.x,a.x),this.y=ye(this.y,e.y,a.y),this.z=ye(this.z,e.z,a.z),this.w=ye(this.w,e.w,a.w),this}clampScalar(e,a){return this.x=ye(this.x,e,a),this.y=ye(this.y,e,a),this.z=ye(this.z,e,a),this.w=ye(this.w,e,a),this}clampLength(e,a){const s=this.length();return this.divideScalar(s||1).multiplyScalar(ye(s,e,a))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,a){return this.x+=(e.x-this.x)*a,this.y+=(e.y-this.y)*a,this.z+=(e.z-this.z)*a,this.w+=(e.w-this.w)*a,this}lerpVectors(e,a,s){return this.x=e.x+(a.x-e.x)*s,this.y=e.y+(a.y-e.y)*s,this.z=e.z+(a.z-e.z)*s,this.w=e.w+(a.w-e.w)*s,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,a=0){return this.x=e[a],this.y=e[a+1],this.z=e[a+2],this.w=e[a+3],this}toArray(e=[],a=0){return e[a]=this.x,e[a+1]=this.y,e[a+2]=this.z,e[a+3]=this.w,e}fromBufferAttribute(e,a){return this.x=e.getX(a),this.y=e.getY(a),this.z=e.getZ(a),this.w=e.getW(a),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};xd.prototype.isVector4=!0;let an=xd;class Fx extends Mr{constructor(e=1,a=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=e,this.height=a,this.depth=s.depth,this.scissor=new an(0,0,e,a),this.scissorTest=!1,this.viewport=new an(0,0,e,a),this.textures=[];const u=s.count;for(let f=0;f<u;f++)this.textures[f]=new Gn({width:e,height:a,depth:s.depth}),this.textures[f].isRenderTargetTexture=!0,this.textures[f].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(e={}){const a={minFilter:Yn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(a.mapping=e.mapping),e.wrapS!==void 0&&(a.wrapS=e.wrapS),e.wrapT!==void 0&&(a.wrapT=e.wrapT),e.wrapR!==void 0&&(a.wrapR=e.wrapR),e.magFilter!==void 0&&(a.magFilter=e.magFilter),e.minFilter!==void 0&&(a.minFilter=e.minFilter),e.format!==void 0&&(a.format=e.format),e.type!==void 0&&(a.type=e.type),e.anisotropy!==void 0&&(a.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(a.colorSpace=e.colorSpace),e.flipY!==void 0&&(a.flipY=e.flipY),e.generateMipmaps!==void 0&&(a.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(a.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(a.internalFormat=e.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(a)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,a,s=1){if(this.width!==e||this.height!==a||this.depth!==s){this.width=e,this.height=a,this.depth=s;for(let u=0,f=this.textures.length;u<f;u++)this.textures[u].image.width=e,this.textures[u].image.height=a,this.textures[u].image.depth=s,this.textures[u].isData3DTexture!==!0&&(this.textures[u].isArrayTexture=this.textures[u].image.depth>1);this.dispose()}this.viewport.set(0,0,e,a),this.scissor.set(0,0,e,a)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let a=0,s=e.textures.length;a<s;a++){this.textures[a]=e.textures[a].clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;const u=Object.assign({},e.textures[a].image);this.textures[a].source=new Xf(u)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const a=e.depthTexture.clone();a.renderTarget=null,this.depthTexture=a}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Wi extends Fx{constructor(e=1,a=1,s={}){super(e,a,s),this.isWebGLRenderTarget=!0}}class Nm extends Gn{constructor(e=null,a=1,s=1,u=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:a,height:s,depth:u},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hx extends Gn{constructor(e=null,a=1,s=1,u=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:a,height:s,depth:u},this.magFilter=Rn,this.minFilter=Rn,this.wrapR=ua,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const fu=class fu{constructor(e,a,s,u,f,d,h,g,m,S,_,v,y,R,N,E){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,a,s,u,f,d,h,g,m,S,_,v,y,R,N,E)}set(e,a,s,u,f,d,h,g,m,S,_,v,y,R,N,E){const x=this.elements;return x[0]=e,x[4]=a,x[8]=s,x[12]=u,x[1]=f,x[5]=d,x[9]=h,x[13]=g,x[2]=m,x[6]=S,x[10]=_,x[14]=v,x[3]=y,x[7]=R,x[11]=N,x[15]=E,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new fu().fromArray(this.elements)}copy(e){const a=this.elements,s=e.elements;return a[0]=s[0],a[1]=s[1],a[2]=s[2],a[3]=s[3],a[4]=s[4],a[5]=s[5],a[6]=s[6],a[7]=s[7],a[8]=s[8],a[9]=s[9],a[10]=s[10],a[11]=s[11],a[12]=s[12],a[13]=s[13],a[14]=s[14],a[15]=s[15],this}copyPosition(e){const a=this.elements,s=e.elements;return a[12]=s[12],a[13]=s[13],a[14]=s[14],this}setFromMatrix3(e){const a=e.elements;return this.set(a[0],a[3],a[6],0,a[1],a[4],a[7],0,a[2],a[5],a[8],0,0,0,0,1),this}extractBasis(e,a,s){return this.determinantAffine()===0?(e.set(1,0,0),a.set(0,1,0),s.set(0,0,1),this):(e.setFromMatrixColumn(this,0),a.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(e,a,s){return this.set(e.x,a.x,s.x,0,e.y,a.y,s.y,0,e.z,a.z,s.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const a=this.elements,s=e.elements,u=1/is.setFromMatrixColumn(e,0).length(),f=1/is.setFromMatrixColumn(e,1).length(),d=1/is.setFromMatrixColumn(e,2).length();return a[0]=s[0]*u,a[1]=s[1]*u,a[2]=s[2]*u,a[3]=0,a[4]=s[4]*f,a[5]=s[5]*f,a[6]=s[6]*f,a[7]=0,a[8]=s[8]*d,a[9]=s[9]*d,a[10]=s[10]*d,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromEuler(e){const a=this.elements,s=e.x,u=e.y,f=e.z,d=Math.cos(s),h=Math.sin(s),g=Math.cos(u),m=Math.sin(u),S=Math.cos(f),_=Math.sin(f);if(e.order==="XYZ"){const v=d*S,y=d*_,R=h*S,N=h*_;a[0]=g*S,a[4]=-g*_,a[8]=m,a[1]=y+R*m,a[5]=v-N*m,a[9]=-h*g,a[2]=N-v*m,a[6]=R+y*m,a[10]=d*g}else if(e.order==="YXZ"){const v=g*S,y=g*_,R=m*S,N=m*_;a[0]=v+N*h,a[4]=R*h-y,a[8]=d*m,a[1]=d*_,a[5]=d*S,a[9]=-h,a[2]=y*h-R,a[6]=N+v*h,a[10]=d*g}else if(e.order==="ZXY"){const v=g*S,y=g*_,R=m*S,N=m*_;a[0]=v-N*h,a[4]=-d*_,a[8]=R+y*h,a[1]=y+R*h,a[5]=d*S,a[9]=N-v*h,a[2]=-d*m,a[6]=h,a[10]=d*g}else if(e.order==="ZYX"){const v=d*S,y=d*_,R=h*S,N=h*_;a[0]=g*S,a[4]=R*m-y,a[8]=v*m+N,a[1]=g*_,a[5]=N*m+v,a[9]=y*m-R,a[2]=-m,a[6]=h*g,a[10]=d*g}else if(e.order==="YZX"){const v=d*g,y=d*m,R=h*g,N=h*m;a[0]=g*S,a[4]=N-v*_,a[8]=R*_+y,a[1]=_,a[5]=d*S,a[9]=-h*S,a[2]=-m*S,a[6]=y*_+R,a[10]=v-N*_}else if(e.order==="XZY"){const v=d*g,y=d*m,R=h*g,N=h*m;a[0]=g*S,a[4]=-_,a[8]=m*S,a[1]=v*_+N,a[5]=d*S,a[9]=y*_-R,a[2]=R*_-y,a[6]=h*S,a[10]=N*_+v}return a[3]=0,a[7]=0,a[11]=0,a[12]=0,a[13]=0,a[14]=0,a[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gx,e,Vx)}lookAt(e,a,s){const u=this.elements;return ei.subVectors(e,a),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),Ia.crossVectors(s,ei),Ia.lengthSq()===0&&(Math.abs(s.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),Ia.crossVectors(s,ei)),Ia.normalize(),Pl.crossVectors(ei,Ia),u[0]=Ia.x,u[4]=Pl.x,u[8]=ei.x,u[1]=Ia.y,u[5]=Pl.y,u[9]=ei.y,u[2]=Ia.z,u[6]=Pl.z,u[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,a){const s=e.elements,u=a.elements,f=this.elements,d=s[0],h=s[4],g=s[8],m=s[12],S=s[1],_=s[5],v=s[9],y=s[13],R=s[2],N=s[6],E=s[10],x=s[14],D=s[3],I=s[7],U=s[11],z=s[15],O=u[0],M=u[4],w=u[8],J=u[12],V=u[1],Y=u[5],rt=u[9],ft=u[13],F=u[2],j=u[6],X=u[10],k=u[14],lt=u[3],nt=u[7],ut=u[11],xt=u[15];return f[0]=d*O+h*V+g*F+m*lt,f[4]=d*M+h*Y+g*j+m*nt,f[8]=d*w+h*rt+g*X+m*ut,f[12]=d*J+h*ft+g*k+m*xt,f[1]=S*O+_*V+v*F+y*lt,f[5]=S*M+_*Y+v*j+y*nt,f[9]=S*w+_*rt+v*X+y*ut,f[13]=S*J+_*ft+v*k+y*xt,f[2]=R*O+N*V+E*F+x*lt,f[6]=R*M+N*Y+E*j+x*nt,f[10]=R*w+N*rt+E*X+x*ut,f[14]=R*J+N*ft+E*k+x*xt,f[3]=D*O+I*V+U*F+z*lt,f[7]=D*M+I*Y+U*j+z*nt,f[11]=D*w+I*rt+U*X+z*ut,f[15]=D*J+I*ft+U*k+z*xt,this}multiplyScalar(e){const a=this.elements;return a[0]*=e,a[4]*=e,a[8]*=e,a[12]*=e,a[1]*=e,a[5]*=e,a[9]*=e,a[13]*=e,a[2]*=e,a[6]*=e,a[10]*=e,a[14]*=e,a[3]*=e,a[7]*=e,a[11]*=e,a[15]*=e,this}determinant(){const e=this.elements,a=e[0],s=e[4],u=e[8],f=e[12],d=e[1],h=e[5],g=e[9],m=e[13],S=e[2],_=e[6],v=e[10],y=e[14],R=e[3],N=e[7],E=e[11],x=e[15],D=g*y-m*v,I=h*y-m*_,U=h*v-g*_,z=d*y-m*S,O=d*v-g*S,M=d*_-h*S;return a*(N*D-E*I+x*U)-s*(R*D-E*z+x*O)+u*(R*I-N*z+x*M)-f*(R*U-N*O+E*M)}determinantAffine(){const e=this.elements,a=e[0],s=e[4],u=e[8],f=e[1],d=e[5],h=e[9],g=e[2],m=e[6],S=e[10];return a*(d*S-h*m)-s*(f*S-h*g)+u*(f*m-d*g)}transpose(){const e=this.elements;let a;return a=e[1],e[1]=e[4],e[4]=a,a=e[2],e[2]=e[8],e[8]=a,a=e[6],e[6]=e[9],e[9]=a,a=e[3],e[3]=e[12],e[12]=a,a=e[7],e[7]=e[13],e[13]=a,a=e[11],e[11]=e[14],e[14]=a,this}setPosition(e,a,s){const u=this.elements;return e.isVector3?(u[12]=e.x,u[13]=e.y,u[14]=e.z):(u[12]=e,u[13]=a,u[14]=s),this}invert(){const e=this.elements,a=e[0],s=e[1],u=e[2],f=e[3],d=e[4],h=e[5],g=e[6],m=e[7],S=e[8],_=e[9],v=e[10],y=e[11],R=e[12],N=e[13],E=e[14],x=e[15],D=a*h-s*d,I=a*g-u*d,U=a*m-f*d,z=s*g-u*h,O=s*m-f*h,M=u*m-f*g,w=S*N-_*R,J=S*E-v*R,V=S*x-y*R,Y=_*E-v*N,rt=_*x-y*N,ft=v*x-y*E,F=D*ft-I*rt+U*Y+z*V-O*J+M*w;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const j=1/F;return e[0]=(h*ft-g*rt+m*Y)*j,e[1]=(u*rt-s*ft-f*Y)*j,e[2]=(N*M-E*O+x*z)*j,e[3]=(v*O-_*M-y*z)*j,e[4]=(g*V-d*ft-m*J)*j,e[5]=(a*ft-u*V+f*J)*j,e[6]=(E*U-R*M-x*I)*j,e[7]=(S*M-v*U+y*I)*j,e[8]=(d*rt-h*V+m*w)*j,e[9]=(s*V-a*rt-f*w)*j,e[10]=(R*O-N*U+x*D)*j,e[11]=(_*U-S*O-y*D)*j,e[12]=(h*J-d*Y-g*w)*j,e[13]=(a*Y-s*J+u*w)*j,e[14]=(N*I-R*z-E*D)*j,e[15]=(S*z-_*I+v*D)*j,this}scale(e){const a=this.elements,s=e.x,u=e.y,f=e.z;return a[0]*=s,a[4]*=u,a[8]*=f,a[1]*=s,a[5]*=u,a[9]*=f,a[2]*=s,a[6]*=u,a[10]*=f,a[3]*=s,a[7]*=u,a[11]*=f,this}getMaxScaleOnAxis(){const e=this.elements,a=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],s=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],u=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(a,s,u))}makeTranslation(e,a,s){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,a,0,0,1,s,0,0,0,1),this}makeRotationX(e){const a=Math.cos(e),s=Math.sin(e);return this.set(1,0,0,0,0,a,-s,0,0,s,a,0,0,0,0,1),this}makeRotationY(e){const a=Math.cos(e),s=Math.sin(e);return this.set(a,0,s,0,0,1,0,0,-s,0,a,0,0,0,0,1),this}makeRotationZ(e){const a=Math.cos(e),s=Math.sin(e);return this.set(a,-s,0,0,s,a,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,a){const s=Math.cos(a),u=Math.sin(a),f=1-s,d=e.x,h=e.y,g=e.z,m=f*d,S=f*h;return this.set(m*d+s,m*h-u*g,m*g+u*h,0,m*h+u*g,S*h+s,S*g-u*d,0,m*g-u*h,S*g+u*d,f*g*g+s,0,0,0,0,1),this}makeScale(e,a,s){return this.set(e,0,0,0,0,a,0,0,0,0,s,0,0,0,0,1),this}makeShear(e,a,s,u,f,d){return this.set(1,s,f,0,e,1,d,0,a,u,1,0,0,0,0,1),this}compose(e,a,s){const u=this.elements,f=a._x,d=a._y,h=a._z,g=a._w,m=f+f,S=d+d,_=h+h,v=f*m,y=f*S,R=f*_,N=d*S,E=d*_,x=h*_,D=g*m,I=g*S,U=g*_,z=s.x,O=s.y,M=s.z;return u[0]=(1-(N+x))*z,u[1]=(y+U)*z,u[2]=(R-I)*z,u[3]=0,u[4]=(y-U)*O,u[5]=(1-(v+x))*O,u[6]=(E+D)*O,u[7]=0,u[8]=(R+I)*M,u[9]=(E-D)*M,u[10]=(1-(v+N))*M,u[11]=0,u[12]=e.x,u[13]=e.y,u[14]=e.z,u[15]=1,this}decompose(e,a,s){const u=this.elements;e.x=u[12],e.y=u[13],e.z=u[14];const f=this.determinantAffine();if(f===0)return s.set(1,1,1),a.identity(),this;let d=is.set(u[0],u[1],u[2]).length();const h=is.set(u[4],u[5],u[6]).length(),g=is.set(u[8],u[9],u[10]).length();f<0&&(d=-d),Ci.copy(this);const m=1/d,S=1/h,_=1/g;return Ci.elements[0]*=m,Ci.elements[1]*=m,Ci.elements[2]*=m,Ci.elements[4]*=S,Ci.elements[5]*=S,Ci.elements[6]*=S,Ci.elements[8]*=_,Ci.elements[9]*=_,Ci.elements[10]*=_,a.setFromRotationMatrix(Ci),s.x=d,s.y=h,s.z=g,this}makePerspective(e,a,s,u,f,d,h=Ri,g=!1){const m=this.elements,S=2*f/(a-e),_=2*f/(s-u),v=(a+e)/(a-e),y=(s+u)/(s-u);let R,N;if(g)R=f/(d-f),N=d*f/(d-f);else if(h===Ri)R=-(d+f)/(d-f),N=-2*d*f/(d-f);else if(h===Ul)R=-d/(d-f),N=-d*f/(d-f);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return m[0]=S,m[4]=0,m[8]=v,m[12]=0,m[1]=0,m[5]=_,m[9]=y,m[13]=0,m[2]=0,m[6]=0,m[10]=R,m[14]=N,m[3]=0,m[7]=0,m[11]=-1,m[15]=0,this}makeOrthographic(e,a,s,u,f,d,h=Ri,g=!1){const m=this.elements,S=2/(a-e),_=2/(s-u),v=-(a+e)/(a-e),y=-(s+u)/(s-u);let R,N;if(g)R=1/(d-f),N=d/(d-f);else if(h===Ri)R=-2/(d-f),N=-(d+f)/(d-f);else if(h===Ul)R=-1/(d-f),N=-f/(d-f);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return m[0]=S,m[4]=0,m[8]=0,m[12]=v,m[1]=0,m[5]=_,m[9]=0,m[13]=y,m[2]=0,m[6]=0,m[10]=R,m[14]=N,m[3]=0,m[7]=0,m[11]=0,m[15]=1,this}equals(e){const a=this.elements,s=e.elements;for(let u=0;u<16;u++)if(a[u]!==s[u])return!1;return!0}fromArray(e,a=0){for(let s=0;s<16;s++)this.elements[s]=e[s+a];return this}toArray(e=[],a=0){const s=this.elements;return e[a]=s[0],e[a+1]=s[1],e[a+2]=s[2],e[a+3]=s[3],e[a+4]=s[4],e[a+5]=s[5],e[a+6]=s[6],e[a+7]=s[7],e[a+8]=s[8],e[a+9]=s[9],e[a+10]=s[10],e[a+11]=s[11],e[a+12]=s[12],e[a+13]=s[13],e[a+14]=s[14],e[a+15]=s[15],e}};fu.prototype.isMatrix4=!0;let ln=fu;const is=new ct,Ci=new ln,Gx=new ct(0,0,0),Vx=new ct(1,1,1),Ia=new ct,Pl=new ct,ei=new ct,Um=new ln,Lm=new ts;class Er{constructor(e=0,a=0,s=0,u=Er.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=a,this._z=s,this._order=u}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,a,s,u=this._order){return this._x=e,this._y=a,this._z=s,this._order=u,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,a=this._order,s=!0){const u=e.elements,f=u[0],d=u[4],h=u[8],g=u[1],m=u[5],S=u[9],_=u[2],v=u[6],y=u[10];switch(a){case"XYZ":this._y=Math.asin(ye(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-S,y),this._z=Math.atan2(-d,f)):(this._x=Math.atan2(v,m),this._z=0);break;case"YXZ":this._x=Math.asin(-ye(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(h,y),this._z=Math.atan2(g,m)):(this._y=Math.atan2(-_,f),this._z=0);break;case"ZXY":this._x=Math.asin(ye(v,-1,1)),Math.abs(v)<.9999999?(this._y=Math.atan2(-_,y),this._z=Math.atan2(-d,m)):(this._y=0,this._z=Math.atan2(g,f));break;case"ZYX":this._y=Math.asin(-ye(_,-1,1)),Math.abs(_)<.9999999?(this._x=Math.atan2(v,y),this._z=Math.atan2(g,f)):(this._x=0,this._z=Math.atan2(-d,m));break;case"YZX":this._z=Math.asin(ye(g,-1,1)),Math.abs(g)<.9999999?(this._x=Math.atan2(-S,m),this._y=Math.atan2(-_,f)):(this._x=0,this._y=Math.atan2(h,y));break;case"XZY":this._z=Math.asin(-ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(v,m),this._y=Math.atan2(h,f)):(this._x=Math.atan2(-S,y),this._y=0);break;default:oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+a)}return this._order=a,s===!0&&this._onChangeCallback(),this}setFromQuaternion(e,a,s){return Um.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Um,a,s)}setFromVector3(e,a=this._order){return this.set(e.x,e.y,e.z,a)}reorder(e){return Lm.setFromEuler(this),this.setFromQuaternion(Lm,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],a=0){return e[a]=this._x,e[a+1]=this._y,e[a+2]=this._z,e[a+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Er.DEFAULT_ORDER="XYZ";class Om{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Xx=0;const Pm=new ct,as=new ts,fa=new ln,Il=new ct,_o=new ct,kx=new ct,Wx=new ts,Im=new ct(1,0,0),zm=new ct(0,1,0),Bm=new ct(0,0,1),Fm={type:"added"},qx={type:"removed"},rs={type:"childadded",child:null},qf={type:"childremoved",child:null};class ni extends Mr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xx++}),this.uuid=go(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ni.DEFAULT_UP.clone();const e=new ct,a=new Er,s=new ts,u=new ct(1,1,1);function f(){s.setFromEuler(a,!1)}function d(){a.setFromQuaternion(s,void 0,!1)}a._onChange(f),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:a},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:u},modelViewMatrix:{value:new ln},normalMatrix:{value:new le}}),this.matrix=new ln,this.matrixWorld=new ln,this.matrixAutoUpdate=ni.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Om,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,a){this.quaternion.setFromAxisAngle(e,a)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,a){return as.setFromAxisAngle(e,a),this.quaternion.multiply(as),this}rotateOnWorldAxis(e,a){return as.setFromAxisAngle(e,a),this.quaternion.premultiply(as),this}rotateX(e){return this.rotateOnAxis(Im,e)}rotateY(e){return this.rotateOnAxis(zm,e)}rotateZ(e){return this.rotateOnAxis(Bm,e)}translateOnAxis(e,a){return Pm.copy(e).applyQuaternion(this.quaternion),this.position.add(Pm.multiplyScalar(a)),this}translateX(e){return this.translateOnAxis(Im,e)}translateY(e){return this.translateOnAxis(zm,e)}translateZ(e){return this.translateOnAxis(Bm,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(fa.copy(this.matrixWorld).invert())}lookAt(e,a,s){e.isVector3?Il.copy(e):Il.set(e,a,s);const u=this.parent;this.updateWorldMatrix(!0,!1),_o.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fa.lookAt(_o,Il,this.up):fa.lookAt(Il,_o,this.up),this.quaternion.setFromRotationMatrix(fa),u&&(fa.extractRotation(u.matrixWorld),as.setFromRotationMatrix(fa),this.quaternion.premultiply(as.invert()))}add(e){if(arguments.length>1){for(let a=0;a<arguments.length;a++)this.add(arguments[a]);return this}return e===this?(we("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fm),rs.child=e,this.dispatchEvent(rs),rs.child=null):we("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const a=this.children.indexOf(e);return a!==-1&&(e.parent=null,this.children.splice(a,1),e.dispatchEvent(qx),qf.child=e,this.dispatchEvent(qf),qf.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),fa.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),fa.multiply(e.parent.matrixWorld)),e.applyMatrix4(fa),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fm),rs.child=e,this.dispatchEvent(rs),rs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,a){if(this[e]===a)return this;for(let s=0,u=this.children.length;s<u;s++){const d=this.children[s].getObjectByProperty(e,a);if(d!==void 0)return d}}getObjectsByProperty(e,a,s=[]){this[e]===a&&s.push(this);const u=this.children;for(let f=0,d=u.length;f<d;f++)u[f].getObjectsByProperty(e,a,s);return s}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,e,kx),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(_o,Wx,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const a=this.matrixWorld.elements;return e.set(a[8],a[9],a[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].traverseVisible(e)}traverseAncestors(e){const a=this.parent;a!==null&&(e(a),a.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const a=e.x,s=e.y,u=e.z,f=this.matrix.elements;f[12]+=a-f[0]*a-f[4]*s-f[8]*u,f[13]+=s-f[1]*a-f[5]*s-f[9]*u,f[14]+=u-f[2]*a-f[6]*s-f[10]*u}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const a=this.children;for(let s=0,u=a.length;s<u;s++)a[s].updateMatrixWorld(e)}updateWorldMatrix(e,a,s=!1){const u=this.parent;if(e===!0&&u!==null&&u.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),a===!0){const f=this.children;for(let d=0,h=f.length;d<h;d++)f[d].updateWorldMatrix(!1,!0,s)}}toJSON(e){const a=e===void 0||typeof e=="string",s={};a&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const u={};u.uuid=this.uuid,u.type=this.type,u.name=this.name,u.castShadow=this.castShadow,u.receiveShadow=this.receiveShadow,u.visible=this.visible,u.frustumCulled=this.frustumCulled,u.renderOrder=this.renderOrder,u.static=this.static,u.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(u.userData=this.userData),u.layers=this.layers.mask,u.matrix=this.matrix.toArray(),u.up=this.up.toArray(),this.pivot!==null&&(u.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(u.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(u.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(u.type="InstancedMesh",u.count=this.count,u.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(u.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(u.type="BatchedMesh",u.perObjectFrustumCulled=this.perObjectFrustumCulled,u.sortObjects=this.sortObjects,u.drawRanges=this._drawRanges,u.reservedRanges=this._reservedRanges,u.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),u.instanceInfo=this._instanceInfo.map(h=>({...h})),u.availableInstanceIds=this._availableInstanceIds.slice(),u.availableGeometryIds=this._availableGeometryIds.slice(),u.nextIndexStart=this._nextIndexStart,u.nextVertexStart=this._nextVertexStart,u.geometryCount=this._geometryCount,u.maxInstanceCount=this._maxInstanceCount,u.maxVertexCount=this._maxVertexCount,u.maxIndexCount=this._maxIndexCount,u.geometryInitialized=this._geometryInitialized,u.matricesTexture=this._matricesTexture.toJSON(e),u.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(u.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(u.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(u.boundingBox=this.boundingBox.toJSON()));function f(h,g){return h[g.uuid]===void 0&&(h[g.uuid]=g.toJSON(e)),g.uuid}if(this.isScene)this.background&&(this.background.isColor?u.background=this.background.toJSON():this.background.isTexture&&(u.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(u.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){u.geometry=f(e.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const g=h.shapes;if(Array.isArray(g))for(let m=0,S=g.length;m<S;m++){const _=g[m];f(e.shapes,_)}else f(e.shapes,g)}}if(this.isSkinnedMesh&&(u.bindMode=this.bindMode,u.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(f(e.skeletons,this.skeleton),u.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let g=0,m=this.material.length;g<m;g++)h.push(f(e.materials,this.material[g]));u.material=h}else u.material=f(e.materials,this.material);if(this.children.length>0){u.children=[];for(let h=0;h<this.children.length;h++)u.children.push(this.children[h].toJSON(e).object)}if(this.animations.length>0){u.animations=[];for(let h=0;h<this.animations.length;h++){const g=this.animations[h];u.animations.push(f(e.animations,g))}}if(a){const h=d(e.geometries),g=d(e.materials),m=d(e.textures),S=d(e.images),_=d(e.shapes),v=d(e.skeletons),y=d(e.animations),R=d(e.nodes);h.length>0&&(s.geometries=h),g.length>0&&(s.materials=g),m.length>0&&(s.textures=m),S.length>0&&(s.images=S),_.length>0&&(s.shapes=_),v.length>0&&(s.skeletons=v),y.length>0&&(s.animations=y),R.length>0&&(s.nodes=R)}return s.object=u,s;function d(h){const g=[];for(const m in h){const S=h[m];delete S.metadata,g.push(S)}return g}}clone(e){return new this.constructor().copy(this,e)}copy(e,a=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),a===!0)for(let s=0;s<e.children.length;s++){const u=e.children[s];this.add(u.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}ni.DEFAULT_UP=new ct(0,1,0),ni.DEFAULT_MATRIX_AUTO_UPDATE=!0,ni.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class ss extends ni{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Yx={type:"move"};class Yf{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ss,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ss,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ct,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ct),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ss,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ct,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ct,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const a=this._hand;if(a)for(const s of e.hand.values())this._getHandJoint(a,s)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,a,s){let u=null,f=null,d=null;const h=this._targetRay,g=this._grip,m=this._hand;if(e&&a.session.visibilityState!=="visible-blurred"){if(m&&e.hand){d=!0;for(const N of e.hand.values()){const E=a.getJointPose(N,s),x=this._getHandJoint(m,N);E!==null&&(x.matrix.fromArray(E.transform.matrix),x.matrix.decompose(x.position,x.quaternion,x.scale),x.matrixWorldNeedsUpdate=!0,x.jointRadius=E.radius),x.visible=E!==null}const S=m.joints["index-finger-tip"],_=m.joints["thumb-tip"],v=S.position.distanceTo(_.position),y=.02,R=.005;m.inputState.pinching&&v>y+R?(m.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!m.inputState.pinching&&v<=y-R&&(m.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else g!==null&&e.gripSpace&&(f=a.getPose(e.gripSpace,s),f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,f.linearVelocity?(g.hasLinearVelocity=!0,g.linearVelocity.copy(f.linearVelocity)):g.hasLinearVelocity=!1,f.angularVelocity?(g.hasAngularVelocity=!0,g.angularVelocity.copy(f.angularVelocity)):g.hasAngularVelocity=!1,g.eventsEnabled&&g.dispatchEvent({type:"gripUpdated",data:e,target:this})));h!==null&&(u=a.getPose(e.targetRaySpace,s),u===null&&f!==null&&(u=f),u!==null&&(h.matrix.fromArray(u.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,u.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(u.linearVelocity)):h.hasLinearVelocity=!1,u.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(u.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(Yx)))}return h!==null&&(h.visible=u!==null),g!==null&&(g.visible=f!==null),m!==null&&(m.visible=d!==null),this}_getHandJoint(e,a){if(e.joints[a.jointName]===void 0){const s=new ss;s.matrixAutoUpdate=!1,s.visible=!1,e.joints[a.jointName]=s,e.add(s)}return e.joints[a.jointName]}}const Hm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},za={h:0,s:0,l:0},zl={h:0,s:0,l:0};function Zf(o,e,a){return a<0&&(a+=1),a>1&&(a-=1),a<1/6?o+(e-o)*6*a:a<1/2?e:a<2/3?o+(e-o)*6*(2/3-a):o}class Oe{constructor(e,a,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,a,s)}set(e,a,s){if(a===void 0&&s===void 0){const u=e;u&&u.isColor?this.copy(u):typeof u=="number"?this.setHex(u):typeof u=="string"&&this.setStyle(u)}else this.setRGB(e,a,s);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,a=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Te.colorSpaceToWorking(this,a),this}setRGB(e,a,s,u=Te.workingColorSpace){return this.r=e,this.g=a,this.b=s,Te.colorSpaceToWorking(this,u),this}setHSL(e,a,s,u=Te.workingColorSpace){if(e=Nx(e,1),a=ye(a,0,1),s=ye(s,0,1),a===0)this.r=this.g=this.b=s;else{const f=s<=.5?s*(1+a):s+a-s*a,d=2*s-f;this.r=Zf(d,f,e+1/3),this.g=Zf(d,f,e),this.b=Zf(d,f,e-1/3)}return Te.colorSpaceToWorking(this,u),this}setStyle(e,a=ti){function s(f){f!==void 0&&parseFloat(f)<1&&oe("Color: Alpha component of "+e+" will be ignored.")}let u;if(u=/^(\w+)\(([^\)]*)\)/.exec(e)){let f;const d=u[1],h=u[2];switch(d){case"rgb":case"rgba":if(f=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(255,parseInt(f[1],10))/255,Math.min(255,parseInt(f[2],10))/255,Math.min(255,parseInt(f[3],10))/255,a);if(f=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setRGB(Math.min(100,parseFloat(f[1]))/100,Math.min(100,parseFloat(f[2]))/100,Math.min(100,parseFloat(f[3]))/100,a);break;case"hsl":case"hsla":if(f=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(f[4]),this.setHSL(parseFloat(f[1])/360,parseFloat(f[2])/100,parseFloat(f[3])/100,a);break;default:oe("Color: Unknown color model "+e)}}else if(u=/^\#([A-Fa-f\d]+)$/.exec(e)){const f=u[1],d=f.length;if(d===3)return this.setRGB(parseInt(f.charAt(0),16)/15,parseInt(f.charAt(1),16)/15,parseInt(f.charAt(2),16)/15,a);if(d===6)return this.setHex(parseInt(f,16),a);oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,a);return this}setColorName(e,a=ti){const s=Hm[e.toLowerCase()];return s!==void 0?this.setHex(s,a):oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ca(e.r),this.g=ca(e.g),this.b=ca(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return Te.workingToColorSpace(zn.copy(this),e),Math.round(ye(zn.r*255,0,255))*65536+Math.round(ye(zn.g*255,0,255))*256+Math.round(ye(zn.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,a=Te.workingColorSpace){Te.workingToColorSpace(zn.copy(this),a);const s=zn.r,u=zn.g,f=zn.b,d=Math.max(s,u,f),h=Math.min(s,u,f);let g,m;const S=(h+d)/2;if(h===d)g=0,m=0;else{const _=d-h;switch(m=S<=.5?_/(d+h):_/(2-d-h),d){case s:g=(u-f)/_+(u<f?6:0);break;case u:g=(f-s)/_+2;break;case f:g=(s-u)/_+4;break}g/=6}return e.h=g,e.s=m,e.l=S,e}getRGB(e,a=Te.workingColorSpace){return Te.workingToColorSpace(zn.copy(this),a),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=ti){Te.workingToColorSpace(zn.copy(this),e);const a=zn.r,s=zn.g,u=zn.b;return e!==ti?`color(${e} ${a.toFixed(3)} ${s.toFixed(3)} ${u.toFixed(3)})`:`rgb(${Math.round(a*255)},${Math.round(s*255)},${Math.round(u*255)})`}offsetHSL(e,a,s){return this.getHSL(za),this.setHSL(za.h+e,za.s+a,za.l+s)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,a){return this.r=e.r+a.r,this.g=e.g+a.g,this.b=e.b+a.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,a){return this.r+=(e.r-this.r)*a,this.g+=(e.g-this.g)*a,this.b+=(e.b-this.b)*a,this}lerpColors(e,a,s){return this.r=e.r+(a.r-e.r)*s,this.g=e.g+(a.g-e.g)*s,this.b=e.b+(a.b-e.b)*s,this}lerpHSL(e,a){this.getHSL(za),e.getHSL(zl);const s=Ff(za.h,zl.h,a),u=Ff(za.s,zl.s,a),f=Ff(za.l,zl.l,a);return this.setHSL(s,u,f),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const a=this.r,s=this.g,u=this.b,f=e.elements;return this.r=f[0]*a+f[3]*s+f[6]*u,this.g=f[1]*a+f[4]*s+f[7]*u,this.b=f[2]*a+f[5]*s+f[8]*u,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,a=0){return this.r=e[a],this.g=e[a+1],this.b=e[a+2],this}toArray(e=[],a=0){return e[a]=this.r,e[a+1]=this.g,e[a+2]=this.b,e}fromBufferAttribute(e,a){return this.r=e.getX(a),this.g=e.getY(a),this.b=e.getZ(a),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zn=new Oe;Oe.NAMES=Hm;class Zx extends ni{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Er,this.environmentIntensity=1,this.environmentRotation=new Er,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,a){return super.copy(e,a),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const a=super.toJSON(e);return this.fog!==null&&(a.object.fog=this.fog.toJSON()),a.object.backgroundBlurriness=this.backgroundBlurriness,a.object.backgroundIntensity=this.backgroundIntensity,a.object.backgroundRotation=this.backgroundRotation.toArray(),a.object.environmentIntensity=this.environmentIntensity,a.object.environmentRotation=this.environmentRotation.toArray(),a}}const wi=new ct,da=new ct,Kf=new ct,ha=new ct,os=new ct,ls=new ct,Gm=new ct,Qf=new ct,Jf=new ct,jf=new ct,$f=new an,td=new an,ed=new an;class Di{constructor(e=new ct,a=new ct,s=new ct){this.a=e,this.b=a,this.c=s}static getNormal(e,a,s,u){u.subVectors(s,a),wi.subVectors(e,a),u.cross(wi);const f=u.lengthSq();return f>0?u.multiplyScalar(1/Math.sqrt(f)):u.set(0,0,0)}static getBarycoord(e,a,s,u,f){wi.subVectors(u,a),da.subVectors(s,a),Kf.subVectors(e,a);const d=wi.dot(wi),h=wi.dot(da),g=wi.dot(Kf),m=da.dot(da),S=da.dot(Kf),_=d*m-h*h;if(_===0)return f.set(0,0,0),null;const v=1/_,y=(m*g-h*S)*v,R=(d*S-h*g)*v;return f.set(1-y-R,R,y)}static containsPoint(e,a,s,u){return this.getBarycoord(e,a,s,u,ha)===null?!1:ha.x>=0&&ha.y>=0&&ha.x+ha.y<=1}static getInterpolation(e,a,s,u,f,d,h,g){return this.getBarycoord(e,a,s,u,ha)===null?(g.x=0,g.y=0,"z"in g&&(g.z=0),"w"in g&&(g.w=0),null):(g.setScalar(0),g.addScaledVector(f,ha.x),g.addScaledVector(d,ha.y),g.addScaledVector(h,ha.z),g)}static getInterpolatedAttribute(e,a,s,u,f,d){return $f.setScalar(0),td.setScalar(0),ed.setScalar(0),$f.fromBufferAttribute(e,a),td.fromBufferAttribute(e,s),ed.fromBufferAttribute(e,u),d.setScalar(0),d.addScaledVector($f,f.x),d.addScaledVector(td,f.y),d.addScaledVector(ed,f.z),d}static isFrontFacing(e,a,s,u){return wi.subVectors(s,a),da.subVectors(e,a),wi.cross(da).dot(u)<0}set(e,a,s){return this.a.copy(e),this.b.copy(a),this.c.copy(s),this}setFromPointsAndIndices(e,a,s,u){return this.a.copy(e[a]),this.b.copy(e[s]),this.c.copy(e[u]),this}setFromAttributeAndIndices(e,a,s,u){return this.a.fromBufferAttribute(e,a),this.b.fromBufferAttribute(e,s),this.c.fromBufferAttribute(e,u),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),da.subVectors(this.a,this.b),wi.cross(da).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Di.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,a){return Di.getBarycoord(e,this.a,this.b,this.c,a)}getInterpolation(e,a,s,u,f){return Di.getInterpolation(e,this.a,this.b,this.c,a,s,u,f)}containsPoint(e){return Di.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Di.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,a){const s=this.a,u=this.b,f=this.c;let d,h;os.subVectors(u,s),ls.subVectors(f,s),Qf.subVectors(e,s);const g=os.dot(Qf),m=ls.dot(Qf);if(g<=0&&m<=0)return a.copy(s);Jf.subVectors(e,u);const S=os.dot(Jf),_=ls.dot(Jf);if(S>=0&&_<=S)return a.copy(u);const v=g*_-S*m;if(v<=0&&g>=0&&S<=0&&g-S>0)return d=g/(g-S),a.copy(s).addScaledVector(os,d);jf.subVectors(e,f);const y=os.dot(jf),R=ls.dot(jf);if(R>=0&&y<=R)return a.copy(f);const N=y*m-g*R;if(N<=0&&m>=0&&R<=0)return h=m/(m-R),a.copy(s).addScaledVector(ls,h);const E=S*R-y*_;if(E<=0&&_-S>=0&&y-R>=0)return Gm.subVectors(f,u),h=(_-S)/(_-S+(y-R)),a.copy(u).addScaledVector(Gm,h);const x=1/(E+N+v);return d=N*x,h=v*x,a.copy(s).addScaledVector(os,d).addScaledVector(ls,h)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class vo{constructor(e=new ct(1/0,1/0,1/0),a=new ct(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=a}set(e,a){return this.min.copy(e),this.max.copy(a),this}setFromArray(e){this.makeEmpty();for(let a=0,s=e.length;a<s;a+=3)this.expandByPoint(Ni.fromArray(e,a));return this}setFromBufferAttribute(e){this.makeEmpty();for(let a=0,s=e.count;a<s;a++)this.expandByPoint(Ni.fromBufferAttribute(e,a));return this}setFromPoints(e){this.makeEmpty();for(let a=0,s=e.length;a<s;a++)this.expandByPoint(e[a]);return this}setFromCenterAndSize(e,a){const s=Ni.copy(a).multiplyScalar(.5);return this.min.copy(e).sub(s),this.max.copy(e).add(s),this}setFromObject(e,a=!1){return this.makeEmpty(),this.expandByObject(e,a)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,a=!1){e.updateWorldMatrix(!1,!1);const s=e.geometry;if(s!==void 0){const f=s.getAttribute("position");if(a===!0&&f!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let d=0,h=f.count;d<h;d++)e.isMesh===!0?e.getVertexPosition(d,Ni):Ni.fromBufferAttribute(f,d),Ni.applyMatrix4(e.matrixWorld),this.expandByPoint(Ni);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bl.copy(e.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Bl.copy(s.boundingBox)),Bl.applyMatrix4(e.matrixWorld),this.union(Bl)}const u=e.children;for(let f=0,d=u.length;f<d;f++)this.expandByObject(u[f],a);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,a){return a.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ni),Ni.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let a,s;return e.normal.x>0?(a=e.normal.x*this.min.x,s=e.normal.x*this.max.x):(a=e.normal.x*this.max.x,s=e.normal.x*this.min.x),e.normal.y>0?(a+=e.normal.y*this.min.y,s+=e.normal.y*this.max.y):(a+=e.normal.y*this.max.y,s+=e.normal.y*this.min.y),e.normal.z>0?(a+=e.normal.z*this.min.z,s+=e.normal.z*this.max.z):(a+=e.normal.z*this.max.z,s+=e.normal.z*this.min.z),a<=-e.constant&&s>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(So),Fl.subVectors(this.max,So),us.subVectors(e.a,So),cs.subVectors(e.b,So),fs.subVectors(e.c,So),Ba.subVectors(cs,us),Fa.subVectors(fs,cs),yr.subVectors(us,fs);let a=[0,-Ba.z,Ba.y,0,-Fa.z,Fa.y,0,-yr.z,yr.y,Ba.z,0,-Ba.x,Fa.z,0,-Fa.x,yr.z,0,-yr.x,-Ba.y,Ba.x,0,-Fa.y,Fa.x,0,-yr.y,yr.x,0];return!nd(a,us,cs,fs,Fl)||(a=[1,0,0,0,1,0,0,0,1],!nd(a,us,cs,fs,Fl))?!1:(Hl.crossVectors(Ba,Fa),a=[Hl.x,Hl.y,Hl.z],nd(a,us,cs,fs,Fl))}clampPoint(e,a){return a.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ni).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ni).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(pa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),pa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),pa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),pa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),pa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),pa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),pa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),pa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(pa),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const pa=[new ct,new ct,new ct,new ct,new ct,new ct,new ct,new ct],Ni=new ct,Bl=new vo,us=new ct,cs=new ct,fs=new ct,Ba=new ct,Fa=new ct,yr=new ct,So=new ct,Fl=new ct,Hl=new ct,Tr=new ct;function nd(o,e,a,s,u){for(let f=0,d=o.length-3;f<=d;f+=3){Tr.fromArray(o,f);const h=u.x*Math.abs(Tr.x)+u.y*Math.abs(Tr.y)+u.z*Math.abs(Tr.z),g=e.dot(Tr),m=a.dot(Tr),S=s.dot(Tr);if(Math.max(-Math.max(g,m,S),Math.min(g,m,S))>h)return!1}return!0}const dn=new ct,Gl=new De;let Kx=0;class br extends Mr{constructor(e,a,s=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kx++}),this.name="",this.array=e,this.itemSize=a,this.count=e!==void 0?e.length/a:0,this.normalized=s,this.usage=Ax,this.updateRanges=[],this.gpuType=Vi,this.version=0,this._normalizationScale=e!==void 0?Hf(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,a){this.updateRanges.push({start:e,count:a})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,a,s){e*=this.itemSize,s*=a.itemSize;for(let u=0,f=this.itemSize;u<f;u++)this.array[e+u]=a.array[s+u];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let a=0,s=this.count;a<s;a++)Gl.fromBufferAttribute(this,a),Gl.applyMatrix3(e),this.setXY(a,Gl.x,Gl.y);else if(this.itemSize===3)for(let a=0,s=this.count;a<s;a++)dn.fromBufferAttribute(this,a),dn.applyMatrix3(e),this.setXYZ(a,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let a=0,s=this.count;a<s;a++)dn.fromBufferAttribute(this,a),dn.applyMatrix4(e),this.setXYZ(a,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let a=0,s=this.count;a<s;a++)dn.fromBufferAttribute(this,a),dn.applyNormalMatrix(e),this.setXYZ(a,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let a=0,s=this.count;a<s;a++)dn.fromBufferAttribute(this,a),dn.transformDirection(e),this.setXYZ(a,dn.x,dn.y,dn.z);return this}set(e,a=0){return this.array.set(e,a),this}getComponent(e,a){let s=this.array[e*this.itemSize+a];return this.normalized&&(s=this._denormalize(s)),s}setComponent(e,a,s){return this.normalized&&(s=this._normalize(s)),this.array[e*this.itemSize+a]=s,this}getX(e){let a=this.array[e*this.itemSize];return this.normalized&&(a=this._denormalize(a)),a}setX(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize]=a,this}getY(e){let a=this.array[e*this.itemSize+1];return this.normalized&&(a=this._denormalize(a)),a}setY(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+1]=a,this}getZ(e){let a=this.array[e*this.itemSize+2];return this.normalized&&(a=this._denormalize(a)),a}setZ(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+2]=a,this}getW(e){let a=this.array[e*this.itemSize+3];return this.normalized&&(a=this._denormalize(a)),a}setW(e,a){return this.normalized&&(a=this._normalize(a)),this.array[e*this.itemSize+3]=a,this}setXY(e,a,s){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),s=this._normalize(s)),this.array[e+0]=a,this.array[e+1]=s,this}setXYZ(e,a,s,u){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),s=this._normalize(s),u=this._normalize(u)),this.array[e+0]=a,this.array[e+1]=s,this.array[e+2]=u,this}setXYZW(e,a,s,u,f){return e*=this.itemSize,this.normalized&&(a=this._normalize(a),s=this._normalize(s),u=this._normalize(u),f=this._normalize(f)),this.array[e+0]=a,this.array[e+1]=s,this.array[e+2]=u,this.array[e+3]=f,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const a=this._normalizationScale;return a!==void 0?Math.max(e/a,-1):Lx(e,this.array)}_normalize(e){const a=this._normalizationScale;return a!==void 0?Math.round(e*a):Ox(e,this.array)}}class Vm extends br{constructor(e,a,s){super(new Uint16Array(e),a,s)}}class Xm extends br{constructor(e,a,s){super(new Uint32Array(e),a,s)}}class pi extends br{constructor(e,a,s){super(new Float32Array(e),a,s)}}const Qx=new vo,xo=new ct,id=new ct;class ad{constructor(e=new ct,a=-1){this.isSphere=!0,this.center=e,this.radius=a}set(e,a){return this.center.copy(e),this.radius=a,this}setFromPoints(e,a){const s=this.center;a!==void 0?s.copy(a):Qx.setFromPoints(e).getCenter(s);let u=0;for(let f=0,d=e.length;f<d;f++)u=Math.max(u,s.distanceToSquared(e[f]));return this.radius=Math.sqrt(u),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const a=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=a*a}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,a){const s=this.center.distanceToSquared(e);return a.copy(e),s>this.radius*this.radius&&(a.sub(this.center).normalize(),a.multiplyScalar(this.radius).add(this.center)),a}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;xo.subVectors(e,this.center);const a=xo.lengthSq();if(a>this.radius*this.radius){const s=Math.sqrt(a),u=(s-this.radius)*.5;this.center.addScaledVector(xo,u/s),this.radius+=u}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(id.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(xo.copy(e.center).add(id)),this.expandByPoint(xo.copy(e.center).sub(id))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Jx=0;const mi=new ln,rd=new ni,ds=new ct,ii=new vo,Mo=new vo,Mn=new ct;class Ha extends Mr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=go(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Rx(e)?Xm:Vm)(e,1):this.index=e,this}setIndirect(e,a=0){return this.indirect=e,this.indirectOffset=a,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,a){return this.attributes[e]=a,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,a,s=0){this.groups.push({start:e,count:a,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(e,a){this.drawRange.start=e,this.drawRange.count=a}applyMatrix4(e){const a=this.attributes.position;a!==void 0&&(a.applyMatrix4(e),a.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const f=new le().getNormalMatrix(e);s.applyNormalMatrix(f),s.needsUpdate=!0}const u=this.attributes.tangent;return u!==void 0&&(u.transformDirection(e),u.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mi.makeRotationFromQuaternion(e),this.applyMatrix4(mi),this}rotateX(e){return mi.makeRotationX(e),this.applyMatrix4(mi),this}rotateY(e){return mi.makeRotationY(e),this.applyMatrix4(mi),this}rotateZ(e){return mi.makeRotationZ(e),this.applyMatrix4(mi),this}translate(e,a,s){return mi.makeTranslation(e,a,s),this.applyMatrix4(mi),this}scale(e,a,s){return mi.makeScale(e,a,s),this.applyMatrix4(mi),this}lookAt(e){return rd.lookAt(e),rd.updateMatrix(),this.applyMatrix4(rd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ds).negate(),this.translate(ds.x,ds.y,ds.z),this}setFromPoints(e){const a=this.getAttribute("position");if(a===void 0){const s=[];for(let u=0,f=e.length;u<f;u++){const d=e[u];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new pi(s,3))}else{const s=Math.min(e.length,a.count);for(let u=0;u<s;u++){const f=e[u];a.setXYZ(u,f.x,f.y,f.z||0)}e.length>a.count&&oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),a.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new vo);const e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){we("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ct(-1/0,-1/0,-1/0),new ct(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),a)for(let s=0,u=a.length;s<u;s++){const f=a[s];ii.setFromBufferAttribute(f),this.morphTargetsRelative?(Mn.addVectors(this.boundingBox.min,ii.min),this.boundingBox.expandByPoint(Mn),Mn.addVectors(this.boundingBox.max,ii.max),this.boundingBox.expandByPoint(Mn)):(this.boundingBox.expandByPoint(ii.min),this.boundingBox.expandByPoint(ii.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&we('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ad);const e=this.attributes.position,a=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){we("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ct,1/0);return}if(e){const s=this.boundingSphere.center;if(ii.setFromBufferAttribute(e),a)for(let f=0,d=a.length;f<d;f++){const h=a[f];Mo.setFromBufferAttribute(h),this.morphTargetsRelative?(Mn.addVectors(ii.min,Mo.min),ii.expandByPoint(Mn),Mn.addVectors(ii.max,Mo.max),ii.expandByPoint(Mn)):(ii.expandByPoint(Mo.min),ii.expandByPoint(Mo.max))}ii.getCenter(s);let u=0;for(let f=0,d=e.count;f<d;f++)Mn.fromBufferAttribute(e,f),u=Math.max(u,s.distanceToSquared(Mn));if(a)for(let f=0,d=a.length;f<d;f++){const h=a[f],g=this.morphTargetsRelative;for(let m=0,S=h.count;m<S;m++)Mn.fromBufferAttribute(h,m),g&&(ds.fromBufferAttribute(e,m),Mn.add(ds)),u=Math.max(u,s.distanceToSquared(Mn))}this.boundingSphere.radius=Math.sqrt(u),isNaN(this.boundingSphere.radius)&&we('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,a=this.attributes;if(e===null||a.position===void 0||a.normal===void 0||a.uv===void 0){we("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=a.position,u=a.normal,f=a.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new br(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const h=[],g=[],m=new Uint8Array(s.count);for(let J=0;J<s.count;J++)h[J]=new ct,g[J]=new ct;const S=new ct,_=new ct,v=new ct,y=new De,R=new De,N=new De,E=new ct,x=new ct;function D(J,V,Y){m[J]=m[V]=m[Y]=1,S.fromBufferAttribute(s,J),_.fromBufferAttribute(s,V),v.fromBufferAttribute(s,Y),y.fromBufferAttribute(f,J),R.fromBufferAttribute(f,V),N.fromBufferAttribute(f,Y),_.sub(S),v.sub(S),R.sub(y),N.sub(y);const rt=1/(R.x*N.y-N.x*R.y);isFinite(rt)&&(E.copy(_).multiplyScalar(N.y).addScaledVector(v,-R.y).multiplyScalar(rt),x.copy(v).multiplyScalar(R.x).addScaledVector(_,-N.x).multiplyScalar(rt),h[J].add(E),h[V].add(E),h[Y].add(E),g[J].add(x),g[V].add(x),g[Y].add(x))}let I=this.groups;I.length===0&&(I=[{start:0,count:e.count}]);for(let J=0,V=I.length;J<V;++J){const Y=I[J],rt=Y.start,ft=Y.count;for(let F=rt,j=rt+ft;F<j;F+=3)D(e.getX(F+0),e.getX(F+1),e.getX(F+2))}const U=new ct,z=new ct,O=new ct,M=new ct;function w(J){O.fromBufferAttribute(u,J),M.copy(O);const V=h[J];U.copy(V),U.sub(O.multiplyScalar(O.dot(V))).normalize(),z.crossVectors(M,V);const rt=z.dot(g[J])<0?-1:1;d.setXYZW(J,U.x,U.y,U.z,rt)}for(let J=0,V=s.count;J<V;++J)m[J]&&w(J);this._transformed=!0}computeVertexNormals(){const e=this.index,a=this.getAttribute("position");if(a!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==a.count)s=new br(new Float32Array(a.count*3),3),this.setAttribute("normal",s);else for(let v=0,y=s.count;v<y;v++)s.setXYZ(v,0,0,0);const u=new ct,f=new ct,d=new ct,h=new ct,g=new ct,m=new ct,S=new ct,_=new ct;if(e)for(let v=0,y=e.count;v<y;v+=3){const R=e.getX(v+0),N=e.getX(v+1),E=e.getX(v+2);u.fromBufferAttribute(a,R),f.fromBufferAttribute(a,N),d.fromBufferAttribute(a,E),S.subVectors(d,f),_.subVectors(u,f),S.cross(_),h.fromBufferAttribute(s,R),g.fromBufferAttribute(s,N),m.fromBufferAttribute(s,E),h.add(S),g.add(S),m.add(S),s.setXYZ(R,h.x,h.y,h.z),s.setXYZ(N,g.x,g.y,g.z),s.setXYZ(E,m.x,m.y,m.z)}else for(let v=0,y=a.count;v<y;v+=3)u.fromBufferAttribute(a,v+0),f.fromBufferAttribute(a,v+1),d.fromBufferAttribute(a,v+2),S.subVectors(d,f),_.subVectors(u,f),S.cross(_),s.setXYZ(v+0,S.x,S.y,S.z),s.setXYZ(v+1,S.x,S.y,S.z),s.setXYZ(v+2,S.x,S.y,S.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let a=0,s=e.count;a<s;a++)Mn.fromBufferAttribute(e,a),Mn.normalize(),e.setXYZ(a,Mn.x,Mn.y,Mn.z)}toNonIndexed(){function e(h,g){const m=h.array,S=h.itemSize,_=h.normalized,v=new m.constructor(g.length*S);let y=0,R=0;for(let N=0,E=g.length;N<E;N++){h.isInterleavedBufferAttribute?y=g[N]*h.data.stride+h.offset:y=g[N]*S;for(let x=0;x<S;x++)v[R++]=m[y++]}return new br(v,S,_)}if(this.index===null)return oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const a=new Ha,s=this.index.array,u=this.attributes;for(const h in u){const g=u[h],m=e(g,s);a.setAttribute(h,m)}const f=this.morphAttributes;for(const h in f){const g=[],m=f[h];for(let S=0,_=m.length;S<_;S++){const v=m[S],y=e(v,s);g.push(y)}a.morphAttributes[h]=g}a.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,g=d.length;h<g;h++){const m=d[h];a.addGroup(m.start,m.count,m.materialIndex)}return a}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const g=this.parameters;for(const m in g)g[m]!==void 0&&(e[m]=g[m]);return e}e.data={attributes:{}};const a=this.index;a!==null&&(e.data.index={type:a.array.constructor.name,array:Array.prototype.slice.call(a.array)});const s=this.attributes;for(const g in s){const m=s[g];e.data.attributes[g]=m.toJSON(e.data)}const u={};let f=!1;for(const g in this.morphAttributes){const m=this.morphAttributes[g],S=[];for(let _=0,v=m.length;_<v;_++){const y=m[_];S.push(y.toJSON(e.data))}S.length>0&&(u[g]=S,f=!0)}f&&(e.data.morphAttributes=u,e.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(e.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(e.data.boundingSphere=h.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const a={};this.name=e.name;const s=e.index;s!==null&&this.setIndex(s.clone());const u=e.attributes;for(const m in u){const S=u[m];this.setAttribute(m,S.clone(a))}const f=e.morphAttributes;for(const m in f){const S=[],_=f[m];for(let v=0,y=_.length;v<y;v++)S.push(_[v].clone(a));this.morphAttributes[m]=S}this.morphTargetsRelative=e.morphTargetsRelative;const d=e.groups;for(let m=0,S=d.length;m<S;m++){const _=d[m];this.addGroup(_.start,_.count,_.materialIndex)}const h=e.boundingBox;h!==null&&(this.boundingBox=h.clone());const g=e.boundingSphere;return g!==null&&(this.boundingSphere=g.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sd=new ct,jx=new ct,$x=new le;class Ga{constructor(e=new ct(1,0,0),a=0){this.isPlane=!0,this.normal=e,this.constant=a}set(e,a){return this.normal.copy(e),this.constant=a,this}setComponents(e,a,s,u){return this.normal.set(e,a,s),this.constant=u,this}setFromNormalAndCoplanarPoint(e,a){return this.normal.copy(e),this.constant=-a.dot(this.normal),this}setFromCoplanarPoints(e,a,s){const u=sd.subVectors(s,a).cross(jx.subVectors(e,a)).normalize();return this.setFromNormalAndCoplanarPoint(u,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,a){return a.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,a,s=!0){const u=e.delta(sd),f=this.normal.dot(u);if(f===0)return this.distanceToPoint(e.start)===0?a.copy(e.start):null;const d=-(e.start.dot(this.normal)+this.constant)/f;return s===!0&&(d<0||d>1)?null:a.copy(e.start).addScaledVector(u,d)}intersectsLine(e){const a=this.distanceToPoint(e.start),s=this.distanceToPoint(e.end);return a<0&&s>0||s<0&&a>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,a){const s=a||$x.getNormalMatrix(e),u=this.coplanarPoint(sd).applyMatrix4(e),f=this.normal.applyMatrix3(s).normalize();return this.constant=-u.dot(f),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let tM=0;class Vl extends Mr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tM++}),this.uuid=go(),this.name="",this.type="Material",this.blending=fo,this.side=Sr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=im,this.blendDst=am,this.blendEquation=Jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=ho,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=xx,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=If,this.stencilZFail=If,this.stencilZPass=If,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const a in e){const s=e[a];if(s===void 0){oe(`Material: parameter '${a}' has value of undefined.`);continue}const u=this[a];if(u===void 0){oe(`Material: '${a}' is not a property of THREE.${this.type}.`);continue}u&&u.isColor?u.set(s):u&&u.isVector2&&s&&s.isVector2||u&&u.isEuler&&s&&s.isEuler||u&&u.isVector3&&s&&s.isVector3?u.copy(s):this[a]=s}}toJSON(e){const a=e===void 0||typeof e=="string";a&&(e={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(e).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(e).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(e).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(e).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(e).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(f=>f.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function u(f){const d=[];for(const h in f){const g=f[h];delete g.metadata,d.push(g)}return d}if(a){const f=u(e.textures),d=u(e.images);f.length>0&&(s.textures=f),d.length>0&&(s.images=d)}return s}fromJSON(e,a){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(s=>new Ga().fromJSON(s))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=a[e.map]||null),e.matcap!==void 0&&(this.matcap=a[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=a[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=a[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=a[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let s=e.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new De().fromArray(s)}return e.displacementMap!==void 0&&(this.displacementMap=a[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=a[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=a[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=a[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=a[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=a[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=a[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=a[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=a[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=a[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=a[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=a[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=a[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=a[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new De().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=a[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=a[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=a[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=a[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=a[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=a[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=a[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=a[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const a=e.clippingPlanes;let s=null;if(a!==null){const u=a.length;s=new Array(u);for(let f=0;f!==u;++f)s[f]=a[f].clone()}return this.clippingPlanes=s,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const ma=new ct,od=new ct,Xl=new ct,kl=new ct;class eM{constructor(e=new ct,a=new ct(0,0,-1)){this.origin=e,this.direction=a}set(e,a){return this.origin.copy(e),this.direction.copy(a),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,a){return a.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ma)),this}closestPointToPoint(e,a){a.subVectors(e,this.origin);const s=a.dot(this.direction);return s<0?a.copy(this.origin):a.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const a=ma.subVectors(e,this.origin).dot(this.direction);return a<0?this.origin.distanceToSquared(e):(ma.copy(this.origin).addScaledVector(this.direction,a),ma.distanceToSquared(e))}distanceSqToSegment(e,a,s,u){od.copy(e).add(a).multiplyScalar(.5),Xl.copy(a).sub(e).normalize(),kl.copy(this.origin).sub(od);const f=e.distanceTo(a)*.5,d=-this.direction.dot(Xl),h=kl.dot(this.direction),g=-kl.dot(Xl),m=kl.lengthSq(),S=Math.abs(1-d*d);let _,v,y,R;if(S>0)if(_=d*g-h,v=d*h-g,R=f*S,_>=0)if(v>=-R)if(v<=R){const N=1/S;_*=N,v*=N,y=_*(_+d*v+2*h)+v*(d*_+v+2*g)+m}else v=f,_=Math.max(0,-(d*v+h)),y=-_*_+v*(v+2*g)+m;else v=-f,_=Math.max(0,-(d*v+h)),y=-_*_+v*(v+2*g)+m;else v<=-R?(_=Math.max(0,-(-d*f+h)),v=_>0?-f:Math.min(Math.max(-f,-g),f),y=-_*_+v*(v+2*g)+m):v<=R?(_=0,v=Math.min(Math.max(-f,-g),f),y=v*(v+2*g)+m):(_=Math.max(0,-(d*f+h)),v=_>0?f:Math.min(Math.max(-f,-g),f),y=-_*_+v*(v+2*g)+m);else v=d>0?-f:f,_=Math.max(0,-(d*v+h)),y=-_*_+v*(v+2*g)+m;return s&&s.copy(this.origin).addScaledVector(this.direction,_),u&&u.copy(od).addScaledVector(Xl,v),y}intersectSphere(e,a){if(e.radius<0)return null;ma.subVectors(e.center,this.origin);const s=ma.dot(this.direction),u=ma.dot(ma)-s*s,f=e.radius*e.radius;if(u>f)return null;const d=Math.sqrt(f-u),h=s-d,g=s+d;return g<0?null:h<0?this.at(g,a):this.at(h,a)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const a=e.normal.dot(this.direction);if(a===0)return e.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(e.normal)+e.constant)/a;return s>=0?s:null}intersectPlane(e,a){const s=this.distanceToPlane(e);return s===null?null:this.at(s,a)}intersectsPlane(e){const a=e.distanceToPoint(this.origin);return a===0||e.normal.dot(this.direction)*a<0}intersectBox(e,a){let s,u,f,d,h,g;const m=1/this.direction.x,S=1/this.direction.y,_=1/this.direction.z,v=this.origin;return m>=0?(s=(e.min.x-v.x)*m,u=(e.max.x-v.x)*m):(s=(e.max.x-v.x)*m,u=(e.min.x-v.x)*m),S>=0?(f=(e.min.y-v.y)*S,d=(e.max.y-v.y)*S):(f=(e.max.y-v.y)*S,d=(e.min.y-v.y)*S),s>d||f>u||((f>s||isNaN(s))&&(s=f),(d<u||isNaN(u))&&(u=d),_>=0?(h=(e.min.z-v.z)*_,g=(e.max.z-v.z)*_):(h=(e.max.z-v.z)*_,g=(e.min.z-v.z)*_),s>g||h>u)||((h>s||s!==s)&&(s=h),(g<u||u!==u)&&(u=g),u<0)?null:this.at(s>=0?s:u,a)}intersectsBox(e){return this.intersectBox(e,ma)!==null}intersectTriangle(e,a,s,u,f){const d=this.origin,h=this.direction,g=h.x,m=h.y,S=h.z,_=e.x-d.x,v=e.y-d.y,y=e.z-d.z,R=a.x-d.x,N=a.y-d.y,E=a.z-d.z,x=s.x-d.x,D=s.y-d.y,I=s.z-d.z,U=Math.abs(g),z=Math.abs(m),O=Math.abs(S);let M,w,J,V,Y,rt,ft,F,j,X,k,lt;if(U>=z&&U>=O?(J=g,rt=_,j=R,lt=x,g>=0?(M=m,w=S,V=v,Y=y,ft=N,F=E,X=D,k=I):(M=S,w=m,V=y,Y=v,ft=E,F=N,X=I,k=D)):z>=O?(J=m,rt=v,j=N,lt=D,m>=0?(M=S,w=g,V=y,Y=_,ft=E,F=R,X=I,k=x):(M=g,w=S,V=_,Y=y,ft=R,F=E,X=x,k=I)):(J=S,rt=y,j=E,lt=I,S>=0?(M=g,w=m,V=_,Y=v,ft=R,F=N,X=x,k=D):(M=m,w=g,V=v,Y=_,ft=N,F=R,X=D,k=x)),J===0)return null;const nt=M/J,ut=w/J,xt=1/J,Vt=V-nt*rt,jt=Y-ut*rt,C=ft-nt*j,Q=F-ut*j,St=X-nt*lt,Et=k-ut*lt,yt=St*Q-Et*C,Ft=Vt*Et-jt*St,te=C*jt-Q*Vt;if(u){if(yt<0||Ft<0||te<0)return null}else if((yt<0||Ft<0||te<0)&&(yt>0||Ft>0||te>0))return null;const Mt=yt+Ft+te;if(Mt===0)return null;const Ht=xt*(yt*rt+Ft*j+te*lt);return(Mt>0?Ht<0:Ht>0)?null:this.at(Ht/Mt,f)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ld extends Vl{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Er,this.combine=rm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const km=new ln,Ar=new eM,Wl=new ad,Wm=new ct,ql=new ct,Yl=new ct,Zl=new ct,ud=new ct,Kl=new ct,qm=new ct,Ql=new ct;class qi extends ni{constructor(e=new Ha,a=new ld){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=a,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,a){return super.copy(e,a),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const a=this.geometry.morphAttributes,s=Object.keys(a);if(s.length>0){const u=a[s[0]];if(u!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let f=0,d=u.length;f<d;f++){const h=u[f].name||String(f);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=f}}}}getVertexPosition(e,a){const s=this.geometry,u=s.attributes.position,f=s.morphAttributes.position,d=s.morphTargetsRelative;a.fromBufferAttribute(u,e);const h=this.morphTargetInfluences;if(f&&h){Kl.set(0,0,0);for(let g=0,m=f.length;g<m;g++){const S=h[g],_=f[g];S!==0&&(ud.fromBufferAttribute(_,e),d?Kl.addScaledVector(ud,S):Kl.addScaledVector(ud.sub(a),S))}a.add(Kl)}return a}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,a){const s=this.geometry,u=this.material,f=this.matrixWorld;u!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),Wl.copy(s.boundingSphere),Wl.applyMatrix4(f),Ar.copy(e.ray).recast(e.near),!(Wl.containsPoint(Ar.origin)===!1&&(Ar.intersectSphere(Wl,Wm)===null||Ar.origin.distanceToSquared(Wm)>(e.far-e.near)**2))&&(km.copy(f).invert(),Ar.copy(e.ray).applyMatrix4(km),!(s.boundingBox!==null&&Ar.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(e,a,Ar)))}_computeIntersections(e,a,s){let u;const f=this.geometry,d=this.material,h=f.index,g=f.attributes.position,m=f.attributes.uv,S=f.attributes.uv1,_=f.attributes.normal,v=f.groups,y=f.drawRange;if(h!==null)if(Array.isArray(d))for(let R=0,N=v.length;R<N;R++){const E=v[R],x=d[E.materialIndex],D=Math.max(E.start,y.start),I=Math.min(h.count,Math.min(E.start+E.count,y.start+y.count));for(let U=D,z=I;U<z;U+=3){const O=h.getX(U),M=h.getX(U+1),w=h.getX(U+2);u=Jl(this,x,e,s,m,S,_,O,M,w),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=E.materialIndex,a.push(u))}}else{const R=Math.max(0,y.start),N=Math.min(h.count,y.start+y.count);for(let E=R,x=N;E<x;E+=3){const D=h.getX(E),I=h.getX(E+1),U=h.getX(E+2);u=Jl(this,d,e,s,m,S,_,D,I,U),u&&(u.faceIndex=Math.floor(E/3),a.push(u))}}else if(g!==void 0)if(Array.isArray(d))for(let R=0,N=v.length;R<N;R++){const E=v[R],x=d[E.materialIndex],D=Math.max(E.start,y.start),I=Math.min(g.count,Math.min(E.start+E.count,y.start+y.count));for(let U=D,z=I;U<z;U+=3){const O=U,M=U+1,w=U+2;u=Jl(this,x,e,s,m,S,_,O,M,w),u&&(u.faceIndex=Math.floor(U/3),u.face.materialIndex=E.materialIndex,a.push(u))}}else{const R=Math.max(0,y.start),N=Math.min(g.count,y.start+y.count);for(let E=R,x=N;E<x;E+=3){const D=E,I=E+1,U=E+2;u=Jl(this,d,e,s,m,S,_,D,I,U),u&&(u.faceIndex=Math.floor(E/3),a.push(u))}}}}function nM(o,e,a,s,u,f,d,h){let g;if(e.side===Hn?g=s.intersectTriangle(d,f,u,!0,h):g=s.intersectTriangle(u,f,d,e.side===Sr,h),g===null)return null;Ql.copy(h),Ql.applyMatrix4(o.matrixWorld);const m=a.ray.origin.distanceTo(Ql);return m<a.near||m>a.far?null:{distance:m,point:Ql.clone(),object:o}}function Jl(o,e,a,s,u,f,d,h,g,m){o.getVertexPosition(h,ql),o.getVertexPosition(g,Yl),o.getVertexPosition(m,Zl);const S=nM(o,e,a,s,ql,Yl,Zl,qm);if(S){const _=new ct;Di.getBarycoord(qm,ql,Yl,Zl,_),u&&(S.uv=Di.getInterpolatedAttribute(u,h,g,m,_,new De)),f&&(S.uv1=Di.getInterpolatedAttribute(f,h,g,m,_,new De)),d&&(S.normal=Di.getInterpolatedAttribute(d,h,g,m,_,new ct),S.normal.dot(s.direction)>0&&S.normal.multiplyScalar(-1));const v={a:h,b:g,c:m,normal:new ct,materialIndex:0};Di.getNormal(ql,Yl,Zl,v.normal),S.face=v,S.barycoord=_}return S}class iM extends Gn{constructor(e=null,a=1,s=1,u,f,d,h,g,m=Rn,S=Rn,_,v){super(null,d,h,g,m,S,u,f,_,v),this.isDataTexture=!0,this.image={data:e,width:a,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Rr=new ad,aM=new De(.5,.5),jl=new ct;class $l{constructor(e=new Ga,a=new Ga,s=new Ga,u=new Ga,f=new Ga,d=new Ga){this.planes=[e,a,s,u,f,d]}set(e,a,s,u,f,d){const h=this.planes;return h[0].copy(e),h[1].copy(a),h[2].copy(s),h[3].copy(u),h[4].copy(f),h[5].copy(d),this}copy(e){const a=this.planes;for(let s=0;s<6;s++)a[s].copy(e.planes[s]);return this}setFromProjectionMatrix(e,a=Ri,s=!1){const u=this.planes,f=e.elements,d=f[0],h=f[1],g=f[2],m=f[3],S=f[4],_=f[5],v=f[6],y=f[7],R=f[8],N=f[9],E=f[10],x=f[11],D=f[12],I=f[13],U=f[14],z=f[15];if(u[0].setComponents(m-d,y-S,x-R,z-D).normalize(),u[1].setComponents(m+d,y+S,x+R,z+D).normalize(),u[2].setComponents(m+h,y+_,x+N,z+I).normalize(),u[3].setComponents(m-h,y-_,x-N,z-I).normalize(),s)u[4].setComponents(g,v,E,U).normalize(),u[5].setComponents(m-g,y-v,x-E,z-U).normalize();else if(u[4].setComponents(m-g,y-v,x-E,z-U).normalize(),a===Ri)u[5].setComponents(m+g,y+v,x+E,z+U).normalize();else if(a===Ul)u[5].setComponents(g,v,E,U).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+a);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Rr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const a=e.geometry;a.boundingSphere===null&&a.computeBoundingSphere(),Rr.copy(a.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Rr)}intersectsSprite(e){Rr.center.set(0,0,0);const a=aM.distanceTo(e.center);return Rr.radius=.7071067811865476+a,Rr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Rr)}intersectsSphere(e){const a=this.planes,s=e.center,u=-e.radius;for(let f=0;f<6;f++)if(a[f].distanceToPoint(s)<u)return!1;return!0}intersectsBox(e){const a=this.planes;for(let s=0;s<6;s++){const u=a[s];if(jl.x=u.normal.x>0?e.max.x:e.min.x,jl.y=u.normal.y>0?e.max.y:e.min.y,jl.z=u.normal.z>0?e.max.z:e.min.z,u.distanceToPoint(jl)<0)return!1}return!0}containsPoint(e){const a=this.planes;for(let s=0;s<6;s++)if(a[s].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const Ym=new ln;class cd{constructor(){this.coordinateSystem=Ri,this._frustums=[],this._count=0}setFromArrayCamera(e){const a=e.cameras,s=this._frustums;for(let u=0;u<a.length;u++){const f=a[u];Ym.multiplyMatrices(f.projectionMatrix,f.matrixWorldInverse),s[u]===void 0&&(s[u]=new $l),s[u].setFromProjectionMatrix(Ym,f.coordinateSystem,f.reversedDepth)}return this._count=a.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const a=this._frustums;for(let s=0;s<this._count;s++)if(a[s].intersectsObject(e))return!0;return!1}intersectsSprite(e){const a=this._frustums;for(let s=0;s<this._count;s++)if(a[s].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const a=this._frustums;for(let s=0;s<this._count;s++)if(a[s].intersectsSphere(e))return!0;return!1}intersectsBox(e){const a=this._frustums;for(let s=0;s<this._count;s++)if(a[s].intersectsBox(e))return!0;return!1}containsPoint(e){const a=this._frustums;for(let s=0;s<this._count;s++)if(a[s].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const a=this._frustums,s=e._frustums;for(let u=0;u<e._count;u++)a[u]===void 0&&(a[u]=new $l),a[u].copy(s[u]);return this._count=e._count,this}clone(){return new cd().copy(this)}}class Zm extends Gn{constructor(e=[],a=jr,s,u,f,d,h,g,m,S){super(e,a,s,u,f,d,h,g,m,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hs extends Gn{constructor(e,a,s=Gi,u,f,d,h=Rn,g=Rn,m,S=La,_=1){if(S!==La&&S!==Oa)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const v={width:e,height:a,depth:_};super(v,u,f,d,h,g,S,s,m),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xf(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const a=super.toJSON(e);return a.compareFunction=this.compareFunction,a}}class Km extends hs{constructor(e,a=Gi,s=jr,u,f,d=Rn,h=Rn,g,m=La){const S={width:e,height:e,depth:1},_=[S,S,S,S,S,S];super(e,e,a,s,u,f,d,h,g,m),this.image=_,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Qm extends Gn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Eo extends Ha{constructor(e=1,a=1,s=1,u=1,f=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:a,depth:s,widthSegments:u,heightSegments:f,depthSegments:d};const h=this;u=Math.floor(u),f=Math.floor(f),d=Math.floor(d);const g=[],m=[],S=[],_=[];let v=0,y=0;R("z","y","x",-1,-1,s,a,e,d,f,0),R("z","y","x",1,-1,s,a,-e,d,f,1),R("x","z","y",1,1,e,s,a,u,d,2),R("x","z","y",1,-1,e,s,-a,u,d,3),R("x","y","z",1,-1,e,a,s,u,f,4),R("x","y","z",-1,-1,e,a,-s,u,f,5),this.setIndex(g),this.setAttribute("position",new pi(m,3)),this.setAttribute("normal",new pi(S,3)),this.setAttribute("uv",new pi(_,2));function R(N,E,x,D,I,U,z,O,M,w,J){const V=U/M,Y=z/w,rt=U/2,ft=z/2,F=O/2,j=M+1,X=w+1;let k=0,lt=0;const nt=new ct;for(let ut=0;ut<X;ut++){const xt=ut*Y-ft;for(let Vt=0;Vt<j;Vt++){const jt=Vt*V-rt;nt[N]=jt*D,nt[E]=xt*I,nt[x]=F,m.push(nt.x,nt.y,nt.z),nt[N]=0,nt[E]=0,nt[x]=O>0?1:-1,S.push(nt.x,nt.y,nt.z),_.push(Vt/M),_.push(1-ut/w),k+=1}}for(let ut=0;ut<w;ut++)for(let xt=0;xt<M;xt++){const Vt=v+xt+j*ut,jt=v+xt+j*(ut+1),C=v+(xt+1)+j*(ut+1),Q=v+(xt+1)+j*ut;g.push(Vt,jt,Q),g.push(jt,C,Q),lt+=6}h.addGroup(y,lt,J),y+=lt,v+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Eo(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class tu extends Ha{constructor(e=1,a=1,s=1,u=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:a,widthSegments:s,heightSegments:u};const f=e/2,d=a/2,h=Math.floor(s),g=Math.floor(u),m=h+1,S=g+1,_=e/h,v=a/g,y=[],R=[],N=[],E=[];for(let x=0;x<S;x++){const D=x*v-d;for(let I=0;I<m;I++){const U=I*_-f;R.push(U,-D,0),N.push(0,0,1),E.push(I/h),E.push(1-x/g)}}for(let x=0;x<g;x++)for(let D=0;D<h;D++){const I=D+m*x,U=D+m*(x+1),z=D+1+m*(x+1),O=D+1+m*x;y.push(I,U,O),y.push(U,z,O)}this.setIndex(y),this.setAttribute("position",new pi(R,3)),this.setAttribute("normal",new pi(N,3)),this.setAttribute("uv",new pi(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tu(e.width,e.height,e.widthSegments,e.heightSegments)}}class yo extends Ha{constructor(e=1,a=32,s=16,u=0,f=Math.PI*2,d=0,h=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:a,heightSegments:s,phiStart:u,phiLength:f,thetaStart:d,thetaLength:h},a=Math.max(3,Math.floor(a)),s=Math.max(2,Math.floor(s));const g=Math.min(d+h,Math.PI);let m=0;const S=[],_=new ct,v=new ct,y=[],R=[],N=[],E=[];for(let x=0;x<=s;x++){const D=[],I=x/s,U=d+I*h,z=e*Math.cos(U),O=Math.sqrt(e*e-z*z);let M=0;x===0&&d===0?M=.5/a:x===s&&g===Math.PI&&(M=-.5/a);for(let w=0;w<=a;w++){const J=w/a,V=u+J*f;_.x=-O*Math.cos(V),_.y=z,_.z=O*Math.sin(V),R.push(_.x,_.y,_.z),v.copy(_).normalize(),N.push(v.x,v.y,v.z),E.push(J+M,1-I),D.push(m++)}S.push(D)}for(let x=0;x<s;x++)for(let D=0;D<a;D++){const I=S[x][D+1],U=S[x][D],z=S[x+1][D],O=S[x+1][D+1];(x!==0||d>0)&&y.push(I,U,O),(x!==s-1||g<Math.PI)&&y.push(U,z,O)}this.setIndex(y),this.setAttribute("position",new pi(R,3)),this.setAttribute("normal",new pi(N,3)),this.setAttribute("uv",new pi(E,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yo(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function ps(o){const e={};for(const a in o){e[a]={};for(const s in o[a]){const u=o[a][s];if(Jm(u))u.isRenderTargetTexture?(oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[a][s]=null):e[a][s]=u.clone();else if(Array.isArray(u))if(Jm(u[0])){const f=[];for(let d=0,h=u.length;d<h;d++)f[d]=u[d].clone();e[a][s]=f}else e[a][s]=u.slice();else e[a][s]=u}}return e}function Vn(o){const e={};for(let a=0;a<o.length;a++){const s=ps(o[a]);for(const u in s)e[u]=s[u]}return e}function Jm(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function rM(o){const e=[];for(let a=0;a<o.length;a++)e.push(o[a].clone());return e}function jm(o){const e=o.getRenderTarget();return e===null?o.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Te.workingColorSpace}const sM={clone:ps,merge:Vn};var oM=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lM=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Va extends Vl{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=oM,this.fragmentShader=lM,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=rM(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const a=super.toJSON(e);a.glslVersion=this.glslVersion,a.uniforms={};for(const u in this.uniforms){const d=this.uniforms[u].value;d&&d.isTexture?a.uniforms[u]={type:"t",value:d.toJSON(e).uuid}:d&&d.isColor?a.uniforms[u]={type:"c",value:d.getHex()}:d&&d.isVector2?a.uniforms[u]={type:"v2",value:d.toArray()}:d&&d.isVector3?a.uniforms[u]={type:"v3",value:d.toArray()}:d&&d.isVector4?a.uniforms[u]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?a.uniforms[u]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?a.uniforms[u]={type:"m4",value:d.toArray()}:a.uniforms[u]={value:d}}Object.keys(this.defines).length>0&&(a.defines=this.defines),a.vertexShader=this.vertexShader,a.fragmentShader=this.fragmentShader,a.lights=this.lights,a.clipping=this.clipping;const s={};for(const u in this.extensions)this.extensions[u]===!0&&(s[u]=!0);return Object.keys(s).length>0&&(a.extensions=s),a}fromJSON(e,a){if(super.fromJSON(e,a),e.uniforms!==void 0)for(const s in e.uniforms){const u=e.uniforms[s];switch(this.uniforms[s]={},u.type){case"t":this.uniforms[s].value=a[u.value]||null;break;case"c":this.uniforms[s].value=new Oe().setHex(u.value);break;case"v2":this.uniforms[s].value=new De().fromArray(u.value);break;case"v3":this.uniforms[s].value=new ct().fromArray(u.value);break;case"v4":this.uniforms[s].value=new an().fromArray(u.value);break;case"m3":this.uniforms[s].value=new le().fromArray(u.value);break;case"m4":this.uniforms[s].value=new ln().fromArray(u.value);break;default:this.uniforms[s].value=u.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const s in e.extensions)this.extensions[s]=e.extensions[s];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class uM extends Va{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class cM extends Vl{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vx,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class fM extends Vl{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const eu=new ct,nu=new ts,Yi=new ct;class $m extends ni{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ln,this.projectionMatrix=new ln,this.projectionMatrixInverse=new ln,this.coordinateSystem=Ri,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,a){return super.copy(e,a),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(eu,nu,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eu,nu,Yi.set(1,1,1)).invert()}updateWorldMatrix(e,a,s=!1){super.updateWorldMatrix(e,a,s),this.matrixWorld.decompose(eu,nu,Yi),Yi.x===1&&Yi.y===1&&Yi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(eu,nu,Yi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Xa=new ct,tg=new De,eg=new De;class Ui extends $m{constructor(e=50,a=1,s=.1,u=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=s,this.far=u,this.focus=10,this.aspect=a,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const a=.5*this.getFilmHeight()/e;this.fov=Bf*2*Math.atan(a),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bf*2*Math.atan(Math.tan(zf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,a,s){Xa.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),a.set(Xa.x,Xa.y).multiplyScalar(-e/Xa.z),Xa.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Xa.x,Xa.y).multiplyScalar(-e/Xa.z)}getViewSize(e,a){return this.getViewBounds(e,tg,eg),a.subVectors(eg,tg)}setViewOffset(e,a,s,u,f,d){this.aspect=e/a,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let a=e*Math.tan(zf*.5*this.fov)/this.zoom,s=2*a,u=this.aspect*s,f=-.5*u;const d=this.view;if(this.view!==null&&this.view.enabled){const g=d.fullWidth,m=d.fullHeight;f+=d.offsetX*u/g,a-=d.offsetY*s/m,u*=d.width/g,s*=d.height/m}const h=this.filmOffset;h!==0&&(f+=e*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(f,f+u,a,a-s,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const a=super.toJSON(e);return a.object.fov=this.fov,a.object.zoom=this.zoom,a.object.near=this.near,a.object.far=this.far,a.object.focus=this.focus,a.object.aspect=this.aspect,this.view!==null&&(a.object.view=Object.assign({},this.view)),a.object.filmGauge=this.filmGauge,a.object.filmOffset=this.filmOffset,a}}class dM extends $m{constructor(e=-1,a=1,s=1,u=-1,f=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=a,this.top=s,this.bottom=u,this.near=f,this.far=d,this.updateProjectionMatrix()}copy(e,a){return super.copy(e,a),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,a,s,u,f,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=a,this.view.offsetX=s,this.view.offsetY=u,this.view.width=f,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),a=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,u=(this.top+this.bottom)/2;let f=s-e,d=s+e,h=u+a,g=u-a;if(this.view!==null&&this.view.enabled){const m=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;f+=m*this.view.offsetX,d=f+m*this.view.width,h-=S*this.view.offsetY,g=h-S*this.view.height}this.projectionMatrix.makeOrthographic(f,d,h,g,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const a=super.toJSON(e);return a.object.zoom=this.zoom,a.object.left=this.left,a.object.right=this.right,a.object.top=this.top,a.object.bottom=this.bottom,a.object.near=this.near,a.object.far=this.far,this.view!==null&&(a.object.view=Object.assign({},this.view)),a}}const ms=-90,gs=1;class fd extends ni{constructor(e,a,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const u=new Ui(ms,gs,e,a);u.layers=this.layers,this.add(u);const f=new Ui(ms,gs,e,a);f.layers=this.layers,this.add(f);const d=new Ui(ms,gs,e,a);d.layers=this.layers,this.add(d);const h=new Ui(ms,gs,e,a);h.layers=this.layers,this.add(h);const g=new Ui(ms,gs,e,a);g.layers=this.layers,this.add(g);const m=new Ui(ms,gs,e,a);m.layers=this.layers,this.add(m)}updateCoordinateSystem(){const e=this.coordinateSystem,a=this.children.concat(),[s,u,f,d,h,g]=a;for(const m of a)this.remove(m);if(e===Ri)s.up.set(0,1,0),s.lookAt(1,0,0),u.up.set(0,1,0),u.lookAt(-1,0,0),f.up.set(0,0,-1),f.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),g.up.set(0,1,0),g.lookAt(0,0,-1);else if(e===Ul)s.up.set(0,-1,0),s.lookAt(-1,0,0),u.up.set(0,-1,0),u.lookAt(1,0,0),f.up.set(0,0,1),f.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),g.up.set(0,-1,0),g.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const m of a)this.add(m),m.updateMatrixWorld()}update(e,a){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:u}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[f,d,h,g,m,S]=this.children,_=e.getRenderTarget(),v=e.getActiveCubeFace(),y=e.getActiveMipmapLevel(),R=e.xr.enabled;e.xr.enabled=!1;const N=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let E=!1;e.isWebGLRenderer===!0?E=e.state.buffers.depth.getReversed():E=e.reversedDepthBuffer,e.setRenderTarget(s,0,u),E&&e.autoClear===!1&&e.clearDepth(),e.render(a,f),e.setRenderTarget(s,1,u),E&&e.autoClear===!1&&e.clearDepth(),e.render(a,d),e.setRenderTarget(s,2,u),E&&e.autoClear===!1&&e.clearDepth(),e.render(a,h),e.setRenderTarget(s,3,u),E&&e.autoClear===!1&&e.clearDepth(),e.render(a,g),e.setRenderTarget(s,4,u),E&&e.autoClear===!1&&e.clearDepth(),e.render(a,m),s.texture.mipmapsAutoUpdate=N,e.setRenderTarget(s,5,u),E&&e.autoClear===!1&&e.clearDepth(),e.render(a,S),e.setRenderTarget(_,v,y),e.xr.enabled=R,s.texture.needsPMREMUpdate=!0}}class hM extends Ui{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}function ng(o,e,a,s){const u=pM(s);switch(a){case _m:return o*e;case Sm:return o*e/u.components*u.byteLength;case nf:return o*e/u.components*u.byteLength;case xr:return o*e*2/u.components*u.byteLength;case af:return o*e*2/u.components*u.byteLength;case vm:return o*e*3/u.components*u.byteLength;case ki:return o*e*4/u.components*u.byteLength;case rf:return o*e*4/u.components*u.byteLength;case Tl:case bl:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case Al:case Rl:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case of:case uf:return Math.max(o,16)*Math.max(e,8)/4;case sf:case lf:return Math.max(o,8)*Math.max(e,8)/2;case cf:case ff:case hf:case pf:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*8;case df:case Cl:case mf:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case gf:return Math.floor((o+3)/4)*Math.floor((e+3)/4)*16;case _f:return Math.floor((o+4)/5)*Math.floor((e+3)/4)*16;case vf:return Math.floor((o+4)/5)*Math.floor((e+4)/5)*16;case Sf:return Math.floor((o+5)/6)*Math.floor((e+4)/5)*16;case xf:return Math.floor((o+5)/6)*Math.floor((e+5)/6)*16;case Mf:return Math.floor((o+7)/8)*Math.floor((e+4)/5)*16;case Ef:return Math.floor((o+7)/8)*Math.floor((e+5)/6)*16;case yf:return Math.floor((o+7)/8)*Math.floor((e+7)/8)*16;case Tf:return Math.floor((o+9)/10)*Math.floor((e+4)/5)*16;case bf:return Math.floor((o+9)/10)*Math.floor((e+5)/6)*16;case Af:return Math.floor((o+9)/10)*Math.floor((e+7)/8)*16;case Rf:return Math.floor((o+9)/10)*Math.floor((e+9)/10)*16;case Cf:return Math.floor((o+11)/12)*Math.floor((e+9)/10)*16;case wf:return Math.floor((o+11)/12)*Math.floor((e+11)/12)*16;case Df:case Nf:case Uf:return Math.ceil(o/4)*Math.ceil(e/4)*16;case Lf:case Of:return Math.ceil(o/4)*Math.ceil(e/4)*8;case wl:case Pf:return Math.ceil(o/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${a} format.`)}function pM(o){switch(o){case hi:case hm:return{byteLength:1,components:1};case mo:case pm:case Xi:return{byteLength:2,components:1};case tf:case ef:return{byteLength:2,components:4};case Gi:case $c:case Vi:return{byteLength:4,components:1};case mm:case gm:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fc}})),typeof window<"u"&&(window.__THREE__?oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fc);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function ig(){let o=null,e=!1,a=null,s=null;function u(f,d){s=o.requestAnimationFrame(u),a(f,d)}return{start:function(){e!==!0&&a!==null&&o!==null&&(s=o.requestAnimationFrame(u),e=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),e=!1},setAnimationLoop:function(f){a=f},setContext:function(f){o=f}}}function mM(o){const e=new WeakMap;function a(h,g){const m=h.array,S=h.usage,_=m.byteLength,v=o.createBuffer();o.bindBuffer(g,v),o.bufferData(g,m,S),h.onUploadCallback();let y;if(m instanceof Float32Array)y=o.FLOAT;else if(typeof Float16Array<"u"&&m instanceof Float16Array)y=o.HALF_FLOAT;else if(m instanceof Uint16Array)h.isFloat16BufferAttribute?y=o.HALF_FLOAT:y=o.UNSIGNED_SHORT;else if(m instanceof Int16Array)y=o.SHORT;else if(m instanceof Uint32Array)y=o.UNSIGNED_INT;else if(m instanceof Int32Array)y=o.INT;else if(m instanceof Int8Array)y=o.BYTE;else if(m instanceof Uint8Array)y=o.UNSIGNED_BYTE;else if(m instanceof Uint8ClampedArray)y=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+m);return{buffer:v,type:y,bytesPerElement:m.BYTES_PER_ELEMENT,version:h.version,size:_}}function s(h,g,m){const S=g.array,_=g.updateRanges;if(o.bindBuffer(m,h),_.length===0)o.bufferSubData(m,0,S);else{_.sort((y,R)=>y.start-R.start);let v=0;for(let y=1;y<_.length;y++){const R=_[v],N=_[y];N.start<=R.start+R.count+1?R.count=Math.max(R.count,N.start+N.count-R.start):(++v,_[v]=N)}_.length=v+1;for(let y=0,R=_.length;y<R;y++){const N=_[y];o.bufferSubData(m,N.start*S.BYTES_PER_ELEMENT,S,N.start,N.count)}g.clearUpdateRanges()}g.onUploadCallback()}function u(h){return h.isInterleavedBufferAttribute&&(h=h.data),e.get(h)}function f(h){h.isInterleavedBufferAttribute&&(h=h.data);const g=e.get(h);g&&(o.deleteBuffer(g.buffer),e.delete(h))}function d(h,g){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const S=e.get(h);(!S||S.version<h.version)&&e.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const m=e.get(h);if(m===void 0)e.set(h,a(h,g));else if(m.version<h.version){if(m.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(m.buffer,h,g),m.version=h.version}}return{get:u,remove:f,update:d}}var gM=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_M=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,vM=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,SM=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,xM=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,MM=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,EM=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,yM=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,TM=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,bM=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,AM=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,RM=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,CM=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,wM=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,DM=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,NM=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,UM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,LM=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,OM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,PM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,IM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,zM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,BM=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,FM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,HM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,GM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,VM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,XM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,WM="gl_FragColor = linearToOutputTexel( gl_FragColor );",qM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,YM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,ZM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,KM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,QM=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,JM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,jM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,$M=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tE=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,eE=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nE=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,iE=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,aE=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rE=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sE=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,oE=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,lE=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,uE=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,cE=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fE=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dE=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,hE=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,pE=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,mE=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,gE=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_E=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,vE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,SE=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xE=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ME=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,EE=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,yE=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,TE=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,bE=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,AE=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,RE=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,CE=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,wE=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,DE=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NE=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,UE=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,LE=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,OE=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,PE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,IE=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zE=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,BE=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,FE=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,HE=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,GE=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,VE=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,XE=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,kE=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,WE=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qE=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,YE=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ZE=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,KE=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,QE=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,JE=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,jE=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,$E=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ty=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,ey=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ny=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,iy=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ay=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ry=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,sy=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oy=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ly=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,uy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,fy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,dy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,hy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,py=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pe={alphahash_fragment:gM,alphahash_pars_fragment:_M,alphamap_fragment:vM,alphamap_pars_fragment:SM,alphatest_fragment:xM,alphatest_pars_fragment:MM,aomap_fragment:EM,aomap_pars_fragment:yM,batching_pars_vertex:TM,batching_vertex:bM,begin_vertex:AM,beginnormal_vertex:RM,bsdfs:CM,iridescence_fragment:wM,bumpmap_pars_fragment:DM,clipping_planes_fragment:NM,clipping_planes_pars_fragment:UM,clipping_planes_pars_vertex:LM,clipping_planes_vertex:OM,color_fragment:PM,color_pars_fragment:IM,color_pars_vertex:zM,color_vertex:BM,common:FM,defaultnormal_vertex:HM,displacementmap_pars_vertex:GM,displacementmap_vertex:VM,emissivemap_fragment:XM,emissivemap_pars_fragment:kM,colorspace_fragment:WM,colorspace_pars_fragment:qM,envmap_fragment:YM,envmap_common_pars_fragment:ZM,envmap_pars_fragment:KM,envmap_pars_vertex:QM,envmap_physical_pars_fragment:oE,envmap_vertex:JM,fog_vertex:jM,fog_pars_vertex:$M,fog_fragment:tE,fog_pars_fragment:eE,gradientmap_pars_fragment:nE,lightmap_pars_fragment:iE,lights_lambert_fragment:aE,lights_lambert_pars_fragment:rE,lights_pars_begin:sE,lights_toon_fragment:lE,lights_toon_pars_fragment:uE,lights_phong_fragment:cE,lights_phong_pars_fragment:fE,lights_physical_fragment:dE,lights_physical_pars_fragment:hE,lights_fragment_begin:pE,lights_fragment_maps:mE,lights_fragment_end:gE,lightprobes_pars_fragment:_E,logdepthbuf_fragment:vE,logdepthbuf_pars_fragment:SE,logdepthbuf_pars_vertex:xE,logdepthbuf_vertex:ME,map_fragment:EE,map_pars_fragment:yE,map_particle_fragment:TE,map_particle_pars_fragment:bE,metalnessmap_fragment:AE,metalnessmap_pars_fragment:RE,morphinstance_vertex:CE,morphcolor_vertex:wE,morphnormal_vertex:DE,morphtarget_pars_vertex:NE,morphtarget_vertex:UE,normal_fragment_begin:LE,normal_fragment_maps:OE,normal_pars_fragment:PE,normal_pars_vertex:IE,normal_vertex:zE,normalmap_pars_fragment:BE,clearcoat_normal_fragment_begin:FE,clearcoat_normal_fragment_maps:HE,clearcoat_pars_fragment:GE,iridescence_pars_fragment:VE,opaque_fragment:XE,packing:kE,premultiplied_alpha_fragment:WE,project_vertex:qE,dithering_fragment:YE,dithering_pars_fragment:ZE,roughnessmap_fragment:KE,roughnessmap_pars_fragment:QE,shadowmap_pars_fragment:JE,shadowmap_pars_vertex:jE,shadowmap_vertex:$E,shadowmask_pars_fragment:ty,skinbase_vertex:ey,skinning_pars_vertex:ny,skinning_vertex:iy,skinnormal_vertex:ay,specularmap_fragment:ry,specularmap_pars_fragment:sy,tonemapping_fragment:oy,tonemapping_pars_fragment:ly,transmission_fragment:uy,transmission_pars_fragment:cy,uv_pars_fragment:fy,uv_pars_vertex:dy,uv_vertex:hy,worldpos_vertex:py,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Gt={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new De(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new De(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},Zi={basic:{uniforms:Vn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Vn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Vn([Gt.common,Gt.specularmap,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,Gt.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Vn([Gt.common,Gt.envmap,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.roughnessmap,Gt.metalnessmap,Gt.fog,Gt.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Vn([Gt.common,Gt.aomap,Gt.lightmap,Gt.emissivemap,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.gradientmap,Gt.fog,Gt.lights,{emissive:{value:new Oe(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Vn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,Gt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Vn([Gt.points,Gt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Vn([Gt.common,Gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Vn([Gt.common,Gt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Vn([Gt.common,Gt.bumpmap,Gt.normalmap,Gt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Vn([Gt.sprite,Gt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distance:{uniforms:Vn([Gt.common,Gt.displacementmap,{referencePosition:{value:new ct},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distance_vert,fragmentShader:pe.distance_frag},shadow:{uniforms:Vn([Gt.lights,Gt.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};Zi.physical={uniforms:Vn([Zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new De(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new le},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new De},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new De},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const iu={r:0,b:0,g:0},my=new ln,ag=new le;ag.set(-1,0,0,0,1,0,0,0,1);function gy(o,e,a,s,u,f){const d=new Oe(0);let h=u===!0?0:1,g,m,S=null,_=0,v=null;function y(D){let I=D.isScene===!0?D.background:null;if(I&&I.isTexture){const U=D.backgroundBlurriness>0;I=e.get(I,U)}return I}function R(D){let I=!1;const U=y(D);U===null?E(d,h):U&&U.isColor&&(E(U,1),I=!0);const z=o.xr.getEnvironmentBlendMode();z==="additive"?a.buffers.color.setClear(0,0,0,1,f):z==="alpha-blend"&&a.buffers.color.setClear(0,0,0,0,f),(o.autoClear||I)&&(a.buffers.depth.setTest(!0),a.buffers.depth.setMask(!0),a.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function N(D,I){const U=y(I);U&&U.isCubeTexture?(m===void 0&&(m=new qi(new Eo(1,1,1),new Va({name:"BackgroundCubeMaterial",uniforms:ps(Zi.backgroundCube.uniforms),vertexShader:Zi.backgroundCube.vertexShader,fragmentShader:Zi.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),m.geometry.deleteAttribute("normal"),m.geometry.deleteAttribute("uv"),m.onBeforeRender=function(z,O,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(m.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(m)),m.material.uniforms.envMap.value=U,m.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,m.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,m.material.uniforms.backgroundRotation.value.setFromMatrix4(my.makeRotationFromEuler(I.backgroundRotation)).transpose(),U.isRenderTargetTexture===!1&&m.material.uniforms.backgroundRotation.value.premultiply(ag),m.material.toneMapped=Te.getTransfer(U.colorSpace)!==ze,(S!==U||_!==U.version||v!==o.toneMapping)&&(m.material.needsUpdate=!0,S=U,_=U.version,v=o.toneMapping),m.layers.enableAll(),D.unshift(m,m.geometry,m.material,0,0,null)):U&&U.isTexture&&(g===void 0&&(g=new qi(new tu(2,2),new Va({name:"BackgroundMaterial",uniforms:ps(Zi.background.uniforms),vertexShader:Zi.background.vertexShader,fragmentShader:Zi.background.fragmentShader,side:Sr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),Object.defineProperty(g.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(g)),g.material.uniforms.t2D.value=U,g.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,g.material.toneMapped=Te.getTransfer(U.colorSpace)!==ze,U.matrixAutoUpdate===!0&&U.updateMatrix(),g.material.uniforms.uvTransform.value.copy(U.matrix),(S!==U||_!==U.version||v!==o.toneMapping)&&(g.material.needsUpdate=!0,S=U,_=U.version,v=o.toneMapping),g.layers.enableAll(),D.unshift(g,g.geometry,g.material,0,0,null))}function E(D,I){D.getRGB(iu,jm(o)),a.buffers.color.setClear(iu.r,iu.g,iu.b,I,f)}function x(){m!==void 0&&(m.geometry.dispose(),m.material.dispose(),m=void 0),g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0)}return{getClearColor:function(){return d},setClearColor:function(D,I=1){d.set(D),h=I,E(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(D){h=D,E(d,h)},render:R,addToRenderList:N,dispose:x}}function _y(o,e){const a=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},u=v(null);let f=u,d=!1;function h(Y,rt,ft,F,j){let X=!1;const k=_(Y,F,ft,rt);f!==k&&(f=k,m(f.object)),X=y(Y,F,ft,j),X&&R(Y,F,ft,j),j!==null&&e.update(j,o.ELEMENT_ARRAY_BUFFER),(X||d)&&(d=!1,U(Y,rt,ft,F),j!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,e.get(j).buffer))}function g(){return o.createVertexArray()}function m(Y){return o.bindVertexArray(Y)}function S(Y){return o.deleteVertexArray(Y)}function _(Y,rt,ft,F){const j=F.wireframe===!0;let X=s[rt.id];X===void 0&&(X={},s[rt.id]=X);const k=Y.isInstancedMesh===!0?Y.id:0;let lt=X[k];lt===void 0&&(lt={},X[k]=lt);let nt=lt[ft.id];nt===void 0&&(nt={},lt[ft.id]=nt);let ut=nt[j];return ut===void 0&&(ut=v(g()),nt[j]=ut),ut}function v(Y){const rt=[],ft=[],F=[];for(let j=0;j<a;j++)rt[j]=0,ft[j]=0,F[j]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:rt,enabledAttributes:ft,attributeDivisors:F,object:Y,attributes:{},index:null}}function y(Y,rt,ft,F){const j=f.attributes,X=rt.attributes;let k=0;const lt=ft.getAttributes();for(const nt in lt)if(lt[nt].location>=0){const xt=j[nt];let Vt=X[nt];if(Vt===void 0&&(nt==="instanceMatrix"&&Y.instanceMatrix&&(Vt=Y.instanceMatrix),nt==="instanceColor"&&Y.instanceColor&&(Vt=Y.instanceColor)),xt===void 0||xt.attribute!==Vt||Vt&&xt.data!==Vt.data)return!0;k++}return f.attributesNum!==k||f.index!==F}function R(Y,rt,ft,F){const j={},X=rt.attributes;let k=0;const lt=ft.getAttributes();for(const nt in lt)if(lt[nt].location>=0){let xt=X[nt];xt===void 0&&(nt==="instanceMatrix"&&Y.instanceMatrix&&(xt=Y.instanceMatrix),nt==="instanceColor"&&Y.instanceColor&&(xt=Y.instanceColor));const Vt={};Vt.attribute=xt,xt&&xt.data&&(Vt.data=xt.data),j[nt]=Vt,k++}f.attributes=j,f.attributesNum=k,f.index=F}function N(){const Y=f.newAttributes;for(let rt=0,ft=Y.length;rt<ft;rt++)Y[rt]=0}function E(Y){x(Y,0)}function x(Y,rt){const ft=f.newAttributes,F=f.enabledAttributes,j=f.attributeDivisors;ft[Y]=1,F[Y]===0&&(o.enableVertexAttribArray(Y),F[Y]=1),j[Y]!==rt&&(o.vertexAttribDivisor(Y,rt),j[Y]=rt)}function D(){const Y=f.newAttributes,rt=f.enabledAttributes;for(let ft=0,F=rt.length;ft<F;ft++)rt[ft]!==Y[ft]&&(o.disableVertexAttribArray(ft),rt[ft]=0)}function I(Y,rt,ft,F,j,X,k){k===!0?o.vertexAttribIPointer(Y,rt,ft,j,X):o.vertexAttribPointer(Y,rt,ft,F,j,X)}function U(Y,rt,ft,F){N();const j=F.attributes,X=ft.getAttributes(),k=rt.defaultAttributeValues;for(const lt in X){const nt=X[lt];if(nt.location>=0){let ut=j[lt];if(ut===void 0&&(lt==="instanceMatrix"&&Y.instanceMatrix&&(ut=Y.instanceMatrix),lt==="instanceColor"&&Y.instanceColor&&(ut=Y.instanceColor)),ut!==void 0){const xt=ut.normalized,Vt=ut.itemSize,jt=e.get(ut);if(jt===void 0)continue;const C=jt.buffer,Q=jt.type,St=jt.bytesPerElement,Et=Q===o.INT||Q===o.UNSIGNED_INT||ut.gpuType===$c;if(ut.isInterleavedBufferAttribute){const yt=ut.data,Ft=yt.isInterleavedBuffer===!0?yt.stride:yt.itemSize,te=ut.offset;if(yt.isInstancedInterleavedBuffer||yt.isInstancedBufferAttribute){for(let Mt=0;Mt<nt.locationSize;Mt++)x(nt.location+Mt,yt.meshPerAttribute);Y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=yt.meshPerAttribute*yt.count)}else for(let Mt=0;Mt<nt.locationSize;Mt++)E(nt.location+Mt);o.bindBuffer(o.ARRAY_BUFFER,C);for(let Mt=0;Mt<nt.locationSize;Mt++)I(nt.location+Mt,Vt/nt.locationSize,Q,xt,Ft*St,(te+Vt/nt.locationSize*Mt)*St,Et)}else{if(ut.isInstancedBufferAttribute){for(let yt=0;yt<nt.locationSize;yt++)x(nt.location+yt,ut.meshPerAttribute);Y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ut.meshPerAttribute*ut.count)}else for(let yt=0;yt<nt.locationSize;yt++)E(nt.location+yt);o.bindBuffer(o.ARRAY_BUFFER,C);for(let yt=0;yt<nt.locationSize;yt++)I(nt.location+yt,Vt/nt.locationSize,Q,xt,Vt*St,Vt/nt.locationSize*yt*St,Et)}}else if(k!==void 0){const xt=k[lt];if(xt!==void 0)switch(xt.length){case 2:o.vertexAttrib2fv(nt.location,xt);break;case 3:o.vertexAttrib3fv(nt.location,xt);break;case 4:o.vertexAttrib4fv(nt.location,xt);break;default:o.vertexAttrib1fv(nt.location,xt)}}}}D()}function z(){J();for(const Y in s){const rt=s[Y];for(const ft in rt){const F=rt[ft];for(const j in F){const X=F[j];for(const k in X)S(X[k].object),delete X[k];delete F[j]}}delete s[Y]}}function O(Y){if(s[Y.id]===void 0)return;const rt=s[Y.id];for(const ft in rt){const F=rt[ft];for(const j in F){const X=F[j];for(const k in X)S(X[k].object),delete X[k];delete F[j]}}delete s[Y.id]}function M(Y){for(const rt in s){const ft=s[rt];for(const F in ft){const j=ft[F];if(j[Y.id]===void 0)continue;const X=j[Y.id];for(const k in X)S(X[k].object),delete X[k];delete j[Y.id]}}}function w(Y){for(const rt in s){const ft=s[rt],F=Y.isInstancedMesh===!0?Y.id:0,j=ft[F];if(j!==void 0){for(const X in j){const k=j[X];for(const lt in k)S(k[lt].object),delete k[lt];delete j[X]}delete ft[F],Object.keys(ft).length===0&&delete s[rt]}}}function J(){V(),d=!0,f!==u&&(f=u,m(f.object))}function V(){u.geometry=null,u.program=null,u.wireframe=!1}return{setup:h,reset:J,resetDefaultState:V,dispose:z,releaseStatesOfGeometry:O,releaseStatesOfObject:w,releaseStatesOfProgram:M,initAttributes:N,enableAttribute:E,disableUnusedAttributes:D}}function vy(o,e,a){let s;function u(g){s=g}function f(g,m){o.drawArrays(s,g,m),a.update(m,s,1)}function d(g,m,S){S!==0&&(o.drawArraysInstanced(s,g,m,S),a.update(m,s,S))}function h(g,m,S){if(S===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,g,0,m,0,S);let v=0;for(let y=0;y<S;y++)v+=m[y];a.update(v,s,1)}this.setMode=u,this.render=f,this.renderInstances=d,this.renderMultiDraw=h}function Sy(o,e,a,s){let u;function f(){if(u!==void 0)return u;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");u=o.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else u=0;return u}function d(M){return!(M!==ki&&s.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(M){const w=M===Xi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==hi&&M!==Vi&&!w&&s.convert(M)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function g(M){if(M==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let m=a.precision!==void 0?a.precision:"highp";const S=g(m);S!==m&&(oe("WebGLRenderer:",m,"not supported, using",S,"instead."),m=S);const _=a.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),v=a.logarithmicDepthBuffer===!0&&_===!1;a.reversedDepthBuffer===!0&&_===!1&&oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),a.logarithmicDepthBuffer===!0&&_===!0&&oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const y=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),R=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),N=o.getParameter(o.MAX_TEXTURE_SIZE),E=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),x=o.getParameter(o.MAX_VERTEX_ATTRIBS),D=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),I=o.getParameter(o.MAX_VARYING_VECTORS),U=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),z=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:f,getMaxPrecision:g,textureFormatReadable:d,textureTypeReadable:h,precision:m,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:y,maxVertexTextures:R,maxTextureSize:N,maxCubemapSize:E,maxAttributes:x,maxVertexUniforms:D,maxVaryings:I,maxFragmentUniforms:U,maxSamples:z,samples:O}}function xy(o){const e=this;let a=null,s=0,u=!1,f=!1;const d=new Ga,h=new le,g={value:null,needsUpdate:!1};this.uniform=g,this.numPlanes=0,this.numIntersection=0,this.init=function(_,v){const y=_.length!==0||v||s!==0||u;return u=v,s=_.length,y},this.beginShadows=function(){f=!0,S(null)},this.endShadows=function(){f=!1},this.setGlobalState=function(_,v){a=S(_,v,0)},this.setState=function(_,v,y){const R=_.clippingPlanes,N=_.clipIntersection,E=_.clipShadows,x=o.get(_);if(!u||R===null||R.length===0||f&&!E)f?S(null):m();else{const D=f?0:s,I=D*4;let U=x.clippingState||null;g.value=U,U=S(R,v,I,y);for(let z=0;z!==I;++z)U[z]=a[z];x.clippingState=U,this.numIntersection=N?this.numPlanes:0,this.numPlanes+=D}};function m(){g.value!==a&&(g.value=a,g.needsUpdate=s>0),e.numPlanes=s,e.numIntersection=0}function S(_,v,y,R){const N=_!==null?_.length:0;let E=null;if(N!==0){if(E=g.value,R!==!0||E===null){const x=y+N*4,D=v.matrixWorldInverse;h.getNormalMatrix(D),(E===null||E.length<x)&&(E=new Float32Array(x));for(let I=0,U=y;I!==N;++I,U+=4)d.copy(_[I]).applyMatrix4(D,h),d.normal.toArray(E,U),E[U+3]=d.constant}g.value=E,g.needsUpdate=!0}return e.numPlanes=N,e.numIntersection=0,E}}class dd extends Wi{constructor(e=1,a={}){super(e,e,a),this.isWebGLCubeRenderTarget=!0;const s={width:e,height:e,depth:1},u=[s,s,s,s,s,s];this.texture=new Zm(u),this._setTextureOptions(a),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,a){this.texture.type=a.type,this.texture.colorSpace=a.colorSpace,this.texture.generateMipmaps=a.generateMipmaps,this.texture.minFilter=a.minFilter,this.texture.magFilter=a.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},u=new Eo(5,5,5),f=new Va({name:"CubemapFromEquirect",uniforms:ps(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Hn,blending:Qr});f.uniforms.tEquirect.value=a;const d=new qi(u,f),h=a.minFilter;return a.minFilter===Ua&&(a.minFilter=Yn),new fd(1,10,this).update(e,d),a.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(e,a=!0,s=!0,u=!0){const f=e.getRenderTarget();for(let d=0;d<6;d++)e.setRenderTarget(this,d),e.clear(a,s,u);e.setRenderTarget(f)}}const rg=256,My=3,Ey=20,sg=256,og=16,yy=3,Ty=new ct,by=new Oe;class au{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new fd(1,10,null),this._boxMesh=new qi(new Eo(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,a=0,s=.1,u=100,f={}){const{size:d=256,position:h=Ty}=f,g=this._renderer;this._setSize(d);const m=this._allocateTarget(),S=this._getSourceTarget(!0);a>0&&(S.texture.mipmapsAutoUpdate=!1);const _=g.autoClear,v=g.autoClearColor,y=g.autoClearDepth,R=g.autoClearStencil,N=e.background;g.autoClear=!0,g.autoClearColor=!0,g.autoClearDepth=!0,g.autoClearStencil=!0,N===null&&(e.background=g.getClearColor(by));const E=new fd(s,u,S);return E.position.copy(h),E.update(g,e),g.autoClear=_,g.autoClearColor=v,g.autoClearDepth=y,g.autoClearStencil=R,e.background=N,a>0&&(S.texture.mipmapsAutoUpdate=!0,this._blur(m,a)),this._applyPMREM(m),m}fromEquirectangular(e,a=null){return this._fromTexture(e,a)}fromCubemap(e,a=null){return this._fromTexture(e,a)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ug(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,a){return a>0?1-Math.sqrt(1-e/a):0}_setSize(e){this._cubeSize=Math.max(rg,Ux(e))}_fromTexture(e,a){e.mapping===jr||e.mapping===po?this._setSize(e.image.length===0?rg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const s=a||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(s),s}_allocateTarget(){const e=this._cubeSize,a=lg(e,!1,!1),s=Math.log2(e)-My;for(let u=0;u<=s;u++)a.texture.mipmaps.push({width:e>>u,height:e>>u});return a.texture.name="PMREM",a.texture.isPMREMTexture=!0,a}_getSourceTarget(e=!1){const a=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==a||e&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=lg(a,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,a,s){const u=this._boxMesh,f=this._cubeCamera;u.material=s,f.renderTarget=e,f.activeMipmapLevel=a;const d=e.width>>a;e.viewport.set(0,0,d,d),f.update(this._renderer,u),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let a;e.mapping===jr||e.mapping===po?(this._cubemapMaterial===null&&(this._cubemapMaterial=cg()),a=this._cubemapMaterial,a.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ug()),a=this._equirectMaterial),a.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,a)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=Ay(),this._integrationMaterial=Ry());const a=this._cubeSize,s=e.texture.mipmaps.length-1,u=this._ggxMaterial.uniforms;u.envMap.value=this._sourceTarget.texture;const f=this._integrationMaterial.uniforms;f.envMap.value=this._sourceTarget.texture,f.sourceLod.value=Math.log2(a/og);for(let d=0;d<=s;d++){const h=au.lodToRoughness(d,s);if(d>s-yy)f.roughness.value=h,this._renderCube(e,d,this._integrationMaterial);else{const g=h>0?Math.log2(a)+.5*Math.log2(6/(sg*Math.pow(h,4)))+.5:0;u.roughness.value=h,u.lodBias.value=g,this._renderCube(e,d,this._ggxMaterial)}}}_blur(e,a){this._blurMaterial===null&&(this._blurMaterial=Cy());const s=this._blurMaterial,u=s.uniforms,f=this._sourceTarget;u.sigma.value=Math.min(a,Math.PI)/Math.SQRT2,u.envMap.value=f.texture,this._renderCube(e,0,s),u.envMap.value=e.texture,this._renderCube(f,0,s)}}function lg(o,e,a){return new dd(o,{minFilter:Ua,generateMipmaps:e,type:Xi,colorSpace:Dl,depthBuffer:a})}function To(o,e,a){return new Va({name:o,uniforms:e,vertexShader:pe.cube_vert,fragmentShader:a,side:Hn,blending:Qr,depthTest:!1,depthWrite:!1})}function Ay(){return To("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${sg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Ry(){return To("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:og}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Cy(){return To("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ey}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function ug(){return To("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function cg(){return To("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function wy(o){let e=new WeakMap,a=new WeakMap,s=null;function u(v,y=!1){return v==null?null:y?d(v):f(v)}function f(v){if(v&&v.isTexture){const y=v.mapping;if(y===Zc||y===Kc)if(e.has(v)){const R=e.get(v).texture;return h(R,v.mapping)}else{const R=v.image;if(R&&R.height>0){const N=new dd(R.height);return N.fromEquirectangularTexture(o,v),e.set(v,N),v.addEventListener("dispose",m),h(N.texture,v.mapping)}else return null}}return v}function d(v){if(v&&v.isTexture&&v.isPMREMTexture!==!0){const y=v.mapping,R=y===Zc||y===Kc,N=y===jr||y===po;if(R||N){let E=a.get(v);const x=E!==void 0?E.texture.pmremVersion:0;if(v.isRenderTargetTexture&&v.pmremVersion!==x)return s===null&&(s=new au(o)),E=R?s.fromEquirectangular(v,E):s.fromCubemap(v,E),E.texture.pmremVersion=v.pmremVersion,a.set(v,E),E.texture;if(E!==void 0)return E.texture;{const D=v.image;return R&&D&&D.height>0||N&&D&&g(D)?(s===null&&(s=new au(o)),E=R?s.fromEquirectangular(v):s.fromCubemap(v),E.texture.pmremVersion=v.pmremVersion,a.set(v,E),v.addEventListener("dispose",S),E.texture):null}}}return v}function h(v,y){return y===Zc?v.mapping=jr:y===Kc&&(v.mapping=po),v}function g(v){let y=0;const R=6;for(let N=0;N<R;N++)v[N]!==void 0&&y++;return y===R}function m(v){const y=v.target;y.removeEventListener("dispose",m);const R=e.get(y);R!==void 0&&(e.delete(y),R.dispose())}function S(v){const y=v.target;y.removeEventListener("dispose",S);const R=a.get(y);R!==void 0&&(a.delete(y),R.dispose())}function _(){e=new WeakMap,a=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:u,dispose:_}}function Dy(o){const e={};function a(s){if(e[s]!==void 0)return e[s];const u=o.getExtension(s);return e[s]=u,u}return{has:function(s){return a(s)!==null},init:function(){a("EXT_color_buffer_float"),a("WEBGL_clip_cull_distance"),a("OES_texture_float_linear"),a("EXT_color_buffer_half_float"),a("WEBGL_multisampled_render_to_texture"),a("WEBGL_render_shared_exponent")},get:function(s){const u=a(s);return u===null&&Ol("WebGLRenderer: "+s+" extension not supported."),u}}}function Ny(o,e,a,s){const u={},f=new WeakMap,d=new FinalizationRegistry(R=>delete u[R]);function h(R){g(R.target)}function g(R){R.index!==null&&e.remove(R.index);for(const E in R.attributes)e.remove(R.attributes[E]);R.removeEventListener("dispose",h),delete u[R.id],d.unregister(R);const N=f.get(R);N&&(e.remove(N),f.delete(R)),s.releaseStatesOfGeometry(R),R.isInstancedBufferGeometry===!0&&delete R._maxInstanceCount,a.memory.geometries--}function m(R,N){return u[N.id]!==void 0||(N.addEventListener("dispose",h),u[N.id]=new WeakRef(N),d.register(N,N.id,N),a.memory.geometries++),N}function S(R){const N=R.attributes;for(const E in N)e.update(N[E],o.ARRAY_BUFFER)}function _(R){const N=R.index,E=R.attributes.position;let x=0;if(E===void 0)return;const D=N!==null?N.array.length:E.array.length/3-1,I=E.count>=65535?Xm:Vm,U=new I(Math.ceil(D/3)*6,1),z=U.array;if(N!==null){const M=N.array;x=N.version;for(let w=0,J=0;w<D;w+=3){const V=M[w+0],Y=M[w+1],rt=M[w+2];z[J++]=V,z[J++]=Y,z[J++]=Y,z[J++]=rt,z[J++]=rt,z[J++]=V}}else{x=E.version;for(let M=0,w=0;M<D;M+=3){const J=M+0,V=M+1,Y=M+2;z[w++]=J,z[w++]=V,z[w++]=V,z[w++]=Y,z[w++]=Y,z[w++]=J}}U.version=x;const O=f.get(R);O&&e.remove(O),f.set(R,U)}function v(R){const N=f.get(R);if(N){const E=R.index;E!==null&&N.version<E.version&&_(R)}else _(R);return f.get(R)}function y(){for(const R in u){const N=u[R].deref();N!==void 0&&g(N)}}return{get:m,update:S,getWireframeAttribute:v,dispose:y}}function Uy(o,e,a){let s;function u(_){s=_}let f,d;function h(_){f=_.type,d=_.bytesPerElement}function g(_,v){o.drawElements(s,v,f,_*d),a.update(v,s,1)}function m(_,v,y){y!==0&&(o.drawElementsInstanced(s,v,f,_*d,y),a.update(v,s,y))}function S(_,v,y){if(y===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,v,0,f,_,0,y);let N=0;for(let E=0;E<y;E++)N+=v[E];a.update(N,s,1)}this.setMode=u,this.setIndex=h,this.render=g,this.renderInstances=m,this.renderMultiDraw=S}function Ly(o){const e={geometries:0,textures:0},a={frame:0,calls:0,triangles:0,points:0,lines:0};function s(f,d,h){switch(a.calls++,d){case o.TRIANGLES:a.triangles+=h*(f/3);break;case o.LINES:a.lines+=h*(f/2);break;case o.LINE_STRIP:a.lines+=h*(f-1);break;case o.LINE_LOOP:a.lines+=h*f;break;case o.POINTS:a.points+=h*f;break;default:we("WebGLInfo: Unknown draw mode:",d);break}}function u(){a.calls=0,a.triangles=0,a.points=0,a.lines=0}return{memory:e,render:a,programs:null,autoReset:!0,reset:u,update:s}}function Oy(o,e,a){const s=new WeakMap,u=new an;function f(d,h,g){const m=d.morphTargetInfluences,S=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,_=S!==void 0?S.length:0;let v=s.get(h);if(v===void 0||v.count!==_){let J=function(){M.dispose(),s.delete(h),h.removeEventListener("dispose",J)};v!==void 0&&v.texture.dispose();const y=h.morphAttributes.position!==void 0,R=h.morphAttributes.normal!==void 0,N=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],x=h.morphAttributes.normal||[],D=h.morphAttributes.color||[];let I=0;y===!0&&(I=1),R===!0&&(I=2),N===!0&&(I=3);let U=h.attributes.position.count*I,z=1;U>e.maxTextureSize&&(z=Math.ceil(U/e.maxTextureSize),U=e.maxTextureSize);const O=new Float32Array(U*z*4*_),M=new Nm(O,U,z,_);M.type=Vi,M.needsUpdate=!0;const w=I*4;for(let V=0;V<_;V++){const Y=E[V],rt=x[V],ft=D[V],F=U*z*4*V;for(let j=0;j<Y.count;j++){const X=j*w;y===!0&&(u.fromBufferAttribute(Y,j),O[F+X+0]=u.x,O[F+X+1]=u.y,O[F+X+2]=u.z,O[F+X+3]=0),R===!0&&(u.fromBufferAttribute(rt,j),O[F+X+4]=u.x,O[F+X+5]=u.y,O[F+X+6]=u.z,O[F+X+7]=0),N===!0&&(u.fromBufferAttribute(ft,j),O[F+X+8]=u.x,O[F+X+9]=u.y,O[F+X+10]=u.z,O[F+X+11]=ft.itemSize===4?u.w:1)}}v={count:_,texture:M,size:new De(U,z)},s.set(h,v),h.addEventListener("dispose",J)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)g.getUniforms().setValue(o,"morphTexture",d.morphTexture,a);else{let y=0;for(let N=0;N<m.length;N++)y+=m[N];const R=h.morphTargetsRelative?1:1-y;g.getUniforms().setValue(o,"morphTargetBaseInfluence",R),g.getUniforms().setValue(o,"morphTargetInfluences",m)}g.getUniforms().setValue(o,"morphTargetsTexture",v.texture,a),g.getUniforms().setValue(o,"morphTargetsTextureSize",v.size)}return{update:f}}function Py(o,e,a,s,u){let f=new WeakMap;function d(m){const S=u.render.frame,_=m.geometry,v=e.get(m,_);if(f.get(v)!==S&&(e.update(v),f.set(v,S)),m.isInstancedMesh&&(m.hasEventListener("dispose",g)===!1&&m.addEventListener("dispose",g),f.get(m)!==S&&(a.update(m.instanceMatrix,o.ARRAY_BUFFER),m.instanceColor!==null&&a.update(m.instanceColor,o.ARRAY_BUFFER),f.set(m,S))),m.isSkinnedMesh){const y=m.skeleton;f.get(y)!==S&&(y.update(),f.set(y,S))}return v}function h(){f=new WeakMap}function g(m){const S=m.target;S.removeEventListener("dispose",g),s.releaseStatesOfObject(S),a.remove(S.instanceMatrix),S.instanceColor!==null&&a.remove(S.instanceColor)}return{update:d,dispose:h}}const Iy={[sm]:"LINEAR_TONE_MAPPING",[om]:"REINHARD_TONE_MAPPING",[lm]:"CINEON_TONE_MAPPING",[Yc]:"ACES_FILMIC_TONE_MAPPING",[cm]:"AGX_TONE_MAPPING",[fm]:"NEUTRAL_TONE_MAPPING",[um]:"CUSTOM_TONE_MAPPING"};function zy(o,e,a,s,u,f){const d=new Wi(e,a,{type:o,depthBuffer:u,stencilBuffer:f,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,g=null,m=null;const S=new Ha;S.setAttribute("position",new pi([-1,3,0,-1,-1,0,3,-1,0],3)),S.setAttribute("uv",new pi([0,2,0,0,2,0],2));const _=new uM({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),v=new qi(S,_),y=new dM(-1,1,1,-1,0,1);let R=null,N=null,E=!1,x,D=null,I=[],U=!1;this.setSize=function(z,O){d.setSize(z,O),h!==null&&h.setSize(z,O),g!==null&&g.setSize(z,O);for(let M=0;M<I.length;M++){const w=I[M];w.setSize&&w.setSize(z,O)}},this.setEffects=function(z){I=z,U=I.length>0&&I[0].isRenderPass===!0;const O=d.width,M=d.height;I.length>0&&h===null&&(h=new Wi(O,M,{type:Xi,depthBuffer:!1,stencilBuffer:!1}),g=new Wi(O,M,{type:Xi,depthBuffer:!1,stencilBuffer:!1}));const w=u===!0&&I.some(J=>J.needsDepthTexture===!0);w!==(d.depthTexture!==null)&&(w===!0&&m===null&&(m=new hs(O,M),f===!0&&(m.format=Oa,m.type=$r)),d.dispose(),d.depthTexture=w?m:null,d.resolveDepthBuffer=w,d.storeMultisampledDepthBuffer=w);for(let J=0;J<I.length;J++){const V=I[J];V.setSize&&V.setSize(O,M),w&&V.needsDepthTexture===!0&&V.setDepthTexture&&V.setDepthTexture(m)}},this.begin=function(z,O){if(E||z.toneMapping===la&&I.length===0)return!1;if(D=O,O!==null){const M=O.width,w=O.height;(d.width!==M||d.height!==w)&&this.setSize(M,w)}return U===!1&&z.setRenderTarget(d),x=z.toneMapping,z.toneMapping=la,!0},this.hasRenderPass=function(){return U},this.end=function(z,O){z.toneMapping=x,E=!0;let M=d,w=h;for(let J=0;J<I.length;J++){const V=I[J];V.enabled!==!1&&(V.render(z,w,M,O),V.needsSwap!==!1&&(M=w,w=w===h?g:h))}if(R!==z.outputColorSpace||N!==z.toneMapping){R=z.outputColorSpace,N=z.toneMapping,_.defines={},Te.getTransfer(R)===ze&&(_.defines.SRGB_TRANSFER="");const J=Iy[N];J&&(_.defines[J]=""),_.needsUpdate=!0}_.uniforms.tDiffuse.value=M.texture,z.setRenderTarget(D),z.render(v,y),D=null,E=!1},this.isCompositing=function(){return E},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),g!==null&&g.dispose(),S.dispose(),_.dispose()}}const fg=new Gn,dg=new hs(1,1),hg=new Km(1),pg=new Nm,mg=new Hx,gg=new Zm,_g=[],vg=[],Sg=new Float32Array(16),xg=new Float32Array(9),Mg=new Float32Array(4);function _s(o,e,a){const s=o[0];if(s<=0||s>0)return o;const u=e*a;let f=_g[u];if(f===void 0&&(f=new Float32Array(u),_g[u]=f),e!==0){s.toArray(f,0);for(let d=1,h=0;d!==e;++d)h+=a,o[d].toArray(f,h)}return f}function _n(o,e){if(o.length!==e.length)return!1;for(let a=0,s=o.length;a<s;a++)if(o[a]!==e[a])return!1;return!0}function vn(o,e){for(let a=0,s=e.length;a<s;a++)o[a]=e[a]}function ru(o,e){let a=vg[e];a===void 0&&(a=new Int32Array(e),vg[e]=a);for(let s=0;s!==e;++s)a[s]=o.allocateTextureUnit();return a}function By(o,e){const a=this.cache;a[0]!==e&&(o.uniform1f(this.addr,e),a[0]=e)}function Fy(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2f(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(_n(a,e))return;o.uniform2fv(this.addr,e),vn(a,e)}}function Hy(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3f(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else if(e.r!==void 0)(a[0]!==e.r||a[1]!==e.g||a[2]!==e.b)&&(o.uniform3f(this.addr,e.r,e.g,e.b),a[0]=e.r,a[1]=e.g,a[2]=e.b);else{if(_n(a,e))return;o.uniform3fv(this.addr,e),vn(a,e)}}function Gy(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4f(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(_n(a,e))return;o.uniform4fv(this.addr,e),vn(a,e)}}function Vy(o,e){const a=this.cache,s=e.elements;if(s===void 0){if(_n(a,e))return;o.uniformMatrix2fv(this.addr,!1,e),vn(a,e)}else{if(_n(a,s))return;Mg.set(s),o.uniformMatrix2fv(this.addr,!1,Mg),vn(a,s)}}function Xy(o,e){const a=this.cache,s=e.elements;if(s===void 0){if(_n(a,e))return;o.uniformMatrix3fv(this.addr,!1,e),vn(a,e)}else{if(_n(a,s))return;xg.set(s),o.uniformMatrix3fv(this.addr,!1,xg),vn(a,s)}}function ky(o,e){const a=this.cache,s=e.elements;if(s===void 0){if(_n(a,e))return;o.uniformMatrix4fv(this.addr,!1,e),vn(a,e)}else{if(_n(a,s))return;Sg.set(s),o.uniformMatrix4fv(this.addr,!1,Sg),vn(a,s)}}function Wy(o,e){const a=this.cache;a[0]!==e&&(o.uniform1i(this.addr,e),a[0]=e)}function qy(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2i(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(_n(a,e))return;o.uniform2iv(this.addr,e),vn(a,e)}}function Yy(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3i(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(_n(a,e))return;o.uniform3iv(this.addr,e),vn(a,e)}}function Zy(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4i(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(_n(a,e))return;o.uniform4iv(this.addr,e),vn(a,e)}}function Ky(o,e){const a=this.cache;a[0]!==e&&(o.uniform1ui(this.addr,e),a[0]=e)}function Qy(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y)&&(o.uniform2ui(this.addr,e.x,e.y),a[0]=e.x,a[1]=e.y);else{if(_n(a,e))return;o.uniform2uiv(this.addr,e),vn(a,e)}}function Jy(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z)&&(o.uniform3ui(this.addr,e.x,e.y,e.z),a[0]=e.x,a[1]=e.y,a[2]=e.z);else{if(_n(a,e))return;o.uniform3uiv(this.addr,e),vn(a,e)}}function jy(o,e){const a=this.cache;if(e.x!==void 0)(a[0]!==e.x||a[1]!==e.y||a[2]!==e.z||a[3]!==e.w)&&(o.uniform4ui(this.addr,e.x,e.y,e.z,e.w),a[0]=e.x,a[1]=e.y,a[2]=e.z,a[3]=e.w);else{if(_n(a,e))return;o.uniform4uiv(this.addr,e),vn(a,e)}}function su(o){return o.version===0&&(o.compareFunction=ym,o.needsUpdate=!0),o}function $y(o,e,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_2D_SHADOW?f=su(dg):f=fg,a.setTexture2D(e||f,u)}function tT(o,e,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture3D(e||mg,u)}function eT(o,e,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u);let f;this.type===o.SAMPLER_CUBE_SHADOW?f=su(hg):f=gg,a.setTextureCube(e||f,u)}function nT(o,e,a){const s=this.cache,u=a.allocateTextureUnit();s[0]!==u&&(o.uniform1i(this.addr,u),s[0]=u),a.setTexture2DArray(e||pg,u)}function iT(o){switch(o){case 5126:return By;case 35664:return Fy;case 35665:return Hy;case 35666:return Gy;case 35674:return Vy;case 35675:return Xy;case 35676:return ky;case 5124:case 35670:return Wy;case 35667:case 35671:return qy;case 35668:case 35672:return Yy;case 35669:case 35673:return Zy;case 5125:return Ky;case 36294:return Qy;case 36295:return Jy;case 36296:return jy;case 35678:case 36198:case 36298:case 36306:case 35682:return $y;case 35679:case 36299:case 36307:return tT;case 35680:case 36300:case 36308:case 36293:return eT;case 36289:case 36303:case 36311:case 36292:return nT}}function aT(o,e){o.uniform1fv(this.addr,e)}function rT(o,e){const a=_s(e,this.size,2);o.uniform2fv(this.addr,a)}function sT(o,e){const a=_s(e,this.size,3);o.uniform3fv(this.addr,a)}function oT(o,e){const a=_s(e,this.size,4);o.uniform4fv(this.addr,a)}function lT(o,e){const a=_s(e,this.size,4);o.uniformMatrix2fv(this.addr,!1,a)}function uT(o,e){const a=_s(e,this.size,9);o.uniformMatrix3fv(this.addr,!1,a)}function cT(o,e){const a=_s(e,this.size,16);o.uniformMatrix4fv(this.addr,!1,a)}function fT(o,e){o.uniform1iv(this.addr,e)}function dT(o,e){o.uniform2iv(this.addr,e)}function hT(o,e){o.uniform3iv(this.addr,e)}function pT(o,e){o.uniform4iv(this.addr,e)}function mT(o,e){o.uniform1uiv(this.addr,e)}function gT(o,e){o.uniform2uiv(this.addr,e)}function _T(o,e){o.uniform3uiv(this.addr,e)}function vT(o,e){o.uniform4uiv(this.addr,e)}function ST(o,e,a){const s=this.cache,u=e.length,f=ru(a,u);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));let d;this.type===o.SAMPLER_2D_SHADOW?d=su(dg):d=fg;for(let h=0;h!==u;++h)a.setTexture2D(e[h]||d,f[h])}function xT(o,e,a){const s=this.cache,u=e.length,f=ru(a,u);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let d=0;d!==u;++d)a.setTexture3D(e[d]||mg,f[d])}function MT(o,e,a){const s=this.cache,u=e.length,f=ru(a,u);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=su(hg):d=gg;for(let h=0;h!==u;++h)a.setTextureCube(e[h]||d,f[h])}function ET(o,e,a){const s=this.cache,u=e.length,f=ru(a,u);_n(s,f)||(o.uniform1iv(this.addr,f),vn(s,f));for(let d=0;d!==u;++d)a.setTexture2DArray(e[d]||pg,f[d])}function yT(o){switch(o){case 5126:return aT;case 35664:return rT;case 35665:return sT;case 35666:return oT;case 35674:return lT;case 35675:return uT;case 35676:return cT;case 5124:case 35670:return fT;case 35667:case 35671:return dT;case 35668:case 35672:return hT;case 35669:case 35673:return pT;case 5125:return mT;case 36294:return gT;case 36295:return _T;case 36296:return vT;case 35678:case 36198:case 36298:case 36306:case 35682:return ST;case 35679:case 36299:case 36307:return xT;case 35680:case 36300:case 36308:case 36293:return MT;case 36289:case 36303:case 36311:case 36292:return ET}}class TT{constructor(e,a,s){this.id=e,this.addr=s,this.cache=[],this.type=a.type,this.setValue=iT(a.type)}}class bT{constructor(e,a,s){this.id=e,this.addr=s,this.cache=[],this.type=a.type,this.size=a.size,this.setValue=yT(a.type)}}class AT{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,a,s){const u=this.seq;for(let f=0,d=u.length;f!==d;++f){const h=u[f];h.setValue(e,a[h.id],s)}}}const hd=/(\w+)(\])?(\[|\.)?/g;function Eg(o,e){o.seq.push(e),o.map[e.id]=e}function RT(o,e,a){const s=o.name,u=s.length;for(hd.lastIndex=0;;){const f=hd.exec(s),d=hd.lastIndex;let h=f[1];const g=f[2]==="]",m=f[3];if(g&&(h=h|0),m===void 0||m==="["&&d+2===u){Eg(a,m===void 0?new TT(h,o,e):new bT(h,o,e));break}else{let _=a.map[h];_===void 0&&(_=new AT(h),Eg(a,_)),a=_}}}class ou{constructor(e,a){this.seq=[],this.map={};const s=e.getProgramParameter(a,e.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=e.getActiveUniform(a,d),g=e.getUniformLocation(a,h.name);RT(h,g,this)}const u=[],f=[];for(const d of this.seq)d.type===e.SAMPLER_2D_SHADOW||d.type===e.SAMPLER_CUBE_SHADOW||d.type===e.SAMPLER_2D_ARRAY_SHADOW?u.push(d):f.push(d);u.length>0&&(this.seq=u.concat(f))}setValue(e,a,s,u){const f=this.map[a];f!==void 0&&f.setValue(e,s,u)}setOptional(e,a,s){const u=a[s];u!==void 0&&this.setValue(e,s,u)}static upload(e,a,s,u){for(let f=0,d=a.length;f!==d;++f){const h=a[f],g=s[h.id];g.needsUpdate!==!1&&h.setValue(e,g.value,u)}}static seqWithValue(e,a){const s=[];for(let u=0,f=e.length;u!==f;++u){const d=e[u];d.id in a&&s.push(d)}return s}}function yg(o,e,a){const s=o.createShader(e);return o.shaderSource(s,a),o.compileShader(s),s}const CT=37297;let wT=0;function DT(o,e){const a=o.split(`
`),s=[],u=Math.max(e-6,0),f=Math.min(e+6,a.length);for(let d=u;d<f;d++){const h=d+1;s.push(`${h===e?">":" "} ${h}: ${a[d]}`)}return s.join(`
`)}const Tg=new le;function NT(o){Te._getMatrix(Tg,Te.workingColorSpace,o);const e=`mat3( ${Tg.elements.map(a=>a.toFixed(4))} )`;switch(Te.getTransfer(o)){case Nl:return[e,"LinearTransferOETF"];case ze:return[e,"sRGBTransferOETF"];default:return oe("WebGLProgram: Unsupported color space: ",o),[e,"LinearTransferOETF"]}}function bg(o,e,a){const s=o.getShaderParameter(e,o.COMPILE_STATUS),f=(o.getShaderInfoLog(e)||"").trim();if(s&&f==="")return"";const d=/ERROR: 0:(\d+)/.exec(f);if(d){const h=parseInt(d[1]);return a.toUpperCase()+`

`+f+`

`+DT(o.getShaderSource(e),h)}else return f}function UT(o,e){const a=NT(e);return[`vec4 ${o}( vec4 value ) {`,`	return ${a[1]}( vec4( ${a[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const LT={[sm]:"Linear",[om]:"Reinhard",[lm]:"Cineon",[Yc]:"ACESFilmic",[cm]:"AgX",[fm]:"Neutral",[um]:"Custom"};function OT(o,e){const a=LT[e];return a===void 0?(oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+a+"ToneMapping( color ); }"}const lu=new ct;function PT(){Te.getLuminanceCoefficients(lu);const o=lu.x.toFixed(4),e=lu.y.toFixed(4),a=lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${e}, ${a} );`,"	return dot( weights, rgb );","}"].join(`
`)}function IT(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(bo).join(`
`)}function zT(o){const e=[];for(const a in o){const s=o[a];s!==!1&&e.push("#define "+a+" "+s)}return e.join(`
`)}function BT(o,e){const a={},s=o.getProgramParameter(e,o.ACTIVE_ATTRIBUTES);for(let u=0;u<s;u++){const f=o.getActiveAttrib(e,u),d=f.name;let h=1;f.type===o.FLOAT_MAT2&&(h=2),f.type===o.FLOAT_MAT3&&(h=3),f.type===o.FLOAT_MAT4&&(h=4),a[d]={type:f.type,location:o.getAttribLocation(e,d),locationSize:h}}return a}function bo(o){return o!==""}function Ag(o,e){const a=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,a).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Rg(o,e){return o.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const FT=/^[ \t]*#include +<([\w\d./]+)>/gm;function pd(o){return o.replace(FT,HT)}function HT(o,e){const a=pe[e];if(a===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return pd(a)}const GT=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Cg(o){return o.replace(GT,VT)}function VT(o,e,a,s){let u="";for(let f=parseInt(e);f<parseInt(a);f++)u+=s.replace(/\[\s*i\s*\]/g,"[ "+f+" ]").replace(/UNROLLED_LOOP_INDEX/g,f);return u}function wg(o){let e=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?e+=`
#define HIGH_PRECISION`:o.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const XT={[Ml]:"SHADOWMAP_TYPE_PCF",[co]:"SHADOWMAP_TYPE_VSM"};function kT(o){return XT[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const WT={[po]:"ENVMAP_MODE_REFRACTION"};function qT(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":WT[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const YT={[rm]:"ENVMAP_BLENDING_MULTIPLY",[mx]:"ENVMAP_BLENDING_MIX",[gx]:"ENVMAP_BLENDING_ADD"};function ZT(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":YT[o.combine]||"ENVMAP_BLENDING_NONE"}function KT(o,e,a,s){const u=o.getContext(),f=a.defines;let d=a.vertexShader,h=a.fragmentShader;const g=kT(a),m=a.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",S=qT(a),_=ZT(a),v=IT(a),y=zT(f),R=u.createProgram();let N,E,x=a.glslVersion?"#version "+a.glslVersion+`
`:"";a.isRawShaderMaterial?(N=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,y].filter(bo).join(`
`),N.length>0&&(N+=`
`),E=["#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,y].filter(bo).join(`
`),E.length>0&&(E+=`
`)):(N=[wg(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,y,a.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",a.batching?"#define USE_BATCHING":"",a.batchingColor?"#define USE_BATCHING_COLOR":"",a.instancing?"#define USE_INSTANCING":"",a.instancingColor?"#define USE_INSTANCING_COLOR":"",a.instancingMorph?"#define USE_INSTANCING_MORPH":"",a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.map?"#define USE_MAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+S:"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.displacementMap?"#define USE_DISPLACEMENTMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.mapUv?"#define MAP_UV "+a.mapUv:"",a.alphaMapUv?"#define ALPHAMAP_UV "+a.alphaMapUv:"",a.lightMapUv?"#define LIGHTMAP_UV "+a.lightMapUv:"",a.aoMapUv?"#define AOMAP_UV "+a.aoMapUv:"",a.emissiveMapUv?"#define EMISSIVEMAP_UV "+a.emissiveMapUv:"",a.bumpMapUv?"#define BUMPMAP_UV "+a.bumpMapUv:"",a.normalMapUv?"#define NORMALMAP_UV "+a.normalMapUv:"",a.displacementMapUv?"#define DISPLACEMENTMAP_UV "+a.displacementMapUv:"",a.metalnessMapUv?"#define METALNESSMAP_UV "+a.metalnessMapUv:"",a.roughnessMapUv?"#define ROUGHNESSMAP_UV "+a.roughnessMapUv:"",a.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+a.anisotropyMapUv:"",a.clearcoatMapUv?"#define CLEARCOATMAP_UV "+a.clearcoatMapUv:"",a.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+a.clearcoatNormalMapUv:"",a.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+a.clearcoatRoughnessMapUv:"",a.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+a.diffuseRoughnessMapUv:"",a.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+a.iridescenceMapUv:"",a.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+a.iridescenceThicknessMapUv:"",a.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+a.sheenColorMapUv:"",a.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+a.sheenRoughnessMapUv:"",a.specularMapUv?"#define SPECULARMAP_UV "+a.specularMapUv:"",a.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+a.specularColorMapUv:"",a.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+a.specularIntensityMapUv:"",a.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+a.transmissionMapUv:"",a.thicknessMapUv?"#define THICKNESSMAP_UV "+a.thicknessMapUv:"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexNormals?"#define HAS_NORMAL":"",a.vertexColors?"#define USE_COLOR":"",a.vertexAlphas?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.flatShading?"#define FLAT_SHADED":"",a.skinning?"#define USE_SKINNING":"",a.morphTargets?"#define USE_MORPHTARGETS":"",a.morphNormals&&a.flatShading===!1?"#define USE_MORPHNORMALS":"",a.morphColors?"#define USE_MORPHCOLORS":"",a.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+a.morphTextureStride:"",a.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+a.morphTargetsCount:"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+g:"",a.sizeAttenuation?"#define USE_SIZEATTENUATION":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(bo).join(`
`),E=[wg(a),"#define SHADER_TYPE "+a.shaderType,"#define SHADER_NAME "+a.shaderName,y,a.useFog&&a.fog?"#define USE_FOG":"",a.useFog&&a.fogExp2?"#define FOG_EXP2":"",a.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",a.map?"#define USE_MAP":"",a.matcap?"#define USE_MATCAP":"",a.envMap?"#define USE_ENVMAP":"",a.envMap?"#define "+m:"",a.envMap?"#define "+S:"",a.envMap?"#define "+_:"",a.envMapPMREM?"#define ENVMAP_MAX_LOD "+a.envMapMaxLod+".0":"",a.envMapPMREM?"#define ENVMAP_SIZE "+a.envMapSize+".0":"",a.lightMap?"#define USE_LIGHTMAP":"",a.aoMap?"#define USE_AOMAP":"",a.bumpMap?"#define USE_BUMPMAP":"",a.normalMap?"#define USE_NORMALMAP":"",a.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",a.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",a.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",a.emissiveMap?"#define USE_EMISSIVEMAP":"",a.anisotropy?"#define USE_ANISOTROPY":"",a.anisotropyMap?"#define USE_ANISOTROPYMAP":"",a.clearcoat?"#define USE_CLEARCOAT":"",a.clearcoatMap?"#define USE_CLEARCOATMAP":"",a.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",a.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",a.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",a.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",a.dispersion?"#define USE_DISPERSION":"",a.retroreflection?"#define USE_RETROREFLECTION":"",a.iridescence?"#define USE_IRIDESCENCE":"",a.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",a.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",a.specularMap?"#define USE_SPECULARMAP":"",a.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",a.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",a.roughnessMap?"#define USE_ROUGHNESSMAP":"",a.metalnessMap?"#define USE_METALNESSMAP":"",a.alphaMap?"#define USE_ALPHAMAP":"",a.alphaTest?"#define USE_ALPHATEST":"",a.alphaHash?"#define USE_ALPHAHASH":"",a.sheen?"#define USE_SHEEN":"",a.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",a.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",a.transmission?"#define USE_TRANSMISSION":"",a.transmissionMap?"#define USE_TRANSMISSIONMAP":"",a.thicknessMap?"#define USE_THICKNESSMAP":"",a.vertexTangents&&a.flatShading===!1?"#define USE_TANGENT":"",a.vertexColors||a.instancingColor?"#define USE_COLOR":"",a.vertexAlphas||a.batchingColor?"#define USE_COLOR_ALPHA":"",a.vertexUv1s?"#define USE_UV1":"",a.vertexUv2s?"#define USE_UV2":"",a.vertexUv3s?"#define USE_UV3":"",a.pointsUvs?"#define USE_POINTS_UV":"",a.gradientMap?"#define USE_GRADIENTMAP":"",a.flatShading?"#define FLAT_SHADED":"",a.doubleSided?"#define DOUBLE_SIDED":"",a.flipSided?"#define FLIP_SIDED":"",a.shadowMapEnabled?"#define USE_SHADOWMAP":"",a.shadowMapEnabled?"#define "+g:"",a.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",a.numLightProbes>0?"#define USE_LIGHT_PROBES":"",a.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",a.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",a.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",a.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",a.toneMapping!==la?"#define TONE_MAPPING":"",a.toneMapping!==la?pe.tonemapping_pars_fragment:"",a.toneMapping!==la?OT("toneMapping",a.toneMapping):"",a.dithering?"#define DITHERING":"",a.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,UT("linearToOutputTexel",a.outputColorSpace),PT(),a.useDepthPacking?"#define DEPTH_PACKING "+a.depthPacking:"",`
`].filter(bo).join(`
`)),d=pd(d),d=Ag(d,a),d=Rg(d,a),h=pd(h),h=Ag(h,a),h=Rg(h,a),d=Cg(d),h=Cg(h),a.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,N=[v,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,E=["#define varying in",a.glslVersion===Tm?"":"layout(location = 0) out highp vec4 pc_fragColor;",a.glslVersion===Tm?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);const D=x+N+d,I=x+E+h,U=yg(u,u.VERTEX_SHADER,D),z=yg(u,u.FRAGMENT_SHADER,I);u.attachShader(R,U),u.attachShader(R,z),a.index0AttributeName!==void 0?u.bindAttribLocation(R,0,a.index0AttributeName):a.hasPositionAttribute===!0&&u.bindAttribLocation(R,0,"position"),u.linkProgram(R);function O(V){if(o.debug.checkShaderErrors){const Y=u.getProgramInfoLog(R)||"",rt=u.getShaderInfoLog(U)||"",ft=u.getShaderInfoLog(z)||"",F=Y.trim(),j=rt.trim(),X=ft.trim();let k=!0,lt=!0;if(u.getProgramParameter(R,u.LINK_STATUS)===!1)if(k=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(u,R,U,z);else{const nt=bg(u,U,"vertex"),ut=bg(u,z,"fragment");we("WebGLProgram: Shader Error "+u.getError()+" - VALIDATE_STATUS "+u.getProgramParameter(R,u.VALIDATE_STATUS)+`

Material Name: `+V.name+`
Material Type: `+V.type+`

Program Info Log: `+F+`
`+nt+`
`+ut)}else F!==""?oe("WebGLProgram: Program Info Log:",F):(j===""||X==="")&&(lt=!1);lt&&(V.diagnostics={runnable:k,programLog:F,vertexShader:{log:j,prefix:N},fragmentShader:{log:X,prefix:E}})}u.deleteShader(U),u.deleteShader(z),M=new ou(u,R),w=BT(u,R)}let M;this.getUniforms=function(){return M===void 0&&O(this),M};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let J=a.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return J===!1&&(J=u.getProgramParameter(R,CT)),J},this.destroy=function(){s.releaseStatesOfProgram(this),u.deleteProgram(R),this.program=void 0},this.type=a.shaderType,this.name=a.shaderName,this.id=wT++,this.cacheKey=e,this.usedTimes=1,this.program=R,this.vertexShader=U,this.fragmentShader=z,this}let QT=0;class JT{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,a,s){const u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(s)===!1&&(u.add(s),s.usedTimes++),this}remove(e){const a=this.materialCache.get(e);for(const s of a)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const a=this.materialCache;let s=a.get(e);return s===void 0&&(s=new Set,a.set(e,s)),s}_getShaderStage(e){const a=this.shaderCache;let s=a.get(e);return s===void 0&&(s=new jT(e),a.set(e,s)),s}}class jT{constructor(e){this.id=QT++,this.code=e,this.usedTimes=0}}function $T(o){return o===xr||o===Cl||o===wl}function tb(o,e,a,s,u,f){const d=new Om,h=new JT,g=new Set,m=[],S=new Map,_=s.logarithmicDepthBuffer,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return g.add(M),M===0?"uv":`uv${M}`}function R(M,w,J,V,Y,rt){const ft=V.fog,F=Y.geometry,j=M.isMeshStandardMaterial||M.isMeshLambertMaterial||M.isMeshPhongMaterial?V.environment:null,X=M.isMeshStandardMaterial||M.isMeshLambertMaterial&&!M.envMap||M.isMeshPhongMaterial&&!M.envMap,k=e.get(M.envMap||j,X),lt=v[M.type];let nt=s.precision;M.precision!==null&&(nt=s.getMaxPrecision(M.precision),nt!==M.precision&&oe("WebGLProgram.getParameters:",M.precision,"not supported, using",nt,"instead."));const ut=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,xt=ut!==void 0?ut.length:0;let Vt=0;F.morphAttributes.position!==void 0&&(Vt=1),F.morphAttributes.normal!==void 0&&(Vt=2),F.morphAttributes.color!==void 0&&(Vt=3);let jt,C,Q,St;if(lt){const Bt=Zi[lt];jt=Bt.vertexShader,C=Bt.fragmentShader}else{jt=M.vertexShader,C=M.fragmentShader;const Bt=h.getVertexShaderStage(M),Ne=h.getFragmentShaderStage(M);h.update(M,Bt,Ne),Q=Bt.id,St=Ne.id}const Et=o.getRenderTarget(),yt=o.state.buffers.depth.getReversed(),Ft=Y.isInstancedMesh===!0,te=Y.isBatchedMesh===!0,Mt=!!M.map,Ht=!!M.matcap,ve=!!k,me=ve&&k.isPMREMTexture===!0,Qe=!!M.aoMap,Pe=!!M.lightMap,Ce=!!M.bumpMap&&M.wireframe===!1,ee=!!M.normalMap,un=!!M.displacementMap,Je=!!M.emissiveMap,cn=!!M.metalnessMap,Cn=!!M.roughnessMap,wn=M.anisotropy>0,W=M.clearcoat>0,Bn=M.diffuseRoughness>0,Be=M.dispersion>0,Xe=M.retroreflectivity>0,Pt=M.iridescence>0,ke=M.sheen>0,Jt=M.transmission>0,ae=wn&&!!M.anisotropyMap,L=W&&!!M.clearcoatMap,T=W&&!!M.clearcoatNormalMap,tt=W&&!!M.clearcoatRoughnessMap,bt=Bn&&!!M.diffuseRoughnessMap,vt=Pt&&!!M.iridescenceMap,wt=Pt&&!!M.iridescenceThicknessMap,Lt=ke&&!!M.sheenColorMap,dt=ke&&!!M.sheenRoughnessMap,mt=!!M.specularMap,Dt=!!M.specularColorMap,B=!!M.specularIntensityMap,pt=Jt&&!!M.transmissionMap,ht=Jt&&!!M.thicknessMap,Nt=!!M.gradientMap,At=!!M.alphaMap,Ut=M.alphaTest>0,Kt=!!M.alphaHash,$t=!!M.extensions;let Tt=la;M.toneMapped&&(Et===null||Et.isXRRenderTarget===!0)&&(Tt=o.toneMapping);const kt=me?k.isCompressedCubeTexture?k.image[0].mipmaps:k.mipmaps:null,ue={shaderID:lt,shaderType:M.type,shaderName:M.name,vertexShader:jt,fragmentShader:C,defines:M.defines,customVertexShaderID:Q,customFragmentShaderID:St,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:nt,batching:te,batchingColor:te&&Y._colorsTexture!==null,instancing:Ft,instancingColor:Ft&&Y.instanceColor!==null,instancingMorph:Ft&&Y.morphTexture!==null,outputColorSpace:Et===null?o.outputColorSpace:Et.isXRRenderTarget===!0?Et.texture.colorSpace:Te.workingColorSpace,alphaToCoverage:!!M.alphaToCoverage,map:Mt,matcap:Ht,envMap:ve,envMapMode:ve&&k.mapping,envMapPMREM:me,envMapMaxLod:me?kt.length-1:null,envMapSize:me?kt[0].width:null,aoMap:Qe,lightMap:Pe,bumpMap:Ce,normalMap:ee,displacementMap:un,emissiveMap:Je,normalMapObjectSpace:ee&&M.normalMapType===Sx,normalMapTangentSpace:ee&&M.normalMapType===xm,packedNormalMap:ee&&M.normalMapType===xm&&$T(M.normalMap.format),metalnessMap:cn,roughnessMap:Cn,anisotropy:wn,anisotropyMap:ae,clearcoat:W,clearcoatMap:L,clearcoatNormalMap:T,clearcoatRoughnessMap:tt,diffuseRoughness:Bn,diffuseRoughnessMap:bt,dispersion:Be,retroreflection:Xe,iridescence:Pt,iridescenceMap:vt,iridescenceThicknessMap:wt,sheen:ke,sheenColorMap:Lt,sheenRoughnessMap:dt,specularMap:mt,specularColorMap:Dt,specularIntensityMap:B,transmission:Jt,transmissionMap:pt,thicknessMap:ht,gradientMap:Nt,opaque:M.transparent===!1&&M.blending===fo&&M.alphaToCoverage===!1,alphaMap:At,alphaTest:Ut,alphaHash:Kt,combine:M.combine,mapUv:Mt&&y(M.map.channel),aoMapUv:Qe&&y(M.aoMap.channel),lightMapUv:Pe&&y(M.lightMap.channel),bumpMapUv:Ce&&y(M.bumpMap.channel),normalMapUv:ee&&y(M.normalMap.channel),displacementMapUv:un&&y(M.displacementMap.channel),emissiveMapUv:Je&&y(M.emissiveMap.channel),metalnessMapUv:cn&&y(M.metalnessMap.channel),roughnessMapUv:Cn&&y(M.roughnessMap.channel),anisotropyMapUv:ae&&y(M.anisotropyMap.channel),clearcoatMapUv:L&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:T&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&y(M.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:bt&&y(M.diffuseRoughnessMap.channel),iridescenceMapUv:vt&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:wt&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:dt&&y(M.sheenRoughnessMap.channel),specularMapUv:mt&&y(M.specularMap.channel),specularColorMapUv:Dt&&y(M.specularColorMap.channel),specularIntensityMapUv:B&&y(M.specularIntensityMap.channel),transmissionMapUv:pt&&y(M.transmissionMap.channel),thicknessMapUv:ht&&y(M.thicknessMap.channel),alphaMapUv:At&&y(M.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(ee||wn),vertexNormals:!!F.attributes.normal,vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:Y.isPoints===!0&&!!F.attributes.uv&&(Mt||At),fog:!!ft,useFog:M.fog===!0,fogExp2:!!ft&&ft.isFogExp2,flatShading:M.wireframe===!1&&(M.flatShading===!0||F.attributes.normal===void 0&&ee===!1&&(M.isMeshLambertMaterial||M.isMeshPhongMaterial||M.isMeshStandardMaterial||M.isMeshPhysicalMaterial)),sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:_,reversedDepthBuffer:yt,skinning:Y.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:Vt,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:rt.filter(Bt=>Bt.texture!==null).length,numClippingPlanes:f.numPlanes,numClipIntersection:f.numIntersection,dithering:M.dithering,shadowMapEnabled:o.shadowMap.enabled&&J.length>0,shadowMapType:o.shadowMap.type,toneMapping:Tt,decodeVideoTexture:Mt&&M.map.isVideoTexture===!0&&Te.getTransfer(M.map.colorSpace)===ze,decodeVideoTextureEmissive:Je&&M.emissiveMap.isVideoTexture===!0&&Te.getTransfer(M.emissiveMap.colorSpace)===ze,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===oa,flipSided:M.side===Hn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:$t&&M.extensions.clipCullDistance===!0&&a.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&M.extensions.multiDraw===!0||te)&&a.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:a.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ue.vertexUv1s=g.has(1),ue.vertexUv2s=g.has(2),ue.vertexUv3s=g.has(3),g.clear(),ue}function N(M){const w=[];if(M.shaderID?w.push(M.shaderID):(w.push(M.customVertexShaderID),w.push(M.customFragmentShaderID)),M.defines!==void 0)for(const J in M.defines)w.push(J),w.push(M.defines[J]);return M.isRawShaderMaterial===!1&&(E(w,M),x(w,M),w.push(o.outputColorSpace)),w.push(M.customProgramCacheKey),w.join()}function E(M,w){M.push(w.precision),M.push(w.outputColorSpace),M.push(w.envMapMode),M.push(w.envMapPMREM),M.push(w.envMapMaxLod),M.push(w.envMapSize),M.push(w.mapUv),M.push(w.alphaMapUv),M.push(w.lightMapUv),M.push(w.aoMapUv),M.push(w.bumpMapUv),M.push(w.normalMapUv),M.push(w.displacementMapUv),M.push(w.emissiveMapUv),M.push(w.metalnessMapUv),M.push(w.roughnessMapUv),M.push(w.anisotropyMapUv),M.push(w.clearcoatMapUv),M.push(w.clearcoatNormalMapUv),M.push(w.clearcoatRoughnessMapUv),M.push(w.diffuseRoughnessMapUv),M.push(w.iridescenceMapUv),M.push(w.iridescenceThicknessMapUv),M.push(w.sheenColorMapUv),M.push(w.sheenRoughnessMapUv),M.push(w.specularMapUv),M.push(w.specularColorMapUv),M.push(w.specularIntensityMapUv),M.push(w.transmissionMapUv),M.push(w.thicknessMapUv),M.push(w.combine),M.push(w.fogExp2),M.push(w.sizeAttenuation),M.push(w.morphTargetsCount),M.push(w.numSunLights),M.push(w.numDirLights),M.push(w.numPointLights),M.push(w.numSpotLights),M.push(w.numSpotLightMaps),M.push(w.numHemiLights),M.push(w.numRectAreaLights),M.push(w.numSunLightShadows),M.push(w.numDirLightShadows),M.push(w.numPointLightShadows),M.push(w.numSpotLightShadows),M.push(w.numSpotLightShadowsWithMaps),M.push(w.numLightProbes),M.push(w.numLightProbeGrids),M.push(w.shadowMapType),M.push(w.toneMapping),M.push(w.numClippingPlanes),M.push(w.numClipIntersection),M.push(w.depthPacking)}function x(M,w){d.disableAll(),w.instancing&&d.enable(0),w.instancingColor&&d.enable(1),w.instancingMorph&&d.enable(2),w.matcap&&d.enable(3),w.envMap&&d.enable(4),w.normalMapObjectSpace&&d.enable(5),w.normalMapTangentSpace&&d.enable(6),w.clearcoat&&d.enable(7),w.iridescence&&d.enable(8),w.alphaTest&&d.enable(9),w.vertexColors&&d.enable(10),w.vertexAlphas&&d.enable(11),w.vertexUv1s&&d.enable(12),w.vertexUv2s&&d.enable(13),w.vertexUv3s&&d.enable(14),w.vertexTangents&&d.enable(15),w.anisotropy&&d.enable(16),w.alphaHash&&d.enable(17),w.batching&&d.enable(18),w.dispersion&&d.enable(19),w.retroreflection&&d.enable(24),w.diffuseRoughness&&d.enable(25),w.batchingColor&&d.enable(20),w.gradientMap&&d.enable(21),w.packedNormalMap&&d.enable(22),w.vertexNormals&&d.enable(23),M.push(d.mask),d.disableAll(),w.fog&&d.enable(0),w.useFog&&d.enable(1),w.flatShading&&d.enable(2),w.logarithmicDepthBuffer&&d.enable(3),w.reversedDepthBuffer&&d.enable(4),w.skinning&&d.enable(5),w.morphTargets&&d.enable(6),w.morphNormals&&d.enable(7),w.morphColors&&d.enable(8),w.premultipliedAlpha&&d.enable(9),w.shadowMapEnabled&&d.enable(10),w.doubleSided&&d.enable(11),w.flipSided&&d.enable(12),w.useDepthPacking&&d.enable(13),w.dithering&&d.enable(14),w.transmission&&d.enable(15),w.sheen&&d.enable(16),w.opaque&&d.enable(17),w.pointsUvs&&d.enable(18),w.decodeVideoTexture&&d.enable(19),w.decodeVideoTextureEmissive&&d.enable(20),w.alphaToCoverage&&d.enable(21),w.numLightProbeGrids>0&&d.enable(22),w.hasPositionAttribute&&d.enable(23),M.push(d.mask)}function D(M){const w=v[M.type];let J;if(w){const V=Zi[w];J=sM.clone(V.uniforms)}else J=M.uniforms;return J}function I(M,w){let J=S.get(w);return J!==void 0?++J.usedTimes:(J=new KT(o,w,M,u),m.push(J),S.set(w,J)),J}function U(M){if(--M.usedTimes===0){const w=m.indexOf(M);m[w]=m[m.length-1],m.pop(),S.delete(M.cacheKey),M.destroy()}}function z(M){h.remove(M)}function O(){h.dispose()}return{getParameters:R,getProgramCacheKey:N,getUniforms:D,acquireProgram:I,releaseProgram:U,releaseShaderCache:z,programs:m,dispose:O}}function eb(){let o=new WeakMap;function e(d){return o.has(d)}function a(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function u(d,h,g){o.get(d)[h]=g}function f(){o=new WeakMap}return{has:e,get:a,remove:s,update:u,dispose:f}}function nb(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.material.id!==e.material.id?o.material.id-e.material.id:o.materialVariant!==e.materialVariant?o.materialVariant-e.materialVariant:o.z!==e.z?o.z-e.z:o.id-e.id}function Dg(o,e){return o.groupOrder!==e.groupOrder?o.groupOrder-e.groupOrder:o.renderOrder!==e.renderOrder?o.renderOrder-e.renderOrder:o.z!==e.z?e.z-o.z:o.id-e.id}function Ng(){const o=[];let e=0;const a=[],s=[],u=[];function f(){e=0,a.length=0,s.length=0,u.length=0}function d(v){let y=0;return v.isInstancedMesh&&(y+=2),v.isSkinnedMesh&&(y+=1),y}function h(v,y,R,N,E,x){let D=o[e];return D===void 0?(D={id:v.id,object:v,geometry:y,material:R,materialVariant:d(v),groupOrder:N,renderOrder:v.renderOrder,z:E,group:x},o[e]=D):(D.id=v.id,D.object=v,D.geometry=y,D.material=R,D.materialVariant=d(v),D.groupOrder=N,D.renderOrder=v.renderOrder,D.z=E,D.group=x),e++,D}function g(v,y,R,N,E,x,D){D.reversedDepth===!0&&(E=-E);const I=h(v,y,R,N,E,x);R.transmission>0?s.push(I):R.transparent===!0?u.push(I):a.push(I)}function m(v,y,R,N,E,x){const D=h(v,y,R,N,E,x);R.transmission>0?s.unshift(D):R.transparent===!0?u.unshift(D):a.unshift(D)}function S(v,y){a.length>1&&a.sort(v||nb),s.length>1&&s.sort(y||Dg),u.length>1&&u.sort(y||Dg)}function _(){for(let v=e,y=o.length;v<y;v++){const R=o[v];if(R.id===null)break;R.id=null,R.object=null,R.geometry=null,R.material=null,R.group=null}}return{opaque:a,transmissive:s,transparent:u,init:f,push:g,unshift:m,finish:_,sort:S}}function ib(){let o=new WeakMap;function e(s,u){const f=o.get(s);let d;return f===void 0?(d=new Ng,o.set(s,[d])):u>=f.length?(d=new Ng,f.push(d)):d=f[u],d}function a(){o=new WeakMap}return{get:e,dispose:a}}function ab(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let a;switch(e.type){case"SunLight":case"DirectionalLight":a={direction:new ct,color:new Oe};break;case"SpotLight":a={position:new ct,direction:new ct,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":a={position:new ct,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":a={direction:new ct,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":a={color:new Oe,position:new ct,halfWidth:new ct,halfHeight:new ct};break}return o[e.id]=a,a}}}function rb(){const o={};return{get:function(e){if(o[e.id]!==void 0)return o[e.id];let a;switch(e.type){case"SunLight":case"DirectionalLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"SpotLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De};break;case"PointLight":a={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new De,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[e.id]=a,a}}}let sb=0;function ob(o,e){return(e.castShadow?2:0)-(o.castShadow?2:0)+(e.map?1:0)-(o.map?1:0)}function lb(o){const e=new ab,a=rb(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let m=0;m<9;m++)s.probe.push(new ct);const u=new ct,f=new ln,d=new ln;function h(m){let S=0,_=0,v=0;for(let rt=0;rt<9;rt++)s.probe[rt].set(0,0,0);let y=0,R=0,N=0,E=0,x=0,D=0,I=0,U=0,z=0,O=0,M=0,w=0,J=0,V=0;m.sort(ob);for(let rt=0,ft=m.length;rt<ft;rt++){const F=m[rt],j=F.color,X=F.intensity,k=F.distance;let lt=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===xr?lt=F.shadow.map.texture:lt=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)S+=j.r*X,_+=j.g*X,v+=j.b*X;else if(F.isLightProbe){for(let nt=0;nt<9;nt++)s.probe[nt].addScaledVector(F.sh.coefficients[nt],X);V++}else if(F.isSunLight){const nt=e.get(F);if(nt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ut=F.shadow,xt=a.get(F);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize.copy(ut.mapSize).multiply(ut.getFrameExtents()),s.sunShadow[R]=xt,s.sunShadowMap[R]=lt;const Vt=ut.getViewportCount();for(let jt=0;jt<Vt;jt++)s.sunShadowMatrix[N+jt]=ut.getMatrix(jt),s.sunShadowCascade[N+jt]=ut._cascadeData[jt];N+=Vt,R++}s.sun[y]=nt,y++}else if(F.isDirectionalLight){const nt=e.get(F);if(nt.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const ut=F.shadow,xt=a.get(F);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,s.directionalShadow[E]=xt,s.directionalShadowMap[E]=lt,s.directionalShadowMatrix[E]=F.shadow.matrix,z++}s.directional[E]=nt,E++}else if(F.isSpotLight){const nt=e.get(F);nt.position.setFromMatrixPosition(F.matrixWorld),nt.color.copy(j).multiplyScalar(X),nt.distance=k,nt.coneCos=Math.cos(F.angle),nt.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),nt.decay=F.decay,s.spot[D]=nt;const ut=F.shadow;if(F.map&&(s.spotLightMap[w]=F.map,w++,ut.updateMatrices(F),F.castShadow&&J++),s.spotLightMatrix[D]=ut.matrix,F.castShadow){const xt=a.get(F);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,s.spotShadow[D]=xt,s.spotShadowMap[D]=lt,M++}D++}else if(F.isRectAreaLight){const nt=e.get(F);nt.color.copy(j).multiplyScalar(X),nt.halfWidth.set(F.width*.5,0,0),nt.halfHeight.set(0,F.height*.5,0),s.rectArea[I]=nt,I++}else if(F.isPointLight){const nt=e.get(F);if(nt.color.copy(F.color).multiplyScalar(F.intensity),nt.distance=F.distance,nt.decay=F.decay,F.castShadow){const ut=F.shadow,xt=a.get(F);xt.shadowIntensity=ut.intensity,xt.shadowBias=ut.bias,xt.shadowNormalBias=ut.normalBias,xt.shadowRadius=ut.radius,xt.shadowMapSize=ut.mapSize,xt.shadowCameraNear=ut.camera.near,xt.shadowCameraFar=ut.camera.far,s.pointShadow[x]=xt,s.pointShadowMap[x]=lt,s.pointShadowMatrix[x]=F.shadow.matrix,O++}s.point[x]=nt,x++}else if(F.isHemisphereLight){const nt=e.get(F);nt.skyColor.copy(F.color).multiplyScalar(X),nt.groundColor.copy(F.groundColor).multiplyScalar(X),s.hemi[U]=nt,U++}}I>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Gt.LTC_FLOAT_1,s.rectAreaLTC2=Gt.LTC_FLOAT_2):(s.rectAreaLTC1=Gt.LTC_HALF_1,s.rectAreaLTC2=Gt.LTC_HALF_2)),s.ambient[0]=S,s.ambient[1]=_,s.ambient[2]=v;const Y=s.hash;(Y.sunLength!==y||Y.directionalLength!==E||Y.pointLength!==x||Y.spotLength!==D||Y.rectAreaLength!==I||Y.hemiLength!==U||Y.numSunShadows!==R||Y.numDirectionalShadows!==z||Y.numPointShadows!==O||Y.numSpotShadows!==M||Y.numSpotMaps!==w||Y.numLightProbes!==V)&&(s.sun.length=y,s.directional.length=E,s.spot.length=D,s.rectArea.length=I,s.point.length=x,s.hemi.length=U,s.sunShadow.length=R,s.sunShadowMap.length=R,s.sunShadowMatrix.length=N,s.sunShadowCascade.length=N,s.directionalShadow.length=z,s.directionalShadowMap.length=z,s.directionalShadowMatrix.length=z,s.pointShadow.length=O,s.pointShadowMap.length=O,s.pointShadowMatrix.length=O,s.spotShadow.length=M,s.spotShadowMap.length=M,s.spotLightMatrix.length=M+w-J,s.spotLightMap.length=w,s.numSpotLightShadowsWithMaps=J,s.numLightProbes=V,Y.sunLength=y,Y.directionalLength=E,Y.pointLength=x,Y.spotLength=D,Y.rectAreaLength=I,Y.hemiLength=U,Y.numSunShadows=R,Y.numDirectionalShadows=z,Y.numPointShadows=O,Y.numSpotShadows=M,Y.numSpotMaps=w,Y.numLightProbes=V,s.version=sb++)}function g(m,S){let _=0,v=0,y=0,R=0,N=0,E=0;const x=S.matrixWorldInverse;for(let D=0,I=m.length;D<I;D++){const U=m[D];if(U.isSunLight){const z=s.sun[_];z.direction.setFromMatrixPosition(U.matrixWorld),z.direction.transformDirection(x),_++}else if(U.isDirectionalLight){const z=s.directional[v];z.direction.setFromMatrixPosition(U.matrixWorld),u.setFromMatrixPosition(U.target.matrixWorld),z.direction.sub(u),z.direction.transformDirection(x),v++}else if(U.isSpotLight){const z=s.spot[R];z.position.setFromMatrixPosition(U.matrixWorld),z.position.applyMatrix4(x),z.direction.setFromMatrixPosition(U.matrixWorld),u.setFromMatrixPosition(U.target.matrixWorld),z.direction.sub(u),z.direction.transformDirection(x),R++}else if(U.isRectAreaLight){const z=s.rectArea[N];z.position.setFromMatrixPosition(U.matrixWorld),z.position.applyMatrix4(x),d.identity(),f.copy(U.matrixWorld),f.premultiply(x),d.extractRotation(f),z.halfWidth.set(U.width*.5,0,0),z.halfHeight.set(0,U.height*.5,0),z.halfWidth.applyMatrix4(d),z.halfHeight.applyMatrix4(d),N++}else if(U.isPointLight){const z=s.point[y];z.position.setFromMatrixPosition(U.matrixWorld),z.position.applyMatrix4(x),y++}else if(U.isHemisphereLight){const z=s.hemi[E];z.direction.setFromMatrixPosition(U.matrixWorld),z.direction.transformDirection(x),E++}}}return{setup:h,setupView:g,state:s}}function Ug(o){const e=new lb(o),a=[],s=[],u=[];function f(_){S.camera=_,a.length=0,s.length=0,u.length=0}function d(_){_.isLightProbeGrid?u.push(_):a.push(_)}function h(_){s.push(_)}function g(){e.setup(a),u.sort((_,v)=>_.priority-v.priority||_.id-v.id)}function m(_){e.setupView(a,_)}const S={lightsArray:a,shadowsArray:s,lightProbeGridArray:u,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:f,state:S,setupLights:g,setupLightsView:m,pushLight:d,pushShadow:h}}function ub(o){let e=new WeakMap;function a(u,f=0){const d=e.get(u);let h;return d===void 0?(h=new Ug(o),e.set(u,[h])):f>=d.length?(h=new Ug(o),d.push(h)):h=d[f],h}function s(){e=new WeakMap}return{get:a,dispose:s}}const cb=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,fb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,db=[new ct(1,0,0),new ct(-1,0,0),new ct(0,1,0),new ct(0,-1,0),new ct(0,0,1),new ct(0,0,-1)],hb=[new ct(0,-1,0),new ct(0,-1,0),new ct(0,0,1),new ct(0,0,-1),new ct(0,-1,0),new ct(0,-1,0)],Lg=new ln,Ao=new ct,md=new ct;function pb(o,e,a){let s=new $l;const u=new De,f=new De,d=new an,h=new cM,g=new fM,m={},S=a.maxTextureSize,_={[Sr]:Hn,[Hn]:Sr,[oa]:oa},v=new Va({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new De},radius:{value:4}},vertexShader:cb,fragmentShader:fb}),y=v.clone();y.defines.HORIZONTAL_PASS=1;const R=new Ha;R.setAttribute("position",new br(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const N=new qi(R,v),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ml;let x=this.type;this.render=function(O,M,w){if(E.enabled===!1||E.autoUpdate===!1&&E.needsUpdate===!1||O.length===0)return;this.type===QS&&(oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ml);const J=o.getRenderTarget(),V=o.getActiveCubeFace(),Y=o.getActiveMipmapLevel(),rt=o.state;rt.setBlending(Qr),rt.buffers.depth.getReversed()===!0?rt.buffers.color.setClear(0,0,0,0):rt.buffers.color.setClear(1,1,1,1),rt.buffers.depth.setTest(!0),rt.setScissorTest(!1);const ft=x!==this.type;ft&&M.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(j=>j.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,j=O.length;F<j;F++){const X=O[F],k=X.shadow;if(k===void 0){oe("WebGLShadowMap:",X,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;u.copy(k.mapSize);const lt=k.getFrameExtents();u.multiply(lt),f.copy(k.mapSize),(u.x>S||u.y>S)&&(u.x>S&&(f.x=Math.floor(S/lt.x),u.x=f.x*lt.x,k.mapSize.x=f.x),u.y>S&&(f.y=Math.floor(S/lt.y),u.y=f.y*lt.y,k.mapSize.y=f.y));const nt=o.state.buffers.depth.getReversed();if(k.camera._reversedDepth=nt,k.map===null||ft===!0){if(k.map!==null&&(k.map.depthTexture!==null&&(k.map.depthTexture.dispose(),k.map.depthTexture=null),k.map.dispose()),this.type===co){if(X.isPointLight){oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}k.map=new Wi(u.x,u.y,{format:xr,type:Xi,minFilter:Yn,magFilter:Yn,generateMipmaps:!1}),k.map.texture.name=X.name+".shadowMap",k.map.depthTexture=new hs(u.x,u.y,Vi),k.map.depthTexture.name=X.name+".shadowMapDepth",k.map.depthTexture.format=La,k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Rn,k.map.depthTexture.magFilter=Rn}else X.isPointLight?(k.map=new dd(u.x),k.map.depthTexture=new Km(u.x,Gi)):(k.map=new Wi(u.x,u.y),k.map.depthTexture=new hs(u.x,u.y,Gi)),k.map.depthTexture.name=X.name+".shadowMap",k.map.depthTexture.format=La,this.type===Ml?(k.map.depthTexture.compareFunction=nt?Em:Mm,k.map.depthTexture.minFilter=Yn,k.map.depthTexture.magFilter=Yn):(k.map.depthTexture.compareFunction=null,k.map.depthTexture.minFilter=Rn,k.map.depthTexture.magFilter=Rn);k.camera.updateProjectionMatrix()}k.map.isWebGLCubeRenderTarget!==!0&&(k.map.width!==u.x||k.map.height!==u.y)&&k.map.setSize(u.x,u.y);const ut=k.map.isWebGLCubeRenderTarget?6:k.getViewportCount();X.isPointLight!==!0&&k.updateMatrices(X,w);const xt=(k.camera.layers.mask&4294967294)!==0?k.camera.layers:w.layers;for(let Vt=0;Vt<ut;Vt++){const jt=k.getCamera(Vt);if(X.isPointLight){const C=k.camera,Q=k.matrix,St=X.distance||C.far;St!==C.far&&(C.far=St,C.updateProjectionMatrix()),Ao.setFromMatrixPosition(X.matrixWorld),C.position.copy(Ao),md.copy(C.position),md.add(db[Vt]),C.up.copy(hb[Vt]),C.lookAt(md),C.updateMatrixWorld(),Q.makeTranslation(-Ao.x,-Ao.y,-Ao.z),Lg.multiplyMatrices(C.projectionMatrix,C.matrixWorldInverse),k._frustum.setFromProjectionMatrix(Lg,C.coordinateSystem,C.reversedDepth)}if(k.map.isWebGLCubeRenderTarget)o.setRenderTarget(k.map,Vt),o.clear();else{Vt===0&&(o.setRenderTarget(k.map),o.clear());const C=k.getViewport(Vt);d.set(f.x*C.x,f.y*C.y,f.x*C.z,f.y*C.w),rt.viewport(d)}s=k.getFrustum(Vt),U(M,w,jt,X,xt,this.type)}k.isPointLightShadow!==!0&&this.type===co&&D(k,w),k.needsUpdate=!1}x=this.type,E.needsUpdate=!1,o.setRenderTarget(J,V,Y)};function D(O,M){const w=e.update(N);v.defines.VSM_SAMPLES!==O.blurSamples&&(v.defines.VSM_SAMPLES=O.blurSamples,y.defines.VSM_SAMPLES=O.blurSamples,v.needsUpdate=!0,y.needsUpdate=!0),O.mapPass===null?O.mapPass=new Wi(u.x,u.y,{format:xr,type:Xi}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),v.uniforms.shadow_pass.value=O.map.depthTexture,v.uniforms.resolution.value.set(O.map.width,O.map.height),v.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(M,null,w,v,N,null),y.uniforms.shadow_pass.value=O.mapPass.texture,y.uniforms.resolution.value.set(O.map.width,O.map.height),y.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(M,null,w,y,N,null)}function I(O,M,w,J){let V=null;const Y=w.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(Y!==void 0)V=Y;else if(V=w.isPointLight===!0?g:h,o.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const rt=V.uuid,ft=M.uuid;let F=m[rt];F===void 0&&(F={},m[rt]=F);let j=F[ft];j===void 0&&(j=V.clone(),F[ft]=j,M.addEventListener("dispose",z)),V=j}if(V.visible=M.visible,V.wireframe=M.wireframe,J===co?V.side=M.shadowSide!==null?M.shadowSide:M.side:V.side=M.shadowSide!==null?M.shadowSide:_[M.side],V.alphaMap=M.alphaMap,V.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,V.map=M.map,V.clipShadows=M.clipShadows,V.clippingPlanes=M.clippingPlanes,V.clipIntersection=M.clipIntersection,V.displacementMap=M.displacementMap,V.displacementScale=M.displacementScale,V.displacementBias=M.displacementBias,V.wireframeLinewidth=M.wireframeLinewidth,V.linewidth=M.linewidth,w.isPointLight===!0&&V.isMeshDistanceMaterial===!0){const rt=o.properties.get(V);rt.light=w}return V}function U(O,M,w,J,V,Y){if(O.visible===!1)return;if(O.layers.test(V)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&Y===co)&&(!O.frustumCulled||O.intersectsFrustum(s))){O.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,O.matrixWorld);const F=e.update(O),j=O.material;if(Array.isArray(j)){const X=F.groups;for(let k=0,lt=X.length;k<lt;k++){const nt=X[k],ut=j[nt.materialIndex];if(ut&&ut.visible){const xt=I(O,ut,J,Y);O.onBeforeShadow(o,O,M,w,F,xt,nt),o.renderBufferDirect(w,null,F,xt,O,nt),O.onAfterShadow(o,O,M,w,F,xt,nt)}}}else if(j.visible){const X=I(O,j,J,Y);O.onBeforeShadow(o,O,M,w,F,X,null),o.renderBufferDirect(w,null,F,X,O,null),O.onAfterShadow(o,O,M,w,F,X,null)}}const ft=O.children;for(let F=0,j=ft.length;F<j;F++)U(ft[F],M,w,J,V,Y)}function z(O){O.target.removeEventListener("dispose",z);for(const w in m){const J=m[w],V=O.target.uuid;V in J&&(J[V].dispose(),delete J[V])}}}function mb(o,e){function a(){let B=!1;const pt=new an;let ht=null;const Nt=new an(0,0,0,0);return{setMask:function(At){ht!==At&&!B&&(o.colorMask(At,At,At,At),ht=At)},setLocked:function(At){B=At},setClear:function(At,Ut,Kt,$t,Tt){Tt===!0&&(At*=$t,Ut*=$t,Kt*=$t),pt.set(At,Ut,Kt,$t),Nt.equals(pt)===!1&&(o.clearColor(At,Ut,Kt,$t),Nt.copy(pt))},reset:function(){B=!1,ht=null,Nt.set(-1,0,0,0)}}}function s(){let B=!1,pt=!1,ht=null,Nt=null,At=null;return{setReversed:function(Ut){if(pt!==Ut){const Kt=e.get("EXT_clip_control");Ut?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),pt=Ut;const $t=At;At=null,this.setClear($t)}},getReversed:function(){return pt},setTest:function(Ut){Ut?yt(o.DEPTH_TEST):Ft(o.DEPTH_TEST)},setMask:function(Ut){ht!==Ut&&!B&&(o.depthMask(Ut),ht=Ut)},setFunc:function(Ut){if(pt&&(Ut=Dx[Ut]),Nt!==Ut){switch(Ut){case Hc:o.depthFunc(o.NEVER);break;case Gc:o.depthFunc(o.ALWAYS);break;case Vc:o.depthFunc(o.LESS);break;case ho:o.depthFunc(o.LEQUAL);break;case Xc:o.depthFunc(o.EQUAL);break;case kc:o.depthFunc(o.GEQUAL);break;case Wc:o.depthFunc(o.GREATER);break;case qc:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}Nt=Ut}},setLocked:function(Ut){B=Ut},setClear:function(Ut){At!==Ut&&(At=Ut,pt&&(Ut=1-Ut),o.clearDepth(Ut))},reset:function(){B=!1,ht=null,Nt=null,At=null,pt=!1}}}function u(){let B=!1,pt=null,ht=null,Nt=null,At=null,Ut=null,Kt=null,$t=null,Tt=null;return{setTest:function(kt){B||(kt?yt(o.STENCIL_TEST):Ft(o.STENCIL_TEST))},setMask:function(kt){pt!==kt&&!B&&(o.stencilMask(kt),pt=kt)},setFunc:function(kt,ue,Bt){(ht!==kt||Nt!==ue||At!==Bt)&&(o.stencilFunc(kt,ue,Bt),ht=kt,Nt=ue,At=Bt)},setOp:function(kt,ue,Bt){(Ut!==kt||Kt!==ue||$t!==Bt)&&(o.stencilOp(kt,ue,Bt),Ut=kt,Kt=ue,$t=Bt)},setLocked:function(kt){B=kt},setClear:function(kt){Tt!==kt&&(o.clearStencil(kt),Tt=kt)},reset:function(){B=!1,pt=null,ht=null,Nt=null,At=null,Ut=null,Kt=null,$t=null,Tt=null}}}const f=new a,d=new s,h=new u;let g={};const m=new WeakMap;let S={},_={},v={},y=new WeakMap,R=[],N=null,E=!1,x=null,D=null,I=null,U=null,z=null,O=null,M=null,w=new Oe(0,0,0),J=0,V=!1,Y=null,rt=null,ft=null,F=null,j=null;const X=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,lt=0;const nt=o.getParameter(o.VERSION);nt.indexOf("WebGL")!==-1?(lt=parseFloat(/^WebGL (\d)/.exec(nt)[1]),k=lt>=1):nt.indexOf("OpenGL ES")!==-1&&(lt=parseFloat(/^OpenGL ES (\d)/.exec(nt)[1]),k=lt>=2);let ut=null,xt={};const Vt=o.getParameter(o.SCISSOR_BOX),jt=o.getParameter(o.VIEWPORT),C=new an().fromArray(Vt),Q=new an().fromArray(jt);function St(B,pt,ht,Nt){const At=new Uint8Array(4),Ut=o.createTexture();o.bindTexture(B,Ut),o.texParameteri(B,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(B,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Kt=0;Kt<ht;Kt++)B===o.TEXTURE_3D||B===o.TEXTURE_2D_ARRAY?o.texImage3D(pt,0,o.RGBA,1,1,Nt,0,o.RGBA,o.UNSIGNED_BYTE,At):o.texImage2D(pt+Kt,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,At);return Ut}const Et={};Et[o.TEXTURE_2D]=St(o.TEXTURE_2D,o.TEXTURE_2D,1),Et[o.TEXTURE_CUBE_MAP]=St(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),Et[o.TEXTURE_2D_ARRAY]=St(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),Et[o.TEXTURE_3D]=St(o.TEXTURE_3D,o.TEXTURE_3D,1,1),f.setClear(0,0,0,1),d.setClear(1),h.setClear(0),yt(o.DEPTH_TEST),d.setFunc(ho),Ce(!1),ee(tm),yt(o.CULL_FACE),Qe(Qr);function yt(B){S[B]!==!0&&(o.enable(B),S[B]=!0)}function Ft(B){S[B]!==!1&&(o.disable(B),S[B]=!1)}function te(B,pt){return v[B]!==pt?(o.bindFramebuffer(B,pt),v[B]=pt,B===o.DRAW_FRAMEBUFFER&&(v[o.FRAMEBUFFER]=pt),B===o.FRAMEBUFFER&&(v[o.DRAW_FRAMEBUFFER]=pt),!0):!1}function Mt(B,pt){let ht=R,Nt=!1;if(B){ht=y.get(pt),ht===void 0&&(ht=[],y.set(pt,ht));const At=B.textures;if(ht.length!==At.length||ht[0]!==o.COLOR_ATTACHMENT0){for(let Ut=0,Kt=At.length;Ut<Kt;Ut++)ht[Ut]=o.COLOR_ATTACHMENT0+Ut;ht.length=At.length,Nt=!0}}else ht[0]!==o.BACK&&(ht[0]=o.BACK,Nt=!0);Nt&&o.drawBuffers(ht)}function Ht(B){return N!==B?(o.useProgram(B),N=B,!0):!1}const ve={[Jr]:o.FUNC_ADD,[jS]:o.FUNC_SUBTRACT,[$S]:o.FUNC_REVERSE_SUBTRACT};ve[tx]=o.MIN,ve[ex]=o.MAX;const me={[nx]:o.ZERO,[ix]:o.ONE,[ax]:o.SRC_COLOR,[im]:o.SRC_ALPHA,[cx]:o.SRC_ALPHA_SATURATE,[lx]:o.DST_COLOR,[sx]:o.DST_ALPHA,[rx]:o.ONE_MINUS_SRC_COLOR,[am]:o.ONE_MINUS_SRC_ALPHA,[ux]:o.ONE_MINUS_DST_COLOR,[ox]:o.ONE_MINUS_DST_ALPHA,[fx]:o.CONSTANT_COLOR,[dx]:o.ONE_MINUS_CONSTANT_COLOR,[hx]:o.CONSTANT_ALPHA,[px]:o.ONE_MINUS_CONSTANT_ALPHA};function Qe(B,pt,ht,Nt,At,Ut,Kt,$t,Tt,kt){if(B===Qr){E===!0&&(Ft(o.BLEND),E=!1);return}if(E===!1&&(yt(o.BLEND),E=!0),B!==JS){if(B!==x||kt!==V){if((D!==Jr||z!==Jr)&&(o.blendEquation(o.FUNC_ADD),D=Jr,z=Jr),kt)switch(B){case fo:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case El:o.blendFunc(o.ONE,o.ONE);break;case em:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case nm:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:we("WebGLState: Invalid blending: ",B);break}else switch(B){case fo:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case El:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case em:we("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case nm:we("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:we("WebGLState: Invalid blending: ",B);break}I=null,U=null,O=null,M=null,w.set(0,0,0),J=0,x=B,V=kt}return}At=At||pt,Ut=Ut||ht,Kt=Kt||Nt,(pt!==D||At!==z)&&(o.blendEquationSeparate(ve[pt],ve[At]),D=pt,z=At),(ht!==I||Nt!==U||Ut!==O||Kt!==M)&&(o.blendFuncSeparate(me[ht],me[Nt],me[Ut],me[Kt]),I=ht,U=Nt,O=Ut,M=Kt),($t.equals(w)===!1||Tt!==J)&&(o.blendColor($t.r,$t.g,$t.b,Tt),w.copy($t),J=Tt),x=B,V=!1}function Pe(B,pt){B.side===oa?Ft(o.CULL_FACE):yt(o.CULL_FACE);let ht=B.side===Hn;pt&&(ht=!ht),Ce(ht),B.blending===fo&&B.transparent===!1?Qe(Qr):Qe(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),d.setFunc(B.depthFunc),d.setTest(B.depthTest),d.setMask(B.depthWrite),f.setMask(B.colorWrite);const Nt=B.stencilWrite;h.setTest(Nt),Nt&&(h.setMask(B.stencilWriteMask),h.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),h.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),Je(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?yt(o.SAMPLE_ALPHA_TO_COVERAGE):Ft(o.SAMPLE_ALPHA_TO_COVERAGE)}function Ce(B){Y!==B&&(B?o.frontFace(o.CW):o.frontFace(o.CCW),Y=B)}function ee(B){B!==ZS?(yt(o.CULL_FACE),B!==rt&&(B===tm?o.cullFace(o.BACK):B===KS?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Ft(o.CULL_FACE),rt=B}function un(B){B!==ft&&(k&&o.lineWidth(B),ft=B)}function Je(B,pt,ht){B?(yt(o.POLYGON_OFFSET_FILL),(F!==pt||j!==ht)&&(F=pt,j=ht,d.getReversed()&&(pt=-pt,ht=-ht),o.polygonOffset(pt,ht))):Ft(o.POLYGON_OFFSET_FILL)}function cn(B){B?yt(o.SCISSOR_TEST):Ft(o.SCISSOR_TEST)}function Cn(B){B===void 0&&(B=o.TEXTURE0+X-1),ut!==B&&(o.activeTexture(B),ut=B)}function wn(B,pt,ht){ht===void 0&&(ut===null?ht=o.TEXTURE0+X-1:ht=ut);let Nt=xt[ht];Nt===void 0&&(Nt={type:void 0,texture:void 0},xt[ht]=Nt),(Nt.type!==B||Nt.texture!==pt)&&(ut!==ht&&(o.activeTexture(ht),ut=ht),o.bindTexture(B,pt||Et[B]),Nt.type=B,Nt.texture=pt)}function W(){const B=xt[ut];B!==void 0&&B.type!==void 0&&(o.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function Bn(){try{o.compressedTexImage2D(...arguments)}catch(B){we("WebGLState:",B)}}function Be(){try{o.compressedTexImage3D(...arguments)}catch(B){we("WebGLState:",B)}}function Xe(){try{o.texSubImage2D(...arguments)}catch(B){we("WebGLState:",B)}}function Pt(){try{o.texSubImage3D(...arguments)}catch(B){we("WebGLState:",B)}}function ke(){try{o.compressedTexSubImage2D(...arguments)}catch(B){we("WebGLState:",B)}}function Jt(){try{o.compressedTexSubImage3D(...arguments)}catch(B){we("WebGLState:",B)}}function ae(){try{o.texStorage2D(...arguments)}catch(B){we("WebGLState:",B)}}function L(){try{o.texStorage3D(...arguments)}catch(B){we("WebGLState:",B)}}function T(){try{o.texImage2D(...arguments)}catch(B){we("WebGLState:",B)}}function tt(){try{o.texImage3D(...arguments)}catch(B){we("WebGLState:",B)}}function bt(B){return _[B]!==void 0?_[B]:o.getParameter(B)}function vt(B,pt){_[B]!==pt&&(o.pixelStorei(B,pt),_[B]=pt)}function wt(B){C.equals(B)===!1&&(o.scissor(B.x,B.y,B.z,B.w),C.copy(B))}function Lt(B){Q.equals(B)===!1&&(o.viewport(B.x,B.y,B.z,B.w),Q.copy(B))}function dt(B,pt){let ht=m.get(pt);ht===void 0&&(ht=new WeakMap,m.set(pt,ht));let Nt=ht.get(B);Nt===void 0&&(Nt=o.getUniformBlockIndex(pt,B.name),o.uniformBlockBinding(pt,Nt,Nt),ht.set(B,Nt))}function mt(B,pt,ht){const At=m.get(pt).get(B);g[At]!==ht&&(o.bindBufferBase(o.UNIFORM_BUFFER,At,ht),g[At]=ht)}function Dt(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),S={},_={},ut=null,xt={},v={},g={},y=new WeakMap,R=[],N=null,E=!1,x=null,D=null,I=null,U=null,z=null,O=null,M=null,w=new Oe(0,0,0),J=0,V=!1,Y=null,rt=null,ft=null,F=null,j=null,C.set(0,0,o.canvas.width,o.canvas.height),Q.set(0,0,o.canvas.width,o.canvas.height),f.reset(),d.reset(),h.reset()}return{buffers:{color:f,depth:d,stencil:h},enable:yt,disable:Ft,bindFramebuffer:te,drawBuffers:Mt,useProgram:Ht,setBlending:Qe,setMaterial:Pe,setFlipSided:Ce,setCullFace:ee,setLineWidth:un,setPolygonOffset:Je,setScissorTest:cn,activeTexture:Cn,bindTexture:wn,unbindTexture:W,compressedTexImage2D:Bn,compressedTexImage3D:Be,texImage2D:T,texImage3D:tt,pixelStorei:vt,getParameter:bt,updateUBOMapping:dt,uniformBlockBinding:mt,texStorage2D:ae,texStorage3D:L,texSubImage2D:Xe,texSubImage3D:Pt,compressedTexSubImage2D:ke,compressedTexSubImage3D:Jt,scissor:wt,viewport:Lt,reset:Dt}}function gb(o,e,a,s,u,f,d){const h=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,g=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),m=new De,S=new WeakMap,_=new Set;let v;const y=new WeakMap,R=new Set,N=new FinalizationRegistry(L=>R.delete(L));let E=!1;try{E=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(L,T){return E?new OffscreenCanvas(L,T):Ll("canvas")}function D(L,T,tt){let bt=1;const vt=ae(L);if((vt.width>tt||vt.height>tt)&&(bt=tt/Math.max(vt.width,vt.height)),bt<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const wt=Math.floor(bt*vt.width),Lt=Math.floor(bt*vt.height);v===void 0&&(v=x(wt,Lt));const dt=T?x(wt,Lt):v;return dt.width=wt,dt.height=Lt,dt.getContext("2d").drawImage(L,0,0,wt,Lt),oe("WebGLRenderer: Texture has been resized from ("+vt.width+"x"+vt.height+") to ("+wt+"x"+Lt+")."),dt}else return"data"in L&&oe("WebGLRenderer: Image in DataTexture is too big ("+vt.width+"x"+vt.height+")."),L;return L}function I(L){return L.generateMipmaps}function U(L){o.generateMipmap(L)}function z(L){return L.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?o.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(L,T,tt,bt,vt,wt=!1){if(L!==null){if(o[L]!==void 0)return o[L];oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let Lt;bt&&(Lt=e.get("EXT_texture_norm16"),Lt||oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let dt=T;if(T===o.RED&&(tt===o.FLOAT&&(dt=o.R32F),tt===o.HALF_FLOAT&&(dt=o.R16F),tt===o.UNSIGNED_BYTE&&(dt=o.R8),tt===o.UNSIGNED_SHORT&&Lt&&(dt=Lt.R16_EXT),tt===o.SHORT&&Lt&&(dt=Lt.R16_SNORM_EXT)),T===o.RED_INTEGER&&(tt===o.UNSIGNED_BYTE&&(dt=o.R8UI),tt===o.UNSIGNED_SHORT&&(dt=o.R16UI),tt===o.UNSIGNED_INT&&(dt=o.R32UI),tt===o.BYTE&&(dt=o.R8I),tt===o.SHORT&&(dt=o.R16I),tt===o.INT&&(dt=o.R32I)),T===o.RG&&(tt===o.FLOAT&&(dt=o.RG32F),tt===o.HALF_FLOAT&&(dt=o.RG16F),tt===o.UNSIGNED_BYTE&&(dt=o.RG8),tt===o.UNSIGNED_SHORT&&Lt&&(dt=Lt.RG16_EXT),tt===o.SHORT&&Lt&&(dt=Lt.RG16_SNORM_EXT)),T===o.RG_INTEGER&&(tt===o.UNSIGNED_BYTE&&(dt=o.RG8UI),tt===o.UNSIGNED_SHORT&&(dt=o.RG16UI),tt===o.UNSIGNED_INT&&(dt=o.RG32UI),tt===o.BYTE&&(dt=o.RG8I),tt===o.SHORT&&(dt=o.RG16I),tt===o.INT&&(dt=o.RG32I)),T===o.RGB_INTEGER&&(tt===o.UNSIGNED_BYTE&&(dt=o.RGB8UI),tt===o.UNSIGNED_SHORT&&(dt=o.RGB16UI),tt===o.UNSIGNED_INT&&(dt=o.RGB32UI),tt===o.BYTE&&(dt=o.RGB8I),tt===o.SHORT&&(dt=o.RGB16I),tt===o.INT&&(dt=o.RGB32I)),T===o.RGBA_INTEGER&&(tt===o.UNSIGNED_BYTE&&(dt=o.RGBA8UI),tt===o.UNSIGNED_SHORT&&(dt=o.RGBA16UI),tt===o.UNSIGNED_INT&&(dt=o.RGBA32UI),tt===o.BYTE&&(dt=o.RGBA8I),tt===o.SHORT&&(dt=o.RGBA16I),tt===o.INT&&(dt=o.RGBA32I)),T===o.RGB&&(tt===o.UNSIGNED_SHORT&&Lt&&(dt=Lt.RGB16_EXT),tt===o.SHORT&&Lt&&(dt=Lt.RGB16_SNORM_EXT),tt===o.UNSIGNED_INT_5_9_9_9_REV&&(dt=o.RGB9_E5),tt===o.UNSIGNED_INT_10F_11F_11F_REV&&(dt=o.R11F_G11F_B10F)),T===o.RGBA){const mt=wt?Nl:Te.getTransfer(vt);tt===o.FLOAT&&(dt=o.RGBA32F),tt===o.HALF_FLOAT&&(dt=o.RGBA16F),tt===o.UNSIGNED_BYTE&&(dt=mt===ze?o.SRGB8_ALPHA8:o.RGBA8),tt===o.UNSIGNED_SHORT&&Lt&&(dt=Lt.RGBA16_EXT),tt===o.SHORT&&Lt&&(dt=Lt.RGBA16_SNORM_EXT),tt===o.UNSIGNED_SHORT_4_4_4_4&&(dt=o.RGBA4),tt===o.UNSIGNED_SHORT_5_5_5_1&&(dt=o.RGB5_A1)}return(dt===o.R16F||dt===o.R32F||dt===o.RG16F||dt===o.RG32F||dt===o.RGBA16F||dt===o.RGBA32F)&&e.get("EXT_color_buffer_float"),dt}function M(L,T){let tt;return L?T===null||T===Gi||T===$r?tt=o.DEPTH24_STENCIL8:T===Vi?tt=o.DEPTH32F_STENCIL8:T===mo&&(tt=o.DEPTH24_STENCIL8,oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Gi||T===$r?tt=o.DEPTH_COMPONENT24:T===Vi?tt=o.DEPTH_COMPONENT32F:T===mo&&(tt=o.DEPTH_COMPONENT16),tt}function w(L,T){return I(L)===!0||L.isFramebufferTexture&&L.minFilter!==Rn&&L.minFilter!==Yn?Math.log2(Math.max(T.width,T.height))+1:L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?T.mipmaps.length:1}function J(L){const T=new WeakRef(L);s.get(L).__ref=T,R.add(T),N.register(L,T,T)}function V(L){const T=s.get(L).__ref;T!==void 0&&(R.delete(T),N.unregister(T))}function Y(L){ft(L.target)}function rt(L){F(L.target)}function ft(L){L.removeEventListener("dispose",Y),V(L),X(L),L.isVideoTexture&&S.delete(L),L.isHTMLTexture&&_.delete(L)}function F(L){L.removeEventListener("dispose",rt),V(L),lt(L)}function j(){for(const L of R){const T=L.deref();T!==void 0&&(T.isRenderTarget===!0?F(T):ft(T))}R.clear(),_.clear()}function X(L){const T=s.get(L);if(T.__webglInit===void 0)return;const tt=L.source,bt=y.get(tt);if(bt){const vt=bt[T.__cacheKey];vt.usedTimes--,vt.usedTimes===0&&k(L),Object.keys(bt).length===0&&y.delete(tt)}s.remove(L)}function k(L){const T=s.get(L);o.deleteTexture(T.__webglTexture);const tt=L.source,bt=y.get(tt);delete bt[T.__cacheKey],d.memory.textures--}function lt(L){const T=s.get(L);T.__depthDisposeCallback&&T.__depthDisposeCallback();const tt=L.depthTexture;if(tt&&tt.renderTarget===L&&ft(tt),L.isWebGLCubeRenderTarget)for(let vt=0;vt<6;vt++){if(Array.isArray(T.__webglFramebuffer[vt]))for(let wt=0;wt<T.__webglFramebuffer[vt].length;wt++)o.deleteFramebuffer(T.__webglFramebuffer[vt][wt]);else o.deleteFramebuffer(T.__webglFramebuffer[vt]);T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer[vt])}else{if(Array.isArray(T.__webglFramebuffer))for(let vt=0;vt<T.__webglFramebuffer.length;vt++)o.deleteFramebuffer(T.__webglFramebuffer[vt]);else o.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&o.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&o.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let vt=0;vt<T.__webglColorRenderbuffer.length;vt++)T.__webglColorRenderbuffer[vt]&&o.deleteRenderbuffer(T.__webglColorRenderbuffer[vt]);T.__webglDepthRenderbuffer&&o.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const bt=L.textures;for(let vt=0,wt=bt.length;vt<wt;vt++){const Lt=s.get(bt[vt]);Lt.__webglTexture&&(o.deleteTexture(Lt.__webglTexture),d.memory.textures--),s.remove(bt[vt])}s.remove(L)}let nt=0;function ut(){nt=0}function xt(){return nt}function Vt(L){nt=L}function jt(){const L=nt;return L>=u.maxTextures&&oe("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+u.maxTextures),nt+=1,L}function C(L){const T=[];return T.push(L.wrapS),T.push(L.wrapT),T.push(L.wrapR||0),T.push(L.magFilter),T.push(L.minFilter),T.push(L.anisotropy),T.push(L.internalFormat),T.push(L.format),T.push(L.type),T.push(L.generateMipmaps),T.push(L.mipmapsAutoUpdate),T.push(L.premultiplyAlpha),T.push(L.flipY),T.push(L.unpackAlignment),T.push(L.colorSpace),T.join()}function Q(L,T){const tt=s.get(L);if(L.isVideoTexture&&ke(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&tt.__version!==L.version){const bt=L.image;if(bt===null)oe("WebGLRenderer: Texture marked for update but no image data found.");else if(bt.complete===!1)oe("WebGLRenderer: Texture marked for update but image is incomplete");else{Pe(tt,L,T);return}}else L.isExternalTexture&&(tt.__webglTexture=L.sourceTexture?L.sourceTexture:null);a.bindTexture(o.TEXTURE_2D,tt.__webglTexture,o.TEXTURE0+T)}function St(L,T){const tt=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&tt.__version!==L.version){Pe(tt,L,T);return}else L.isExternalTexture&&(tt.__webglTexture=L.sourceTexture?L.sourceTexture:null);a.bindTexture(o.TEXTURE_2D_ARRAY,tt.__webglTexture,o.TEXTURE0+T)}function Et(L,T){const tt=s.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&tt.__version!==L.version){Pe(tt,L,T);return}a.bindTexture(o.TEXTURE_3D,tt.__webglTexture,o.TEXTURE0+T)}function yt(L,T){const tt=s.get(L);if(L.version>0&&tt.__version!==L.version){Ce(tt,L,T);return}a.bindTexture(o.TEXTURE_CUBE_MAP,tt.__webglTexture,o.TEXTURE0+T)}const Ft={[Qc]:o.REPEAT,[ua]:o.CLAMP_TO_EDGE,[Jc]:o.MIRRORED_REPEAT},te={[Rn]:o.NEAREST,[_x]:o.NEAREST_MIPMAP_NEAREST,[yl]:o.NEAREST_MIPMAP_LINEAR,[Yn]:o.LINEAR,[jc]:o.LINEAR_MIPMAP_NEAREST,[Ua]:o.LINEAR_MIPMAP_LINEAR},Mt={[Mx]:o.NEVER,[ym]:o.ALWAYS,[Ex]:o.LESS,[Mm]:o.LEQUAL,[yx]:o.EQUAL,[Em]:o.GEQUAL,[Tx]:o.GREATER,[bx]:o.NOTEQUAL};function Ht(L,T){if(T.type===Vi&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===Yn||T.magFilter===jc||T.magFilter===yl||T.magFilter===Ua||T.minFilter===Yn||T.minFilter===jc||T.minFilter===yl||T.minFilter===Ua)&&oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(L,o.TEXTURE_WRAP_S,Ft[T.wrapS]),o.texParameteri(L,o.TEXTURE_WRAP_T,Ft[T.wrapT]),(L===o.TEXTURE_3D||L===o.TEXTURE_2D_ARRAY)&&o.texParameteri(L,o.TEXTURE_WRAP_R,Ft[T.wrapR]),o.texParameteri(L,o.TEXTURE_MAG_FILTER,te[T.magFilter]),o.texParameteri(L,o.TEXTURE_MIN_FILTER,te[T.minFilter]),T.compareFunction&&(o.texParameteri(L,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(L,o.TEXTURE_COMPARE_FUNC,Mt[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Rn||T.minFilter!==yl&&T.minFilter!==Ua||T.type===Vi&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const tt=e.get("EXT_texture_filter_anisotropic");o.texParameterf(L,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,u.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function ve(L,T){let tt=!1;L.__webglInit===void 0&&(L.__webglInit=!0,T.addEventListener("dispose",Y),J(T));const bt=T.source;let vt=y.get(bt);vt===void 0&&(vt={},y.set(bt,vt));const wt=C(T);if(wt!==L.__cacheKey){vt[wt]===void 0&&(vt[wt]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,tt=!0),vt[wt].usedTimes++;const Lt=vt[L.__cacheKey];Lt!==void 0&&(vt[L.__cacheKey].usedTimes--,Lt.usedTimes===0&&k(T)),L.__cacheKey=wt,L.__webglTexture=vt[wt].texture}return tt}function me(L,T,tt){return Math.floor(Math.floor(L/tt)/T)}function Qe(L,T,tt,bt){const wt=L.updateRanges;if(wt.length===0)a.texSubImage2D(o.TEXTURE_2D,0,0,0,T.width,T.height,tt,bt,T.data);else{wt.sort((B,pt)=>B.start-pt.start);let Lt=0;for(let B=1;B<wt.length;B++){const pt=wt[Lt],ht=wt[B],Nt=pt.start+pt.count,At=me(ht.start,T.width,4),Ut=me(pt.start,T.width,4);ht.start<=Nt+1&&At===Ut&&me(ht.start+ht.count-1,T.width,4)===At?pt.count=Math.max(pt.count,ht.start+ht.count-pt.start):(++Lt,wt[Lt]=ht)}wt.length=Lt+1;const dt=a.getParameter(o.UNPACK_ROW_LENGTH),mt=a.getParameter(o.UNPACK_SKIP_PIXELS),Dt=a.getParameter(o.UNPACK_SKIP_ROWS);a.pixelStorei(o.UNPACK_ROW_LENGTH,T.width);for(let B=0,pt=wt.length;B<pt;B++){const ht=wt[B],Nt=Math.floor(ht.start/4),At=Math.ceil(ht.count/4),Ut=Nt%T.width,Kt=Math.floor(Nt/T.width),$t=At,Tt=1;a.pixelStorei(o.UNPACK_SKIP_PIXELS,Ut),a.pixelStorei(o.UNPACK_SKIP_ROWS,Kt),a.texSubImage2D(o.TEXTURE_2D,0,Ut,Kt,$t,Tt,tt,bt,T.data)}L.clearUpdateRanges(),a.pixelStorei(o.UNPACK_ROW_LENGTH,dt),a.pixelStorei(o.UNPACK_SKIP_PIXELS,mt),a.pixelStorei(o.UNPACK_SKIP_ROWS,Dt)}}function Pe(L,T,tt){let bt=o.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(bt=o.TEXTURE_2D_ARRAY),T.isData3DTexture&&(bt=o.TEXTURE_3D);const vt=ve(L,T),wt=T.source;a.bindTexture(bt,L.__webglTexture,o.TEXTURE0+tt);const Lt=s.get(wt);if(wt.version!==Lt.__version||vt===!0){if(a.activeTexture(o.TEXTURE0+tt),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){const Tt=Te.getPrimaries(Te.workingColorSpace),kt=T.colorSpace===Pa?null:Te.getPrimaries(T.colorSpace),ue=T.colorSpace===Pa||Tt===kt?o.NONE:o.BROWSER_DEFAULT_WEBGL;a.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),a.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),a.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue)}a.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment);let mt=D(T.image,!1,u.maxTextureSize);mt=Jt(T,mt);const Dt=f.convert(T.format,T.colorSpace),B=f.convert(T.type);let pt=O(T.internalFormat,Dt,B,T.normalized,T.colorSpace,T.isVideoTexture);Ht(bt,T);let ht;const Nt=T.mipmaps,At=T.isVideoTexture!==!0,Ut=Lt.__version===void 0||vt===!0,Kt=wt.dataReady,$t=w(T,mt);if(T.isDepthTexture)pt=M(T.format===Oa,T.type),Ut&&(At?a.texStorage2D(o.TEXTURE_2D,1,pt,mt.width,mt.height):a.texImage2D(o.TEXTURE_2D,0,pt,mt.width,mt.height,0,Dt,B,null));else if(T.isDataTexture)if(Nt.length>0){At&&Ut&&a.texStorage2D(o.TEXTURE_2D,$t,pt,Nt[0].width,Nt[0].height);for(let Tt=0,kt=Nt.length;Tt<kt;Tt++)ht=Nt[Tt],At?Kt&&a.texSubImage2D(o.TEXTURE_2D,Tt,0,0,ht.width,ht.height,Dt,B,ht.data):a.texImage2D(o.TEXTURE_2D,Tt,pt,ht.width,ht.height,0,Dt,B,ht.data);T.generateMipmaps=!1}else At?(Ut&&a.texStorage2D(o.TEXTURE_2D,$t,pt,mt.width,mt.height),Kt&&Qe(T,mt,Dt,B)):a.texImage2D(o.TEXTURE_2D,0,pt,mt.width,mt.height,0,Dt,B,mt.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){At&&Ut&&a.texStorage3D(o.TEXTURE_2D_ARRAY,$t,pt,Nt[0].width,Nt[0].height,mt.depth);for(let Tt=0,kt=Nt.length;Tt<kt;Tt++)if(ht=Nt[Tt],T.format!==ki)if(Dt!==null)if(At){if(Kt)if(T.layerUpdates.size>0){const ue=ng(ht.width,ht.height,T.format,T.type);for(const Bt of T.layerUpdates){const Ne=ht.data.subarray(Bt*ue/ht.data.BYTES_PER_ELEMENT,(Bt+1)*ue/ht.data.BYTES_PER_ELEMENT);a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,Bt,ht.width,ht.height,1,Dt,Ne)}}else a.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,ht.width,ht.height,mt.depth,Dt,ht.data)}else a.compressedTexImage3D(o.TEXTURE_2D_ARRAY,Tt,pt,ht.width,ht.height,mt.depth,0,ht.data,0,0);else oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else At?Kt&&a.texSubImage3D(o.TEXTURE_2D_ARRAY,Tt,0,0,0,ht.width,ht.height,mt.depth,Dt,B,ht.data):a.texImage3D(o.TEXTURE_2D_ARRAY,Tt,pt,ht.width,ht.height,mt.depth,0,Dt,B,ht.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{At&&Ut&&a.texStorage2D(o.TEXTURE_2D,$t,pt,Nt[0].width,Nt[0].height);for(let Tt=0,kt=Nt.length;Tt<kt;Tt++)ht=Nt[Tt],T.format!==ki?Dt!==null?At?Kt&&a.compressedTexSubImage2D(o.TEXTURE_2D,Tt,0,0,ht.width,ht.height,Dt,ht.data):a.compressedTexImage2D(o.TEXTURE_2D,Tt,pt,ht.width,ht.height,0,ht.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):At?Kt&&a.texSubImage2D(o.TEXTURE_2D,Tt,0,0,ht.width,ht.height,Dt,B,ht.data):a.texImage2D(o.TEXTURE_2D,Tt,pt,ht.width,ht.height,0,Dt,B,ht.data)}else if(T.isDataArrayTexture)if(At){if(Ut&&a.texStorage3D(o.TEXTURE_2D_ARRAY,$t,pt,mt.width,mt.height,mt.depth),Kt)if(T.layerUpdates.size>0){const Tt=ng(mt.width,mt.height,T.format,T.type);for(const kt of T.layerUpdates){const ue=mt.data.subarray(kt*Tt/mt.data.BYTES_PER_ELEMENT,(kt+1)*Tt/mt.data.BYTES_PER_ELEMENT);a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,kt,mt.width,mt.height,1,Dt,B,ue)}T.clearLayerUpdates()}else a.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Dt,B,mt.data)}else a.texImage3D(o.TEXTURE_2D_ARRAY,0,pt,mt.width,mt.height,mt.depth,0,Dt,B,mt.data);else if(T.isData3DTexture)At?(Ut&&a.texStorage3D(o.TEXTURE_3D,$t,pt,mt.width,mt.height,mt.depth),Kt&&a.texSubImage3D(o.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Dt,B,mt.data)):a.texImage3D(o.TEXTURE_3D,0,pt,mt.width,mt.height,mt.depth,0,Dt,B,mt.data);else if(T.isFramebufferTexture){if(Ut)if(At)a.texStorage2D(o.TEXTURE_2D,$t,pt,mt.width,mt.height);else{let Tt=mt.width,kt=mt.height;for(let ue=0;ue<$t;ue++)a.texImage2D(o.TEXTURE_2D,ue,pt,Tt,kt,0,Dt,B,null),Tt>>=1,kt>>=1}}else if(T.isHTMLTexture){if("texElementImage2D"in o){const Tt=o.canvas;if(Tt.hasAttribute("layoutsubtree")||Tt.setAttribute("layoutsubtree","true"),mt.parentNode!==Tt){Tt.appendChild(mt),_.add(T),Tt.onpaint=kt=>{const ue=kt.changedElements;for(const Bt of _)ue.includes(Bt.image)&&(Bt.needsUpdate=!0)},Tt.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,mt);else{const ue=o.RGBA,Bt=o.RGBA,Ne=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,ue,Bt,Ne,mt)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(Nt.length>0){if(At&&Ut){const Tt=ae(Nt[0]);a.texStorage2D(o.TEXTURE_2D,$t,pt,Tt.width,Tt.height)}for(let Tt=0,kt=Nt.length;Tt<kt;Tt++)ht=Nt[Tt],At?Kt&&a.texSubImage2D(o.TEXTURE_2D,Tt,0,0,Dt,B,ht):a.texImage2D(o.TEXTURE_2D,Tt,pt,Dt,B,ht);T.generateMipmaps=!1}else if(At){if(Ut){const Tt=ae(mt);a.texStorage2D(o.TEXTURE_2D,$t,pt,Tt.width,Tt.height)}Kt&&a.texSubImage2D(o.TEXTURE_2D,0,0,0,Dt,B,mt)}else a.texImage2D(o.TEXTURE_2D,0,pt,Dt,B,mt);I(T)&&T.mipmapsAutoUpdate===!0&&U(bt),Lt.__version=wt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function Ce(L,T,tt){if(T.image.length!==6)return;const bt=ve(L,T),vt=T.source;a.bindTexture(o.TEXTURE_CUBE_MAP,L.__webglTexture,o.TEXTURE0+tt);const wt=s.get(vt);if(vt.version!==wt.__version||bt===!0){a.activeTexture(o.TEXTURE0+tt);const Lt=Te.getPrimaries(Te.workingColorSpace),dt=T.colorSpace===Pa?null:Te.getPrimaries(T.colorSpace),mt=T.colorSpace===Pa||Lt===dt?o.NONE:o.BROWSER_DEFAULT_WEBGL;a.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,T.flipY),a.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),a.pixelStorei(o.UNPACK_ALIGNMENT,T.unpackAlignment),a.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);const Dt=T.isCompressedTexture||T.image[0].isCompressedTexture,B=T.image[0]&&T.image[0].isDataTexture,pt=[];for(let Bt=0;Bt<6;Bt++)!Dt&&!B?pt[Bt]=D(T.image[Bt],!0,u.maxCubemapSize):pt[Bt]=B?T.image[Bt].image:T.image[Bt],pt[Bt]=Jt(T,pt[Bt]);const ht=pt[0],Nt=f.convert(T.format,T.colorSpace),At=f.convert(T.type);let Ut=O(T.internalFormat,Nt,At,T.normalized,T.colorSpace);const Kt=T.isVideoTexture!==!0,$t=wt.__version===void 0||bt===!0,Tt=vt.dataReady;let kt=w(T,ht);Ht(o.TEXTURE_CUBE_MAP,T);let ue;if(T.isDepthTexture){if(Ut=M(T.format===Oa,T.type),$t)if(Kt)a.texStorage2D(o.TEXTURE_CUBE_MAP,1,Ut,ht.width,ht.height);else for(let Bt=0;Bt<6;Bt++)a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ut,ht.width,ht.height,0,Nt,At,null)}else if(Dt){Kt&&$t&&a.texStorage2D(o.TEXTURE_CUBE_MAP,kt,Ut,ht.width,ht.height);for(let Bt=0;Bt<6;Bt++){ue=pt[Bt].mipmaps;for(let Ne=0;Ne<ue.length;Ne++){const $e=ue[Ne];T.format!==ki?Nt!==null?Kt?Tt&&a.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ne,0,0,$e.width,$e.height,Nt,$e.data):a.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ne,Ut,$e.width,$e.height,0,$e.data):oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?Tt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ne,0,0,$e.width,$e.height,Nt,At,$e.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ne,Ut,$e.width,$e.height,0,Nt,At,$e.data)}}}else{if(ue=T.mipmaps,Kt&&$t){ue.length>0&&kt++;const Bt=ae(pt[0]);a.texStorage2D(o.TEXTURE_CUBE_MAP,kt,Ut,Bt.width,Bt.height)}for(let Bt=0;Bt<6;Bt++)if(B){Kt?Tt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,pt[Bt].width,pt[Bt].height,Nt,At,pt[Bt].data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ut,pt[Bt].width,pt[Bt].height,0,Nt,At,pt[Bt].data);for(let Ne=0;Ne<ue.length;Ne++){const ai=ue[Ne].image[Bt].image;Kt?Tt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ne+1,0,0,ai.width,ai.height,Nt,At,ai.data):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ne+1,Ut,ai.width,ai.height,0,Nt,At,ai.data)}}else{Kt?Tt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,0,0,Nt,At,pt[Bt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,0,Ut,Nt,At,pt[Bt]);for(let Ne=0;Ne<ue.length;Ne++){const $e=ue[Ne];Kt?Tt&&a.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ne+1,0,0,Nt,At,$e.image[Bt]):a.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Bt,Ne+1,Ut,Nt,At,$e.image[Bt])}}}I(T)&&T.mipmapsAutoUpdate===!0&&U(o.TEXTURE_CUBE_MAP),wt.__version=vt.version,T.onUpdate&&T.onUpdate(T)}L.__version=T.version}function ee(L,T,tt,bt,vt,wt){const Lt=f.convert(tt.format,tt.colorSpace),dt=f.convert(tt.type),mt=O(tt.internalFormat,Lt,dt,tt.normalized,tt.colorSpace),Dt=s.get(T),B=s.get(tt);if(B.__renderTarget=T,!Dt.__hasExternalTextures){const pt=Math.max(1,T.width>>wt),ht=Math.max(1,T.height>>wt);vt===o.TEXTURE_3D||vt===o.TEXTURE_2D_ARRAY?a.texImage3D(vt,wt,mt,pt,ht,T.depth,0,Lt,dt,null):a.texImage2D(vt,wt,mt,pt,ht,0,Lt,dt,null)}a.bindFramebuffer(o.FRAMEBUFFER,L),Pt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,bt,vt,B.__webglTexture,0,Xe(T)):(vt===o.TEXTURE_2D||vt>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&vt<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,bt,vt,B.__webglTexture,wt),a.bindFramebuffer(o.FRAMEBUFFER,null)}function un(L,T,tt){if(o.bindRenderbuffer(o.RENDERBUFFER,L),T.depthBuffer){const bt=T.depthTexture,vt=bt&&bt.isDepthTexture?bt.type:null,wt=M(T.stencilBuffer,vt),Lt=T.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Pt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Xe(T),wt,T.width,T.height):tt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Xe(T),wt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,wt,T.width,T.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Lt,o.RENDERBUFFER,L)}else{const bt=T.textures;for(let vt=0;vt<bt.length;vt++){const wt=bt[vt],Lt=f.convert(wt.format,wt.colorSpace),dt=f.convert(wt.type),mt=O(wt.internalFormat,Lt,dt,wt.normalized,wt.colorSpace);Pt(T)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Xe(T),mt,T.width,T.height):tt?o.renderbufferStorageMultisample(o.RENDERBUFFER,Xe(T),mt,T.width,T.height):o.renderbufferStorage(o.RENDERBUFFER,mt,T.width,T.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function Je(L,T,tt){const bt=T.isWebGLCubeRenderTarget===!0;if(a.bindFramebuffer(o.FRAMEBUFFER,L),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const vt=s.get(T.depthTexture);vt.__renderTarget=T;const wt=bt?T.depthTexture.image[0]:T.depthTexture.image;(!vt.__webglTexture||wt.width!==T.width||wt.height!==T.height)&&(wt.width=T.width,wt.height=T.height,T.depthTexture.needsUpdate=!0),bt?yt(T.depthTexture,0):Q(T.depthTexture,0);const Lt=vt.__webglTexture,dt=Xe(T),mt=bt?o.TEXTURE_CUBE_MAP_POSITIVE_X+tt:o.TEXTURE_2D,Dt=T.depthTexture.format===Oa?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(T.depthTexture.format===La)Pt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Dt,mt,Lt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,Dt,mt,Lt,0);else if(T.depthTexture.format===Oa)Pt(T)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Dt,mt,Lt,0,dt):o.framebufferTexture2D(o.FRAMEBUFFER,Dt,mt,Lt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function cn(L){const T=s.get(L),tt=L.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==L.depthTexture){const bt=L.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),bt){const vt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,bt.removeEventListener("dispose",vt)};bt.addEventListener("dispose",vt),T.__depthDisposeCallback=vt}T.__boundDepthTexture=bt}if(L.depthTexture&&!T.__autoAllocateDepthBuffer)if(tt)for(let bt=0;bt<6;bt++)Je(T.__webglFramebuffer[bt],L,bt);else L.texture.mipmaps.length>0?Je(T.__webglFramebuffer[0],L,0):Je(T.__webglFramebuffer,L,0);else if(tt){T.__webglDepthbuffer=[];for(let bt=0;bt<6;bt++)if(a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[bt]),T.__webglDepthbuffer[bt]===void 0)T.__webglDepthbuffer[bt]=o.createRenderbuffer(),un(T.__webglDepthbuffer[bt],L,!1);else{const vt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer[bt];o.bindRenderbuffer(o.RENDERBUFFER,wt),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,wt)}}else if(L.texture.mipmaps.length>0?a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer[0]):a.bindFramebuffer(o.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=o.createRenderbuffer(),un(T.__webglDepthbuffer,L,!1);else{const vt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,wt=T.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,wt),o.framebufferRenderbuffer(o.FRAMEBUFFER,vt,o.RENDERBUFFER,wt)}a.bindFramebuffer(o.FRAMEBUFFER,null)}function Cn(L,T,tt){const bt=s.get(L);T!==void 0&&ee(bt.__webglFramebuffer,L,L.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),tt!==void 0&&cn(L)}function wn(L){const T=L.texture,tt=s.get(L),bt=s.get(T);L.addEventListener("dispose",rt),J(L);const vt=L.textures,wt=L.isWebGLCubeRenderTarget===!0,Lt=vt.length>1;if(Lt||(bt.__webglTexture===void 0&&(bt.__webglTexture=o.createTexture()),bt.__version=T.version,d.memory.textures++),wt){tt.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(T.mipmaps.length>0){tt.__webglFramebuffer[dt]=[];for(let mt=0;mt<T.mipmaps.length;mt++)tt.__webglFramebuffer[dt][mt]=o.createFramebuffer()}else tt.__webglFramebuffer[dt]=o.createFramebuffer()}else{if(T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let dt=0;dt<T.mipmaps.length;dt++)tt.__webglFramebuffer[dt]=o.createFramebuffer()}else tt.__webglFramebuffer=o.createFramebuffer();if(Lt)for(let dt=0,mt=vt.length;dt<mt;dt++){const Dt=s.get(vt[dt]);Dt.__webglTexture===void 0&&(Dt.__webglTexture=o.createTexture(),d.memory.textures++)}if(L.samples>0&&Pt(L)===!1){tt.__webglMultisampledFramebuffer=o.createFramebuffer(),tt.__webglColorRenderbuffer=[],a.bindFramebuffer(o.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let dt=0;dt<vt.length;dt++){const mt=vt[dt];tt.__webglColorRenderbuffer[dt]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,tt.__webglColorRenderbuffer[dt]);const Dt=f.convert(mt.format,mt.colorSpace),B=f.convert(mt.type),pt=O(mt.internalFormat,Dt,B,mt.normalized,mt.colorSpace,L.isXRRenderTarget===!0),ht=Xe(L);o.renderbufferStorageMultisample(o.RENDERBUFFER,ht,pt,L.width,L.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+dt,o.RENDERBUFFER,tt.__webglColorRenderbuffer[dt])}o.bindRenderbuffer(o.RENDERBUFFER,null),L.depthBuffer&&(tt.__webglDepthRenderbuffer=o.createRenderbuffer(),un(tt.__webglDepthRenderbuffer,L,!0)),a.bindFramebuffer(o.FRAMEBUFFER,null)}}if(wt){a.bindTexture(o.TEXTURE_CUBE_MAP,bt.__webglTexture),Ht(o.TEXTURE_CUBE_MAP,T);for(let dt=0;dt<6;dt++)if(T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)ee(tt.__webglFramebuffer[dt][mt],L,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,mt);else ee(tt.__webglFramebuffer[dt],L,T,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);I(T)?U(o.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),a.unbindTexture()}else if(Lt){for(let dt=0,mt=vt.length;dt<mt;dt++){const Dt=vt[dt],B=s.get(Dt);let pt=o.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(pt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(pt,B.__webglTexture),Ht(pt,Dt),ee(tt.__webglFramebuffer,L,Dt,o.COLOR_ATTACHMENT0+dt,pt,0),I(Dt)&&U(pt)}a.unbindTexture()}else{let dt=o.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(dt=L.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),a.bindTexture(dt,bt.__webglTexture),Ht(dt,T),T.mipmaps.length>0)for(let mt=0;mt<T.mipmaps.length;mt++)ee(tt.__webglFramebuffer[mt],L,T,o.COLOR_ATTACHMENT0,dt,mt);else ee(tt.__webglFramebuffer,L,T,o.COLOR_ATTACHMENT0,dt,0);I(T)?U(dt):T.mipmaps.length>0&&o.texParameteri(dt,o.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),a.unbindTexture()}L.depthBuffer&&cn(L)}function W(L){const T=L.textures;for(let tt=0,bt=T.length;tt<bt;tt++){const vt=T[tt];if(I(vt)&&vt.mipmapsAutoUpdate===!0){const wt=z(L),Lt=s.get(vt).__webglTexture;a.bindTexture(wt,Lt),U(wt),a.unbindTexture()}}}const Bn=[];function Be(L){if(L.samples>0){if(Pt(L)===!1){const T=L.textures,tt=L.width,bt=L.height;let vt=o.COLOR_BUFFER_BIT;const wt=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Lt=s.get(L),dt=T.length>1;if(dt)for(let Dt=0;Dt<T.length;Dt++)a.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,null),a.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.TEXTURE_2D,null,0);a.bindFramebuffer(o.READ_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),L.texture.mipmaps.length>0?a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer[0]):a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Lt.__webglFramebuffer);for(let Dt=0;Dt<T.length;Dt++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(vt|=o.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(vt|=o.STENCIL_BUFFER_BIT)),dt){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);const B=s.get(T[Dt]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,B,0)}o.blitFramebuffer(0,0,tt,bt,0,0,tt,bt,vt,o.NEAREST),g===!0&&(Bn.length=0,Bn.push(o.COLOR_ATTACHMENT0+Dt),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&Bn.push(wt),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,Bn))}if(a.bindFramebuffer(o.READ_FRAMEBUFFER,null),a.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),dt)for(let Dt=0;Dt<T.length;Dt++){a.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.RENDERBUFFER,Lt.__webglColorRenderbuffer[Dt]);const B=s.get(T[Dt]).__webglTexture;a.bindFramebuffer(o.FRAMEBUFFER,Lt.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Dt,o.TEXTURE_2D,B,0)}a.bindFramebuffer(o.DRAW_FRAMEBUFFER,Lt.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&g){const T=L.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[T])}}}function Xe(L){return Math.min(u.maxSamples,L.samples)}function Pt(L){const T=s.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function ke(L){const T=d.render.frame;S.get(L)!==T&&(S.set(L,T),L.update())}function Jt(L,T){const tt=L.colorSpace,bt=L.format,vt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||tt!==Dl&&tt!==Pa&&(Te.getTransfer(tt)===ze?(bt!==ki||vt!==hi)&&oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):we("WebGLTextures: Unsupported texture color space:",tt)),T}function ae(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(m.width=L.naturalWidth||L.width,m.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(m.width=L.displayWidth,m.height=L.displayHeight):(m.width=L.width,m.height=L.height),m}this.allocateTextureUnit=jt,this.resetTextureUnits=ut,this.getTextureUnits=xt,this.setTextureUnits=Vt,this.setTexture2D=Q,this.setTexture2DArray=St,this.setTexture3D=Et,this.setTextureCube=yt,this.rebindTextures=Cn,this.setupRenderTarget=wn,this.updateRenderTargetMipmap=W,this.updateMultisampleRenderTarget=Be,this.setupDepthRenderbuffer=cn,this.setupFrameBufferTexture=ee,this.useMultisampledRTT=Pt,this.dispose=j}function _b(o,e){function a(s,u=Pa){let f;const d=Te.getTransfer(u);if(s===hi)return o.UNSIGNED_BYTE;if(s===tf)return o.UNSIGNED_SHORT_4_4_4_4;if(s===ef)return o.UNSIGNED_SHORT_5_5_5_1;if(s===mm)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===gm)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===hm)return o.BYTE;if(s===pm)return o.SHORT;if(s===mo)return o.UNSIGNED_SHORT;if(s===$c)return o.INT;if(s===Gi)return o.UNSIGNED_INT;if(s===Vi)return o.FLOAT;if(s===Xi)return o.HALF_FLOAT;if(s===_m)return o.ALPHA;if(s===vm)return o.RGB;if(s===ki)return o.RGBA;if(s===La)return o.DEPTH_COMPONENT;if(s===Oa)return o.DEPTH_STENCIL;if(s===Sm)return o.RED;if(s===nf)return o.RED_INTEGER;if(s===xr)return o.RG;if(s===af)return o.RG_INTEGER;if(s===rf)return o.RGBA_INTEGER;if(s===Tl||s===bl||s===Al||s===Rl)if(d===ze)if(f=e.get("WEBGL_compressed_texture_s3tc_srgb"),f!==null){if(s===Tl)return f.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===bl)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Al)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Rl)return f.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(f=e.get("WEBGL_compressed_texture_s3tc"),f!==null){if(s===Tl)return f.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===bl)return f.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Al)return f.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Rl)return f.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===sf||s===of||s===lf||s===uf)if(f=e.get("WEBGL_compressed_texture_pvrtc"),f!==null){if(s===sf)return f.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===of)return f.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===lf)return f.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===uf)return f.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===cf||s===ff||s===df||s===hf||s===pf||s===Cl||s===mf)if(f=e.get("WEBGL_compressed_texture_etc"),f!==null){if(s===cf||s===ff)return d===ze?f.COMPRESSED_SRGB8_ETC2:f.COMPRESSED_RGB8_ETC2;if(s===df)return d===ze?f.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:f.COMPRESSED_RGBA8_ETC2_EAC;if(s===hf)return f.COMPRESSED_R11_EAC;if(s===pf)return f.COMPRESSED_SIGNED_R11_EAC;if(s===Cl)return f.COMPRESSED_RG11_EAC;if(s===mf)return f.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===gf||s===_f||s===vf||s===Sf||s===xf||s===Mf||s===Ef||s===yf||s===Tf||s===bf||s===Af||s===Rf||s===Cf||s===wf)if(f=e.get("WEBGL_compressed_texture_astc"),f!==null){if(s===gf)return d===ze?f.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:f.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===_f)return d===ze?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:f.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===vf)return d===ze?f.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:f.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Sf)return d===ze?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:f.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===xf)return d===ze?f.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:f.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===Mf)return d===ze?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:f.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===Ef)return d===ze?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:f.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===yf)return d===ze?f.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:f.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Tf)return d===ze?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:f.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===bf)return d===ze?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:f.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Af)return d===ze?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:f.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Rf)return d===ze?f.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:f.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===Cf)return d===ze?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:f.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===wf)return d===ze?f.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:f.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Df||s===Nf||s===Uf)if(f=e.get("EXT_texture_compression_bptc"),f!==null){if(s===Df)return d===ze?f.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:f.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Nf)return f.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===Uf)return f.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Lf||s===Of||s===wl||s===Pf)if(f=e.get("EXT_texture_compression_rgtc"),f!==null){if(s===Lf)return f.COMPRESSED_RED_RGTC1_EXT;if(s===Of)return f.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===wl)return f.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Pf)return f.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===$r?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:a}}const vb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Sb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class xb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,a){if(this.texture===null){const s=new Qm(e.texture);(e.depthNear!==a.depthNear||e.depthFar!==a.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(e){if(this.texture!==null&&this.mesh===null){const a=e.cameras[0].viewport,s=new Va({vertexShader:vb,fragmentShader:Sb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:a.z},depthHeight:{value:a.w}}});this.mesh=new qi(new tu(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Mb extends Mr{constructor(e,a){super();const s=this;let u=null,f=1,d=null,h="local-floor",g=1,m=null,S=null,_=null,v=null,y=null,R=null;const N=typeof XRWebGLBinding<"u",E=new xb,x={},D=a.getContextAttributes();let I=null,U=null;const z=[],O=[],M=new De;let w=null,J=null;const V=new Ui;V.viewport=new an;const Y=new Ui;Y.viewport=new an;const rt=[V,Y],ft=new hM;let F=null,j=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(C){let Q=z[C];return Q===void 0&&(Q=new Yf,z[C]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(C){let Q=z[C];return Q===void 0&&(Q=new Yf,z[C]=Q),Q.getGripSpace()},this.getHand=function(C){let Q=z[C];return Q===void 0&&(Q=new Yf,z[C]=Q),Q.getHandSpace()};function X(C){const Q=O.indexOf(C.inputSource);if(Q===-1)return;const St=z[Q];St!==void 0&&(St.update(C.inputSource,C.frame,m||d),St.dispatchEvent({type:C.type,data:C.inputSource}))}function k(){u.removeEventListener("select",X),u.removeEventListener("selectstart",X),u.removeEventListener("selectend",X),u.removeEventListener("squeeze",X),u.removeEventListener("squeezestart",X),u.removeEventListener("squeezeend",X),u.removeEventListener("end",k),u.removeEventListener("inputsourceschange",lt);for(let C=0;C<z.length;C++){const Q=O[C];Q!==null&&(O[C]=null,z[C].disconnect(Q))}F=null,j=null,E.reset();for(const C in x)delete x[C];if(e.setRenderTarget(I),y=null,v=null,_=null,u=null,U=null,jt.stop(),s.isPresenting=!1,e.setPixelRatio(w),e.setSize(M.width,M.height,!1),J!==null){const C=J.camera;C.fov=J.fov,C.zoom=J.zoom,C.updateProjectionMatrix(),J=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(C){f=C,s.isPresenting===!0&&oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(C){h=C,s.isPresenting===!0&&oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return m||d},this.setReferenceSpace=function(C){m=C},this.getBaseLayer=function(){return v!==null?v:y},this.getBinding=function(){return _===null&&N&&(_=new XRWebGLBinding(u,a)),_},this.getFrame=function(){return R},this.getSession=function(){return u},this.setSession=async function(C){if(u=C,u!==null){if(I=e.getRenderTarget(),u.addEventListener("select",X),u.addEventListener("selectstart",X),u.addEventListener("selectend",X),u.addEventListener("squeeze",X),u.addEventListener("squeezestart",X),u.addEventListener("squeezeend",X),u.addEventListener("end",k),u.addEventListener("inputsourceschange",lt),D.xrCompatible!==!0&&await a.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(M),N&&"createProjectionLayer"in XRWebGLBinding.prototype){let St=null,Et=null,yt=null;D.depth&&(yt=D.stencil?a.DEPTH24_STENCIL8:a.DEPTH_COMPONENT24,St=D.stencil?Oa:La,Et=D.stencil?$r:Gi);const Ft={colorFormat:a.RGBA8,depthFormat:yt,scaleFactor:f};_=this.getBinding(),v=_.createProjectionLayer(Ft),u.updateRenderState({layers:[v]}),e.setPixelRatio(1),e.setSize(v.textureWidth,v.textureHeight,!1),U=new Wi(v.textureWidth,v.textureHeight,{format:ki,type:hi,depthTexture:new hs(v.textureWidth,v.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,St),stencilBuffer:D.stencil,colorSpace:e.outputColorSpace,samples:D.antialias?4:0,resolveDepthBuffer:v.ignoreDepthValues===!1,resolveStencilBuffer:v.ignoreDepthValues===!1,storeMultisampledDepthBuffer:v.ignoreDepthValues===!1,storeMultisampledStencilBuffer:v.ignoreDepthValues===!1})}else{const St={antialias:D.antialias,alpha:!0,depth:D.depth,stencil:D.stencil,framebufferScaleFactor:f};y=new XRWebGLLayer(u,a,St),u.updateRenderState({baseLayer:y}),e.setPixelRatio(1),e.setSize(y.framebufferWidth,y.framebufferHeight,!1),U=new Wi(y.framebufferWidth,y.framebufferHeight,{format:ki,type:hi,colorSpace:e.outputColorSpace,stencilBuffer:D.stencil,resolveDepthBuffer:y.ignoreDepthValues===!1,resolveStencilBuffer:y.ignoreDepthValues===!1,storeMultisampledDepthBuffer:y.ignoreDepthValues===!1,storeMultisampledStencilBuffer:y.ignoreDepthValues===!1})}U.isXRRenderTarget=!0,this.setFoveation(g),m=null,d=await u.requestReferenceSpace(h),jt.setContext(u),jt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(u!==null)return u.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function lt(C){for(let Q=0;Q<C.removed.length;Q++){const St=C.removed[Q],Et=O.indexOf(St);Et>=0&&(O[Et]=null,z[Et].disconnect(St))}for(let Q=0;Q<C.added.length;Q++){const St=C.added[Q];let Et=O.indexOf(St);if(Et===-1){for(let Ft=0;Ft<z.length;Ft++)if(Ft>=O.length){O.push(St),Et=Ft;break}else if(O[Ft]===null){O[Ft]=St,Et=Ft;break}if(Et===-1)break}const yt=z[Et];yt&&yt.connect(St)}}function nt(C,Q){Q===null?C.matrixWorld.copy(C.matrix):C.matrixWorld.multiplyMatrices(Q.matrixWorld,C.matrix),C.matrixWorldInverse.copy(C.matrixWorld).invert()}this.updateCamera=function(C){if(u===null)return;let Q=C.near,St=C.far;E.texture!==null&&(E.depthNear>0&&(Q=E.depthNear),E.depthFar>0&&(St=E.depthFar)),ft.near=Y.near=V.near=Q,ft.far=Y.far=V.far=St,(F!==ft.near||j!==ft.far)&&(u.updateRenderState({depthNear:ft.near,depthFar:ft.far}),F=ft.near,j=ft.far),ft.layers.mask=C.layers.mask|6,V.layers.mask=ft.layers.mask&-5,Y.layers.mask=ft.layers.mask&-3;const Et=C.parent,yt=ft.cameras;nt(ft,Et);for(let Ft=0;Ft<yt.length;Ft++)nt(yt[Ft],Et);ft.projectionMatrix.copy(V.projectionMatrix),ft.projectionMatrixInverse.copy(V.projectionMatrixInverse),J===null&&C.isPerspectiveCamera&&(J={camera:C,fov:C.fov,zoom:C.zoom}),ut(C,ft,Et)};function ut(C,Q,St){St===null?C.matrix.copy(Q.matrixWorld):(C.matrix.copy(St.matrixWorld),C.matrix.invert(),C.matrix.multiply(Q.matrixWorld)),C.matrix.decompose(C.position,C.quaternion,C.scale),C.updateMatrixWorld(!0),C.projectionMatrix.copy(Q.projectionMatrix),C.projectionMatrixInverse.copy(Q.projectionMatrixInverse),C.isPerspectiveCamera&&(C.fov=Bf*2*Math.atan(1/C.projectionMatrix.elements[5]),C.zoom=1)}this.getCamera=function(){return ft},this.getFoveation=function(){if(!(v===null&&y===null))return g},this.setFoveation=function(C){g=C,v!==null&&(v.fixedFoveation=C),y!==null&&y.fixedFoveation!==void 0&&(y.fixedFoveation=C)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(ft)},this.getCameraTexture=function(C){return x[C]};let xt=null;function Vt(C,Q){if(S=Q.getViewerPose(m||d),R=Q,S!==null){const St=S.views;y!==null&&(e.setRenderTargetFramebuffer(U,y.framebuffer),e.setRenderTarget(U));let Et=!1;St.length!==ft.cameras.length&&(ft.cameras.length=0,Et=!0);for(let Mt=0;Mt<St.length;Mt++){const Ht=St[Mt];let ve=null;if(y!==null)ve=y.getViewport(Ht);else{const Qe=_.getViewSubImage(v,Ht);ve=Qe.viewport,Mt===0&&(e.setRenderTargetTextures(U,Qe.colorTexture,Qe.depthStencilTexture),e.setRenderTarget(U))}let me=rt[Mt];me===void 0&&(me=new Ui,me.layers.enable(Mt),me.viewport=new an,rt[Mt]=me),me.matrix.fromArray(Ht.transform.matrix),me.matrix.decompose(me.position,me.quaternion,me.scale),me.projectionMatrix.fromArray(Ht.projectionMatrix),me.projectionMatrixInverse.copy(me.projectionMatrix).invert(),me.viewport.set(ve.x,ve.y,ve.width,ve.height),Mt===0&&(ft.matrix.copy(me.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale)),Et===!0&&ft.cameras.push(me)}const yt=u.enabledFeatures;if(yt&&yt.includes("depth-sensing")&&u.depthUsage=="gpu-optimized"&&N){_=s.getBinding();const Mt=_.getDepthInformation(St[0]);Mt&&Mt.isValid&&Mt.texture&&E.init(Mt,u.renderState)}if(yt&&yt.includes("camera-access")&&N){e.state.unbindTexture(),_=s.getBinding();for(let Mt=0;Mt<St.length;Mt++){const Ht=St[Mt].camera;if(Ht){let ve=x[Ht];ve||(ve=new Qm,x[Ht]=ve);const me=_.getCameraImage(Ht);ve.sourceTexture=me}}}}for(let St=0;St<z.length;St++){const Et=O[St],yt=z[St];Et!==null&&yt!==void 0&&yt.update(Et,Q,m||d)}xt&&xt(C,Q),Q.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:Q}),R=null}const jt=new ig;jt.setAnimationLoop(Vt),this.setAnimationLoop=function(C){xt=C},this.dispose=function(){}}}const Eb=new ln,Og=new le;Og.set(-1,0,0,0,1,0,0,0,1);function yb(o,e){function a(E,x){E.matrixAutoUpdate===!0&&E.updateMatrix(),x.value.copy(E.matrix)}function s(E,x){x.color.getRGB(E.fogColor.value,jm(o)),x.isFog?(E.fogNear.value=x.near,E.fogFar.value=x.far):x.isFogExp2&&(E.fogDensity.value=x.density)}function u(E,x,D,I,U){x.isNodeMaterial?x.uniformsNeedUpdate=!1:x.isMeshBasicMaterial?f(E,x):x.isMeshLambertMaterial?(f(E,x),x.envMap&&(E.envMapIntensity.value=x.envMapIntensity)):x.isMeshToonMaterial?(f(E,x),_(E,x)):x.isMeshPhongMaterial?(f(E,x),S(E,x),x.envMap&&(E.envMapIntensity.value=x.envMapIntensity)):x.isMeshStandardMaterial?(f(E,x),v(E,x),x.isMeshPhysicalMaterial&&y(E,x,U)):x.isMeshMatcapMaterial?(f(E,x),R(E,x)):x.isMeshDepthMaterial?f(E,x):x.isMeshDistanceMaterial?(f(E,x),N(E,x)):x.isMeshNormalMaterial?f(E,x):x.isLineBasicMaterial?(d(E,x),x.isLineDashedMaterial&&h(E,x)):x.isPointsMaterial?g(E,x,D,I):x.isSpriteMaterial?m(E,x):x.isShadowMaterial?(E.color.value.copy(x.color),E.opacity.value=x.opacity):x.isShaderMaterial&&(x.uniformsNeedUpdate=!1)}function f(E,x){E.opacity.value=x.opacity,x.color&&E.diffuse.value.copy(x.color),x.emissive&&E.emissive.value.copy(x.emissive).multiplyScalar(x.emissiveIntensity),x.map&&(E.map.value=x.map,a(x.map,E.mapTransform)),x.alphaMap&&(E.alphaMap.value=x.alphaMap,a(x.alphaMap,E.alphaMapTransform)),x.bumpMap&&(E.bumpMap.value=x.bumpMap,a(x.bumpMap,E.bumpMapTransform),E.bumpScale.value=x.bumpScale,x.side===Hn&&(E.bumpScale.value*=-1)),x.normalMap&&(E.normalMap.value=x.normalMap,a(x.normalMap,E.normalMapTransform),E.normalScale.value.copy(x.normalScale),x.side===Hn&&E.normalScale.value.negate()),x.displacementMap&&(E.displacementMap.value=x.displacementMap,a(x.displacementMap,E.displacementMapTransform),E.displacementScale.value=x.displacementScale,E.displacementBias.value=x.displacementBias),x.emissiveMap&&(E.emissiveMap.value=x.emissiveMap,a(x.emissiveMap,E.emissiveMapTransform)),x.specularMap&&(E.specularMap.value=x.specularMap,a(x.specularMap,E.specularMapTransform)),x.alphaTest>0&&(E.alphaTest.value=x.alphaTest);const D=e.get(x),I=D.envMap,U=D.envMapRotation;I&&(E.envMap.value=I,E.envMapRotation.value.setFromMatrix4(Eb.makeRotationFromEuler(U)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&E.envMapRotation.value.premultiply(Og),E.reflectivity.value=x.reflectivity,E.ior.value=x.ior,E.refractionRatio.value=x.refractionRatio),x.lightMap&&(E.lightMap.value=x.lightMap,E.lightMapIntensity.value=x.lightMapIntensity,a(x.lightMap,E.lightMapTransform)),x.aoMap&&(E.aoMap.value=x.aoMap,E.aoMapIntensity.value=x.aoMapIntensity,a(x.aoMap,E.aoMapTransform))}function d(E,x){E.diffuse.value.copy(x.color),E.opacity.value=x.opacity,x.map&&(E.map.value=x.map,a(x.map,E.mapTransform))}function h(E,x){E.dashSize.value=x.dashSize,E.totalSize.value=x.dashSize+x.gapSize,E.scale.value=x.scale}function g(E,x,D,I){E.diffuse.value.copy(x.color),E.opacity.value=x.opacity,E.size.value=x.size*D,E.scale.value=I*.5,x.map&&(E.map.value=x.map,a(x.map,E.uvTransform)),x.alphaMap&&(E.alphaMap.value=x.alphaMap,a(x.alphaMap,E.alphaMapTransform)),x.alphaTest>0&&(E.alphaTest.value=x.alphaTest)}function m(E,x){E.diffuse.value.copy(x.color),E.opacity.value=x.opacity,E.rotation.value=x.rotation,x.map&&(E.map.value=x.map,a(x.map,E.mapTransform)),x.alphaMap&&(E.alphaMap.value=x.alphaMap,a(x.alphaMap,E.alphaMapTransform)),x.alphaTest>0&&(E.alphaTest.value=x.alphaTest)}function S(E,x){E.specular.value.copy(x.specular),E.shininess.value=Math.max(x.shininess,1e-4)}function _(E,x){x.gradientMap&&(E.gradientMap.value=x.gradientMap)}function v(E,x){E.metalness.value=x.metalness,x.metalnessMap&&(E.metalnessMap.value=x.metalnessMap,a(x.metalnessMap,E.metalnessMapTransform)),E.roughness.value=x.roughness,x.roughnessMap&&(E.roughnessMap.value=x.roughnessMap,a(x.roughnessMap,E.roughnessMapTransform)),x.envMap&&(E.envMapIntensity.value=x.envMapIntensity)}function y(E,x,D){E.ior.value=x.ior,x.diffuseRoughness>0&&(E.diffuseRoughness.value=x.diffuseRoughness,x.diffuseRoughnessMap&&(E.diffuseRoughnessMap.value=x.diffuseRoughnessMap,a(x.diffuseRoughnessMap,E.diffuseRoughnessMapTransform))),x.sheen>0&&(E.sheenColor.value.copy(x.sheenColor).multiplyScalar(x.sheen),E.sheenRoughness.value=x.sheenRoughness,x.sheenColorMap&&(E.sheenColorMap.value=x.sheenColorMap,a(x.sheenColorMap,E.sheenColorMapTransform)),x.sheenRoughnessMap&&(E.sheenRoughnessMap.value=x.sheenRoughnessMap,a(x.sheenRoughnessMap,E.sheenRoughnessMapTransform))),x.clearcoat>0&&(E.clearcoat.value=x.clearcoat,E.clearcoatRoughness.value=x.clearcoatRoughness,x.clearcoatMap&&(E.clearcoatMap.value=x.clearcoatMap,a(x.clearcoatMap,E.clearcoatMapTransform)),x.clearcoatRoughnessMap&&(E.clearcoatRoughnessMap.value=x.clearcoatRoughnessMap,a(x.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform)),x.clearcoatNormalMap&&(E.clearcoatNormalMap.value=x.clearcoatNormalMap,a(x.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(x.clearcoatNormalScale),x.side===Hn&&E.clearcoatNormalScale.value.negate())),x.dispersion>0&&(E.dispersion.value=x.dispersion),x.retroreflectivity>0&&(E.retroreflectivity.value=x.retroreflectivity),x.iridescence>0&&(E.iridescence.value=x.iridescence,E.iridescenceIOR.value=x.iridescenceIOR,E.iridescenceThicknessMinimum.value=x.iridescenceThicknessMinimum,E.iridescenceThicknessMaximum.value=x.iridescenceThicknessMaximum,x.iridescenceMap&&(E.iridescenceMap.value=x.iridescenceMap,a(x.iridescenceMap,E.iridescenceMapTransform)),x.iridescenceThicknessMap&&(E.iridescenceThicknessMap.value=x.iridescenceThicknessMap,a(x.iridescenceThicknessMap,E.iridescenceThicknessMapTransform))),x.transmission>0&&(E.transmission.value=x.transmission,E.transmissionSamplerMap.value=D.texture,E.transmissionSamplerSize.value.set(D.width,D.height),x.transmissionMap&&(E.transmissionMap.value=x.transmissionMap,a(x.transmissionMap,E.transmissionMapTransform)),E.thickness.value=x.thickness,x.thicknessMap&&(E.thicknessMap.value=x.thicknessMap,a(x.thicknessMap,E.thicknessMapTransform)),E.attenuationDistance.value=x.attenuationDistance,E.attenuationColor.value.copy(x.attenuationColor)),x.anisotropy>0&&(E.anisotropyVector.value.set(x.anisotropy*Math.cos(x.anisotropyRotation),x.anisotropy*Math.sin(x.anisotropyRotation)),x.anisotropyMap&&(E.anisotropyMap.value=x.anisotropyMap,a(x.anisotropyMap,E.anisotropyMapTransform))),E.specularIntensity.value=x.specularIntensity,E.specularColor.value.copy(x.specularColor),x.specularColorMap&&(E.specularColorMap.value=x.specularColorMap,a(x.specularColorMap,E.specularColorMapTransform)),x.specularIntensityMap&&(E.specularIntensityMap.value=x.specularIntensityMap,a(x.specularIntensityMap,E.specularIntensityMapTransform))}function R(E,x){x.matcap&&(E.matcap.value=x.matcap)}function N(E,x){const D=e.get(x).light;E.referencePosition.value.setFromMatrixPosition(D.matrixWorld),E.nearDistance.value=D.shadow.camera.near,E.farDistance.value=D.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:u}}function Tb(o,e,a,s){let u={},f={};function d(D,I){const U=I.program;s.uniformBlockBinding(D,U,u[D.id])}function h(D,I){let U=u[D.id];U===void 0&&(R(D),U=g(D),u[D.id]=U,D.addEventListener("dispose",E));const z=I.program;s.updateUBOMapping(D,z);const O=e.render.frame;f[D.id]!==O&&(m(D),f[D.id]=O)}function g(D){const I=o.createBuffer(),U=D.__size,z=D.usage;return o.bindBuffer(o.UNIFORM_BUFFER,I),o.bufferData(o.UNIFORM_BUFFER,U,z),o.bindBuffer(o.UNIFORM_BUFFER,null),I}function m(D){const I=u[D.id],U=D.uniforms,z=D.__cache;o.bindBuffer(o.UNIFORM_BUFFER,I);for(let O=0,M=U.length;O<M;O++){const w=U[O];if(Array.isArray(w))for(let J=0,V=w.length;J<V;J++)S(w[J],O,J,z);else S(w,O,0,z)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(D,I,U,z){if(v(D,I,U,z)===!0){const O=D.__offset,M=D.value;if(Array.isArray(M)){let w=0;for(let J=0;J<M.length;J++){const V=M[J],Y=N(V,!0);_(V,D.__data,w),w+=Y.storage/Float32Array.BYTES_PER_ELEMENT}}else _(M,D.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,O,D.__data)}}function _(D,I,U){typeof D=="number"||typeof D=="boolean"?I[U]=D:D.isMatrix3?(I[U]=D.elements[0],I[U+1]=D.elements[1],I[U+2]=D.elements[2],I[U+3]=0,I[U+4]=D.elements[3],I[U+5]=D.elements[4],I[U+6]=D.elements[5],I[U+7]=0,I[U+8]=D.elements[6],I[U+9]=D.elements[7],I[U+10]=D.elements[8],I[U+11]=0):ArrayBuffer.isView(D)?I.set(D.subarray(0,I.length-U),U):D.toArray(I,U)}function v(D,I,U,z){const O=D.value,M=I+"_"+U;if(Array.isArray(O)){z[M]===void 0&&(z[M]=[]);const w=z[M];let J=!1;for(let V=0;V<O.length;V++)y(O[V],w,V)===!0&&(J=!0);return J}return y(O,z,M)}function y(D,I,U){if(I[U]===void 0)return typeof D=="number"||typeof D=="boolean"?I[U]=D:ArrayBuffer.isView(D)?I[U]=D.slice():I[U]=D.clone(),!0;{const z=I[U];if(typeof D=="number"||typeof D=="boolean"){if(z!==D)return I[U]=D,!0}else{if(ArrayBuffer.isView(D))return!0;if(z.equals(D)===!1)return z.copy(D),!0}}return!1}function R(D){const I=D.uniforms;let U=0;const z=16;for(let M=0,w=I.length;M<w;M++){const J=Array.isArray(I[M])?I[M]:[I[M]];for(let V=0,Y=J.length;V<Y;V++){const rt=J[V],ft=Array.isArray(rt.value)?rt.value:[rt.value],F=Array.isArray(I[M])||Array.isArray(rt.value);let j=U;for(let k=0,lt=ft.length;k<lt;k++){const nt=ft[k],ut=N(nt,F),xt=U%z,Vt=xt%ut.boundary,jt=xt+Vt;U+=Vt,jt!==0&&z-jt<ut.storage&&(U+=z-jt),k===0&&(j=U),U+=ut.storage}const X=rt.type==="int"?Int32Array:rt.type==="uint"?Uint32Array:Float32Array;rt.__data=new X((U-j)/Float32Array.BYTES_PER_ELEMENT),rt.__offset=j}}const O=U%z;return O>0&&(U+=z-O),D.__size=U,D.__cache={},this}function N(D,I){const U={boundary:0,storage:0};return typeof D=="number"||typeof D=="boolean"?(U.boundary=4,U.storage=4):D.isVector2?(U.boundary=8,U.storage=8):D.isVector3||D.isColor?(U.boundary=16,U.storage=12):D.isVector4?(U.boundary=16,U.storage=16):D.isMatrix3?(U.boundary=16,U.storage=48):D.isMatrix4?(U.boundary=16,U.storage=64):D.isTexture?oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(D)?(U.boundary=16,U.storage=D.byteLength):oe("WebGLRenderer: Unsupported uniform value type.",D),I===!0&&(U.boundary=16,U.storage=Math.ceil(U.storage/16)*16),U}function E(D){const I=D.target;I.removeEventListener("dispose",E),o.deleteBuffer(u[I.id]),delete u[I.id],delete f[I.id]}function x(){for(const D in u)o.deleteBuffer(u[D]);u={},f={}}return{bind:d,update:h,dispose:x}}const bb=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ki=null;function Ab(){return Ki===null&&(Ki=new iM(bb,16,16,xr,Xi),Ki.name="DFG_LUT",Ki.minFilter=Yn,Ki.magFilter=Yn,Ki.wrapS=ua,Ki.wrapT=ua,Ki.generateMipmaps=!1,Ki.needsUpdate=!0),Ki}class Rb{constructor(e={}){const{canvas:a=Cx(),context:s=null,depth:u=!0,stencil:f=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:g=!0,preserveDrawingBuffer:m=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:_=!1,reversedDepthBuffer:v=!1,outputBufferType:y=hi}=e;this.isWebGLRenderer=!0;let R;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");R=s.getContextAttributes().alpha}else R=d;const N=y,E=new Set([rf,af,nf]),x=new Set([hi,Gi,mo,$r,tf,ef]),D=new Uint32Array(4),I=new Int32Array(4),U={textures:[],min:[],max:[],resolution:[]};let z=null,O=null;const M=[],w=[];let J=null;this.domElement=a,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=la,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const V=this;let Y=!1,rt=null,ft=null,F=null,j=null;this._outputColorSpace=ti;let X=0,k=0,lt=null,nt=-1,ut=null;const xt=new an,Vt=new an;let jt=null;const C=new Oe(0);let Q=0,St=a.width,Et=a.height,yt=1,Ft=null,te=null;const Mt=new an(0,0,St,Et),Ht=new an(0,0,St,Et);let ve=!1;const me=new $l,Qe=new cd;let Pe=!1,Ce=!1;const ee=new ln,un=new ct,Je=new an,cn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Cn=!1;function wn(){return lt===null?yt:1}let W=s;function Bn(A,H){return a.getContext(A,H)}let Be,Xe,Pt,ke,Jt,ae,L,T,tt,bt,vt,wt,Lt,dt,mt,Dt,B,pt,ht,Nt,At,Ut,Kt;try{const A={alpha:!0,depth:u,stencil:f,antialias:h,premultipliedAlpha:g,preserveDrawingBuffer:m,powerPreference:S,failIfMajorPerformanceCaveat:_};if("setAttribute"in a&&a.setAttribute("data-engine",`three.js r${Fc}`),a.addEventListener("webglcontextlost",kt,!1),a.addEventListener("webglcontextrestored",ue,!1),a.addEventListener("webglcontextcreationerror",Bt,!1),W===null){const H="webgl2";if(W=Bn(H,A),W===null)throw Bn(H)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(A){throw a.removeEventListener("webglcontextlost",kt,!1),a.removeEventListener("webglcontextrestored",ue,!1),a.removeEventListener("webglcontextcreationerror",Bt,!1),we("WebGLRenderer: "+A.message),A}function $t(){Be=new Dy(W),Be.init(),At=new _b(W,Be),Xe=new Sy(W,Be,e,At),Pt=new mb(W,Be),Xe.reversedDepthBuffer&&v&&Pt.buffers.depth.setReversed(!0),ft=W.createFramebuffer(),F=W.createFramebuffer(),j=W.createFramebuffer(),ke=new Ly(W),Jt=new eb,ae=new gb(W,Be,Pt,Jt,Xe,At,ke),L=new wy(V),T=new mM(W),Ut=new _y(W,T),tt=new Ny(W,T,ke,Ut),bt=new Py(W,tt,T,Ut,ke),pt=new Oy(W,Xe,ae),mt=new xy(Jt),vt=new tb(V,L,Be,Xe,Ut,mt),wt=new yb(V,Jt),Lt=new ib,dt=new ub(Be),B=new gy(V,L,Pt,bt,R,g),Dt=new pb(V,bt,Xe),Kt=new Tb(W,ke,Xe,Pt),ht=new vy(W,Be,ke),Nt=new Uy(W,Be,ke),ke.programs=vt.programs,V.capabilities=Xe,V.extensions=Be,V.properties=Jt,V.renderLists=Lt,V.shadowMap=Dt,V.state=Pt,V.info=ke}N!==hi&&(J=new zy(N,a.width,a.height,h,u,f));const Tt=new Mb(V,W);this.xr=Tt,this.getContext=function(){return W},this.getContextAttributes=function(){return W.getContextAttributes()},this.forceContextLoss=function(){const A=Be.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=Be.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return yt},this.setPixelRatio=function(A){A!==void 0&&(yt=A,this.setSize(St,Et,!1))},this.getSize=function(A){return A.set(St,Et)},this.setSize=function(A,H,ot=!0){if(Tt.isPresenting){oe("WebGLRenderer: Can't change size while VR device is presenting.");return}St=A,Et=H,a.width=Math.floor(A*yt),a.height=Math.floor(H*yt),ot===!0&&(a.style.width=A+"px",a.style.height=H+"px"),J!==null&&J.setSize(a.width,a.height),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(St*yt,Et*yt).floor()},this.setDrawingBufferSize=function(A,H,ot){St=A,Et=H,yt=ot,a.width=Math.floor(A*ot),a.height=Math.floor(H*ot),this.setViewport(0,0,A,H)},this.setEffects=function(A){if(N===hi){we("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let H=0;H<A.length;H++)if(A[H].isOutputPass===!0){oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}J.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(xt)},this.getViewport=function(A){return A.copy(Mt)},this.setViewport=function(A,H,ot,et){A.isVector4?Mt.set(A.x,A.y,A.z,A.w):Mt.set(A,H,ot,et),Pt.viewport(xt.copy(Mt).multiplyScalar(wn()).round())},this.getScissor=function(A){return A.copy(Ht)},this.setScissor=function(A,H,ot,et){A.isVector4?Ht.set(A.x,A.y,A.z,A.w):Ht.set(A,H,ot,et),Pt.scissor(Vt.copy(Ht).multiplyScalar(wn()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(A){Pt.setScissorTest(ve=A)},this.setOpaqueSort=function(A){Ft=A},this.setTransparentSort=function(A){te=A},this.getClearColor=function(A){return A.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(A=!0,H=!0,ot=!0){let et=0;if(A){let it=!1;if(lt!==null){const Rt=lt.texture.format;it=E.has(Rt)}if(it){const Rt=lt.texture.type,Xt=x.has(Rt),Ct=B.getClearColor(),It=B.getClearAlpha(),qt=Ct.r,ne=Ct.g,ce=Ct.b;Xt?(D[0]=qt,D[1]=ne,D[2]=ce,D[3]=It,W.clearBufferuiv(W.COLOR,0,D)):(I[0]=qt,I[1]=ne,I[2]=ce,I[3]=It,W.clearBufferiv(W.COLOR,0,I))}else et|=W.COLOR_BUFFER_BIT}H&&(et|=W.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ot&&(et|=W.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),et!==0&&W.clear(et)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),rt=A},this.dispose=function(){a.removeEventListener("webglcontextlost",kt,!1),a.removeEventListener("webglcontextrestored",ue,!1),a.removeEventListener("webglcontextcreationerror",Bt,!1),B.dispose(),Lt.dispose(),dt.dispose(),ae.dispose(),Jt.dispose(),L.dispose(),bt.dispose(),tt.dispose(),Ut.dispose(),Kt.dispose(),vt.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",ka),Tt.removeEventListener("sessionend",Ro),ga.stop()};function kt(A){A.preventDefault(),Am("WebGLRenderer: Context Lost."),Y=!0}function ue(){Am("WebGLRenderer: Context Restored."),Y=!1;const A=ke.autoReset,H=Dt.enabled,ot=Dt.autoUpdate,et=Dt.needsUpdate,it=Dt.type;$t(),ke.autoReset=A,Dt.enabled=H,Dt.autoUpdate=ot,Dt.needsUpdate=et,Dt.type=it}function Bt(A){we("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function Ne(A){const H=A.target;H.removeEventListener("dispose",Ne),$e(H)}function $e(A){ai(A),Jt.remove(A)}function ai(A){const H=Jt.get(A).programs;H!==void 0&&(H.forEach(function(ot){vt.releaseProgram(ot)}),A.isShaderMaterial&&vt.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,ot,et,it,Rt){H===null&&(H=cn);const Xt=it.isMesh&&it.matrixWorld.determinantAffine()<0,Ct=du(A,H,ot,et,it);Pt.setMaterial(et,Xt);let It=ot.index,qt=1;if(et.wireframe===!0){if(It=tt.getWireframeAttribute(ot),It===void 0)return;qt=2}const ne=ot.drawRange,ce=ot.attributes.position;let Ot=ne.start*qt,ge=(ne.start+ne.count)*qt;Rt!==null&&(Ot=Math.max(Ot,Rt.start*qt),ge=Math.min(ge,(Rt.start+Rt.count)*qt)),It!==null?(Ot=Math.max(Ot,0),ge=Math.min(ge,It.count)):ce!=null&&(Ot=Math.max(Ot,0),ge=Math.min(ge,ce.count));const tn=ge-Ot;if(tn<0||tn===1/0)return;Ut.setup(it,et,Ct,ot,It);let Fe,be=ht;if(It!==null&&(Fe=T.get(It),be=Nt,be.setIndex(Fe)),it.isMesh)et.wireframe===!0?(Pt.setLineWidth(et.wireframeLinewidth*wn()),be.setMode(W.LINES)):be.setMode(W.TRIANGLES);else if(it.isLine){let en=et.linewidth;en===void 0&&(en=1),Pt.setLineWidth(en*wn()),it.isLineSegments?be.setMode(W.LINES):it.isLineLoop?be.setMode(W.LINE_LOOP):be.setMode(W.LINE_STRIP)}else it.isPoints?be.setMode(W.POINTS):it.isSprite&&be.setMode(W.TRIANGLES);if(it.isBatchedMesh)if(Be.get("WEBGL_multi_draw"))be.renderMultiDraw(it._multiDrawStarts,it._multiDrawCounts,it._multiDrawCount);else{const en=it._multiDrawStarts,Yt=it._multiDrawCounts,En=it._multiDrawCount,Ae=It?T.get(It).bytesPerElement:1,_a=Jt.get(et).currentProgram.getUniforms();for(let re=0;re<En;re++)_a.setValue(W,"_gl_DrawID",re),be.render(en[re]/Ae,Yt[re])}else if(it.isInstancedMesh)be.renderInstances(Ot,tn,it.count);else if(ot.isInstancedBufferGeometry){const en=ot._maxInstanceCount!==void 0?ot._maxInstanceCount:1/0,Yt=Math.min(ot.instanceCount,en);be.renderInstances(Ot,tn,Yt)}else be.render(Ot,tn)};function Cr(A,H,ot,et){rt!==null&&A.isNodeMaterial&&rt.setObject(et,A),Pe===!0&&mt.setState(A,ot,!1),A.transparent===!0&&A.side===oa&&A.forceSinglePass===!1?(A.side=Hn,A.needsUpdate=!0,qa(A,H,et),A.side=Sr,A.needsUpdate=!0,qa(A,H,et),A.side=oa):qa(A,H,et)}this.compile=function(A,H,ot=null){ot===null&&(ot=A),rt!==null&&rt.renderStart(A,H,ot),O=dt.get(ot),O.init(H),w.push(O),ot.traverseVisible(function(it){it.isLight&&it.layers.test(H.layers)&&(O.pushLight(it),it.castShadow&&O.pushShadow(it))}),A!==ot&&A.traverseVisible(function(it){it.isLight&&it.layers.test(H.layers)&&(O.pushLight(it),it.castShadow&&O.pushShadow(it))}),O.setupLights(),rt!==null&&rt.updateLights(O.state.lightsArray),Ce=this.localClippingEnabled,Pe=mt.init(this.clippingPlanes,Ce),Pe===!0&&mt.setGlobalState(this.clippingPlanes,H),rt!==null&&Dt.render(O.state.shadowsArray,ot,H);const et=new Set;return A.traverse(function(it){if(!(it.isMesh||it.isPoints||it.isLine||it.isSprite))return;const Rt=it.material;if(Rt)if(Array.isArray(Rt))for(let Xt=0;Xt<Rt.length;Xt++){const Ct=Rt[Xt];Cr(Ct,ot,H,it),et.add(Ct)}else Cr(Rt,ot,H,it),et.add(Rt)}),O=w.pop(),rt!==null&&rt.renderEnd(),et},this.compileAsync=function(A,H,ot=null){const et=this.compile(A,H,ot);return new Promise(it=>{function Rt(){if(et.forEach(function(Xt){const It=Jt.get(Xt).currentProgram;(It===void 0||It.isReady())&&et.delete(Xt)}),et.size===0){it(A);return}setTimeout(Rt,10)}Be.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let Li=null;function vs(A){Li&&Li(A)}function ka(){ga.stop()}function Ro(){ga.start()}const ga=new ig;ga.setAnimationLoop(vs),typeof self<"u"&&ga.setContext(self),this.setAnimationLoop=function(A){Li=A,Tt.setAnimationLoop(A),A===null?ga.stop():ga.start()},Tt.addEventListener("sessionstart",ka),Tt.addEventListener("sessionend",Ro),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){we("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(Y===!0)return;rt!==null&&rt.renderStart(A,H);const ot=Tt.enabled===!0&&Tt.isPresenting===!0,et=J!==null&&(lt===null||ot)&&J.begin(V,lt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(J===null||J.isCompositing()===!1)&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(H),H=Tt.getCamera()),A.isScene===!0&&A.onBeforeRender(V,A,H,lt),O=dt.get(A,w.length),O.init(H),O.state.textureUnits=ae.getTextureUnits(),w.push(O),ee.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),H.isArrayCamera?Qe.setFromArrayCamera(H):me.setFromProjectionMatrix(ee,Ri,H.reversedDepth),Ce=this.localClippingEnabled,Pe=mt.init(this.clippingPlanes,Ce),z=Lt.get(A,M.length),z.init(),M.push(z),this.info.render.frame++,Tt.enabled===!0&&Tt.isPresenting===!0){const Xt=V.xr.getDepthSensingMesh();Xt!==null&&Ss(Xt,H,-1/0,V.sortObjects)}Ss(A,H,0,V.sortObjects),z.finish(),rt!==null&&rt.updateLights(O.state.lightsArray),V.sortObjects===!0&&z.sort(Ft,te),Cn=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,Cn&&B.addToRenderList(z,A),this.info.autoReset===!0&&this.info.reset(),Pe===!0&&mt.beginShadows();const it=O.state.shadowsArray;if(Dt.render(it,A,H),Pe===!0&&mt.endShadows(),(et&&J.hasRenderPass())===!1){const Xt=z.opaque,Ct=z.transmissive;if(O.setupLights(),H.isArrayCamera){const It=H.cameras;if(Ct.length>0)for(let qt=0,ne=It.length;qt<ne;qt++){const ce=It[qt];Wa(Xt,Ct,A,ce)}Cn&&B.render(A);for(let qt=0,ne=It.length;qt<ne;qt++){const ce=It[qt];xs(z,A,ce,ce.viewport)}}else Ct.length>0&&Wa(Xt,Ct,A,H),Cn&&B.render(A),xs(z,A,H)}lt!==null&&k===0&&(ae.updateMultisampleRenderTarget(lt),ae.updateRenderTargetMipmap(lt)),et&&J.end(V),A.isScene===!0&&A.onAfterRender(V,A,H),Ut.resetDefaultState(),nt=-1,ut=null,w.pop(),w.length>0?(O=w[w.length-1],ae.setTextureUnits(O.state.textureUnits),Pe===!0&&mt.setGlobalState(V.clippingPlanes,O.state.camera)):O=null,M.pop(),M.length>0?z=M[M.length-1]:z=null,rt!==null&&rt.renderEnd()};function Ss(A,H,ot,et){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)ot=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)O.pushLight(A),A.castShadow&&O.pushShadow(A);else if(A.isSprite){const Xt=H.isArrayCamera?Qe:me;if(!A.frustumCulled||A.intersectsFrustum(Xt)){et&&Je.setFromMatrixPosition(A.matrixWorld).applyMatrix4(ee);const Ct=bt.update(A),It=A.material;It.visible&&z.push(A,Ct,It,ot,Je.z,null,H)}}else if(A.isMesh||A.isLine||A.isPoints){const Xt=H.isArrayCamera?Qe:me;if(!A.frustumCulled||A.intersectsFrustum(Xt)){const Ct=bt.update(A),It=A.material;if(et&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Je.copy(A.boundingSphere.center)):(Ct.boundingSphere===null&&Ct.computeBoundingSphere(),Je.copy(Ct.boundingSphere.center)),Je.applyMatrix4(A.matrixWorld).applyMatrix4(ee)),Array.isArray(It)){const qt=Ct.groups;for(let ne=0,ce=qt.length;ne<ce;ne++){const Ot=qt[ne],ge=It[Ot.materialIndex];ge&&ge.visible&&z.push(A,Ct,ge,ot,Je.z,Ot,H)}}else It.visible&&z.push(A,Ct,It,ot,Je.z,null,H)}}}const Rt=A.children;for(let Xt=0,Ct=Rt.length;Xt<Ct;Xt++)Ss(Rt[Xt],H,ot,et)}function xs(A,H,ot,et){const{opaque:it,transmissive:Rt,transparent:Xt}=A;O.setupLightsView(ot),Pe===!0&&mt.setGlobalState(V.clippingPlanes,ot),et&&Pt.viewport(xt.copy(et)),it.length>0&&Ms(it,H,ot),Rt.length>0&&Ms(Rt,H,ot),Xt.length>0&&Ms(Xt,H,ot),Pt.buffers.depth.setTest(!0),Pt.buffers.depth.setMask(!0),Pt.buffers.color.setMask(!0),Pt.setPolygonOffset(!1)}function Wa(A,H,ot,et){if((ot.isScene===!0?ot.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[et.id]===void 0){const Ot=Be.has("EXT_color_buffer_half_float")||Be.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[et.id]=new Wi(1,1,{generateMipmaps:!0,type:Ot?Xi:hi,minFilter:Ua,samples:Math.max(4,Xe.samples),stencilBuffer:f,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Te.workingColorSpace})}const Rt=O.state.transmissionRenderTarget[et.id],Xt=et.viewport||xt;Rt.setSize(Xt.z*V.transmissionResolutionScale,Xt.w*V.transmissionResolutionScale);const Ct=V.getRenderTarget(),It=V.getActiveCubeFace(),qt=V.getActiveMipmapLevel();V.setRenderTarget(Rt),V.getClearColor(C),Q=V.getClearAlpha(),Q<1&&V.setClearColor(16777215,.5),V.clear(),Cn&&B.render(ot);const ne=V.toneMapping;V.toneMapping=la;const ce=et.viewport;if(et.viewport!==void 0&&(et.viewport=void 0),O.setupLightsView(et),Pe===!0&&mt.setGlobalState(V.clippingPlanes,et),Ms(A,ot,et),ae.updateMultisampleRenderTarget(Rt),ae.updateRenderTargetMipmap(Rt),Be.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let ge=0,tn=H.length;ge<tn;ge++){const Fe=H[ge],{object:be,geometry:en,material:Yt,group:En}=Fe;if(Yt.side===oa&&be.layers.test(et.layers)){const Ae=Yt.side;Yt.side=Hn,Yt.needsUpdate=!0,Co(be,ot,et,en,Yt,En),Yt.side=Ae,Yt.needsUpdate=!0,Ot=!0}}Ot===!0&&(ae.updateMultisampleRenderTarget(Rt),ae.updateRenderTargetMipmap(Rt))}V.setRenderTarget(Ct,It,qt),V.setClearColor(C,Q),ce!==void 0&&(et.viewport=ce),V.toneMapping=ne}function Ms(A,H,ot){const et=H.isScene===!0?H.overrideMaterial:null;for(let it=0,Rt=A.length;it<Rt;it++){const Xt=A[it],{object:Ct,geometry:It,group:qt}=Xt;let ne=Xt.material;ne.allowOverride===!0&&et!==null&&(ne=et),Ct.layers.test(ot.layers)&&Co(Ct,H,ot,It,ne,qt)}}function Co(A,H,ot,et,it,Rt){rt!==null&&it.isNodeMaterial&&rt.setObject(A,it),A.onBeforeRender(V,H,ot,et,it,Rt),A.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),it.onBeforeRender(V,H,ot,et,A,Rt),it.transparent===!0&&it.side===oa&&it.forceSinglePass===!1?(it.side=Hn,it.needsUpdate=!0,V.renderBufferDirect(ot,H,et,it,A,Rt),it.side=Sr,it.needsUpdate=!0,V.renderBufferDirect(ot,H,et,it,A,Rt),it.side=oa):V.renderBufferDirect(ot,H,et,it,A,Rt),A.onAfterRender(V,H,ot,et,it,Rt)}function wo(A){let H=0;for(const ot of A)ot.texture!==null&&H++;return H}function qa(A,H,ot){H.isScene!==!0&&(H=cn);const et=Jt.get(A),it=O.state.lights,Rt=O.state.shadowsArray,Xt=it.state.version,Ct=vt.getParameters(A,it.state,Rt,H,ot,O.state.lightProbeGridArray),It=vt.getProgramCacheKey(Ct);let qt=et.programs;et.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?H.environment:null,et.fog=H.fog;const ne=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;et.envMap=L.get(A.envMap||et.environment,ne),et.envMapRotation=et.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,qt===void 0&&(A.addEventListener("dispose",Ne),qt=new Map,et.programs=qt,et.programVariants=new Map);let ce=qt.get(It);if(ce!==void 0){if(et.currentProgram===ce&&et.lightsStateVersion===Xt)return No(A,Ct),ce}else Ct.uniforms=vt.getUniforms(A),rt!==null&&A.isNodeMaterial&&rt.build(A,ot,Ct),A.onBeforeCompile(Ct,V),ce=vt.acquireProgram(Ct,It),qt.set(It,ce),et.uniforms=Ct.uniforms;const Ot=et.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ot.clippingPlanes=mt.uniform),No(A,Ct),et.needsLights=Sn(A),et.lightsStateVersion=Xt,et.needsLights&&(Ot.ambientLightColor.value=it.state.ambient,Ot.lightProbe.value=it.state.probe,Ot.sunLights.value=it.state.sun,Ot.sunLightShadows.value=it.state.sunShadow,Ot.directionalLights.value=it.state.directional,Ot.directionalLightShadows.value=it.state.directionalShadow,Ot.spotLights.value=it.state.spot,Ot.spotLightShadows.value=it.state.spotShadow,Ot.rectAreaLights.value=it.state.rectArea,Ot.ltc_1.value=it.state.rectAreaLTC1,Ot.ltc_2.value=it.state.rectAreaLTC2,Ot.pointLights.value=it.state.point,Ot.pointLightShadows.value=it.state.pointShadow,Ot.hemisphereLights.value=it.state.hemi,Ot.sunShadowMatrix.value=it.state.sunShadowMatrix,Ot.sunShadowCascade.value=it.state.sunShadowCascade,Ot.directionalShadowMatrix.value=it.state.directionalShadowMatrix,Ot.spotLightMatrix.value=it.state.spotLightMatrix,Ot.spotLightMap.value=it.state.spotLightMap,Ot.pointShadowMatrix.value=it.state.pointShadowMatrix),et.numLightProbeGrids=wo(O.state.lightProbeGridArray),et.currentProgram=ce,et.uniformsList=null,ce}function Do(A,H,ot,et,it){const Rt=Jt.get(A),Xt=Rt.currentProgram.id+","+et+","+it;let Ct=Rt.programVariants.get(Xt);return Ct===void 0?(Ct=qa(A,H,ot),Rt.programVariants.set(Xt,Ct)):(Rt.currentProgram=Ct,Rt.uniformsList=null,Rt.outputColorSpace=et,Rt.toneMapping=it),Ct}function Es(A){if(A.uniformsList===null){const H=A.currentProgram.getUniforms();A.uniformsList=ou.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function No(A,H){const ot=Jt.get(A);ot.outputColorSpace=H.outputColorSpace,ot.batching=H.batching,ot.batchingColor=H.batchingColor,ot.instancing=H.instancing,ot.instancingColor=H.instancingColor,ot.instancingMorph=H.instancingMorph,ot.skinning=H.skinning,ot.morphTargets=H.morphTargets,ot.morphNormals=H.morphNormals,ot.morphColors=H.morphColors,ot.morphTargetsCount=H.morphTargetsCount,ot.numClippingPlanes=H.numClippingPlanes,ot.numIntersection=H.numClipIntersection,ot.vertexAlphas=H.vertexAlphas,ot.vertexTangents=H.vertexTangents,ot.toneMapping=H.toneMapping}function du(A,H,ot,et,it){H.isScene!==!0&&(H=cn),ae.resetTextureUnits();const Rt=H.fog,Xt=et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial?H.environment:null,Ct=lt===null?V.outputColorSpace:lt.isXRRenderTarget===!0?lt.texture.colorSpace:Te.workingColorSpace,It=et.isMeshStandardMaterial||et.isMeshLambertMaterial&&!et.envMap||et.isMeshPhongMaterial&&!et.envMap,qt=L.get(et.envMap||Xt,It),ne=et.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,ce=!!ot.attributes.tangent&&(!!et.normalMap||et.anisotropy>0),Ot=!!ot.morphAttributes.position,ge=!!ot.morphAttributes.normal,tn=!!ot.morphAttributes.color;let Fe=la;et.toneMapped&&(lt===null||lt.isXRRenderTarget===!0)&&(Fe=V.toneMapping);const be=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,en=be!==void 0?be.length:0,Yt=Jt.get(et),En=O.state.lights;if(Pe===!0&&(Ce===!0||A!==ut)){const Ke=A===ut&&et.id===nt;mt.setState(et,A,Ke)}let Ae=!1,_a=!1;et.version===Yt.__version?Yt.needsLights&&Yt.lightsStateVersion!==En.state.version||it.isBatchedMesh&&Yt.batching===!1||!it.isBatchedMesh&&Yt.batching===!0||it.isBatchedMesh&&Yt.batchingColor===!0&&it._colorsTexture===null||it.isBatchedMesh&&Yt.batchingColor===!1&&it._colorsTexture!==null||it.isInstancedMesh&&Yt.instancing===!1||!it.isInstancedMesh&&Yt.instancing===!0||it.isSkinnedMesh&&Yt.skinning===!1||!it.isSkinnedMesh&&Yt.skinning===!0||it.isInstancedMesh&&Yt.instancingColor===!0&&it.instanceColor===null||it.isInstancedMesh&&Yt.instancingColor===!1&&it.instanceColor!==null||it.isInstancedMesh&&Yt.instancingMorph===!0&&it.morphTexture===null||it.isInstancedMesh&&Yt.instancingMorph===!1&&it.morphTexture!==null||Yt.envMap!==qt||et.fog===!0&&Yt.fog!==Rt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==mt.numPlanes||Yt.numIntersection!==mt.numIntersection)||Yt.vertexAlphas!==ne||Yt.vertexTangents!==ce||Yt.morphTargets!==Ot||Yt.morphNormals!==ge||Yt.morphColors!==tn||Yt.morphTargetsCount!==en||Yt.numLightProbeGrids!==wo(O.state.lightProbeGridArray)?Ae=!0:(Yt.outputColorSpace!==Ct||Yt.toneMapping!==Fe)&&(_a=!0):(Ae=!0,Yt.__version=et.version);let re=Yt.currentProgram;(Ae===!0||_a===!0)&&(re=_a===!0?Do(et,H,it,Ct,Fe):qa(et,H,it),rt&&et.isNodeMaterial&&rt.onUpdateProgram(et,re,Yt));let wr=!1,ri=!1,gi=!1;const fe=re.getUniforms(),Ue=Yt.uniforms;if(Pt.useProgram(re.program)&&(wr=!0,ri=!0,gi=!0),et.id!==nt&&(nt=et.id,ri=!0),wr||ut!==A){Pt.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),fe.setValue(W,"projectionMatrix",A.projectionMatrix),fe.setValue(W,"viewMatrix",A.matrixWorldInverse);const rn=fe.map.cameraPosition;rn!==void 0&&rn.setValue(W,un.setFromMatrixPosition(A.matrixWorld)),Xe.logarithmicDepthBuffer&&fe.setValue(W,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(et.isMeshPhongMaterial||et.isMeshToonMaterial||et.isMeshLambertMaterial||et.isMeshBasicMaterial||et.isMeshStandardMaterial||et.isShaderMaterial)&&fe.setValue(W,"isOrthographic",A.isOrthographicCamera===!0),ut!==A&&(ut=A,ri=!0,gi=!0)}if(Yt.needsLights&&(En.state.sunShadowMap.length>0&&fe.setValue(W,"sunShadowMap",En.state.sunShadowMap,ae),En.state.directionalShadowMap.length>0&&fe.setValue(W,"directionalShadowMap",En.state.directionalShadowMap,ae),En.state.spotShadowMap.length>0&&fe.setValue(W,"spotShadowMap",En.state.spotShadowMap,ae),En.state.pointShadowMap.length>0&&fe.setValue(W,"pointShadowMap",En.state.pointShadowMap,ae)),it.isSkinnedMesh){fe.setOptional(W,it,"bindMatrix"),fe.setOptional(W,it,"bindMatrixInverse");const Ke=it.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),fe.setValue(W,"boneTexture",Ke.boneTexture,ae))}it.isBatchedMesh&&(fe.setOptional(W,it,"batchingTexture"),fe.setValue(W,"batchingTexture",it._matricesTexture,ae),fe.setOptional(W,it,"batchingIdTexture"),fe.setValue(W,"batchingIdTexture",it._indirectTexture,ae),fe.setOptional(W,it,"batchingColorTexture"),it._colorsTexture!==null&&fe.setValue(W,"batchingColorTexture",it._colorsTexture,ae));const Zn=ot.morphAttributes;if((Zn.position!==void 0||Zn.normal!==void 0||Zn.color!==void 0)&&pt.update(it,ot,re),(ri||Yt.receiveShadow!==it.receiveShadow)&&(Yt.receiveShadow=it.receiveShadow,fe.setValue(W,"receiveShadow",it.receiveShadow)),(et.isMeshStandardMaterial||et.isMeshLambertMaterial||et.isMeshPhongMaterial)&&et.envMap===null&&H.environment!==null&&(Ue.envMapIntensity.value=H.environmentIntensity),Ue.dfgLUT!==void 0&&(Ue.dfgLUT.value=Ab()),ri){if(fe.setValue(W,"toneMappingExposure",V.toneMappingExposure),Yt.needsLights&&Oi(Ue,gi),Rt&&et.fog===!0&&wt.refreshFogUniforms(Ue,Rt),wt.refreshMaterialUniforms(Ue,et,yt,Et,O.state.transmissionRenderTarget[A.id]),Yt.needsLights&&Yt.numLightProbeGrids>0){const Ke=U;let rn=0;for(const _i of O.state.lightProbeGridArray)_i.texture!==null&&(Ke.textures[rn]=_i.texture,Ke.min[rn]=_i.boundingBox.min,Ke.max[rn]=_i.boundingBox.max,Ke.resolution[rn]=_i.resolution,rn++);for(const _i in Ke)Ke[_i].length=rn;Ue.probesSH.value=Ke.textures,Ue.probesMin.value=Ke.min,Ue.probesMax.value=Ke.max,Ue.probesResolution.value=Ke.resolution}ou.upload(W,Es(Yt),Ue,ae)}if(et.isShaderMaterial&&et.uniformsNeedUpdate===!0&&(ou.upload(W,Es(Yt),Ue,ae),et.uniformsNeedUpdate=!1),et.isSpriteMaterial&&fe.setValue(W,"center",it.center),fe.setValue(W,"modelViewMatrix",it.modelViewMatrix),fe.setValue(W,"normalMatrix",it.normalMatrix),fe.setValue(W,"modelMatrix",it.matrixWorld),et.uniformsGroups!==void 0){const Ke=et.uniformsGroups;for(let rn=0,_i=Ke.length;rn<_i;rn++){const hu=Ke[rn];Kt.update(hu,re),Kt.bind(hu,re)}}return re}function Oi(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.sunLights.needsUpdate=H,A.sunLightShadows.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function Sn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return X},this.getActiveMipmapLevel=function(){return k},this.getRenderTarget=function(){return lt},this.setRenderTargetTextures=function(A,H,ot){const et=Jt.get(A);et.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,et.__autoAllocateDepthBuffer===!1&&(et.__useRenderToTexture=!1),Jt.get(A.texture).__webglTexture=H,Jt.get(A.depthTexture).__webglTexture=et.__autoAllocateDepthBuffer?void 0:ot,et.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,H){const ot=Jt.get(A);ot.__webglFramebuffer=H,ot.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,ot=0){lt=A,X=H,k=ot;let et=null,it=!1,Rt=!1;if(A){const Ct=Jt.get(A);if(Ct.__useDefaultFramebuffer!==void 0){Pt.bindFramebuffer(W.FRAMEBUFFER,Ct.__webglFramebuffer),xt.copy(A.viewport),Vt.copy(A.scissor),jt=A.scissorTest,Pt.viewport(xt),Pt.scissor(Vt),Pt.setScissorTest(jt),nt=-1;return}else if(Ct.__webglFramebuffer===void 0)ae.setupRenderTarget(A);else if(Ct.__hasExternalTextures)ae.rebindTextures(A,Jt.get(A.texture).__webglTexture,Jt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const ne=A.depthTexture;if(Ct.__boundDepthTexture!==ne){if(ne!==null&&Jt.has(ne)&&(A.width!==ne.image.width||A.height!==ne.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ae.setupDepthRenderbuffer(A)}}const It=A.texture;(It.isData3DTexture||It.isDataArrayTexture||It.isCompressedArrayTexture)&&(Rt=!0);const qt=Jt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qt[H])?et=qt[H][ot]:et=qt[H],it=!0):A.samples>0&&ae.useMultisampledRTT(A)===!1?et=Jt.get(A).__webglMultisampledFramebuffer:Array.isArray(qt)?et=qt[ot]:et=qt,xt.copy(A.viewport),Vt.copy(A.scissor),jt=A.scissorTest}else xt.copy(Mt).multiplyScalar(yt).floor(),Vt.copy(Ht).multiplyScalar(yt).floor(),jt=ve;if(ot!==0&&(et=ft),Pt.bindFramebuffer(W.FRAMEBUFFER,et)&&Pt.drawBuffers(A,et),Pt.viewport(xt),Pt.scissor(Vt),Pt.setScissorTest(jt),it){const Ct=Jt.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ct.__webglTexture,ot)}else if(Rt){const Ct=H;for(let It=0;It<A.textures.length;It++){const qt=Jt.get(A.textures[It]);W.framebufferTextureLayer(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0+It,qt.__webglTexture,ot,Ct)}}else if(A!==null&&ot!==0){const Ct=Jt.get(A.texture);W.framebufferTexture2D(W.FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ct.__webglTexture,ot)}nt=-1};function Dn(A){const H=Jt.get(A);return(H.__readFormat!==A.format||H.__readType!==A.type)&&(H.__readFormat=A.format,H.__readType=A.type,H.__formatReadable=Xe.textureFormatReadable(A.format),H.__typeReadable=Xe.textureTypeReadable(A.type)),H}this.readRenderTargetPixels=function(A,H,ot,et,it,Rt,Xt,Ct=0){if(!(A&&A.isWebGLRenderTarget)){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=Jt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xt!==void 0&&(It=It[Xt],Array.isArray(It)&&(It=It[0])),It){Pt.bindFramebuffer(W.FRAMEBUFFER,It);try{const qt=A.textures[Ct],ne=qt.format,ce=qt.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ct);const Ot=Dn(qt);if(Ot.__formatReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ot.__typeReadable===!1){we("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-et&&ot>=0&&ot<=A.height-it&&W.readPixels(H,ot,et,it,At.convert(ne),At.convert(ce),Rt)}finally{const qt=lt!==null?Jt.get(lt).__webglFramebuffer:null;Pt.bindFramebuffer(W.FRAMEBUFFER,qt)}}},this.readRenderTargetPixelsAsync=async function(A,H,ot,et,it,Rt,Xt,Ct=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=Jt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Xt!==void 0&&(It=It[Xt],Array.isArray(It)&&(It=It[0])),It)if(H>=0&&H<=A.width-et&&ot>=0&&ot<=A.height-it){Pt.bindFramebuffer(W.FRAMEBUFFER,It);const qt=A.textures[Ct],ne=qt.format,ce=qt.type;A.textures.length>1&&W.readBuffer(W.COLOR_ATTACHMENT0+Ct);const Ot=Dn(qt);if(Ot.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ot.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ge=W.createBuffer();W.bindBuffer(W.PIXEL_PACK_BUFFER,ge),W.bufferData(W.PIXEL_PACK_BUFFER,Rt.byteLength,W.STREAM_READ),W.readPixels(H,ot,et,it,At.convert(ne),At.convert(ce),0),W.bindBuffer(W.PIXEL_PACK_BUFFER,null);const tn=lt!==null?Jt.get(lt).__webglFramebuffer:null;Pt.bindFramebuffer(W.FRAMEBUFFER,tn);const Fe=W.fenceSync(W.SYNC_GPU_COMMANDS_COMPLETE,0);return W.flush(),await wx(W,Fe,4),W.bindBuffer(W.PIXEL_PACK_BUFFER,ge),W.getBufferSubData(W.PIXEL_PACK_BUFFER,0,Rt),W.bindBuffer(W.PIXEL_PACK_BUFFER,null),W.deleteBuffer(ge),W.deleteSync(Fe),Rt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,H=null,ot=0){const et=Math.pow(2,-ot),it=Math.floor(A.image.width*et),Rt=Math.floor(A.image.height*et),Xt=H!==null?H.x:0,Ct=H!==null?H.y:0;ae.setTexture2D(A,0),W.copyTexSubImage2D(W.TEXTURE_2D,ot,0,0,Xt,Ct,it,Rt),Pt.unbindTexture()},this.copyTextureToTexture=function(A,H,ot=null,et=null,it=0,Rt=0){let Xt,Ct,It,qt,ne,ce,Ot,ge,tn;const Fe=A.isCompressedTexture?A.mipmaps[Rt]:A.image;if(ot!==null)Xt=ot.max.x-ot.min.x,Ct=ot.max.y-ot.min.y,It=ot.isBox3?ot.max.z-ot.min.z:1,qt=ot.min.x,ne=ot.min.y,ce=ot.isBox3?ot.min.z:0;else{const fe=Math.pow(2,-it);Xt=Math.floor(Fe.width*fe),Ct=Math.floor(Fe.height*fe),A.isDataArrayTexture?It=Fe.depth:A.isData3DTexture?It=Math.floor(Fe.depth*fe):It=1,qt=0,ne=0,ce=0}et!==null?(Ot=et.x,ge=et.y,tn=et.z):(Ot=0,ge=0,tn=0);const be=At.convert(H.format),en=At.convert(H.type);let Yt;H.isData3DTexture?(ae.setTexture3D(H,0),Yt=W.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(ae.setTexture2DArray(H,0),Yt=W.TEXTURE_2D_ARRAY):(ae.setTexture2D(H,0),Yt=W.TEXTURE_2D),Pt.activeTexture(W.TEXTURE0),Pt.pixelStorei(W.UNPACK_FLIP_Y_WEBGL,H.flipY),Pt.pixelStorei(W.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),Pt.pixelStorei(W.UNPACK_ALIGNMENT,H.unpackAlignment);const En=Pt.getParameter(W.UNPACK_ROW_LENGTH),Ae=Pt.getParameter(W.UNPACK_IMAGE_HEIGHT),_a=Pt.getParameter(W.UNPACK_SKIP_PIXELS),re=Pt.getParameter(W.UNPACK_SKIP_ROWS),wr=Pt.getParameter(W.UNPACK_SKIP_IMAGES);Pt.pixelStorei(W.UNPACK_ROW_LENGTH,Fe.width),Pt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Fe.height),Pt.pixelStorei(W.UNPACK_SKIP_PIXELS,qt),Pt.pixelStorei(W.UNPACK_SKIP_ROWS,ne),Pt.pixelStorei(W.UNPACK_SKIP_IMAGES,ce);const ri=A.isDataArrayTexture||A.isData3DTexture,gi=H.isDataArrayTexture||H.isData3DTexture;if(A.isDepthTexture){const fe=Jt.get(A),Ue=Jt.get(H),Zn=Jt.get(fe.__renderTarget),Ke=Jt.get(Ue.__renderTarget);Pt.bindFramebuffer(W.READ_FRAMEBUFFER,Zn.__webglFramebuffer),Pt.bindFramebuffer(W.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let rn=0;rn<It;rn++)ri&&(W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Jt.get(A).__webglTexture,it,ce+rn),W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Jt.get(H).__webglTexture,Rt,tn+rn)),W.blitFramebuffer(qt,ne,qt+Xt,ne+Ct,Ot,ge,Ot+Xt,ge+Ct,W.DEPTH_BUFFER_BIT,W.NEAREST);Pt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else if(it!==0||A.isRenderTargetTexture||Jt.has(A)){const fe=Jt.get(A),Ue=Jt.get(H);Pt.bindFramebuffer(W.READ_FRAMEBUFFER,F),Pt.bindFramebuffer(W.DRAW_FRAMEBUFFER,j);for(let Zn=0;Zn<It;Zn++)ri?W.framebufferTextureLayer(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,fe.__webglTexture,it,ce+Zn):W.framebufferTexture2D(W.READ_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,fe.__webglTexture,it),gi?W.framebufferTextureLayer(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,Ue.__webglTexture,Rt,tn+Zn):W.framebufferTexture2D(W.DRAW_FRAMEBUFFER,W.COLOR_ATTACHMENT0,W.TEXTURE_2D,Ue.__webglTexture,Rt),it!==0?W.blitFramebuffer(qt,ne,qt+Xt,ne+Ct,Ot,ge,Ot+Xt,ge+Ct,W.COLOR_BUFFER_BIT,W.NEAREST):gi?W.copyTexSubImage3D(Yt,Rt,Ot,ge,tn+Zn,qt,ne,Xt,Ct):W.copyTexSubImage2D(Yt,Rt,Ot,ge,qt,ne,Xt,Ct);Pt.bindFramebuffer(W.READ_FRAMEBUFFER,null),Pt.bindFramebuffer(W.DRAW_FRAMEBUFFER,null)}else gi?A.isDataTexture||A.isData3DTexture?W.texSubImage3D(Yt,Rt,Ot,ge,tn,Xt,Ct,It,be,en,Fe.data):H.isCompressedArrayTexture?W.compressedTexSubImage3D(Yt,Rt,Ot,ge,tn,Xt,Ct,It,be,Fe.data):W.texSubImage3D(Yt,Rt,Ot,ge,tn,Xt,Ct,It,be,en,Fe):A.isDataTexture?W.texSubImage2D(W.TEXTURE_2D,Rt,Ot,ge,Xt,Ct,be,en,Fe.data):A.isCompressedTexture?W.compressedTexSubImage2D(W.TEXTURE_2D,Rt,Ot,ge,Fe.width,Fe.height,be,Fe.data):W.texSubImage2D(W.TEXTURE_2D,Rt,Ot,ge,Xt,Ct,be,en,Fe);Pt.pixelStorei(W.UNPACK_ROW_LENGTH,En),Pt.pixelStorei(W.UNPACK_IMAGE_HEIGHT,Ae),Pt.pixelStorei(W.UNPACK_SKIP_PIXELS,_a),Pt.pixelStorei(W.UNPACK_SKIP_ROWS,re),Pt.pixelStorei(W.UNPACK_SKIP_IMAGES,wr),Rt===0&&H.generateMipmaps===!0&&H.mipmapsAutoUpdate===!0&&W.generateMipmap(Yt),Pt.unbindTexture()},this.initRenderTarget=function(A){Jt.get(A).__webglFramebuffer===void 0&&ae.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ae.setTextureCube(A,0):A.isData3DTexture?ae.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ae.setTexture2DArray(A,0):ae.setTexture2D(A,0),Pt.unbindTexture()},this.resetState=function(){X=0,k=0,lt=null,Pt.reset(),Ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const a=this.getContext();a.drawingBufferColorSpace=Te._getDrawingBufferColorSpace(e),a.unpackColorSpace=Te._getUnpackColorSpace()}}const Cb=1.75,wb="kreyola-orb-signal",Db=new Set(["idle","listening","thinking","speaking"]);function Nb(o,e=0,a=1){return Math.min(a,Math.max(e,o))}function uu(o,e=0){return{state:Db.has(o)?o:"idle",volume:Number.isFinite(Number(e))?Nb(Number(e)):0}}function Pg(){const o=window.location.hash.replace("#","");return uu(o,o==="speaking"?.72:0)}let cu=Pg();function gd(o,e=0){cu=uu(o,e),window.dispatchEvent(new Event("kreyola-orb-update"))}window.setOrbSignal=gd,window.addEventListener("message",o=>{if(o.source!==window.parent)return;let e=o.data;if(typeof e=="string")try{e=JSON.parse(e)}catch{return}(e==null?void 0:e.type)===wb&&gd(e.state,e.volume)}),window.addEventListener("hashchange",()=>{const o=Pg();gd(o.state,o.volume)});function Ub(){return new Va({uniforms:{uTime:{value:0},uEnergy:{value:0}},vertexShader:`
      uniform float uTime;
      uniform float uEnergy;
      varying vec3 vNormal;
      varying vec3 vPosition;
      void main() {
        float waveA = sin(position.y * 5.4 + uTime * 1.1);
        float waveB = sin(position.x * 6.7 - uTime * .82);
        float waveC = sin((position.x + position.z) * 9.1 + uTime * 1.85);
        float displacement = (waveA * .017 + waveB * .011 + waveC * .007) * (.72 + uEnergy * 1.7);
        vec3 deformed = position + normal * displacement;
        vNormal = normalize(normalMatrix * normal);
        vPosition = deformed;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(deformed, 1.0);
      }
    `,fragmentShader:`
      precision highp float;
      uniform float uTime;
      uniform float uEnergy;
      varying vec3 vNormal;
      varying vec3 vPosition;
      void main() {
        float current = sin(vPosition.y * 6.2 + vPosition.x * 3.1 + uTime * (.84 + uEnergy));
        float crossCurrent = sin(vPosition.z * 7.2 - vPosition.y * 2.9 - uTime * 1.14);
        float flow = clamp(.5 + current * .24 + crossCurrent * .13, 0.0, 1.0);
        float rim = pow(1.0 - clamp(abs(vNormal.z), 0.0, 1.0), 1.72);
        float heartbeat = .5 + .5 * sin(uTime * (1.1 + uEnergy * 3.0));
        vec3 midnight = vec3(.22, .46, .72);
        vec3 cobalt = vec3(.34, .64, .91);
        vec3 azure = vec3(.55, .82, 1.0);
        vec3 ice = vec3(.75, .96, 1.0);
        vec3 color = mix(midnight, cobalt, flow);
        color = mix(color, azure, smoothstep(.43, .88, flow) * .72);
        color += ice * rim * (.34 + uEnergy * .5);
        color += azure * heartbeat * uEnergy * .17;
        gl_FragColor = vec4(color, .98);
      }
    `,transparent:!0})}function Lb(o,e,a){var F;let s;try{s=new Rb({canvas:o,alpha:!0,antialias:!0,powerPreference:"high-performance"})}catch{return a(),{setSignal:()=>{},destroy:()=>{}}}s.setClearColor(0,0),s.setPixelRatio(Math.min(window.devicePixelRatio||1,Cb)),s.outputColorSpace=ti,s.toneMapping=Yc,s.toneMappingExposure=1.15;const u=new Zx,f=new Ui(34,1,.1,100);f.position.z=5.1;const d=new ss,h=new ss;d.add(h),u.add(d);const g=new ld({color:"#55dfff",transparent:!0,opacity:.075,side:Hn,depthWrite:!1,blending:El}),m=new qi(new yo(1.25,56,56),g);h.add(m);const S=Ub(),_=new qi(new yo(1.03,72,72),S);h.add(_);const v=new ld({color:"#55dfff",transparent:!0,opacity:.1,depthWrite:!1,blending:El}),y=new qi(new yo(.72,52,52),v);h.add(y);let R=uu("idle"),N=.14,E=performance.now(),x=0,D=!1;const I=typeof window.matchMedia=="function"?window.matchMedia("(prefers-reduced-motion: reduce)"):null;let U=(I==null?void 0:I.matches)??!1;const z=()=>{const j=e.getBoundingClientRect();s.setSize(Math.max(1,j.width),Math.max(1,j.height),!1),f.aspect=Math.max(1,j.width)/Math.max(1,j.height),f.updateProjectionMatrix()},O=j=>{const X=Math.min((j-E)/1e3,.05);E=j;const k=j/1e3,lt=R.state==="speaking",nt=R.state==="listening",ut=R.state==="thinking",xt=.5+.5*Math.sin(k*.78),Vt=.5+.5*Math.sin(k*(lt?5.8:1.2)),jt=lt?.48+R.volume*.52:nt?.48:ut?.34:.13+xt*.075;N+=(jt-N)*(1-Math.exp(-X*(lt||nt?5.2:2.1)));const C=lt?Vt*(.028+R.volume*.04):0;_.scale.setScalar(1+xt*.018+N*.057+C),y.scale.setScalar(1+xt*.035+N*.11+C*1.7),m.scale.setScalar(1.015+N*.072+xt*.018),S.uniforms.uTime.value=k,S.uniforms.uEnergy.value=N,v.opacity=.065+N*.11+C,g.opacity=.045+N*.085,h.rotation.set(Math.sin(k*.33)*.045,k*.09,0),s.render(u,f)},M=()=>{D=!1,x&&cancelAnimationFrame(x),x=0},w=j=>{D&&(O(j),x=requestAnimationFrame(w))},J=()=>{D||U||document.hidden||(D=!0,E=performance.now(),x=requestAnimationFrame(w))},V=()=>O(performance.now()),Y=()=>document.hidden?M():U?V():J(),rt=j=>{U=j.matches,e.dataset.motion=U?"reduced":"full",U?(M(),V()):J()},ft=window.ResizeObserver?new ResizeObserver(()=>{z(),U&&V()}):null;return ft==null||ft.observe(e),window.addEventListener("resize",z,{passive:!0}),document.addEventListener("visibilitychange",Y),I!=null&&I.addEventListener?I.addEventListener("change",rt):(F=I==null?void 0:I.addListener)==null||F.call(I,rt),z(),e.dataset.motion=U?"reduced":"full",V(),J(),{setSignal(j){R=uu(j.state,j.volume),e.dataset.orbState=R.state,U&&V()},destroy(){var j,X;M(),ft==null||ft.disconnect(),window.removeEventListener("resize",z),document.removeEventListener("visibilitychange",Y),I!=null&&I.removeEventListener?I.removeEventListener("change",rt):(j=I==null?void 0:I.removeListener)==null||j.call(I,rt),_.geometry.dispose(),S.dispose(),y.geometry.dispose(),v.dispose(),m.geometry.dispose(),g.dispose(),s.dispose(),(X=s.forceContextLoss)==null||X.call(s)}}}function Ob(){const o=Na.useRef(null),e=Na.useRef(null),a=Na.useRef(null),[s,u]=Na.useState(()=>cu),[f,d]=Na.useState(!1);return Na.useEffect(()=>{const h=o.current,g=e.current;if(!(!h||!g))return a.current=Lb(h,g,()=>d(!0)),a.current.setSignal(cu),()=>{var m;(m=a.current)==null||m.destroy(),a.current=null}},[]),Na.useEffect(()=>{var h;(h=a.current)==null||h.setSignal(s)},[s]),Na.useEffect(()=>{const h=()=>u(cu);return window.addEventListener("kreyola-orb-update",h),h(),()=>window.removeEventListener("kreyola-orb-update",h)},[]),xl.jsxs("main",{ref:e,className:`orb-stage${f?" orb-stage--fallback":""}`,"data-orb-state":s.state,role:"img","aria-label":"Asistan vwa KREYOLA",children:[xl.jsx("span",{className:"orb-fallback","aria-hidden":"true"}),xl.jsx("canvas",{ref:o,"aria-hidden":"true"})]})}YS.createRoot(document.getElementById("root")).render(xl.jsx(Ob,{}))})();
