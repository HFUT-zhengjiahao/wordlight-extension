"use strict";(()=>{var V0=Object.create;var Gc=Object.defineProperty;var X0=Object.getOwnPropertyDescriptor;var Y0=Object.getOwnPropertyNames;var j0=Object.getPrototypeOf,Z0=Object.prototype.hasOwnProperty;var Va=(e,a)=>()=>{try{return a||e((a={exports:{}}).exports,a),a.exports}catch(t){throw a=0,t}};var K0=(e,a,t,l)=>{if(a&&typeof a=="object"||typeof a=="function")for(let u of Y0(a))!Z0.call(e,u)&&u!==t&&Gc(e,u,{get:()=>a[u],enumerable:!(l=X0(a,u))||l.enumerable});return e};var $=(e,a,t)=>(t=e!=null?V0(j0(e)):{},K0(a||!e||!e.__esModule?Gc(t,"default",{value:e,enumerable:!0}):t,e));var $c=Va(se=>{"use strict";function wd(e,a){var t=e.length;e.push(a);e:for(;0<t;){var l=t-1>>>1,u=e[l];if(0<Fr(u,a))e[l]=a,e[t]=u,t=l;else break e}}function Xa(e){return e.length===0?null:e[0]}function Vr(e){if(e.length===0)return null;var a=e[0],t=e.pop();if(t!==a){e[0]=t;e:for(var l=0,u=e.length,o=u>>>1;l<o;){var r=2*(l+1)-1,n=e[r],i=r+1,s=e[i];if(0>Fr(n,t))i<u&&0>Fr(s,n)?(e[l]=s,e[i]=t,l=i):(e[l]=n,e[r]=t,l=r);else if(i<u&&0>Fr(s,t))e[l]=s,e[i]=t,l=i;else break e}}return a}function Fr(e,a){var t=e.sortIndex-a.sortIndex;return t!==0?t:e.id-a.id}se.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(Vc=performance,se.unstable_now=function(){return Vc.now()}):(vd=Date,Xc=vd.now(),se.unstable_now=function(){return vd.now()-Xc});var Vc,vd,Xc,dt=[],kt=[],Q0=1,La=null,Ne=3,Td=!1,co=!1,po=!1,Ad=!1,Zc=typeof setTimeout=="function"?setTimeout:null,Kc=typeof clearTimeout=="function"?clearTimeout:null,Yc=typeof setImmediate<"u"?setImmediate:null;function Gr(e){for(var a=Xa(kt);a!==null;){if(a.callback===null)Vr(kt);else if(a.startTime<=e)Vr(kt),a.sortIndex=a.expirationTime,wd(dt,a);else break;a=Xa(kt)}}function kd(e){if(po=!1,Gr(e),!co)if(Xa(dt)!==null)co=!0,Yl||(Yl=!0,Xl());else{var a=Xa(kt);a!==null&&Md(kd,a.startTime-e)}}var Yl=!1,mo=-1,Qc=5,Wc=-1;function Jc(){return Ad?!0:!(se.unstable_now()-Wc<Qc)}function Id(){if(Ad=!1,Yl){var e=se.unstable_now();Wc=e;var a=!0;try{e:{co=!1,po&&(po=!1,Kc(mo),mo=-1),Td=!0;var t=Ne;try{a:{for(Gr(e),La=Xa(dt);La!==null&&!(La.expirationTime>e&&Jc());){var l=La.callback;if(typeof l=="function"){La.callback=null,Ne=La.priorityLevel;var u=l(La.expirationTime<=e);if(e=se.unstable_now(),typeof u=="function"){La.callback=u,Gr(e),a=!0;break a}La===Xa(dt)&&Vr(dt),Gr(e)}else Vr(dt);La=Xa(dt)}if(La!==null)a=!0;else{var o=Xa(kt);o!==null&&Md(kd,o.startTime-e),a=!1}}break e}finally{La=null,Ne=t,Td=!1}a=void 0}}finally{a?Xl():Yl=!1}}}var Xl;typeof Yc=="function"?Xl=function(){Yc(Id)}:typeof MessageChannel<"u"?(bd=new MessageChannel,jc=bd.port2,bd.port1.onmessage=Id,Xl=function(){jc.postMessage(null)}):Xl=function(){Zc(Id,0)};var bd,jc;function Md(e,a){mo=Zc(function(){e(se.unstable_now())},a)}se.unstable_IdlePriority=5;se.unstable_ImmediatePriority=1;se.unstable_LowPriority=4;se.unstable_NormalPriority=3;se.unstable_Profiling=null;se.unstable_UserBlockingPriority=2;se.unstable_cancelCallback=function(e){e.callback=null};se.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):Qc=0<e?Math.floor(1e3/e):5};se.unstable_getCurrentPriorityLevel=function(){return Ne};se.unstable_next=function(e){switch(Ne){case 1:case 2:case 3:var a=3;break;default:a=Ne}var t=Ne;Ne=a;try{return e()}finally{Ne=t}};se.unstable_requestPaint=function(){Ad=!0};se.unstable_runWithPriority=function(e,a){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var t=Ne;Ne=e;try{return a()}finally{Ne=t}};se.unstable_scheduleCallback=function(e,a,t){var l=se.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?l+t:l):t=l,e){case 1:var u=-1;break;case 2:u=250;break;case 5:u=1073741823;break;case 4:u=1e4;break;default:u=5e3}return u=t+u,e={id:Q0++,callback:a,priorityLevel:e,startTime:t,expirationTime:u,sortIndex:-1},t>l?(e.sortIndex=t,wd(kt,e),Xa(dt)===null&&e===Xa(kt)&&(po?(Kc(mo),mo=-1):po=!0,Md(kd,t-l))):(e.sortIndex=u,wd(dt,e),co||Td||(co=!0,Yl||(Yl=!0,Xl()))),e};se.unstable_shouldYield=Jc;se.unstable_wrapCallback=function(e){var a=Ne;return function(){var t=Ne;Ne=a;try{return e.apply(this,arguments)}finally{Ne=t}}}});var ap=Va((iI,ep)=>{"use strict";ep.exports=$c()});var mp=Va(N=>{"use strict";var Ed=Symbol.for("react.transitional.element"),W0=Symbol.for("react.portal"),J0=Symbol.for("react.fragment"),$0=Symbol.for("react.strict_mode"),eS=Symbol.for("react.profiler"),aS=Symbol.for("react.consumer"),tS=Symbol.for("react.context"),lS=Symbol.for("react.forward_ref"),uS=Symbol.for("react.suspense"),oS=Symbol.for("react.memo"),rp=Symbol.for("react.lazy"),rS=Symbol.for("react.activity"),nS=Symbol.for("react.view_transition"),tp=Symbol.iterator;function iS(e){return e===null||typeof e!="object"?null:(e=tp&&e[tp]||e["@@iterator"],typeof e=="function"?e:null)}var np={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},ip=Object.assign,dp={};function Zl(e,a,t){this.props=e,this.context=a,this.refs=dp,this.updater=t||np}Zl.prototype.isReactComponent={};Zl.prototype.setState=function(e,a){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,a,"setState")};Zl.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function sp(){}sp.prototype=Zl.prototype;function Rd(e,a,t){this.props=e,this.context=a,this.refs=dp,this.updater=t||np}var Od=Rd.prototype=new sp;Od.constructor=Rd;ip(Od,Zl.prototype);Od.isPureReactComponent=!0;var lp=Array.isArray;function Bd(){}var le={H:null,A:null,T:null,S:null},fp=Object.prototype.hasOwnProperty;function zd(e,a,t){var l=t.ref;return{$$typeof:Ed,type:e,key:a,ref:l!==void 0?l:null,props:t}}function dS(e,a){return zd(e.type,a,e.props)}function qd(e){return typeof e=="object"&&e!==null&&e.$$typeof===Ed}function sS(e){var a={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return a[t]})}var up=/\/+/g;function Dd(e,a){return typeof e=="object"&&e!==null&&e.key!=null?sS(""+e.key):a.toString(36)}function fS(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(Bd,Bd):(e.status="pending",e.then(function(a){e.status==="pending"&&(e.status="fulfilled",e.value=a)},function(a){e.status==="pending"&&(e.status="rejected",e.reason=a)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function jl(e,a,t,l,u){var o=typeof e;(o==="undefined"||o==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(o){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Ed:case W0:r=!0;break;case rp:return r=e._init,jl(r(e._payload),a,t,l,u)}}if(r)return u=u(e),r=l===""?"."+Dd(e,0):l,lp(u)?(t="",r!=null&&(t=r.replace(up,"$&/")+"/"),jl(u,a,t,"",function(s){return s})):u!=null&&(qd(u)&&(u=dS(u,t+(u.key==null||e&&e.key===u.key?"":(""+u.key).replace(up,"$&/")+"/")+r)),a.push(u)),1;r=0;var n=l===""?".":l+":";if(lp(e))for(var i=0;i<e.length;i++)l=e[i],o=n+Dd(l,i),r+=jl(l,a,t,o,u);else if(i=iS(e),typeof i=="function")for(e=i.call(e),i=0;!(l=e.next()).done;)l=l.value,o=n+Dd(l,i++),r+=jl(l,a,t,o,u);else if(o==="object"){if(typeof e.then=="function")return jl(fS(e),a,t,l,u);throw a=String(e),Error("Objects are not valid as a React child (found: "+(a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)+"). If you meant to render a collection of children, use an array instead.")}return r}function Xr(e,a,t){if(e==null)return e;var l=[],u=0;return jl(e,l,"","",function(o){return a.call(t,o,u++)}),l}function cS(e){if(e._status===-1){var a=e._result,t=a();t.then(function(l){(e._status===0||e._status===-1)&&(e._status=1,e._result=l,t.status===void 0&&(t.status="fulfilled",t.value=l))},function(l){(e._status===0||e._status===-1)&&(e._status=2,e._result=l,t.status===void 0&&(t.status="rejected",t.reason=l))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var op=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function cp(e){var a=le.T,t={};t.types=a!==null?a.types:null,le.T=t;try{var l=e(),u=le.S;u!==null&&u(t,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(Bd,op)}catch(o){op(o)}finally{a!==null&&t.types!==null&&(a.types=t.types),le.T=a}}function pp(e){var a=le.T;if(a!==null){var t=a.types;t===null?a.types=[e]:t.indexOf(e)===-1&&t.push(e)}else cp(pp.bind(null,e))}var pS={map:Xr,forEach:function(e,a,t){Xr(e,function(){a.apply(this,arguments)},t)},count:function(e){var a=0;return Xr(e,function(){a++}),a},toArray:function(e){return Xr(e,function(a){return a})||[]},only:function(e){if(!qd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};N.Activity=rS;N.Children=pS;N.Component=Zl;N.Fragment=J0;N.Profiler=eS;N.PureComponent=Rd;N.StrictMode=$0;N.Suspense=uS;N.ViewTransition=nS;N.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=le;N.__COMPILER_RUNTIME={__proto__:null,c:function(e){return le.H.useMemoCache(e)}};N.addTransitionType=pp;N.cache=function(e){return function(){return e.apply(null,arguments)}};N.cacheSignal=function(){return null};N.cloneElement=function(e,a,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var l=ip({},e.props),u=e.key;if(a!=null)for(o in a.key!==void 0&&(u=""+a.key),a)!fp.call(a,o)||o==="key"||o==="__self"||o==="__source"||o==="ref"&&a.ref===void 0||(l[o]=a[o]);var o=arguments.length-2;if(o===1)l.children=t;else if(1<o){for(var r=Array(o),n=0;n<o;n++)r[n]=arguments[n+2];l.children=r}return zd(e.type,u,l)};N.createContext=function(e){return e={$$typeof:tS,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:aS,_context:e},e};N.createElement=function(e,a,t){var l,u={},o=null;if(a!=null)for(l in a.key!==void 0&&(o=""+a.key),a)fp.call(a,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(u[l]=a[l]);var r=arguments.length-2;if(r===1)u.children=t;else if(1<r){for(var n=Array(r),i=0;i<r;i++)n[i]=arguments[i+2];u.children=n}if(e&&e.defaultProps)for(l in r=e.defaultProps,r)u[l]===void 0&&(u[l]=r[l]);return zd(e,o,u)};N.createRef=function(){return{current:null}};N.forwardRef=function(e){return{$$typeof:lS,render:e}};N.isValidElement=qd;N.lazy=function(e){return{$$typeof:rp,_payload:{_status:-1,_result:e},_init:cS}};N.memo=function(e,a){return{$$typeof:oS,type:e,compare:a===void 0?null:a}};N.startTransition=cp;N.unstable_useCacheRefresh=function(){return le.H.useCacheRefresh()};N.use=function(e){return le.H.use(e)};N.useActionState=function(e,a,t){return le.H.useActionState(e,a,t)};N.useCallback=function(e,a){return le.H.useCallback(e,a)};N.useContext=function(e){return le.H.useContext(e)};N.useDebugValue=function(){};N.useDeferredValue=function(e,a){return le.H.useDeferredValue(e,a)};N.useEffect=function(e,a){return le.H.useEffect(e,a)};N.useEffectEvent=function(e){return le.H.useEffectEvent(e)};N.useId=function(){return le.H.useId()};N.useImperativeHandle=function(e,a,t){return le.H.useImperativeHandle(e,a,t)};N.useInsertionEffect=function(e,a){return le.H.useInsertionEffect(e,a)};N.useLayoutEffect=function(e,a){return le.H.useLayoutEffect(e,a)};N.useMemo=function(e,a){return le.H.useMemo(e,a)};N.useOptimistic=function(e,a){return le.H.useOptimistic(e,a)};N.useReducer=function(e,a,t){return le.H.useReducer(e,a,t)};N.useRef=function(e){return le.H.useRef(e)};N.useState=function(e){return le.H.useState(e)};N.useSyncExternalStore=function(e,a,t){return le.H.useSyncExternalStore(e,a,t)};N.useTransition=function(){return le.H.useTransition()};N.version="19.3.1"});var Ba=Va((sI,hp)=>{"use strict";hp.exports=mp()});var xp=Va(He=>{"use strict";var mS=Ba();function Lp(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function Mt(){}var Fe={d:{f:Mt,r:function(){throw Error(Lp(522))},D:Mt,C:Mt,L:Mt,m:Mt,X:Mt,S:Mt,M:Mt},p:0,findDOMNode:null},hS=Symbol.for("react.portal"),gS=Symbol.for("react.recoverable"),gp=Symbol.for("react.optimistic_key");function LS(e,a,t){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:hS,key:l==null?null:l===gp?gp:""+l,children:e,containerInfo:a,implementation:t}}var ho=mS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Yr(e,a){if(e==="font")return"";if(typeof a=="string")return a==="use-credentials"?a:""}He.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Fe;He.browser=function(e){return{$$typeof:gS,_reason:e}};He.createPortal=function(e,a){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)throw Error(Lp(299));return LS(e,a,null,t)};He.flushSync=function(e){var a=ho.T,t=Fe.p;try{if(ho.T=null,Fe.p=2,e)return e()}finally{ho.T=a,Fe.p=t,Fe.d.f()}};He.preconnect=function(e,a){typeof e=="string"&&(a?(a=a.crossOrigin,a=typeof a=="string"?a==="use-credentials"?a:"":void 0):a=null,Fe.d.C(e,a))};He.prefetchDNS=function(e){typeof e=="string"&&Fe.d.D(e)};He.preinit=function(e,a){if(typeof e=="string"&&a&&typeof a.as=="string"){var t=a.as,l=Yr(t,a.crossOrigin),u=typeof a.integrity=="string"?a.integrity:void 0,o=typeof a.fetchPriority=="string"?a.fetchPriority:void 0;t==="style"?Fe.d.S(e,typeof a.precedence=="string"?a.precedence:void 0,{crossOrigin:l,integrity:u,fetchPriority:o}):t==="script"&&Fe.d.X(e,{crossOrigin:l,integrity:u,fetchPriority:o,nonce:typeof a.nonce=="string"?a.nonce:void 0})}};He.preinitModule=function(e,a){if(typeof e=="string")if(typeof a=="object"&&a!==null){if(a.as==null||a.as==="script"){var t=Yr(a.as,a.crossOrigin);Fe.d.M(e,{crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}}else a==null&&Fe.d.M(e)};He.preload=function(e,a){if(typeof e=="string"&&typeof a=="object"&&a!==null&&typeof a.as=="string"){var t=a.as,l=Yr(t,a.crossOrigin);Fe.d.L(e,t,{crossOrigin:l,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,type:typeof a.type=="string"?a.type:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0,referrerPolicy:typeof a.referrerPolicy=="string"?a.referrerPolicy:void 0,imageSrcSet:typeof a.imageSrcSet=="string"?a.imageSrcSet:void 0,imageSizes:typeof a.imageSizes=="string"?a.imageSizes:void 0,media:typeof a.media=="string"?a.media:void 0})}};He.preloadModule=function(e,a){if(typeof e=="string")if(a){var t=Yr(a.as,a.crossOrigin);Fe.d.m(e,{as:typeof a.as=="string"&&a.as!=="script"?a.as:void 0,crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}else Fe.d.m(e)};He.requestFormReset=function(e){Fe.d.r(e)};He.unstable_batchedUpdates=function(e,a){return e(a)};He.useFormState=function(e,a,t){return ho.H.useFormState(e,a,t)};He.useFormStatus=function(){return ho.H.useHostTransitionStatus()};He.version="19.3.1"});var yp=Va((cI,Cp)=>{"use strict";function Sp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Sp)}catch(e){console.error(e)}}Sp(),Cp.exports=xp()});var nx=Va(ki=>{"use strict";var Ie=ap(),rh=Ba(),xS=yp();function C(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function nh(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function tr(e){for(var a=e,t=a;t&&!t.alternate;)a=t,(a.flags&4098)!==0&&(e=a.return),t=a.return;for(;a.return;)a=a.return;return a.tag===3?e:null}function ih(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function dh(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function vp(e){if(tr(e)!==e)throw Error(C(188))}function SS(e){var a=e.alternate;if(!a){if(a=tr(e),a===null)throw Error(C(188));return a!==e?null:e}for(var t=e,l=a;;){var u=t.return;if(u===null)break;var o=u.alternate;if(o===null){if(l=u.return,l!==null){t=l;continue}break}if(u.child===o.child){for(o=u.child;o;){if(o===t)return vp(u),e;if(o===l)return vp(u),a;o=o.sibling}throw Error(C(188))}if(t.return!==l.return)t=u,l=o;else{for(var r=!1,n=u.child;n;){if(n===t){r=!0,t=u,l=o;break}if(n===l){r=!0,l=u,t=o;break}n=n.sibling}if(!r){for(n=o.child;n;){if(n===t){r=!0,t=o,l=u;break}if(n===l){r=!0,l=o,t=u;break}n=n.sibling}if(!r)throw Error(C(189))}}if(t.alternate!==l)throw Error(C(190))}if(t.tag!==3)throw Error(C(188));return t.stateNode.current===t?e:a}function sh(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=sh(e),a!==null)return a;e=e.sibling}return null}function ea(e,a,t,l,u,o){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,l,u,o)||(e.tag!==22||e.memoizedState===null)&&(a||e.tag!==5&&e.tag!==27)&&ea(e.child,a,t,l,u,o))return!0;e=e.sibling}return!1}function Dl(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Ip(e){var a=!1;for(e=e.return;e!==null&&(e.tag===4&&(a=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return a}function fh(e){var a=[null,null],t=Dl(e);return t===null||ch(a,e,t.child,{foundSelf:!1}),a}function ch(e,a,t,l){for(;t!==null;){if(t===a)l.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(l.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&ch(e,a,t.child,l))return!0;t=t.sibling}return!1}function ve(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(C(559))}}var au=null,ms=null;function CS(e,a,t){return e===t?!0:e===a?(au=e,!0):!1}function yS(e,a,t){return e===t?(ms=e,!1):e===a?(ms!==null&&(au=e),!0):!1}function bp(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function hs(e,a,t){for(var l=0,u=e;u;u=t(u))l++;u=0;for(var o=a;o;o=t(o))u++;for(;0<l-u;)e=t(e),l--;for(;0<u-l;)a=t(a),u--;for(;l--;){if(e===a||a!==null&&e===a.alternate)return e;e=t(e),a=t(a)}return null}var ae=Object.assign,vS=Symbol.for("react.element"),jr=Symbol.for("react.transitional.element"),vo=Symbol.for("react.portal"),tu=Symbol.for("react.fragment"),ph=Symbol.for("react.strict_mode"),gs=Symbol.for("react.profiler"),mh=Symbol.for("react.consumer"),Wa=Symbol.for("react.context"),Tf=Symbol.for("react.forward_ref"),Ls=Symbol.for("react.suspense"),xs=Symbol.for("react.suspense_list"),Af=Symbol.for("react.memo"),Rt=Symbol.for("react.lazy"),Ss=Symbol.for("react.activity"),IS=Symbol.for("react.legacy_hidden"),bS=Symbol.for("react.memo_cache_sentinel"),Cs=Symbol.for("react.view_transition"),wS=Symbol.for("react.recoverable"),wp=Symbol.iterator;function go(e){return e===null||typeof e!="object"?null:(e=wp&&e[wp]||e["@@iterator"],typeof e=="function"?e:null)}var TS=Symbol.for("react.client.reference");function ys(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===TS?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case tu:return"Fragment";case gs:return"Profiler";case ph:return"StrictMode";case Ls:return"Suspense";case xs:return"SuspenseList";case Ss:return"Activity";case Cs:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case vo:return"Portal";case Wa:return e.displayName||"Context";case mh:return(e._context.displayName||"Context")+".Consumer";case Tf:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Af:return a=e.displayName||null,a!==null?a:ys(e.type)||"Memo";case Rt:a=e._payload,e=e._init;try{return ys(e(a))}catch{}}return null}var Io=Array.isArray,q=rh.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,j=xS.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ll={pending:!1,data:null,method:null,action:null},vs=[],lu=-1;function ut(e){return{current:e}}function Ee(e){0>lu||(e.current=vs[lu],vs[lu]=null,lu--)}function re(e,a){lu++,vs[lu]=e.current,e.current=a}var at=ut(null),Po=ut(null),Ft=ut(null),On=ut(null);function zn(e,a){switch(re(Ft,a),re(Po,e),re(at,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?Hm(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=Hm(a),e=qL(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Ee(at),re(at,e)}function Iu(){Ee(at),Ee(Po),Ee(Ft)}function Is(e){var a=e.memoizedState;a!==null&&(Ru._currentValue=a.memoizedState,re(On,e)),a=at.current;var t=qL(a,e.type);a!==t&&(re(Po,e),re(at,t))}function qn(e){Po.current===e&&(Ee(at),Ee(Po)),On.current===e&&(Ee(On),Ru._currentValue=Ll)}var Ud,Tp;function Bt(e){if(Ud===void 0)try{throw Error()}catch(t){var a=t.stack.trim().match(/\n( *(at )?)/);Ud=a&&a[1]||"",Tp=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ud+e+Tp}var Nd=!1;function Hd(e,a){if(!e||Nd)return"";Nd=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(a){var g=function(){throw Error()};if(Object.defineProperty(g.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(g,[])}catch(S){var d=S}Reflect.construct(e,[],g)}else{try{g.call()}catch(S){d=S}g=!1;try{var c=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),g=!0,new e}finally{g&&(c!==void 0?Object.defineProperty(e.prototype,"props",c):delete e.prototype.props)}}}else{try{throw Error()}catch(S){d=S}(g=e())&&typeof g.catch=="function"&&g.catch(function(){})}}catch(S){if(S&&d&&typeof S.stack=="string")return[S.stack,d.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var u=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");u&&u.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var o=l.DetermineComponentFrameRoot(),r=o[0],n=o[1];if(r&&n){var i=r.split(`
`),s=n.split(`
`);for(u=l=0;l<i.length&&!i[l].includes("DetermineComponentFrameRoot");)l++;for(;u<s.length&&!s[u].includes("DetermineComponentFrameRoot");)u++;if(l===i.length||u===s.length)for(l=i.length-1,u=s.length-1;1<=l&&0<=u&&i[l]!==s[u];)u--;for(;1<=l&&0<=u;l--,u--)if(i[l]!==s[u]){if(l!==1||u!==1)do if(l--,u--,0>u||i[l]!==s[u]){var p=`
`+i[l].replace(" at new "," at ");return e.displayName&&p.includes("<anonymous>")&&(p=p.replace("<anonymous>",e.displayName)),p}while(1<=l&&0<=u);break}}}finally{Nd=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?Bt(t):""}function AS(e,a){switch(e.tag){case 26:case 27:case 5:return Bt(e.type);case 16:return Bt("Lazy");case 13:return e.child!==a&&a!==null?Bt("Suspense Fallback"):Bt("Suspense");case 19:return Bt("SuspenseList");case 0:case 15:return Hd(e.type,!1);case 11:return Hd(e.type.render,!1);case 1:return Hd(e.type,!0);case 31:return Bt("Activity");case 30:return Bt("ViewTransition");default:return""}}function Ap(e){try{var a="",t=null;do a+=AS(e,t),t=e,e=e.return;while(e);return a}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var bs=Object.prototype.hasOwnProperty,kf=Ie.unstable_scheduleCallback,Pd=Ie.unstable_cancelCallback,kS=Ie.unstable_shouldYield,MS=Ie.unstable_requestPaint,sa=Ie.unstable_now,DS=Ie.unstable_getCurrentPriorityLevel,hh=Ie.unstable_ImmediatePriority,gh=Ie.unstable_UserBlockingPriority,Un=Ie.unstable_NormalPriority,BS=Ie.unstable_LowPriority,Lh=Ie.unstable_IdlePriority,ES=Ie.log,RS=Ie.unstable_setDisableYieldValue,lr=null,fa=null;function qt(e){if(typeof ES=="function"&&RS(e),fa&&typeof fa.setStrictMode=="function")try{fa.setStrictMode(lr,e)}catch{}}var ca=Math.clz32?Math.clz32:qS,OS=Math.log,zS=Math.LN2;function qS(e){return e>>>=0,e===0?32:31-(OS(e)/zS|0)|0}var Zr=256,Kr=262144,Qr=4194304;function cl(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function di(e,a,t){var l=e.pendingLanes;if(l===0)return 0;var u=0,o=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var n=l&134217727;return n!==0?(l=n&~o,l!==0?u=cl(l):(r&=n,r!==0?u=cl(r):t||(t=n&~e,t!==0&&(u=cl(t))))):(n=l&~o,n!==0?u=cl(n):r!==0?u=cl(r):t||(t=l&~e,t!==0&&(u=cl(t)))),u===0?0:a!==0&&a!==u&&(a&o)===0&&(o=u&-u,t=a&-a,o>=t||o===32&&(t&4194048)!==0)?a:u}function ur(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function xh(e,a){(a&8)!==0&&(a|=a&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=a;0<t;){var l=31-ca(t),u=1<<l;a|=e[l],t&=~u}return a}function US(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Sh(){var e=Qr;return Qr<<=1,(Qr&62914560)===0&&(Qr=4194304),e}function _d(e){for(var a=[],t=0;31>t;t++)a.push(e);return a}function or(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function NS(e,a,t,l,u,o){var r=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var n=e.entanglements,i=e.expirationTimes,s=e.hiddenUpdates;for(t=r&~t;0<t;){var p=31-ca(t),g=1<<p;n[p]=0,i[p]=-1;var d=s[p];if(d!==null)for(s[p]=null,p=0;p<d.length;p++){var c=d[p];c!==null&&(c.lane&=-536870913)}t&=~g}l!==0&&Ch(e,l,0),o!==0&&u===0&&e.tag!==0&&(e.suspendedLanes|=o&~(r&~a))}function Ch(e,a,t){e.pendingLanes|=a,e.suspendedLanes&=~a;var l=31-ca(a);e.entangledLanes|=a,e.entanglements[l]=e.entanglements[l]|1073741824|t&261930}function yh(e,a){var t=e.entangledLanes|=a;for(e=e.entanglements;t;){var l=31-ca(t),u=1<<l;u&a|e[l]&a&&(e[l]|=a),t&=~u}}function vh(e,a){var t=a&-a;return t=(t&42)!==0?1:Mf(t),(t&(e.suspendedLanes|a))!==0?0:t}function Mf(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Df(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ih(){var e=j.p;return e!==0?e:(e=window.event,e===void 0?32:ux(e.type))}function kp(e,a){var t=j.p;try{return j.p=e,a()}finally{j.p=t}}var vt=Math.random().toString(36).slice(2),De="__reactFiber$"+vt,aa="__reactProps$"+vt,qu="__reactContainer$"+vt,Mp="__reactEvents$"+vt,HS="__reactListeners$"+vt,PS="__reactHandles$"+vt,Dp="__reactResources$"+vt,rr="__reactMarker$"+vt,Nn="__reactLoad$"+vt;function si(e){delete e[De],delete e[aa],delete e[HS],delete e[PS]}function hl(e){var a;if(a=e[De])return a;for(var t=e.parentNode;t;){if(a=t[qu]||t[De]){if(t=a.alternate,a.child!==null||t!==null&&t.child!==null)for(e=jm(e);e!==null;){if(t=e[De])return t;e=jm(e)}return a}e=t,t=e.parentNode}return null}function Uu(e){if(e=e[De]||e[qu]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function bo(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(C(33))}function pu(e){var a=e[Dp];return a||(a=e[Dp]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function Ae(e){e[rr]=!0}function bh(e){e[Nn]=void 0}var wh=new Set,Th={};function Bl(e,a){bu(e,a),bu(e+"Capture",a)}function bu(e,a){for(Th[e]=a,e=0;e<a.length;e++)wh.add(a[e])}var _S=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Bp={},Ep={};function FS(e){return bs.call(Ep,e)?!0:bs.call(Bp,e)?!1:_S.test(e)?Ep[e]=!0:(Bp[e]=!0,!1)}var X=!1;function Rp(){var e=X;return X=!1,e}function hn(e,a,t){if(FS(a))if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var l=a.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,t)}}function Wr(e,a,t){if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,t)}}function st(e,a,t,l){if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(a,t,l)}}function ra(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Ah(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function GS(e,a,t){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var u=l.get,o=l.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return u.call(this)},set:function(r){t=""+r,o.call(this,r)}}),Object.defineProperty(e,a,{enumerable:l.enumerable}),{getValue:function(){return t},setValue:function(r){t=""+r},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function ws(e){if(!e._valueTracker){var a=Ah(e)?"checked":"value";e._valueTracker=GS(e,a,""+e[a])}}function kh(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var t=a.getValue(),l="";return e&&(l=Ah(e)?e.checked?"true":"false":e.value),e=l,e!==t?(a.setValue(e),!0):!1}var VS=/[\n"\\]/g;function va(e){return e.replace(VS,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function Ts(e,a,t,l,u,o,r,n){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),a!=null?r==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+ra(a)):e.value!==""+ra(a)&&(e.value=""+ra(a)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),a!=null?r==="number"&&e.value==a?Fd(e,ra(e.value)):Fd(e,ra(a)):t!=null?Fd(e,ra(t)):l!=null&&e.removeAttribute("value"),u==null&&o!=null&&(e.defaultChecked=!!o),u!=null&&(e.checked=u&&typeof u!="function"&&typeof u!="symbol"),n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"?e.name=""+ra(n):e.removeAttribute("name")}function Mh(e,a,t,l,u,o,r,n){if(o!=null&&typeof o!="function"&&typeof o!="symbol"&&typeof o!="boolean"&&(e.type=o),a!=null||t!=null){if(!(o!=="submit"&&o!=="reset"||a!=null)){ws(e);return}t=t!=null?""+ra(t):"",a=a!=null?""+ra(a):t,n||a===e.value||(e.value=a),e.defaultValue=a}l=l??u,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=n?e.checked:!!l,e.defaultChecked=!!l,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),ws(e)}function Fd(e,a){e.defaultValue!==""+a&&(e.defaultValue=""+a)}function mu(e,a,t,l){if(e=e.options,a){a={};for(var u=0;u<t.length;u++)a["$"+t[u]]=!0;for(t=0;t<e.length;t++)u=a.hasOwnProperty("$"+e[t].value),e[t].selected!==u&&(e[t].selected=u),u&&l&&(e[t].defaultSelected=!0)}else{for(t=""+ra(t),a=null,u=0;u<e.length;u++){if(e[u].value===t){e[u].selected=!0,l&&(e[u].defaultSelected=!0);return}a!==null||e[u].disabled||(a=e[u])}a!==null&&(a.selected=!0)}}function Dh(e,a,t){if(a!=null&&(a=""+ra(a),a!==e.value&&(e.value=a),t==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=t!=null?""+ra(t):""}function Bh(e,a,t,l){if(a==null){if(l!=null){if(t!=null)throw Error(C(92));if(Io(l)){if(1<l.length)throw Error(C(93));l=l[0]}t=l}t==null&&(t=""),a=t}t=ra(a),e.defaultValue=t,l=e.textContent,l===t&&l!==""&&l!==null&&(e.value=l),ws(e)}function wu(e,a){if(a){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=a;return}}e.textContent=a}var XS=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Op(e,a,t){var l=a.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?l?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":l?e.setProperty(a,t):typeof t!="number"||t===0||XS.has(a)?a==="float"?e.cssFloat=t:e[a]=(""+t).trim():e[a]=t+"px"}function Eh(e,a,t){if(a!=null&&typeof a!="object")throw Error(C(62));if(e=e.style,t!=null){for(var l in t)!t.hasOwnProperty(l)||a!=null&&a.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",X=!0);for(var u in a)l=a[u],a.hasOwnProperty(u)&&t[u]!==l&&(Op(e,u,l),X=!0)}else for(var o in a)a.hasOwnProperty(o)&&Op(e,o,a[o])}function Bf(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var YS=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),jS=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function gn(e){return jS.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function Ja(){}var As=null;function Ef(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var uu=null,hu=null;function zp(e){var a=Uu(e);if(a&&(e=a.stateNode)){var t=e[aa]||null;e:switch(e=a.stateNode,a.type){case"input":if(Ts(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),a=t.name,t.type==="radio"&&a!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+va(""+a)+'"][type="radio"]'),a=0;a<t.length;a++){var l=t[a];if(l!==e&&l.form===e.form){var u=l[aa]||null;if(!u)throw Error(C(90));Ts(l,u.value,u.defaultValue,u.defaultValue,u.checked,u.defaultChecked,u.type,u.name)}}for(a=0;a<t.length;a++)l=t[a],l.form===e.form&&kh(l)}break e;case"textarea":Dh(e,t.value,t.defaultValue);break e;case"select":a=t.value,a!=null&&mu(e,!!t.multiple,a,!1)}}}var Gd=!1;function Rh(e,a,t){if(Gd)return e(a,t);Gd=!0;try{var l=e(a);return l}finally{if(Gd=!1,(uu!==null||hu!==null)&&(bi(),uu&&(a=uu,e=hu,hu=uu=null,zp(a),e)))for(a=0;a<e.length;a++)zp(e[a])}}function _o(e,a){var t=e.stateNode;if(t===null)return null;var l=t[aa]||null;if(l===null)return null;t=l[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(C(231,a,typeof t));return t}var gt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ks=!1;if(gt)try{Kl={},Object.defineProperty(Kl,"passive",{get:function(){ks=!0}}),window.addEventListener("test",Kl,Kl),window.removeEventListener("test",Kl,Kl)}catch{ks=!1}var Kl,Ut=null,Rf=null,Ln=null;function Oh(){if(Ln)return Ln;var e,a=Rf,t=a.length,l,u="value"in Ut?Ut.value:Ut.textContent,o=u.length;for(e=0;e<t&&a[e]===u[e];e++);var r=t-e;for(l=1;l<=r&&a[t-l]===u[o-l];l++);return Ln=u.slice(e,1<l?1-l:void 0)}function xn(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function Jr(){return!0}function qp(){return!1}function Ye(e){function a(t,l,u,o,r){this._reactName=t,this._targetInst=u,this.type=l,this.nativeEvent=o,this.target=r,this.currentTarget=null;for(var n in e)e.hasOwnProperty(n)&&(t=e[n],this[n]=t?t(o):o[n]);return this.isDefaultPrevented=(o.defaultPrevented!=null?o.defaultPrevented:o.returnValue===!1)?Jr:qp,this.isPropagationStopped=qp,this}return ae(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=Jr)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=Jr)},persist:function(){},isPersistent:Jr}),a}var ll={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},fi=Ye(ll),nr=ae({},ll,{view:0,detail:0}),ZS=Ye(nr),Vd,Xd,Lo,ci=ae({},nr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Of,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Lo&&(Lo&&e.type==="mousemove"?(Vd=e.screenX-Lo.screenX,Xd=e.screenY-Lo.screenY):Xd=Vd=0,Lo=e),Vd)},movementY:function(e){return"movementY"in e?e.movementY:Xd}}),Up=Ye(ci),KS=ae({},ci,{dataTransfer:0}),QS=Ye(KS),WS=ae({},nr,{relatedTarget:0}),Yd=Ye(WS),JS=ae({},ll,{animationName:0,elapsedTime:0,pseudoElement:0}),$S=Ye(JS),eC=ae({},ll,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),aC=Ye(eC),tC=ae({},ll,{data:0}),Np=Ye(tC),lC={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},uC={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},oC={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function rC(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=oC[e])?!!a[e]:!1}function Of(){return rC}var nC=ae({},nr,{key:function(e){if(e.key){var a=lC[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=xn(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?uC[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Of,charCode:function(e){return e.type==="keypress"?xn(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?xn(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),iC=Ye(nC),dC=ae({},ci,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Hp=Ye(dC),sC=ae({},ll,{submitter:0}),fC=Ye(sC),cC=ae({},nr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Of}),pC=Ye(cC),mC=ae({},ll,{propertyName:0,elapsedTime:0,pseudoElement:0}),hC=Ye(mC),gC=ae({},ci,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),LC=Ye(gC),xC=ae({},ll,{newState:0,oldState:0,source:0}),SC=Ye(xC),CC=[9,13,27,32],zf=gt&&"CompositionEvent"in window,Ao=null;gt&&"documentMode"in document&&(Ao=document.documentMode);var yC=gt&&"TextEvent"in window&&!Ao,zh=gt&&(!zf||Ao&&8<Ao&&11>=Ao),Pp=" ",_p=!1;function qh(e,a){switch(e){case"keyup":return CC.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Uh(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var ou=!1;function vC(e,a){switch(e){case"compositionend":return Uh(a);case"keypress":return a.which!==32?null:(_p=!0,Pp);case"textInput":return e=a.data,e===Pp&&_p?null:e;default:return null}}function IC(e,a){if(ou)return e==="compositionend"||!zf&&qh(e,a)?(e=Oh(),Ln=Rf=Ut=null,ou=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return zh&&a.locale!=="ko"?null:a.data;default:return null}}var bC={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Fp(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!bC[e.type]:a==="textarea"}function Nh(e,a,t,l){uu?hu?hu.push(l):hu=[l]:uu=l,a=ri(a,"onChange"),0<a.length&&(t=new fi("onChange","change",null,t,l),e.push({event:t,listeners:a}))}var ko=null,Fo=null;function wC(e){RL(e,0)}function pi(e){var a=bo(e);if(kh(a))return e}function Gp(e,a){if(e==="change")return a}var Hh=!1;gt&&(gt?(en="oninput"in document,en||(jd=document.createElement("div"),jd.setAttribute("oninput","return;"),en=typeof jd.oninput=="function"),$r=en):$r=!1,Hh=$r&&(!document.documentMode||9<document.documentMode));var $r,en,jd;function Vp(){ko&&(ko.detachEvent("onpropertychange",Ph),Fo=ko=null)}function Ph(e){if(e.propertyName==="value"&&pi(Fo)){var a=[];Nh(a,Fo,e,Ef(e)),Rh(wC,a)}}function TC(e,a,t){e==="focusin"?(Vp(),ko=a,Fo=t,ko.attachEvent("onpropertychange",Ph)):e==="focusout"&&Vp()}function AC(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return pi(Fo)}function kC(e,a){if(e==="click")return pi(a)}function MC(e,a){if(e==="input"||e==="change")return pi(a)}function DC(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var ma=typeof Object.is=="function"?Object.is:DC;function Go(e,a){if(ma(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var t=Object.keys(e),l=Object.keys(a);if(t.length!==l.length)return!1;for(l=0;l<t.length;l++){var u=t[l];if(!bs.call(a,u)||!ma(e[u],a[u]))return!1}return!0}function Ms(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Xp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Yp(e,a){var t=Xp(e);e=0;for(var l;t;){if(t.nodeType===3){if(l=e+t.textContent.length,e<=a&&l>=a)return{node:t,offset:a-e};e=l}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Xp(t)}}function _h(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?_h(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function Fh(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=Ms(e.document);a instanceof e.HTMLIFrameElement;){try{var t=typeof a.contentWindow.location.href=="string"}catch{t=!1}if(t)e=a.contentWindow;else break;a=Ms(e.document)}return a}function qf(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var BC=gt&&"documentMode"in document&&11>=document.documentMode,ru=null,Ds=null,Mo=null,Bs=!1;function jp(e,a,t){var l=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;Bs||ru==null||ru!==Ms(l)||(l=ru,"selectionStart"in l&&qf(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Mo&&Go(Mo,l)||(Mo=l,l=ri(Ds,"onSelect"),0<l.length&&(a=new fi("onSelect","select",null,a,t),e.push({event:a,listeners:l}),a.target=ru)))}function sl(e,a){var t={};return t[e.toLowerCase()]=a.toLowerCase(),t["Webkit"+e]="webkit"+a,t["Moz"+e]="moz"+a,t}var nu={animationend:sl("Animation","AnimationEnd"),animationiteration:sl("Animation","AnimationIteration"),animationstart:sl("Animation","AnimationStart"),transitionrun:sl("Transition","TransitionRun"),transitionstart:sl("Transition","TransitionStart"),transitioncancel:sl("Transition","TransitionCancel"),transitionend:sl("Transition","TransitionEnd")},Zd={},Gh={};gt&&(Gh=document.createElement("div").style,"AnimationEvent"in window||(delete nu.animationend.animation,delete nu.animationiteration.animation,delete nu.animationstart.animation),"TransitionEvent"in window||delete nu.transitionend.transition);function El(e){if(Zd[e])return Zd[e];if(!nu[e])return e;var a=nu[e],t;for(t in a)if(a.hasOwnProperty(t)&&t in Gh)return Zd[e]=a[t];return e}var Vh=El("animationend"),Xh=El("animationiteration"),Yh=El("animationstart"),EC=El("transitionrun"),RC=El("transitionstart"),OC=El("transitioncancel"),jh=El("transitionend"),Zh=new Map,Es="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Es.push("scrollEnd");function Ua(e,a){Zh.set(e,a),Bl(a,[e])}var zC=0;function Lt(e,a){if(e.name!=null&&e.name!=="auto")return e.name;if(a.autoName!==null)return a.autoName;e=qa.identifierPrefix;var t=zC++;return e="_"+e+"t_"+t.toString(32)+"_",a.autoName=e}function Zp(e){if(e==null||typeof e=="string")return e;var a=null,t=vu;if(t!==null)for(var l=0;l<t.length;l++){var u=e[t[l]];if(u!=null){if(u==="none")return"none";a=a==null?u:a+(" "+u)}}return a??e.default}function It(e,a){return e=Zp(e),a=Zp(a),a==null?e==="auto"?null:e:a==="auto"?null:a}var Hn=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},Sa=[],iu=0,Uf=0;function mi(){for(var e=iu,a=Uf=iu=0;a<e;){var t=Sa[a];Sa[a++]=null;var l=Sa[a];Sa[a++]=null;var u=Sa[a];Sa[a++]=null;var o=Sa[a];if(Sa[a++]=null,l!==null&&u!==null){var r=l.pending;r===null?u.next=u:(u.next=r.next,r.next=u),l.pending=u}o!==0&&Kh(t,u,o)}}function hi(e,a,t,l){Sa[iu++]=e,Sa[iu++]=a,Sa[iu++]=t,Sa[iu++]=l,Uf|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function Nf(e,a,t,l){return hi(e,a,t,l),Pn(e)}function Rl(e,a){return hi(e,null,null,a),Pn(e)}function Kh(e,a,t){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t);for(var u=!1,o=e.return;o!==null;)o.childLanes|=t,l=o.alternate,l!==null&&(l.childLanes|=t),o.tag===22&&(e=o.stateNode,e===null||e._visibility&1||(u=!0)),e=o,o=o.return;return e.tag===3?(o=e.stateNode,u&&a!==null&&(u=31-ca(t),e=o.hiddenUpdates,l=e[u],l===null?e[u]=[a]:l.push(a),a.lane=t|536870912),o):null}function Pn(e){if(50<Ho)throw Ho=0,kn=null,Error(C(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var du={};function qC(e,a,t,l){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Je(e,a,t,l){return new qC(e,a,t,l)}function Hf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function mt(e,a){var t=e.alternate;return t===null?(t=Je(e.tag,a,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=a,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,a=e.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function Qh(e,a){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,a=t.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function Sn(e,a,t,l,u,o){var r=0;if(l=e,typeof l=="function")Hf(l)&&(r=1);else if(typeof l=="string")r=iv(e,t,at.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case Ss:return e=Je(31,t,a,u),e.elementType=Ss,e.lanes=o,e;case tu:return xl(t.children,u,o,a);case ph:r=8,u|=24;break;case gs:return e=Je(12,t,a,u|2),e.elementType=gs,e.lanes=o,e;case Ls:return e=Je(13,t,a,u),e.elementType=Ls,e.lanes=o,e;case xs:return e=Je(19,t,a,u),e.elementType=xs,e.lanes=o,e;case IS:case Cs:return e=u|32,e=Je(30,t,a,e),e.elementType=Cs,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case Wa:r=10;break e;case mh:r=9;break e;case Tf:r=11;break e;case Af:r=14;break e;case Rt:r=16,l=null;break e}r=29,t=Error(C(130,e===null?"null":typeof e,"")),l=null}return a=Je(r,t,a,u),a.elementType=e,a.type=l,a.lanes=o,a}function xl(e,a,t,l){return e=Je(7,e,l,a),e.lanes=t,e}function Kd(e,a,t){return e=Je(6,e,null,a),e.lanes=t,e}function Wh(e){var a=Je(18,null,null,0);return a.stateNode=e,a}function Qd(e,a,t){return a=Je(4,e.children!==null?e.children:[],e.key,a),a.lanes=t,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var Kp=new WeakMap;function Ia(e,a){if(typeof e=="object"&&e!==null){var t=Kp.get(e);return t!==void 0?t:(a={value:e,source:a,stack:Ap(a)},Kp.set(e,a),a)}return{value:e,source:a,stack:Ap(a)}}var su=[],fu=0,_n=null,Vo=0,Ca=[],ya=0,Jt=null,$a=1,et="";function ct(e,a){su[fu++]=Vo,su[fu++]=_n,_n=e,Vo=a}function Jh(e,a,t){Ca[ya++]=$a,Ca[ya++]=et,Ca[ya++]=Jt,Jt=e;var l=$a;e=et;var u=32-ca(l)-1;l&=~(1<<u),t+=1;var o=32-ca(a)+u;if(30<o){var r=u-u%5;o=(l&(1<<r)-1).toString(32),l>>=r,u-=r,$a=1<<32-ca(a)+u|t<<u|l,et=o+e}else $a=1<<o|t<<u|l,et=e}function gi(e){e.return!==null&&(ct(e,1),Jh(e,1,0))}function Pf(e){for(;e===_n;)_n=su[--fu],su[fu]=null,Vo=su[--fu],su[fu]=null;for(;e===Jt;)Jt=Ca[--ya],Ca[ya]=null,et=Ca[--ya],Ca[ya]=null,$a=Ca[--ya],Ca[ya]=null}function $h(e,a){Ca[ya++]=$a,Ca[ya++]=et,Ca[ya++]=Jt,$a=a.id,et=a.overflow,Jt=e}var ke=null,oe=null,P=!1,Gt=null,ba=!1,Rs=Error(C(519));function $t(e){var a=Error(C(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Xo(Ia(a,e)),Rs}function Qp(e){var a=e.stateNode,t=e.type,l=e.memoizedProps;switch(a[De]=e,a[aa]=l,t){case"dialog":_("cancel",a),_("close",a);break;case"iframe":case"object":case"embed":_("load",a);break;case"video":case"audio":for(t=0;t<Ko.length;t++)_(Ko[t],a);break;case"source":_("error",a);break;case"img":case"image":case"link":_("error",a),_("load",a);break;case"details":_("toggle",a);break;case"input":_("invalid",a),Mh(a,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":_("invalid",a);break;case"textarea":_("invalid",a),Bh(a,l.value,l.defaultValue,l.children)}t=l.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||a.textContent===""+t||l.suppressHydrationWarning===!0||zL(a.textContent,t)?(l.popover!=null&&(_("beforetoggle",a),_("toggle",a)),l.onScroll!=null&&_("scroll",a),l.onScrollEnd!=null&&_("scrollend",a),l.onClick!=null&&(a.onclick=Ja),a=!0):a=!1,a||$t(e,!0)}function Fn(e){for(ke=e.return;ke;)switch(ke.tag){case 5:case 31:case 13:ba=!1;return;case 27:case 3:ba=!0;return;default:ke=ke.return}}function Ql(e){if(e!==ke)return!1;if(!P)return Fn(e),P=!0,!1;var a=e.tag,t;if((t=a!==3&&a!==27)&&((t=a===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||xf(e.type,e.memoizedProps)),t=!t),t&&oe&&$t(e),Fn(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(317));oe=Ym(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(317));oe=Ym(e)}else a===27?(a=oe,ul(e.type)?(e=vf,vf=null,oe=e):oe=a):oe=ke?wa(e.stateNode.nextSibling):null;return!0}function vl(){oe=ke=null,P=!1}function Wd(){var e=Gt;return e!==null&&(Qe===null?Qe=e:Qe.push.apply(Qe,e),Gt=null),e}function Xo(e){Gt===null?Gt=[e]:Gt.push(e)}var Os=ut(null),Ol=null,pt=null;function Nt(e,a,t){re(Os,a._currentValue),a._currentValue=t}function ht(e){e._currentValue=Os.current,Ee(Os)}function Cn(e,a,t){for(;e!==null;){var l=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,l!==null&&(l.childLanes|=a)):l!==null&&(l.childLanes&a)!==a&&(l.childLanes|=a),e===t)break;e=e.return}}function zs(e,a,t,l){var u=e.child;for(u!==null&&(u.return=e);u!==null;){var o=u.dependencies;if(o!==null){var r=u.child;o=o.firstContext;e:for(;o!==null;){var n=o;o=u;for(var i=0;i<a.length;i++)if(n.context===a[i]){o.lanes|=t,n=o.alternate,n!==null&&(n.lanes|=t),Cn(o.return,t,e),l||(r=null);break e}o=n.next}}else if(u.tag===18){if(r=u.return,r===null)throw Error(C(341));r.lanes|=t,o=r.alternate,o!==null&&(o.lanes|=t),Cn(r,t,e),r=null}else u.tag===13&&u.memoizedState!==null&&u.memoizedState.dehydrated===null?(u.lanes|=t,r=u.alternate,r!==null&&(r.lanes|=t),Cn(u.return,t,e),r=u.child,r=r!==null?r.sibling:null):r=u.child;if(r!==null)r.return=u;else for(r=u;r!==null;){if(r===e){r=null;break}if(u=r.sibling,u!==null){u.return=r.return,r=u;break}r=r.return}u=r}}function Il(e,a,t,l){e=null;for(var u=a,o=!1;u!==null;){if(!o){if((u.flags&524288)!==0)o=!0;else if((u.flags&262144)!==0)break}if(u.tag===10){var r=u.alternate;if(r===null)throw Error(C(387));if(r=r.memoizedProps,r!==null){var n=u.type;ma(u.pendingProps.value,r.value)||(e!==null?e.push(n):e=[n])}}else if(u===On.current){if(r=u.alternate,r===null)throw Error(C(387));r.memoizedState.memoizedState!==u.memoizedState.memoizedState&&(e!==null?e.push(Ru):e=[Ru])}u=u.return}return e!==null&&zs(a,e,t,l),a.flags|=262144,e!==null}function Gn(e){for(e=e.firstContext;e!==null;){if(!ma(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function bl(e){Ol=e,pt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Be(e){return eg(Ol,e)}function an(e,a){return Ol===null&&bl(e),eg(e,a)}function eg(e,a){var t=a._currentValue;if(a={context:a,memoizedValue:t,next:null},pt===null){if(e===null)throw Error(C(308));pt=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else pt=pt.next=a;return t}var UC=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(t,l){e.push(l)}};this.abort=function(){a.aborted=!0,e.forEach(function(t){return t()})}},NC=Ie.unstable_scheduleCallback,HC=Ie.unstable_NormalPriority,Se={$$typeof:Wa,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function _f(){return{controller:new UC,data:new Map,refCount:0}}function ir(e){e.refCount--,e.refCount===0&&NC(HC,function(){e.controller.abort()})}function Wp(e,a){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<a.length;e++){var l=a[e];t.indexOf(l)===-1&&t.push(l)}}}var wo=null;function PC(e){var a=e.transitionTypes;return e.transitionTypes=null,a}var Do=null,qs=0,wl=0,gu=null;function _C(e,a){if(Do===null){var t=Do=[];qs=0,wl=hc(),gu={status:"pending",value:void 0,then:function(l){t.push(l)}}}return qs++,a.then(Jp,Jp),a}function Jp(){if(--qs===0&&(wo=null,Do!==null)){gu!==null&&(gu.status="fulfilled");var e=Do;Do=null,wl=0,gu=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function FC(e,a){var t=[],l={status:"pending",value:null,reason:null,then:function(u){t.push(u)}};return e.then(function(){l.status="fulfilled",l.value=a;for(var u=0;u<t.length;u++)(0,t[u])(a)},function(u){for(l.status="rejected",l.reason=u,u=0;u<t.length;u++)(0,t[u])(void 0)}),l}var $p=q.S;q.S=function(e,a){if(xL=sa(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&_C(e,a),wo!==null)for(var t=Du;t!==null;)Wp(t,wo),t=t.next;if(t=e.types,t!==null){for(var l=Du;l!==null;)Wp(l,t),l=l.next;if(wl!==0){l=wo,l===null&&(l=wo=[]);for(var u=0;u<t.length;u++){var o=t[u];l.indexOf(o)===-1&&l.push(o)}}}$p!==null&&$p(e,a)};var Sl=ut(null);function Ff(){var e=Sl.current;return e!==null?e:ee.pooledCache}function yn(e,a){a===null?re(Sl,Sl.current):re(Sl,a.pool)}function ag(){var e=Ff();return e===null?null:{parent:Se._currentValue,pool:e}}var Nu=Error(C(460)),Gf=Error(C(474)),Li=Error(C(542)),Vn={then:function(){}};function em(e){return e=e.status,e==="fulfilled"||e==="rejected"}function tg(e,a,t){switch(t=e[t],t===void 0?e.push(a):t!==a&&(a.then(Ja,Ja),a=t),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,tm(e),e===void 0&&!("reason"in a)?Error(C(600)):e;default:if(typeof a.status=="string")a.then(Ja,Ja);else{if(e=ee,e!==null&&100<e.shellSuspendCounter)throw Error(C(482));e=a,e.status="pending",e.then(function(l){if(a.status==="pending"){var u=a;u.status="fulfilled",u.value=l}},function(l){if(a.status==="pending"){var u=a;u.status="rejected",u.reason=l}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,tm(e),e}throw Cl=a,Nu}}function pl(e){try{var a=e._init;return a(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(Cl=t,Nu):t}}var Cl=null;function am(){if(Cl===null)throw Error(C(459));var e=Cl;return Cl=null,e}function tm(e){if(e===Nu||e===Li)throw Error(C(483))}var Lu=null,Yo=0;function tn(e){var a=Yo;return Yo+=1,Lu===null&&(Lu=[]),tg(Lu,e,a)}function Dt(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function ln(e,a){throw a.$$typeof===vS?Error(C(525)):(e=Object.prototype.toString.call(a),Error(C(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function lg(e){function a(m,f){if(e){var h=m.deletions;h===null?(m.deletions=[f],m.flags|=16):h.push(f)}}function t(m,f){if(!e)return null;for(;f!==null;)a(m,f),f=f.sibling;return null}function l(m){for(var f=new Map;m!==null;)m.key===null?f.set(m.index,m):f.set(m.key,m),m=m.sibling;return f}function u(m,f){return m=mt(m,f),m.index=0,m.sibling=null,m}function o(m,f,h){return m.index=h,e?(h=m.alternate,h!==null?(h=h.index,h<f?(m.flags|=2,f):h):(m.flags|=134217730,f)):(m.flags|=1048576,f)}function r(m){return e&&m.alternate===null&&(m.flags|=134217730),m}function n(m,f,h,L){return f===null||f.tag!==6?(f=Kd(h,m.mode,L),f.return=m,f):(f=u(f,h),f.return=m,f)}function i(m,f,h,L){var v=h.type;return v===tu?(m=p(m,f,h.props.children,L,h.key),Dt(m,h),m):f!==null&&(f.elementType===v||typeof v=="object"&&v!==null&&v.$$typeof===Rt&&pl(v)===f.type)?(f=u(f,h.props),Dt(f,h),f.return=m,f):(f=Sn(h.type,h.key,h.props,null,m.mode,L),Dt(f,h),f.return=m,f)}function s(m,f,h,L){return f===null||f.tag!==4||f.stateNode.containerInfo!==h.containerInfo||f.stateNode.implementation!==h.implementation?(f=Qd(h,m.mode,L),f.return=m,f):(f=u(f,h.children||[]),f.return=m,f)}function p(m,f,h,L,v){return f===null||f.tag!==7?(f=xl(h,m.mode,L,v),f.return=m,f):(f=u(f,h),f.return=m,f)}function g(m,f,h){if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return f=Kd(""+f,m.mode,h),f.return=m,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case jr:return h=Sn(f.type,f.key,f.props,null,m.mode,h),Dt(h,f),h.return=m,h;case vo:return f=Qd(f,m.mode,h),f.return=m,f;case Rt:return f=pl(f),g(m,f,h)}if(Io(f)||go(f))return f=xl(f,m.mode,h,null),f.return=m,f;if(typeof f.then=="function")return g(m,tn(f),h);if(f.$$typeof===Wa)return g(m,an(m,f),h);ln(m,f)}return null}function d(m,f,h,L){var v=f!==null?f.key:null;if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return v!==null?null:n(m,f,""+h,L);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case jr:return h.key===v?i(m,f,h,L):null;case vo:return h.key===v?s(m,f,h,L):null;case Rt:return h=pl(h),d(m,f,h,L)}if(Io(h)||go(h))return v!==null?null:p(m,f,h,L,null);if(typeof h.then=="function")return d(m,f,tn(h),L);if(h.$$typeof===Wa)return d(m,f,an(m,h),L);ln(m,h)}return null}function c(m,f,h,L,v){if(typeof L=="string"&&L!==""||typeof L=="number"||typeof L=="bigint")return m=m.get(h)||null,n(f,m,""+L,v);if(typeof L=="object"&&L!==null){switch(L.$$typeof){case jr:return m=m.get(L.key===null?h:L.key)||null,i(f,m,L,v);case vo:return m=m.get(L.key===null?h:L.key)||null,s(f,m,L,v);case Rt:return L=pl(L),c(m,f,h,L,v)}if(Io(L)||go(L))return m=m.get(h)||null,p(f,m,L,v,null);if(typeof L.then=="function")return c(m,f,h,tn(L),v);if(L.$$typeof===Wa)return c(m,f,h,an(f,L),v);ln(f,L)}return null}function S(m,f,h,L){for(var v=null,R=null,M=f,B=f=0,ne=null;M!==null&&B<h.length;B++){M.index>B?(ne=M,M=null):ne=M.sibling;var U=d(m,M,h[B],L);if(U===null){M===null&&(M=ne);break}e&&M&&U.alternate===null&&a(m,M),f=o(U,f,B),R===null?v=U:R.sibling=U,R=U,M=ne}if(B===h.length)return t(m,M),P&&ct(m,B),v;if(M===null){for(;B<h.length;B++)M=g(m,h[B],L),M!==null&&(f=o(M,f,B),R===null?v=M:R.sibling=M,R=M);return P&&ct(m,B),v}for(M=l(M);B<h.length;B++)ne=c(M,m,B,h[B],L),ne!==null&&(e&&(U=ne.alternate,U!==null&&M.delete(U.key===null?B:U.key)),f=o(ne,f,B),R===null?v=ne:R.sibling=ne,R=ne);return e&&M.forEach(function(je){return a(m,je)}),P&&ct(m,B),v}function b(m,f,h,L){if(h==null)throw Error(C(151));for(var v=null,R=null,M=f,B=f=0,ne=null,U=h.next();M!==null&&!U.done;B++,U=h.next()){M.index>B?(ne=M,M=null):ne=M.sibling;var je=d(m,M,U.value,L);if(je===null){M===null&&(M=ne);break}e&&M&&je.alternate===null&&a(m,M),f=o(je,f,B),R===null?v=je:R.sibling=je,R=je,M=ne}if(U.done)return t(m,M),P&&ct(m,B),v;if(M===null){for(;!U.done;B++,U=h.next())U=g(m,U.value,L),U!==null&&(f=o(U,f,B),R===null?v=U:R.sibling=U,R=U);return P&&ct(m,B),v}for(M=l(M);!U.done;B++,U=h.next())U=c(M,m,B,U.value,L),U!==null&&(e&&(ne=U.alternate,ne!==null&&M.delete(ne.key===null?B:ne.key)),f=o(U,f,B),R===null?v=U:R.sibling=U,R=U);return e&&M.forEach(function(ka){return a(m,ka)}),P&&ct(m,B),v}function D(m,f,h,L){if(typeof h=="object"&&h!==null&&h.type===tu&&h.key===null&&h.props.ref===void 0&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case jr:e:{for(var v=h.key;f!==null;){if(f.key===v){if(v=h.type,v===tu){if(f.tag===7){t(m,f.sibling),L=u(f,h.props.children),Dt(L,h),L.return=m,m=L;break e}}else if(f.elementType===v||typeof v=="object"&&v!==null&&v.$$typeof===Rt&&pl(v)===f.type){t(m,f.sibling),L=u(f,h.props),Dt(L,h),L.return=m,m=L;break e}t(m,f);break}else a(m,f);f=f.sibling}h.type===tu?(L=xl(h.props.children,m.mode,L,h.key),Dt(L,h),L.return=m,m=L):(L=Sn(h.type,h.key,h.props,null,m.mode,L),Dt(L,h),L.return=m,m=L)}return r(m);case vo:e:{for(v=h.key;f!==null;){if(f.key===v)if(f.tag===4&&f.stateNode.containerInfo===h.containerInfo&&f.stateNode.implementation===h.implementation){t(m,f.sibling),L=u(f,h.children||[]),L.return=m,m=L;break e}else{t(m,f);break}else a(m,f);f=f.sibling}L=Qd(h,m.mode,L),L.return=m,m=L}return r(m);case Rt:return h=pl(h),D(m,f,h,L)}if(Io(h))return S(m,f,h,L);if(go(h)){if(v=go(h),typeof v!="function")throw Error(C(150));return h=v.call(h),b(m,f,h,L)}if(typeof h.then=="function")return D(m,f,tn(h),L);if(h.$$typeof===Wa)return D(m,f,an(m,h),L);ln(m,h)}return typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint"?(h=""+h,f!==null&&f.tag===6?(t(m,f.sibling),L=u(f,h),L.return=m,m=L):(t(m,f),L=Kd(h,m.mode,L),L.return=m,m=L),r(m)):t(m,f)}return function(m,f,h,L){try{Yo=0;var v=D(m,f,h,L);return Lu=null,v}catch(M){if(M===Nu||M===Li)throw M;var R=Je(29,M,null,m.mode);return R.lanes=L,R.return=m,R}}}var Tl=lg(!0),ug=lg(!1),Ot=!1;function Vf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Us(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Vt(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Xt(e,a,t){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Y&2)!==0){var u=l.pending;return u===null?a.next=a:(a.next=u.next,u.next=a),l.pending=a,a=Pn(e),Kh(e,null,t),a}return hi(e,l,a,t),Pn(e)}function Bo(e,a,t){if(a=a.updateQueue,a!==null&&(a=a.shared,(t&4194048)!==0)){var l=a.lanes;l&=e.pendingLanes,t|=l,a.lanes=t,yh(e,t)}}function Jd(e,a){var t=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,t===l)){var u=null,o=null;if(t=t.firstBaseUpdate,t!==null){do{var r={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};o===null?u=o=r:o=o.next=r,t=t.next}while(t!==null);o===null?u=o=a:o=o.next=a}else u=o=a;t={baseState:l.baseState,firstBaseUpdate:u,lastBaseUpdate:o,shared:l.shared,callbacks:l.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=a:e.next=a,t.lastBaseUpdate=a}var Ns=!1;function Eo(){if(Ns){var e=gu;if(e!==null)throw e}}function Ro(e,a,t,l){Ns=!1;var u=e.updateQueue;Ot=!1;var o=u.firstBaseUpdate,r=u.lastBaseUpdate,n=u.shared.pending;if(n!==null){u.shared.pending=null;var i=n,s=i.next;i.next=null,r===null?o=s:r.next=s,r=i;var p=e.alternate;p!==null&&(p=p.updateQueue,n=p.lastBaseUpdate,n!==r&&(n===null?p.firstBaseUpdate=s:n.next=s,p.lastBaseUpdate=i))}if(o!==null){var g=u.baseState;r=0,p=s=i=null,n=o;do{var d=n.lane&-536870913,c=d!==n.lane;if(c?(G&d)===d:(l&d)===d){d!==0&&d===wl&&(Ns=!0),p!==null&&(p=p.next={lane:0,tag:n.tag,payload:n.payload,callback:null,next:null});e:{var S=e,b=n;d=a;var D=t;switch(b.tag){case 1:if(S=b.payload,typeof S=="function"){g=S.call(D,g,d);break e}g=S;break e;case 3:S.flags=S.flags&-65537|128;case 0:if(S=b.payload,d=typeof S=="function"?S.call(D,g,d):S,d==null)break e;g=ae({},g,d);break e;case 2:Ot=!0}}d=n.callback,d!==null&&(e.flags|=64,c&&(e.flags|=8192),c=u.callbacks,c===null?u.callbacks=[d]:c.push(d))}else c={lane:d,tag:n.tag,payload:n.payload,callback:n.callback,next:null},p===null?(s=p=c,i=g):p=p.next=c,r|=d;if(n=n.next,n===null){if(n=u.shared.pending,n===null)break;c=n,n=c.next,c.next=null,u.lastBaseUpdate=c,u.shared.pending=null}}while(!0);p===null&&(i=g),u.baseState=i,u.firstBaseUpdate=s,u.lastBaseUpdate=p,o===null&&(u.shared.lanes=0),tl|=r,e.lanes=r,e.memoizedState=g}}function og(e,a){if(typeof e!="function")throw Error(C(191,e));e.call(a)}function rg(e,a){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)og(t[e],a)}var el=ut(null),Xn=ut(0);function lm(e,a){e=yt,re(Xn,e),re(el,a),yt=e|a.baseLanes}function Hs(){re(Xn,yt),re(el,el.current)}function Xf(){yt=Xn.current,Ee(el),Ee(Xn)}var ze=ut(null),Pe=null;function Yt(e){var a=e.alternate;re(Re,Re.current&1),re(ze,e),Pe===null&&(a===null||el.current!==null||a.memoizedState!==null)&&(Pe=e)}function Ps(e){re(Re,Re.current),re(ze,e),Pe===null&&(Pe=e)}function ng(e){e.tag===22?(re(Re,Re.current),re(ze,e),Pe===null&&(Pe=e)):jt()}function jt(){re(Re,Re.current),re(ze,ze.current)}function na(e){Ee(ze),Pe===e&&(Pe=null),Ee(Re)}var Re=ut(0);function jo(e,a){re(ze,ze.current),re(Re,a)}function Yf(e){Ee(Re),Ee(ze),Pe===e&&(Pe=null)}function Yn(e){for(var a=e;a!==null;){if(a.tag===13){var t=a.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||yf(t)||Sc(t)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var xt=0,H=null,J=null,xe=null,jn=!1,xu=!1,Al=!1,Zn=0,Zo=0,Su=null,GC=0;function me(){throw Error(C(321))}function jf(e,a){if(a===null)return!1;for(var t=0;t<a.length&&t<e.length;t++)if(!ma(e[t],a[t]))return!1;return!0}function Zf(e,a,t,l,u,o){return xt=o,H=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,q.H=e===null||e.memoizedState===null?Ng:Hg,Al=!1,o=t(l,u),Al=!1,xu&&(o=dg(a,t,l,u)),ig(e),o}function ig(e){q.H=Kn;var a=J!==null&&J.next!==null;if(xt=0,xe=J=H=null,jn=!1,Zo=0,Su=null,a)throw Error(C(300));e===null||Ce||(e=e.dependencies,e!==null&&Gn(e)&&(Ce=!0))}function dg(e,a,t,l){H=e;var u=0;do{if(xu&&(Su=null),Zo=0,xu=!1,25<=u)throw Error(C(301));if(u+=1,xe=J=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}q.H=WC,o=a(t,l)}while(xu);return o}function VC(){var e=q.H,a=e.useState()[0];return a=typeof a.then=="function"?dr(a):a,e=e.useState()[0],(J!==null?J.memoizedState:null)!==e&&(H.flags|=1024),a}function Kf(){var e=Zn!==0;return Zn=0,e}function Qf(e,a,t){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~t}function Wf(e){if(jn){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}jn=!1}xt=0,xe=J=H=null,xu=!1,Zo=Zn=0,Su=null}function Xe(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return xe===null?H.memoizedState=xe=e:xe=xe.next=e,xe}function Le(){if(J===null){var e=H.alternate;e=e!==null?e.memoizedState:null}else e=J.next;var a=xe===null?H.memoizedState:xe.next;if(a!==null)xe=a,J=e;else{if(e===null)throw H.alternate===null?Error(C(467)):Error(C(310));J=e,e={memoizedState:J.memoizedState,baseState:J.baseState,baseQueue:J.baseQueue,queue:J.queue,next:null},xe===null?H.memoizedState=xe=e:xe=xe.next=e}return xe}function xi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function dr(e){var a=Zo;return Zo+=1,Su===null&&(Su=[]),e=tg(Su,e,a),a=H,(xe===null?a.memoizedState:xe.next)===null&&(a=a.alternate,q.H=a===null||a.memoizedState===null?Ng:Hg),e}function Si(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return dr(e);if(e.$$typeof===wS)return;if(e.$$typeof===Wa)return Be(e)}throw Error(C(438,String(e)))}function Jf(e){var a=null,t=H.updateQueue;if(t!==null&&(a=t.memoCache),a==null){var l=H.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(a={data:l.data.map(function(u){return u.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),t===null&&(t=xi(),H.updateQueue=t),t.memoCache=a,t=a.data[a.index],t===void 0)for(t=a.data[a.index]=Array(e),l=0;l<e;l++)t[l]=bS;return a.index++,t}function St(e,a){return typeof a=="function"?a(e):a}function vn(e){var a=Le();return $f(a,J,e)}function $f(e,a,t){var l=e.queue;if(l===null)throw Error(C(311));l.lastRenderedReducer=t;var u=e.baseQueue,o=l.pending;if(o!==null){if(u!==null){var r=u.next;u.next=o.next,o.next=r}a.baseQueue=u=o,l.pending=null}if(o=e.baseState,u===null)e.memoizedState=o;else{a=u.next;var n=r=null,i=null,s=a,p=!1;do{var g=s.lane&-536870913;if(g!==s.lane?(G&g)===g:(xt&g)===g){var d=s.revertLane;if(d===0)i!==null&&(i=i.next={lane:0,revertLane:0,gesture:null,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null}),g===wl&&(p=!0);else if((xt&d)===d){s=s.next,d===wl&&(p=!0);continue}else g={lane:0,revertLane:s.revertLane,gesture:null,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null},i===null?(n=i=g,r=o):i=i.next=g,H.lanes|=d,tl|=d;g=s.action,Al&&t(o,g),o=s.hasEagerState?s.eagerState:t(o,g)}else d={lane:g,revertLane:s.revertLane,gesture:s.gesture,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null},i===null?(n=i=d,r=o):i=i.next=d,H.lanes|=g,tl|=g;s=s.next}while(s!==null&&s!==a);if(i===null?r=o:i.next=n,!ma(o,e.memoizedState)&&(Ce=!0,p&&(t=gu,t!==null)))throw t;e.memoizedState=o,e.baseState=r,e.baseQueue=i,l.lastRenderedState=o}return u===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function $d(e){var a=Le(),t=a.queue;if(t===null)throw Error(C(311));t.lastRenderedReducer=e;var l=t.dispatch,u=t.pending,o=a.memoizedState;if(u!==null){t.pending=null;var r=u=u.next;do o=e(o,r.action),r=r.next;while(r!==u);ma(o,a.memoizedState)||(Ce=!0),a.memoizedState=o,a.baseQueue===null&&(a.baseState=o),t.lastRenderedState=o}return[o,l]}function sg(e,a,t){var l=H,u=Le(),o=P;if(o){if(t===void 0)throw Error(C(407));t=t()}else t=a();var r=!ma((J||u).memoizedState,t);if(r&&(u.memoizedState=t,Ce=!0),u=u.queue,ec(pg.bind(null,l,u,e),[e]),e=u.getSnapshot!==a||r||xe!==null&&(xe.memoizedState.tag&1)!==0,Tu(e?9:8,{destroy:void 0},cg.bind(null,l,u,t,a),null),e){if(l.flags|=2048,ee===null)throw Error(C(349));o||(xt&127)!==0||fg(l,a,t)}return t}function fg(e,a,t){e.flags|=16384,e={getSnapshot:a,value:t},a=H.updateQueue,a===null?(a=xi(),H.updateQueue=a,a.stores=[e]):(t=a.stores,t===null?a.stores=[e]:t.push(e))}function cg(e,a,t,l){a.value=t,a.getSnapshot=l,mg(a)&&hg(e)}function pg(e,a,t){return t(function(){mg(a)&&hg(e)})}function mg(e){var a=e.getSnapshot;e=e.value;try{var t=a();return!ma(e,t)}catch{return!0}}function hg(e){var a=Rl(e,2);a!==null&&$e(a,e,2)}function _s(e){var a=Xe();if(typeof e=="function"){var t=e;if(e=t(),Al){qt(!0);try{t()}finally{qt(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:St,lastRenderedState:e},a}function gg(e,a,t,l){return e.baseState=t,$f(e,J,typeof l=="function"?l:St)}function XC(e,a,t,l,u){if(yi(e))throw Error(C(485));if(e=a.action,e!==null){var o={payload:u,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){o.listeners.push(r)}};q.T!==null?t(!0):o.isTransition=!1,l(o),t=a.pending,t===null?(o.next=a.pending=o,Lg(a,o)):(o.next=t.next,a.pending=t.next=o)}}function Lg(e,a){var t=a.action,l=a.payload,u=e.state;if(a.isTransition){var o=q.T,r={};r.types=o!==null?o.types:null,q.T=r;try{var n=t(u,l),i=q.S;i!==null&&i(r,n),um(e,a,n)}catch(s){Fs(e,a,s)}finally{o!==null&&r.types!==null&&(o.types=r.types),q.T=o}}else try{o=t(u,l),um(e,a,o)}catch(s){Fs(e,a,s)}}function um(e,a,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(l){om(e,a,l)},function(l){return Fs(e,a,l)}):om(e,a,t)}function om(e,a,t){a.status="fulfilled",a.value=t,xg(a),e.state=t,a=e.pending,a!==null&&(t=a.next,t===a?e.pending=null:(t=t.next,a.next=t,Lg(e,t)))}function Fs(e,a,t){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do a.status="rejected",a.reason=t,xg(a),a=a.next;while(a!==l)}e.action=null}function xg(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function Sg(e,a){return a}function rm(e,a){if(P){var t=ee.formState;if(t!==null){e:{var l=H;if(P){if(oe){a:{for(var u=oe,o=ba;u.nodeType!==8;){if(!o){u=null;break a}if(u=wa(u.nextSibling),u===null){u=null;break a}}o=u.data,u=o==="F!"||o==="F"?u:null}if(u){oe=wa(u.nextSibling),l=u.data==="F!";break e}}$t(l)}l=!1}l&&(a=t[0])}}return t=Xe(),t.memoizedState=t.baseState=a,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Sg,lastRenderedState:a},t.queue=l,t=zg.bind(null,H,l),l.dispatch=t,l=_s(!1),o=uc.bind(null,H,!1,l.queue),l=Xe(),u={state:a,dispatch:null,action:e,pending:null},l.queue=u,t=XC.bind(null,H,u,o,t),u.dispatch=t,l.memoizedState=e,[a,t,!1]}function nm(e){var a=Le();return Cg(a,J,e)}function Cg(e,a,t){if(a=$f(e,a,Sg)[0],e=vn(St)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var l=dr(a)}catch(r){throw r===Nu?Li:r}else l=a;a=Le();var u=a.queue,o=u.dispatch;return t!==a.memoizedState&&(H.flags|=2048,Tu(9,{destroy:void 0},YC.bind(null,u,t),null)),[l,o,e]}function YC(e,a){e.action=a}function im(e){var a=Le(),t=J;if(t!==null)return Cg(a,t,e);Le(),a=a.memoizedState,t=Le();var l=t.queue.dispatch;return t.memoizedState=e,[a,l,!1]}function Tu(e,a,t,l){return e={tag:e,create:t,deps:l,inst:a,next:null},a=H.updateQueue,a===null&&(a=xi(),H.updateQueue=a),t=a.lastEffect,t===null?a.lastEffect=e.next=e:(l=t.next,t.next=e,e.next=l,a.lastEffect=e),e}function yg(){return Le().memoizedState}function In(e,a,t,l){var u=Xe();H.flags|=e,u.memoizedState=Tu(1|a,{destroy:void 0},t,l===void 0?null:l)}function Ci(e,a,t,l){var u=Le();l=l===void 0?null:l;var o=u.memoizedState.inst;J!==null&&l!==null&&jf(l,J.memoizedState.deps)?u.memoizedState=Tu(a,o,t,l):(H.flags|=e,u.memoizedState=Tu(1|a,o,t,l))}function dm(e,a){In(8390656,8,e,a)}function ec(e,a){Ci(2048,8,e,a)}function jC(e){H.flags|=4;var a=H.updateQueue;if(a===null)a=xi(),H.updateQueue=a,a.events=[e];else{var t=a.events;t===null?a.events=[e]:t.push(e)}}function vg(e){var a=Le().memoizedState;return jC({ref:a,nextImpl:e}),function(){if((Y&2)!==0)throw Error(C(440));return a.impl.apply(void 0,arguments)}}function Ig(e,a){return Ci(4,2,e,a)}function bg(e,a){return Ci(4,4,e,a)}function wg(e,a){if(typeof a=="function"){e=e();var t=a(e);return function(){typeof t=="function"?t():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function Tg(e,a,t){t=t!=null?t.concat([e]):null,Ci(4,4,wg.bind(null,a,e),t)}function ac(){}function Ag(e,a){var t=Le();a=a===void 0?null:a;var l=t.memoizedState;return a!==null&&jf(a,l[1])?l[0]:(t.memoizedState=[e,a],e)}function kg(e,a){var t=Le();a=a===void 0?null:a;var l=t.memoizedState;if(a!==null&&jf(a,l[1]))return l[0];if(l=e(),Al){qt(!0);try{e()}finally{qt(!1)}}return t.memoizedState=[l,a],l}function tc(e,a,t){return t===void 0||(xt&1073741824)!==0&&(G&261930)===0?e.memoizedState=a:(e.memoizedState=t,e=CL(),H.lanes|=e,tl|=e,t)}function Mg(e,a,t,l){return ma(t,a)?t:el.current!==null?(e=tc(e,t,l),ma(e,a)||(Ce=!0),e):(xt&106)===0||(xt&1073741824)!==0&&(G&261930)===0?(Ce=!0,e.memoizedState=t):(e=CL(),H.lanes|=e,tl|=e,a)}function Dg(e,a,t,l,u){var o=j.p;j.p=o!==0&&8>o?o:8;var r=q.T,n={};n.types=r!==null?r.types:null,q.T=n,uc(e,!1,a,t);try{var i=u(),s=q.S;if(s!==null&&s(n,i),i!==null&&typeof i=="object"&&typeof i.then=="function"){var p=FC(i,l);Oo(e,a,p,pa(e))}else Oo(e,a,l,pa(e))}catch(g){Oo(e,a,{then:function(){},status:"rejected",reason:g},pa())}finally{j.p=o,r!==null&&n.types!==null&&(r.types=n.types),q.T=r}}function ZC(){}function Gs(e,a,t,l){if(e.tag!==5)throw Error(C(476));var u=Bg(e).queue;Dg(e,u,a,Ll,t===null?ZC:function(){return Eg(e),t(l)})}function Bg(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:Ll,baseState:Ll,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:St,lastRenderedState:Ll},next:null};var t={};return a.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:St,lastRenderedState:t},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function Eg(e){var a=Bg(e);a.next===null&&(a=e.alternate.memoizedState),Oo(e,a.next.queue,{},pa())}function lc(){return Be(Ru)}function Rg(){return Le().memoizedState}function Og(){return Le().memoizedState}function KC(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var t=pa();e=Vt(t);var l=Xt(a,e,t);l!==null&&($e(l,a,t),Bo(l,a,t)),a={cache:_f()},e.payload=a;return}a=a.return}}function QC(e,a,t){var l=pa();t={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},yi(e)?qg(a,t):(t=Nf(e,a,t,l),t!==null&&($e(t,e,l),Ug(t,a,l)))}function zg(e,a,t){var l=pa();Oo(e,a,t,l)}function Oo(e,a,t,l){var u={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(yi(e))qg(a,u);else{var o=e.alternate;if(e.lanes===0&&(o===null||o.lanes===0)&&(o=a.lastRenderedReducer,o!==null))try{var r=a.lastRenderedState,n=o(r,t);if(u.hasEagerState=!0,u.eagerState=n,ma(n,r))return hi(e,a,u,0),ee===null&&mi(),!1}catch{}if(t=Nf(e,a,u,l),t!==null)return $e(t,e,l),Ug(t,a,l),!0}return!1}function uc(e,a,t,l){if(l={lane:2,revertLane:hc(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},yi(e)){if(a)throw Error(C(479))}else a=Nf(e,t,l,2),a!==null&&$e(a,e,2)}function yi(e){var a=e.alternate;return e===H||a!==null&&a===H}function qg(e,a){xu=jn=!0;var t=e.pending;t===null?a.next=a:(a.next=t.next,t.next=a),e.pending=a}function Ug(e,a,t){if((t&4194048)!==0){var l=a.lanes;l&=e.pendingLanes,t|=l,a.lanes=t,yh(e,t)}}var Kn={readContext:Be,use:Si,useCallback:me,useContext:me,useEffect:me,useImperativeHandle:me,useLayoutEffect:me,useInsertionEffect:me,useMemo:me,useReducer:me,useRef:me,useState:me,useDebugValue:me,useDeferredValue:me,useTransition:me,useSyncExternalStore:me,useId:me,useHostTransitionStatus:me,useFormState:me,useActionState:me,useOptimistic:me,useMemoCache:me,useCacheRefresh:me,useEffectEvent:me},Ng={readContext:Be,use:Si,useCallback:function(e,a){return Xe().memoizedState=[e,a===void 0?null:a],e},useContext:Be,useEffect:dm,useImperativeHandle:function(e,a,t){t=t!=null?t.concat([e]):null,In(4194308,4,wg.bind(null,a,e),t)},useLayoutEffect:function(e,a){return In(4194308,4,e,a)},useInsertionEffect:function(e,a){In(4,2,e,a)},useMemo:function(e,a){var t=Xe();a=a===void 0?null:a;var l=e();if(Al){qt(!0);try{e()}finally{qt(!1)}}return t.memoizedState=[l,a],l},useReducer:function(e,a,t){var l=Xe();if(t!==void 0){var u=t(a);if(Al){qt(!0);try{t(a)}finally{qt(!1)}}}else u=a;return l.memoizedState=l.baseState=u,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:u},l.queue=e,e=e.dispatch=QC.bind(null,H,e),[l.memoizedState,e]},useRef:function(e){var a=Xe();return e={current:e},a.memoizedState=e},useState:function(e){e=_s(e);var a=e.queue,t=zg.bind(null,H,a);return a.dispatch=t,[e.memoizedState,t]},useDebugValue:ac,useDeferredValue:function(e,a){var t=Xe();return tc(t,e,a)},useTransition:function(){var e=_s(!1);return e=Dg.bind(null,H,e.queue,!0,!1),Xe().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,t){var l=H,u=Xe();if(P){if(t===void 0)throw Error(C(407));t=t()}else{if(t=a(),ee===null)throw Error(C(349));(G&127)!==0||fg(l,a,t)}u.memoizedState=t;var o={value:t,getSnapshot:a};return u.queue=o,dm(pg.bind(null,l,o,e),[e]),l.flags|=2048,Tu(9,{destroy:void 0},cg.bind(null,l,o,t,a),null),t},useId:function(){var e=Xe(),a=ee.identifierPrefix;if(P){var t=et,l=$a;t=(l&~(1<<32-ca(l)-1)).toString(32)+t,a="_"+a+"R_"+t,t=Zn++,0<t&&(a+="H"+t.toString(32)),a+="_"}else t=GC++,a="_"+a+"r_"+t.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:lc,useFormState:rm,useActionState:rm,useOptimistic:function(e){var a=Xe();a.memoizedState=a.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=t,a=uc.bind(null,H,!0,t),t.dispatch=a,[e,a]},useMemoCache:Jf,useCacheRefresh:function(){return Xe().memoizedState=KC.bind(null,H)},useEffectEvent:function(e){var a=Xe(),t={impl:e};return a.memoizedState=t,function(){if((Y&2)!==0)throw Error(C(440));return t.impl.apply(void 0,arguments)}}},Hg={readContext:Be,use:Si,useCallback:Ag,useContext:Be,useEffect:ec,useImperativeHandle:Tg,useInsertionEffect:Ig,useLayoutEffect:bg,useMemo:kg,useReducer:vn,useRef:yg,useState:function(){return vn(St)},useDebugValue:ac,useDeferredValue:function(e,a){var t=Le();return Mg(t,J.memoizedState,e,a)},useTransition:function(){var e=vn(St)[0],a=Le().memoizedState;return[typeof e=="boolean"?e:dr(e),a]},useSyncExternalStore:sg,useId:Rg,useHostTransitionStatus:lc,useFormState:nm,useActionState:nm,useOptimistic:function(e,a){var t=Le();return gg(t,J,e,a)},useMemoCache:Jf,useCacheRefresh:Og,useEffectEvent:vg},WC={readContext:Be,use:Si,useCallback:Ag,useContext:Be,useEffect:ec,useImperativeHandle:Tg,useInsertionEffect:Ig,useLayoutEffect:bg,useMemo:kg,useReducer:$d,useRef:yg,useState:function(){return $d(St)},useDebugValue:ac,useDeferredValue:function(e,a){var t=Le();return J===null?tc(t,e,a):Mg(t,J.memoizedState,e,a)},useTransition:function(){var e=$d(St)[0],a=Le().memoizedState;return[typeof e=="boolean"?e:dr(e),a]},useSyncExternalStore:sg,useId:Rg,useHostTransitionStatus:lc,useFormState:im,useActionState:im,useOptimistic:function(e,a){var t=Le();return J!==null?gg(t,J,e,a):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:Jf,useCacheRefresh:Og,useEffectEvent:vg};function es(e,a,t,l){a=e.memoizedState,t=t(l,a),t=t==null?a:ae({},a,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Vs={enqueueSetState:function(e,a,t){e=e._reactInternals;var l=pa(),u=Vt(l);u.payload=a,t!=null&&(u.callback=t),a=Xt(e,u,l),a!==null&&($e(a,e,l),Bo(a,e,l))},enqueueReplaceState:function(e,a,t){e=e._reactInternals;var l=pa(),u=Vt(l);u.tag=1,u.payload=a,t!=null&&(u.callback=t),a=Xt(e,u,l),a!==null&&($e(a,e,l),Bo(a,e,l))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var t=pa(),l=Vt(t);l.tag=2,a!=null&&(l.callback=a),a=Xt(e,l,t),a!==null&&($e(a,e,t),Bo(a,e,t))}};function sm(e,a,t,l,u,o,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,o,r):a.prototype&&a.prototype.isPureReactComponent?!Go(t,l)||!Go(u,o):!0}function fm(e,a,t,l){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(t,l),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(t,l),a.state!==e&&Vs.enqueueReplaceState(a,a.state,null)}function kl(e,a){var t=a;if("ref"in a){t={};for(var l in a)l!=="ref"&&(t[l]=a[l])}if(e=e.defaultProps){t===a&&(t=ae({},t));for(var u in e)t[u]===void 0&&(t[u]=e[u])}return t}function Pg(e){Hn(e)}function _g(e){console.error(e)}function Fg(e){Hn(e)}function Qn(e,a){try{var t=e.onUncaughtError;t(a.value,{componentStack:a.stack})}catch(l){setTimeout(function(){throw l})}}function cm(e,a,t){try{var l=e.onCaughtError;l(t.value,{componentStack:t.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(u){setTimeout(function(){throw u})}}function Xs(e,a,t){return t=Vt(t),t.tag=3,t.payload={element:null},t.callback=function(){Qn(e,a)},t}function Gg(e){return e=Vt(e),e.tag=3,e}function Vg(e,a,t,l){var u=t.type.getDerivedStateFromError;if(typeof u=="function"){var o=l.value;e.payload=function(){return u(o)},e.callback=function(){cm(a,t,l)}}var r=t.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){cm(a,t,l),typeof u!="function"&&(Zt===null?Zt=new Set([this]):Zt.add(this));var n=l.stack;this.componentDidCatch(l.value,{componentStack:n!==null?n:""})})}function JC(e,a,t,l,u){if(t.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(a=t.alternate,a!==null&&Il(a,t,u,!0),t=ze.current,t!==null){switch(t.tag){case 31:case 13:case 19:return Pe===null?ui():t.alternate===null&&he===0&&(he=3),t.flags&=-257,t.flags|=65536,t.lanes=u,l===Vn?t.flags|=16384:(a=t.updateQueue,a===null?t.updateQueue=new Set([l]):a.add(l),ns(e,l,u)),!1;case 22:return t.flags|=65536,l===Vn?t.flags|=16384:(a=t.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([l])},t.updateQueue=a):(t=a.retryQueue,t===null?a.retryQueue=new Set([l]):t.add(l)),ns(e,l,u)),!1}throw Error(C(435,t.tag))}return ns(e,l,u),ui(),!1}if(P)return a=ze.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=u,l!==Rs&&(e=Error(C(422),{cause:l}),Xo(Ia(e,t)))):(l!==Rs&&(a=Error(C(423),{cause:l}),Xo(Ia(a,t))),e=e.current.alternate,e.flags|=65536,u&=-u,e.lanes|=u,l=Ia(l,t),u=Xs(e.stateNode,l,u),Jd(e,u),he!==4&&(he=2)),!1;var o=Error(C(520),{cause:l});if(o=Ia(o,t),No===null?No=[o]:No.push(o),he!==4&&(he=2),a===null)return!0;l=Ia(l,t),t=a;do{switch(t.tag){case 3:return t.flags|=65536,e=u&-u,t.lanes|=e,e=Xs(t.stateNode,l,e),Jd(t,e),!1;case 1:if(a=t.type,o=t.stateNode,(t.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||o!==null&&typeof o.componentDidCatch=="function"&&(Zt===null||!Zt.has(o))))return t.flags|=65536,u&=-u,t.lanes|=u,u=Gg(u),Vg(u,e,t,l),Jd(t,u),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var oc=Error(C(461)),Ce=!1;function ye(e,a,t,l){a.child=e===null?ug(a,null,t,l):Tl(a,e.child,t,l)}function pm(e,a,t,l,u){t=t.render;var o=a.ref;if("ref"in l){var r={};for(var n in l)n!=="ref"&&(r[n]=l[n])}else r=l;return bl(a),l=Zf(e,a,t,r,o,u),n=Kf(),e!==null&&!Ce?(Qf(e,a,u),Ct(e,a,u)):(P&&n&&gi(a),a.flags|=1,ye(e,a,l,u),a.child)}function mm(e,a,t,l,u){if(e===null){var o=t.type;return typeof o=="function"&&!Hf(o)&&o.defaultProps===void 0&&t.compare===null?(a.tag=15,a.type=o,Xg(e,a,o,l,u)):(e=Sn(t.type,null,l,a,a.mode,u),e.ref=a.ref,e.return=a,a.child=e)}if(o=e.child,!nc(e,u)){var r=o.memoizedProps;if(t=t.compare,t=t!==null?t:Go,t(r,l)&&e.ref===a.ref)return Ct(e,a,u)}return a.flags|=1,e=mt(o,l),e.ref=a.ref,e.return=a,a.child=e}function Xg(e,a,t,l,u){if(e!==null){var o=e.memoizedProps;if(Go(o,l)&&e.ref===a.ref)if(Ce=!1,a.pendingProps=l=o,nc(e,u))(e.flags&131072)!==0&&(Ce=!0);else return a.lanes=e.lanes,Ct(e,a,u)}return Ys(e,a,t,l,u)}function Yg(e,a,t,l){var u=l.children,o=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((a.flags&128)!==0){if(o=o!==null?o.baseLanes|t:t,e!==null){for(l=a.child=e.child,u=0;l!==null;)u=u|l.lanes|l.childLanes,l=l.sibling;l=u&~o}else l=0,a.child=null;return hm(e,a,o,t,l)}if((t&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&yn(a,o!==null?o.cachePool:null),o!==null?lm(a,o):Hs(),ng(a);else return l=a.lanes=536870912,hm(e,a,o!==null?o.baseLanes|t:t,t,l)}else o!==null?(yn(a,o.cachePool),lm(a,o),jt(),a.memoizedState=null):(e!==null&&yn(a,null),Hs(),jt());return ye(e,a,u,t),a.child}function zo(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function hm(e,a,t,l,u){var o=Ff();return o=o===null?null:{parent:Se._currentValue,pool:o},a.memoizedState={baseLanes:t,cachePool:o},e!==null&&yn(a,null),Hs(),ng(a),e!==null&&Il(e,a,l,!0),a.childLanes=u,null}function bn(e,a){return a=vi({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function gm(e,a,t){return Tl(a,e.child,null,t),e=bn(a,a.pendingProps),e.flags|=2,na(a),a.memoizedState=null,e}function $C(e,a,t){var l=a.pendingProps,u=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(P){if(l.mode==="hidden")return e=bn(a,l),a.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},zo(null,e);if(Ps(a),(e=oe)?(e=YL(e,ba),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Jt!==null?{id:$a,overflow:et}:null,retryLane:536870912,hydrationErrors:null},t=Wh(e),t.return=a,a.child=t,ke=a,oe=null)):e=null,e===null)throw $t(a);return a.lanes=536870912,null}return bn(a,l)}var o=e.memoizedState;if(o!==null){var r=o.dehydrated;if(Ps(a),u)if(a.flags&256)a.flags&=-257,a=gm(e,a,t);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(C(558));else if(Ce||Il(e,a,t,!1),u=(t&e.childLanes)!==0,Ce||u){if(el.current===null){if(l=ee,l!==null&&(r=vh(l,t),r!==0&&r!==o.retryLane))throw o.retryLane=r,Rl(e,r),$e(l,e,r),oc;ui()}a=gm(e,a,t)}else e=o.treeContext,oe=wa(r.nextSibling),ke=a,P=!0,Gt=null,ba=!1,e!==null&&$h(a,e),a=bn(a,l),a.flags|=134221824;return a}return e=mt(e.child,{mode:l.mode,children:l.children}),e.ref=a.ref,a.child=e,e.return=a,e}function Jl(e,a){var t=a.ref;if(t===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(C(284));(e===null||e.ref!==t)&&(a.flags|=4194816)}}function Ys(e,a,t,l,u){return bl(a),t=Zf(e,a,t,l,void 0,u),l=Kf(),e!==null&&!Ce?(Qf(e,a,u),Ct(e,a,u)):(P&&l&&gi(a),a.flags|=1,ye(e,a,t,u),a.child)}function Lm(e,a,t,l,u,o){return bl(a),a.updateQueue=null,t=dg(a,l,t,u),ig(e),l=Kf(),e!==null&&!Ce?(Qf(e,a,o),Ct(e,a,o)):(P&&l&&gi(a),a.flags|=1,ye(e,a,t,o),a.child)}function xm(e,a,t,l,u){if(bl(a),a.stateNode===null){var o=du,r=t.contextType;typeof r=="object"&&r!==null&&(o=Be(r)),o=new t(l,o),a.memoizedState=o.state!==null&&o.state!==void 0?o.state:null,o.updater=Vs,a.stateNode=o,o._reactInternals=a,o=a.stateNode,o.props=l,o.state=a.memoizedState,o.refs={},Vf(a),r=t.contextType,o.context=typeof r=="object"&&r!==null?Be(r):du,o.state=a.memoizedState,r=t.getDerivedStateFromProps,typeof r=="function"&&(es(a,t,r,l),o.state=a.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof o.getSnapshotBeforeUpdate=="function"||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(r=o.state,typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount(),r!==o.state&&Vs.enqueueReplaceState(o,o.state,null),Ro(a,l,o,u),Eo(),o.state=a.memoizedState),typeof o.componentDidMount=="function"&&(a.flags|=4194308),l=!0}else if(e===null){o=a.stateNode;var n=a.memoizedProps,i=kl(t,n);o.props=i;var s=o.context,p=t.contextType;r=du,typeof p=="object"&&p!==null&&(r=Be(p));var g=t.getDerivedStateFromProps;p=typeof g=="function"||typeof o.getSnapshotBeforeUpdate=="function",n=a.pendingProps!==n,p||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(n||s!==r)&&fm(a,o,l,r),Ot=!1;var d=a.memoizedState;o.state=d,Ro(a,l,o,u),Eo(),s=a.memoizedState,n||d!==s||Ot?(typeof g=="function"&&(es(a,t,g,l),s=a.memoizedState),(i=Ot||sm(a,t,i,l,d,s,r))?(p||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(a.flags|=4194308)):(typeof o.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=l,a.memoizedState=s),o.props=l,o.state=s,o.context=r,l=i):(typeof o.componentDidMount=="function"&&(a.flags|=4194308),l=!1)}else{o=a.stateNode,Us(e,a),r=a.memoizedProps,p=kl(t,r),o.props=p,g=a.pendingProps,d=o.context,s=t.contextType,i=du,typeof s=="object"&&s!==null&&(i=Be(s)),n=t.getDerivedStateFromProps,(s=typeof n=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(r!==g||d!==i)&&fm(a,o,l,i),Ot=!1,d=a.memoizedState,o.state=d,Ro(a,l,o,u),Eo();var c=a.memoizedState;r!==g||d!==c||Ot||e!==null&&e.dependencies!==null&&Gn(e.dependencies)?(typeof n=="function"&&(es(a,t,n,l),c=a.memoizedState),(p=Ot||sm(a,t,p,l,d,c,i)||e!==null&&e.dependencies!==null&&Gn(e.dependencies))?(s||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(l,c,i),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(l,c,i)),typeof o.componentDidUpdate=="function"&&(a.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof o.componentDidUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(a.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(a.flags|=1024),a.memoizedProps=l,a.memoizedState=c),o.props=l,o.state=c,o.context=i,l=p):(typeof o.componentDidUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(a.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(a.flags|=1024),l=!1)}return o=l,Jl(e,a),l=(a.flags&128)!==0,o||l?(o=a.stateNode,t=l&&typeof t.getDerivedStateFromError!="function"?null:o.render(),a.flags|=1,e!==null&&l?(a.child=Tl(a,e.child,null,u),a.child=Tl(a,null,t,u)):ye(e,a,t,u),a.memoizedState=o.state,e=a.child):e=Ct(e,a,u),e}function Sm(e,a,t,l){return vl(),a.flags|=256,ye(e,a,t,l),a.child}var js={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Zs(e){return{baseLanes:e,cachePool:ag()}}function Ks(e,a,t){return e=e!==null?e.childLanes&~t:0,a&&(e|=da),e}function jg(e,a,t){var l=a.pendingProps,u=!1,o=(a.flags&128)!==0,r;if((r=o)||(r=e!==null&&e.memoizedState===null?!1:(Re.current&2)!==0),r&&(u=!0,a.flags&=-129),r=(a.flags&32)!==0,a.flags&=-33,e===null){if(P){if(u?Yt(a):jt(),(e=oe)?(e=YL(e,ba),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:Jt!==null?{id:$a,overflow:et}:null,retryLane:536870912,hydrationErrors:null},t=Wh(e),t.return=a,a.child=t,ke=a,oe=null)):e=null,e===null)throw $t(a);return Sc(e)?a.lanes=32:a.lanes=536870912,null}return o=l.children,l=l.fallback,u?(jt(),u=a.mode,o=vi({mode:"hidden",children:o},u),l=xl(l,u,t,null),o.return=a,l.return=a,o.sibling=l,a.child=o,l=a.child,l.memoizedState=Zs(t),l.childLanes=Ks(e,r,t),a.memoizedState=js,zo(null,l)):(Yt(a),rc(a,o))}var n=e.memoizedState;if(n!==null){var i=n.dehydrated;if(i!==null)return ey(e,a,o,r,l,i,n,t)}return u?(jt(),u=l.fallback,o=a.mode,n=e.child,i=n.sibling,l=mt(n,{mode:"hidden",children:l.children}),l.subtreeFlags=n.subtreeFlags&1206910976,i!==null?u=mt(i,u):(u=xl(u,o,t,null),u.flags|=2),u.return=a,l.return=a,l.sibling=u,a.child=l,zo(null,l),l=a.child,u=e.child.memoizedState,u===null?u=Zs(t):(o=u.cachePool,o!==null?(n=Se._currentValue,o=o.parent!==n?{parent:n,pool:n}:o):o=ag(),u={baseLanes:u.baseLanes|t,cachePool:o}),l.memoizedState=u,l.childLanes=Ks(e,r,t),a.memoizedState=js,zo(e.child,l)):(Yt(a),t=e.child,e=t.sibling,t=mt(t,{mode:"visible",children:l.children}),t.return=a,t.sibling=null,e!==null&&(r=a.deletions,r===null?(a.deletions=[e],a.flags|=16):r.push(e)),a.child=t,a.memoizedState=null,t)}function rc(e,a){return a=vi({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function vi(e,a){return e=Je(22,e,null,a),e.lanes=0,e}function un(e,a,t){return Tl(a,e.child,null,t),e=rc(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function ey(e,a,t,l,u,o,r,n){if(t)return a.flags&256?(Yt(a),a.flags&=-257,un(e,a,n)):a.memoizedState!==null?(jt(),a.child=e.child,a.flags|=128,null):(jt(),o=u.fallback,r=a.mode,u=vi({mode:"visible",children:u.children},r),o=xl(o,r,n,null),o.flags|=2,u.return=a,o.return=a,u.sibling=o,a.child=u,Tl(a,e.child,null,n),u=a.child,u.memoizedState=Zs(n),u.childLanes=Ks(e,l,n),a.memoizedState=js,zo(null,u));if(Yt(a),Sc(o)){if(l=o.nextSibling&&o.nextSibling.dataset,l)var i=l.dgst;return l=i,l!==""&&(u=Error(C(419)),u.stack="",u.digest=l,Xo({value:u,source:null,stack:null})),un(e,a,n)}if(Ce||Il(e,a,n,!1),l=(n&e.childLanes)!==0,Ce||l){if(el.current!==null)return un(e,a,n);if(l=ee,l!==null&&(u=vh(l,n),u!==0&&u!==r.retryLane))throw r.retryLane=u,Rl(e,u),$e(l,e,u),oc;return yf(o)||ui(),un(e,a,n)}return yf(o)?(a.flags|=192,a.child=e.child,null):(e=r.treeContext,oe=wa(o.nextSibling),ke=a,P=!0,Gt=null,ba=!1,e!==null&&$h(a,e),a=rc(a,u.children),a.flags|=134221824,a)}function Cm(e,a,t){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a),Cn(e.return,a,t)}function ym(e){for(var a=null;e!==null;){var t=e.alternate;t!==null&&Yn(t)===null&&(a=e),e=e.sibling}return a}function on(e,a,t,l,u,o){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:l,tail:t,tailMode:u,treeForkCount:o}:(r.isBackwards=a,r.rendering=null,r.renderingStartTime=0,r.last=l,r.tail=t,r.tailMode=u,r.treeForkCount=o)}function as(e){var a=e.child;for(e.child=null;a!==null;){var t=a.sibling;a.sibling=e.child,e.child=a,a=t}}function Qs(e,a,t){var l=a.pendingProps,u=l.revealOrder,o=l.tail;l=l.children;var r=Re.current;if(a.flags&128)return jo(a,r),null;var n=(r&2)!==0;if(n?(r=r&1|2,a.flags|=128):r&=1,jo(a,r),u==="backwards"&&e!==null?(as(e),ye(e,a,l,t),as(e)):ye(e,a,l,t),l=P?Vo:0,!n&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Cm(e,t,a);else if(e.tag===19)Cm(e,t,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(u){case"backwards":t=ym(a.child),t===null?(u=a.child,a.child=null):(u=t.sibling,t.sibling=null,as(a)),on(a,!0,u,null,o,l);break;case"unstable_legacy-backwards":for(t=null,u=a.child,a.child=null;u!==null;){if(e=u.alternate,e!==null&&Yn(e)===null){a.child=u;break}e=u.sibling,u.sibling=t,t=u,u=e}on(a,!0,t,null,o,l);break;case"together":on(a,!1,null,null,void 0,l);break;case"independent":a.memoizedState=null;break;default:t=ym(a.child),t===null?(u=a.child,a.child=null):(u=t.sibling,t.sibling=null),on(a,!1,u,t,o,l)}return a.child}function vm(e,a,t){var l=a.pendingProps;return Nt(a,a.type,l.value),ye(e,a,l.children,t),a.child}function Ct(e,a,t){if(e!==null&&(a.dependencies=e.dependencies),tl|=a.lanes,(t&a.childLanes)===0)if(e!==null){if(Il(e,a,t,!1),(t&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(C(153));if(a.child!==null){for(e=a.child,t=mt(e,e.pendingProps),a.child=t,t.return=a;e.sibling!==null;)e=e.sibling,t=t.sibling=mt(e,e.pendingProps),t.return=a;t.sibling=null}return a.child}function nc(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&Gn(e)))}function ay(e,a,t){switch(a.tag){case 3:zn(a,a.stateNode.containerInfo),Nt(a,Se,e.memoizedState.cache),vl();break;case 27:case 5:Is(a);break;case 4:zn(a,a.stateNode.containerInfo);break;case 10:Nt(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,Ps(a),null;break;case 13:var l=a.memoizedState;if(l!==null){if(l.dehydrated!==null)return Yt(a),a.flags|=128,null;l=Il(e,a,t,!1);var u=a.child.childLanes;return l||(t&u)!==0?jg(e,a,t):(Yt(a),e=Ct(e,a,t),e!==null?e.sibling:null)}Yt(a);break;case 19:if(a.flags&128)return Qs(e,a,t);if(u=(e.flags&128)!==0,l=(t&a.childLanes)!==0,l||(Il(e,a,t,!1),l=(t&a.childLanes)!==0),u){if(l)return Qs(e,a,t);a.flags|=128}if(u=a.memoizedState,u!==null&&(u.rendering=null,u.tail=null,u.lastEffect=null),jo(a,Re.current),l)break;return null;case 22:return a.lanes=0,Yg(e,a,t,a.pendingProps);case 24:Nt(a,Se,e.memoizedState.cache)}return Ct(e,a,t)}function Zg(e,a,t){if(e!==null)if(e.memoizedProps!==a.pendingProps)Ce=!0;else{if(!nc(e,t)&&(a.flags&128)===0)return Ce=!1,ay(e,a,t);Ce=(e.flags&131072)!==0}else Ce=!1,P&&(a.flags&1048576)!==0&&Jh(a,Vo,a.index);switch(a.lanes=0,a.tag){case 16:e:{var l=a.pendingProps;if(e=pl(a.elementType),a.type=e,typeof e=="function")Hf(e)?(l=kl(e,l),a.tag=1,a=xm(null,a,e,l,t)):(a.tag=0,a=Ys(null,a,e,l,t));else{if(e!=null){var u=e.$$typeof;if(u===Tf){a.tag=11,a=pm(null,a,e,l,t);break e}else if(u===Af){a.tag=14,a=mm(null,a,e,l,t);break e}else if(u===Wa){a.tag=10,a.type=e,a=vm(null,a,t);break e}}throw a=ys(e)||e,Error(C(306,a,""))}}return a;case 0:return Ys(e,a,a.type,a.pendingProps,t);case 1:return l=a.type,u=kl(l,a.pendingProps),xm(e,a,l,u,t);case 3:e:{if(zn(a,a.stateNode.containerInfo),e===null)throw Error(C(387));l=a.pendingProps;var o=a.memoizedState;u=o.element,Us(e,a),Ro(a,l,null,t);var r=a.memoizedState;if(l=r.cache,Nt(a,Se,l),l!==o.cache&&zs(a,[Se],t,!0),Eo(),l=r.element,o.isDehydrated)if(o={element:l,isDehydrated:!1,cache:r.cache},a.updateQueue.baseState=o,a.memoizedState=o,a.flags&256){a=Sm(e,a,l,t);break e}else if(l!==u){u=Ia(Error(C(424)),a),Xo(u),a=Sm(e,a,l,t);break e}else for(e=a.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,oe=wa(e.firstChild),ke=a,P=!0,Gt=null,ba=!0,t=ug(a,null,l,t),a.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling;else{if(vl(),l===u){a=Ct(e,a,t);break e}ye(e,a,l,t)}a=a.child}return a;case 26:return Jl(e,a),e===null?(t=Km(a.type,null,a.pendingProps,null))?a.memoizedState=t:P||(a.stateNode=UL(a.type,a.pendingProps,Ft.current,a)):a.memoizedState=Km(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return Is(a),e===null&&P&&(l=a.stateNode=jL(a.type,a.pendingProps,Ft.current),ke=a,ba=!0,u=oe,ul(a.type)?(vf=u,oe=wa(l.firstChild)):oe=u),ye(e,a,a.pendingProps.children,t),Jl(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&P&&((u=l=oe)&&(l=jy(l,a.type,a.pendingProps,ba),l!==null?(a.stateNode=l,ke=a,oe=wa(l.firstChild),ba=!1,u=!0):u=!1),u||$t(a)),Is(a),u=a.type,o=a.pendingProps,r=e!==null?e.memoizedProps:null,l=o.children,xf(u,o)?l=null:r!==null&&xf(u,r)&&(a.flags|=32),a.memoizedState!==null&&(u=Zf(e,a,VC,null,null,t),Ru._currentValue=u),Jl(e,a),ye(e,a,l,t),a.child;case 6:return e===null&&P&&((e=t=oe)&&(t=Zy(t,a.pendingProps,ba),t!==null?(a.stateNode=t,ke=a,oe=null,e=!0):e=!1),e||$t(a)),null;case 13:return jg(e,a,t);case 4:return zn(a,a.stateNode.containerInfo),l=a.pendingProps,e===null?a.child=Tl(a,null,l,t):ye(e,a,l,t),a.child;case 11:return pm(e,a,a.type,a.pendingProps,t);case 7:return l=a.pendingProps,Jl(e,a),ye(e,a,l,t),a.child;case 8:return ye(e,a,a.pendingProps.children,t),a.child;case 12:return ye(e,a,a.pendingProps.children,t),a.child;case 10:return vm(e,a,t);case 9:return u=a.type._context,l=a.pendingProps.children,bl(a),u=Be(u),l=l(u),a.flags|=1,ye(e,a,l,t),a.child;case 14:return mm(e,a,a.type,a.pendingProps,t);case 15:return Xg(e,a,a.type,a.pendingProps,t);case 19:return Qs(e,a,t);case 31:return $C(e,a,t);case 22:return Yg(e,a,t,a.pendingProps);case 24:return bl(a),l=Be(Se),e===null?(u=Ff(),u===null&&(u=ee,o=_f(),u.pooledCache=o,o.refCount++,o!==null&&(u.pooledCacheLanes|=t),u=o),a.memoizedState={parent:l,cache:u},Vf(a),Nt(a,Se,u)):((e.lanes&t)!==0&&(Us(e,a),Ro(a,null,null,t),Eo()),u=e.memoizedState,o=a.memoizedState,u.parent!==l?(u={parent:l,cache:l},a.memoizedState=u,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=u),Nt(a,Se,l)):(l=o.cache,Nt(a,Se,l),l!==u.cache&&zs(a,[Se],t,!0))),ye(e,a,a.pendingProps.children,t),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=a.pendingProps,l.name!=null&&l.name!=="auto"?a.flags|=e===null?18882560:18874368:P&&gi(a),e!==null&&e.memoizedProps.name!==l.name?a.flags|=4194816:Jl(e,a),ye(e,a,l.children,t),a.child;case 29:throw a.pendingProps}throw Error(C(156,a.tag))}function ft(e){e.flags|=4}function ts(e,a,t,l,u){var o;if((o=(e.mode&32)!==0)&&(o=t===null?Jm(a,l):Jm(a,l)&&(l.src!==t.src||l.srcSet!==t.srcSet)),o){if(e.flags|=16777216,(u&335544128)===u)if(e.stateNode.complete)e.flags|=8192;else if(IL())e.flags|=8192;else throw Cl=Vn,Gf}else e.flags&=-16777217}function Im(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!WL(a))if(IL())e.flags|=8192;else throw Cl=Vn,Gf}function rn(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?Sh():536870912,e.lanes|=a,Au|=a)}function xo(e,a){if(!P)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(a=e.tail,t=null;a!==null;)a.alternate!==null&&(t=a),a=a.sibling;t===null?e.tail=null:t.sibling=null}}function ue(e){var a=e.alternate!==null&&e.alternate.child===e.child,t=0,l=0;if(a)for(var u=e.child;u!==null;)t|=u.lanes|u.childLanes,l|=u.subtreeFlags&1206910976,l|=u.flags&1206910976,u.return=e,u=u.sibling;else for(u=e.child;u!==null;)t|=u.lanes|u.childLanes,l|=u.subtreeFlags,l|=u.flags,u.return=e,u=u.sibling;return e.subtreeFlags|=l,e.childLanes=t,a}function ty(e,a,t){var l=a.pendingProps;switch(Pf(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ue(a),null;case 1:return ue(a),null;case 3:return t=a.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),a.memoizedState.cache!==l&&(a.flags|=2048),ht(Se),Iu(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&(Ql(a)?ft(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,Wd())),ue(a),null;case 26:var u=a.type,o=a.memoizedState;return e===null?(ft(a),o!==null?(ue(a),Im(a,o)):(ue(a),ts(a,u,null,l,t))):o?o!==e.memoizedState?(ft(a),ue(a),Im(a,o)):(ue(a),a.flags&=-16777217):(e=e.memoizedProps,e!==l&&ft(a),ue(a),ts(a,u,e,l,t)),null;case 27:if(qn(a),t=Ft.current,u=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&ft(a);else{if(!l){if(a.stateNode===null)throw Error(C(166));return ue(a),a.subtreeFlags&=-33554433,null}e=at.current,Ql(a)?Qp(a,e):(e=jL(u,l,t),a.stateNode=e,ft(a))}return ue(a),a.subtreeFlags&=-33554433,null;case 5:if(qn(a),u=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&ft(a);else{if(!l){if(a.stateNode===null)throw Error(C(166));return ue(a),a.subtreeFlags&=-33554433,null}if(o=at.current,Ql(a))Qp(a,o);else{var r=Wo(Ft.current);switch(o){case 1:o=r.createElementNS("http://www.w3.org/2000/svg",u);break;case 2:o=r.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;default:switch(u){case"svg":o=r.createElementNS("http://www.w3.org/2000/svg",u);break;case"math":o=r.createElementNS("http://www.w3.org/1998/Math/MathML",u);break;case"script":o=r.createElement("div"),o.innerHTML="<script><\/script>",o=o.removeChild(o.firstChild);break;case"select":o=typeof l.is=="string"?r.createElement("select",{is:l.is}):r.createElement("select"),l.multiple?o.multiple=!0:l.size&&(o.size=l.size);break;default:o=typeof l.is=="string"?r.createElement(u,{is:l.is}):r.createElement(u)}}o[De]=a,o[aa]=l;e:for(r=a.child;r!==null;){if(r.tag===5||r.tag===6)o.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===a)break e;for(;r.sibling===null;){if(r.return===null||r.return===a)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}a.stateNode=o;e:switch(Oe(o,u,l),u){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&ft(a)}}return ue(a),a.subtreeFlags&=-33554433,ts(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,t),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==l&&ft(a);else{if(typeof l!="string"&&a.stateNode===null)throw Error(C(166));if(e=Ft.current,Ql(a)){if(e=a.stateNode,t=a.memoizedProps,l=null,u=ke,u!==null)switch(u.tag){case 27:case 5:l=u.memoizedProps}e[De]=a,e=!!(e.nodeValue===t||l!==null&&l.suppressHydrationWarning===!0||zL(e.nodeValue,t)),e||$t(a,!0)}else e=Wo(e).createTextNode(l),e[De]=a,a.stateNode=e}return ue(a),null;case 31:if(t=a.memoizedState,e===null||e.memoizedState!==null){if(l=Ql(a),t!==null){if(e===null){if(!l)throw Error(C(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(557));e[De]=a}else vl(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;ue(a),e=!1}else t=Wd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return a.flags&256?(na(a),a):(na(a),null);if((a.flags&128)!==0)throw Error(C(558))}return ue(a),null;case 13:if(l=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(u=Ql(a),l!==null&&l.dehydrated!==null){if(e===null){if(!u)throw Error(C(318));if(u=a.memoizedState,u=u!==null?u.dehydrated:null,!u)throw Error(C(317));u[De]=a}else vl(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;ue(a),u=!1}else u=Wd(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=u),u=!0;if(!u)return a.flags&256?(na(a),a):(na(a),null)}return na(a),(a.flags&128)!==0?(a.lanes=t,a):(t=l!==null,e=e!==null&&e.memoizedState!==null,t&&(l=a.child,u=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(u=l.alternate.memoizedState.cachePool.pool),o=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(o=l.memoizedState.cachePool.pool),o!==u&&(l.flags|=2048)),t!==e&&t&&(a.child.flags|=8192),rn(a,a.updateQueue),ue(a),null);case 4:return Iu(),e===null&&gc(a.stateNode.containerInfo),a.flags|=67108864,ue(a),null;case 10:return ht(a.type),ue(a),null;case 19:if(Yf(a),l=a.memoizedState,l===null)return ue(a),null;if(u=(a.flags&128)!==0,o=l.rendering,o===null)if(u)xo(l,!1);else{if(he!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(o=Yn(e),o!==null){for(a.flags|=128,xo(l,!1),e=o.updateQueue,a.updateQueue=e,rn(a,e),a.subtreeFlags=0,e=t,t=a.child;t!==null;)Qh(t,e),t=t.sibling;return jo(a,Re.current&1|2),P&&ct(a,l.treeForkCount),a.child}e=e.sibling}l.tail!==null&&sa()>ti&&(a.flags|=128,u=!0,xo(l,!1),a.lanes=4194304)}else{if(!u)if(e=Yn(o),e!==null){if(a.flags|=128,u=!0,e=e.updateQueue,a.updateQueue=e,rn(a,e),xo(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!o.alternate&&!P)return ue(a),null}else 2*sa()-l.renderingStartTime>ti&&t!==536870912&&(a.flags|=128,u=!0,xo(l,!1),a.lanes=4194304);l.isBackwards?(o.sibling=a.child,a.child=o):(e=l.last,e!==null?e.sibling=o:a.child=o,l.last=o)}if(l.tail!==null){e=l.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=sa(),e.sibling=null,o=Re.current,o=u?o&1|2:o&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!t||P?jo(a,o):(t=o,re(ze,a),re(Re,t),Pe===null&&(Pe=a)),P&&ct(a,l.treeForkCount),e}return ue(a),null;case 22:case 23:return na(a),Xf(),l=a.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(a.flags|=8192):l&&(a.flags|=8192),l?(t&536870912)!==0&&(a.flags&128)===0&&(ue(a),a.subtreeFlags&6&&(a.flags|=8192)):ue(a),t=a.updateQueue,t!==null&&rn(a,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),l=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),l!==t&&(a.flags|=2048),e!==null&&Ee(Sl),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),a.memoizedState.cache!==t&&(a.flags|=2048),ht(Se),ue(a),null;case 25:return null;case 30:return a.flags|=33554432,ue(a),null}throw Error(C(156,a.tag))}function ly(e,a){switch(Pf(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return ht(Se),Iu(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return qn(a),null;case 31:if(a.memoizedState!==null){if(na(a),a.alternate===null)throw Error(C(340));vl()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(na(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(C(340));vl()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return Yf(a),e=a.flags,e&65536?(a.flags=e&-65537|128,e=a.memoizedState,e!==null&&(e.rendering=null,e.tail=null),a.flags|=4,a):null;case 4:return Iu(),null;case 10:return ht(a.type),null;case 22:case 23:return na(a),Xf(),e!==null&&Ee(Sl),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return ht(Se),null;case 25:return null;default:return null}}function Kg(e,a){switch(Pf(a),a.tag){case 3:ht(Se),Iu();break;case 26:case 27:case 5:qn(a);break;case 4:Iu();break;case 31:a.memoizedState!==null&&na(a);break;case 13:na(a);break;case 19:Yf(a);break;case 10:ht(a.type);break;case 22:case 23:na(a),Xf(),e!==null&&Ee(Sl);break;case 24:ht(Se)}}function sr(e,a){try{var t=a.updateQueue,l=t!==null?t.lastEffect:null;if(l!==null){var u=l.next;t=u;do{if((t.tag&e)===e){l=void 0;var o=t.create,r=t.inst;l=o(),r.destroy=l}t=t.next}while(t!==u)}}catch(n){W(a,a.return,n)}}function al(e,a,t){try{var l=a.updateQueue,u=l!==null?l.lastEffect:null;if(u!==null){var o=u.next;l=o;do{if((l.tag&e)===e){var r=l.inst,n=r.destroy;if(n!==void 0){r.destroy=void 0,u=a;var i=t,s=n;try{s()}catch(p){W(u,i,p)}}}l=l.next}while(l!==o)}}catch(p){W(a,a.return,p)}}function Qg(e){var a=e.updateQueue;if(a!==null){var t=e.stateNode;try{rg(a,t)}catch(l){W(e,e.return,l)}}}function Wg(e,a,t){t.props=kl(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(l){W(e,a,l)}}function Ka(e,a){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var u=e.stateNode,o=Lt(e.memoizedProps,u);(u.ref===null||u.ref.name!==o)&&(u.ref=_L(o)),l=u.ref;break;case 7:if(e.stateNode===null){var r=new ha(e);ea(e.child,!1,Xy,r,void 0,void 0),e.stateNode=r}l=e.stateNode;break;default:l=e.stateNode}typeof t=="function"?e.refCleanup=t(l):t.current=l}}catch(n){W(e,a,n)}}function Me(e,a){var t=e.ref,l=e.refCleanup;if(t!==null)if(typeof l=="function")try{l()}catch(u){W(e,a,u)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(u){W(e,a,u)}else t.current=null}function Wn(e,a){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&a!==null)for(var t=0;t<a.length;t++)XL(e.stateNode,a[t])}function bm(e){for(var a=e.return;a!==null&&(dc(a)&&XL(e.stateNode,a.stateNode),!ic(a));)a=a.return}function qo(e){for(var a=e.return;a!==null&&(dc(a)&&Yy(e.stateNode,a.stateNode),!ic(a));)a=a.return}function ic(e){return e.tag===5||e.tag===3||e.tag===27}function dc(e){return e&&e.tag===7&&e.stateNode!==null}function Ws(e){var a=e.type,t=e.memoizedProps,l=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":t.autoFocus&&l.focus();break e;case"img":t.src?l.src=t.src:t.srcSet&&(l.srcset=t.srcSet)}}catch(u){W(e,e.return,u)}}function ls(e,a,t){try{var l=e.stateNode;Ay(l,e.type,t,a),l[aa]=a}catch(u){W(e,e.return,u)}}function Jg(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&ul(e.type)||e.tag===4}function us(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Jg(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&ul(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Js(e,a,t,l){var u=e.tag;if(u===5||u===6)u=e.stateNode,a?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(u,a):(a=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.appendChild(u),t=t._reactRootContainer,t!=null||a.onclick!==null||(a.onclick=Ja)),Wn(e,l),X=!0;else if(u!==4&&(u===27&&(Wn(e,l),l=null,ul(e.type)&&(t=e.stateNode,a=null)),e=e.child,e!==null))for(Js(e,a,t,l),e=e.sibling;e!==null;)Js(e,a,t,l),e=e.sibling}function Jn(e,a,t,l){var u=e.tag;if(u===5||u===6)u=e.stateNode,a?t.insertBefore(u,a):t.appendChild(u),Wn(e,l),X=!0;else if(u!==4&&(u===27&&(Wn(e,l),l=null,ul(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(Jn(e,a,t,l),e=e.sibling;e!==null;)Jn(e,a,t,l),e=e.sibling}function $g(e){var a=e.stateNode,t=e.memoizedProps;try{for(var l=e.type,u=a.attributes;u.length;)a.removeAttributeNode(u[0]);Oe(a,l,t),a[De]=e,a[aa]=t}catch(o){W(e,e.return,o)}}var $n=!1,ia=null;function wm(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&($n=!0)}var Qa=null;function Tm(){var e=Qa;return Qa=null,e}var We=0;function Hu(e,a,t,l,u){return We=0,eL(e.child,a,t,l,u)}function eL(e,a,t,l,u){for(var o=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(l!==null){var n=Sf(r);l.push(n),n.view&&(o=!0)}else o||Sf(r).view&&(o=!0);$n=!0,NL(r,We===0?a:a+"_"+We,t),We++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&u||eL(e.child,a,t,l,u)&&(o=!0));e=e.sibling}return o}function lt(e,a){for(;e!==null;)e.tag===5?HL(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||lt(e.child,a)),e=e.sibling}function wn(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(wn(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var a=e.memoizedProps;if(a.name==null||a.name==="auto")throw Error(C(544));var t=a.name;a=It(a.default,a.share),a!=="none"&&(Hu(e,t,a,null,!1)||lt(e.child,!1))}e=e.sibling}}function $s(e,a){if(e.tag===30){var t=e.stateNode,l=e.memoizedProps,u=Lt(l,t),o=It(l.default,t.paired?l.share:l.enter);o!=="none"?Hu(e,u,o,null,!1)?(wn(e),t.paired||a||ku(e,l.onEnter)):lt(e.child,!1):wn(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)$s(e,a),e=e.sibling;else wn(e)}function ef(e){if(ia!==null&&ia.size!==0){var a=ia;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,l=t.name;if(l!=null&&l!=="auto"){var u=a.get(l);if(u!==void 0){var o=It(t.default,t.share);if(o!=="none"&&(Hu(e,l,o,null,!1)?(o=e.stateNode,u.paired=o,o.paired=u,ku(e,t.onShare)):lt(e.child,!1)),a.delete(l),a.size===0)break}}}ef(e)}e=e.sibling}}}function af(e){if(e.tag===30){var a=e.memoizedProps,t=Lt(a,e.stateNode),l=ia!==null?ia.get(t):void 0,u=It(a.default,l!==void 0?a.share:a.exit);u!=="none"&&(Hu(e,t,u,null,!1)?l!==void 0?(u=e.stateNode,l.paired=u,u.paired=l,ia.delete(t),ku(e,a.onShare)):ku(e,a.onExit):lt(e.child,!1)),ia!==null&&ef(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)af(e),e=e.sibling;else ia!==null&&ef(e)}function aL(e){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,t=Lt(a,e.stateNode);a=It(a.default,a.update),e.flags&=-5,a!=="none"&&Hu(e,t,a,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&aL(e);e=e.sibling}}function tf(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.stateNode;a.paired!==null&&(a.paired=null,lt(e.child,!1))}tf(e)}e=e.sibling}}function Tn(e){if(e.tag===30)e.stateNode.paired=null,lt(e.child,!1),tf(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Tn(e),e=e.sibling;else tf(e)}function tL(e){for(e=e.child;e!==null;)e.tag===30?lt(e.child,!1):(e.subtreeFlags&33554432)!==0&&tL(e),e=e.sibling}function sc(e,a,t,l,u,o,r){for(var n=!1;a!==null;){if(a.tag===5){var i=a.stateNode;if(o!==null&&We<o.length){var s=o[We],p=Sf(i);(s.view||p.view)&&(n=!0);var g;if(g=(e.flags&4)===0)if(p.clip)g=!0;else{g=s.rect;var d=p.rect;g=g.y!==d.y||g.x!==d.x||g.height!==d.height||g.width!==d.width}g&&(e.flags|=4),p.abs?p=!s.abs:(s=s.rect,p=p.rect,p=s.height!==p.height||s.width!==p.width),p&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&NL(i,We===0?t:t+"_"+We,u),n&&(e.flags&4)!==0||(Qa===null&&(Qa=[]),Qa.push(i,We===0?l:l+"_"+We,a.memoizedProps)),We++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&r?e.flags|=a.flags&32:sc(e,a.child,t,l,u,o,r)&&(n=!0));a=a.sibling}return n}function lL(e,a){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,l=e.stateNode,u=Lt(t,l),o=It(t.default,t.update);if(a){l=l.clones;var r=l===null?null:l.map(Ry)}else r=e.memoizedState,e.memoizedState=null;l=e;var n=e.child;We=0,u=sc(l,n,u,u,o,r,!1),(e.flags&4)!==0&&u&&(a||ku(e,t.onUpdate))}else(e.subtreeFlags&33554432)!==0&&lL(e,a);e=e.sibling}}var we=!1,Z=!1,Ya=!1,os=!1,Am=typeof WeakSet=="function"?WeakSet:Set,Te=null,ja=!1,To=!1,ei=!1,lf=!1;function uy(e,a,t){if(e=e.containerInfo,gf=Ou,e=Fh(e),qf(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var u=l.getSelection&&l.getSelection();if(u&&u.rangeCount!==0){l=u.anchorNode;var o=u.anchorOffset,r=u.focusNode;u=u.focusOffset;try{l.nodeType,r.nodeType}catch{l=null;break e}var n=0,i=-1,s=-1,p=0,g=0,d=e,c=null;a:for(;;){for(var S;d!==l||o!==0&&d.nodeType!==3||(i=n+o),d!==r||u!==0&&d.nodeType!==3||(s=n+u),d.nodeType===3&&(n+=d.nodeValue.length),(S=d.firstChild)!==null;)c=d,d=S;for(;;){if(d===e)break a;if(c===l&&++p===o&&(i=n),c===r&&++g===u&&(s=n),(S=d.nextSibling)!==null)break;d=c,c=d.parentNode}d=S}l=i===-1||s===-1?null:{start:i,end:s}}else l=null}l=l||{start:0,end:0}}else l=null;for(Lf={focusedElem:e,selectionRange:l},Ou=!1,t=(t&335544064)===t,Te=a,a=t?9270:1024;Te!==null;){if(e=Te,t&&(l=e.deletions,l!==null))for(o=0;o<l.length;o++)t&&af(l[o]);if(e.alternate===null&&(e.flags&2)!==0)t&&wm(e),nn(t);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&t&&af(l),nn(t);continue}else if(l!==null&&l.memoizedState!==null){t&&wm(e),nn(t);continue}}l=e.child,(e.subtreeFlags&a)!==0&&l!==null?(l.return=e,Te=l):(t&&aL(e),nn(t))}}ia=null}function nn(e){for(;Te!==null;){var a=Te,t=e,l=a.alternate,u=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((u&1024)!==0&&l!==null){t=void 0,u=l.memoizedProps,l=l.memoizedState;var o=a.stateNode;try{var r=kl(a.type,u);t=o.getSnapshotBeforeUpdate(r,l),o.__reactInternalSnapshotBeforeUpdate=t}catch(n){W(a,a.return,n)}}break;case 3:if((u&1024)!==0){if(l=a.stateNode.containerInfo,t=l.nodeType,t===9)Cf(l);else if(t===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":Cf(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&l!==null&&(t=Lt(l.memoizedProps,l.stateNode),u=a.memoizedProps,u=It(u.default,u.update),u!=="none"&&Hu(l,t,u,l.memoizedState=[],!0));break;default:if((u&1024)!==0)throw Error(C(163))}if(l=a.sibling,l!==null){l.return=a.return,Te=l;break}Te=a.return}}function uL(e,a,t){var l=t.flags;switch(t.tag){case 0:case 11:case 15:Za(e,t),l&4&&sr(5,t);break;case 1:if(Za(e,t),l&4)if(e=t.stateNode,a===null)try{e.componentDidMount()}catch(r){W(t,t.return,r)}else{var u=kl(t.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(u,a,e.__reactInternalSnapshotBeforeUpdate)}catch(r){W(t,t.return,r)}}l&64&&Qg(t),l&512&&Ka(t,t.return);break;case 3:if(Za(e,t),l&64&&(e=t.updateQueue,e!==null)){if(a=null,t.child!==null)switch(t.child.tag){case 27:case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}try{rg(e,a)}catch(r){W(t,t.return,r)}}break;case 27:a===null&&l&4&&$g(t);case 26:case 5:Za(e,t),a===null&&l&4&&Ws(t),l&512&&Ka(t,t.return);break;case 12:Za(e,t);break;case 31:Za(e,t),l&4&&iL(e,t);break;case 13:Za(e,t),l&4&&dL(e,t),l&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=gy.bind(null,t),Ky(e,t))));break;case 22:if(l=t.memoizedState!==null||we,!l){var o=a!==null&&a.memoizedState!==null||Z;a=we,u=Z,we=l,(Z=o)&&!u?(l=2,(t.subtreeFlags&8772)!==0&&(l|=1),Ra(e,t,l)):Za(e,t),we=a,Z=u}break;case 30:Za(e,t),l&512&&Ka(t,t.return);break;case 7:l&512&&Ka(t,t.return);default:Za(e,t)}}function uf(e,a){for(e=e.child;e!==null;)oL(e,a),e=e.sibling}function oL(e,a){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(a){var l=t.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var u=e.stateNode,o=e.memoizedProps.style,r=o!=null&&o.hasOwnProperty("display")?o.display:null;u.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(i){W(e,e.return,i)}of(e,a);break;case 6:try{e.stateNode.nodeValue=a?"":e.memoizedProps,X=!0}catch(i){W(e,e.return,i)}break;case 18:try{var n=e.stateNode;a?Gm(n,!0):Gm(e.stateNode,!1)}catch(i){W(e,e.return,i)}break;case 22:case 23:e.memoizedState===null&&uf(e,a);break;default:uf(e,a)}}function of(e,a){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,l=a;switch(t.tag){case 4:oL(t,l);break e;case 22:t.memoizedState===null&&of(t,l);break e;default:of(t,l)}}e=e.sibling}}function rL(e){var a=e.alternate;a!==null&&(e.alternate=null,rL(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&si(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var fe=null,Ke=!1;function Ea(e,a,t){for(t=t.child;t!==null;)nL(e,a,t),t=t.sibling}function nL(e,a,t){if(fa&&typeof fa.onCommitFiberUnmount=="function")try{fa.onCommitFiberUnmount(lr,t)}catch{}switch(t.tag){case 26:Z||Me(t,a),Ea(e,a,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Z&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Z||Me(t,a),qo(t);var l=fe,u=Ke;ul(t.type)&&(fe=t.stateNode,Ke=!1),Ea(e,a,t),ZL(t.stateNode,t.type,t.memoizedProps),fe=l,Ke=u;break;case 5:Z||Me(t,a),qo(t);case 6:if(t.tag===6&&qo(t),l=fe,u=Ke,fe=null,Ea(e,a,t),fe=l,Ke=u,fe!==null)if(Ke)try{(fe.nodeType===9?fe.body:fe.nodeName==="HTML"?fe.ownerDocument.body:fe).removeChild(t.stateNode),X=!0}catch(o){W(t,a,o)}else try{fe.removeChild(t.stateNode),X=!0}catch(o){W(t,a,o)}break;case 18:fe!==null&&(Ke?(e=fe,Fm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),zu(e)):Fm(fe,t.stateNode));break;case 4:l=fe,u=Ke,fe=t.stateNode.containerInfo,Ke=!0,Ea(e,a,t),fe=l,Ke=u;break;case 0:case 11:case 14:case 15:al(2,t,a),Z||al(4,t,a),Ea(e,a,t);break;case 1:Z||(Me(t,a),l=t.stateNode,typeof l.componentWillUnmount=="function"&&Wg(t,a,l)),Ea(e,a,t);break;case 21:Ea(e,a,t);break;case 22:Z=(l=Z)||t.memoizedState!==null,Ea(e,a,t),Z=l;break;case 30:Me(t,a),Ea(e,a,t);break;case 7:Z||Me(t,a),Ea(e,a,t);break;default:Ea(e,a,t)}}function iL(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{zu(e)}catch(t){W(a,a.return,t)}}}function dL(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{zu(e)}catch(t){W(a,a.return,t)}}function oy(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new Am),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new Am),a;default:throw Error(C(435,e.tag))}}function dn(e,a){var t=oy(e);a.forEach(function(l){if(!t.has(l)){t.add(l);var u=Ly.bind(null,e,l);l.then(u,u)}})}function Ge(e,a,t){var l=a.deletions;if(l!==null)for(var u=0;u<l.length;u++){var o=l[u],r=e,n=a,i=n;e:for(;i!==null;){switch(i.tag){case 27:if(ul(i.type)){fe=i.stateNode,Ke=!1;break e}break;case 5:fe=i.stateNode,Ke=!1;break e;case 3:case 4:fe=i.stateNode.containerInfo,Ke=!0;break e}i=i.return}if(fe===null)throw Error(C(160));nL(r,n,o),fe=null,Ke=!1,r=o.alternate,r!==null&&(r.return=null),o.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)sL(a,e,t),a=a.sibling}var Oa=null;function sL(e,a,t){var l=e.alternate,u=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(u&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var o=0;o<l.length;o++){var r=l[o];r.ref.impl=r.nextImpl}Ge(a,e,t),Ve(e),u&4&&(al(3,e,e.return),sr(3,e),al(5,e,e.return));break;case 1:Ge(a,e,t),Ve(e),u&512&&(Z||l===null||Me(l,l.return)),u&64&&we&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?a:t.concat(a))));break;case 26:if(o=Oa,Ge(a,e,t),Ve(e),u&512&&(Z||l===null||Me(l,l.return)),u&4)if(u=l!==null?l.memoizedState:null,t=e.memoizedState,l===null)if(t===null)if(e.stateNode===null)if(we)e.stateNode=UL(e.type,e.memoizedProps,a.containerInfo,e);else{e:{a=e.type,t=e.memoizedProps,u=o.ownerDocument||o;a:switch(a){case"title":l=u.getElementsByTagName("title")[0],(!l||l[rr]||l[De]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=u.createElement(a),u.head.insertBefore(l,u.querySelector("head > title"))),Oe(l,a,t),l[De]=e,Ae(l),a=l;break e;case"link":if(o=Wm("link","href",u).get(a+(t.href||""))){for(r=0;r<o.length;r++)if(l=o[r],l.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&l.getAttribute("rel")===(t.rel==null?null:t.rel)&&l.getAttribute("title")===(t.title==null?null:t.title)&&l.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){o.splice(r,1);break a}}l=u.createElement(a),Oe(l,a,t),u.head.appendChild(l);break;case"meta":if(o=Wm("meta","content",u).get(a+(t.content||""))){for(r=0;r<o.length;r++)if(l=o[r],l.getAttribute("content")===(t.content==null?null:""+t.content)&&l.getAttribute("name")===(t.name==null?null:t.name)&&l.getAttribute("property")===(t.property==null?null:t.property)&&l.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&l.getAttribute("charset")===(t.charSet==null?null:t.charSet)){o.splice(r,1);break a}}l=u.createElement(a),Oe(l,a,t),u.head.appendChild(l);break;default:throw Error(C(468,a))}l[De]=e,Ae(l),a=l}e.stateNode=a}else we||If(o,e.type,e.stateNode);else e.stateNode=Qm(o,t,e.memoizedProps);else u!==t?(u===null?(a=l.stateNode,a===null||Z||a.parentNode.removeChild(a)):u.count--,t===null?we||If(o,e.type,e.stateNode):Qm(o,t,e.memoizedProps)):t===null&&e.stateNode!==null&&ls(e,e.memoizedProps,l.memoizedProps);break;case 27:Ge(a,e,t),Ve(e),u&512&&(Z||l===null||Me(l,l.return)),l!==null&&u&4&&ls(e,e.memoizedProps,l.memoizedProps);break;case 5:if(o=Ya,Ya=!1,Ge(a,e,t),Ya=o,Ve(e),u&512&&(Z||l===null||Me(l,l.return)),e.flags&32){a=e.stateNode;try{wu(a,""),X=!0}catch(p){W(e,e.return,p)}}u&4&&e.stateNode!=null&&(a=e.memoizedProps,ls(e,a,l!==null?l.memoizedProps:a)),u&1024&&(os=!0);break;case 6:if(Ge(a,e,t),Ve(e),u&4){if(e.stateNode===null)throw Error(C(162));a=e.memoizedProps,t=e.stateNode;try{t.nodeValue=a,X=!0}catch(p){W(e,e.return,p)}}break;case 3:if(X=!1,Dn=null,o=Oa,Oa=Jo(a.containerInfo),Ge(a,e,t),Oa=o,Ve(e),u&4&&l!==null&&l.memoizedState.isDehydrated)try{zu(a.containerInfo)}catch(p){W(e,e.return,p)}os&&(os=!1,fL(e)),X=!1;break;case 4:u=Ya,Ya=we,l=Rp(),o=Oa,Oa=Jo(e.stateNode.containerInfo),Ge(a,e,t),Ve(e),Oa=o,X&&To&&(ei=!0),X=l,Ya=u;break;case 12:Ge(a,e,t),Ve(e);break;case 31:Ge(a,e,t),Ve(e),u&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,dn(e,a)));break;case 13:Ge(a,e,t),Ve(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Ii=sa()),u&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,dn(e,a)));break;case 22:o=e.memoizedState!==null,r=l!==null&&l.memoizedState!==null;var n=we,i=Z,s=Ya;we=n||o,Ya=s||o,Z=i||r,Ge(a,e,t),Z=i,Ya=s,we=n,Ve(e),u&8192&&(a=e.stateNode,a._visibility=o?a._visibility&-2:a._visibility|1,!o||l===null||r||we||Z||(a=r||Z,t=we,l=Z,we=o||we,Z=a,Et(e,2),we=t,Z=l),!o&&Ya||uf(e,o)),u&4&&(a=e.updateQueue,a!==null&&(t=a.retryQueue,t!==null&&(a.retryQueue=null,dn(e,t))));break;case 19:Ge(a,e,t),Ve(e),u&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,dn(e,a)));break;case 30:u&512&&(Z||l===null||Me(l,l.return)),u=Rp(),o=To,r=(t&335544064)===t,n=e.memoizedProps,To=r&&It(n.default,n.update)!=="none",Ge(a,e,t),Ve(e),r&&l!==null&&X&&(e.flags|=4),To=o,X=u;break;case 21:break;case 7:u&512&&(Z||l===null||Me(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:Ge(a,e,t),Ve(e)}}function Ve(e){var a=e.flags;if(a&2){try{for(var t,l=e.return;l!==null;){if(Jg(l)){t=l;break}l=l.return}l=null;for(var u=e.return;u!==null;){if(dc(u)){var o=u.stateNode;l===null?l=[o]:l.push(o)}if(ic(u))break;u=u.return}var r=l;if(t==null)throw Error(C(160));switch(t.tag){case 27:var n=t.stateNode,i=us(e);Jn(e,i,n,r);break;case 5:var s=t.stateNode;t.flags&32&&(wu(s,""),t.flags&=-33);var p=us(e);Jn(e,p,s,r);break;case 3:case 4:var g=t.stateNode.containerInfo,d=us(e);Js(e,d,g,r);break;default:throw Error(C(161))}}catch(c){W(e,e.return,c)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function fL(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;fL(a),a.tag===5&&a.flags&1024&&(a=a.stateNode,Ou=!0,a.reset(),Ou=!1),e=e.sibling}}function Wl(e,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)cL(a,e),a=a.sibling;else lL(a,!1)}function cL(e,a){var t=e.alternate;if(t===null)$s(e,!1);else switch(e.tag){case 3:if(lf=ja=!1,Tm(),Wl(a,e),!ja&&!ei){if(e=Qa,e!==null)for(var l=0;l<e.length;l+=3){t=e[l];var u=e[l+1];HL(t,e[l+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+u+")"})}e=a.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),lf=!0}Qa=null;break;case 5:Wl(a,e);break;case 4:l=ja,ja=!1,Wl(a,e),ja&&(ei=!0),ja=l;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?$s(e,!1):Wl(a,e));break;case 30:l=ja,u=Tm(),ja=!1,Wl(a,e),ja&&(e.flags|=4);var o=e.memoizedProps,r=e.stateNode;a=Lt(o,r),r=Lt(t.memoizedProps,r);var n=It(o.default,o.update);n==="none"?a=!1:(o=t.memoizedState,t.memoizedState=null,t=e.child,We=0,a=sc(e,t,a,r,n,o,!0),We!==(o===null?0:o.length)&&(e.flags|=32)),(e.flags&4)!==0&&a?(ku(e,e.memoizedProps.onUpdate),Qa=u):u!==null&&(u.push.apply(u,Qa),Qa=u),ja=(e.flags&32)!==0?!0:l;break;default:Wl(a,e)}}function Za(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)uL(e,a.alternate,a),a=a.sibling}function Et(e,a){for(e=e.child;e!==null;){var t=e,l=a;switch(t.tag){case 0:case 11:case 14:case 15:al(4,t,t.return),Et(t,l);break;case 1:Me(t,t.return);var u=t.stateNode;typeof u.componentWillUnmount=="function"&&Wg(t,t.return,u),Et(t,l);break;case 27:(l&2)!==0&&ZL(t.stateNode,t.type,t.memoizedProps);case 5:Me(t,t.return),t.tag!==5&&t.tag!==27||qo(t),Et(t,l);break;case 6:qo(t);break;case 26:Me(t,t.return),u=t.stateNode,t.memoizedState!==null||u===null||Z||u.parentNode.removeChild(u),Et(t,l);break;case 22:t.memoizedState===null&&Et(t,l);break;case 30:Me(t,t.return),Et(t,l);break;case 7:Me(t,t.return);default:Et(t,l)}e=e.sibling}}function Ra(e,a,t){for(t=(a.subtreeFlags&8772)!==0?t:t&-2,a=a.child;a!==null;){var l=a.alternate,u=e,o=a,r=o.flags,n=(t&1)!==0;switch(o.tag){case 0:case 11:case 15:Ra(u,o,t),sr(4,o);break;case 1:if(Ra(u,o,t),l=o,u=l.stateNode,typeof u.componentDidMount=="function")try{u.componentDidMount()}catch(p){W(l,l.return,p)}if(l=o,u=l.updateQueue,u!==null){var i=l.stateNode;try{var s=u.shared.hiddenCallbacks;if(s!==null)for(u.shared.hiddenCallbacks=null,u=0;u<s.length;u++)og(s[u],i)}catch(p){W(l,l.return,p)}}n&&r&64&&Qg(o),Ka(o,o.return);break;case 27:(t&2)!==0&&$g(o);case 5:o.tag!==5&&o.tag!==27||bm(o),Ra(u,o,t),n&&l===null&&r&4&&Ws(o),Ka(o,o.return);break;case 6:bm(o);break;case 26:i=o.stateNode,o.memoizedState!==null||i===null||we||If(Jo(i.ownerDocument),o.type,i),Ra(u,o,t),n&&l===null&&r&4&&Ws(o),Ka(o,o.return);break;case 12:Ra(u,o,t);break;case 31:Ra(u,o,t),n&&r&4&&iL(u,o);break;case 13:Ra(u,o,t),n&&r&4&&dL(u,o);break;case 22:o.memoizedState===null&&Ra(u,o,t),Ka(o,o.return);break;case 30:Ra(u,o,t),Ka(o,o.return);break;case 7:Ka(o,o.return);default:Ra(u,o,t)}a=a.sibling}}function fc(e,a){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&ir(t))}function cc(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&ir(e))}function xa(e,a,t,l){var u=(t&335544064)===t;if(a.subtreeFlags&(u?10262:10256))for(a=a.child;a!==null;)pL(e,a,t,l),a=a.sibling;else u&&tL(a)}function pL(e,a,t,l){var u=(t&335544064)===t;u&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&Tn(a);var o=a.flags;switch(a.tag){case 0:case 11:case 15:xa(e,a,t,l),o&2048&&sr(9,a);break;case 1:xa(e,a,t,l);break;case 3:xa(e,a,t,l),u&&lf&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),o&2048&&(o=null,a.alternate!==null&&(o=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==o&&(a.refCount++,o!=null&&ir(o)));break;case 12:if(o&2048){xa(e,a,t,l),o=a.stateNode;try{var r=a.memoizedProps,n=r.id,i=r.onPostCommit;typeof i=="function"&&i(n,a.alternate===null?"mount":"update",o.passiveEffectDuration,-0)}catch(s){W(a,a.return,s)}}else xa(e,a,t,l);break;case 31:xa(e,a,t,l);break;case 13:xa(e,a,t,l);break;case 23:break;case 22:r=a.stateNode,n=a.alternate,a.memoizedState!==null?(u&&n!==null&&n.memoizedState===null&&Tn(n),r._visibility&2?xa(e,a,t,l):Uo(e,a)):(u&&n!==null&&n.memoizedState!==null&&Tn(a),r._visibility&2?xa(e,a,t,l):(r._visibility|=2,$l(e,a,t,l,(a.subtreeFlags&10256)!==0||!1))),o&2048&&fc(n,a);break;case 24:xa(e,a,t,l),o&2048&&cc(a.alternate,a);break;case 30:u&&(o=a.alternate,o!==null&&(lt(o.child,!0),lt(a.child,!0))),xa(e,a,t,l);break;default:xa(e,a,t,l)}}function $l(e,a,t,l,u){for(u=u&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var o=e,r=a,n=t,i=l,s=r.flags;switch(r.tag){case 0:case 11:case 15:$l(o,r,n,i,u),sr(8,r);break;case 23:break;case 22:var p=r.stateNode;r.memoizedState!==null?p._visibility&2?$l(o,r,n,i,u):Uo(o,r):(p._visibility|=2,$l(o,r,n,i,u)),u&&s&2048&&fc(r.alternate,r);break;case 24:$l(o,r,n,i,u),u&&s&2048&&cc(r.alternate,r);break;default:$l(o,r,n,i,u)}a=a.sibling}}function Uo(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var t=e,l=a,u=l.flags;switch(l.tag){case 22:Uo(t,l),u&2048&&fc(l.alternate,l);break;case 24:Uo(t,l),u&2048&&cc(l.alternate,l);break;default:Uo(t,l)}a=a.sibling}}var ml=8192;function fl(e,a,t){if(e.subtreeFlags&ml)for(e=e.child;e!==null;)mL(e,a,t),e=e.sibling}function mL(e,a,t){switch(e.tag){case 26:fl(e,a,t),e.flags&ml&&(e.memoizedState!==null?dv(t,Oa,e.memoizedState,e.memoizedProps):(e=e.stateNode,(a&335544128)===a&&$m(t,e)));break;case 5:fl(e,a,t),e.flags&ml&&(e=e.stateNode,(a&335544128)===a&&$m(t,e));break;case 3:case 4:var l=Oa;Oa=Jo(e.stateNode.containerInfo),fl(e,a,t),Oa=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=ml,ml=16777216,fl(e,a,t),ml=l):fl(e,a,t));break;case 30:if((e.flags&ml)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var u=e.stateNode;u.paired=null,ia===null&&(ia=new Map),ia.set(l,u)}fl(e,a,t);break;default:fl(e,a,t)}}function hL(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function So(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var l=a[t];Te=l,LL(l,e)}hL(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)gL(e),e=e.sibling}function gL(e){switch(e.tag){case 0:case 11:case 15:So(e),e.flags&2048&&al(9,e,e.return);break;case 3:So(e);break;case 12:So(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,An(e)):So(e);break;default:So(e)}}function An(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var l=a[t];Te=l,LL(l,e)}hL(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:al(8,a,a.return),An(a);break;case 22:t=a.stateNode,t._visibility&2&&(t._visibility&=-3,An(a));break;default:An(a)}e=e.sibling}}function LL(e,a){for(;Te!==null;){var t=Te;switch(t.tag){case 0:case 11:case 15:al(8,t,a);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var l=t.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:ir(t.memoizedState.cache)}if(l=t.child,l!==null)l.return=t,Te=l;else e:for(t=e;Te!==null;){l=Te;var u=l.sibling,o=l.return;if(rL(l),l===t){Te=null;break e}if(u!==null){u.return=o,Te=u;break e}Te=o}}}var ry={getCacheForType:function(e){var a=Be(Se),t=a.data.get(e);return t===void 0&&(t=e(),a.data.set(e,t)),t},cacheSignal:function(){return Be(Se).controller.signal}},ny=typeof WeakMap=="function"?WeakMap:Map,Y=0,ee=null,F=null,G=0,K=0,oa=null,Ht=!1,Pu=!1,pc=!1,yt=0,he=0,tl=0,yl=0,ai=0,da=0,Au=0,No=null,Qe=null,rf=!1,Ii=0,xL=0,ti=1/0,li=null,Zt=null,ce=0,qa=null,Ml=null,tt=0,nf=0,df=null,SL=null,Cu=null,yu=null,vu=null,Ho=0,kn=null;function pa(){return(Y&2)!==0&&G!==0?G&-G:q.T!==null?hc():Ih()}function CL(){if(da===0)if((G&536870912)===0||P){var e=Kr;Kr<<=1,(Kr&3932160)===0&&(Kr=262144),da=e}else da=536870912;return e=ze.current,e!==null&&(e.flags|=32),da}function ku(e,a){if(a!=null){var t=e.stateNode,l=t.ref;l===null&&(l=t.ref=_L(Lt(e.memoizedProps,t))),yu===null&&(yu=[]),yu.push(a.bind(null,l))}}function $e(e,a,t){(e===ee&&(K===2||K===9)||e.cancelPendingCommit!==null)&&(Mu(e,0),Pt(e,G,da,!1)),or(e,t),((Y&2)===0||e!==ee)&&(e===ee&&((Y&2)===0&&(yl|=t),he===4&&Pt(e,G,da,!1)),ot(e))}function yL(e,a,t){if((Y&6)!==0)throw Error(C(327));var l=!t&&(a&127)===0&&(a&e.expiredLanes)===0||ur(e,a),u=l?sy(e,a):rs(e,a,!0),o=l;do{if(u===0){Pu&&!l&&Pt(e,a,0,!1);break}else{if(t=e.current.alternate,o&&!iy(t)){u=rs(e,a,!1),o=!1;continue}if(u===2){if(o=a,e.errorRecoveryDisabledLanes&o)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){a=r;e:{var n=e;u=No;var i=n.current.memoizedState.isDehydrated;if(i&&(Mu(n,r).flags|=256),r=rs(n,r,!1),r!==2&&r!==6){if(pc&&!i){n.errorRecoveryDisabledLanes|=o,yl|=o,u=4;break e}o=Qe,Qe=u,o!==null&&(Qe===null?Qe=o:Qe.push.apply(Qe,o))}u=r}if(o=!1,u!==2)continue}}if(u===1){Mu(e,0),Pt(e,a,0,!0);break}e:{switch(l=e,o=u,o){case 0:case 1:throw Error(C(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:Pt(l,a,da,!Ht);break e;case 2:Qe=null;break;case 3:case 5:break;default:throw Error(C(329))}if((a&62914560)===a&&(u=Ii+300-sa(),10<u)){if(Pt(l,a,da,!Ht),di(l,0,!0)!==0)break e;tt=a,l.timeoutHandle=Lc(km.bind(null,l,t,Qe,li,rf,a,da,yl,Au,Ht,o,"Throttled",-0,0),u);break e}km(l,t,Qe,li,rf,a,da,yl,Au,Ht,o,null,-0,0)}}break}while(!0);ot(e)}function km(e,a,t,l,u,o,r,n,i,s,p,g,d,c){e.timeoutHandle=-1;var S=a.subtreeFlags,b=(o&335544064)===o;if(g=null,(b||S&8192||(S&16785408)===16785408)&&(g={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Ja},ia=null,mL(a,o,g),b&&(S=g,b=e.containerInfo,b=(b.nodeType===9?b:b.ownerDocument).__reactViewTransition,b!=null&&(S.count++,S.waitingForViewTransition=!0,S=$o.bind(S),b.finished.then(S,S))),S=(o&62914560)===o?Ii-sa():(o&4194048)===o?xL-sa():0,S=sv(g,S),S!==null)){tt=o,e.cancelPendingCommit=S(Dm.bind(null,e,a,o,t,l,u,r,n,i,s,p,g,null,d,c)),Pt(e,o,r,!s);return}Dm(e,a,o,t,l,u,r,n,i,s,p,g)}function iy(e){for(var a=e;;){var t=a.tag;if((t===0||t===11||t===15)&&a.flags&16384&&(t=a.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var l=0;l<t.length;l++){var u=t[l],o=u.getSnapshot;u=u.value;try{if(!ma(o(),u))return!1}catch{return!1}}if(t=a.child,a.subtreeFlags&16384&&t!==null)t.return=a,a=t;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function Pt(e,a,t,l){a=xh(e,a),a&=~ai,a&=~yl,e.suspendedLanes|=a,e.pingedLanes&=~a,l&&(e.warmLanes|=a),l=e.expirationTimes;for(var u=a;0<u;){var o=31-ca(u),r=1<<o;l[o]=-1,u&=~r}t!==0&&Ch(e,t,a)}function bi(){return(Y&6)===0?(fr(0,!1),!1):!0}function mc(){if(F!==null){if(K===0)var e=F.return;else e=F,pt=Ol=null,Wf(e),Lu=null,Yo=0,e=F;for(;e!==null;)Kg(e.alternate,e),e=e.return;F=null}}function Mu(e,a){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,Dy(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),tt=0,mc(),ee=e,F=t=mt(e.current,null),G=a,K=0,oa=null,Ht=!1,Pu=ur(e,a),pc=!1,Au=da=ai=yl=tl=he=0,Qe=No=null,rf=!1,yt=xh(e,a),mi(),t}function vL(e,a){H=null,q.H=Kn,a===Nu||a===Li?(a=am(),K=3):a===Gf?(a=am(),K=4):K=a===oc?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,oa=a,F===null&&(he=1,Qn(e,Ia(a,e.current)))}function IL(){var e=ze.current;return e===null?!0:(G&4194048)===G?Pe===null:(G&62914560)===G||(G&536870912)!==0?e===Pe:!1}function bL(){var e=q.H;return q.H=Kn,e===null?Kn:e}function wL(){var e=q.A;return q.A=ry,e}function ui(){he=4,Ht||(G&4194048)!==G&&ze.current!==null||(Pu=!0),(tl&134217727)===0&&(yl&134217727)===0||ee===null||Pt(ee,G,da,!1)}function rs(e,a,t){var l=Y;Y|=2;var u=bL(),o=wL();(ee!==e||G!==a)&&(li=null,Mu(e,a)),a=!1;var r=he;e:do try{if(K!==0&&F!==null){var n=F,i=oa;switch(K){case 8:mc(),r=6;break e;case 3:case 2:case 9:case 6:ze.current===null&&(a=!0);var s=K;if(K=0,oa=null,cu(e,n,i,s),t&&Pu){r=0;break e}break;default:s=K,K=0,oa=null,cu(e,n,i,s)}}dy(),r=he;break}catch(p){vL(e,p)}while(!0);return a&&e.shellSuspendCounter++,pt=Ol=null,Y=l,q.H=u,q.A=o,F===null&&(ee=null,G=0,mi()),r}function dy(){for(;F!==null;)TL(F)}function sy(e,a){var t=Y;Y|=2;var l=bL(),u=wL();ee!==e||G!==a?(li=null,ti=sa()+500,Mu(e,a)):Pu=ur(e,a);e:do try{if(K!==0&&F!==null){a=F;var o=oa;a:switch(K){case 1:K=0,oa=null,cu(e,a,o,1);break;case 2:case 9:if(em(o)){K=0,oa=null,Mm(a);break}a=function(){K!==2&&K!==9||ee!==e||(K=7),ot(e)},o.then(a,a);break e;case 3:K=7;break e;case 4:K=5;break e;case 7:em(o)?(K=0,oa=null,Mm(a)):(K=0,oa=null,cu(e,a,o,7));break;case 5:var r=null;switch(F.tag){case 26:r=F.memoizedState;case 5:case 27:var n=F;if(r?WL(r):n.stateNode.complete){K=0,oa=null;var i=n.sibling;if(i!==null)F=i;else{var s=n.return;s!==null?(F=s,wi(s)):F=null}break a}}K=0,oa=null,cu(e,a,o,5);break;case 6:K=0,oa=null,cu(e,a,o,6);break;case 8:mc(),he=6;break e;default:throw Error(C(462))}}fy();break}catch(p){vL(e,p)}while(!0);return pt=Ol=null,q.H=l,q.A=u,Y=t,F!==null?0:(ee=null,G=0,mi(),he)}function fy(){for(;F!==null&&!kS();)TL(F)}function TL(e){var a=Zg(e.alternate,e,yt);e.memoizedProps=e.pendingProps,a===null?wi(e):F=a}function Mm(e){var a=e,t=a.alternate;switch(a.tag){case 15:case 0:a=Lm(t,a,a.pendingProps,a.type,void 0,G);break;case 11:a=Lm(t,a,a.pendingProps,a.type.render,a.ref,G);break;case 5:Wf(a);var l=a;l===ke&&(P?(Fn(l),l.tag===5&&l.stateNode!=null&&(oe=l.stateNode)):(Fn(l),P=!0));default:Kg(t,a),a=F=Qh(a,yt),a=Zg(t,a,yt)}e.memoizedProps=e.pendingProps,a===null?wi(e):F=a}function cu(e,a,t,l){pt=Ol=null,Wf(a),Lu=null,Yo=0;var u=a.return;try{if(JC(e,u,a,t,G)){he=1,Qn(e,Ia(t,e.current)),F=null;return}}catch(o){if(u!==null)throw F=u,o;he=1,Qn(e,Ia(t,e.current)),F=null;return}a.flags&32768?(P||l===1?e=!0:Pu||(G&536870912)!==0?e=!1:(Ht=e=!0,(l===2||l===9||l===3||l===6)&&(l=ze.current,l!==null&&l.tag===13&&(l.flags|=16384))),AL(a,e)):wi(a)}function wi(e){var a=e;do{if((a.flags&32768)!==0){AL(a,Ht);return}e=a.return;var t=ty(a.alternate,a,yt);if(t!==null){F=t;return}if(a=a.sibling,a!==null){F=a;return}F=a=e}while(a!==null);he===0&&(he=5)}function AL(e,a){do{var t=ly(e.alternate,e);if(t!==null){t.flags&=32767,F=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!a&&(e=e.sibling,e!==null)){F=e;return}F=e=t}while(e!==null);he=6,F=null}function Dm(e,a,t,l,u,o,r,n,i,s,p,g){e.cancelPendingCommit=null;do Ti();while(ce!==0);if((Y&6)!==0)throw Error(C(327));if(a!==null){if(a===e.current)throw Error(C(177));e===ee&&(F=ee=null,G=0),Ml=a,qa=e,tt=t,df=u,SL=l,cy(e,a,t,r,n,i,g)}}function cy(e,a,t,l,u,o,r){var n=a.lanes|a.childLanes;if(nf=n,n|=Uf,NS(e,t,n,l,u,o),yu=null,(t&335544064)===t?(vu=PC(e),l=10262):(vu=null,l=10256),(a.subtreeFlags&l)!==0||(a.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,xy(Un,function(){return pf(),null})):(e.callbackNode=null,e.callbackPriority=0),$n=!1,l=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||l){l=q.T,q.T=null,u=j.p,j.p=2,o=Y,Y|=4;try{uy(e,a,t)}finally{Y=o,j.p=u,q.T=l}}ce=1,$n?Cu=qy(r,e.containerInfo,vu,sf,ff,my,cf,pf,py,null,null):(sf(),ff(),cf())}function py(e){if(ce!==0){var a=qa.onRecoverableError;a(e,{componentStack:null})}}function my(){ce===3&&(ce=0,cL(Ml,qa),ce=4)}function sf(){if(ce===1){ce=0;var e=qa,a=Ml,t=tt,l=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||l){l=q.T,q.T=null;var u=j.p;j.p=2;var o=Y;Y|=4;try{To=ei=!1,sL(a,e,t),t=Lf;var r=Fh(e.containerInfo),n=t.focusedElem,i=t.selectionRange;if(r!==n&&n&&n.ownerDocument&&_h(n.ownerDocument.documentElement,n)){if(i!==null&&qf(n)){var s=i.start,p=i.end;if(p===void 0&&(p=s),"selectionStart"in n)n.selectionStart=s,n.selectionEnd=Math.min(p,n.value.length);else{var g=n.ownerDocument||document,d=g&&g.defaultView||window;if(d.getSelection){var c=d.getSelection(),S=n.textContent.length,b=Math.min(i.start,S),D=i.end===void 0?b:Math.min(i.end,S);!c.extend&&b>D&&(r=D,D=b,b=r);var m=Yp(n,b),f=Yp(n,D);if(m&&f&&(c.rangeCount!==1||c.anchorNode!==m.node||c.anchorOffset!==m.offset||c.focusNode!==f.node||c.focusOffset!==f.offset)){var h=g.createRange();h.setStart(m.node,m.offset),c.removeAllRanges(),b>D?(c.addRange(h),c.extend(f.node,f.offset)):(h.setEnd(f.node,f.offset),c.addRange(h))}}}}for(g=[],c=n;c=c.parentNode;)c.nodeType===1&&g.push({element:c,left:c.scrollLeft,top:c.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<g.length;n++){var L=g[n];L.element.scrollLeft=L.left,L.element.scrollTop=L.top}}Ou=!!gf,Lf=gf=null}finally{Y=o,j.p=u,q.T=l}}e.current=a,ce=2}}function ff(){if(ce===2){ce=0;var e=qa,a=Ml,t=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||t){t=q.T,q.T=null;var l=j.p;j.p=2;var u=Y;Y|=4;try{uL(e,a.alternate,a)}finally{Y=u,j.p=l,q.T=t}}ce=3}}function cf(){if(ce===4||ce===3){ce=0;var e=Cu;Cu=null,MS();var a=qa,t=Ml,l=tt,u=SL,o=(l&335544064)===l?10262:10256;if((t.subtreeFlags&o)!==0||(t.flags&o)!==0?ce=5:(ce=0,Ml=qa=null,kL(a,a.pendingLanes)),o=a.pendingLanes,o===0&&(Zt=null),Df(l),t=t.stateNode,fa&&typeof fa.onCommitFiberRoot=="function")try{fa.onCommitFiberRoot(lr,t,void 0,(t.current.flags&128)===128)}catch{}if(u!==null){t=q.T,o=j.p,j.p=2,q.T=null;try{for(var r=a.onRecoverableError,n=0;n<u.length;n++){var i=u[n];r(i.value,{componentStack:i.stack})}}finally{q.T=t,j.p=o}}if(u=yu,r=vu,vu=null,u!==null&&(yu=null,r===null&&(r=[]),e!==null))for(i=0;i<u.length;i++)t=(0,u[i])(r),t!==void 0&&e.finished.finally(t);(tt&3)!==0&&Ti(),ot(a),o=a.pendingLanes,(l&261930)!==0&&(o&42)!==0?a===kn?Ho++:(Ho=0,kn=a):(Ho=0,kn=null),fr(0,!1)}}function kL(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,ir(a)))}function Ti(){return Cu!==null&&(Cu.skipTransition(),Cu=null),sf(),ff(),cf(),pf()}function pf(){if(ce!==5)return!1;var e=qa,a=nf;nf=0;var t=Df(tt),l=q.T,u=j.p;try{j.p=32>t?32:t,q.T=null,t=df,df=null;var o=qa,r=tt;if(ce=0,Ml=qa=null,tt=0,(Y&6)!==0)throw Error(C(331));var n=Y;if(Y|=4,gL(o.current),pL(o,o.current,r,t),Y=n,fr(0,!1),fa&&typeof fa.onPostCommitFiberRoot=="function")try{fa.onPostCommitFiberRoot(lr,o)}catch{}return!0}finally{j.p=u,q.T=l,kL(e,a)}}function Bm(e,a,t){a=Ia(t,a),a=Xs(e.stateNode,a,2),e=Xt(e,a,2),e!==null&&(or(e,2),ot(e))}function W(e,a,t){if(e.tag===3)Bm(e,e,t);else for(;a!==null;){if(a.tag===3){Bm(a,e,t);break}else if(a.tag===1){var l=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Zt===null||!Zt.has(l))){e=Ia(t,e),t=Gg(2),l=Xt(a,t,2),l!==null&&(Vg(t,l,a,e),or(l,2),ot(l));break}}a=a.return}}function ns(e,a,t){var l=e.pingCache;if(l===null){l=e.pingCache=new ny;var u=new Set;l.set(a,u)}else u=l.get(a),u===void 0&&(u=new Set,l.set(a,u));u.has(t)||(pc=!0,u.add(t),e=hy.bind(null,e,a,t),a.then(e,e))}function hy(e,a,t){var l=e.pingCache;l!==null&&l.delete(a),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,ee===e&&(G&t)===t&&((he===4||he===3&&(G&62914560)===G&&300>sa()-Ii)&&(Y&2)===0?Mu(e,0):ai|=t,Au===G&&(Au=0)),ot(e)}function ML(e,a){a===0&&(a=Sh()),e=Rl(e,a),e!==null&&(or(e,a),ot(e))}function gy(e){var a=e.memoizedState,t=0;a!==null&&(t=a.retryLane),ML(e,t)}function Ly(e,a){var t=0;switch(e.tag){case 31:case 13:var l=e.stateNode,u=e.memoizedState;u!==null&&(t=u.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(C(314))}l!==null&&l.delete(a),ML(e,t)}function xy(e,a){return kf(e,a)}var Du=null,eu=null,mf=!1,oi=!1,is=!1,_t=0;function ot(e){e!==eu&&e.next===null&&(eu===null?Du=eu=e:eu=eu.next=e),oi=!0,mf||(mf=!0,Cy())}function fr(e,a){if(!is&&oi){is=!0;do for(var t=!1,l=Du;l!==null;){if(!a)if(e!==0){var u=l.pendingLanes;if(u===0)var o=0;else{var r=l.suspendedLanes,n=l.pingedLanes;o=(1<<31-ca(42|e)+1)-1,o&=u&~(r&~n),o=o&201326741?o&201326741|1:o?o|2:0}o!==0&&(t=!0,Em(l,o))}else o=G,o=di(l,l===ee?o:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(o&3)===0||ur(l,o)||(t=!0,Em(l,o));l=l.next}while(t);is=!1}}function Sy(){DL()}function DL(){oi=mf=!1;var e=0;_t!==0&&My()&&(e=_t);for(var a=sa(),t=null,l=Du;l!==null;){var u=l.next,o=BL(l,a);o===0?(l.next=null,t===null?Du=u:t.next=u,u===null&&(eu=t)):(t=l,(e!==0||(o&3)!==0)&&(oi=!0)),l=u}ce!==0&&ce!==5||fr(e,!1),_t!==0&&(_t=0)}function BL(e,a){for(var t=e.suspendedLanes,l=e.pingedLanes,u=e.expirationTimes,o=e.pendingLanes&-62914561;0<o;){var r=31-ca(o),n=1<<r,i=u[r];i===-1?((n&t)===0||(n&l)!==0)&&(u[r]=US(n,a)):i<=a&&(e.expiredLanes|=n),o&=~n}if(a=ee,t=G,t=di(e,e===a?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,t===0||e===a&&(K===2||K===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Pd(l),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||ur(e,t)){if(a=t&-t,a===e.callbackPriority)return a;switch(l!==null&&Pd(l),Df(t)){case 2:case 8:t=gh;break;case 32:t=Un;break;case 268435456:t=Lh;break;default:t=Un}return l=EL.bind(null,e),t=kf(t,l),e.callbackPriority=a,e.callbackNode=t,a}return l!==null&&l!==null&&Pd(l),e.callbackPriority=2,e.callbackNode=null,2}function EL(e,a){if(ce!==0&&ce!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Ti()&&e.callbackNode!==t)return null;var l=G;return l=di(e,e===ee?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(yL(e,l,a),BL(e,sa()),e.callbackNode!=null&&e.callbackNode===t?EL.bind(null,e):null)}function Em(e,a){if(Ti())return null;yL(e,a,!0)}function Cy(){By(function(){(Y&6)!==0?kf(hh,Sy):DL()})}function hc(){if(_t===0){var e=wl;e===0&&(e=Zr,Zr<<=1,(Zr&261888)===0&&(Zr=256)),_t=e}return _t}function Rm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:gn(e)}function yy(e,a,t,l,u){if(a==="submit"&&t&&t.stateNode===u){var o=Rm((u[aa]||null).action),r=l.submitter;r&&(a=(a=r[aa]||null)?Rm(a.formAction):r.getAttribute("formAction"),a!==null&&(o=a,r=null));var n=new fi("action","action",null,l,u);e.push({event:n,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(_t!==0){var i=new FormData(u,r);Gs(t,{pending:!0,data:i,method:u.method,action:o},null,i)}}else typeof o=="function"&&(n.preventDefault(),i=new FormData(u,r),Gs(t,{pending:!0,data:i,method:u.method,action:o},o,i))},currentTarget:u}]})}}for(sn=0;sn<Es.length;sn++)fn=Es[sn],Om=fn.toLowerCase(),zm=fn[0].toUpperCase()+fn.slice(1),Ua(Om,"on"+zm);var fn,Om,zm,sn;Ua(Vh,"onAnimationEnd");Ua(Xh,"onAnimationIteration");Ua(Yh,"onAnimationStart");Ua("dblclick","onDoubleClick");Ua("focusin","onFocus");Ua("focusout","onBlur");Ua(EC,"onTransitionRun");Ua(RC,"onTransitionStart");Ua(OC,"onTransitionCancel");Ua(jh,"onTransitionEnd");bu("onMouseEnter",["mouseout","mouseover"]);bu("onMouseLeave",["mouseout","mouseover"]);bu("onPointerEnter",["pointerout","pointerover"]);bu("onPointerLeave",["pointerout","pointerover"]);Bl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Bl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Bl("onBeforeInput",["compositionend","keypress","textInput","paste"]);Bl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Bl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Bl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ko="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),vy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ko));function RL(e,a){a=(a&4)!==0;for(var t=0;t<e.length;t++){var l=e[t],u=l.event;l=l.listeners;e:{var o=void 0;if(a)for(var r=l.length-1;0<=r;r--){var n=l[r],i=n.instance,s=n.currentTarget;if(n=n.listener,i!==o&&u.isPropagationStopped())break e;o=n,u.currentTarget=s;try{o(u)}catch(p){Hn(p)}u.currentTarget=null,o=i}else for(r=0;r<l.length;r++){if(n=l[r],i=n.instance,s=n.currentTarget,n=n.listener,i!==o&&u.isPropagationStopped())break e;o=n,u.currentTarget=s;try{o(u)}catch(p){Hn(p)}u.currentTarget=null,o=i}}}}function _(e,a){var t=a[Mp];t===void 0&&(t=a[Mp]=new Set);var l=e+"__bubble";t.has(l)||(OL(a,e,2,!1),t.add(l))}function ds(e,a,t){var l=0;a&&(l|=4),OL(t,e,l,a)}var cn="_reactListening"+Math.random().toString(36).slice(2);function gc(e){if(!e[cn]){e[cn]=!0,wh.forEach(function(t){t!=="selectionchange"&&(vy.has(t)||ds(t,!1,e),ds(t,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[cn]||(a[cn]=!0,ds("selectionchange",!1,a))}}function OL(e,a,t,l){switch(ux(a)){case 2:var u=mv;break;case 8:u=hv;break;default:u=Ic}t=u.bind(null,a,t,e),u=void 0,!ks||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(u=!0),l?u!==void 0?e.addEventListener(a,t,{capture:!0,passive:u}):e.addEventListener(a,t,!0):u!==void 0?e.addEventListener(a,t,{passive:u}):e.addEventListener(a,t,!1)}function ss(e,a,t,l,u){var o=l;if((a&1)===0&&(a&2)===0&&l!==null)e:for(;;){if(l===null)return;var r=l.tag;if(r===3||r===4){var n=l.stateNode.containerInfo;if(n===u)break;if(r===4)for(r=l.return;r!==null;){var i=r.tag;if((i===3||i===4)&&r.stateNode.containerInfo===u)return;r=r.return}for(;n!==null;){if(r=hl(n),r===null)return;if(i=r.tag,i===5||i===6||i===26||i===27){l=o=r;continue e}n=n.parentNode}}l=l.return}Rh(function(){var s=o,p=Ef(t),g=[];e:{var d=Zh.get(e);if(d!==void 0){var c=fi,S=e;switch(e){case"keypress":if(xn(t)===0)break e;case"keydown":case"keyup":c=iC;break;case"focusin":S="focus",c=Yd;break;case"focusout":S="blur",c=Yd;break;case"beforeblur":case"afterblur":c=Yd;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":c=Up;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":c=QS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":c=pC;break;case Vh:case Xh:case Yh:c=$S;break;case jh:c=hC;break;case"scroll":case"scrollend":c=ZS;break;case"wheel":c=LC;break;case"copy":case"cut":case"paste":c=aC;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":c=Hp;break;case"submit":c=fC;break;case"toggle":case"beforetoggle":c=SC}var b=(a&4)!==0,D=!b&&(e==="scroll"||e==="scrollend"),m=b?d!==null?d+"Capture":null:d;b=[];for(var f=s,h;f!==null;){var L=f;if(h=L.stateNode,L=L.tag,L!==5&&L!==26&&L!==27||h===null||m===null||(L=_o(f,m),L!=null&&b.push(Qo(f,L,h))),D)break;f=f.return}0<b.length&&(d=new c(d,S,null,t,p),g.push({event:d,listeners:b}))}}if((a&7)===0){e:{if(c=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",c&&t!==As&&(S=t.relatedTarget||t.fromElement)&&(hl(S)||S[qu]))break e;(d||c)&&(S=p.window===p?p:(c=p.ownerDocument)?c.defaultView||c.parentWindow:window,d?(c=t.relatedTarget||t.toElement,d=s,c=c?hl(c):null,c!==null&&(D=tr(c),b=c.tag,c!==D||b!==5&&b!==27&&b!==6)&&(c=null)):(d=null,c=s),d!==c&&(b=Up,L="onMouseLeave",m="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(b=Hp,L="onPointerLeave",m="onPointerEnter",f="pointer"),D=d==null?S:bo(d),h=c==null?S:bo(c),S=new b(L,f+"leave",d,t,p),S.target=D,S.relatedTarget=h,L=null,hl(p)===s&&(b=new b(m,f+"enter",c,t,p),b.target=h,b.relatedTarget=D,L=b),D=L,b=d&&c?hs(d,c,Iy):null,d!==null&&qm(g,S,d,b,!1),c!==null&&D!==null&&qm(g,D,c,b,!0)))}e:{if(d=s?bo(s):window,c=d.nodeName&&d.nodeName.toLowerCase(),c==="select"||c==="input"&&d.type==="file")var v=Gp;else if(Fp(d))if(Hh)v=MC;else{v=AC;var R=TC}else c=d.nodeName,!c||c.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?s&&Bf(s.elementType)&&(v=Gp):v=kC;if(v&&(v=v(e,s))){Nh(g,v,t,p);break e}R&&R(e,d,s)}switch(R=s?bo(s):window,e){case"focusin":(Fp(R)||R.contentEditable==="true")&&(ru=R,Ds=s,Mo=null);break;case"focusout":Mo=Ds=ru=null;break;case"mousedown":Bs=!0;break;case"contextmenu":case"mouseup":case"dragend":Bs=!1,jp(g,t,p);break;case"selectionchange":if(BC)break;case"keydown":case"keyup":jp(g,t,p)}var M;if(zf)e:{switch(e){case"compositionstart":var B="onCompositionStart";break e;case"compositionend":B="onCompositionEnd";break e;case"compositionupdate":B="onCompositionUpdate";break e}B=void 0}else ou?qh(e,t)&&(B="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(B="onCompositionStart");B&&(zh&&t.locale!=="ko"&&(ou||B!=="onCompositionStart"?B==="onCompositionEnd"&&ou&&(M=Oh()):(Ut=p,Rf="value"in Ut?Ut.value:Ut.textContent,ou=!0)),R=ri(s,B),0<R.length&&(B=new Np(B,e,null,t,p),g.push({event:B,listeners:R}),M?B.data=M:(M=Uh(t),M!==null&&(B.data=M)))),(M=yC?vC(e,t):IC(e,t))&&(B=ri(s,"onBeforeInput"),0<B.length&&(R=new Np("onBeforeInput","beforeinput",null,t,p),g.push({event:R,listeners:B}),R.data=M)),yy(g,e,s,t,p)}RL(g,a)})}function Qo(e,a,t){return{instance:e,listener:a,currentTarget:t}}function ri(e,a){for(var t=a+"Capture",l=[];e!==null;){var u=e,o=u.stateNode;if(u=u.tag,u!==5&&u!==26&&u!==27||o===null||(u=_o(e,t),u!=null&&l.unshift(Qo(e,u,o)),u=_o(e,a),u!=null&&l.push(Qo(e,u,o))),e.tag===3)return l;e=e.return}return[]}function Iy(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function qm(e,a,t,l,u){for(var o=a._reactName,r=[];t!==null&&t!==l;){var n=t,i=n.alternate,s=n.stateNode;if(n=n.tag,i!==null&&i===l)break;n!==5&&n!==26&&n!==27||s===null||(i=s,u?(s=_o(t,o),s!=null&&r.unshift(Qo(t,s,i))):u||(s=_o(t,o),s!=null&&r.push(Qo(t,s,i)))),t=t.return}r.length!==0&&e.push({event:a,listeners:r})}var by=/\r\n?/g,wy=/\u0000|\uFFFD/g;function Um(e){return(typeof e=="string"?e:""+e).replace(by,`
`).replace(wy,"")}function zL(e,a){return a=Um(a),Um(e)===a}function Q(e,a,t,l,u,o){switch(t){case"children":if(typeof l=="string")a==="body"||a==="textarea"&&l===""||wu(e,l);else if(typeof l=="number"||typeof l=="bigint")a!=="body"&&wu(e,""+l);else return;break;case"className":Wr(e,"class",l);break;case"tabIndex":Wr(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":Wr(e,t,l);break;case"style":Eh(e,l,o);return;case"data":if(a!=="object"){Wr(e,"data",l);break}case"src":case"href":if(l===""&&(a!=="a"||t!=="href")){e.removeAttribute(t);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(t);break}l=gn(l),e.setAttribute(t,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof o=="function"&&(t==="formAction"?(a!=="input"&&Q(e,a,"name",u.name,u,null),Q(e,a,"formEncType",u.formEncType,u,null),Q(e,a,"formMethod",u.formMethod,u,null),Q(e,a,"formTarget",u.formTarget,u,null)):(Q(e,a,"encType",u.encType,u,null),Q(e,a,"method",u.method,u,null),Q(e,a,"target",u.target,u,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(t);break}l=gn(l),e.setAttribute(t,l);break;case"onClick":l!=null&&(e.onclick=Ja);return;case"onScroll":l!=null&&_("scroll",e);return;case"onScrollEnd":l!=null&&_("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(C(61));if(t=l.__html,t!=null){if(u.children!=null)throw Error(C(60));o?.__html!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}t=gn(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,l):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":l===!0?e.setAttribute(t,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,l):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(t,l):e.removeAttribute(t);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(t):e.setAttribute(t,l);break;case"popover":_("beforetoggle",e),_("toggle",e),hn(e,"popover",l);break;case"xlinkActuate":st(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":st(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":st(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":st(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":st(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":st(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":st(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":st(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":st(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":hn(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=YS.get(t)||t,hn(e,t,l);else return}X=!0}function hf(e,a,t,l,u,o){switch(t){case"style":Eh(e,l,o);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(C(61));if(t=l.__html,t!=null){if(u.children!=null)throw Error(C(60));o?.__html!==t&&(e.innerHTML=t)}}break;case"children":if(typeof l=="string")wu(e,l);else if(typeof l=="number"||typeof l=="bigint")wu(e,""+l);else return;break;case"onScroll":l!=null&&_("scroll",e);return;case"onScrollEnd":l!=null&&_("scrollend",e);return;case"onClick":l!=null&&(e.onclick=Ja);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Th.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(u=t.endsWith("Capture"),o=t.slice(2,u?t.length-7:void 0),a=e[aa]||null,a=a!=null?a[t]:null,typeof a=="function"&&e.removeEventListener(o,a,u),typeof l=="function")){typeof a!="function"&&a!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(o,l,u);break e}X=!0,t in e?e[t]=l:l===!0?e.setAttribute(t,""):hn(e,t,l)}return}X=!0}function Oe(e,a,t){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":_("error",e),_("load",e);var l=!1,u=!1,o;for(o in t)if(t.hasOwnProperty(o)){var r=t[o];if(r!=null)switch(o){case"src":l=!0;break;case"srcSet":u=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(C(137,a));default:Q(e,a,o,r,t,null)}}u&&Q(e,a,"srcSet",t.srcSet,t,null),l&&Q(e,a,"src",t.src,t,null);return;case"input":_("invalid",e);var n=o=r=u=null,i=null,s=null;for(l in t)if(t.hasOwnProperty(l)){var p=t[l];if(p!=null)switch(l){case"name":u=p;break;case"type":r=p;break;case"checked":i=p;break;case"defaultChecked":s=p;break;case"value":o=p;break;case"defaultValue":n=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(C(137,a));break;default:Q(e,a,l,p,t,null)}}Mh(e,o,n,i,s,r,u,!1);return;case"select":_("invalid",e),l=r=o=null;for(u in t)if(t.hasOwnProperty(u)&&(n=t[u],n!=null))switch(u){case"value":o=n;break;case"defaultValue":r=n;break;case"multiple":l=n;default:Q(e,a,u,n,t,null)}a=o,t=r,e.multiple=!!l,a!=null?mu(e,!!l,a,!1):t!=null&&mu(e,!!l,t,!0);return;case"textarea":_("invalid",e),o=u=l=null;for(r in t)if(t.hasOwnProperty(r)&&(n=t[r],n!=null))switch(r){case"value":l=n;break;case"defaultValue":u=n;break;case"children":o=n;break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(C(91));break;default:Q(e,a,r,n,t,null)}Bh(e,l,u,o);return;case"option":for(i in t)t.hasOwnProperty(i)&&(l=t[i],l!=null)&&(i==="selected"?e.selected=l&&typeof l!="function"&&typeof l!="symbol":Q(e,a,i,l,t,null));return;case"dialog":_("beforetoggle",e),_("toggle",e),_("cancel",e),_("close",e);break;case"iframe":case"object":_("load",e);break;case"video":case"audio":for(l=0;l<Ko.length;l++)_(Ko[l],e);break;case"image":_("error",e),_("load",e);break;case"details":_("toggle",e);break;case"embed":case"source":case"link":_("error",e),_("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(s in t)if(t.hasOwnProperty(s)&&(l=t[s],l!=null))switch(s){case"children":case"dangerouslySetInnerHTML":throw Error(C(137,a));default:Q(e,a,s,l,t,null)}return;default:if(Bf(a)){for(p in t)t.hasOwnProperty(p)&&(l=t[p],l!==void 0&&hf(e,a,p,l,t,void 0));return}}for(n in t)t.hasOwnProperty(n)&&(l=t[n],l!=null&&Q(e,a,n,l,t,null))}var Ty={};function Ay(e,a,t,l){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var u=null,o=null,r=null,n=null,i=null,s=null,p=null;for(c in t){var g=t[c];if(t.hasOwnProperty(c)&&g!=null)switch(c){case"checked":break;case"value":break;case"defaultValue":i=g;default:l.hasOwnProperty(c)||Q(e,a,c,null,l,g)}}for(var d in l){var c=l[d];if(g=t[d],l.hasOwnProperty(d)&&(c!=null||g!=null))switch(d){case"type":c!==g&&(X=!0),o=c;break;case"name":c!==g&&(X=!0),u=c;break;case"checked":c!==g&&(X=!0),s=c;break;case"defaultChecked":c!==g&&(X=!0),p=c;break;case"value":c!==g&&(X=!0),r=c;break;case"defaultValue":c!==g&&(X=!0),n=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(C(137,a));break;default:c!==g&&Q(e,a,d,c,l,g)}}Ts(e,r,n,i,s,p,o,u);return;case"select":c=r=n=d=null;for(o in t)if(i=t[o],t.hasOwnProperty(o)&&i!=null)switch(o){case"value":break;case"multiple":c=i;default:l.hasOwnProperty(o)||Q(e,a,o,null,l,i)}for(u in l)if(o=l[u],i=t[u],l.hasOwnProperty(u)&&(o!=null||i!=null))switch(u){case"value":o!==i&&(X=!0),d=o;break;case"defaultValue":o!==i&&(X=!0),n=o;break;case"multiple":o!==i&&(X=!0),r=o;default:o!==i&&Q(e,a,u,o,l,i)}a=n,t=r,l=c,d!=null?mu(e,!!t,d,!1):!!l!=!!t&&(a!=null?mu(e,!!t,a,!0):mu(e,!!t,t?[]:"",!1));return;case"textarea":c=d=null;for(n in t)if(u=t[n],t.hasOwnProperty(n)&&u!=null&&!l.hasOwnProperty(n))switch(n){case"value":break;case"children":break;default:Q(e,a,n,null,l,u)}for(r in l)if(u=l[r],o=t[r],l.hasOwnProperty(r)&&(u!=null||o!=null))switch(r){case"value":u!==o&&(X=!0),d=u;break;case"defaultValue":u!==o&&(X=!0),c=u;break;case"children":break;case"dangerouslySetInnerHTML":if(u!=null)throw Error(C(91));break;default:u!==o&&Q(e,a,r,u,l,o)}Dh(e,d,c);return;case"option":for(var S in t)d=t[S],t.hasOwnProperty(S)&&d!=null&&!l.hasOwnProperty(S)&&(S==="selected"?e.selected=!1:Q(e,a,S,null,l,d));for(i in l)d=l[i],c=t[i],l.hasOwnProperty(i)&&d!==c&&(d!=null||c!=null)&&(i==="selected"?(d!==c&&(X=!0),e.selected=d&&typeof d!="function"&&typeof d!="symbol"):Q(e,a,i,d,l,c));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var b in t)d=t[b],t.hasOwnProperty(b)&&d!=null&&!l.hasOwnProperty(b)&&Q(e,a,b,null,l,d);for(s in l)if(d=l[s],c=t[s],l.hasOwnProperty(s)&&d!==c&&(d!=null||c!=null))switch(s){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(C(137,a));break;default:Q(e,a,s,d,l,c)}return;default:if(Bf(a)){for(var D in t)d=t[D],t.hasOwnProperty(D)&&d!==void 0&&!l.hasOwnProperty(D)&&hf(e,a,D,void 0,l,d);for(p in l)d=l[p],c=t[p],!l.hasOwnProperty(p)||d===c||d===void 0&&c===void 0||hf(e,a,p,d,l,c);return}}for(var m in t)d=t[m],t.hasOwnProperty(m)&&d!=null&&!l.hasOwnProperty(m)&&Q(e,a,m,null,l,d);for(g in l)d=l[g],c=t[g],!l.hasOwnProperty(g)||d===c||d==null&&c==null||Q(e,a,g,d,l,c)}function Nm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function ky(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,t=performance.getEntriesByType("resource"),l=0;l<t.length;l++){var u=t[l],o=u.transferSize,r=u.initiatorType,n=u.duration;if(o&&n&&Nm(r)){for(r=0,n=u.responseEnd,l+=1;l<t.length;l++){var i=t[l],s=i.startTime;if(s>n)break;var p=i.transferSize,g=i.initiatorType;p&&Nm(g)&&(i=i.responseEnd,r+=p*(i<n?1:(n-s)/(i-s)))}if(--l,a+=8*(o+r)/(u.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var gf=null,Lf=null;function Wo(e){return e.nodeType===9?e:e.ownerDocument}function Hm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function qL(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function UL(e,a,t,l){return t=Wo(t).createElement(e),t[De]=l,t[aa]=a,Oe(t,e,a),Ae(t),t}function xf(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var fs=null;function My(){var e=window.event;return e&&e.type==="popstate"?e===fs?!1:(fs=e,!0):(fs=null,!1)}var Lc=typeof setTimeout=="function"?setTimeout:void 0,Dy=typeof clearTimeout=="function"?clearTimeout:void 0,Pm=typeof Promise=="function"?Promise:void 0,_m=typeof requestAnimationFrame=="function"?requestAnimationFrame:Lc,By=typeof queueMicrotask=="function"?queueMicrotask:typeof Pm<"u"?function(e){return Pm.resolve(null).then(e).catch(Ey)}:Lc;function Ey(e){setTimeout(function(){throw e})}function ul(e){return e==="head"}function Fm(e,a){var t=a,l=0;do{var u=t.nextSibling;if(e.removeChild(t),u&&u.nodeType===8)if(t=u.data,t==="/$"||t==="/&"){if(l===0){e.removeChild(u),zu(a);return}l--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")l++;else if(t==="html")ps(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,ps(t);for(var o=t.firstChild;o;){var r=o.nextSibling,n=o.nodeName;o[rr]||n==="SCRIPT"||n==="STYLE"||n==="LINK"&&o.rel.toLowerCase()==="stylesheet"||t.removeChild(o),o=r}}else t==="body"&&ps(e.ownerDocument.body);t=u}while(t);zu(a)}function Gm(e,a){var t=e;e=0;do{var l=t.nextSibling;if(t.nodeType===1?a?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(a?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=l}while(t)}function NL(e,a,t){if(a=CSS.escape(a)!==a?"r-"+btoa(a).replace(/=/g,""):a,e.style.viewTransitionName=a,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(a=e.getClientRects(),a.length===1)var l=1;else for(var u=l=0;u<a.length;u++){var o=a[u];0<o.width&&0<o.height&&l++}l===1&&(e=e.style,e.display=a.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function HL(e,a){e=e.style,a=a.style;var t=a!=null?a.hasOwnProperty("viewTransitionName")?a.viewTransitionName:a.hasOwnProperty("view-transition-name")?a["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=a!=null?a.hasOwnProperty("viewTransitionClass")?a.viewTransitionClass:a.hasOwnProperty("view-transition-class")?a["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(a==null?e.display=e.margin="":(t=a.display,e.display=t==null||typeof t=="boolean"?"":t,t=a.margin,t!=null?e.margin=t:(t=a.hasOwnProperty("marginTop")?a.marginTop:a["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,a=a.hasOwnProperty("marginBottom")?a.marginBottom:a["margin-bottom"],e.marginBottom=a==null||typeof a=="boolean"?"":a)))}function PL(e,a,t){return t=t.ownerDocument.defaultView,{rect:e,abs:a.position==="absolute"||a.position==="fixed",clip:a.clipPath!=="none"||a.overflow!=="visible"||a.filter!=="none"||a.mask!=="none"||a.mask!=="none"||a.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function Sf(e){var a=e.getBoundingClientRect(),t=getComputedStyle(e);return PL(a,t,e)}function Ry(e){var a=e.getBoundingClientRect();a=new DOMRect(a.x+2e4,a.y+2e4,a.width,a.height);var t=getComputedStyle(e);return PL(a,t,e)}function Oy(e){return e.documentElement.clientHeight}function zy(e){this.addEventListener("load",e),this.addEventListener("error",e)}function qy(e,a,t,l,u,o,r,n,i){var s=a.nodeType===9?a:a.ownerDocument;try{var p=s.startViewTransition({update:function(){var d=s.defaultView,c=d.navigation&&d.navigation.transition,S=s.fonts.status;l();var b=[];if(S==="loaded"&&(Oy(s),s.fonts.status==="loading"&&b.push(s.fonts.ready)),S=b.length,e!==null)for(var D=e.suspenseyImages,m=0,f=0;f<D.length;f++){var h=D[f];if(!h.complete){var L=h.getBoundingClientRect();if(0<L.bottom&&0<L.right&&L.top<d.innerHeight&&L.left<d.innerWidth){if(m+=JL(h),m>Bn){b.length=S;break}h=new Promise(zy.bind(h)),b.push(h)}}}if(0<b.length)return d=Promise.race([Promise.all(b),new Promise(function(v){return setTimeout(v,500)})]).then(u,u),(c?Promise.allSettled([c.finished,d]):d).then(o,o);if(u(),c)return c.finished.then(o,o);o()},types:t});s.__reactViewTransition=p;var g=[];return p.ready.then(function(){for(var d=s.documentElement.getAnimations({subtree:!0}),c=0;c<d.length;c++){var S=d[c],b=S.effect,D=b.pseudoElement;if(D!=null&&D.startsWith("::view-transition")){g.push(S),S=b.getKeyframes();for(var m=D=void 0,f=!0,h=0;h<S.length;h++){var L=S[h],v=L.width;if(D===void 0)D=v;else if(D!==v){f=!1;break}if(v=L.height,m===void 0)m=v;else if(m!==v){f=!1;break}delete L.width,delete L.height,L.transform==="none"&&delete L.transform}f&&D!==void 0&&m!==void 0&&(b.setKeyframes(S),f=getComputedStyle(b.target,b.pseudoElement),f.width!==D||f.height!==m)&&(f=S[0],f.width=D,f.height=m,f=S[S.length-1],f.width=D,f.height=m,b.setKeyframes(S))}}r()},function(d){s.__reactViewTransition===p&&(s.__reactViewTransition=null);try{typeof d=="object"&&d!==null&&d.name==="InvalidStateError"&&(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null),d!==null&&i(d)}finally{l(),u(),r()}}),p.finished.finally(function(){for(var d=0;d<g.length;d++)g[d].cancel();s.__reactViewTransition===p&&(s.__reactViewTransition=null),n()}),p}catch{return l(),u(),r(),null}}function gl(e,a){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+a+")"}gl.prototype.animate=function(e,a){return a=typeof a=="number"?{duration:a}:ae({},a),a.pseudoElement=this._selector,this._scope.animate(e,a)};gl.prototype.getAnimations=function(){for(var e=this._scope,a=this._selector,t=e.getAnimations({subtree:!0}),l=[],u=0;u<t.length;u++){var o=t[u].effect;o!==null&&o.target===e&&o.pseudoElement===a&&l.push(t[u])}return l};gl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function _L(e){return{name:e,group:new gl("group",e),imagePair:new gl("image-pair",e),old:new gl("old",e),new:new gl("new",e)}}function ha(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}ha.prototype.addEventListener=function(e,a,t){var l=null,u=null;if(!(t!=null&&typeof t!="boolean"&&(l=t.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var o=this._eventListeners;if(FL(o,e,a,t)===-1){var r=this,n=a;t!=null&&typeof t!="boolean"&&t.once===!0&&(n=function(i){r.removeEventListener(e,a,t),typeof a=="function"?a.call(this,i):a.handleEvent(i)}),l!==null&&(u=r.removeEventListener.bind(r,e,a,t),l.addEventListener("abort",u,{once:!0}),u=l.removeEventListener.bind(l,"abort",u)),l=Bu(t),o.push({type:e,listener:a,optionsOrUseCapture:t,attachedListener:n,cleanup:u}),ea(this._fragmentFiber.child,!1,Uy,e,n,l)}this._eventListeners=o}};function Uy(e,a,t,l){return ve(e).addEventListener(a,t,l),!1}ha.prototype.removeEventListener=function(e,a,t){var l=this._eventListeners;if(l!==null&&(a=FL(l,e,a,t),a!==-1)){var u=l[a];t=u.attachedListener;var o=u.cleanup;u=Bu(u.optionsOrUseCapture),ea(this._fragmentFiber.child,!1,Ny,e,t,u),l.splice(a,1),o!==null&&o()}};function Ny(e,a,t,l){return ve(e).removeEventListener(a,t,l),!1}function Bu(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Vm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function FL(e,a,t,l){if(e.length===0)return-1;l=Vm(l);for(var u=0;u<e.length;u++){var o=e[u];if(o.type===a&&o.listener===t&&Vm(o.optionsOrUseCapture)===l)return u}return-1}ha.prototype.dispatchEvent=function(e){var a=Dl(this._fragmentFiber);if(a===null)return!0;a=ve(a);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var l=a.nodeType===9?a.createComment(""):document.createTextNode("");if(t)for(var u=0;u<t.length;u++){var o=t[u];l.addEventListener(o.type,o.attachedListener,Bu(o.optionsOrUseCapture))}if(a.appendChild(l),e=l.dispatchEvent(e),t)for(u=0;u<t.length;u++)o=t[u],l.removeEventListener(o.type,o.attachedListener,Bu(o.optionsOrUseCapture));return a.removeChild(l),e}return a.dispatchEvent(e)};ha.prototype.focus=function(e){ea(this._fragmentFiber.child,!0,GL,e,void 0,void 0)};function GL(e,a){return e.tag===6?!1:(e=ve(e),Qy(e,a))}ha.prototype.focusLast=function(e){var a=[];ea(this._fragmentFiber.child,!0,xc,a,void 0,void 0);for(var t=a.length-1;0<=t&&!GL(a[t],e);t--);};function xc(e,a){return a.push(e),!1}ha.prototype.blur=function(){var e=Dl(this._fragmentFiber);e!==null&&(e=ve(e),e=Wo(e).activeElement,e!==null&&ea(this._fragmentFiber.child,!1,Hy,e,void 0,void 0))};function Hy(e,a){return e.tag===6?!1:(e=ve(e),e===a||e.contains(a)?(a.blur(),!0):!1)}ha.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),ea(this._fragmentFiber.child,!1,Py,e,void 0,void 0)};function Py(e,a){return e.tag===6||(e=ve(e),a.observe(e)),!1}ha.prototype.unobserveUsing=function(e){var a=this._observers;if(a!==null&&a.has(e)){a.delete(e),ea(this._fragmentFiber.child,!1,_y,e,void 0,void 0);for(var t=a=0;t<za.length;t++){var l=za[t];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):za[a++]=l}za.length=a}};function _y(e,a){return e.tag===6||(e=ve(e),a.unobserve(e)),!1}var za=[],cs=!1;function Fy(e,a,t){za.push({fragmentInstance:e,observer:a,instance:t}),cs||(cs=!0,Wy(function(){cs=!1;var l=za;za=[];for(var u=0;u<l.length;u++){var o=l[u];o.observer.unobserve(o.instance)}}))}ha.prototype.getClientRects=function(){var e=[];return ea(this._fragmentFiber.child,!1,Gy,e,void 0,void 0),e};function Gy(e,a){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),a.push.apply(a,t.getClientRects())}else e=ve(e),a.push.apply(a,e.getClientRects());return!1}ha.prototype.getRootNode=function(e){var a=Dl(this._fragmentFiber);return a===null?this:ve(a).getRootNode(e)};ha.prototype.compareDocumentPosition=function(e){var a=Dl(this._fragmentFiber);if(a===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];ea(this._fragmentFiber.child,!1,xc,t,void 0,void 0);var l=ve(a);if(t.length===0){if(t=l,Ip(this._fragmentFiber)){e:{for(a=this._fragmentFiber.return;a!==null;){if(a.tag===4){a=a.stateNode.containerInfo;break e}if(a.tag===3||a.tag===5||a.tag===27)break;a=a.return}a=null}a!=null&&(t=a)}a=this._fragmentFiber;var u=l=t.compareDocumentPosition(e);return t===e?u=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=fh(a)[1],t===null?u=Node.DOCUMENT_POSITION_PRECEDING:(e=ve(t).compareDocumentPosition(e),u=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),u|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}a=ve(t[0]),u=ve(t[t.length-1]);var o=Ip(this._fragmentFiber)?a.parentElement:l;if(o==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=o.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY,o=o.compareDocumentPosition(u)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=a.compareDocumentPosition(e),n=u.compareDocumentPosition(e),i=r&Node.DOCUMENT_POSITION_CONTAINED_BY||n&Node.DOCUMENT_POSITION_CONTAINED_BY;return n=l&&o&&r&Node.DOCUMENT_POSITION_FOLLOWING&&n&Node.DOCUMENT_POSITION_PRECEDING,a=l&&a===e||o&&u===e||i||n?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&a===e||!o&&u===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,a&Node.DOCUMENT_POSITION_DISCONNECTED||a&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Vy(a,this._fragmentFiber,t[0],t[t.length-1],e)?a:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Vy(e,a,t,l,u){var o=hl(u);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!o)e:{for(;o!==null;){if(o.tag===7&&(o===a||o.alternate===a)){t=!0;break e}o=o.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(o===null)return o=u.ownerDocument,u===o||u===o.documentElement||u===o.body;e:{for(o=a,a=Dl(a);o!==null;){if(!(o.tag!==5&&o.tag!==3&&o.tag!==27||o!==a&&o.alternate!==a)){o=!0;break e}o=o.return}o=!1}return o}return e&Node.DOCUMENT_POSITION_PRECEDING?((a=!!o)&&!(a=o===t)&&(a=hs(t,o,bp),a===null?a=!1:(ea(a,!0,CS,o,t),o=au,au=null,a=o!==null)),a):e&Node.DOCUMENT_POSITION_FOLLOWING?((a=!!o)&&!(a=o===l)&&(a=hs(l,o,bp),a===null?a=!1:(ea(a,!0,yS,o,l),o=au,ms=au=null,a=o!==null)),a):!1}function Xm(e,a){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,a?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}ha.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(C(566));var a=[];ea(this._fragmentFiber.child,!1,xc,a,void 0,void 0);var t=e!==!1;if(a.length===0){var l=fh(this._fragmentFiber);if(l=t?l[1]||l[0]||Dl(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=ve(l),Xm(e,t);return}if(l=ve(l),l.nodeType!==9){if(l.nodeType===11){t="host"in l?l.host:null,t!==null&&t.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=t?a.length-1:0;l!==(t?-1:a.length);){var u=a[l];u.tag===6?(u=ve(u),Xm(u,t)):ve(u).scrollIntoView(e),l+=t?-1:1}};function Xy(e,a){return e=ve(e),VL(e,a),!1}function VL(e,a){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(a)}function XL(e,a){var t=a._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var u=t[l];e.addEventListener(u.type,u.attachedListener,Bu(u.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(o){for(var r=0,n=0;n<za.length;n++){var i=za[n];(i.fragmentInstance!==a||i.observer!==o||i.instance!==e)&&(za[r++]=i)}za.length=r,o.observe(e)}),VL(e,a))}function Yy(e,a){var t=a._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var u=t[l];e.removeEventListener(u.type,u.attachedListener,Bu(u.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(o){typeof o.rootMargin=="string"?Fy(a,o,e):o.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(a))}function Cf(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var t=a;switch(a=a.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":Cf(t),si(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function jy(e,a,t,l){for(;e.nodeType===1;){var u=t;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[rr])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(o=e.getAttribute("rel"),o==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(o!==u.rel||e.getAttribute("href")!==(u.href==null||u.href===""?null:u.href)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin)||e.getAttribute("title")!==(u.title==null?null:u.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(o=e.getAttribute("src"),(o!==(u.src==null?null:u.src)||e.getAttribute("type")!==(u.type==null?null:u.type)||e.getAttribute("crossorigin")!==(u.crossOrigin==null?null:u.crossOrigin))&&o&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var o=u.name==null?null:""+u.name;if(u.type==="hidden"&&e.getAttribute("name")===o)return e}else return e;if(e=wa(e.nextSibling),e===null)break}return null}function Zy(e,a,t){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=wa(e.nextSibling),e===null))return null;return e}function YL(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=wa(e.nextSibling),e===null))return null;return e}function yf(e){return e.data==="$?"||e.data==="$~"}function Sc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function Ky(e,a){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||t.readyState!=="loading")a();else{var l=function(){a(),t.removeEventListener("DOMContentLoaded",l)};t.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function wa(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var vf=null;function Ym(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(a===0)return wa(e.nextSibling);a--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||a++}e=e.nextSibling}return null}function jm(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(a===0)return e;a--}else t!=="/$"&&t!=="/&"||a++}e=e.previousSibling}return null}function Qy(e,a){function t(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,a)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return l}function Wy(e){_m(function(){_m(function(a){return e(a)})})}function jL(e,a,t){switch(a=Wo(t),e){case"html":if(e=a.documentElement,!e)throw Error(C(452));return e;case"head":if(e=a.head,!e)throw Error(C(453));return e;case"body":if(e=a.body,!e)throw Error(C(454));return e;default:throw Error(C(451))}}function ZL(e,a,t){for(var l in t){var u=t[l];t.hasOwnProperty(l)&&u!=null&&Q(e,a,l,null,Ty,u)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===Ja&&(e.onclick=null),si(e)}function ps(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);si(e)}var Ta=new Map,Zm=new Set;function Jo(e){if(typeof e.getRootNode=="function"){var a=e.getRootNode();if(a.nodeType===9||a.nodeType===11)return a}return e.nodeType===9?e:e.ownerDocument}var bt=j.d;j.d={f:Jy,r:$y,D:ev,C:av,L:tv,m:lv,X:ov,S:uv,M:rv};function Jy(){var e=bt.f(),a=bi();return e||a}function $y(e){var a=Uu(e);a!==null&&a.tag===5&&a.type==="form"?Eg(a):bt.r(e)}var _u=typeof document>"u"?null:document;function KL(e,a,t){var l=_u;if(l&&typeof a=="string"&&a){var u=va(a);u='link[rel="'+e+'"][href="'+u+'"]',typeof t=="string"&&(u+='[crossorigin="'+t+'"]'),Zm.has(u)||(Zm.add(u),e={rel:e,crossOrigin:t,href:a},l.querySelector(u)===null&&(a=l.createElement("link"),Oe(a,"link",e),Ae(a),l.head.appendChild(a)))}}function ev(e){bt.D(e),KL("dns-prefetch",e,null)}function av(e,a){bt.C(e,a),KL("preconnect",e,a)}function tv(e,a,t){bt.L(e,a,t);var l=_u;if(l&&e&&a){var u='link[rel="preload"][as="'+va(a)+'"]';a==="image"&&t&&t.imageSrcSet?(u+='[imagesrcset="'+va(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(u+='[imagesizes="'+va(t.imageSizes)+'"]')):u+='[href="'+va(e)+'"]';var o=u;switch(a){case"style":o=Eu(e);break;case"script":o=Fu(e)}if(!(Ta.has(o)||(e=ae({rel:"preload",href:a==="image"&&t&&t.imageSrcSet?void 0:e,as:a},t),Ta.set(o,e),l.querySelector(u)!==null||a==="style"&&l.querySelector(cr(o))||a==="script"&&l.querySelector(pr(o))))){var r=l.createElement("link");Oe(r,"link",e),a==="style"&&(r[Nn]=!0,r.onload=r.onerror=function(){bh(r)}),Ae(r),l.head.appendChild(r)}}}function lv(e,a){bt.m(e,a);var t=_u;if(t&&e){var l=a&&typeof a.as=="string"?a.as:"script",u='link[rel="modulepreload"][as="'+va(l)+'"][href="'+va(e)+'"]',o=u;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":o=Fu(e)}if(!Ta.has(o)&&(e=ae({rel:"modulepreload",href:e},a),Ta.set(o,e),t.querySelector(u)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(pr(o)))return}l=t.createElement("link"),Oe(l,"link",e),Ae(l),t.head.appendChild(l)}}}function uv(e,a,t){bt.S(e,a,t);var l=_u;if(l&&e){var u=pu(l).hoistableStyles,o=Eu(e);a=a||"default";var r=u.get(o);if(!r){var n={loading:0,preload:null};if(r=l.querySelector(cr(o)))n.loading=5;else{e=ae({rel:"stylesheet",href:e,"data-precedence":a},t),(t=Ta.get(o))&&Cc(e,t);var i=r=l.createElement("link");Ae(i),Oe(i,"link",e),i._p=new Promise(function(s,p){i.onload=s,i.onerror=p}),i.addEventListener("load",function(){n.loading|=1}),i.addEventListener("error",function(){n.loading|=2}),n.loading|=4,Mn(r,a,l)}r={type:"stylesheet",instance:r,count:1,state:n},u.set(o,r)}}}function ov(e,a){bt.X(e,a);var t=_u;if(t&&e){var l=pu(t).hoistableScripts,u=Fu(e),o=l.get(u);o||(o=t.querySelector(pr(u)),o||(e=ae({src:e,async:!0},a),(a=Ta.get(u))&&yc(e,a),o=t.createElement("script"),Ae(o),Oe(o,"link",e),t.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},l.set(u,o))}}function rv(e,a){bt.M(e,a);var t=_u;if(t&&e){var l=pu(t).hoistableScripts,u=Fu(e),o=l.get(u);o||(o=t.querySelector(pr(u)),o||(e=ae({src:e,async:!0,type:"module"},a),(a=Ta.get(u))&&yc(e,a),o=t.createElement("script"),Ae(o),Oe(o,"link",e),t.head.appendChild(o)),o={type:"script",instance:o,count:1,state:null},l.set(u,o))}}function Km(e,a,t,l){var u=(u=Ft.current)?Jo(u):null;if(!u)throw Error(C(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=Eu(t.href),a=pu(u).hoistableStyles,l=a.get(t),l||(l={type:"style",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=Eu(t.href);var o=pu(u).hoistableStyles,r=o.get(e);if(r||(u=u.ownerDocument||u,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},o.set(e,r),(o=u.querySelector(cr(e)))?o._p||(r.instance=o,r.state.loading=5):(o=Ta.get(e),o||(o={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Ta.set(e,o)),nv(u,e,o,r.state))),a&&l===null)throw Error(C(528,""));return r}if(a&&l!==null)throw Error(C(529,""));return null;case"script":return a=t.async,t=t.src,typeof t=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(t=Fu(t),a=pu(u).hoistableScripts,l=a.get(t),l||(l={type:"script",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(C(444,e))}}function Eu(e){return'href="'+va(e)+'"'}function cr(e){return'link[rel="stylesheet"]['+e+"]"}function QL(e){return ae({},e,{"data-precedence":e.precedence,precedence:null})}function nv(e,a,t,l){if(a=e.querySelector('link[rel="preload"][as="style"]['+a+"]")){if(a[Nn]!==!0){l.loading=1;return}}else a=e.createElement("link"),a[Nn]=!0,a.onload=a.onerror=bh.bind(null,a),Oe(a,"link",t),Ae(a),e.head.appendChild(a);l.preload=a,a.addEventListener("load",function(){return l.loading|=1}),a.addEventListener("error",function(){return l.loading|=2})}function Fu(e){return'[src="'+va(e)+'"]'}function pr(e){return"script[async]"+e}function Qm(e,a,t){if(a.count++,a.instance===null)switch(a.type){case"style":var l=e.querySelector('style[data-href~="'+va(t.href)+'"]');if(l)return a.instance=l,Ae(l),l;var u=ae({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),Ae(l),Oe(l,"style",u),Mn(l,t.precedence,e),a.instance=l;case"stylesheet":u=Eu(t.href);var o=e.querySelector(cr(u));if(o)return a.state.loading|=4,a.instance=o,Ae(o),o;l=QL(t),(u=Ta.get(u))&&Cc(l,u),o=(e.ownerDocument||e).createElement("link"),Ae(o);var r=o;return r._p=new Promise(function(n,i){r.onload=n,r.onerror=i}),Oe(o,"link",l),a.state.loading|=4,Mn(o,t.precedence,e),a.instance=o;case"script":return o=Fu(t.src),(u=e.querySelector(pr(o)))?(a.instance=u,Ae(u),u):(l=t,(u=Ta.get(o))&&(l=ae({},t),yc(l,u)),e=e.ownerDocument||e,u=e.createElement("script"),Ae(u),Oe(u,"link",l),e.head.appendChild(u),a.instance=u);case"void":return null;default:throw Error(C(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(l=a.instance,a.state.loading|=4,Mn(l,t.precedence,e));return a.instance}function Mn(e,a,t){for(var l=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),u=l.length?l[l.length-1]:null,o=u,r=0;r<l.length;r++){var n=l[r];if(n.dataset.precedence===a)o=n;else if(o!==u)break}o?o.parentNode.insertBefore(e,o.nextSibling):(a=t.nodeType===9?t.head:t,a.insertBefore(e,a.firstChild))}function Cc(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function yc(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var Dn=null;function Wm(e,a,t){if(Dn===null){var l=new Map,u=Dn=new Map;u.set(t,l)}else u=Dn,l=u.get(t),l||(l=new Map,u.set(t,l));if(l.has(e))return l;for(l.set(e,null),t=t.getElementsByTagName(e),u=0;u<t.length;u++){var o=t[u];if(!(o[rr]||o[De]||e==="link"&&o.getAttribute("rel")==="stylesheet")&&o.namespaceURI!=="http://www.w3.org/2000/svg"){var r=o.getAttribute(a)||"";r=e+r;var n=l.get(r);n?n.push(o):l.set(r,[o])}}return l}function If(e,a,t){e=e.ownerDocument||e,e.head.insertBefore(t,a==="title"?e.querySelector("head > title"):null)}function iv(e,a,t){if(t===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;return a.rel==="stylesheet"?(e=a.disabled,typeof a.precedence=="string"&&e==null):!0;case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function Jm(e,a){return e==="img"&&a.src!=null&&a.src!==""&&a.onLoad==null&&a.loading!=="lazy"}function WL(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function JL(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function $m(e,a){typeof a.decode=="function"&&(e.imgCount++,a.complete||(e.imgBytes+=JL(a),e.suspenseyImages.push(a)),e=fv.bind(e),a.decode().then(e,e))}function dv(e,a,t,l){if(t.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var u=Eu(l.href),o=a.querySelector(cr(u));if(o){a=o._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=$o.bind(e),a.then(e,e)),t.state.loading|=4,t.instance=o,Ae(o);return}o=a.ownerDocument||a,l=QL(l),(u=Ta.get(u))&&Cc(l,u),o=o.createElement("link"),Ae(o);var r=o;r._p=new Promise(function(n,i){r.onload=n,r.onerror=i}),Oe(o,"link",l),t.instance=o}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,a),(a=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=$o.bind(e),a.addEventListener("load",t),a.addEventListener("error",t))}}var Bn=0;function sv(e,a){return e.stylesheets&&e.count===0&&En(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var l=setTimeout(function(){if(e.stylesheets&&En(e,e.stylesheets),e.unsuspend){var o=e.unsuspend;e.unsuspend=null,o()}},6e4+a);0<e.imgBytes&&Bn===0&&(Bn=62500*ky());var u=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&En(e,e.stylesheets),e.unsuspend)){var o=e.unsuspend;e.unsuspend=null,o()}},(e.imgBytes>Bn?50:800)+a);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(u)}}:null}function $L(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)En(e,e.stylesheets);else if(e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}}}function $o(){this.count--,$L(this)}function fv(){this.imgCount--,$L(this)}var ni=null;function En(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ni=new Map,a.forEach(cv,e),ni=null,$o.call(e))}function cv(e,a){if(!(a.state.loading&4)){var t=ni.get(e);if(t)var l=t.get(null);else{t=new Map,ni.set(e,t);for(var u=e.querySelectorAll("link[data-precedence],style[data-precedence]"),o=0;o<u.length;o++){var r=u[o];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(t.set(r.dataset.precedence,r),l=r)}l&&t.set(null,l)}u=a.instance,r=u.getAttribute("data-precedence"),o=t.get(r)||l,o===l&&t.set(null,u),t.set(r,u),this.count++,l=$o.bind(this),u.addEventListener("load",l),u.addEventListener("error",l),o?o.parentNode.insertBefore(u,o.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(u,e.firstChild)),a.state.loading|=4}}var Ru={$$typeof:Wa,Provider:null,Consumer:null,_currentValue:Ll,_currentValue2:Ll,_threadCount:0};function pv(e,a,t,l,u,o,r,n,i){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=_d(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=_d(0),this.hiddenUpdates=_d(null),this.identifierPrefix=l,this.onUncaughtError=u,this.onCaughtError=o,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=i,this.transitionTypes=null,this.incompleteTransitions=new Map}function ex(e,a,t,l,u,o,r,n,i,s,p,g){return e=new pv(e,a,t,r,i,s,p,g,n),a=1,o===!0&&(a|=24),o=Je(3,null,null,a),e.current=o,o.stateNode=e,a=_f(),a.refCount++,e.pooledCache=a,a.refCount++,o.memoizedState={element:l,isDehydrated:t,cache:a},Vf(o),e}function ax(e){return e?(e=du,e):du}function tx(e,a,t,l,u,o){u=ax(u),l.context===null?l.context=u:l.pendingContext=u,l=Vt(a),l.payload={element:t},o=o===void 0?null:o,o!==null&&(l.callback=o),t=Xt(e,l,a),t!==null&&($e(t,e,a),Bo(t,e,a))}function eh(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<a?t:a}}function vc(e,a){eh(e,a),(e=e.alternate)&&eh(e,a)}function lx(e){if(e.tag===13||e.tag===31){var a=Rl(e,67108864);a!==null&&$e(a,e,67108864),vc(e,67108864)}}function ah(e){if(e.tag===13||e.tag===31){var a=pa();a=Mf(a);var t=Rl(e,a);t!==null&&$e(t,e,a),vc(e,a)}}var Ou=!0;function mv(e,a,t,l){var u=q.T;q.T=null;var o=j.p;try{j.p=2,Ic(e,a,t,l)}finally{j.p=o,q.T=u}}function hv(e,a,t,l){var u=q.T;q.T=null;var o=j.p;try{j.p=8,Ic(e,a,t,l)}finally{j.p=o,q.T=u}}function Ic(e,a,t,l){if(Ou){var u=bf(l);if(u===null)ss(e,a,l,ii,t),th(e,l);else if(Lv(u,e,a,t,l))l.stopPropagation();else if(th(e,l),a&4&&-1<gv.indexOf(e)){for(;u!==null;){var o=Uu(u);if(o!==null)switch(o.tag){case 3:if(o=o.stateNode,o.current.memoizedState.isDehydrated){var r=cl(o.pendingLanes);if(r!==0){var n=o;for(n.pendingLanes|=2,n.entangledLanes|=2;r;){var i=1<<31-ca(r);n.entanglements[1]|=i,r&=~i}ot(o),(Y&6)===0&&(ti=sa()+500,fr(0,!1))}}break;case 31:case 13:n=Rl(o,2),n!==null&&$e(n,o,2),bi(),vc(o,2)}if(o=bf(l),o===null&&ss(e,a,l,ii,t),o===u)break;u=o}u!==null&&l.stopPropagation()}else ss(e,a,l,null,t)}}function bf(e){return e=Ef(e),bc(e)}var ii=null;function bc(e){if(ii=null,e=hl(e),e!==null){var a=tr(e);if(a===null)e=null;else{var t=a.tag;if(t===13){if(e=ih(a),e!==null)return e;e=null}else if(t===31){if(e=dh(a),e!==null)return e;e=null}else if(t===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return ii=e,null}function ux(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(DS()){case hh:return 2;case gh:return 8;case Un:case BS:return 32;case Lh:return 268435456;default:return 32}default:return 32}}var wf=!1,Kt=null,Qt=null,Wt=null,er=new Map,ar=new Map,zt=[],gv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function th(e,a){switch(e){case"focusin":case"focusout":Kt=null;break;case"dragenter":case"dragleave":Qt=null;break;case"mouseover":case"mouseout":Wt=null;break;case"pointerover":case"pointerout":er.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":ar.delete(a.pointerId)}}function Co(e,a,t,l,u,o){return e===null||e.nativeEvent!==o?(e={blockedOn:a,domEventName:t,eventSystemFlags:l,nativeEvent:o,targetContainers:[u]},a!==null&&(a=Uu(a),a!==null&&lx(a)),e):(e.eventSystemFlags|=l,a=e.targetContainers,u!==null&&a.indexOf(u)===-1&&a.push(u),e)}function Lv(e,a,t,l,u){switch(a){case"focusin":return Kt=Co(Kt,e,a,t,l,u),!0;case"dragenter":return Qt=Co(Qt,e,a,t,l,u),!0;case"mouseover":return Wt=Co(Wt,e,a,t,l,u),!0;case"pointerover":var o=u.pointerId;return er.set(o,Co(er.get(o)||null,e,a,t,l,u)),!0;case"gotpointercapture":return o=u.pointerId,ar.set(o,Co(ar.get(o)||null,e,a,t,l,u)),!0}return!1}function ox(e){var a=hl(e.target);if(a!==null){var t=tr(a);if(t!==null){if(a=t.tag,a===13){if(a=ih(t),a!==null){e.blockedOn=a,kp(e.priority,function(){ah(t)});return}}else if(a===31){if(a=dh(t),a!==null){e.blockedOn=a,kp(e.priority,function(){ah(t)});return}}else if(a===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Rn(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var t=bf(e.nativeEvent);if(t===null){t=e.nativeEvent;var l=new t.constructor(t.type,t);As=l,t.target.dispatchEvent(l),As=null}else return a=Uu(t),a!==null&&lx(a),e.blockedOn=t,!1;a.shift()}return!0}function lh(e,a,t){Rn(e)&&t.delete(a)}function xv(){wf=!1,Kt!==null&&Rn(Kt)&&(Kt=null),Qt!==null&&Rn(Qt)&&(Qt=null),Wt!==null&&Rn(Wt)&&(Wt=null),er.forEach(lh),ar.forEach(lh)}function pn(e,a){e.blockedOn===a&&(e.blockedOn=null,wf||(wf=!0,Ie.unstable_scheduleCallback(Ie.unstable_NormalPriority,xv)))}var mn=null;function uh(e){mn!==e&&(mn=e,Ie.unstable_scheduleCallback(Ie.unstable_NormalPriority,function(){mn===e&&(mn=null);for(var a=0;a<e.length;a+=3){var t=e[a],l=e[a+1],u=e[a+2];if(typeof l!="function"){if(bc(l||t)===null)continue;break}var o=Uu(t);o!==null&&(e.splice(a,3),a-=3,Gs(o,{pending:!0,data:u,method:t.method,action:l},l,u))}}))}function zu(e){function a(i){return pn(i,e)}Kt!==null&&pn(Kt,e),Qt!==null&&pn(Qt,e),Wt!==null&&pn(Wt,e),er.forEach(a),ar.forEach(a);for(var t=0;t<zt.length;t++){var l=zt[t];l.blockedOn===e&&(l.blockedOn=null)}for(;0<zt.length&&(t=zt[0],t.blockedOn===null);)ox(t),t.blockedOn===null&&zt.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(l=0;l<t.length;l+=3){var u=t[l],o=t[l+1],r=u[aa]||null;if(typeof o=="function")r||uh(t);else if(r){var n=null;if(o&&o.hasAttribute("formAction")){if(u=o,r=o[aa]||null)n=r.formAction;else if(bc(u)!==null)continue}else n=r.action;typeof n=="function"?t[l+1]=n:(t.splice(l,3),l-=3),uh(t)}}}function rx(){function e(o){o.canIntercept&&o.info==="react-transition"&&o.intercept({handler:function(){return new Promise(function(r){return u=r})},focusReset:"manual",scroll:"manual"})}function a(){u!==null&&(u(),u=null),l||setTimeout(t,20)}function t(){if(!l&&!navigation.transition){var o=navigation.currentEntry;o&&o.url!=null&&navigation.navigate(o.url,{state:o.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,u=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(t,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),u!==null&&(u(),u=null)}}}function wc(e){this._internalRoot=e}Ai.prototype.render=wc.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(C(409));var t=a.current,l=pa();tx(t,l,e,a,null,null)};Ai.prototype.unmount=wc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;tx(e.current,2,null,e,null,null),bi(),a[qu]=null}};function Ai(e){this._internalRoot=e}Ai.prototype.unstable_scheduleHydration=function(e){if(e){var a=Ih();e={blockedOn:null,target:e,priority:a};for(var t=0;t<zt.length&&a!==0&&a<zt[t].priority;t++);zt.splice(t,0,e),t===0&&ox(e)}};var oh=rh.version;if(oh!=="19.3.1")throw Error(C(527,oh,"19.3.1"));j.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(C(188)):(e=Object.keys(e).join(","),Error(C(268,e)));return e=SS(a),e=e!==null?sh(e):null,e=e===null?null:e.stateNode,e};var Sv={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:q,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(yo=__REACT_DEVTOOLS_GLOBAL_HOOK__,!yo.isDisabled&&yo.supportsFiber))try{lr=yo.inject(Sv),fa=yo}catch{}var yo;ki.createRoot=function(e,a){if(!nh(e))throw Error(C(299));var t=!1,l="",u=Pg,o=_g,r=Fg;return a!=null&&(a.unstable_strictMode===!0&&(t=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(u=a.onUncaughtError),a.onCaughtError!==void 0&&(o=a.onCaughtError),a.onRecoverableError!==void 0&&(r=a.onRecoverableError)),a=ex(e,1,!1,null,null,t,l,null,u,o,r,rx),e[qu]=a.current,gc(e),new wc(a)};ki.hydrateRoot=function(e,a,t){if(!nh(e))throw Error(C(299));var l=!1,u="",o=Pg,r=_g,n=Fg,i=null;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(u=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(n=t.onRecoverableError),t.formState!==void 0&&(i=t.formState)),a=ex(e,1,!0,a,t??null,l,u,i,o,r,n,rx),a.context=ax(null),t=a.current,l=pa(),l=Mf(l),u=Vt(l),u.callback=null,Xt(t,u,l),t=l,a.current.lanes=t,or(a,t),ot(a),e[qu]=a.current,gc(e),new Ai(a)};ki.version="19.3.1"});var sx=Va((mI,dx)=>{"use strict";function ix(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(ix)}catch(e){console.error(e)}}ix(),dx.exports=nx()});var p0=Va(Zi=>{"use strict";var Vv=Symbol.for("react.transitional.element"),Xv=Symbol.for("react.fragment");function c0(e,a,t){var l=null;if(t!==void 0&&(l=""+t),a.key!==void 0&&(l=""+a.key),"key"in a){t={};for(var u in a)u!=="key"&&(t[u]=a[u])}else t=a;return a=t.ref,{$$typeof:Vv,type:e,key:l,ref:a!==void 0?a:null,props:t}}Zi.Fragment=Xv;Zi.jsx=c0;Zi.jsxs=c0});var be=Va((Ub,m0)=>{"use strict";m0.exports=p0()});var B0=$(sx(),1);var w=$(Ba(),1);var Mi=$(Ba(),1);var fx=e=>e?.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();function cx(e,a,t=[]){if(a==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:fx(e),size:24,node:a,...t.length>0?{aliases:t}:{}}}var px=e=>{let a="",t=!1;for(let l of e){if(l==="-"||l==="_"||l<=" "){t=a.length>0;continue}a.length===0?a+=l.toLowerCase():a+=t?l.toUpperCase():l,t=!1}return a};var mx=e=>{let a=px(e);return a.charAt(0).toUpperCase()+a.slice(1)};var hr=$(Ba(),1);var mr=(...e)=>e.filter((a,t,l)=>!!a&&a.trim()!==""&&l.indexOf(a)===t).join(" ").trim();var ol={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Tc(e){return e!=null}function hx(e,a={}){let t=a.attributeNames??{},l=d=>t[d]??d,u=e.size??e.width??ol.width,o=e.size??e.height??ol.height,r=e.aliases?.filter(d=>typeof d=="string"&&d.trim()!=="").map(d=>`lucide-${d}`)??[],n=[...e.name?[`lucide-${e.name}`]:[],...r],i=a.className?.split(" ").filter(Boolean)??[],s=a.includeDefaultClasses===!1?mr(...i):mr("lucide",...n,...i),p=a.absoluteStrokeWidth?Number(a.strokeWidth??ol["stroke-width"])*Number(e.size??e.width??ol.width)/Number(a.size??a.width??ol.width):a.strokeWidth??ol["stroke-width"];return["svg",{...Object.entries(ol).reduce((d,[c,S])=>(d[l(c)]=S,d),{}),..."color"in a&&a.color&&{[l("stroke")]:a.color},..."size"in a&&Tc(a.size)&&{[l("width")]:a.size,[l("height")]:a.size},..."width"in a&&Tc(a.width)&&{[l("width")]:a.width},..."height"in a&&Tc(a.height)&&{[l("height")]:a.height},[l("stroke-width")]:p,...s&&{[l("class")]:s},[l("viewBox")]:`0 0 ${u} ${o}`,...a.hasA11yProp===!1?{[l("aria-hidden")]:"true"}:{},..."attributes"in a&&a.attributes},e.node.map(d=>{let[c,S,b]=d,D=a.nonScalingStroke?{[l("vector-effect")]:"non-scaling-stroke",...S}:S;return b?[c,D,b]:[c,D]})]}function gx(e,a={}){return hx(e,{...a,attributeNames:{...a.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var Lx=e=>{for(let a in e)if(a.startsWith("aria-")||a==="role"||a==="title")return!0;return!1};var Gu=$(Ba(),1);var Cv=(0,Gu.createContext)({});var xx=()=>(0,Gu.useContext)(Cv);var Sx=(0,hr.forwardRef)(({color:e,size:a,width:t,height:l,strokeWidth:u,absoluteStrokeWidth:o,nonScalingStroke:r,className:n="",children:i,iconNode:s=[],icon:p={node:s,aliases:[],size:24},...g},d)=>{let{size:c=24,strokeWidth:S=2,absoluteStrokeWidth:b=!1,nonScalingStroke:D=!1,color:m="currentColor",className:f=""}=xx()??{},h=!!i||Lx(g),[L,v,R=[]]=gx(p,{color:e??m,width:t??a??c,height:l??a??c,strokeWidth:u??S,absoluteStrokeWidth:o??b,nonScalingStroke:r??D,className:mr(f,n),hasA11yProp:h,attributes:g});return(0,hr.createElement)(L,{ref:d,...v},[...R.map(([M,B])=>(0,hr.createElement)(M,B)),...Array.isArray(i)?i:[i]])});function E(e,a=[],t=[]){let l=typeof e=="string"?cx(e,a,t):e,u=(0,Mi.forwardRef)(({className:o,...r},n)=>(0,Mi.createElement)(Sx,{ref:n,icon:l,className:o,...r}));return l.name&&(u.displayName=mx(l.name)),u}var Cx={name:"arrow-down",size:24,node:[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]};Cx.node;var gr=E(Cx);var yx={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};yx.node;var rl=E(yx);var vx={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]]};vx.node;var nl=E(vx);var Ix={name:"bookmark-check",size:24,node:[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",key:"oz39mx"}],["path",{d:"m9 10 2 2 4-4",key:"1gnqz4"}]]};Ix.node;var zl=E(Ix);var bx={name:"bookmark",size:24,node:[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",key:"oz39mx"}]]};bx.node;var il=E(bx);var wx={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};wx.node;var Lr=E(wx);var Tx={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};Tx.node;var Vu=E(Tx);var Ax={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};Ax.node;var xr=E(Ax);var kx={name:"circle-check",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],aliases:["check-circle-2"]};kx.node;var dl=E(kx);var Mx={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]};Mx.node;var Na=E(Mx);var Dx={name:"file-up",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M12 12v6",key:"3ahymv"}],["path",{d:"m15 15-3-3-3 3",key:"15xj92"}]]};Dx.node;var Xu=E(Dx);var Bx={name:"headphones",size:24,node:[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",key:"1xhozi"}]]};Bx.node;var Sr=E(Bx);var Ex={name:"highlighter",size:24,node:[["path",{d:"m9 11-6 6v3h9l3-3",key:"1a3l36"}],["path",{d:"m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4",key:"14a9rk"}]]};Ex.node;var Cr=E(Ex);var Rx={name:"languages",size:24,node:[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]]};Rx.node;var wt=E(Rx);var Ox={name:"list",size:24,node:[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]]};Ox.node;var yr=E(Ox);var zx={name:"loader-circle",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],aliases:["loader-2"]};zx.node;var Ha=E(zx);var qx={name:"move-vertical",size:24,node:[["path",{d:"M12 2v20",key:"t6zp3m"}],["path",{d:"m8 18 4 4 4-4",key:"bh5tu3"}],["path",{d:"m8 6 4-4 4 4",key:"ybng9g"}]]};qx.node;var vr=E(qx);var Ux={name:"panel-right-close",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M15 3v18",key:"14nvp0"}],["path",{d:"m8 9 3 3-3 3",key:"12hl5m"}]]};Ux.node;var Ir=E(Ux);var Nx={name:"pause",size:24,node:[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]]};Nx.node;var Yu=E(Nx);var Hx={name:"play",size:24,node:[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]]};Hx.node;var Tt=E(Hx);var Px={name:"refresh-cw",size:24,node:[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]};Px.node;var ju=E(Px);var _x={name:"repeat-2",size:24,node:[["path",{d:"m2 9 3-3 3 3",key:"1ltn5i"}],["path",{d:"M13 18H7a2 2 0 0 1-2-2V6",key:"1r6tfw"}],["path",{d:"m22 15-3 3-3-3",key:"4rnwn2"}],["path",{d:"M11 6h6a2 2 0 0 1 2 2v10",key:"2f72bc"}]]};_x.node;var br=E(_x);var Fx={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]};Fx.node;var Zu=E(Fx);var Gx={name:"settings-2",size:24,node:[["path",{d:"M14 17H5",key:"gfn3mx"}],["path",{d:"M19 7h-9",key:"6i9tg"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]};Gx.node;var wr=E(Gx);var Vx={name:"skip-back",size:24,node:[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z",key:"15892j"}],["path",{d:"M3 20V4",key:"1ptbpl"}]]};Vx.node;var Tr=E(Vx);var Xx={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};Xx.node;var Aa=E(Xx);var Yx={name:"star",size:24,node:[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]};Yx.node;var Ar=E(Yx);var jx={name:"volume-2",size:24,node:[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]};jx.node;var kr=E(jx);var Zx={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};Zx.node;var ql=E(Zx);/* @include shared/tts-settings-norm.js */
/* @include shared/settings-schema.js {"DEFAULTS_VAR":"Ul","NORM_FN":"Ac","SAN_FN":"Mr","CLAMP_FN":"ta","HEX_FN":"Kx","FONT_FN":"Qx"} */
var Di=e=>e.replace(/<[^>]*>/g,"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/>>/g," ").replace(/\s+/g," ").trim();
/* @include shared/caption-sound-annotations.js */
function Br(e){let a=wlFilterCaptionSoundCues(e.filter(l=>Number.isFinite(l.start)&&l.end>l.start&&Di(l.text)).map(l=>({...l,text:Di(l.text)})).sort((l,u)=>l.start-u.start)),t=[];for(let l=0;l<a.length;l++){let u=a[l],o=t.at(-1);if(o&&!u.wlSoundBreakBefore&&o.text===u.text&&u.start<=o.end+.15){o.end=Math.max(o.end,u.end);continue}o&&o.end>u.start&&(o.end=u.start),t.push({...u,id:`${Math.round(u.start*1e3)}-${t.length}`})}return t.filter(l=>l.end>l.start)}/* @include player/native-json3.js {"FN":"vv","REFLOW_FN":"Br"} */function kc(e){if(!e.trim())return[];try{let l=JSON.parse(e);return vv(l)}catch{}if(e.trimStart().startsWith("WEBVTT")||/\d\d:\d\d[.,]\d{3}\s+-->/.test(e))return Mc(e);let a=[],t=/<(text|p)\b([^>]*)>([\s\S]*?)<\/\1>/g;for(let l of e.matchAll(t)){let u=l[2],o=l[1]==="p",r=Number(u.match(o?/\bt="([\d.]+)"/:/\bstart="([\d.]+)"/)?.[1]),n=Number(u.match(o?/\bd="([\d.]+)"/:/\bdur="([\d.]+)"/)?.[1]||(o?2500:2.5));Number.isFinite(r)&&a.push({id:"",start:r/(o?1e3:1),end:(r+n)/(o?1e3:1),text:l[3]})}return Br(a)}function Mc(e){let a=e.replace(/^\uFEFF/,"").replace(/\r/g,"").split(`
`),t=[];for(let l=0;l<a.length;l++){let u=a[l].match(/((?:\d+:)?\d{2}:\d{2}[.,]\d{3})\s*-->\s*((?:\d+:)?\d{2}:\d{2}[.,]\d{3})/);if(!u)continue;let o=Wx(u[1]),r=Wx(u[2]),n=[];for(;l+1<a.length&&a[l+1].trim();)n.push(a[++l]);t.push({id:"",start:o,end:r,text:n.join(" ")})}return Br(t)}function Wx(e){return e.replace(",",".").split(":").reduce((a,t)=>a*60+Number(t),0)}


function u0(text) {
  const timed = [];
  const nonSpeech = [];
  const add = (
    start,
    end,
    raw,
    eventId,
    wordTimed = false,
    leading = false,
  ) => {
    const cleaned = Di(raw);
    const text = wlStripCaptionSoundAnnotations(cleaned);
    if (!Number.isFinite(start) || !Number.isFinite(end) || end <= start)
      return false;
    if (text) {
      timed.push({ id: "", start, end, text, eventId, wordTimed, leading });
      return true;
    }
    if (cleaned) nonSpeech.push({ start, end, text: cleaned });
    return false;
  };
  const addSegments = (start, end, segments, eventId) => {
    // Several segments can share a timestamp (including untimed text and
    // punctuation). Join them before clipping intervals to the next timestamp.
    const groups = [];
    for (const segment of segments) {
      const time = start + (Number(segment.offset) || 0) / 1000;
      const previous = groups.at(-1);
      if (previous && previous.start === time) previous.text += segment.text;
      else groups.push({ start: time, text: segment.text });
    }
    if (groups.length > 1) {
      const wlEventText = Di(groups.map((wlGroup) => wlGroup.text).join(""));
      if (wlEventText && !wlStripCaptionSoundAnnotations(wlEventText)) {
        add(start, end, wlEventText, eventId);
        return;
      }
    }
    const wordTimed =
      groups.length > 1 && segments.some((segment) => segment.offset != null);
    let leading = true;
    for (const group of groups) {
      if (add(group.start, end, group.text, eventId, wordTimed, leading))
        leading = false;
    }
  };
  const repairTrailingWords = (cues) => {
    const repaired = [];
    const incomplete =
      /\b(?:(?:what|which|where|when|how|why|that|because|if)\s+(?:i|you|we|they|he|she|it)|a|an|the|my|your|our|their)\s*$/i;
    const sentenceStart =
      /^(?:i|i['’](?:m|ll|ve|d)|(?:we|they|you)['’](?:re|ll|ve|d)|(?:he|she|it)['’](?:s|ll|d))$/i;
    for (let i = 0; i < cues.length; i++) {
      const cue = { ...cues[i] };
      const previous = repaired.at(-1);
      const next = cues[i + 1];
      const distance = previous ? cue.start - previous.start : 0;
      const context = repaired
        .slice(-8)
        .map((fragment) => fragment.text)
        .join(" ");
      // Some ASR tracks place the last spoken word after a music segment,
      // at the head of a later event, before a new independent clause.
      // Repair only when all structural signals agree; a pause alone, a
      // complete clause, or an ordinary new phrase never moves a word.
      if (
        previous &&
        next &&
        cue.leading &&
        cue.wordTimed &&
        cue.eventId === next.eventId &&
        sentenceStart.test(next.text) &&
        /^[a-z][a-z'’\-]*[.!?]?$/.test(cue.text) &&
        !/^(?:and|but|or|so|then|well|now|yes|no|oh|okay|alright)$/i.test(
          cue.text,
        ) &&
        distance > Pa.maxGap &&
        distance < Pa.maxSentenceSeconds &&
        next.start > cue.start &&
        next.start - cue.start <= Pa.maxGap &&
        incomplete.test(context)
      ) {
        const separator = nonSpeech.find(
          (segment) =>
            segment.start > previous.start &&
            segment.start < cue.start &&
            segment.end <= cue.start,
        );
        if (separator) {
          previous.text = Qu(previous.text, cue.text);
          // The word now shares the preceding speech fragment's interval.
          // Do not invent a precise acoustic timestamp or consume the music.
          previous.end = Math.min(previous.end, separator.start);
          continue;
        }
      }
      repaired.push(cue);
    }
    return repaired;
  };
  try {
    const events = JSON.parse(text).events || [];
    if (
      events.some((event) =>
        event.segs?.some((segment) => segment.tOffsetMs != null),
      )
    ) {
      for (const [eventId, event] of events.entries()) {
        const start = (Number(event.tStartMs) || 0) / 1000;
        const end = start + (Number(event.dDurationMs) || 2500) / 1000;
        addSegments(
          start,
          end,
          (event.segs || []).map((segment) => ({
            offset: segment.tOffsetMs,
            text: segment.utf8 || "",
          })),
          eventId,
        );
      }
    }
  } catch {
    let eventId = 0;
    for (const paragraph of text.matchAll(/<p\b([^>]*)>([\s\S]*?)<\/p>/g)) {
      const start = Number(paragraph[1].match(/\bt="([\d.]+)"/)?.[1]) / 1000;
      const end =
        start +
        Number(paragraph[1].match(/\bd="([\d.]+)"/)?.[1] || 2500) / 1000;
      const segments = [
        ...paragraph[2].matchAll(/<s\b([^>]*)>([\s\S]*?)<\/s>/g),
      ];
      if (segments.some((segment) => /\bt=/.test(segment[1]))) {
        addSegments(
          start,
          end,
          segments.map((segment) => ({
            offset: segment[1].match(/\bt="([\d.]+)"/)?.[1],
            text: segment[2],
          })),
          eventId,
        );
      } else add(start, end, paragraph[2], eventId);
      eventId++;
    }
  }
  if (!timed.length) return Wu(kc(text));
  const unique = [
    ...new Map(
      timed.map((cue) => [`${Math.round(cue.start * 1000)}:${cue.text}`, cue]),
    ).values(),
  ].sort((left, right) => left.start - right.start);
  for (let i = 0; i + 1 < unique.length; i++)
    unique[i].end = Math.min(unique[i].end, unique[i + 1].start);
  const wlRepaired = repairTrailingWords(unique.filter((cue) => cue.end > cue.start));
  return Wu([...wlRepaired, ...nonSpeech]);
}


var Pa={latinChars:76,latinWords:14,cjkChars:30,maxSeconds:7,maxGap:1.35,maxSentenceChars:360,maxSentenceSeconds:30},Jx=/[\u3400-\u9fff]/,Iv=/[A-Za-z0-9]+(?:['’][A-Za-z0-9]+)*(?:-[A-Za-z0-9]+)*/g,bv=/^(?:and|but|or|so|because|although|though|while|if|when|which|that|who|where|as|than|then)$/i,wv=/^(?:is|are|was|were|be|been|being|of|to|the|a|an|in|on|at|for|with|by|from|as|it|this|that|these|those|and|but|or)$/i,Tv=/[.!?。！？]["'”’)\]]*\s*$/,Av=/(?:\b(?:Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs)|\b[A-Z])\.$/,$x=typeof Intl.Segmenter=="function"?new Intl.Segmenter("en",{granularity:"sentence"}):void 0,e0=e=>Tv.test(e)&&!Av.test(e.replace(/["'”’)\]]+\s*$/,""));function Oi(e){return e.match(Iv)?.length??0}function Ju(e){let a=e.replace(/\s/g,"");return a?(a.match(/[\u3400-\u9fff]/g)?.length??0)/a.length>=.25:!1}function Dc(e){return Ju(e)?{chars:Pa.cjkChars,words:Number.POSITIVE_INFINITY}:{chars:Pa.latinChars,words:Pa.latinWords}}function Nl(e){let a=Dc(e);return e.length<=a.chars&&Oi(e)<=a.words}function kv(e){let a=Dc(e);return e.length<=Math.floor(a.chars*.8)&&Oi(e)<=Math.floor(a.words*.8)}function Bi(e){return e.replace(/\s/g,"").length}function Ei(e){return Ju(e)?Bi(e)<10:Oi(e)<4}function a0(e,a){return Nl(Qu(e,a))}function Qu(e,a){if(!e)return a;if(!a)return e;let t=e.at(-1)??"",l=a[0]??"";return(Jx.test(t)||/[，。；：、！？]/.test(t))&&Jx.test(l)?`${e}${a}`:/[,.;:!?，。；：、)\]】」』”’]/.test(l)?`${e}${a}`:(t===","||t===".")&&/[0-9]/.test(e.at(-2)??"")&&/^[0-9]/.test(l)?`${e}${a}`:`${e} ${a}`}function Mv(e){let a=e.trim();if(!a)return[];let t=a.replace(/["'”’)\]]+\s*$/,""),l=t.match(/[.!?。！？]/g)?.length??0;if(l===0||l===1&&/[.!?。！？]$/.test(t))return[a];if($x){let o=Array.from($x.segment(a)).map(({segment:r})=>r.trim()).filter(Boolean);if(o.length)return o}let u=a.split(/(?<=[.!?。！？]["'”’)\]]*)\s+/u).map(o=>o.trim()).filter(Boolean);return u.length?u:[a]}function Dv(e){let a=[],t="";for(let l of Array.from(e))t&&(t.length+l.length>Pa.cjkChars||/[。！？；]/.test(t.at(-1)))&&(a.push(t.trim()),t=""),t+=l;return t.trim()&&a.push(t.trim()),a}function t0(e){if(Nl(e))return[e];if(Ju(e)&&!/\s/.test(e))return Ku(Dr(Dv(e)));let a=e.match(/\S+/g)??[e];if(a.length<2)return[e];let t=Dc(e),l=Math.max(Math.ceil(e.length/t.chars),t.words===Number.POSITIVE_INFINITY?1:Math.ceil(a.length/t.words)),u=Math.max(2,Math.min(6,Math.floor(a.length/3)));for(let o=Math.max(2,l);o<=u;o++){let r=Ku(Dr(l0(a,o)));if(r.length>1&&r.every(Nl))return r}return Ku(Dr(l0(a,Math.min(Math.max(2,l),u))))}function l0(e,a){let t=[];for(let o=1;o<a;o++){let r=Math.round(e.length*o/a),n=Math.max(2,Math.floor(e.length/a/2)),i=Math.max(1,(t.at(-1)??0)+1),s=Math.min(Math.max(r,i),e.length-1),p=Number.NEGATIVE_INFINITY;for(let g=Math.max(i,r-n);g<=Math.min(e.length-1,r+n);g++){let d=e[g-1].replace(/[^\w'’-]+$/,""),c=e[g],S=-Math.abs(g-r)*2;/[,;:—–]$/.test(e[g-1])&&(S+=4),bv.test(c.replace(/[^\w'’-]+$/,""))&&(S+=8),wv.test(d)&&(S-=3),S>p&&(p=S,s=g)}t.push(s)}let l=[],u=0;for(let o of t)o<=u||(l.push(e.slice(u,o).join(" ")),u=o);return l.push(e.slice(u).join(" ")),l.filter(Boolean)}function Ri(e){if(Ju(e)&&!/\s/.test(e)){let t=Array.from(e.replace(/\s/g,""));return t.length?{units:t,separator:"",threshold:10}:null}let a=e.match(/\S+/g)??[];return a.length?{units:a,separator:" ",threshold:4}:null}function Dr(e){let a=[...e];for(let t=1;t<a.length;t++){let l=Ri(a[t]);if(!l||l.units.length>=l.threshold)continue;let u=Ri(a[t-1]);if(u?.separator===l.separator){for(;l.units.length<l.threshold&&u.units.length>u.threshold;)l.units.unshift(u.units.pop());a[t-1]=u.units.join(u.separator),a[t]=l.units.join(l.separator)}}return a.filter(Boolean)}function Ku(e){if(e.length<2)return e;let a=[];for(let t of e){let l=a.at(-1);l&&Ei(t)&&a0(l,t)?a[a.length-1]=Qu(l,t):a.push(t)}return a.length>1&&Ei(a[0])&&a0(a[0],a[1])&&a.splice(0,2,Qu(a[0],a[1])),a}function Bv(e){return e.split(/(?<=[,;，、；—–])(?![0-9])/).map(a=>a.trim()).filter(Boolean)}function Ev(e){let a=[...e];for(let t=0;t+1<a.length;t++){let l=Ri(a[t]),u=Ri(a[t+1]);if(!l||!u||l.units.length>=3||l.separator!==u.separator||u.units.length<3)continue;let o=l.separator===" "?8:12,r=!1;for(;l.units.length<o&&u.units.length>2;){let n=[...l.units,u.units[0]].join(l.separator);if(!Nl(n))break;l.units.push(u.units.shift()),r=!0}r&&(a[t]=l.units.join(l.separator),a[t+1]=u.units.join(u.separator))}return a.filter(Boolean)}function Rv(e){if(Nl(e))return[e];let a=Bv(e);if(a.length>1){let t=[],l="";for(let u of a){let o=Nl(u)?[u]:t0(u);for(let r of o){if(!l){l=r;continue}let n=Qu(l,r);kv(n)||Ei(l)&&Nl(n)?l=n:(t.push(l),l=r)}}return l&&t.push(l),Dr(Ku(Ev(Ku(t))))}return Dr(Ku(t0(e)))}function Ov(e,a){let t=e.map(o=>Math.max(1,Bi(o))),l=t.reduce((o,r)=>o+r,0),u=[];for(let o=0;o<e.length;o++){let r=e[o],n=l?a*t[o]/l:0,i=Ju(r)&&!/\s/.test(r)?Math.floor(Bi(r)/6):Oi(r),s=i>=6?Math.min(4,Math.floor(i/3),Math.ceil(n/Pa.maxSeconds)):1;if(n>Pa.maxSeconds&&s>1){let p=zv(r,s);if(p.length>1&&p.every(g=>!Ei(g))){u.push(...p);continue}}u.push(r)}return u}function zv(e,a){if(a<2)return[e];if(Ju(e)&&!/\s/.test(e)){let o=Array.from(e);if(o.length<a*2)return[e];let r=[],n=0;for(let i=1;i<a;i++){let s=Math.round(o.length*i/a);s<=n||(r.push(o.slice(n,s).join("").trim()),n=s)}return r.push(o.slice(n).join("").trim()),r.filter(Boolean)}let t=e.match(/\S+/g)??[];if(t.length<a*2)return[e];let l=[],u=0;for(let o=1;o<a;o++){let r=Math.round(t.length*o/a);r<=u||(l.push(t.slice(u,r).join(" ")),u=r)}return l.push(t.slice(u).join(" ")),l.filter(Boolean)}
function qv(cues) {
  const sentences = [];
  let current;
  const flush = () => {
    if (current?.text.trim()) sentences.push(current);
    current = undefined;
  };
  const wlSortedCues = [...cues].sort((left, right) => left.start - right.start);
  for (const cue of wlFilterCaptionSoundCues(wlSortedCues)) {
    const text = Di(cue.text);
    if (
      !text ||
      !Number.isFinite(cue.start) ||
      !Number.isFinite(cue.end) ||
      cue.end <= cue.start
    )
      continue;
    if (cue.wlSoundBreakBefore) flush();
    if (current) {
      const combined = Qu(current.text, text);
      if (
        cue.start - current.end > Pa.maxGap ||
        combined.length > Pa.maxSentenceChars ||
        cue.end - current.start > Pa.maxSentenceSeconds
      )
        flush();
    }
    // Keep the original time interval for each piece of source text. Reflow
    // must not stretch a fast phrase over a later pause or a slower phrase.
    if (!current)
      current = { text: "", start: cue.start, end: cue.end, timings: [], wlSoundBreakBefore: cue.wlSoundBreakBefore };
    current.timings.push({
      offset: Bi(current.text),
      length: Bi(text),
      start: cue.start,
      end: cue.end,
    });
    current.text = Qu(current.text, text);
    current.end = Math.max(current.end, cue.end);
    if (
      e0(text) ||
      e0(current.text) ||
      current.text.length >= Pa.maxSentenceChars ||
      current.end - current.start >= Pa.maxSentenceSeconds
    )
      flush();
  }
  flush();
  return sentences;
}

function Uv(sentence, pieces) {
  const source = sentence.text.replace(/\s/g, "");
  const timings = sentence.timings || [
    {
      offset: 0,
      length: source.length,
      start: sentence.start,
      end: sentence.end,
    },
  ];
  const timeAt = (offset, ending) => {
    // At a boundary, the next word supplies the start and the previous word
    // supplies the end, preserving an actual gap between source captions.
    const timing = timings.find((timing) =>
      ending
        ? offset > timing.offset && offset <= timing.offset + timing.length
        : offset >= timing.offset && offset < timing.offset + timing.length,
    );
    if (!timing) return offset <= 0 ? sentence.start : sentence.end;
    const fraction = Math.max(
      0,
      Math.min(1, (offset - timing.offset) / timing.length),
    );
    return timing.start + (timing.end - timing.start) * fraction;
  };
  let cursor = 0;
  return pieces.map((text, wlIndex) => {
    const compact = text.replace(/\s/g, "");
    const match = source.indexOf(compact, cursor);
    const from = match >= 0 ? match : cursor;
    const to = Math.min(source.length, from + compact.length);
    const start = timeAt(from, false);
    const end = timeAt(to, true);
    cursor = to;
    // Interpolate only inside a source fragment without finer timestamps.
    return {
      id: "",
      text,
      start,
      end: Math.min(sentence.end, Math.max(start + 0.001, end)),
      ...(wlIndex === 0 && sentence.wlSoundBreakBefore ? { wlSoundBreakBefore: true } : {}),
    };
  });
}
function Wu(e){let a=[],t=new Set;for(let l of qv(e)){let u=Mv(l.text).flatMap(Rv).filter(r=>/[A-Za-z0-9\u3400-\u9fff]/.test(r));if(!u.length||(u=Ov(u,l.end-l.start),!u.length))continue;let o=`sentence-${Math.round(l.start*1e3)}`;for(let r of Uv(l,u)){let n=o;for(let s=2;t.has(n);s++)n=`${o}-${s}`;t.add(n);let i=a.at(-1);i&&i.end>r.start&&(i.end=r.start),r.end>r.start&&a.push({...r,id:n})}}return a}function Er(e,a){let t=0,l=e.length-1,u=-1;for(;t<=l;){let o=t+l>>>1;e[o].start<=a?(u=o,t=o+1):l=o-1}return u>=0&&a<e[u].end?u:-1}function Rr(e){let a=Math.max(0,Math.floor(e));return`${Math.floor(a/60)}:${String(a%60).padStart(2,"0")}`}function zi(e){return(e.match(/[A-Za-z]+(?:['’][A-Za-z]+)*(?:-[A-Za-z]+)*|[^A-Za-z]+/g)||[]).map(a=>({text:a,word:/^[A-Za-z]/.test(a)}))}function qi(e){return e.toLowerCase().replace(/’/g,"'").trim()}function Ui(e,a){return{id:`${a.platform}:${a.id}:${Math.round(e.start*1e3)}`,sentence:e.text,translation:e.translation||"",source:a,start:e.start,end:e.end,addedAt:Date.now()}}function Bc(e,a,t,l){let u=Date.now();return{id:qi(a),word:e,lemma:qi(a),phonetic:t?.phonetic||"",definition:t?.translation||"",status:"learning",contexts:[l],notes:"",tags:[],createdAt:u,updatedAt:u,reviewCount:0,nextReviewAt:u}}function Ec(e,a){if(!e)return a;let t=new Map(e.contexts.map(l=>[l.id,l]));return a.contexts.forEach(l=>t.set(l.id,{...t.get(l.id),...l})),{...e,...a,createdAt:e.createdAt,contexts:[...t.values()].sort((l,u)=>u.addedAt-l.addedAt),updatedAt:Date.now()}}function Ni(e){if(!e||typeof e!="object")return!1;let a=e;return typeof a.id=="string"&&a.id.length>0&&a.id.length<100&&typeof a.word=="string"&&typeof a.lemma=="string"&&typeof a.definition=="string"&&typeof a.notes=="string"&&Array.isArray(a.tags)&&a.tags.every(t=>typeof t=="string")&&["learning","known","ignored"].includes(a.status)&&Number.isFinite(a.createdAt)&&Number.isFinite(a.updatedAt)&&Array.isArray(a.contexts)&&a.contexts.every(t=>typeof t.id=="string"&&typeof t.sentence=="string"&&typeof t.translation=="string"&&Number.isFinite(t.start)&&Number.isFinite(t.end)&&t.source&&typeof t.source.id=="string"&&typeof t.source.title=="string"&&typeof t.source.url=="string"&&["youtube","demo"].includes(t.source.platform))}var Hi=class{async get(a){let t=localStorage.getItem(`wordlight:${a}`);return t?JSON.parse(t):void 0}async set(a,t){localStorage.setItem(`wordlight:${a}`,JSON.stringify(t)),window.dispatchEvent(new CustomEvent("wordlight-storage",{detail:{key:a}}))}async remove(a){localStorage.removeItem(`wordlight:${a}`)}};
/* @include shared/storage-repo.js {"CLASS_NAME":"Pi","NORM_FN":"Ac","VALID_WORD_FN":"Ni","MERGE_WORD_FN":"Ec"} */
var qe=class extends Error{constructor(t,l=!1){super(t);this.retryable=l}retryable};function Nv(e){let a=new URL(e.trim());if(a.protocol!=="https:"&&!(a.protocol==="http:"&&["localhost","127.0.0.1"].includes(a.hostname)))throw new qe("\u6A21\u578B\u5730\u5740\u9700\u8981 HTTPS\uFF08\u672C\u673A\u670D\u52A1\u53EF\u4F7F\u7528 HTTP\uFF09");if(a.username||a.password)throw new qe("\u6A21\u578B\u5730\u5740\u4E0D\u80FD\u5305\u542B\u7528\u6237\u540D\u6216\u5BC6\u7801");a.hash="",a.search="";let t=a.pathname.replace(/\/+$/,"");return a.pathname=t.endsWith("/chat/completions")?t:`${t}/chat/completions`,a.toString()}function Hv(e){let a=e.trim().replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,"");try{return JSON.parse(a)}catch{throw new qe("\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u6709\u6548 JSON\uFF0C\u8BF7\u91CD\u8BD5\u6216\u68C0\u67E5\u6A21\u578B\u7684 JSON \u6A21\u5F0F\u8BBE\u7F6E")}}/* @include shared/ai-translation-parser.js {"U_FN":"Pv"} */

/* @include shared/ai-client.js {"SSE_FN":"_v","CALL_FN":"_i","URL_FN":"Nv","ERR_CLS":"qe","PARSE_FN":"Hv","SALVAGE_FN":"Pv"} */
/* @include shared/ai-translation.js {"O_FN":"o0","X_FN":"_i","G_FN":"qe"} */
/* @include shared/ai-context-analysis.js {"FN":"r0","X_FN":"_i","G_FN":"qe"} */
/* @include player/native-alignment.js */function Gi(e){return e.map(a=>({...a,nativeTranslation:a.nativeTranslation??a.translation}))}var wlViCache=new WeakMap();function Vi(e,a){
  let wlKey=a==="ai"?"ai":"native";
  let wlEntry=wlViCache.get(e);
  if(wlEntry&&wlEntry[wlKey])return wlEntry[wlKey];
  const wlTranslation = a === "ai" ? e.aiTranslation : e.nativeTranslation;
  const wlView = { ...e, translation: wlTranslation ? wlStripCaptionSoundAnnotations(wlTranslation) : undefined };
  if(!wlEntry){wlEntry={};wlViCache.set(e,wlEntry)}
  wlEntry[wlKey]=wlView;
  return wlView;
}function Rc(t,e){let r=new Map,rn=new Map;for(let o of Object.values(e))if(o.translation){r.set(o.text,o.translation);let nt=wlNormTrText(o.text);nt&&!rn.has(nt)&&rn.set(nt,o.translation)}let n={};for(let o of t){let s=e[o.id],i=s?.text===o.text?s.translation:r.get(o.text)||rn.get(wlNormTrText(o.text));i&&(n[o.id]=i)}return n}var Xi=new Map,Yi=new Map;function Fv(e,a){let l=(Yi.get(e)??Promise.resolve()).catch(()=>{}).then(a);Yi.set(e,l);let u=()=>{Yi.get(e)===l&&Yi.delete(e)};return l.then(u,u),l}function n0(e){return Array.isArray(e)&&e.length<=5e4&&e.every(a=>typeof a=="string"&&a.length>0&&a.length<100)}async function Oc(e){return[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(e)))].map(a=>a.toString(16).padStart(2,"0")).join("")}async function i0(e){return Oc(JSON.stringify([e.provider,e.baseUrl,e.model,e.temperature,e.reasoningEffort||"none",e.jsonMode]))}
/* @include shared/broker.js {"FN":"d0","SAN_FN":"Mr","VALID_IDS_FN":"n0","AI_CALL_FN":"_i","MODEL_HASH_FN":"i0","TEXT_HASH_FN":"Oc","LOOKUP_FN":"Rc","TR_FN":"o0","POOL_VAR":"Xi","ANALYZE_FN":"r0"} */
var $u=typeof chrome<"u"&&!!chrome.runtime?.id,Gv=$u?null:new Pi(new Hi);function zr(e){return $u?chrome.runtime.getURL(e):`/${e}`}async function la(e){if(!$u)return d0(e,Gv,!0);let a;try{a=await chrome.runtime.sendMessage(e)}catch{throw new Error("\u6269\u5C55\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u8FD9\u4E2A\u89C6\u9891\u9875\u9762")}if(!a?.ok)throw new Error(a?.error||"\u8BF7\u6C42\u672A\u5B8C\u6210");return a.data}function Hl(e="library"){$u?la({type:"app:open",page:e}):window.open(`/app.html#${e}`,"_blank","noopener")}function s0(e){if($u&&location.protocol!=="chrome-extension:"){let t=(l,u)=>{u.id===chrome.runtime.id&&l.type==="wordlight:changed"&&e()};return chrome.runtime.onMessage.addListener(t),()=>chrome.runtime.onMessage.removeListener(t)}if($u){let t=(l,u)=>{u==="local"&&("settings"in l||"words"in l)&&e()};return chrome.storage.onChanged.addListener(t),()=>chrome.storage.onChanged.removeListener(t)}let a=t=>{let l=t.type==="storage"?t.key?.replace("wordlight:",""):t.detail?.key;(!l||l==="settings"||l==="words")&&e()};return window.addEventListener("storage",a),window.addEventListener("wordlight-storage",a),()=>{window.removeEventListener("storage",a),window.removeEventListener("wordlight-storage",a)}}var f0={am:"be",is:"be",are:"be",was:"be",were:"be",been:"be",being:"be",has:"have",had:"have",does:"do",did:"do",done:"do","it's":"it","that's":"that","there's":"there","here's":"here","i'm":"i","you're":"you","we're":"we","they're":"they","i've":"have","you've":"have","we've":"have","they've":"have","don't":"do","doesn't":"do","didn't":"do","can't":"can",cannot:"can","won't":"will","isn't":"be","aren't":"be","wasn't":"be","weren't":"be","couldn't":"could","wouldn't":"would","shouldn't":"should","haven't":"have","hasn't":"have","hadn't":"have","let's":"let"},ji=class{constructor(a){this.assetUrl=a;this.ready=fetch(a("dictionary/index.json")).then(t=>{if(!t.ok)throw new Error("\u8BCD\u5178\u7D22\u5F15\u672A\u52A0\u8F7D");return t.json()}).then(t=>{this.index=t})}assetUrl;index={ranks:{},aliases:{}};shards=new Map;pending=new Map;ready;async initialize(){await this.ready}

lemma(value) {
    const word = qi(value);
    if (f0[word]) return f0[word];
    // A real entry wins over a morphology alias: means, found, saw, left,
    // and rose have independent meanings which must remain available.
    if (Object.hasOwn(this.index.ranks, word)) return word;
    const candidates = this.candidateWords(word);
    return candidates.length === 1 ? candidates[0] : word;
  }



rank(value) {
    const direct = this.index.ranks[this.lemma(value)];
    if (direct > 0) return direct;
    const ranks = this.candidateWords(value).map(word => this.index.ranks[word]).filter(rank => rank > 0);
    return ranks.length ? Math.min(...ranks) : 0;
  }



async prefetch(values) {
    await this.ready;
    const letters = [...new Set(values.flatMap(value => this.candidateWords(value)).map(word => word[0]).filter(Boolean))];
    await Promise.all(letters.map(letter => this.load(letter)));
  }

load(a){if(this.shards.has(a))return Promise.resolve();let t=this.pending.get(a);if(t)return t;let l=fetch(this.assetUrl(`dictionary/${a}.json`)).then(u=>{if(!u.ok)throw new Error("\u8BCD\u5178\u5206\u7247\u52A0\u8F7D\u5931\u8D25");return u.json()}).then(u=>{this.shards.set(a,u)}).finally(()=>this.pending.delete(a));return this.pending.set(a,l),l}

lookupSync(value) {
    const queriedWord = qi(value);
    const lemma = this.lemma(queriedWord);
    const entries = this.candidateWords(queriedWord).map(word => this.entryFor(word)).filter(Boolean);
    const primary = entries.find(entry => entry.word === lemma) || (entries.length === 1 ? entries[0] : null);
    if (primary) return {
      ...primary, queriedWord,
      exact: primary.word === queriedWord,
      ambiguous: false,
      alternatives: entries.filter(entry => entry.word !== primary.word),
    };
    if (!entries.length) return null;
    // The dictionary cannot decide whether leaves is a noun or a verb.
    // Keep the surface form and show candidates instead of silently choosing.
    return {
      word: queriedWord, queriedWord, exact: false, ambiguous: true,
      phonetic: '', definition: '', tags: [], exchange: '', rank: 0,
      source: 'ECDICT', sourceRevision: this.index.source?.revision || '',
      translation: entries.map(entry => `${entry.word}：${entry.translation.split('\n').slice(0, 2).join('；')}`).join('\n'),
      alternatives: entries,
    };
  }



async lookup(value) {
    await this.ready;
    await this.prefetch([value]);
    return this.lookupSync(value);
  }



candidateWords(value) {
    const word = qi(value);
    if (f0[word]) return [f0[word]];
    const exact = Object.hasOwn(this.index.ranks, word);
    const words = [word, ...(this.index.ambiguities?.[word] || []), this.index.aliases[word]];
    const hasRecordedForm = words.some(candidate => candidate && candidate !== word && Object.hasOwn(this.index.ranks, candidate));
    // Recorded morphology is stronger evidence than suffix guesses. In
    // particular, leaves must not acquire an unrelated surname candidate.
    if (!exact && !hasRecordedForm) words.push(
      word.replace(/'s$/, ''), word.replace(/ies$/, 'y'),
      word.replace(/ing$/, ''), word.replace(/ing$/, 'e'),
      word.replace(/ed$/, ''), word.replace(/ed$/, 'e'),
      word.replace(/s$/, ''), word.replace(/es$/, ''),
    );
    return [...new Set(words.filter(candidate => candidate && Object.hasOwn(this.index.ranks, candidate)))];
  }



entryFor(word) {
    const row = this.shards.get(word[0] || '')?.[word];
    if (!row) return null;
    return {
      word, phonetic: row[0],
      translation: row[1].replace(/\\r\\n|\\n/g, '\n'),
      definition: row[2], rank: row[3], tags: row[4].split(' ').filter(Boolean), exchange: row[5],
      source: 'ECDICT', sourceRevision: this.index.source?.revision || '',
    };
  }

};var ua=$(be(),1);function zc({small:e=!1}){return(0,ua.jsxs)("span",{className:`brand ${e?"small":""}`,children:[(0,ua.jsx)("span",{className:"brand-mark",children:(0,ua.jsx)("img",{src:typeof chrome<"u"&&chrome.runtime?.id?chrome.runtime.getURL("icons/128.png"):"icons/128.png",alt:"","aria-hidden":"true"})}),(0,ua.jsxs)("span",{children:["wordlight",(0,ua.jsx)("span",{className:"brand-dot",children:"."})]})]})}function _e({label:e,children:a,onClick:t,active:l=!1,disabled:u=!1,className:o=""}){return(0,ua.jsx)("button",{type:"button",className:`icon-button ${l?"active":""} ${o}`,title:e,"aria-label":e,onClick:t,disabled:u,children:a})}/* @include shared/online-speech.js {"SPEAK_FN":"Yv","SEND_FN":"la","COMP_FN":"Ki","JSX_NS":"ua"} */function h0(){return(0,ua.jsxs)("span",{className:"ai-badge",children:[(0,ua.jsx)(Aa,{size:12})," AI \u8BED\u5883\u89E3\u6790"]})}var Qi=class{constructor(a){this.video=a;a.addEventListener("seeking",this.seeking),a.addEventListener("ratechange",this.rateChanged);for(let t of["play","pause","seeked","loadedmetadata","timeupdate","playing"])a.addEventListener(t,this.update);typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisibility),this.update()}video;cues=[];index=-1;options={hoverPause:!0,autoPause:!1,loop:!1};hovering=!1;hoverCue=null;loopCue=null;lastTime=0;frame=0;running=!1;timer;disposed=!1;wasPaused=!0;hoverProbe;heldIndex=null;pausedBoundary=null;hoverPaused=!1;onChange=()=>{};resync(){this.rateChanged()}
setCues(cues) {
    this.cues = cues;
    // Force notification even when the new position is a gap (-1), so the UI
    // cannot retain a caption from before a seek or a subtitle replacement.
    this.index = -2;
    this.loopCue = null;
    this.hoverCue = null;
    this.heldIndex = null;
    this.pausedBoundary = null;
    this.hoverPaused = false;
    this.update();
  }
setHoverProbe(a){this.hoverProbe=a}
configure(options) {
    this.options = options;
    if (options.enabled === false) {
      this.running = false;
      cancelAnimationFrame(this.frame);
      this.frame = 0;
      clearTimeout(this.timer);
      this.loopCue = null;
      this.hoverCue = null;
      this.heldIndex = null;
      this.hoverPaused = false;
      return;
    }
    if (options.loop) this.loopCue ||= this.cues[this.index] || null;
    else this.loopCue = null;
    this.update();
    this.arm();
  }
hover(a,t){this.resumeFromHover(a),this.hovering=a,this.hoverCue=a&&this.cues[Er(this.cues,this.video.currentTime)]||null,this.arm()}seek(a,t=!0){let l=this.cues[a];l&&(this.heldIndex=null,this.pausedBoundary=null,this.hoverPaused=!1,this.hoverCue=this.hovering?l:null,this.loopCue=this.options.loop?l:null,this.video.currentTime=l.start+.005,this.index=a,this.lastTime=this.video.currentTime,this.onChange(a,this.video.paused),t&&this.video.play().catch(()=>{}),this.arm())}replay(){let a=this.index;a<0&&(a=this.cues.findLastIndex(t=>t.start<=this.video.currentTime)),this.seek(Math.max(0,a))}previous(){let a=this.index>=0?this.index:this.cues.findLastIndex(t=>t.start<this.video.currentTime);this.seek(Math.max(0,this.index>=0?a-1:a))}next(){let a=this.index>=0?this.index:this.cues.findLastIndex(t=>t.start<this.video.currentTime);this.seek(Math.min(this.cues.length-1,a+1))}toggle(){this.hoverPaused=!1,this.video.paused?this.video.play().catch(()=>{}):this.video.pause()}pause(){this.video.paused||(this.hoverPaused=!1,this.heldIndex=null,clearTimeout(this.timer),this.video.pause())}tick=()=>{if(this.running=!1,!this.disposed&&this.options.enabled!==!1){if(this.video.paused||!this.isVisible()){this.update();return}this.update()}};isVisible(){return typeof document>"u"||!document.hidden}ensureLoop(){this.disposed||this.options.enabled===!1||this.running||this.video.paused||!this.isVisible()||(this.running=!0,this.frame=requestAnimationFrame(this.tick))}onVisibility=()=>{if(!this.disposed&&this.options.enabled!==!1){if(!this.isVisible()){this.running=!1,cancelAnimationFrame(this.frame),this.frame=0;return}this.update()}};
seeking = () => {
    this.hoverPaused = false;
    this.heldIndex = null;
    this.pausedBoundary = null;
    const cue = this.cues[Er(this.cues, this.video.currentTime)] || null;
    this.hoverCue = this.hovering ? cue : null;
    this.loopCue = this.options.loop ? cue : null;
    this.index = -2;
    this.lastTime = this.video.currentTime;
    this.update();
  };
rateChanged=()=>{this.lastTime=this.video.currentTime,this.update(),this.arm()};update=()=>{if(this.disposed||this.options.enabled===!1)return;let a=this.video.currentTime,t=a-this.lastTime;if(this.video.paused||(this.heldIndex=null,this.hoverPaused=!1),this.hoverProbe){let r=this.hoverProbe();this.resumeFromHover(r),r&&(!this.hovering||!this.hoverCue||a<this.hoverCue.start-.1||a>this.hoverCue.end+.6||this.pausedBoundary===this.hoverCue.id&&a>=this.hoverCue.end)&&(this.hoverCue=this.cues[Er(this.cues,a)]||null),this.hovering=r}let l=this.cues[this.index],u=this.loopCue||(this.hovering&&this.options.hoverPause?this.hoverCue:null)||(this.options.autoPause?l:null);!this.video.paused&&u&&t>=-.1&&a>=u.end&&(this.options.loop||u.id!==this.pausedBoundary)&&a<u.end+.6&&(this.options.loop?(this.loopCue=u,this.video.currentTime=u.start+.005):(this.heldIndex=this.cues.findIndex(r=>r.id===u.id),this.pausedBoundary=u.id,this.hoverPaused=this.hovering&&this.options.hoverPause&&!this.options.autoPause,this.video.pause()));let o=this.video.paused&&this.heldIndex!==null?this.heldIndex:Er(this.cues,this.video.currentTime);(o!==this.index||this.wasPaused!==this.video.paused)&&(this.index=o,this.wasPaused=this.video.paused,this.options.loop&&o>=0&&!this.loopCue&&(this.loopCue=this.cues[o]),this.onChange(o,this.video.paused),this.arm()),this.lastTime=this.video.currentTime,this.ensureLoop()};resumeFromHover(a){!a&&this.hoverPaused&&(this.hoverPaused=!1,!this.disposed&&!this.options.autoPause&&this.video.paused&&!this.video.ended&&(this.heldIndex=null,this.video.play().catch(()=>{})))}
arm() {
    clearTimeout(this.timer);
    if (this.disposed || this.options.enabled === false || this.video.paused || this.video.playbackRate <= 0) return;
    const time = this.video.currentTime;
    // Locate the next display boundary with a binary search. Normal subtitle
    // playback needs this timer too: animation frames can be throttled while
    // timeupdate events are much less frequent than caption boundaries.
    let low = 0;
    let high = this.cues.length;
    while (low < high) {
      const middle = (low + high) >>> 1;
      if (this.cues[middle].start <= time) low = middle + 1;
      else high = middle;
    }
    const previous = this.cues[low - 1];
    const next = this.cues[low];
    let boundary = previous && previous.end > time ? previous.end : Infinity;
    if (next) boundary = Math.min(boundary, next.start);
    const learningCue = this.loopCue ||
      (this.hovering && this.options.hoverPause ? this.hoverCue : null) ||
      (this.options.autoPause ? this.cues[this.index] : null);
    if (learningCue && learningCue.end > time) boundary = Math.min(boundary, learningCue.end);
    const delay = (boundary - time) / this.video.playbackRate * 1000;
    if (!Number.isFinite(delay) || delay <= 0) return;
    this.timer = setTimeout(() => {
      // Re-read the media clock after buffering, speed changes, or a late
      // callback; elapsed wall time never advances the subtitle timeline.
      this.update();
      this.arm();
    }, Math.max(4, delay));
  }
dispose(){this.disposed=!0,this.running=!1,cancelAnimationFrame(this.frame),clearTimeout(this.timer),typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisibility),this.video.removeEventListener("seeking",this.seeking),this.video.removeEventListener("ratechange",this.rateChanged);for(let a of["play","pause","seeked","loadedmetadata","timeupdate","playing"])this.video.removeEventListener(a,this.update)}};var __wlSpV2=1;/* @include player/speed-engine.js {"CLAMP_FN":"eo","FMT_FN":"S0","CLASS_NAME":"Ji"} */
/* @include player/speed-ui.js {"FMT_FN":"S0","CLOSE_ICON":"ql"} */
var y0=$(Ba(),1);var ao=$(be(),1),$i=(0,y0.memo)(function({cue:a,dictionary:t,saved:l,settings:u,showWord:o,selectWord:r,ready:n}){return(0,ao.jsx)(ao.Fragment,{children:zi(a.text).map((i,s)=>{if(!i.word)return(0,ao.jsx)("span",{children:i.text},s);let p=t.lemma(i.text),g=l.get(p)?.status,c=g==="learning"?"saved":"";return(0,ao.jsx)("button",{className:`word-token ${c}`,"data-word":i.text,"data-cue-id":a.id,"data-token-idx":s,onFocus:S=>o(i.text,a,S.currentTarget),onClick:S=>r({word:i.text,cue:a,lemma:p,entry:t.lookupSync(i.text),rect:S.currentTarget.getBoundingClientRect(),tokenIdx:s,shiftKey:S.shiftKey}),children:i.text},s)})})});var rt=$(Ba(),1);var O=$(be(),1);/* @include player/transcript-panel.js {"FN":"v0","REACT_NS":"rt","JSX_NS":"O","TOKEN_COMP":"$i","FMT_TIME":"Rr","RELOAD_ICON":"ju","REPLAY_ICON":"Tr","LOOP_ICON":"br","EMPTY_ICON":"wt","FOLLOW_ICON":"gr"} */
/* @include player/hover-shortcuts-phrase.js {"TOK_FN":"zi","PRON_COMP":"Ki","SAVED_ICON":"zl","SAVE_ICON":"il","ARROW_ICON":"rl","CLOSE_ICON":"ql"} */
/* @include player/resize-handle.js */
var ed=$(Ba(),1),to=$(be(),1);function Pl({label:e,value:a,min:t,max:l,unit:u,onChange:o}){let[r,n]=(0,ed.useState)(a);return(0,ed.useEffect)(()=>n(a),[a]),(0,to.jsxs)("label",{className:"compact-range",children:[(0,to.jsxs)("span",{children:[e,(0,to.jsxs)("b",{children:[r,u]})]}),(0,to.jsx)("input",{type:"range",min:t,max:l,value:r,onChange:i=>n(Number(i.target.value)),onPointerUp:()=>o(r),onKeyUp:()=>o(r)})]})}var T=$(be(),1);
/* @include player/word-detail.js {"FN":"I0","SPEAK_FN":"Yv","FMT_TIME":"Rr","PRON_COMP":"Ki","OPEN_PAGE":"Hl"} */
var _a=$(be(),1);function b0({source:e,onChange:a,translating:t,progress:l,loading:u,label:o,message:r,retry:n}){let i=Math.round(Math.min(1,Math.max(0,l))*100),s=e==="native"?`\u7AD9\u70B9\u8BD1\u6587${o?` \xB7 ${o}`:""}${r?` \xB7 ${r}`:""}${u?" \xB7 \u6B63\u5728\u8BFB\u53D6":" \xB7 \u70B9\u51FB\u91CD\u65B0\u8BFB\u53D6"}`:"\u5207\u6362\u5230\u7AD9\u70B9\u8BD1\u6587",p=t?`AI \u8BD1\u6587 \xB7 \u6B63\u5728\u7FFB\u8BD1 ${i}%`:e==="ai"?"AI \u8BD1\u6587 \xB7 \u70B9\u51FB\u7FFB\u8BD1\u5F53\u524D\u7A97\u53E3":"\u5207\u6362\u5230 AI \u8BD1\u6587\u5E76\u7FFB\u8BD1\u5F53\u524D\u7A97\u53E3";return(0,_a.jsxs)("div",{className:"translation-source-control",role:"radiogroup","aria-label":"\u5B57\u5E55\u8BD1\u6587\u6765\u6E90",children:[(0,_a.jsxs)("button",{type:"button",role:"radio","aria-checked":e==="native","aria-label":"\u7AD9\u70B9\u8BD1\u6587","aria-busy":u&&e==="native",title:s,className:`${e==="native"?"selected":""}${r?" has-alert":""}`,onClick:()=>{e==="native"?u||n():a("native")},children:[u&&e==="native"?(0,_a.jsx)(Ha,{className:"spin",size:12}):(0,_a.jsx)(wt,{size:12}),(0,_a.jsx)("span",{children:"\u7AD9\u70B9"})]}),(0,_a.jsxs)("button",{type:"button",role:"radio","aria-checked":e==="ai","aria-label":t?`AI \u8BD1\u6587\uFF0C\u6B63\u5728\u7FFB\u8BD1 ${i}%`:"AI \u8BD1\u6587","aria-busy":t,title:p,className:e==="ai"?"selected":"",onClick:()=>a("ai"),children:[t?(0,_a.jsx)(Ha,{className:"spin",size:12}):(0,_a.jsx)(Aa,{size:12}),(0,_a.jsx)("span",{children:t?`${i}%`:"AI"})]})]})}var w0=$(Ba(),1);var lo=$(be(),1);function qr(e,a,t){return Math.min(Math.max(0,e),Math.max(0,a-t-8))}function T0({anchor:e,bottom:a,videoHeight:t,onChange:l,dragging:u}){let o=(0,w0.useRef)(null);return(0,lo.jsx)("button",{className:"subtitle-drag-handle","aria-label":"\u62D6\u52A8\u5B57\u5E55\u4E0A\u4E0B\u79FB\u52A8",title:"\u4E0A\u4E0B\u62D6\u52A8\u5B57\u5E55 \xB7 \u65B9\u5411\u952E\u5FAE\u8C03 \xB7 \u53CC\u51FB\u590D\u4F4D",onPointerDown:r=>{if(r.button!==0)return;r.preventDefault(),r.stopPropagation();let n=e.current?.offsetHeight||140;o.current={y:r.clientY,bottom:a,value:a,height:n},u.current=!0,r.currentTarget.setPointerCapture(r.pointerId)},onPointerMove:r=>{let n=o.current;if(!n)return;r.preventDefault();let i=qr(n.bottom+n.y-r.clientY,t,n.height);n.value=i,e.current&&(e.current.style.bottom=`${i}px`)},onPointerUp:r=>{let n=o.current;n&&(o.current=null,u.current=!1,r.currentTarget.releasePointerCapture(r.pointerId),r.currentTarget.blur(),l(Math.round(n.value)))},onPointerCancel:()=>{o.current=null,u.current=!1,e.current&&(e.current.style.bottom=`${a}px`)},onLostPointerCapture:()=>{o.current&&(o.current=null,u.current=!1,e.current&&(e.current.style.bottom=`${a}px`))},onDoubleClick:()=>l(qr(68,t,e.current?.offsetHeight||140)),onKeyDown:r=>{(r.key==="ArrowUp"||r.key==="ArrowDown")&&(r.preventDefault(),r.stopPropagation(),l(qr(a+(r.key==="ArrowUp"?8:-8),t,e.current?.offsetHeight||140)))},children:(0,lo.jsxs)("svg",{width:10,height:14,viewBox:"0 0 10 14",fill:"currentColor","aria-hidden":"true",children:[(0,lo.jsx)("circle",{cx:3,cy:3,r:1.25}),(0,lo.jsx)("circle",{cx:7,cy:3,r:1.25}),(0,lo.jsx)("circle",{cx:3,cy:7,r:1.25}),(0,lo.jsx)("circle",{cx:7,cy:7,r:1.25}),(0,lo.jsx)("circle",{cx:3,cy:11,r:1.25}),(0,lo.jsx)("circle",{cx:7,cy:11,r:1.25})]})})}/* @include player/translation-scheduler.js */
/* @include shared/zh-tts-chunks.js */
/* @include player/chinese-dubbing.js {"SEND_FN":"la"} */
/* @include shared/dub-volume-control.js {"REACT_NS":"w","JSX_NS":"y"} */
/* @include player/dub-volume-quick.js */
/* @include player/video-control-bar.js */
var y=$(be(),1),_l=new ji(zr),A0=40,aI=10;function k0({adapter:e,layout:a}){let[t,l]=(0,w.useState)(Mr(Ul)),[u,o]=(0,w.useState)([]),[r,n]=(0,w.useState)(Gi(e.cues)),[i,s]=(0,w.useState)(e.tracks),[p,g]=(0,w.useState)(e.message),[d,c]=(0,w.useState)(!1),[S,b]=(0,w.useState)({loading:!!e.nativeLoading,message:e.nativeMessage||"",label:e.nativeLabel||"\u7AD9\u70B9\u8BD1\u6587"}),[D,m]=(0,w.useState)(140),[f,h]=(0,w.useState)(-1),[L,v]=(0,w.useState)(e.video.paused),[R,M]=(0,w.useState)(!0),[B,ne]=(0,w.useState)("transcript"),[U,je]=(0,w.useState)(null),[ka,ld]=(0,w.useState)(null),[R0,ud]=(0,w.useState)(null),[O0,od]=(0,w.useState)(!1),[z0,qc]=(0,w.useState)(""),[rd,q0]=(0,w.useState)(!1),[Ur,ga]=(0,w.useState)(""),[nd,uo]=(0,w.useState)(!1),[U0,id]=(0,w.useState)(0),[Nr,oo]=(0,w.useState)(""),[ro,Fl]=(0,w.useState)(!1),[wlSpOpen,wlSetSpOpen]=(0,w.useState)(!1),[wlHelpOpen,wlSetHelpOpen]=(0,w.useState)(!1),[wlDubOn,wlSetDubOn]=(0,w.useState)(!1),[wlDubSpeaking,wlSetDubSpeaking]=(0,w.useState)(!1),[wlDubVoice,wlSetDubVoice]=(0,w.useState)(""),wlDubRef=(0,w.useRef)(null),[wlCopiedAll,wlSetCopiedAll]=(0,w.useState)(!1),wlCopyAllTimer=(0,w.useRef)(null),wlTrWorkers=(0,w.useRef)(0),wlTrFastWorkers=(0,w.useRef)(0),wlTrSummary=(0,w.useRef)(""),wlTrPending=(0,w.useRef)(new Set()),wlTrSkipped=(0,w.useRef)(new Set()),wlTrSeekTimer=(0,w.useRef)(null),wlTrLastIdx=(0,w.useRef)(-1),wlHelpPopRef=(0,w.useRef)(null),wlHelpBtnRef=(0,w.useRef)(null),wlPhraseAnchorRef=(0,w.useRef)(null),wlSuppressClickUntil=(0,w.useRef)(0),[wlHud,wlSetHud]=(0,w.useState)(null),[wlBoosting,wlSetBoosting]=(0,w.useState)(!1),[wlLiveRate,wlSetLiveRate]=(0,w.useState)(1),wlSpPopRef=(0,w.useRef)(null),wlSpBtnRef=(0,w.useRef)(null),wlSpSaveTimer=(0,w.useRef)(null),[Ze,N0]=(0,w.useState)({left:0,top:0,width:0,height:0}),[Uc,H0]=(0,w.useState)({left:0,top:0}),[dd,P0]=(0,w.useState)(!!document.fullscreenElement),[wlPlayerBox,wlSetPlayerBox]=(0,w.useState)(null),[wlNativePeek,wlSetNativePeek]=(0,w.useState)(!1),V=(0,w.useMemo)(()=>new Qi(e.video),[e]),sd=(0,w.useRef)(null),Fa=(0,w.useRef)(r);Fa.current=r;let Ue=(0,w.useRef)(t);Ue.current=t;let Ga=(0,w.useRef)(0),At=(0,w.useRef)(!1),fd=(0,w.useRef)(!1),no=(0,w.useRef)(0),Hr=(0,w.useRef)(!1),Gl=(0,w.useRef)(void 0),Nc=(0,w.useRef)(null),cd=(0,w.useRef)(null),pd=(0,w.useRef)(!1),md=(0,w.useRef)(null),io=(0,w.useRef)(null),so=(0,w.useRef)(null);(0,w.useEffect)(()=>{if(!ro)return;let x=A=>{let z=A.composedPath();io.current&&z.includes(io.current)||so.current&&z.includes(so.current)||Fl(!1)},I=A=>{A.key==="Escape"&&Fl(!1)},k=A=>{let z=A.composedPath();io.current&&z.includes(io.current)||so.current&&z.includes(so.current)||Fl(!1)};return document.addEventListener("pointerdown",x,!0),document.addEventListener("keydown",I,!0),document.addEventListener("focusin",k,!0),()=>{document.removeEventListener("pointerdown",x,!0),document.removeEventListener("keydown",I,!0),document.removeEventListener("focusin",k,!0)}},[ro]),(0,w.useEffect)(()=>V.setHoverProbe(()=>Ue.current.enabled&&(fd.current||pd.current)),[V]),(0,w.useEffect)(()=>{let x=md.current;if(!x)return;let wlLeaveTimer=0,wlWordOrCard=el=>!!el?.closest(".caption-anchor .word-token, .caption-anchor .hover-card"),I=A=>{let z=A.target instanceof Element?A.target:null;if(wlWordOrCard(z)){clearTimeout(wlLeaveTimer),pd.current=!0}else if(pd.current){clearTimeout(wlLeaveTimer),wlLeaveTimer=setTimeout(()=>{pd.current=!1,V.update?.()},120)}},k=A=>{let z=A.target instanceof Element?A.target:null,pe=A.relatedTarget instanceof Element?A.relatedTarget:null;wlWordOrCard(z)&&!wlWordOrCard(pe)&&(clearTimeout(wlLeaveTimer),wlLeaveTimer=setTimeout(()=>{pd.current=!1,V.update?.()},120))};return x.addEventListener("pointerover",I,!0),x.addEventListener("pointerout",k,!0),()=>{clearTimeout(wlLeaveTimer),x.removeEventListener("pointerover",I,!0),x.removeEventListener("pointerout",k,!0)}},[V]),(0,w.useEffect)(()=>{Ga.current++,uo(!1),At.current=!1,wlTrWorkers.current=0,wlTrFastWorkers.current=0,wlTrSummary.current="",wlTrPending.current.clear(),wlTrSkipped.current.clear(),clearTimeout(wlTrSeekTimer.current)},[t.enabled,t.model.enabled,t.model.model,t.model.baseUrl,t.model.reasoningEffort,t.model.provider,t.model.temperature,t.model.jsonMode]);let fo=(0,w.useMemo)(()=>new Map(u.map(x=>[x.id,x])),[u]),Pr=(0,w.useMemo)(()=>r.map(x=>Vi(x,t.translationSource)),[r,t.translationSource]),Vl=Pr[f],hd=(0,w.useMemo)(()=>r.map(x=>`${x.id}:${x.text}`).join(`
`),[r]),gd=[t.model.provider,t.model.baseUrl,t.model.model,t.model.reasoningEffort,t.model.temperature,t.model.jsonMode].join("|"),Ld=(0,w.useRef)(null),xd=qr(t.subtitleBottom,Ze.height,D);
const [wlDubVolume, wlChangeDubVolume] = wlUseDubVolume(t.tts?.duckVolume, la, l, ga);
(0,w.useEffect)(()=>{let wlD=wlCreateChineseDubber(e.video,{ttsConfig:Ue.current?.tts,getLoop:()=>!!Ue.current?.loop,getPauseLock:()=>!!(Ue.current?.autoPause||V.hovering||V.hoverPaused),onNotice:ga,onStateChange:st=>{wlSetDubSpeaking(!!st.speaking);if(st.voiceName)wlSetDubVoice(st.voiceName)}});return wlDubRef.current=wlD,()=>{wlD.dispose(),wlDubRef.current=null}},[e.video]),(0,w.useEffect)(()=>{wlDubRef.current?.setTtsConfig({...t.tts,duckVolume:wlDubVolume})},[t.tts,wlDubVolume]),(0,w.useEffect)(()=>{!t.enabled&&wlDubOn&&(wlSetDubOn(!1),wlDubRef.current?.setEnabled(!1,[],-1))},[t.enabled,wlDubOn]),(0,w.useEffect)(()=>{wlDubRef.current?.syncCue(Pr,f)},[Pr,f,wlDubOn]);let wlToggleDub=()=>{let next=!wlDubOn;wlSetDubOn(next);let dub=wlDubRef.current;if(next){dub?.setTtsConfig({...t.tts,duckVolume:wlDubVolume});dub?.setEnabled(!0,Pr,f);let info=dub?.getEngineInfo?.(),hasZh=Pr.some(c=>!!wlCueZhText(c)),engLabel=info?.engine==="volcengine"?"豆包 3.0 语音":info?.engine==="edge-neural"?"微软神经语音":"在线中文语音",dvPct=wlDubVolume,volLabel=dvPct===0?"原声已静音":dvPct>=100?"保留原声":`原声 ${dvPct}%`;hasZh?ga(`已开启听中文（${engLabel} · ${volLabel}）`):ga(t.translationSource==="native"&&S.loading?"已开启听中文 · 译文加载后自动朗读":"已开启听中文 · 暂无中文译文，请先切换顶部「AI」翻译")}else dub?.setEnabled(!1,Pr,f),ga("已关闭听中文 · 临时语音缓存已清理")};(0,w.useEffect)(()=>{let x=!0,wlSettingsRefresh=0;
const I=()=>{
  const wlRequest=++wlSettingsRefresh;
  return Promise.all([la({type:"settings:get"}),la({type:"words:list"})])
    .then(([A,z])=>{if(x&&wlRequest===wlSettingsRefresh){l(A);o(z);c(!0)}})
    .catch(A=>{if(x&&wlRequest===wlSettingsRefresh)ga(A.message)});
};
I();let k=s0(()=>{I()});return()=>{x=!1,k()}},[]),(0,w.useEffect)(()=>{_l.initialize().then(()=>q0(!0)).catch(()=>ga("\u79BB\u7EBF\u8BCD\u5178\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u6269\u5C55"))},[]),(0,w.useEffect)(()=>{let x=e.cues,I=A=>A.map(z=>`${z.id}:${z.start}:${z.end}:${z.text}`).join(`
`),k=I(e.cues);return e.onChange=()=>{if(!Hr.current&&e.cues.length&&e.cues!==x){x=e.cues,n(z=>{let pe=new Map(z.map(ie=>[ie.id,ie])),te=new Map(z.filter(ie=>ie.aiTranslation).map(ie=>[ie.text,ie.aiTranslation]));return Gi(e.cues).map(ie=>{let nt=pe.get(ie.id),de=nt?.text===ie.text?nt.aiTranslation:void 0;return{...ie,aiTranslation:de??te.get(ie.text)}})});let A=I(e.cues);A!==k&&(k=A,V.setCues(e.cues))}b({loading:!!e.nativeLoading,message:e.nativeMessage||"",label:e.nativeLabel||"\u7AD9\u70B9\u8BD1\u6587"}),s([...e.tracks]),g(e.message)},V.onChange=(A,z)=>{h(A),v(z)},e.cues.length&&(n(Gi(e.cues)),V.setCues(e.cues)),()=>{e.onChange=()=>{},V.dispose(),Ga.current++,no.current++,clearTimeout(Gl.current),wlTrWorkers.current=0,wlTrFastWorkers.current=0,wlTrSummary.current="",wlTrPending.current.clear(),clearTimeout(wlTrSeekTimer.current)}},[e,V]),(0,w.useEffect)(()=>{V.configure({enabled:t.enabled,hoverPause:t.enabled&&t.hoverPause,autoPause:t.enabled&&t.autoPause,loop:t.enabled&&t.loop})},[t.enabled,t.hoverPause,t.autoPause,t.loop,V]),(0,w.useEffect)(()=>{a.set(R,t.sidebarWidth,t.enabled,t.bottomControls!==!1,wlNativePeek)},[R,t.sidebarWidth,t.enabled,t.bottomControls,wlNativePeek,a]),(0,w.useEffect)(()=>{wlSetNativePeek(!1)},[e.source.id,t.bottomControls]),(0,w.useEffect)(()=>{e.setActive?.(d&&t.enabled)},[e,d,t.enabled]),(0,w.useEffect)(()=>{let x=cd.current;if(!x)return;let I=new ResizeObserver(()=>m(x.offsetHeight));return I.observe(x),m(x.offsetHeight),()=>I.disconnect()},[Ze.height,t.enabled,t.showCaptions]),(0,w.useEffect)(()=>{t.enabled&&t.translationSource==="native"&&r.length&&!Hr.current&&e.loadNativeTranslation?.()},[e,hd,t.enabled,t.translationSource]),(0,w.useEffect)(()=>{if(!d||!r.length)return;let x=!0,I=Fa.current,k=Ld.current!==null&&Ld.current!==gd;return Ld.current=gd,k&&(n(A=>A.map(z=>({...z,aiTranslation:void 0}))),oo("")),la({type:"ai:translations:get",videoId:e.source.id,cues:I.map(({id:A,text:z})=>({id:A,text:z}))}).then(A=>{x&&(n(z=>z.map(pe=>A[pe.id]?{...pe,aiTranslation:A[pe.id]}:pe)),id(Math.min(1,Object.keys(A).length/Math.max(1,I.length))))}).catch(A=>{x&&oo(A.message)}),()=>{x=!1}},[d,e,hd,gd]),(0,w.useEffect)(()=>{let x=()=>{let isFs=!!document.fullscreenElement,de=e.video.getBoundingClientRect();N0(it=>isFs?it.left===de.left&&it.top===de.top&&it.width===de.width&&it.height===de.height?it:{left:de.left,top:de.top,width:de.width,height:de.height}:it.width===de.width&&it.height===de.height?it:{...it,width:de.width,height:de.height});let Ma=Math.round(de.left+window.scrollX),Da=Math.round(de.top+window.scrollY);H0(it=>it.left===Ma&&it.top===Da?it:{left:Ma,top:Da});let wlPel=e.video.closest("#movie_player, .demo-video-wrap")||e.video,wlPr=wlPel.getBoundingClientRect(),wlPl=Math.round(wlPr.left+window.scrollX),wlPt=Math.round(wlPr.top+window.scrollY),wlW=Math.round(wlPr.width),wlH=Math.round(wlPr.height);wlSetPlayerBox(it=>isFs?it&&it.left===wlPr.left&&it.top===wlPr.top&&it.width===wlW&&it.height===wlH?it:{left:wlPr.left,top:wlPr.top,width:wlW,height:wlH,pageLeft:wlPl,pageTop:wlPt}:it&&it.width===wlW&&it.height===wlH&&it.pageLeft===wlPl&&it.pageTop===wlPt?it:{left:wlPr.left,top:wlPr.top,width:wlW,height:wlH,pageLeft:wlPl,pageTop:wlPt})},I=0,k=()=>{cancelAnimationFrame(I),I=requestAnimationFrame(x)},A=()=>{P0(!!document.fullscreenElement),k()},z=new ResizeObserver(k);z.observe(e.video);let pe=e.video.closest(".html5-video-player, .demo-video-wrap"),te=new ResizeObserver(k);pe&&te.observe(pe),window.addEventListener("resize",k),window.addEventListener("scroll",k,{passive:!0}),window.addEventListener("orientationchange",k),document.addEventListener("fullscreenchange",A),document.addEventListener("yt-navigate-finish",k),document.addEventListener("yt-page-data-updated",k),document.addEventListener("yt-player-updated",k);let ie=[0,80,200,450,900,1600].map(de=>window.setTimeout(k,de)),nt=window.setInterval(()=>{!document.hidden&&Ue.current.enabled&&k()},1e3);return x(),()=>{z.disconnect(),te.disconnect(),ie.forEach(clearTimeout),clearInterval(nt),cancelAnimationFrame(I),window.removeEventListener("resize",k),window.removeEventListener("scroll",k),window.removeEventListener("orientationchange",k),document.removeEventListener("fullscreenchange",A),document.removeEventListener("yt-navigate-finish",k),document.removeEventListener("yt-page-data-updated",k),document.removeEventListener("yt-player-updated",k)}},[e]),(0,w.useEffect)(()=>{!rd||!r.length||_l.prefetch(r.slice(Math.max(0,f-2),Math.max(15,f+10)).flatMap(x=>zi(x.text).filter(I=>I.word).map(I=>I.text))).catch(()=>{})},[rd,r,f]),(0,w.useEffect)(()=>{if(!Ur)return;let x=setTimeout(()=>ga(""),3200);return()=>clearTimeout(x)},[Ur]);let ge=(0,w.useCallback)(x=>{l(I=>({...I,...x})),la({type:"settings:set",patch:x}).then(()=>la({type:"settings:get"})).then(l).catch(I=>ga(I.message))},[]);(0,w.useEffect)(()=>{let x=I=>{if(!Ue.current.enabled||I.repeat||I.altKey||I.ctrlKey||I.metaKey)return;let k=I.composedPath()[0];if(k?.isContentEditable||/INPUT|TEXTAREA|SELECT/.test(k?.tagName)||k?.closest('[role="textbox"]'))return;let A=I.key.toLowerCase(),z={a:()=>V.previous(),s:()=>V.replay(),d:()=>V.next(),w:()=>V.toggle(),q:()=>ge({autoPause:!Ue.current.autoPause}),l:()=>ge({loop:!Ue.current.loop})};z[A]&&(I.preventDefault(),I.stopImmediatePropagation(),z[A]())};return window.addEventListener("keydown",x,!0),()=>window.removeEventListener("keydown",x,!0)},[V,ge]),(0,w.useEffect)(()=>{if(!wlSpOpen)return;let x=A=>{let z=A.composedPath();wlSpPopRef.current&&z.includes(wlSpPopRef.current)||wlSpBtnRef.current&&z.includes(wlSpBtnRef.current)||wlSetSpOpen(!1)},I=A=>{A.key==="Escape"&&wlSetSpOpen(!1)};return document.addEventListener("pointerdown",x,!0),document.addEventListener("keydown",I,!0),()=>{document.removeEventListener("pointerdown",x,!0),document.removeEventListener("keydown",I,!0)}},[wlSpOpen]),(0,w.useEffect)(()=>{let x=new Ji(e.video,{...Ue.current.speed,enabled:!!(Ue.current.enabled&&Ue.current.speed.enabled)},{onToast:ga,onHudChange:wlSetHud,onBoostChange:(b,rt)=>{wlSetBoosting(b),wlSetLiveRate(rt)},onBaseSpeedChange:I=>{let k={...Ue.current.speed,baseSpeed:I};wlSetLiveRate(I),l(A=>({...A,speed:k})),clearTimeout(wlSpSaveTimer.current),wlSpSaveTimer.current=setTimeout(()=>{la({type:"settings:set",patch:{speed:k}}).catch(()=>{})},220)},onRateApplied:()=>V.resync()});return sd.current=x,()=>{clearTimeout(wlSpSaveTimer.current),x.dispose(),sd.current=null}},[e,V]),(0,w.useEffect)(()=>{sd.current?.setSettings({...t.speed,enabled:!!(t.enabled&&t.speed.enabled)}),wlBoosting||wlSetLiveRate(eo(t.speed.baseSpeed))},[t.enabled,t.speed,wlBoosting]);let Sd=(0,w.useCallback)((x,I,k)=>{clearTimeout(Gl.current),I=Vi(I,Ue.current.translationSource);let A=_l.lemma(x),z={word:x,cue:I,lemma:A,entry:_l.lookupSync(x),rect:k.getBoundingClientRect()};je(z),V.hover(!0,I),z.entry||_l.lookup(x).then(pe=>je(te=>te?.word===x&&te.cue.id===I.id?{...te,entry:pe}:te))},[V]),Hc=(0,w.useCallback)(()=>{clearTimeout(Gl.current),Gl.current=setTimeout(()=>{je(null),fd.current||V.hover(!1)},120)},[V]);(0,w.useEffect)(()=>{if(!wlHelpOpen)return;let x=A=>{let z=A.composedPath();wlHelpPopRef.current&&z.includes(wlHelpPopRef.current)||wlHelpBtnRef.current&&z.includes(wlHelpBtnRef.current)||wlSetHelpOpen(!1)},I=A=>{A.key==="Escape"&&wlSetHelpOpen(!1)};return document.addEventListener("pointerdown",x,!0),document.addEventListener("keydown",I,!0),()=>{document.removeEventListener("pointerdown",x,!0),document.removeEventListener("keydown",I,!0)}},[wlHelpOpen]),(0,w.useEffect)(()=>{let x=md.current;if(!x)return;let I="",drag=null;let paintDrag=()=>{if(!drag)return;let lo=Math.min(drag.startIdx,drag.endIdx),hi=Math.max(drag.startIdx,drag.endIdx);drag.scope.querySelectorAll(".word-token").forEach(btn=>{let idx=Number(btn.dataset.tokenIdx);btn.classList.toggle("is-phrase-picking",drag.moved&&idx>=lo&&idx<=hi)})};let clearDrag=()=>{drag?.scope?.querySelectorAll(".word-token.is-phrase-picking").forEach(btn=>btn.classList.remove("is-phrase-picking"));drag=null};let onDown=z=>{if(z.button!==0||z.shiftKey)return;let pe=z.target instanceof Element?z.target:null;let te=pe?.closest(".word-token");if(!te)return;let scope=te.closest(".caption-line.original-line, .cue-original");if(!scope)return;drag={cueId:te.dataset.cueId,startIdx:Number(te.dataset.tokenIdx),endIdx:Number(te.dataset.tokenIdx),scope,moved:!1}};let onUp=()=>{if(!drag)return;let d=drag;clearDrag();if(d.moved&&d.startIdx!==d.endIdx){wlSuppressClickUntil.current=Date.now()+260;let cue=Fa.current.find(Da=>Da.id===d.cueId);let phrase=cue&&wlBuildPhrase(cue.text,d.startIdx,d.endIdx);if(phrase){let rect=d.scope.getBoundingClientRect();Pc({word:phrase,cue:Vi(cue,Ue.current.translationSource),lemma:qi(phrase),isPhrase:!0,entry:null,rect})}}};let k=z=>{let pe=z.target instanceof Element?z.target:null;if(drag){let te=pe?.closest(".word-token");if(te&&te.dataset.cueId===drag.cueId&&drag.scope.contains(te)){let idx=Number(te.dataset.tokenIdx);if(idx!==drag.endIdx){drag.endIdx=idx;if(idx!==drag.startIdx){drag.moved=!0;je(null)}paintDrag()}}return}if(pe?.closest(".hover-card")){clearTimeout(Gl.current);return}let te=pe?.closest(".word-token");if(!te)return;let ie=te.dataset.word,nt=te.dataset.cueId,de=`${nt}:${ie}`;if(!ie||de===I)return;let Ma=Fa.current.find(Da=>Da.id===nt);Ma&&(I=de,Sd(ie,Ma,te))},A=z=>{if(drag)return;let pe=z.target instanceof Element?z.target:null;if((z.relatedTarget instanceof Element?z.relatedTarget:null)?.closest(".hover-card")){clearTimeout(Gl.current);return}pe?.closest(".word-token,.hover-card")&&(I="",Hc())};return x.addEventListener("pointerdown",onDown,!0),window.addEventListener("pointerup",onUp,!0),window.addEventListener("pointercancel",clearDrag,!0),x.addEventListener("pointerover",k,!0),x.addEventListener("pointermove",k,!0),x.addEventListener("pointerout",A,!0),()=>{clearDrag(),x.removeEventListener("pointerdown",onDown,!0),window.removeEventListener("pointerup",onUp,!0),window.removeEventListener("pointercancel",clearDrag,!0),x.removeEventListener("pointerover",k,!0),x.removeEventListener("pointermove",k,!0),x.removeEventListener("pointerout",A,!0)}},[Sd,Hc]);let Pc=(0,w.useCallback)(x=>{
        if(!x.isPhrase&&Date.now()<wlSuppressClickUntil.current)return;
        if(!x.isPhrase&&x.shiftKey&&x.tokenIdx!=null){
          let anc=wlPhraseAnchorRef.current;
          if(anc&&anc.cueId===x.cue.id&&anc.tokenIdx!==x.tokenIdx){
            let ph=wlBuildPhrase(x.cue.text,anc.tokenIdx,x.tokenIdx);
            wlPhraseAnchorRef.current=null;
            if(ph){x={word:ph,cue:x.cue,lemma:qi(ph),isPhrase:!0,entry:null,rect:x.rect}}
          }else{
            wlPhraseAnchorRef.current={cueId:x.cue.id,tokenIdx:x.tokenIdx};
            ga("已选短语起点，再按住 Shift 点击终点词即可解析短语");
            return;
          }
        }else if(!x.isPhrase&&x.tokenIdx!=null){
          wlPhraseAnchorRef.current={cueId:x.cue.id,tokenIdx:x.tokenIdx};
        }
        ++no.current,
        ud(null),
        qc(""),
        od(Ue.current.model.configured && Ue.current.model.enabled),
        ld({ ...x, detailRevision: no.current }),
        M(!0),
        ne("word"),je(null),V.hover(!0,V.cues[V.index]),V.pause(),x.isPhrase||x.entry||_l.lookup(x.word).then(I=>ld(k=>k?.word===x.word&&k.cue.id===x.cue.id?{...k,entry:I}:k))},[V]),_c=async x=>{try{let I=fo.get(x.lemma),k=Vi(Fa.current.find(z=>z.id===x.cue.id)||x.cue,Ue.current.translationSource),_fullCtx=wlResolveSentence(Fa.current.map(z=>Vi(z,Ue.current.translationSource)),k,x.word),_fullCue={...k,text:_fullCtx.text,translation:_fullCtx.translation||k.translation,start:_fullCtx.start,end:_fullCtx.end},_aiDef=ka?.word===x.word&&R0?(R0.definitions?.length?R0.definitions.map(d=>(d.partOfSpeech?`${d.partOfSpeech} `:"")+d.meaning).join("\n"):(R0.context?.partOfSpeech?`${R0.context.partOfSpeech} `:"")+(R0.context?.meaning||"")):"",_entry=x.entry||(_aiDef?{phonetic:"",translation:_aiDef}:null),A=I?{...I,definition:I.definition||_aiDef,contexts:[Ui(_fullCue,e.source)],updatedAt:Date.now()}:{...Bc(x.word,x.lemma,_entry,Ui(_fullCue,e.source)),tags:x.isPhrase||/\s/.test(x.word)?["短语"]:[]};await la({type:"words:save",word:A}),o(await la({type:"words:list"})),ga(I?"已保存这句新的学习语境":x.isPhrase?"已收藏短语，连同这句话一起":"已收藏，连同这句话一起")}catch(I){ga(I.message)}},_0=async x=>{let I=fo.get(x.lemma)||Bc(x.word,x.lemma,x.entry,Ui(x.cue,e.source));await la({type:"words:save",word:{...I,status:I.status==="known"?"learning":"known"}}),o(await la({type:"words:list"}))},Cd=(0,w.useCallback)(async x=>{let I=++no.current;if(ud(null),qc(""),!Ue.current.model.configured||!Ue.current.model.enabled){od(!1);return}od(!0);let k=wlResolveSentence(Fa.current,x.cue,x.word);try{let A=await la({type:"ai:analyze",word:x.word,sentence:k.text,previous:k.previousText,next:k.nextText});if(I===no.current)return A}catch(A){I===no.current&&qc(A.message)}finally{I===no.current&&od(!1)}},[]);(0,w.useEffect)(()=>{let x=!0;return ka&&Cd(ka).then(I=>{x&&I&&ud(I)}),()=>{x=!1}},[ka?.detailRevision,Cd]);let wlDispatchRef=(0,w.useRef)(null);
  let wlLaunchBatch=(0,w.useCallback)((plan,gen,manualTrigger=!1)=>{
    let mode=Array.isArray(plan)?"rolling":(plan?.mode||"rolling");
    let batch=Array.isArray(plan)?plan:(plan?.batch||[]);
    let chainNext=Array.isArray(plan)?!1:!!plan?.chainNext;
    if(!batch.length)return;
    wlTrWorkers.current++;
    if(mode==="fast")wlTrFastWorkers.current++;
    At.current=!0;
    uo(!0);
    for(let c of batch)wlTrPending.current.add(c.id);
    let wlPrevCtx=wlCollectPrevContext(Fa.current,batch);
    let wlTitle=(e.source.title||document.querySelector("h1.ytd-watch-metadata")?.textContent?.trim()||document.title.replace(/ - YouTube$/,"")||"").slice(0,120);
    let wlChannel=(e.source.channel||document.querySelector("ytd-channel-name #text a, ytd-channel-name yt-formatted-string a")?.textContent?.trim()||"").slice(0,60);
    let hadError=!1,gotCount=0;
    la({type:"ai:translate",cues:batch.map(({id:cid,text:txt})=>({id:cid,text:txt})),videoId:e.source.id,videoTitle:wlTitle,videoChannel:wlChannel,summary:wlTrSummary.current,prevContext:wlPrevCtx,wantSummary:!0}).then(res=>{
      if(gen!==Ga.current)return;
      if(typeof res?.summary==="string"&&res.summary.trim())wlTrSummary.current=res.summary.trim();
      let tr=res?.translations||{};
      gotCount=Object.keys(tr).length;
      if(gotCount){
        n(prev=>{
          let next=prev.map(c=>tr[c.id]?{...c,aiTranslation:tr[c.id]}:c);
          Fa.current=next;
          let done=next.reduce((acc,c)=>acc+(c.aiTranslation?1:0),0);
          id(next.length?done/next.length:0);
          return next;
        });
      }
      if(res?.error){
        hadError=!0;
        let all=Fa.current,done=all.filter(c=>c.aiTranslation||tr[c.id]).length;
        oo(`已保存 ${done}/${all.length} 句。${res.error}。继续时只翻译缺失的句子。`);
      }else{
        for(let c of batch)if(!tr[c.id])wlTrSkipped.current.add(c.id);
      }
    }).catch(err=>{
      hadError=!0;
      if(gen!==Ga.current)return;
      let all=Fa.current,done=all.filter(c=>c.aiTranslation).length;
      oo(`已保存 ${done}/${all.length} 句。${err.message}；可继续补译，不会从头开始。`);
    }).finally(()=>{
      for(let c of batch)wlTrPending.current.delete(c.id);
      if(gen!==Ga.current)return;
      wlTrWorkers.current=Math.max(0,wlTrWorkers.current-1);
      if(mode==="fast")wlTrFastWorkers.current=Math.max(0,wlTrFastWorkers.current-1);
      if(wlTrWorkers.current===0){
        At.current=!1;
        uo(!1);
      }
      // Never auto-chain after an error or empty batch (prevents infinite retry storms!)
      if(hadError||gotCount===0)return;
      let st=Ue.current;
      if(st.enabled&&st.translationSource==="ai"&&st.model.enabled&&st.model.configured){
        if(mode==="fast"&&chainNext&&(manualTrigger||(st.model.autoTranslate&&!V.video?.paused))){
          setTimeout(()=>wlDispatchRef.current?.(!1,{chainFromFast:!0}),0);
        }else if(st.model.autoTranslate){
          setTimeout(()=>wlDispatchRef.current?.(!1),0);
        }
      }
    });
  },[e,V]);
  let _r=(0,w.useCallback)((manual=!1,extraOpts={})=>{
    let st=Ue.current;
    if(!st.model.enabled){manual&&ga("请先在 AI 模型设置中启用翻译与解析");return}
    if(!st.model.configured){manual&&Hl("model");return}
    if(manual){
      oo("");
      wlTrSkipped.current.clear();
      st.translationSource!=="ai"&&ge({translationSource:"ai",showTranslation:!0});
    }
    let all=Fa.current;
    if(!all.length)return;
    let anchor=Math.max(0,V.index>=0?V.index:0);
    let doneCount=all.reduce((acc,c)=>acc+(c.aiTranslation?1:0),0);
    id(doneCount/all.length);
    let gen=Ga.current;
    let wlBlocked=wlTrSkipped.current.size?new Set([...wlTrPending.current,...wlTrSkipped.current]):wlTrPending.current;
    let plan=wlPlanNextTranslationBatch(all,anchor,wlBlocked,{
      manual,
      autoTranslate:!!st.model.autoTranslate,
      videoPaused:!!V.video?.paused,
      activeWorkers:wlTrWorkers.current,
      maxConcurrent:WL_TR_MAX_CONCURRENT,
      fastInFlight:wlTrFastWorkers.current>0,
      chainFromFast:!!extraOpts?.chainFromFast,
    });
    if(plan&&plan.batch.length){
      wlLaunchBatch(plan,gen,manual);
    }
  },[V,ge,wlLaunchBatch]);
  wlDispatchRef.current=_r;
  let wlToggleCueLoop=(0,w.useCallback)(idx=>{let next=!(Ue.current.loop&&V.index===idx);V.seek(idx),V.video?.paused&&V.toggle(),ge({loop:next})},[V,ge]);
  let wlReloadCaptions=(0,w.useCallback)(x=>{Hr.current=!1,e.load(x)},[e]);
  let wlManualTranslate=(0,w.useCallback)(()=>{_r(!0)},[_r]);
  (0,w.useEffect)(()=>{
    if(!t.enabled||t.translationSource!=="ai"||!t.model.enabled||!t.model.autoTranslate||!t.model.configured||!r.length)return;
    let anchor=f>=0?f:0;
    let jumped=wlTrLastIdx.current>=0&&Math.abs(anchor-wlTrLastIdx.current)>2;
    wlTrLastIdx.current=anchor;
    if(Nr){
      if(!jumped)return;
      oo("");
    }
    let all=Fa.current;
    let wlBlocked=wlTrSkipped.current.size?new Set([...wlTrPending.current,...wlTrSkipped.current]):wlTrPending.current;
    let covered=wlCountCoveredAhead(all,anchor,wlBlocked,WL_TR_LOOKAHEAD_CAP);
    if(covered>=WL_TR_LOOKAHEAD_TRIGGER)return;
    clearTimeout(wlTrSeekTimer.current);
    if(jumped){
      // 320ms seek debounce: rapid timeline scrubbing only translates the final destination!
      wlTrSeekTimer.current=setTimeout(()=>_r(!1),WL_TR_SEEK_DEBOUNCE);
    }else{
      _r(!1);
    }
    return()=>clearTimeout(wlTrSeekTimer.current);
  },[f,hd,Nr,t.enabled,t.translationSource,t.model.enabled,t.model.autoTranslate,t.model.configured,r.length,_r]);let F0=async x=>{if(!x)return;if(x.size>8e6){ga("\u5B57\u5E55\u6587\u4EF6\u8BF7\u5C0F\u4E8E 8MB");return}let I=Wu(Mc(await x.text()));if(!I.length){ga("\u672A\u627E\u5230\u5B57\u5E55\u65F6\u95F4\u8F74\uFF0C\u8BF7\u9009\u62E9 SRT \u6216 VTT \u6587\u4EF6");return}Ga.current++,uo(!1),At.current=!1,Hr.current=!0,e.cues=I,V.setCues(I),n(I),ld(null),je(null),ne("transcript"),g(""),ga(`\u5DF2\u5BFC\u5165 ${I.length} \u6761\u5B57\u5E55`)},Fc={dictionary:_l,saved:fo,settings:t,showWord:Sd,selectWord:Pc,ready:rd},yd=U?fo.get(U.lemma):void 0,G0={"--original-size":`${t.originalSize}px`,"--translated-size":`${t.translatedSize}px`,"--original-font":t.originalFont,"--translated-font":t.translatedFont,"--original-weight":t.originalWeight,"--translated-weight":t.translatedWeight,"--caption-bg":`rgba(14,17,22,${t.backgroundOpacity/100})`,"--scrim-opacity":t.backgroundOpacity/100,"--cinema-text":t.cinemaTextColor||"#ffffff","--cinema-outline":t.cinemaOutlineColor||"#000000","--cinema-outline-width":`${t.cinemaOutlineWidth??3.2}px`,"--caption-radius":`${t.captionRadius}px`,"--caption-padding":`${t.captionPadding}px`};return(0,y.jsxs)("div",{className:"wordlight-ui","data-theme":t.uiTheme,"data-palette":t.uiPalette||"cobalt",ref:md,style:{"--panel-width":`${t.sidebarWidth}px`,"--highlight-unknown":t.unknownHighlightColor,"--highlight-saved":t.savedHighlightColor},children:[t.enabled?(0,y.jsxs)(y.Fragment,{children:[(t.showCaptions!==!1||wlHud)&&Ze.width>150&&Ze.height>0&&(0,y.jsxs)("div",{className:`caption-stage${dd?" fullscreen":""}`,"data-background":t.captionBackground,style:{left:dd?Ze.left:Uc.left,top:dd?Ze.top:Uc.top,width:Ze.width,height:Ze.height,...G0},children:[wlHud&&(0,y.jsx)(WlSpeedHud,{hud:wlHud}),t.showCaptions!==!1&&(0,y.jsxs)("div",{className:"caption-anchor",ref:cd,style:{bottom:xd},children:[Vl&&(0,y.jsxs)("div",{className:"caption-content","data-testid":"caption",children:[(0,y.jsx)("div",{className:"caption-line original-line",children:(0,y.jsx)($i,{cue:Vl,...Fc})}),t.showTranslation&&Vl.translation!==""&&(0,y.jsx)("div",{className:`caption-line translated-line ${Vl.translation?"":"muted"}`,children:Vl.translation||(t.translationSource==="native"?S.loading?"\u6B63\u5728\u8BFB\u53D6\u7AD9\u70B9\u8BD1\u6587\u2026":S.message||"\u7AD9\u70B9\u6682\u65E0\u8BD1\u6587\uFF0C\u53EF\u5207\u6362 AI \u8BD1\u6587":nd?"\u6B63\u5728\u7FFB\u8BD1\u8FD9\u6BB5\u5B57\u5E55\u2026":t.model.configured?Nr?"AI \u7FFB\u8BD1\u4E2D\u65AD\uFF0C\u70B9\u51FB\u201CAI \u7FFB\u8BD1\u201D\u7EE7\u7EED":"\u70B9\u51FB AI \u7FFB\u8BD1\uFF0C\u6216\u5F00\u542F\u81EA\u52A8\u9884\u8BD1":"\u914D\u7F6E\u6A21\u578B\u540E\uFF0C\u5F00\u542F AI \u8BD1\u6587")}),(0,y.jsxs)("div",{className:"caption-toolbar",children:[(0,y.jsx)(T0,{anchor:cd,bottom:xd,videoHeight:Ze.height,dragging:fd,onChange:x=>ge({subtitleBottom:x})}),(0,y.jsx)("span",{className:"caption-toolbar-sep","aria-hidden":"true"}),(0,y.jsx)("button",{type:"button",className:"caption-hide-button",title:"关闭插件字幕","aria-label":"关闭插件字幕",onClick:()=>{ge({showCaptions:!1}),ga("插件字幕已关闭，点顶部字幕按钮恢复")},children:(0,y.jsx)(ql,{size:11})})]})]}),U&&(0,y.jsx)(WlHoverCard,{hover:U,isSaved:yd,onSave:_c,onDetail:Pc,style:{left:Math.max(12,Math.min(Ze.width-316,U.rect.left-Ze.left-30)),...Vl&&Ze.height-Math.min(t.subtitleBottom,Math.max(0,Ze.height-D-8))-D<240?{top:"calc(100% + 12px)",bottom:"auto"}:{bottom:Vl?void 0:80}}})]})]}),t.bottomControls!==!1&&wlPlayerBox&&(0,y.jsx)(WlVideoControlBar,{video:e.video,controller:V,cues:Pr,savedWords:u,videoId:e.source.id,box:wlPlayerBox,isFullscreen:dd,isYouTube:e.source.platform==="youtube",nativePeek:wlNativePeek,onToggleNativePeek:()=>wlSetNativePeek(x=>!x),showCaptions:t.showCaptions!==!1,onToggleCaptions:()=>{let x=t.showCaptions!==!1;ge({showCaptions:!x}),ga(x?"插件字幕已关闭，点 CC 按钮恢复":"插件字幕已显示")},speedRate:t.speed.enabled?wlBoosting?wlLiveRate:t.speed.baseSpeed:e.video?.playbackRate||1,onSelectSpeed:r=>{t.speed.enabled&&sd.current?sd.current.setBaseSpeed(r):e.video&&(e.video.playbackRate=r)},onToast:ga}),!R&&(0,y.jsxs)("button",{className:"launch-pill",onClick:()=>M(!0),children:[(0,y.jsx)(zc,{small:!0}),(0,y.jsx)("span",{className:"pill-separator"}),r.length?"\u7EE7\u7EED\u5B66\u4E60":"\u8BFB\u53D6\u5B57\u5E55",(0,y.jsx)(Vu,{size:15})]}),R&&(0,y.jsxs)("aside",{className:"learning-panel","aria-label":"Wordlight \u5B66\u4E60\u4FA7\u680F",children:[(0,y.jsx)(WlPanelResizeHandle,{width:t.sidebarWidth,rootRef:md,layout:a,enabled:t.enabled,onCommit:w=>ge({sidebarWidth:w})}),(0,y.jsxs)("header",{className:"panel-header",children:[(0,y.jsx)(zc,{small:!0}),(0,y.jsxs)("div",{className:"header-actions",children:[(0,y.jsx)(b0,{source:t.translationSource,onChange:x=>{ge({translationSource:x}),x==="ai"&&_r(!0)},translating:nd,progress:U0,loading:S.loading,label:S.label,message:S.message,retry:()=>e.loadNativeTranslation?.(!0)}),(0,y.jsxs)(_e,{label:"\u6253\u5F00\u751F\u8BCD\u672C",onClick:()=>Hl("library"),children:[(0,y.jsx)(il,{size:18}),(0,y.jsx)("span",{className:"count-dot",children:u.filter(x=>x.status==="learning").length||""})]}),(0,y.jsx)(_e,{label:t.showCaptions===!1?"显示插件字幕":"关闭插件字幕",className:`caption-toggle${t.showCaptions===!1?" is-off":""}`,onClick:()=>{let x=t.showCaptions!==!1;ge({showCaptions:!x}),ga(x?"插件字幕已关闭，点顶部字幕按钮恢复":"插件字幕已显示")},children:(0,y.jsx)("span",{className:"caption-cc",children:"CC"})}),(0,y.jsx)("span",{className:"appearance-toggle",ref:so,children:(0,y.jsx)(_e,{label:"\u5B57\u5E55\u5916\u89C2\u8BBE\u7F6E",active:ro,onClick:()=>Fl(!ro),children:(0,y.jsx)(wr,{size:18})})}),(0,y.jsx)(_e,{label:"\u6536\u8D77\u4FA7\u680F",onClick:()=>M(!1),children:(0,y.jsx)(Ir,{size:18})})]})]}),(0,y.jsxs)("div",{className:"wl-tabs-row",children:[(0,y.jsxs)("div",{className:"panel-tabs",role:"tablist",children:[(0,y.jsxs)("button",{role:"tab","aria-selected":B==="transcript",className:B==="transcript"?"selected":"",onClick:()=>ne("transcript"),children:["全部字幕",(0,y.jsx)("span",{children:r.length||"—"})]}),(0,y.jsx)("button",{role:"tab","aria-selected":B==="word",className:B==="word"?"selected":"",onClick:()=>ne("word"),children:"单词详情"})]}),B==="transcript"&&(0,y.jsxs)("div",{className:"wl-tabs-tools",children:[(0,y.jsx)(_e,{label:wlCopiedAll?"已复制全部原文":"复制全部字幕原文",active:wlCopiedAll,onClick:()=>{let lines=(Pr||[]).map(x=>(x.text||"").trim()).filter(Boolean);if(!lines.length){ga("当前暂无可复制的字幕");return}let payload=lines.join("\n");let done=()=>{wlSetCopiedAll(!0),clearTimeout(wlCopyAllTimer.current),wlCopyAllTimer.current=setTimeout(()=>wlSetCopiedAll(!1),1500),ga(`已复制全部 ${lines.length} 条字幕原文`)};if(navigator.clipboard?.writeText){navigator.clipboard.writeText(payload).then(done).catch(()=>{try{let ta=document.createElement("textarea");ta.value=payload,ta.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(ta),ta.select(),document.execCommand("copy"),ta.remove(),done()}catch{ga("复制失败，请检查剪贴板权限")}})}else{try{let ta=document.createElement("textarea");ta.value=payload,ta.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(ta),ta.select(),document.execCommand("copy"),ta.remove(),done()}catch{ga("复制失败，请检查剪贴板权限")}}},children:wlCopiedAll?(0,y.jsx)("svg",{width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",children:(0,y.jsx)("path",{d:"M3.5 8.5L6.5 11.5L12.5 4.5"})}):(0,y.jsx)("svg",{width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,y.jsx)("rect",{x:5.5,y:5.5,width:8,height:8,rx:1.5}),(0,y.jsx)("path",{d:"M3.5 10.5H3a1.5 1.5 0 0 1-1.5-1.5V3A1.5 1.5 0 0 1 3 1.5h6A1.5 1.5 0 0 1 10.5 3v.5"})]})}),(0,y.jsx)(_e,{label:"重新读取字幕",onClick:()=>{Hr.current=!1,e.load("en",!0)},children:(0,y.jsx)(ju,{size:13})})]})]}),ro&&(0,y.jsxs)("div",{className:"appearance-popover",ref:io,children:[(0,y.jsxs)("div",{className:"section-label",children:["\u8BA9\u5B57\u5E55\u9002\u5408\u4F60\u7684\u773C\u775B",(0,y.jsx)(_e,{label:"\u5173\u95ED\u5916\u89C2\u8BBE\u7F6E",onClick:()=>Fl(!1),children:(0,y.jsx)(ql,{size:14})})]}),(0,y.jsxs)("div",{className:"theme-picker",children:[(0,y.jsx)("span",{children:"\u754C\u9762\u4E3B\u9898"}),(0,y.jsxs)("div",{role:"radiogroup","aria-label":"\u754C\u9762\u4E3B\u9898",children:[(0,y.jsx)("button",{role:"radio","aria-checked":t.uiTheme==="light",className:t.uiTheme==="light"?"selected":"",onClick:()=>ge({uiTheme:"light"}),children:"\u6E05\u6DE1"}),(0,y.jsx)("button",{role:"radio","aria-checked":t.uiTheme==="dark",className:t.uiTheme==="dark"?"selected":"",onClick:()=>ge({uiTheme:"dark"}),children:"\u6DF1\u8272"})]})]}),(0,y.jsxs)("div",{className:"wl-palette-picker",children:[(0,y.jsx)("span",{children:"界面风格"}),(0,y.jsx)("div",{className:"wl-palette-row",role:"radiogroup","aria-label":"界面风格主题",children:[["cobalt","汽水蓝","#2563eb"],["vibrant","霓虹块","#39ff14"],["skeuo","拟物风","#8b4513"],["inclusive","高对比","#003366"],["hero","星云紫","#6366f1"]].map(([pid,lbl,dot])=>(0,y.jsxs)("button",{type:"button",role:"radio","aria-checked":(t.uiPalette||"cobalt")===pid,className:`wl-pal-btn${(t.uiPalette||"cobalt")===pid?" is-active":""}`,onClick:()=>ge({uiPalette:pid}),children:[(0,y.jsx)("i",{className:"wl-pal-dot",style:{background:dot}}),lbl]},pid))})]}),(0,y.jsxs)("div",{className:"subtitle-controls",children:[(0,y.jsx)("span",{className:"section-label",children:"\u5B57\u5E55\u4E0E\u64AD\u653E"}),(0,y.jsxs)("div",{className:"subtitle-controls-row",children:[(0,y.jsx)(_e,{label:"\u4E0A\u4E00\u53E5 A",onClick:()=>V.previous(),children:(0,y.jsx)(Vu,{size:17})}),(0,y.jsx)(_e,{label:L?"\u64AD\u653E W":"\u6682\u505C W",onClick:()=>V.toggle(),children:L?(0,y.jsx)(Tt,{size:15}):(0,y.jsx)(Yu,{size:15})}),(0,y.jsx)(_e,{label:"\u91CD\u64AD\u5F53\u524D\u53E5 S",onClick:()=>V.replay(),children:(0,y.jsx)(Tr,{size:16})}),(0,y.jsx)(_e,{label:"\u4E0B\u4E00\u53E5 D",onClick:()=>V.next(),children:(0,y.jsx)(xr,{size:17})}),(0,y.jsx)("span",{className:"tool-divider"}),(0,y.jsxs)(_e,{label:"\u53E5\u672B\u81EA\u52A8\u6682\u505C Q",active:t.autoPause,onClick:()=>ge({autoPause:!t.autoPause}),children:[(0,y.jsx)(Yu,{size:15}),(0,y.jsx)("span",{className:"tiny-text",children:"AP"})]}),(0,y.jsx)(_e,{label:"\u5FAA\u73AF\u5F53\u524D\u53E5 L",active:t.loop,onClick:()=>ge({loop:!t.loop}),children:(0,y.jsx)(br,{size:16})}),(0,y.jsx)(_e,{label:"\u663E\u793A / \u9690\u85CF\u7FFB\u8BD1",active:t.showTranslation,onClick:()=>ge({showTranslation:!t.showTranslation}),children:(0,y.jsx)(wt,{size:17})})]})]}),(0,y.jsxs)("div",{className:"caption-style-picker",children:[(0,y.jsx)("span",{children:"字幕样式"}),(0,y.jsxs)("div",{role:"radiogroup","aria-label":"字幕样式预设",children:[["glass","玻璃","通透磨砂胶囊（强对比高清晰）"],["cinema","电影","无底框外描边（支持自定义文字/描边色与粗细）"],["scrim","柔幕","流媒体无框柔幕渐影（Apple TV+ / Netflix 双语视觉分层）"]].map(([wlVal,wlLbl,wlTip])=>(0,y.jsx)("button",{role:"radio",title:wlTip,"aria-checked":t.captionBackground===wlVal,className:t.captionBackground===wlVal?"selected":"",onClick:()=>ge({captionBackground:wlVal}),children:wlLbl},wlVal))})]}),(0,y.jsx)(Pl,{label:"\u539F\u6587\u5927\u5C0F",value:t.originalSize,min:16,max:44,unit:"px",onChange:x=>ge({originalSize:x})}),(0,y.jsx)(Pl,{label:"\u8BD1\u6587\u5927\u5C0F",value:t.translatedSize,min:12,max:32,unit:"px",onChange:x=>ge({translatedSize:x})}),t.captionBackground==="cinema"&&(0,y.jsxs)("div",{className:"wl-cinema-colors",children:[
    (0,y.jsxs)("div",{className:"wl-cc-head",children:[
      (0,y.jsx)("span",{children:"电影字幕配色"}),
      ((t.cinemaTextColor||"#ffffff").toLowerCase()!=="#ffffff"||(t.cinemaOutlineColor||"#000000").toLowerCase()!=="#000000"||Math.abs((t.cinemaOutlineWidth??3.2)-3.2)>=0.05)&&(0,y.jsx)("button",{type:"button",className:"wl-cc-reset",onClick:()=>ge({cinemaTextColor:"#ffffff",cinemaOutlineColor:"#000000",cinemaOutlineWidth:3.2}),children:"恢复默认"})
    ]}),
    (0,y.jsx)("div",{className:"wl-cc-combos",role:"group","aria-label":"推荐电影配色",children:[
      ["#ffffff","#000000","白字黑边"],
      ["#ffe066","#000000","黄字黑边"],
      ["#ffffff","#e09f00","白字黄边"],
      ["#ffffff","#1d4ed8","白字蓝边"],
      ["#ffffff","#b91c1c","白字红边"]
    ].map(([fg,ol,tip])=>{
      let active=(t.cinemaTextColor||"#ffffff").toLowerCase()===fg&&(t.cinemaOutlineColor||"#000000").toLowerCase()===ol;
      return(0,y.jsx)("button",{type:"button",className:`wl-cc-combo${active?" is-active":""}`,title:tip,style:{color:fg,WebkitTextStroke:`2.2px ${ol}`,paintOrder:"stroke fill"},onClick:()=>ge({cinemaTextColor:fg,cinemaOutlineColor:ol}),children:"Aa"},tip);
    })}),
    (0,y.jsxs)("div",{className:"wl-cc-row",children:[
      (0,y.jsx)("span",{children:"文字"}),
      (0,y.jsxs)("div",{className:"wl-cc-swatches",children:[
        ...["#ffffff","#ffe066","#f5f0dc","#bae6fd","#181c1a"].map(c=>(0,y.jsx)("button",{type:"button",className:`wl-cc-dot${(t.cinemaTextColor||"#ffffff").toLowerCase()===c?" is-active":""}`,title:`文字颜色 ${c}`,style:{background:c},onClick:()=>ge({cinemaTextColor:c})},c)),
        (0,y.jsx)("label",{className:"wl-cc-picker",title:"自定义文字颜色",children:(0,y.jsx)("input",{type:"color",value:t.cinemaTextColor||"#ffffff",onChange:ev=>ge({cinemaTextColor:ev.target.value})})})
      ]})
    ]}),
    (0,y.jsxs)("div",{className:"wl-cc-row",children:[
      (0,y.jsx)("span",{children:"描边"}),
      (0,y.jsxs)("div",{className:"wl-cc-swatches",children:[
        ...["#000000","#e09f00","#1d4ed8","#b91c1c","#166534"].map(c=>(0,y.jsx)("button",{type:"button",className:`wl-cc-dot${(t.cinemaOutlineColor||"#000000").toLowerCase()===c?" is-active":""}`,title:`描边颜色 ${c}`,style:{background:c},onClick:()=>ge({cinemaOutlineColor:c})},c)),
        (0,y.jsx)("label",{className:"wl-cc-picker",title:"自定义描边颜色",children:(0,y.jsx)("input",{type:"color",value:t.cinemaOutlineColor||"#000000",onChange:ev=>ge({cinemaOutlineColor:ev.target.value})})})
      ]})
    ]}),
    (0,y.jsxs)("div",{className:"wl-cc-row wl-cc-width-row",children:[
      (0,y.jsx)("span",{children:"粗细"}),
      (0,y.jsx)("input",{type:"range",className:"wl-cc-range","aria-label":"电影描边粗细",min:0,max:8,step:0.2,value:t.cinemaOutlineWidth??3.2,onChange:ev=>ge({cinemaOutlineWidth:Number(ev.target.value)})}),
      (0,y.jsx)("strong",{className:"wl-cc-width-val",children:`${Number(t.cinemaOutlineWidth??3.2).toFixed(1)}px`})
    ]})
  ]}),(t.captionBackground==="glass"||t.captionBackground==="scrim")&&(0,y.jsx)(Pl,{label:t.captionBackground==="scrim"?"柔幕浓度":"背景不透明度",value:t.backgroundOpacity,min:0,max:100,unit:"%",onChange:x=>ge({backgroundOpacity:x})}),t.captionBackground==="glass"&&(0,y.jsx)(Pl,{label:"背景圆角",value:t.captionRadius,min:0,max:28,unit:"px",onChange:x=>ge({captionRadius:x})}),t.captionBackground==="glass"&&(0,y.jsx)(Pl,{label:"背景留白",value:t.captionPadding,min:0,max:14,unit:"px",onChange:x=>ge({captionPadding:x})}),(0,y.jsx)(Pl,{label:"\u5B57\u5E55\u4E0A\u4E0B\u4F4D\u7F6E",value:Math.round(xd),min:0,max:Math.max(0,Math.floor(Ze.height-D-8)),unit:"px",onChange:x=>ge({subtitleBottom:x})}),(0,y.jsxs)("div",{className:"theme-picker",children:[(0,y.jsx)("span",{children:"播放控制栏"}),(0,y.jsxs)("div",{role:"radiogroup","aria-label":"播放控制栏位置",children:[(0,y.jsx)("button",{role:"radio","aria-checked":t.bottomControls!==!1,className:t.bottomControls!==!1?"selected":"",onClick:()=>ge({bottomControls:!0}),children:"底置独立"}),(0,y.jsx)("button",{role:"radio","aria-checked":t.bottomControls===!1,className:t.bottomControls===!1?"selected":"",onClick:()=>ge({bottomControls:!1}),children:"页面原生"})]})]}),(0,y.jsxs)("button",{className:"text-button",onClick:()=>{Fl(!1),Hl("appearance")},children:["\u5B57\u4F53\u3001\u500D\u901F\u53CA\u66F4\u591A\u8BBE\u7F6E",(0,y.jsx)(rl,{size:14})]})]}),B==="transcript"?(0,y.jsx)(v0,{cues:Pr,index:f,controller:V,tokenProps:Fc,message:p,reload:wlReloadCaptions,translate:wlManualTranslate,error:Nr,loop:t.loop,onToggleLoop:wlToggleCueLoop,onToast:ga}):(0,y.jsx)(I0,{selected:ka?{...ka,cue:Pr.find(x=>x.id===ka.cue.id)||ka.cue}:null,cues:Pr,controller:V,saved:fo,saveWord:_c,known:_0,analysis:R0,analyzing:O0,analysisError:z0,configured:t.model.configured&&t.model.enabled,retry:()=>{ka&&Cd(ka).then(x=>x&&ud(x))}}),wlSpOpen&&(0,y.jsx)(WlSpeedPopover,{speed:t.speed,liveRate:wlLiveRate,boosting:wlBoosting,popoverRef:wlSpPopRef,onSelectRate:(r,silent)=>sd.current?.setBaseSpeed(r,!!silent),onStep:d=>sd.current?.step(d),onReset:()=>sd.current?.setBaseSpeed(1),onPatchSpeed:p=>ge({speed:{...t.speed,...p}}),onOpenSettings:()=>{wlSetSpOpen(!1),Hl("appearance")},onClose:()=>wlSetSpOpen(!1)}),wlHelpOpen&&(0,y.jsx)(WlShortcutsPopover,{speed:t.speed,popoverRef:wlHelpPopRef,onClose:()=>wlSetHelpOpen(!1)}),(0,y.jsxs)("footer",{className:"panel-footer wl-dock-v3",children:[(0,y.jsxs)("div",{className:"wl-dock-left",children:[(0,y.jsxs)("button",{ref:wlSpBtnRef,type:"button",className:`wl-speed-trigger${wlBoosting?" is-boosting":Math.abs(t.speed.baseSpeed-1)>=.005?" is-custom":""}${wlSpOpen?" is-open":""}`,title:"点击调速 · 双击恢复/切回 1.0x · 滚轮微调",onClick:()=>{Fl(!1),wlSetHelpOpen(!1),wlSetSpOpen(v=>!v)},onDoubleClick:ev=>{ev.stopPropagation(),sd.current?.toggleNormalSpeed()},onWheel:ev=>{sd.current?.step(ev.deltaY<0?1:-1)},children:[wlBoosting&&(0,y.jsx)("span",{children:"»"}),S0(wlBoosting?wlLiveRate:t.speed.baseSpeed)]}),(0,y.jsxs)("button",{type:"button",className:`wl-dock-pill${t.autoPause?" is-active":""}`,title:"句末自动暂停 (Q)",onClick:()=>ge({autoPause:!t.autoPause}),children:[(0,y.jsx)(Yu,{size:12}),"AP"]}),(0,y.jsxs)("button",{type:"button",className:`wl-dock-pill${t.loop?" is-active":""}`,title:"单句循环 (L)",onClick:()=>ge({loop:!t.loop}),children:[(0,y.jsx)(br,{size:12}),"循环"]}),(0,y.jsxs)("button",{type:"button",className:`wl-dock-pill${t.showTranslation?" is-active":""}`,title:t.showTranslation?"隐藏中文译文":"显示中文译文","aria-label":t.showTranslation?"隐藏中文译文":"显示中文译文","aria-pressed":!!t.showTranslation,onClick:()=>ge({showTranslation:!t.showTranslation}),children:[(0,y.jsx)(wt,{size:12}),"译文"]}),(0,y.jsxs)("button",{type:"button","data-testid":"wl-dub-toggle",className:`wl-dock-pill wl-dub-pill${wlDubOn?" is-active":""}${wlDubOn&&wlDubSpeaking?" is-speaking":""}`,title:wlDubOn?`关闭听中文（${wlDubVoice||"在线中文语音"}）`:"开启听中文配音","aria-label":wlDubOn?"关闭听中文配音":"开启听中文配音","aria-pressed":!!wlDubOn,onClick:wlToggleDub,children:[wlDubOn&&wlDubSpeaking?(0,y.jsxs)("span",{className:"wl-dub-eq","aria-hidden":!0,children:[(0,y.jsx)("i",{}),(0,y.jsx)("i",{}),(0,y.jsx)("i",{})]}):(0,y.jsx)("svg",{viewBox:"0 0 24 24",width:12,height:12,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,children:(0,y.jsx)("path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"})}),"听中文"]}),
      (0,y.jsx)(WlDubVolumeQuick,{value:wlDubVolume,onChange:wlChangeDubVolume,onOpenSettings:()=>Hl("dubbing")})
    ]}),(0,y.jsxs)("div",{className:"wl-dock-right",children:[(0,y.jsx)("button",{type:"button",className:"wl-dock-icon",title:"更多设置（字体 / 倍速 / 模型）","aria-label":"更多设置",onClick:()=>Hl("appearance"),children:(0,y.jsx)(Cr,{size:14})}),(0,y.jsx)("button",{ref:wlHelpBtnRef,type:"button",className:`wl-dock-icon wl-help-trigger${wlHelpOpen?" is-open":""}`,title:"快捷键速查","aria-label":"快捷键速查",onClick:()=>{Fl(!1),wlSetSpOpen(!1),wlSetHelpOpen(v=>!v)},children:(0,y.jsx)(Na,{size:15})})]})]})]})]}):(0,y.jsxs)("button",{className:"launch-pill",onClick:()=>ge({enabled:!0}),children:[(0,y.jsx)(nl,{size:17}),"\u5F00\u542F\u8BED\u5149"]}),Ur&&(0,y.jsxs)("div",{className:"toast",role:"status",children:[(0,y.jsx)(Lr,{size:15}),Ur]})]})}var ad=class{constructor(a){this.host=a;this.style=document.createElement("style"),this.style.id="wordlight-page-layout",this.style.textContent=`
      html.wordlight-panel-open ytd-app{width:var(--wordlight-page-width)!important;min-width:0!important;box-sizing:border-box!important}
      html.wordlight-panel-open ytd-app #masthead-container{width:var(--wordlight-page-width)!important;box-sizing:border-box!important}
      html.wordlight-panel-open :is(ytd-watch-flexy,ytd-watch-grid) #secondary,
      html.wordlight-panel-open :is(ytd-watch-flexy,ytd-watch-grid) #secondary-inner,
      html.wordlight-panel-open :is(ytd-watch-flexy,ytd-watch-grid) #related{display:none!important}
      html.wordlight-panel-open :is(ytd-watch-flexy,ytd-watch-grid) #columns{display:block!important;box-sizing:border-box!important;width:100%!important;max-width:100%!important;min-width:0!important;padding-left:16px!important;padding-right:16px!important}
      html.wordlight-panel-open :is(ytd-watch-flexy,ytd-watch-grid) :is(#primary,#primary-inner){width:100%!important;max-width:100%!important;min-width:0!important;box-sizing:border-box!important;margin-left:0!important;margin-right:0!important;padding-right:0!important}
      html.wordlight-panel-open :is(ytd-watch-flexy,ytd-watch-grid){--ytd-watch-flexy-min-player-width:240px;--ytd-watch-flexy-available-width:calc(var(--wordlight-page-width) - 48px)}
      html.wordlight-panel-open :is(ytd-watch-flexy,ytd-watch-grid) :is(#player-container-outer,#player-container-inner,#full-bleed-container,#player-full-bleed-container){max-width:100%!important;min-width:0!important}
      html.wordlight-panel-open .wordlight-demo-page{margin-right:var(--wordlight-panel-width)}
      html.wordlight-enabled .ytp-caption-window-container{visibility:hidden!important}
      html.wordlight-bottom-controls :is(ytd-watch-flexy,ytd-watch-grid):not([theater]):not([full-bleed-player]) #player-container-outer{margin-bottom:78px!important}
      html.wordlight-bottom-controls :is(ytd-watch-flexy,ytd-watch-grid):is([theater],[full-bleed-player]) #full-bleed-container{margin-bottom:78px!important}
      html.wordlight-bottom-controls :is(ytd-watch-flexy,ytd-watch-grid):is([theater],[full-bleed-player]) #player-full-bleed-container{margin-bottom:0!important}
      html.wordlight-bottom-controls .demo-video-wrap{margin-bottom:80px!important}
      html.wordlight-bottom-controls:not(.wordlight-native-peek) #movie_player :is(.ytp-chrome-bottom,.ytp-gradient-bottom){opacity:0!important;pointer-events:none!important;visibility:hidden!important}
      html.wordlight-bottom-controls.wordlight-native-peek #movie_player.ytp-autohide :is(.ytp-chrome-bottom,.ytp-gradient-bottom){opacity:1!important;pointer-events:auto!important;visibility:visible!important}
      .wordlight-fullscreen-room{padding-right:var(--wordlight-panel-width)!important;box-sizing:border-box!important}
    `,document.documentElement.append(this.style),document.addEventListener("fullscreenchange",this.fullscreen),window.addEventListener("resize",this.resize)}host;style;bottomControls=!0;nativePeek=!1;lastLayoutSig="";set(a,t,l=!0,u,o){if(typeof u=="boolean")this.bottomControls=u;if(typeof o=="boolean")this.nativePeek=o;let sig=`${!!(a&&l)}|${!!l}|${!!(l&&this.bottomControls)}|${t}`;document.documentElement.classList.toggle("wordlight-panel-open",a&&l),document.documentElement.classList.toggle("wordlight-enabled",l),document.documentElement.classList.toggle("wordlight-bottom-controls",l&&this.bottomControls),document.documentElement.classList.toggle("wordlight-native-peek",l&&this.bottomControls&&this.nativePeek),document.documentElement.style.setProperty("--wordlight-panel-width",`${t}px`),this.resize(),this.fullscreen(),sig!==this.lastLayoutSig&&(this.lastLayoutSig=sig,requestAnimationFrame(()=>window.dispatchEvent(new Event("resize"))))}resize=()=>{let a=Number.parseFloat(document.documentElement.style.getPropertyValue("--wordlight-panel-width"))||390;document.documentElement.style.setProperty("--wordlight-page-width",`${Math.max(240,document.documentElement.clientWidth-a)}px`)};fullscreen=()=>{let a=document.fullscreenElement,t=a||document.body;this.host.parentElement!==t&&t.append(this.host),document.querySelectorAll(".wordlight-fullscreen-room").forEach(l=>l.classList.remove("wordlight-fullscreen-room")),a&&document.documentElement.classList.contains("wordlight-panel-open")&&a.classList.add("wordlight-fullscreen-room")};dispose(){this.style.remove(),document.documentElement.classList.remove("wordlight-panel-open","wordlight-enabled","wordlight-bottom-controls","wordlight-native-peek"),document.documentElement.style.removeProperty("--wordlight-panel-width"),document.documentElement.style.removeProperty("--wordlight-page-width"),document.querySelectorAll(".wordlight-fullscreen-room").forEach(a=>a.classList.remove("wordlight-fullscreen-room")),document.removeEventListener("fullscreenchange",this.fullscreen),window.removeEventListener("resize",this.resize)}};var td=class{constructor(a){this.video=a;let t=new URL(location.href).searchParams.get("v")||"";this.source={id:t,title:"",url:`https://www.youtube.com/watch?v=${encodeURIComponent(t)}`,channel:"",platform:"youtube"},window.addEventListener("message",this.receive),this.video?.addEventListener("loadeddata",this.onReady),this.video?.addEventListener("playing",this.onReady),document.addEventListener("yt-page-data-updated",this.onReady),document.addEventListener("yt-player-updated",this.onReady)}video;source;cues=[];tracks=[];active=!1;message="\u6B63\u5728\u8BFB\u53D6\u89C6\u9891\u5B57\u5E55\u2026";onChange=()=>{};nativeLoading=!1;nativeMessage="";nativeLabel="\u7AD9\u70B9\u8BD1\u6587";nativeCues=[];retry;attempts=0;lastTriggerAt=0;setActive=val=>{let next=!!val;if(this.active===next)return;this.active=next;if(next){this.cues.length||this.load("en",!1)}else{clearTimeout(this.retry)}};load=(a="en",force=!1)=>{if(!force&&!this.active)return;if(force){this.active=!0,this.attempts=0,this.cues.length||(this.message="\u6B63\u5728\u91CD\u65B0\u8BFB\u53D6\u89C6\u9891\u5B57\u5E55\u2026",this.onChange())}this.attempts++,this.lastTriggerAt=Date.now(),window.postMessage({source:"wordlight:extension",type:"load",language:a,force:!!force},location.origin),clearTimeout(this.retry);let delays=[600,1400,2800,5e3,8e3],nextDelay=delays[this.attempts-1];nextDelay&&(this.retry=setTimeout(()=>{this.active&&!this.cues.length&&this.load(a,!1)},nextDelay))};onReady=()=>{if(!this.active||this.cues.length)return;if(Date.now()-this.lastTriggerAt<650)return;this.attempts=Math.min(this.attempts,2),this.load("en",!1)};loadNativeTranslation=(a=!1)=>{this.nativeLoading||!a&&this.nativeCues.length||(this.nativeLoading=!0,this.nativeMessage="",this.onChange(),window.postMessage({source:"wordlight:extension",type:"load-native",refresh:a},location.origin))};receive=a=>{let t=a.data;if(!(a.source!==window||a.origin!==location.origin||t?.source!=="wordlight:page"||t.videoId!==this.source.id)){if(t.type==="tracks"&&(Array.isArray(t.tracks)&&(this.tracks=t.tracks.filter(l=>typeof l.language=="string"&&typeof l.name=="string").slice(0,100)),typeof t.title=="string"&&(this.source.title=t.title.slice(0,500)),typeof t.channel=="string"&&(this.source.channel=t.channel.slice(0,200)),this.onChange()),t.type==="native-translation"&&typeof t.text=="string"&&t.text.length<=8e6){let l=kc(t.text);this.nativeLoading=!1,l.length?(this.nativeCues=l,this.nativeLabel=typeof t.label=="string"?t.label.slice(0,80):"\u7AD9\u70B9\u8BD1\u6587",this.nativeMessage="",this.cues=Fi(this.cues,l)):this.nativeMessage="\u7AD9\u70B9\u8BD1\u6587\u6682\u672A\u8FD4\u56DE\uFF0C\u53EF\u91CD\u65B0\u8BFB\u53D6",this.onChange()}if(t.type==="native-status"&&(this.nativeLoading=!!t.loading,this.nativeMessage=typeof t.message=="string"?t.message.slice(0,300):"",this.onChange()),t.type==="captions"&&typeof t.text=="string"&&t.text.length<=8e6&&!t.translated){if(!/^en(?:-|$)/i.test(t.language)&&this.tracks.some(u=>/^en(?:-|$)/i.test(u.language)))return;let l=u0(t.text);l.length&&(this.cues=this.nativeCues.length?Fi(l,this.nativeCues):l,this.message="",clearTimeout(this.retry),this.onChange())}if(t.type==="transcript"&&Array.isArray(t.cues)&&t.cues.length<=3e4){let l=Wu(Br(t.cues.filter(u=>typeof u.text=="string"&&u.text.length<1e4)));l.length&&(this.cues=this.nativeCues.length?Fi(l,this.nativeCues):l,this.message="",clearTimeout(this.retry),this.onChange())}t.type==="waiting"&&!this.cues.length&&typeof t.message=="string"&&(this.message=t.message.slice(0,500),this.onChange())}};dispose=()=>{clearTimeout(this.retry),window.removeEventListener("message",this.receive),this.video?.removeEventListener("loadeddata",this.onReady),this.video?.removeEventListener("playing",this.onReady),document.removeEventListener("yt-page-data-updated",this.onReady),document.removeEventListener("yt-player-updated",this.onReady)}};var M0=`:host {
  all: initial !important;
  position: static !important;
  color-scheme: light !important;
  --wl-ink: #233b35;
  --wl-muted: #8c9690;
  --wl-green: #376451;
  --wl-lime: #d9ef97;
  --wl-paper: #fbfcf8;
  --wl-border: #e8ece4;
  font-family:
    Inter,
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    'PingFang SC',
    'Microsoft YaHei',
    sans-serif !important;
  font-size: 14px !important;
  line-height: 1.5 !important;
}
.wordlight-ui,
.wordlight-ui * {
  box-sizing: border-box;
}
.wordlight-ui {
  --highlight-saved: #d6b8ec;
  font:
    14px/1.5 Inter,
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    'PingFang SC',
    'Microsoft YaHei',
    sans-serif;
  color: var(--wl-ink);
  text-align: left;
  letter-spacing: 0;
}
.wordlight-ui button,
.wordlight-ui input,
.wordlight-ui select {
  font: inherit;
}
.wordlight-ui button {
  cursor: pointer;
  border: 0;
  background: none;
  color: inherit;
  padding: 0;
}
.wordlight-ui button:disabled {
  opacity: 0.45;
  cursor: default;
}
.wordlight-ui button:focus-visible,
.wordlight-ui input:focus-visible,
.wordlight-ui select:focus-visible {
  outline: 2px solid #699478;
  outline-offset: 3px;
}
.wordlight-ui a {
  color: inherit;
  text-decoration: none;
}
.wordlight-ui h1,
.wordlight-ui h2,
.wordlight-ui h3,
.wordlight-ui h4,
.wordlight-ui p {
  margin: 0;
}
.wordlight-ui svg {
  flex-shrink: 0;
  vertical-align: middle;
  display: inline-block;
}
.icon-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 2px;
  position: relative;
  min-width: 30px;
  height: 30px;
  border-radius: 8px !important;
  transition:
    background 0.12s,
    color 0.12s;
}
.icon-button:hover {
  background: #ebefe5 !important;
  color: #325b46;
}
.icon-button.active {
  background: #e8efd9 !important;
  color: #385d38;
}
.brand {
  display: inline-flex;
  align-items: center;
  gap: 9px;
  font-size: 25px;
  font-weight: 650;
  letter-spacing: -1.1px;
  color: #2c4b3b;
}
.brand.small {
  font-size: 21px;
  gap: 7px;
  letter-spacing: -0.8px;
}
.brand-mark {
  height: 35px;
  width: 35px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  background: #e5edcf;
  border-radius: 11px;
  position: relative;
  color: #476b3e;
  transform: rotate(-3deg);
}
.brand.small .brand-mark {
  height: 29px;
  width: 29px;
  border-radius: 9px;
}
.brand-mark i {
  position: absolute;
  right: 5px;
  top: 4px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #719144;
}
.brand-dot {
  color: #82a665;
}
.learning-panel {
  position: fixed;
  right: 0;
  top: 0;
  bottom: 0;
  width: var(--panel-width);
  z-index: 2147483640;
  background: var(--wl-paper);
  border-left: 1px solid #e0e5da;
  box-shadow: -8px 0 30px #243a2310;
  display: flex;
  flex-direction: column;
  animation: panel-in 0.2s ease-out;
  pointer-events: auto;
  container-type: inline-size;
}
.panel-header {
  height: 50px;
  min-height: 50px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 22px;
  border-bottom: 1px solid var(--wl-border);
}
.header-actions {
  display: flex;
  align-items: center;
  gap: 4px;
  color: #778177;
}
.appearance-toggle {
  display: inline-flex;
  align-items: center;
}
.count-dot {
  position: absolute;
  top: 0;
  right: -2px;
  background: #e7edd8;
  font-size: 9px;
  border-radius: 6px;
  padding: 0 3px;
}
.panel-tabs {
  display: flex;
  margin: 0 23px;
  gap: 23px;
  border-bottom: 1px solid var(--wl-border);
  flex-shrink: 0;
}
.panel-tabs > button {
  display: flex;
  align-items: center;
  gap: 7px;
  height: 34px;
  font-size: 12px;
  color: #8b9589;
  border-bottom: 2px solid transparent !important;
  padding: 0 1px !important;
  white-space: nowrap;
}
.panel-tabs > button.selected {
  color: #305440;
  border-color: #608052 !important;
  font-weight: 600;
}
.panel-tabs > button > span {
  background: #eef1e6;
  padding: 0 5px;
  border-radius: 4px;
  font-size: 9px;
  color: #7a8d67;
  line-height: 17px;
}
.transcript-pane {
  display: flex;
  flex-direction: column;
  min-height: 0;
  flex: 1;
}
.transcript-controls {
  padding: 19px 24px 12px;
}
.search-field {
  display: flex;
  align-items: center;
  gap: 9px;
  background: #f0f3eb;
  border: 1px solid #e6eadd;
  border-radius: 8px;
  height: 36px;
  padding: 0 11px;
  color: #96a087;
}
.search-field input {
  width: 100%;
  min-width: 0;
  background: none;
  border: 0;
  outline: none !important;
  font-size: 11px;
  color: #40503d;
}
.search-field input::placeholder {
  color: #9ca496;
}
.search-field button {
  display: flex;
}
.transcript-actions {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-top: 13px;
}
.transcript-actions select {
  border: 0;
  background: none;
  color: #83917b;
  font-size: 10px;
  max-width: 130px;
  outline: 0;
}
.transcript-actions > div {
  display: flex;
  gap: 4px;
  align-items: center;
}
.transcript-actions .icon-button {
  min-width: 26px;
  height: 26px;
  color: #89947e;
}
.transcript-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
  overscroll-behavior: contain;
  scrollbar-width: thin;
  scrollbar-color: #d8dfcd transparent;
  padding: 0 10px;
}
.transcript-row {
  display: flex;
  gap: 10px;
  padding: 6px 15px 5px;
  border-radius: 9px;
  border-left: 2px solid transparent;
  font-size: 12px;
  transition: background 0.15s;
}
.transcript-row.current {
  background: #edf3e2;
  border-left-color: #9ab868;
}
.cue-time {
  align-self: flex-start;
  flex-shrink: 0;
  display: flex;
  align-items: center;
  gap: 4px;
  color: #9aa58d !important;
  font-size: 9px !important;
  min-width: 37px;
  margin-top: 3px;
}
.cue-time svg {
  opacity: 0;
}
.transcript-row:hover .cue-time svg {
  opacity: 1;
}
.cue-text {
  min-width: 0;
  flex: 1;
}
.cue-original {
  font-size: 13px;
  font-weight: 450;
  line-height: 1.68;
  color: #45543e;
  max-height: 44px;
  overflow: hidden;
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
}
.cue-translation {
  font-size: 10px;
  line-height: 1.5;
  color: #939c89;
  margin-top: 2px !important;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  cursor: pointer;
}
.word-token {
  display: inline !important;
  font: inherit !important;
  line-height: inherit !important;
  letter-spacing: inherit !important;
  border-radius: 3px !important;
  padding: 0 0.04em !important;
  margin: 0 -0.01em !important;
  white-space: normal;
  text-decoration: underline;
  text-decoration-color: transparent;
  text-underline-offset: 4px;
  transition:
    background 0.1s,
    color 0.1s;
  color: inherit !important;
  vertical-align: baseline;
}
.word-token.saved {
  color: color-mix(in srgb, var(--highlight-saved) 55%, #3e3348) !important;
  background: color-mix(in srgb, var(--highlight-saved) 17%, transparent) !important;
}
.word-token:hover,
.word-token:focus-visible {
  background: #d5e5bd !important;
  color: #345638 !important;
  text-decoration-color: #8da96b;
}
.equalizer {
  height: 10px;
  width: 10px;
  display: flex;
  align-items: center;
  gap: 1px;
}
.equalizer i {
  width: 2px;
  height: 5px;
  border-radius: 1px;
  background: #93ad6d;
}
.equalizer i:nth-child(2) {
  height: 10px;
}
.equalizer i:nth-child(3) {
  height: 7px;
}

.panel-footer {
  min-height: 48px;
  height: 48px;
  border-top: 1px solid var(--wl-border);
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 23px;
  font-size: 9px;
  color: #8f9a84;
  background: #f9faf4;
}
.panel-footer > div {
  display: flex;
  align-items: center;
  gap: 5px;
}

.panel-footer > button {
  display: flex;
  align-items: center;
  gap: 5px;
}
.caption-stage {
  /* Page coordinates: the overlay scrolls with the video instead of chasing it from JS. */
  position: absolute;
  pointer-events: none;
  z-index: 2147483639;
}
.caption-stage.fullscreen {
  position: fixed;
}
.caption-anchor {
  position: absolute;
  left: 0;
  right: 0;
  display: flex;
  align-items: center;
  flex-direction: column;
  pointer-events: none;
  padding: 0 18px;
}
.caption-content {
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 3px;
  max-width: min(96%, 1200px);
  text-align: center;
  pointer-events: auto;
}
.caption-line {
  width: fit-content;
  max-width: 100%;
  padding: var(--caption-padding);
  background: var(--caption-bg);
  border: 1px solid #ffffff20;
  border-radius: var(--caption-radius);
  box-shadow: 0 2px 12px #00000026;
  -webkit-backdrop-filter: blur(8px);
  backdrop-filter: blur(8px);
  overflow-wrap: break-word;
  color: #f5f6ed;
}
.original-line {
  font-family: var(--original-font), sans-serif;
  font-size: var(--original-size);
  font-weight: var(--original-weight);
  line-height: 1.3;
  letter-spacing: 0.03px;
}
.translated-line {
  font-family: var(--translated-font), sans-serif;
  font-size: var(--translated-size);
  font-weight: var(--translated-weight);
  color: #dedfd3;
  line-height: 1.35;
}
.translated-line.muted {
  font-size: 12px;
  color: #a9b3a5;
}
.caption-line .word-token.saved {
  color: var(--highlight-saved) !important;
  background: color-mix(in srgb, var(--highlight-saved) 25%, transparent) !important;
}
.caption-line .word-token:hover {
  color: #f0f6df !important;
  background: #cadca14d !important;
}
.tiny-text {
  font-size: 8px;
  font-weight: 600;
  margin-left: -2px;
}
.tool-divider {
  height: 13px;
  width: 1px;
  background: #ffffff22;
  margin: 0 4px;
}
.hover-card {
  position: absolute;
  bottom: calc(100% + 12px);
  width: 282px;
  pointer-events: auto;
  border-radius: 13px;
  background: #fcfdf8;
  border: 1px solid #e5e9db;
  box-shadow: 0 8px 45px #1025132c;
  padding: 17px 18px 12px;
  color: #374c38;
  animation: tooltip-in 0.1s ease-out;
  text-align: left;
}
.pronunciation {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px;
  color: #9b9f90;
  margin-top: 1px;
}
.pronunciation .icon-button {
  height: 25px;
  min-width: 25px;
}
.text-button {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #5e7d48 !important;
  font-size: 11px !important;
}
.word-detail-scroll {
  flex: 1;
  min-height: 0;
  overflow: auto;
  overscroll-behavior: contain;
  padding: 18px 23px 24px;
  scrollbar-width: thin;
  scrollbar-color: #d8dfcd transparent;
}
.save-word {
  display: flex;
  align-items: center;
  gap: 5px;
  font-size: 11px !important;
  padding: 7px 11px !important;
  border-radius: 7px;
  background: #e6efcd !important;
  color: #547237 !important;
  flex-shrink: 0;
}
.save-word.saved {
  background: #eee6f3 !important;
  color: #9470ad !important;
}
.section-label {
  font-size: 10px;
  letter-spacing: 0.4px;
  color: #8a977b;
  display: flex;
  align-items: center;
  gap: 5px;
  font-weight: 500;
}
.ai-badge {
  font-size: 10px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: #8f79a8;
  background: #f0ebf4;
  padding: 4px 7px;
  border-radius: 5px;
}
.collocations {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 7px;
}
.collocations span {
  font-size: 11px;
  padding: 4px 8px;
  background: #f0f3e8;
  border: 1px solid #e6eadb;
  border-radius: 5px;
  color: #82916f;
}
.example {
  padding-left: 11px;
  border-left: 2px solid #dce7c6;
  margin-top: 10px;
  font-size: 12px;
  color: #64765c;
  line-height: 1.8;
}
.example small {
  font-size: 10px;
  color: #9ba48c;
}
.empty-state {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  padding: 65px 22px;
  gap: 15px;
}
.empty-icon {
  height: 67px;
  width: 67px;
  display: grid;
  place-items: center;
  border: 1px solid #e5ebd8;
  background: #f0f4e8;
  color: #8aa164;
  border-radius: 20px;
  margin-bottom: 4px;
}
.empty-state h3 {
  font-size: 15px;
  font-weight: 500;
  color: #637654;
}
.empty-state p {
  font-size: 11px;
  line-height: 2;
  color: #99a38e;
  max-width: 260px;
}
.empty-state small{
  font-size: 9px;
  color: #b0b8a6;
  margin-top: 12px;
}
.primary-button {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  background: #dce9bf !important;
  color: #547136 !important;
  padding: 10px 16px !important;
  border-radius: 8px;
  font-size: 11px !important;
}
.launch-pill {
  position: fixed;
  bottom: 25px;
  right: 24px;
  z-index: 2147483641;
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 11px 14px !important;
  border: 1px solid #dce5d2 !important;
  background: #fcfdf7 !important;
  box-shadow: 0 4px 20px #1e331c1a;
  border-radius: 12px;
  color: #7f9369 !important;
  font-size: 11px !important;
}
.launch-pill .brand.small {
  font-size: 17px;
}
.pill-separator {
  width: 1px;
  height: 14px;
  background: #e3e8d9;
}
.toast {
  position: fixed;
  bottom: 24px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 2147483647;
  background: #2e4636f5;
  color: #f4f6ec;
  padding: 12px 19px;
  border: 1px solid #ffffff20;
  box-shadow: 0 4px 25px #0002;
  border-radius: 11px;
  font-size: 12px;
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 8px;
  min-width: 180px;
  box-sizing: border-box;
  animation: toast-in 0.12s ease-out;
  pointer-events: none;
}
.appearance-popover {
  position: absolute;
  top: 71px;
  right: 16px;
  left: 16px;
  padding: 19px 20px;
  background: #fffef8;
  z-index: 6;
  border: 1px solid #e4e9d8;
  border-radius: 12px;
  box-shadow: 0 12px 40px #32422920;
  max-height: calc(100vh - 90px);
  overflow-y: auto;
  overscroll-behavior: contain;
}
.appearance-popover > .section-label {
  justify-content: space-between;
}
.subtitle-controls {
  margin: 4px 0 6px;
  padding-bottom: 10px;
  border-bottom: 1px solid #edf0e5;
}
.subtitle-controls > .section-label {
  display: block;
  margin-bottom: 8px;
  font-size: 9px;
  color: #9aa88a;
}
.subtitle-controls-row {
  display: flex;
  align-items: center;
  gap: 3px;
  color: #7e8e6e;
}
.subtitle-controls-row .icon-button {
  height: 29px;
  min-width: 29px;
  border-radius: 7px;
  color: #7e8e6e;
}
.subtitle-controls-row .icon-button:hover {
  background: #eef3e3;
  color: #5e7c47;
}
.subtitle-controls-row .icon-button.active {
  background: #e3edcf;
  color: #6f8b52;
}
.subtitle-controls-row .tool-divider {
  height: 14px;
  width: 1px;
  background: #e1e7d8;
  margin: 0 5px;
}
.caption-style-picker {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 11px 0 2px;
  font-size: 10px;
  color: #879878;
}
.caption-style-picker > div {
  display: flex;
  gap: 2px;
  padding: 2px;
  background: #eef2e7;
  border-radius: 7px;
}
.caption-style-picker button {
  padding: 4px 10px;
  border-radius: 5px;
  font-size: 10px;
  color: #95a18a;
}
.caption-style-picker button.selected {
  background: #fffef9;
  color: #5f7e48;
  box-shadow: 0 1px 4px #2237190a;
}
.theme-picker {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin: 10px 0 4px;
  padding-bottom: 10px;
  font-size: 10px;
  color: #879878;
  border-bottom: 1px solid #edf0e5;
}
.theme-picker > div {
  display: flex;
  gap: 2px;
  padding: 2px;
  background: #eef2e7;
  border-radius: 7px;
}
.theme-picker button {
  padding: 4px 10px;
  border-radius: 5px;
  font-size: 10px;
  color: #95a18a;
}
.theme-picker button.selected {
  background: #fffef9;
  color: #5f7e48;
  box-shadow: 0 1px 4px #2237190a;
}
.compact-range {
  display: block;
  margin: 14px 0;
}
.compact-range > span {
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 10px;
  color: #879878;
}
.compact-range b {
  font-weight: 500;
  font-variant-numeric: tabular-nums;
}
.compact-range input {
  width: 100%;
  height: 3px;
  accent-color: #8ca35e;
  display: block;
  margin-top: 12px;
}
.inline-error {
  font-size: 10px;
  color: #ac805e;
  background: #faf0e5;
  padding: 9px 24px;
  line-height: 1.7;
  display: flex;
  justify-content: space-between;
  gap: 9px;
}
.inline-error button {
  flex-shrink: 0;
  text-decoration: underline;
}
.spin {
  animation: spin 1s linear infinite;
}
@keyframes spin {
  to {
    transform: rotate(360deg);
  }
}
@keyframes shimmer {
  to {
    background-position: -200% 0;
  }
}
@keyframes tooltip-in {
  from {
    opacity: 0;
    transform: translateY(4px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
/* Do not animate transform here: the toast uses translateX(-50%) for centering. */
@keyframes toast-in {
  from {
    opacity: 0;
  }
  to {
    opacity: 1;
  }
}
@keyframes panel-in {
  from {
    opacity: 0.4;
    transform: translateX(12px);
  }
  to {
    opacity: 1;
    transform: translateX(0);
  }
}
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none !important;
    scroll-behavior: auto !important;
    transition: none !important;
  }
}

.panel-header .brand.small {
  font-size: 18px;
}
.panel-header .brand.small .brand-mark {
  height: 25px;
  width: 25px;
}
.translation-source-control {
  display: flex;
  align-items: center;
  gap: 2px;
  padding: 2px;
  background: #eef2e7;
  border-radius: 7px;
  flex-shrink: 0;
  margin-right: 2px;
}
.translation-source-control [role='radio'] {
  position: relative;
  display: flex;
  align-items: center;
  gap: 4px;
  padding: 4px 6px;
  font-size: 9px;
  line-height: 1.35;
  color: #95a18a;
  border-radius: 5px;
  white-space: nowrap;
}
.translation-source-control [role='radio']:hover {
  color: #627d50;
}
.translation-source-control [role='radio'].selected {
  background: #fffef9;
  color: #5f7e48;
  box-shadow: 0 1px 4px #2237190a;
}
.translation-source-control [role='radio'].has-alert::after {
  content: '';
  position: absolute;
  top: 2px;
  right: 2px;
  width: 4px;
  height: 4px;
  border-radius: 50%;
  background: #c5935f;
}
@container (max-width: 380px) {
  .translation-source-control [role='radio'] span {
    display: none;
  }
  .translation-source-control [role='radio'] {
    padding: 5px 7px;
  }
}
.transcript-controls {
  padding-top: 12px;
}

/* The supplied project artwork is shared by the extension and its pages. */
.brand-mark {
  background: transparent;
  border: 0;
  transform: none;
  flex-shrink: 0;
}
.brand-mark img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: contain;
}

/* Compact sidebar header and tabs. */
.panel-header {
  height: 46px;
  min-height: 46px;
}
.panel-tabs > button {
  height: 32px;
}

/* --------------------------------------------------------------------------
   Dark theme: an intentional, higher-contrast reading surface.
   -------------------------------------------------------------------------- */
.wordlight-ui[data-theme='dark'] {
  --wl-ink: #e7f0e1;
  --wl-muted: #96a794;
  --wl-green: #d9ef97;
  --wl-lime: #d9ef97;
  --wl-paper: #0b1210;
  --wl-border: #223128;
  color: #e7f0e1;
  color-scheme: dark;
}
.wordlight-ui[data-theme='dark'] .learning-panel {
  background: #0b1210;
  border-left-color: #1e2c25;
  box-shadow: -8px 0 34px #00000070;
}
.wordlight-ui[data-theme='dark'] .panel-header {
  border-bottom-color: #1e2c25;
}
.wordlight-ui[data-theme='dark'] .brand {
  color: #e8f2df;
}
.wordlight-ui[data-theme='dark'] .brand-dot {
  color: #d9ef97;
}
.wordlight-ui[data-theme='dark'] .header-actions {
  color: #9aab9e;
}
.wordlight-ui[data-theme='dark'] .icon-button:hover {
  background: #17251e !important;
  color: #d9ef97;
}
.wordlight-ui[data-theme='dark'] .icon-button.active {
  background: #223328 !important;
  color: #d9ef97;
}
.wordlight-ui[data-theme='dark'] .count-dot {
  background: #263b2b;
  color: #d9ef97;
}
.wordlight-ui[data-theme='dark'] .panel-tabs {
  border-bottom-color: #1e2c25;
}
.wordlight-ui[data-theme='dark'] .panel-tabs > button {
  color: #8c9d90;
}
.wordlight-ui[data-theme='dark'] .panel-tabs > button.selected {
  color: #e4f5b4;
  border-color: #d9ef97 !important;
}
.wordlight-ui[data-theme='dark'] .panel-tabs > button > span {
  background: #1a2a21;
  color: #b7c9aa;
}
.wordlight-ui[data-theme='dark'] .translation-source-control {
  background: #111c16;
}
.wordlight-ui[data-theme='dark'] .translation-source-control [role='radio'] {
  color: #8fa292;
}
.wordlight-ui[data-theme='dark'] .translation-source-control [role='radio']:hover {
  color: #cce2b8;
}
.wordlight-ui[data-theme='dark'] .translation-source-control [role='radio'].selected {
  background: #213126;
  color: #e1f5b3;
  box-shadow: 0 1px 4px #00000033;
}
.wordlight-ui[data-theme='dark'] .transcript-scroll,
.wordlight-ui[data-theme='dark'] .word-detail-scroll,
.wordlight-ui[data-theme='dark'] .appearance-popover {
  scrollbar-color: #3c5144 transparent;
}
.wordlight-ui[data-theme='dark'] .search-field {
  background: #111c16;
  border-color: #26382d;
}
.wordlight-ui[data-theme='dark'] .search-field input {
  color: #e2ecdc;
}
.wordlight-ui[data-theme='dark'] .search-field input::placeholder {
  color: #708573;
}
.wordlight-ui[data-theme='dark'] .search-field button,
.wordlight-ui[data-theme='dark'] .transcript-actions select,
.wordlight-ui[data-theme='dark'] .transcript-actions .icon-button {
  color: #91a593;
}
.wordlight-ui[data-theme='dark'] .transcript-row {
  color: #dce8d7;
}
.wordlight-ui[data-theme='dark'] .transcript-row.current {
  background: #17271e;
  border-left-color: #d9ef97;
}
.wordlight-ui[data-theme='dark'] .cue-original {
  color: #e5efdf;
}
.wordlight-ui[data-theme='dark'] .cue-translation {
  color: #93a68f;
}
.wordlight-ui[data-theme='dark'] .cue-time {
  color: #7d917f !important;
}
.wordlight-ui[data-theme='dark'] .word-token.saved {
  color: color-mix(in srgb, var(--highlight-saved) 82%, #f7edff) !important;
  background: color-mix(in srgb, var(--highlight-saved) 24%, transparent) !important;
}
.wordlight-ui[data-theme='dark'] .word-token:hover,
.wordlight-ui[data-theme='dark'] .word-token:focus-visible {
  background: #d9ef9730 !important;
  color: #f3ffcb !important;
  text-decoration-color: #d9ef97;
}
.wordlight-ui[data-theme='dark'] .equalizer i {
  background: #d9ef97;
}
.wordlight-ui[data-theme='dark'] .follow-row {
  color: #91a393;
  border-top-color: #1e2c25;
}
.wordlight-ui[data-theme='dark'] .follow-row button {
  color: #91a393;
}
.wordlight-ui[data-theme='dark'] .follow-row button.following {
  color: #d9ef97;
}
.wordlight-ui[data-theme='dark'] .panel-footer {
  background: #0e1713;
  border-top-color: #1e2c25;
  color: #899c8c;
}

.wordlight-ui[data-theme='dark'] .caption-line .word-token:hover {
  background: #d9ef9740 !important;
}
.wordlight-ui[data-theme='dark'] .hover-card {
  background: #111b16;
  border-color: #2a3b30;
  color: #e4efde;
  box-shadow: 0 10px 50px #00000066;
}
.wordlight-ui[data-theme='dark'] .pronunciation {
  color: #8fa292;
}
.wordlight-ui[data-theme='dark'] .text-button {
  color: #c7df93 !important;
}
.wordlight-ui[data-theme='dark'] .save-word {
  background: #233320 !important;
  color: #d9ef97 !important;
}
.wordlight-ui[data-theme='dark'] .save-word.saved {
  background: #2b2233 !important;
  color: #d8b7ee !important;
}
.wordlight-ui[data-theme='dark'] .section-label {
  color: #9caf97;
}
.wordlight-ui[data-theme='dark'] .ai-badge {
  color: #d8bce9;
  background: #241d2b;
}
.wordlight-ui[data-theme='dark'] .collocations span {
  background: #15221b;
  border-color: #27382c;
  color: #afc0a7;
}
.wordlight-ui[data-theme='dark'] .example {
  border-left-color: #405631;
  color: #bfceb8;
}
.wordlight-ui[data-theme='dark'] .example small {
  color: #889c85;
}
.wordlight-ui[data-theme='dark'] .empty-icon {
  background: #132019;
  border-color: #26382d;
  color: #b9d481;
}
.wordlight-ui[data-theme='dark'] .empty-state h3 {
  color: #e1ecd9;
}
.wordlight-ui[data-theme='dark'] .empty-state p {
  color: #97a892;
}
.wordlight-ui[data-theme='dark'] .empty-state small{
  color: #708573;
}
.wordlight-ui[data-theme='dark'] .primary-button {
  background: #d9ef97 !important;
  color: #15210f !important;
}
.wordlight-ui[data-theme='dark'] .launch-pill {
  background: #111b16 !important;
  border-color: #2a3b30 !important;
  color: #c9df9a !important;
  box-shadow: 0 4px 24px #00000066;
}
.wordlight-ui[data-theme='dark'] .pill-separator {
  background: #2a3b30;
}
.wordlight-ui[data-theme='dark'] .toast {
  background: #1b2c22f5;
  color: #f3f8e9;
  border-color: #ffffff1f;
  box-shadow: 0 4px 30px #00000066;
}
.wordlight-ui[data-theme='dark'] .appearance-popover {
  background: #101a15;
  border-color: #2a3b30;
  box-shadow: 0 12px 44px #00000066;
}
.wordlight-ui[data-theme='dark'] .subtitle-controls {
  border-bottom-color: #223128;
}
.wordlight-ui[data-theme='dark'] .subtitle-controls > .section-label {
  color: #a7b8a1;
}
.wordlight-ui[data-theme='dark'] .subtitle-controls-row {
  color: #9bae96;
}
.wordlight-ui[data-theme='dark'] .subtitle-controls-row .icon-button {
  color: #9bae96;
}
.wordlight-ui[data-theme='dark'] .subtitle-controls-row .icon-button:hover {
  background: #1a2a20;
  color: #d9ef97;
}
.wordlight-ui[data-theme='dark'] .subtitle-controls-row .icon-button.active {
  background: #263a25;
  color: #d9ef97;
}
.wordlight-ui[data-theme='dark'] .subtitle-controls-row .tool-divider {
  background: #2a3b30;
}
.wordlight-ui[data-theme='dark'] .theme-picker {
  color: #a7b8a1;
  border-bottom-color: #223128;
}
.wordlight-ui[data-theme='dark'] .theme-picker > div,
.wordlight-ui[data-theme='dark'] .caption-style-picker > div {
  background: #18251e;
}
.wordlight-ui[data-theme='dark'] .theme-picker button,
.wordlight-ui[data-theme='dark'] .caption-style-picker button {
  color: #91a593;
}
.wordlight-ui[data-theme='dark'] .theme-picker button.selected,
.wordlight-ui[data-theme='dark'] .caption-style-picker button.selected {
  background: #263a2b;
  color: #e2f5b6;
  box-shadow: 0 1px 4px #00000033;
}
.wordlight-ui[data-theme='dark'] .caption-style-picker {
  color: #a7b8a1;
}
.wordlight-ui[data-theme='dark'] .compact-range > span {
  color: #a7b8a1;
}
.wordlight-ui[data-theme='dark'] .compact-range input {
  accent-color: #d9ef97;
}
.wordlight-ui[data-theme='dark'] .inline-error {
  background: #2a2015;
  color: #e3be8e;
}

/* --------------------------------------------------------------------------
   Visual polish: a little more depth, focus and personality.
   -------------------------------------------------------------------------- */
.learning-panel,
.appearance-popover,
.hover-card,
.transcript-row,
.panel-footer,
.translation-source-control,
.theme-picker > div,
.caption-style-picker > div{
  transition:
    background-color 0.2s ease,
    border-color 0.2s ease,
    color 0.2s ease,
    box-shadow 0.2s ease;
}
.transcript-row:not(.current):hover {
  background: #f5f8ee;
}
.transcript-row.current {
  background: linear-gradient(90deg, #edf3e2, #f5f8ee);
}
.search-field {
  transition:
    background-color 0.15s ease,
    border-color 0.15s ease,
    box-shadow 0.15s ease;
}
.search-field:focus-within {
  border-color: #b9cc9c;
  box-shadow: 0 0 0 3px #d9ef9720;
}
.primary-button {
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease,
    background-color 0.15s ease;
  box-shadow: 0 7px 18px #b4c78422;
}
.primary-button:not(:disabled):hover {
  transform: translateY(-1px);
  box-shadow: 0 10px 24px #a9bf762e;
}
.launch-pill {
  transition:
    transform 0.15s ease,
    box-shadow 0.15s ease,
    background-color 0.15s ease;
}
.launch-pill:hover {
  transform: translateY(-1px);
  box-shadow: 0 8px 28px #1e331c24;
}

.wordlight-ui[data-theme='dark'] .learning-panel {
  background:
    radial-gradient(120% 60% at 100% -10%, #d9ef9709, transparent 55%),
    radial-gradient(90% 60% at 0% 110%, #9fb77906, transparent 60%), #0b1210;
}
.wordlight-ui[data-theme='dark'] .panel-header {
  background: linear-gradient(180deg, #0d1512cc, transparent);
}
.wordlight-ui[data-theme='dark'] .transcript-row:not(.current):hover {
  background: #121f18;
}
.wordlight-ui[data-theme='dark'] .transcript-row.current {
  background: linear-gradient(90deg, #1b2e22, #15231b);
  box-shadow: inset 0 0 32px #d9ef9705;
}
.wordlight-ui[data-theme='dark'] .search-field:focus-within {
  border-color: #708d4b;
  box-shadow: 0 0 0 3px #d9ef9718;
}
.wordlight-ui[data-theme='dark'] .translation-source-control [role='radio'].selected {
  background: linear-gradient(180deg, #293d2d, #213126);
}
.wordlight-ui[data-theme='dark'] .primary-button {
  background: linear-gradient(180deg, #e3f7aa, #cee783) !important;
  box-shadow: 0 8px 22px #d9ef9718;
}
.wordlight-ui[data-theme='dark'] .primary-button:not(:disabled):hover {
  box-shadow: 0 12px 28px #d9ef9722;
}
.wordlight-ui[data-theme='dark'] .caption-style-picker button.selected,
.wordlight-ui[data-theme='dark'] .theme-picker button.selected {
  background: linear-gradient(180deg, #2b4130, #223428);
}

/* @include styles/player-word-detail.css */
/* @include styles/player-captions.css */

/* @include styles/player-caption-dock.css */

/* @include styles/player-speed.css */

/* @include styles/player-hover-shortcuts.css */

/* @include styles/player-cinema-colors.css */

/* @include styles/player-themes-stream.css */
/* @include styles/dub-volume.css */
/* @include styles/player-video-bar.css */


`;var E0=$(be(),1),D0=null;function lI(e){D0??=fetch(zr("fonts.css")).then(a=>a.ok?a.text():"").catch(()=>""),D0.then(a=>{if(!a||!e.host.isConnected)return;let t=document.createElement("style");t.textContent=a.replaceAll("url(fonts/",`url(${zr("fonts/")}`),e.prepend(t)})}function uI(e){let a=document.createElement("div");a.id="wordlight-root";let t=a.attachShadow({mode:"open"}),l=document.createElement("style");l.textContent=M0,t.append(l),lI(t);let u=document.createElement("div");t.append(u),document.body.append(a);let o=new ad(a),r=(0,B0.createRoot)(u);return r.render((0,E0.jsx)(k0,{adapter:e,layout:o})),()=>{r.unmount(),e.dispose(),o.dispose(),a.remove()}}if(location.hostname==="www.youtube.com"){let l=function(){let o=new URL(location.href).searchParams.get("v")||"",r=document.querySelector("video.html5-main-video");o&&r&&(o!==a||r!==t)?(e?.(),a=o,t=r,e=uI(new td(r))):!o&&e&&(e(),e=void 0,a="",t=null)};oI=l;let e,a="",t=null,u=()=>{l(),setTimeout(l,500)};document.addEventListener("yt-navigate-finish",u),document.addEventListener("yt-player-updated",u),window.addEventListener("popstate",u),setInterval(l,1500),l()}var oI;})();
/*! Bundled license information:

scheduler/cjs/scheduler.production.js:
  (**
   * @license React
   * scheduler.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react.production.js:
  (**
   * @license React
   * react.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.js:
  (**
   * @license React
   * react-dom.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom-client.production.js:
  (**
   * @license React
   * react-dom-client.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.js:
  (**
   * @license React
   * react-jsx-runtime.production.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

lucide-react/dist/esm/shared/src/utils/toKebabCase.mjs:
lucide-react/dist/esm/shared/src/utils/toLucideIconData.mjs:
lucide-react/dist/esm/shared/src/utils/toCamelCase.mjs:
lucide-react/dist/esm/shared/src/utils/toPascalCase.mjs:
lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs:
lucide-react/dist/esm/shared/src/build/defaultAttributes.mjs:
lucide-react/dist/esm/shared/src/build/buildLucideIconNode.mjs:
lucide-react/dist/esm/shared/src/build/buildLucideIconForReact.mjs:
lucide-react/dist/esm/shared/src/utils/hasA11yProp.mjs:
lucide-react/dist/esm/context.mjs:
lucide-react/dist/esm/Icon.mjs:
lucide-react/dist/esm/createLucideIcon.mjs:
lucide-react/dist/esm/icons/arrow-down.mjs:
lucide-react/dist/esm/icons/arrow-right.mjs:
lucide-react/dist/esm/icons/book-open.mjs:
lucide-react/dist/esm/icons/bookmark-check.mjs:
lucide-react/dist/esm/icons/bookmark.mjs:
lucide-react/dist/esm/icons/check.mjs:
lucide-react/dist/esm/icons/chevron-left.mjs:
lucide-react/dist/esm/icons/chevron-right.mjs:
lucide-react/dist/esm/icons/circle-check.mjs:
lucide-react/dist/esm/icons/circle-question-mark.mjs:
lucide-react/dist/esm/icons/file-up.mjs:
lucide-react/dist/esm/icons/headphones.mjs:
lucide-react/dist/esm/icons/highlighter.mjs:
lucide-react/dist/esm/icons/languages.mjs:
lucide-react/dist/esm/icons/list.mjs:
lucide-react/dist/esm/icons/loader-circle.mjs:
lucide-react/dist/esm/icons/move-vertical.mjs:
lucide-react/dist/esm/icons/panel-right-close.mjs:
lucide-react/dist/esm/icons/pause.mjs:
lucide-react/dist/esm/icons/play.mjs:
lucide-react/dist/esm/icons/refresh-cw.mjs:
lucide-react/dist/esm/icons/repeat-2.mjs:
lucide-react/dist/esm/icons/search.mjs:
lucide-react/dist/esm/icons/settings-2.mjs:
lucide-react/dist/esm/icons/skip-back.mjs:
lucide-react/dist/esm/icons/sparkles.mjs:
lucide-react/dist/esm/icons/star.mjs:
lucide-react/dist/esm/icons/volume-2.mjs:
lucide-react/dist/esm/icons/x.mjs:
lucide-react/dist/esm/lucide-react.mjs:
  (**
   * @license lucide-react v1.65.0 - ISC
   *
   * This source code is licensed under the ISC license.
   * See the LICENSE file in the root directory of this source tree.
   *)
*/
