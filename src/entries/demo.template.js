var J0=Object.create;var Kc=Object.defineProperty;var $0=Object.getOwnPropertyDescriptor;var eS=Object.getOwnPropertyNames;var aS=Object.getPrototypeOf,tS=Object.prototype.hasOwnProperty;var Za=(e,a)=>()=>{try{return a||e((a={exports:{}}).exports,a),a.exports}catch(t){throw a=0,t}};var lS=(e,a,t,l)=>{if(a&&typeof a=="object"||typeof a=="function")for(let o of eS(a))!tS.call(e,o)&&o!==t&&Kc(e,o,{get:()=>a[o],enumerable:!(l=$0(a,o))||l.enumerable});return e};var j=(e,a,t)=>(t=e!=null?J0(aS(e)):{},lS(a||!e||!e.__esModule?Kc(t,"default",{value:e,enumerable:!0}):t,e));var ip=Za(H=>{"use strict";var Md=Symbol.for("react.transitional.element"),oS=Symbol.for("react.portal"),uS=Symbol.for("react.fragment"),rS=Symbol.for("react.strict_mode"),nS=Symbol.for("react.profiler"),iS=Symbol.for("react.consumer"),dS=Symbol.for("react.context"),sS=Symbol.for("react.forward_ref"),fS=Symbol.for("react.suspense"),cS=Symbol.for("react.memo"),ep=Symbol.for("react.lazy"),pS=Symbol.for("react.activity"),mS=Symbol.for("react.view_transition"),Qc=Symbol.iterator;function hS(e){return e===null||typeof e!="object"?null:(e=Qc&&e[Qc]||e["@@iterator"],typeof e=="function"?e:null)}var ap={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},tp=Object.assign,lp={};function Kl(e,a,t){this.props=e,this.context=a,this.refs=lp,this.updater=t||ap}Kl.prototype.isReactComponent={};Kl.prototype.setState=function(e,a){if(typeof e!="object"&&typeof e!="function"&&e!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,e,a,"setState")};Kl.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,"forceUpdate")};function op(){}op.prototype=Kl.prototype;function Dd(e,a,t){this.props=e,this.context=a,this.refs=lp,this.updater=t||ap}var Bd=Dd.prototype=new op;Bd.constructor=Dd;tp(Bd,Kl.prototype);Bd.isPureReactComponent=!0;var Wc=Array.isArray;function kd(){}var oe={H:null,A:null,T:null,S:null},up=Object.prototype.hasOwnProperty;function Ed(e,a,t){var l=t.ref;return{$$typeof:Md,type:e,key:a,ref:l!==void 0?l:null,props:t}}function gS(e,a){return Ed(e.type,a,e.props)}function Rd(e){return typeof e=="object"&&e!==null&&e.$$typeof===Md}function LS(e){var a={"=":"=0",":":"=2"};return"$"+e.replace(/[=:]/g,function(t){return a[t]})}var Jc=/\/+/g;function Ad(e,a){return typeof e=="object"&&e!==null&&e.key!=null?LS(""+e.key):a.toString(36)}function xS(e){switch(e.status){case"fulfilled":return e.value;case"rejected":throw e.reason;default:switch(typeof e.status=="string"?e.then(kd,kd):(e.status="pending",e.then(function(a){e.status==="pending"&&(e.status="fulfilled",e.value=a)},function(a){e.status==="pending"&&(e.status="rejected",e.reason=a)})),e.status){case"fulfilled":return e.value;case"rejected":throw e.reason}}throw e}function Zl(e,a,t,l,o){var u=typeof e;(u==="undefined"||u==="boolean")&&(e=null);var r=!1;if(e===null)r=!0;else switch(u){case"bigint":case"string":case"number":r=!0;break;case"object":switch(e.$$typeof){case Md:case oS:r=!0;break;case ep:return r=e._init,Zl(r(e._payload),a,t,l,o)}}if(r)return o=o(e),r=l===""?"."+Ad(e,0):l,Wc(o)?(t="",r!=null&&(t=r.replace(Jc,"$&/")+"/"),Zl(o,a,t,"",function(s){return s})):o!=null&&(Rd(o)&&(o=gS(o,t+(o.key==null||e&&e.key===o.key?"":(""+o.key).replace(Jc,"$&/")+"/")+r)),a.push(o)),1;r=0;var n=l===""?".":l+":";if(Wc(e))for(var i=0;i<e.length;i++)l=e[i],u=n+Ad(l,i),r+=Zl(l,a,t,u,o);else if(i=hS(e),typeof i=="function")for(e=i.call(e),i=0;!(l=e.next()).done;)l=l.value,u=n+Ad(l,i++),r+=Zl(l,a,t,u,o);else if(u==="object"){if(typeof e.then=="function")return Zl(xS(e),a,t,l,o);throw a=String(e),Error("Objects are not valid as a React child (found: "+(a==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":a)+"). If you meant to render a collection of children, use an array instead.")}return r}function Yr(e,a,t){if(e==null)return e;var l=[],o=0;return Zl(e,l,"","",function(u){return a.call(t,u,o++)}),l}function SS(e){if(e._status===-1){var a=e._result,t=a();t.then(function(l){(e._status===0||e._status===-1)&&(e._status=1,e._result=l,t.status===void 0&&(t.status="fulfilled",t.value=l))},function(l){(e._status===0||e._status===-1)&&(e._status=2,e._result=l,t.status===void 0&&(t.status="rejected",t.reason=l))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var $c=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function rp(e){var a=oe.T,t={};t.types=a!==null?a.types:null,oe.T=t;try{var l=e(),o=oe.S;o!==null&&o(t,l),typeof l=="object"&&l!==null&&typeof l.then=="function"&&l.then(kd,$c)}catch(u){$c(u)}finally{a!==null&&t.types!==null&&(a.types=t.types),oe.T=a}}function np(e){var a=oe.T;if(a!==null){var t=a.types;t===null?a.types=[e]:t.indexOf(e)===-1&&t.push(e)}else rp(np.bind(null,e))}var CS={map:Yr,forEach:function(e,a,t){Yr(e,function(){a.apply(this,arguments)},t)},count:function(e){var a=0;return Yr(e,function(){a++}),a},toArray:function(e){return Yr(e,function(a){return a})||[]},only:function(e){if(!Rd(e))throw Error("React.Children.only expected to receive a single React element child.");return e}};H.Activity=pS;H.Children=CS;H.Component=Kl;H.Fragment=uS;H.Profiler=nS;H.PureComponent=Dd;H.StrictMode=rS;H.Suspense=fS;H.ViewTransition=mS;H.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=oe;H.__COMPILER_RUNTIME={__proto__:null,c:function(e){return oe.H.useMemoCache(e)}};H.addTransitionType=np;H.cache=function(e){return function(){return e.apply(null,arguments)}};H.cacheSignal=function(){return null};H.cloneElement=function(e,a,t){if(e==null)throw Error("The argument must be a React element, but you passed "+e+".");var l=tp({},e.props),o=e.key;if(a!=null)for(u in a.key!==void 0&&(o=""+a.key),a)!up.call(a,u)||u==="key"||u==="__self"||u==="__source"||u==="ref"&&a.ref===void 0||(l[u]=a[u]);var u=arguments.length-2;if(u===1)l.children=t;else if(1<u){for(var r=Array(u),n=0;n<u;n++)r[n]=arguments[n+2];l.children=r}return Ed(e.type,o,l)};H.createContext=function(e){return e={$$typeof:dS,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:iS,_context:e},e};H.createElement=function(e,a,t){var l,o={},u=null;if(a!=null)for(l in a.key!==void 0&&(u=""+a.key),a)up.call(a,l)&&l!=="key"&&l!=="__self"&&l!=="__source"&&(o[l]=a[l]);var r=arguments.length-2;if(r===1)o.children=t;else if(1<r){for(var n=Array(r),i=0;i<r;i++)n[i]=arguments[i+2];o.children=n}if(e&&e.defaultProps)for(l in r=e.defaultProps,r)o[l]===void 0&&(o[l]=r[l]);return Ed(e,u,o)};H.createRef=function(){return{current:null}};H.forwardRef=function(e){return{$$typeof:sS,render:e}};H.isValidElement=Rd;H.lazy=function(e){return{$$typeof:ep,_payload:{_status:-1,_result:e},_init:SS}};H.memo=function(e,a){return{$$typeof:cS,type:e,compare:a===void 0?null:a}};H.startTransition=rp;H.unstable_useCacheRefresh=function(){return oe.H.useCacheRefresh()};H.use=function(e){return oe.H.use(e)};H.useActionState=function(e,a,t){return oe.H.useActionState(e,a,t)};H.useCallback=function(e,a){return oe.H.useCallback(e,a)};H.useContext=function(e){return oe.H.useContext(e)};H.useDebugValue=function(){};H.useDeferredValue=function(e,a){return oe.H.useDeferredValue(e,a)};H.useEffect=function(e,a){return oe.H.useEffect(e,a)};H.useEffectEvent=function(e){return oe.H.useEffectEvent(e)};H.useId=function(){return oe.H.useId()};H.useImperativeHandle=function(e,a,t){return oe.H.useImperativeHandle(e,a,t)};H.useInsertionEffect=function(e,a){return oe.H.useInsertionEffect(e,a)};H.useLayoutEffect=function(e,a){return oe.H.useLayoutEffect(e,a)};H.useMemo=function(e,a){return oe.H.useMemo(e,a)};H.useOptimistic=function(e,a){return oe.H.useOptimistic(e,a)};H.useReducer=function(e,a,t){return oe.H.useReducer(e,a,t)};H.useRef=function(e){return oe.H.useRef(e)};H.useState=function(e){return oe.H.useState(e)};H.useSyncExternalStore=function(e,a,t){return oe.H.useSyncExternalStore(e,a,t)};H.useTransition=function(){return oe.H.useTransition()};H.version="19.3.1"});var Sa=Za((g1,dp)=>{"use strict";dp.exports=ip()});var Sp=Za(fe=>{"use strict";function Ud(e,a){var t=e.length;e.push(a);e:for(;0<t;){var l=t-1>>>1,o=e[l];if(0<jr(o,a))e[l]=a,e[t]=o,t=l;else break e}}function Ka(e){return e.length===0?null:e[0]}function Kr(e){if(e.length===0)return null;var a=e[0],t=e.pop();if(t!==a){e[0]=t;e:for(var l=0,o=e.length,u=o>>>1;l<u;){var r=2*(l+1)-1,n=e[r],i=r+1,s=e[i];if(0>jr(n,t))i<o&&0>jr(s,n)?(e[l]=s,e[i]=t,l=i):(e[l]=n,e[r]=t,l=r);else if(i<o&&0>jr(s,t))e[l]=s,e[i]=t,l=i;else break e}}return a}function jr(e,a){var t=e.sortIndex-a.sortIndex;return t!==0?t:e.id-a.id}fe.unstable_now=void 0;typeof performance=="object"&&typeof performance.now=="function"?(sp=performance,fe.unstable_now=function(){return sp.now()}):(zd=Date,fp=zd.now(),fe.unstable_now=function(){return zd.now()-fp});var sp,zd,fp,mt=[],Rt=[],yS=1,Ca=null,He=3,Nd=!1,hu=!1,gu=!1,Hd=!1,mp=typeof setTimeout=="function"?setTimeout:null,hp=typeof clearTimeout=="function"?clearTimeout:null,cp=typeof setImmediate<"u"?setImmediate:null;function Zr(e){for(var a=Ka(Rt);a!==null;){if(a.callback===null)Kr(Rt);else if(a.startTime<=e)Kr(Rt),a.sortIndex=a.expirationTime,Ud(mt,a);else break;a=Ka(Rt)}}function Pd(e){if(gu=!1,Zr(e),!hu)if(Ka(mt)!==null)hu=!0,Wl||(Wl=!0,Ql());else{var a=Ka(Rt);a!==null&&_d(Pd,a.startTime-e)}}var Wl=!1,Lu=-1,gp=5,Lp=-1;function xp(){return Hd?!0:!(fe.unstable_now()-Lp<gp)}function Od(){if(Hd=!1,Wl){var e=fe.unstable_now();Lp=e;var a=!0;try{e:{hu=!1,gu&&(gu=!1,hp(Lu),Lu=-1),Nd=!0;var t=He;try{a:{for(Zr(e),Ca=Ka(mt);Ca!==null&&!(Ca.expirationTime>e&&xp());){var l=Ca.callback;if(typeof l=="function"){Ca.callback=null,He=Ca.priorityLevel;var o=l(Ca.expirationTime<=e);if(e=fe.unstable_now(),typeof o=="function"){Ca.callback=o,Zr(e),a=!0;break a}Ca===Ka(mt)&&Kr(mt),Zr(e)}else Kr(mt);Ca=Ka(mt)}if(Ca!==null)a=!0;else{var u=Ka(Rt);u!==null&&_d(Pd,u.startTime-e),a=!1}}break e}finally{Ca=null,He=t,Nd=!1}a=void 0}}finally{a?Ql():Wl=!1}}}var Ql;typeof cp=="function"?Ql=function(){cp(Od)}:typeof MessageChannel<"u"?(qd=new MessageChannel,pp=qd.port2,qd.port1.onmessage=Od,Ql=function(){pp.postMessage(null)}):Ql=function(){mp(Od,0)};var qd,pp;function _d(e,a){Lu=mp(function(){e(fe.unstable_now())},a)}fe.unstable_IdlePriority=5;fe.unstable_ImmediatePriority=1;fe.unstable_LowPriority=4;fe.unstable_NormalPriority=3;fe.unstable_Profiling=null;fe.unstable_UserBlockingPriority=2;fe.unstable_cancelCallback=function(e){e.callback=null};fe.unstable_forceFrameRate=function(e){0>e||125<e?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):gp=0<e?Math.floor(1e3/e):5};fe.unstable_getCurrentPriorityLevel=function(){return He};fe.unstable_next=function(e){switch(He){case 1:case 2:case 3:var a=3;break;default:a=He}var t=He;He=a;try{return e()}finally{He=t}};fe.unstable_requestPaint=function(){Hd=!0};fe.unstable_runWithPriority=function(e,a){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var t=He;He=e;try{return a()}finally{He=t}};fe.unstable_scheduleCallback=function(e,a,t){var l=fe.unstable_now();switch(typeof t=="object"&&t!==null?(t=t.delay,t=typeof t=="number"&&0<t?l+t:l):t=l,e){case 1:var o=-1;break;case 2:o=250;break;case 5:o=1073741823;break;case 4:o=1e4;break;default:o=5e3}return o=t+o,e={id:yS++,callback:a,priorityLevel:e,startTime:t,expirationTime:o,sortIndex:-1},t>l?(e.sortIndex=t,Ud(Rt,e),Ka(mt)===null&&e===Ka(Rt)&&(gu?(hp(Lu),Lu=-1):gu=!0,_d(Pd,t-l))):(e.sortIndex=o,Ud(mt,e),hu||Nd||(hu=!0,Wl||(Wl=!0,Ql()))),e};fe.unstable_shouldYield=xp;fe.unstable_wrapCallback=function(e){var a=He;return function(){var t=He;He=a;try{return e.apply(this,arguments)}finally{He=t}}}});var yp=Za((x1,Cp)=>{"use strict";Cp.exports=Sp()});var bp=Za(Pe=>{"use strict";var vS=Sa();function Ip(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function zt(){}var Ge={d:{f:zt,r:function(){throw Error(Ip(522))},D:zt,C:zt,L:zt,m:zt,X:zt,S:zt,M:zt},p:0,findDOMNode:null},IS=Symbol.for("react.portal"),bS=Symbol.for("react.recoverable"),vp=Symbol.for("react.optimistic_key");function wS(e,a,t){var l=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:IS,key:l==null?null:l===vp?vp:""+l,children:e,containerInfo:a,implementation:t}}var xu=vS.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function Qr(e,a){if(e==="font")return"";if(typeof a=="string")return a==="use-credentials"?a:""}Pe.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=Ge;Pe.browser=function(e){return{$$typeof:bS,_reason:e}};Pe.createPortal=function(e,a){var t=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!a||a.nodeType!==1&&a.nodeType!==9&&a.nodeType!==11)throw Error(Ip(299));return wS(e,a,null,t)};Pe.flushSync=function(e){var a=xu.T,t=Ge.p;try{if(xu.T=null,Ge.p=2,e)return e()}finally{xu.T=a,Ge.p=t,Ge.d.f()}};Pe.preconnect=function(e,a){typeof e=="string"&&(a?(a=a.crossOrigin,a=typeof a=="string"?a==="use-credentials"?a:"":void 0):a=null,Ge.d.C(e,a))};Pe.prefetchDNS=function(e){typeof e=="string"&&Ge.d.D(e)};Pe.preinit=function(e,a){if(typeof e=="string"&&a&&typeof a.as=="string"){var t=a.as,l=Qr(t,a.crossOrigin),o=typeof a.integrity=="string"?a.integrity:void 0,u=typeof a.fetchPriority=="string"?a.fetchPriority:void 0;t==="style"?Ge.d.S(e,typeof a.precedence=="string"?a.precedence:void 0,{crossOrigin:l,integrity:o,fetchPriority:u}):t==="script"&&Ge.d.X(e,{crossOrigin:l,integrity:o,fetchPriority:u,nonce:typeof a.nonce=="string"?a.nonce:void 0})}};Pe.preinitModule=function(e,a){if(typeof e=="string")if(typeof a=="object"&&a!==null){if(a.as==null||a.as==="script"){var t=Qr(a.as,a.crossOrigin);Ge.d.M(e,{crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}}else a==null&&Ge.d.M(e)};Pe.preload=function(e,a){if(typeof e=="string"&&typeof a=="object"&&a!==null&&typeof a.as=="string"){var t=a.as,l=Qr(t,a.crossOrigin);Ge.d.L(e,t,{crossOrigin:l,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,type:typeof a.type=="string"?a.type:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0,referrerPolicy:typeof a.referrerPolicy=="string"?a.referrerPolicy:void 0,imageSrcSet:typeof a.imageSrcSet=="string"?a.imageSrcSet:void 0,imageSizes:typeof a.imageSizes=="string"?a.imageSizes:void 0,media:typeof a.media=="string"?a.media:void 0})}};Pe.preloadModule=function(e,a){if(typeof e=="string")if(a){var t=Qr(a.as,a.crossOrigin);Ge.d.m(e,{as:typeof a.as=="string"&&a.as!=="script"?a.as:void 0,crossOrigin:t,integrity:typeof a.integrity=="string"?a.integrity:void 0,nonce:typeof a.nonce=="string"?a.nonce:void 0,fetchPriority:typeof a.fetchPriority=="string"?a.fetchPriority:void 0})}else Ge.d.m(e)};Pe.requestFormReset=function(e){Ge.d.r(e)};Pe.unstable_batchedUpdates=function(e,a){return e(a)};Pe.useFormState=function(e,a,t){return xu.H.useFormState(e,a,t)};Pe.useFormStatus=function(){return xu.H.useHostTransitionStatus()};Pe.version="19.3.1"});var Ap=Za((C1,Tp)=>{"use strict";function wp(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(wp)}catch(e){console.error(e)}}wp(),Tp.exports=bp()});var px=Za(Ei=>{"use strict";var we=yp(),ch=Sa(),TS=Ap();function C(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var t=2;t<arguments.length;t++)a+="&args[]="+encodeURIComponent(arguments[t])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function ph(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function ur(e){for(var a=e,t=a;t&&!t.alternate;)a=t,(a.flags&4098)!==0&&(e=a.return),t=a.return;for(;a.return;)a=a.return;return a.tag===3?e:null}function mh(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function hh(e){if(e.tag===31){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function kp(e){if(ur(e)!==e)throw Error(C(188))}function AS(e){var a=e.alternate;if(!a){if(a=ur(e),a===null)throw Error(C(188));return a!==e?null:e}for(var t=e,l=a;;){var o=t.return;if(o===null)break;var u=o.alternate;if(u===null){if(l=o.return,l!==null){t=l;continue}break}if(o.child===u.child){for(u=o.child;u;){if(u===t)return kp(o),e;if(u===l)return kp(o),a;u=u.sibling}throw Error(C(188))}if(t.return!==l.return)t=o,l=u;else{for(var r=!1,n=o.child;n;){if(n===t){r=!0,t=o,l=u;break}if(n===l){r=!0,l=o,t=u;break}n=n.sibling}if(!r){for(n=u.child;n;){if(n===t){r=!0,t=u,l=o;break}if(n===l){r=!0,l=u,t=o;break}n=n.sibling}if(!r)throw Error(C(189))}}if(t.alternate!==l)throw Error(C(190))}if(t.tag!==3)throw Error(C(188));return t.stateNode.current===t?e:a}function gh(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=gh(e),a!==null)return a;e=e.sibling}return null}function aa(e,a,t,l,o,u){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&t(e,l,o,u)||(e.tag!==22||e.memoizedState===null)&&(a||e.tag!==5&&e.tag!==27)&&aa(e.child,a,t,l,o,u))return!0;e=e.sibling}return!1}function El(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function Mp(e){var a=!1;for(e=e.return;e!==null&&(e.tag===4&&(a=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return a}function Lh(e){var a=[null,null],t=El(e);return t===null||xh(a,e,t.child,{foundSelf:!1}),a}function xh(e,a,t,l){for(;t!==null;){if(t===a)l.foundSelf=!0;else if(t.tag===5||t.tag===27||t.tag===6){if(l.foundSelf)return e[1]=t,!0;e[0]=t}else if((t.tag!==22||t.memoizedState===null)&&xh(e,a,t.child,l))return!0;t=t.sibling}return!1}function be(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(C(559))}}var oo=null,Ss=null;function kS(e,a,t){return e===t?!0:e===a?(oo=e,!0):!1}function MS(e,a,t){return e===t?(Ss=e,!1):e===a?(Ss!==null&&(oo=e),!0):!1}function Dp(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function Cs(e,a,t){for(var l=0,o=e;o;o=t(o))l++;o=0;for(var u=a;u;u=t(u))o++;for(;0<l-o;)e=t(e),l--;for(;0<o-l;)a=t(a),o--;for(;l--;){if(e===a||a!==null&&e===a.alternate)return e;e=t(e),a=t(a)}return null}var te=Object.assign,DS=Symbol.for("react.element"),Wr=Symbol.for("react.transitional.element"),wu=Symbol.for("react.portal"),uo=Symbol.for("react.fragment"),Sh=Symbol.for("react.strict_mode"),ys=Symbol.for("react.profiler"),Ch=Symbol.for("react.consumer"),at=Symbol.for("react.context"),Bf=Symbol.for("react.forward_ref"),vs=Symbol.for("react.suspense"),Is=Symbol.for("react.suspense_list"),Ef=Symbol.for("react.memo"),Nt=Symbol.for("react.lazy"),bs=Symbol.for("react.activity"),BS=Symbol.for("react.legacy_hidden"),ES=Symbol.for("react.memo_cache_sentinel"),ws=Symbol.for("react.view_transition"),RS=Symbol.for("react.recoverable"),Bp=Symbol.iterator;function Su(e){return e===null||typeof e!="object"?null:(e=Bp&&e[Bp]||e["@@iterator"],typeof e=="function"?e:null)}var zS=Symbol.for("react.client.reference");function Ts(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===zS?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case uo:return"Fragment";case ys:return"Profiler";case Sh:return"StrictMode";case vs:return"Suspense";case Is:return"SuspenseList";case bs:return"Activity";case ws:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case wu:return"Portal";case at:return e.displayName||"Context";case Ch:return(e._context.displayName||"Context")+".Consumer";case Bf:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case Ef:return a=e.displayName||null,a!==null?a:Ts(e.type)||"Memo";case Nt:a=e._payload,e=e._init;try{return Ts(e(a))}catch{}}return null}var Tu=Array.isArray,U=ch.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,K=TS.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Sl={pending:!1,data:null,method:null,action:null},As=[],ro=-1;function it(e){return{current:e}}function Re(e){0>ro||(e.current=As[ro],As[ro]=null,ro--)}function ne(e,a){ro++,As[ro]=e.current,e.current=a}var ut=it(null),Gu=it(null),jt=it(null),Nn=it(null);function Hn(e,a){switch(ne(jt,a),ne(Gu,e),ne(ut,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?Xm(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=Xm(a),e=FL(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}Re(ut),ne(ut,e)}function Ao(){Re(ut),Re(Gu),Re(jt)}function ks(e){var a=e.memoizedState;a!==null&&(Uo._currentValue=a.memoizedState,ne(Nn,e)),a=ut.current;var t=FL(a,e.type);a!==t&&(ne(Gu,e),ne(ut,t))}function Pn(e){Gu.current===e&&(Re(ut),Re(Gu)),Nn.current===e&&(Re(Nn),Uo._currentValue=Sl)}var Fd,Ep;function qt(e){if(Fd===void 0)try{throw Error()}catch(t){var a=t.stack.trim().match(/\n( *(at )?)/);Fd=a&&a[1]||"",Ep=-1<t.stack.indexOf(`
    at`)?" (<anonymous>)":-1<t.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Fd+e+Ep}var Gd=!1;function Vd(e,a){if(!e||Gd)return"";Gd=!0;var t=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(a){var g=function(){throw Error()};if(Object.defineProperty(g.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(g,[])}catch(S){var d=S}Reflect.construct(e,[],g)}else{try{g.call()}catch(S){d=S}g=!1;try{var c=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),g=!0,new e}finally{g&&(c!==void 0?Object.defineProperty(e.prototype,"props",c):delete e.prototype.props)}}}else{try{throw Error()}catch(S){d=S}(g=e())&&typeof g.catch=="function"&&g.catch(function(){})}}catch(S){if(S&&d&&typeof S.stack=="string")return[S.stack,d.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var o=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");o&&o.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var u=l.DetermineComponentFrameRoot(),r=u[0],n=u[1];if(r&&n){var i=r.split(`
`),s=n.split(`
`);for(o=l=0;l<i.length&&!i[l].includes("DetermineComponentFrameRoot");)l++;for(;o<s.length&&!s[o].includes("DetermineComponentFrameRoot");)o++;if(l===i.length||o===s.length)for(l=i.length-1,o=s.length-1;1<=l&&0<=o&&i[l]!==s[o];)o--;for(;1<=l&&0<=o;l--,o--)if(i[l]!==s[o]){if(l!==1||o!==1)do if(l--,o--,0>o||i[l]!==s[o]){var p=`
`+i[l].replace(" at new "," at ");return e.displayName&&p.includes("<anonymous>")&&(p=p.replace("<anonymous>",e.displayName)),p}while(1<=l&&0<=o);break}}}finally{Gd=!1,Error.prepareStackTrace=t}return(t=e?e.displayName||e.name:"")?qt(t):""}function OS(e,a){switch(e.tag){case 26:case 27:case 5:return qt(e.type);case 16:return qt("Lazy");case 13:return e.child!==a&&a!==null?qt("Suspense Fallback"):qt("Suspense");case 19:return qt("SuspenseList");case 0:case 15:return Vd(e.type,!1);case 11:return Vd(e.type.render,!1);case 1:return Vd(e.type,!0);case 31:return qt("Activity");case 30:return qt("ViewTransition");default:return""}}function Rp(e){try{var a="",t=null;do a+=OS(e,t),t=e,e=e.return;while(e);return a}catch(l){return`
Error generating stack: `+l.message+`
`+l.stack}}var Ms=Object.prototype.hasOwnProperty,Rf=we.unstable_scheduleCallback,Xd=we.unstable_cancelCallback,qS=we.unstable_shouldYield,US=we.unstable_requestPaint,ca=we.unstable_now,NS=we.unstable_getCurrentPriorityLevel,yh=we.unstable_ImmediatePriority,vh=we.unstable_UserBlockingPriority,_n=we.unstable_NormalPriority,HS=we.unstable_LowPriority,Ih=we.unstable_IdlePriority,PS=we.log,_S=we.unstable_setDisableYieldValue,rr=null,pa=null;function _t(e){if(typeof PS=="function"&&_S(e),pa&&typeof pa.setStrictMode=="function")try{pa.setStrictMode(rr,e)}catch{}}var ma=Math.clz32?Math.clz32:VS,FS=Math.log,GS=Math.LN2;function VS(e){return e>>>=0,e===0?32:31-(FS(e)/GS|0)|0}var Jr=256,$r=262144,en=4194304;function ml(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function pi(e,a,t){var l=e.pendingLanes;if(l===0)return 0;var o=0,u=e.suspendedLanes,r=e.pingedLanes;e=e.warmLanes;var n=l&134217727;return n!==0?(l=n&~u,l!==0?o=ml(l):(r&=n,r!==0?o=ml(r):t||(t=n&~e,t!==0&&(o=ml(t))))):(n=l&~u,n!==0?o=ml(n):r!==0?o=ml(r):t||(t=l&~e,t!==0&&(o=ml(t)))),o===0?0:a!==0&&a!==o&&(a&u)===0&&(u=o&-o,t=a&-a,u>=t||u===32&&(t&4194048)!==0)?a:o}function nr(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function bh(e,a){(a&8)!==0&&(a|=a&32);var t=e.entangledLanes;if(t!==0)for(e=e.entanglements,t&=a;0<t;){var l=31-ma(t),o=1<<l;a|=e[l],t&=~o}return a}function XS(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function wh(){var e=en;return en<<=1,(en&62914560)===0&&(en=4194304),e}function Yd(e){for(var a=[],t=0;31>t;t++)a.push(e);return a}function ir(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function YS(e,a,t,l,o,u){var r=e.pendingLanes;e.pendingLanes=t,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=t,e.entangledLanes&=t,e.errorRecoveryDisabledLanes&=t,e.shellSuspendCounter=0;var n=e.entanglements,i=e.expirationTimes,s=e.hiddenUpdates;for(t=r&~t;0<t;){var p=31-ma(t),g=1<<p;n[p]=0,i[p]=-1;var d=s[p];if(d!==null)for(s[p]=null,p=0;p<d.length;p++){var c=d[p];c!==null&&(c.lane&=-536870913)}t&=~g}l!==0&&Th(e,l,0),u!==0&&o===0&&e.tag!==0&&(e.suspendedLanes|=u&~(r&~a))}function Th(e,a,t){e.pendingLanes|=a,e.suspendedLanes&=~a;var l=31-ma(a);e.entangledLanes|=a,e.entanglements[l]=e.entanglements[l]|1073741824|t&261930}function Ah(e,a){var t=e.entangledLanes|=a;for(e=e.entanglements;t;){var l=31-ma(t),o=1<<l;o&a|e[l]&a&&(e[l]|=a),t&=~o}}function kh(e,a){var t=a&-a;return t=(t&42)!==0?1:zf(t),(t&(e.suspendedLanes|a))!==0?0:t}function zf(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Of(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Mh(){var e=K.p;return e!==0?e:(e=window.event,e===void 0?32:sx(e.type))}function zp(e,a){var t=K.p;try{return K.p=e,a()}finally{K.p=t}}var At=Math.random().toString(36).slice(2),Be="__reactFiber$"+At,ta="__reactProps$"+At,Po="__reactContainer$"+At,Op="__reactEvents$"+At,jS="__reactListeners$"+At,ZS="__reactHandles$"+At,qp="__reactResources$"+At,dr="__reactMarker$"+At,Fn="__reactLoad$"+At;function mi(e){delete e[Be],delete e[ta],delete e[jS],delete e[ZS]}function Ll(e){var a;if(a=e[Be])return a;for(var t=e.parentNode;t;){if(a=t[Po]||t[Be]){if(t=a.alternate,a.child!==null||t!==null&&t.child!==null)for(e=$m(e);e!==null;){if(t=e[Be])return t;e=$m(e)}return a}e=t,t=e.parentNode}return null}function _o(e){if(e=e[Be]||e[Po]){var a=e.tag;if(a===5||a===6||a===13||a===31||a===26||a===27||a===3)return e}return null}function Au(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(C(33))}function Lo(e){var a=e[qp];return a||(a=e[qp]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function ke(e){e[dr]=!0}function Dh(e){e[Fn]=void 0}var Bh=new Set,Eh={};function Rl(e,a){ko(e,a),ko(e+"Capture",a)}function ko(e,a){for(Eh[e]=a,e=0;e<a.length;e++)Bh.add(a[e])}var KS=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),Up={},Np={};function QS(e){return Ms.call(Np,e)?!0:Ms.call(Up,e)?!1:KS.test(e)?Np[e]=!0:(Up[e]=!0,!1)}var Y=!1;function Hp(){var e=Y;return Y=!1,e}function Sn(e,a,t){if(QS(a))if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var l=a.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,t)}}function an(e,a,t){if(t===null)e.removeAttribute(a);else{switch(typeof t){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,t)}}function ht(e,a,t,l){if(l===null)e.removeAttribute(t);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(t);return}e.setAttributeNS(a,t,l)}}function ia(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Rh(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function WS(e,a,t){var l=Object.getOwnPropertyDescriptor(e.constructor.prototype,a);if(!e.hasOwnProperty(a)&&typeof l<"u"&&typeof l.get=="function"&&typeof l.set=="function"){var o=l.get,u=l.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return o.call(this)},set:function(r){t=""+r,u.call(this,r)}}),Object.defineProperty(e,a,{enumerable:l.enumerable}),{getValue:function(){return t},setValue:function(r){t=""+r},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function Ds(e){if(!e._valueTracker){var a=Rh(e)?"checked":"value";e._valueTracker=WS(e,a,""+e[a])}}function zh(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var t=a.getValue(),l="";return e&&(l=Rh(e)?e.checked?"true":"false":e.value),e=l,e!==t?(a.setValue(e),!0):!1}var JS=/[\n"\\]/g;function wa(e){return e.replace(JS,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function Bs(e,a,t,l,o,u,r,n){e.name="",r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"?e.type=r:e.removeAttribute("type"),a!=null?r==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+ia(a)):e.value!==""+ia(a)&&(e.value=""+ia(a)):r!=="submit"&&r!=="reset"||e.removeAttribute("value"),a!=null?r==="number"&&e.value==a?jd(e,ia(e.value)):jd(e,ia(a)):t!=null?jd(e,ia(t)):l!=null&&e.removeAttribute("value"),o==null&&u!=null&&(e.defaultChecked=!!u),o!=null&&(e.checked=o&&typeof o!="function"&&typeof o!="symbol"),n!=null&&typeof n!="function"&&typeof n!="symbol"&&typeof n!="boolean"?e.name=""+ia(n):e.removeAttribute("name")}function Oh(e,a,t,l,o,u,r,n){if(u!=null&&typeof u!="function"&&typeof u!="symbol"&&typeof u!="boolean"&&(e.type=u),a!=null||t!=null){if(!(u!=="submit"&&u!=="reset"||a!=null)){Ds(e);return}t=t!=null?""+ia(t):"",a=a!=null?""+ia(a):t,n||a===e.value||(e.value=a),e.defaultValue=a}l=l??o,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=n?e.checked:!!l,e.defaultChecked=!!l,r!=null&&typeof r!="function"&&typeof r!="symbol"&&typeof r!="boolean"&&(e.name=r),Ds(e)}function jd(e,a){e.defaultValue!==""+a&&(e.defaultValue=""+a)}function xo(e,a,t,l){if(e=e.options,a){a={};for(var o=0;o<t.length;o++)a["$"+t[o]]=!0;for(t=0;t<e.length;t++)o=a.hasOwnProperty("$"+e[t].value),e[t].selected!==o&&(e[t].selected=o),o&&l&&(e[t].defaultSelected=!0)}else{for(t=""+ia(t),a=null,o=0;o<e.length;o++){if(e[o].value===t){e[o].selected=!0,l&&(e[o].defaultSelected=!0);return}a!==null||e[o].disabled||(a=e[o])}a!==null&&(a.selected=!0)}}function qh(e,a,t){if(a!=null&&(a=""+ia(a),a!==e.value&&(e.value=a),t==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=t!=null?""+ia(t):""}function Uh(e,a,t,l){if(a==null){if(l!=null){if(t!=null)throw Error(C(92));if(Tu(l)){if(1<l.length)throw Error(C(93));l=l[0]}t=l}t==null&&(t=""),a=t}t=ia(a),e.defaultValue=t,l=e.textContent,l===t&&l!==""&&l!==null&&(e.value=l),Ds(e)}function Mo(e,a){if(a){var t=e.firstChild;if(t&&t===e.lastChild&&t.nodeType===3){t.nodeValue=a;return}}e.textContent=a}var $S=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Pp(e,a,t){var l=a.indexOf("--")===0;t==null||typeof t=="boolean"||t===""?l?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":l?e.setProperty(a,t):typeof t!="number"||t===0||$S.has(a)?a==="float"?e.cssFloat=t:e[a]=(""+t).trim():e[a]=t+"px"}function Nh(e,a,t){if(a!=null&&typeof a!="object")throw Error(C(62));if(e=e.style,t!=null){for(var l in t)!t.hasOwnProperty(l)||a!=null&&a.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="",Y=!0);for(var o in a)l=a[o],a.hasOwnProperty(o)&&t[o]!==l&&(Pp(e,o,l),Y=!0)}else for(var u in a)a.hasOwnProperty(u)&&Pp(e,u,a[u])}function qf(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var eC=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),aC=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Cn(e){return aC.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function tt(){}var Es=null;function Uf(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var no=null,So=null;function _p(e){var a=_o(e);if(a&&(e=a.stateNode)){var t=e[ta]||null;e:switch(e=a.stateNode,a.type){case"input":if(Bs(e,t.value,t.defaultValue,t.defaultValue,t.checked,t.defaultChecked,t.type,t.name),a=t.name,t.type==="radio"&&a!=null){for(t=e;t.parentNode;)t=t.parentNode;for(t=t.querySelectorAll('input[name="'+wa(""+a)+'"][type="radio"]'),a=0;a<t.length;a++){var l=t[a];if(l!==e&&l.form===e.form){var o=l[ta]||null;if(!o)throw Error(C(90));Bs(l,o.value,o.defaultValue,o.defaultValue,o.checked,o.defaultChecked,o.type,o.name)}}for(a=0;a<t.length;a++)l=t[a],l.form===e.form&&zh(l)}break e;case"textarea":qh(e,t.value,t.defaultValue);break e;case"select":a=t.value,a!=null&&xo(e,!!t.multiple,a,!1)}}}var Zd=!1;function Hh(e,a,t){if(Zd)return e(a,t);Zd=!0;try{var l=e(a);return l}finally{if(Zd=!1,(no!==null||So!==null)&&(ki(),no&&(a=no,e=So,So=no=null,_p(a),e)))for(a=0;a<e.length;a++)_p(e[a])}}function Vu(e,a){var t=e.stateNode;if(t===null)return null;var l=t[ta]||null;if(l===null)return null;t=l[a];e:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break e;default:e=!1}if(e)return null;if(t&&typeof t!="function")throw Error(C(231,a,typeof t));return t}var yt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Rs=!1;if(yt)try{Jl={},Object.defineProperty(Jl,"passive",{get:function(){Rs=!0}}),window.addEventListener("test",Jl,Jl),window.removeEventListener("test",Jl,Jl)}catch{Rs=!1}var Jl,Ft=null,Nf=null,yn=null;function Ph(){if(yn)return yn;var e,a=Nf,t=a.length,l,o="value"in Ft?Ft.value:Ft.textContent,u=o.length;for(e=0;e<t&&a[e]===o[e];e++);var r=t-e;for(l=1;l<=r&&a[t-l]===o[u-l];l++);return yn=o.slice(e,1<l?1-l:void 0)}function vn(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function tn(){return!0}function Fp(){return!1}function je(e){function a(t,l,o,u,r){this._reactName=t,this._targetInst=o,this.type=l,this.nativeEvent=u,this.target=r,this.currentTarget=null;for(var n in e)e.hasOwnProperty(n)&&(t=e[n],this[n]=t?t(u):u[n]);return this.isDefaultPrevented=(u.defaultPrevented!=null?u.defaultPrevented:u.returnValue===!1)?tn:Fp,this.isPropagationStopped=Fp,this}return te(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var t=this.nativeEvent;t&&(t.preventDefault?t.preventDefault():typeof t.returnValue!="unknown"&&(t.returnValue=!1),this.isDefaultPrevented=tn)},stopPropagation:function(){var t=this.nativeEvent;t&&(t.stopPropagation?t.stopPropagation():typeof t.cancelBubble!="unknown"&&(t.cancelBubble=!0),this.isPropagationStopped=tn)},persist:function(){},isPersistent:tn}),a}var il={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},hi=je(il),sr=te({},il,{view:0,detail:0}),tC=je(sr),Kd,Qd,Cu,gi=te({},sr,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Hf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Cu&&(Cu&&e.type==="mousemove"?(Kd=e.screenX-Cu.screenX,Qd=e.screenY-Cu.screenY):Qd=Kd=0,Cu=e),Kd)},movementY:function(e){return"movementY"in e?e.movementY:Qd}}),Gp=je(gi),lC=te({},gi,{dataTransfer:0}),oC=je(lC),uC=te({},sr,{relatedTarget:0}),Wd=je(uC),rC=te({},il,{animationName:0,elapsedTime:0,pseudoElement:0}),nC=je(rC),iC=te({},il,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),dC=je(iC),sC=te({},il,{data:0}),Vp=je(sC),fC={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cC={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},pC={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function mC(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=pC[e])?!!a[e]:!1}function Hf(){return mC}var hC=te({},sr,{key:function(e){if(e.key){var a=fC[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=vn(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?cC[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Hf,charCode:function(e){return e.type==="keypress"?vn(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?vn(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),gC=je(hC),LC=te({},gi,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Xp=je(LC),xC=te({},il,{submitter:0}),SC=je(xC),CC=te({},sr,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Hf}),yC=je(CC),vC=te({},il,{propertyName:0,elapsedTime:0,pseudoElement:0}),IC=je(vC),bC=te({},gi,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),wC=je(bC),TC=te({},il,{newState:0,oldState:0,source:0}),AC=je(TC),kC=[9,13,27,32],Pf=yt&&"CompositionEvent"in window,Du=null;yt&&"documentMode"in document&&(Du=document.documentMode);var MC=yt&&"TextEvent"in window&&!Du,_h=yt&&(!Pf||Du&&8<Du&&11>=Du),Yp=" ",jp=!1;function Fh(e,a){switch(e){case"keyup":return kC.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function Gh(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var io=!1;function DC(e,a){switch(e){case"compositionend":return Gh(a);case"keypress":return a.which!==32?null:(jp=!0,Yp);case"textInput":return e=a.data,e===Yp&&jp?null:e;default:return null}}function BC(e,a){if(io)return e==="compositionend"||!Pf&&Fh(e,a)?(e=Ph(),yn=Nf=Ft=null,io=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return _h&&a.locale!=="ko"?null:a.data;default:return null}}var EC={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Zp(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!EC[e.type]:a==="textarea"}function Vh(e,a,t,l){no?So?So.push(l):So=[l]:no=l,a=si(a,"onChange"),0<a.length&&(t=new hi("onChange","change",null,t,l),e.push({event:t,listeners:a}))}var Bu=null,Xu=null;function RC(e){HL(e,0)}function Li(e){var a=Au(e);if(zh(a))return e}function Kp(e,a){if(e==="change")return a}var Xh=!1;yt&&(yt?(on="oninput"in document,on||(Jd=document.createElement("div"),Jd.setAttribute("oninput","return;"),on=typeof Jd.oninput=="function"),ln=on):ln=!1,Xh=ln&&(!document.documentMode||9<document.documentMode));var ln,on,Jd;function Qp(){Bu&&(Bu.detachEvent("onpropertychange",Yh),Xu=Bu=null)}function Yh(e){if(e.propertyName==="value"&&Li(Xu)){var a=[];Vh(a,Xu,e,Uf(e)),Hh(RC,a)}}function zC(e,a,t){e==="focusin"?(Qp(),Bu=a,Xu=t,Bu.attachEvent("onpropertychange",Yh)):e==="focusout"&&Qp()}function OC(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Li(Xu)}function qC(e,a){if(e==="click")return Li(a)}function UC(e,a){if(e==="input"||e==="change")return Li(a)}function NC(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var ga=typeof Object.is=="function"?Object.is:NC;function Yu(e,a){if(ga(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var t=Object.keys(e),l=Object.keys(a);if(t.length!==l.length)return!1;for(l=0;l<t.length;l++){var o=t[l];if(!Ms.call(a,o)||!ga(e[o],a[o]))return!1}return!0}function zs(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function Wp(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function Jp(e,a){var t=Wp(e);e=0;for(var l;t;){if(t.nodeType===3){if(l=e+t.textContent.length,e<=a&&l>=a)return{node:t,offset:a-e};e=l}e:{for(;t;){if(t.nextSibling){t=t.nextSibling;break e}t=t.parentNode}t=void 0}t=Wp(t)}}function jh(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?jh(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function Zh(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=zs(e.document);a instanceof e.HTMLIFrameElement;){try{var t=typeof a.contentWindow.location.href=="string"}catch{t=!1}if(t)e=a.contentWindow;else break;a=zs(e.document)}return a}function _f(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var HC=yt&&"documentMode"in document&&11>=document.documentMode,so=null,Os=null,Eu=null,qs=!1;function $p(e,a,t){var l=t.window===t?t.document:t.nodeType===9?t:t.ownerDocument;qs||so==null||so!==zs(l)||(l=so,"selectionStart"in l&&_f(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),Eu&&Yu(Eu,l)||(Eu=l,l=si(Os,"onSelect"),0<l.length&&(a=new hi("onSelect","select",null,a,t),e.push({event:a,listeners:l}),a.target=so)))}function cl(e,a){var t={};return t[e.toLowerCase()]=a.toLowerCase(),t["Webkit"+e]="webkit"+a,t["Moz"+e]="moz"+a,t}var fo={animationend:cl("Animation","AnimationEnd"),animationiteration:cl("Animation","AnimationIteration"),animationstart:cl("Animation","AnimationStart"),transitionrun:cl("Transition","TransitionRun"),transitionstart:cl("Transition","TransitionStart"),transitioncancel:cl("Transition","TransitionCancel"),transitionend:cl("Transition","TransitionEnd")},$d={},Kh={};yt&&(Kh=document.createElement("div").style,"AnimationEvent"in window||(delete fo.animationend.animation,delete fo.animationiteration.animation,delete fo.animationstart.animation),"TransitionEvent"in window||delete fo.transitionend.transition);function zl(e){if($d[e])return $d[e];if(!fo[e])return e;var a=fo[e],t;for(t in a)if(a.hasOwnProperty(t)&&t in Kh)return $d[e]=a[t];return e}var Qh=zl("animationend"),Wh=zl("animationiteration"),Jh=zl("animationstart"),PC=zl("transitionrun"),_C=zl("transitionstart"),FC=zl("transitioncancel"),$h=zl("transitionend"),eg=new Map,Us="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");Us.push("scrollEnd");function Na(e,a){eg.set(e,a),Rl(a,[e])}var GC=0;function vt(e,a){if(e.name!=null&&e.name!=="auto")return e.name;if(a.autoName!==null)return a.autoName;e=Ua.identifierPrefix;var t=GC++;return e="_"+e+"t_"+t.toString(32)+"_",a.autoName=e}function em(e){if(e==null||typeof e=="string")return e;var a=null,t=To;if(t!==null)for(var l=0;l<t.length;l++){var o=e[t[l]];if(o!=null){if(o==="none")return"none";a=a==null?o:a+(" "+o)}}return a??e.default}function kt(e,a){return e=em(e),a=em(a),a==null?e==="auto"?null:e:a==="auto"?null:a}var Gn=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},va=[],co=0,Ff=0;function xi(){for(var e=co,a=Ff=co=0;a<e;){var t=va[a];va[a++]=null;var l=va[a];va[a++]=null;var o=va[a];va[a++]=null;var u=va[a];if(va[a++]=null,l!==null&&o!==null){var r=l.pending;r===null?o.next=o:(o.next=r.next,r.next=o),l.pending=o}u!==0&&ag(t,o,u)}}function Si(e,a,t,l){va[co++]=e,va[co++]=a,va[co++]=t,va[co++]=l,Ff|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function Gf(e,a,t,l){return Si(e,a,t,l),Vn(e)}function Ol(e,a){return Si(e,null,null,a),Vn(e)}function ag(e,a,t){e.lanes|=t;var l=e.alternate;l!==null&&(l.lanes|=t);for(var o=!1,u=e.return;u!==null;)u.childLanes|=t,l=u.alternate,l!==null&&(l.childLanes|=t),u.tag===22&&(e=u.stateNode,e===null||e._visibility&1||(o=!0)),e=u,u=u.return;return e.tag===3?(u=e.stateNode,o&&a!==null&&(o=31-ma(t),e=u.hiddenUpdates,l=e[o],l===null?e[o]=[a]:l.push(a),a.lane=t|536870912),u):null}function Vn(e){if(50<Fu)throw Fu=0,En=null,Error(C(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var po={};function VC(e,a,t,l){this.tag=e,this.key=t,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function $e(e,a,t,l){return new VC(e,a,t,l)}function Vf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function St(e,a){var t=e.alternate;return t===null?(t=$e(e.tag,a,e.key,e.mode),t.elementType=e.elementType,t.type=e.type,t.stateNode=e.stateNode,t.alternate=e,e.alternate=t):(t.pendingProps=a,t.type=e.type,t.flags=0,t.subtreeFlags=0,t.deletions=null),t.flags=e.flags&1206910976,t.childLanes=e.childLanes,t.lanes=e.lanes,t.child=e.child,t.memoizedProps=e.memoizedProps,t.memoizedState=e.memoizedState,t.updateQueue=e.updateQueue,a=e.dependencies,t.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},t.sibling=e.sibling,t.index=e.index,t.ref=e.ref,t.refCleanup=e.refCleanup,t}function tg(e,a){e.flags&=1206910978;var t=e.alternate;return t===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=t.childLanes,e.lanes=t.lanes,e.child=t.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=t.memoizedProps,e.memoizedState=t.memoizedState,e.updateQueue=t.updateQueue,e.type=t.type,a=t.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function In(e,a,t,l,o,u){var r=0;if(l=e,typeof l=="function")Vf(l)&&(r=1);else if(typeof l=="string")r=gv(e,t,ut.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(l){case bs:return e=$e(31,t,a,o),e.elementType=bs,e.lanes=u,e;case uo:return Cl(t.children,o,u,a);case Sh:r=8,o|=24;break;case ys:return e=$e(12,t,a,o|2),e.elementType=ys,e.lanes=u,e;case vs:return e=$e(13,t,a,o),e.elementType=vs,e.lanes=u,e;case Is:return e=$e(19,t,a,o),e.elementType=Is,e.lanes=u,e;case BS:case ws:return e=o|32,e=$e(30,t,a,e),e.elementType=ws,e.lanes=u,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof l=="object"&&l!==null)switch(l.$$typeof){case at:r=10;break e;case Ch:r=9;break e;case Bf:r=11;break e;case Ef:r=14;break e;case Nt:r=16,l=null;break e}r=29,t=Error(C(130,e===null?"null":typeof e,"")),l=null}return a=$e(r,t,a,o),a.elementType=e,a.type=l,a.lanes=u,a}function Cl(e,a,t,l){return e=$e(7,e,l,a),e.lanes=t,e}function es(e,a,t){return e=$e(6,e,null,a),e.lanes=t,e}function lg(e){var a=$e(18,null,null,0);return a.stateNode=e,a}function as(e,a,t){return a=$e(4,e.children!==null?e.children:[],e.key,a),a.lanes=t,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var am=new WeakMap;function Ta(e,a){if(typeof e=="object"&&e!==null){var t=am.get(e);return t!==void 0?t:(a={value:e,source:a,stack:Rp(a)},am.set(e,a),a)}return{value:e,source:a,stack:Rp(a)}}var mo=[],ho=0,Xn=null,ju=0,Ia=[],ba=0,ll=null,lt=1,ot="";function Lt(e,a){mo[ho++]=ju,mo[ho++]=Xn,Xn=e,ju=a}function og(e,a,t){Ia[ba++]=lt,Ia[ba++]=ot,Ia[ba++]=ll,ll=e;var l=lt;e=ot;var o=32-ma(l)-1;l&=~(1<<o),t+=1;var u=32-ma(a)+o;if(30<u){var r=o-o%5;u=(l&(1<<r)-1).toString(32),l>>=r,o-=r,lt=1<<32-ma(a)+o|t<<o|l,ot=u+e}else lt=1<<u|t<<o|l,ot=e}function Ci(e){e.return!==null&&(Lt(e,1),og(e,1,0))}function Xf(e){for(;e===Xn;)Xn=mo[--ho],mo[ho]=null,ju=mo[--ho],mo[ho]=null;for(;e===ll;)ll=Ia[--ba],Ia[ba]=null,ot=Ia[--ba],Ia[ba]=null,lt=Ia[--ba],Ia[ba]=null}function ug(e,a){Ia[ba++]=lt,Ia[ba++]=ot,Ia[ba++]=ll,lt=a.id,ot=a.overflow,ll=e}var Me=null,re=null,_=!1,Zt=null,Aa=!1,Ns=Error(C(519));function ol(e){var a=Error(C(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Zu(Ta(a,e)),Ns}function tm(e){var a=e.stateNode,t=e.type,l=e.memoizedProps;switch(a[Be]=e,a[ta]=l,t){case"dialog":F("cancel",a),F("close",a);break;case"iframe":case"object":case"embed":F("load",a);break;case"video":case"audio":for(t=0;t<Ju.length;t++)F(Ju[t],a);break;case"source":F("error",a);break;case"img":case"image":case"link":F("error",a),F("load",a);break;case"details":F("toggle",a);break;case"input":F("invalid",a),Oh(a,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0);break;case"select":F("invalid",a);break;case"textarea":F("invalid",a),Uh(a,l.value,l.defaultValue,l.children)}t=l.children,typeof t!="string"&&typeof t!="number"&&typeof t!="bigint"||a.textContent===""+t||l.suppressHydrationWarning===!0||_L(a.textContent,t)?(l.popover!=null&&(F("beforetoggle",a),F("toggle",a)),l.onScroll!=null&&F("scroll",a),l.onScrollEnd!=null&&F("scrollend",a),l.onClick!=null&&(a.onclick=tt),a=!0):a=!1,a||ol(e,!0)}function Yn(e){for(Me=e.return;Me;)switch(Me.tag){case 5:case 31:case 13:Aa=!1;return;case 27:case 3:Aa=!0;return;default:Me=Me.return}}function $l(e){if(e!==Me)return!1;if(!_)return Yn(e),_=!0,!1;var a=e.tag,t;if((t=a!==3&&a!==27)&&((t=a===5)&&(t=e.type,t=!(t!=="form"&&t!=="button")||If(e.type,e.memoizedProps)),t=!t),t&&re&&ol(e),Yn(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(317));re=Jm(e)}else if(a===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(317));re=Jm(e)}else a===27?(a=re,dl(e.type)?(e=Af,Af=null,re=e):re=a):re=Me?ka(e.stateNode.nextSibling):null;return!0}function bl(){re=Me=null,_=!1}function ts(){var e=Zt;return e!==null&&(We===null?We=e:We.push.apply(We,e),Zt=null),e}function Zu(e){Zt===null?Zt=[e]:Zt.push(e)}var Hs=it(null),ql=null,xt=null;function Gt(e,a,t){ne(Hs,a._currentValue),a._currentValue=t}function Ct(e){e._currentValue=Hs.current,Re(Hs)}function bn(e,a,t){for(;e!==null;){var l=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,l!==null&&(l.childLanes|=a)):l!==null&&(l.childLanes&a)!==a&&(l.childLanes|=a),e===t)break;e=e.return}}function Ps(e,a,t,l){var o=e.child;for(o!==null&&(o.return=e);o!==null;){var u=o.dependencies;if(u!==null){var r=o.child;u=u.firstContext;e:for(;u!==null;){var n=u;u=o;for(var i=0;i<a.length;i++)if(n.context===a[i]){u.lanes|=t,n=u.alternate,n!==null&&(n.lanes|=t),bn(u.return,t,e),l||(r=null);break e}u=n.next}}else if(o.tag===18){if(r=o.return,r===null)throw Error(C(341));r.lanes|=t,u=r.alternate,u!==null&&(u.lanes|=t),bn(r,t,e),r=null}else o.tag===13&&o.memoizedState!==null&&o.memoizedState.dehydrated===null?(o.lanes|=t,r=o.alternate,r!==null&&(r.lanes|=t),bn(o.return,t,e),r=o.child,r=r!==null?r.sibling:null):r=o.child;if(r!==null)r.return=o;else for(r=o;r!==null;){if(r===e){r=null;break}if(o=r.sibling,o!==null){o.return=r.return,r=o;break}r=r.return}o=r}}function wl(e,a,t,l){e=null;for(var o=a,u=!1;o!==null;){if(!u){if((o.flags&524288)!==0)u=!0;else if((o.flags&262144)!==0)break}if(o.tag===10){var r=o.alternate;if(r===null)throw Error(C(387));if(r=r.memoizedProps,r!==null){var n=o.type;ga(o.pendingProps.value,r.value)||(e!==null?e.push(n):e=[n])}}else if(o===Nn.current){if(r=o.alternate,r===null)throw Error(C(387));r.memoizedState.memoizedState!==o.memoizedState.memoizedState&&(e!==null?e.push(Uo):e=[Uo])}o=o.return}return e!==null&&Ps(a,e,t,l),a.flags|=262144,e!==null}function jn(e){for(e=e.firstContext;e!==null;){if(!ga(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Tl(e){ql=e,xt=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ee(e){return rg(ql,e)}function un(e,a){return ql===null&&Tl(e),rg(e,a)}function rg(e,a){var t=a._currentValue;if(a={context:a,memoizedValue:t,next:null},xt===null){if(e===null)throw Error(C(308));xt=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else xt=xt.next=a;return t}var XC=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(t,l){e.push(l)}};this.abort=function(){a.aborted=!0,e.forEach(function(t){return t()})}},YC=we.unstable_scheduleCallback,jC=we.unstable_NormalPriority,ye={$$typeof:at,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Yf(){return{controller:new XC,data:new Map,refCount:0}}function fr(e){e.refCount--,e.refCount===0&&YC(jC,function(){e.controller.abort()})}function lm(e,a){if((e.pendingLanes&4194048)!==0){var t=e.transitionTypes;for(t===null&&(t=e.transitionTypes=[]),e=0;e<a.length;e++){var l=a[e];t.indexOf(l)===-1&&t.push(l)}}}var ku=null;function ZC(e){var a=e.transitionTypes;return e.transitionTypes=null,a}var Ru=null,_s=0,Al=0,Co=null;function KC(e,a){if(Ru===null){var t=Ru=[];_s=0,Al=Cc(),Co={status:"pending",value:void 0,then:function(l){t.push(l)}}}return _s++,a.then(om,om),a}function om(){if(--_s===0&&(ku=null,Ru!==null)){Co!==null&&(Co.status="fulfilled");var e=Ru;Ru=null,Al=0,Co=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function QC(e,a){var t=[],l={status:"pending",value:null,reason:null,then:function(o){t.push(o)}};return e.then(function(){l.status="fulfilled",l.value=a;for(var o=0;o<t.length;o++)(0,t[o])(a)},function(o){for(l.status="rejected",l.reason=o,o=0;o<t.length;o++)(0,t[o])(void 0)}),l}var um=U.S;U.S=function(e,a){if(bL=ca(),typeof a=="object"&&a!==null&&typeof a.then=="function"&&KC(e,a),ku!==null)for(var t=zo;t!==null;)lm(t,ku),t=t.next;if(t=e.types,t!==null){for(var l=zo;l!==null;)lm(l,t),l=l.next;if(Al!==0){l=ku,l===null&&(l=ku=[]);for(var o=0;o<t.length;o++){var u=t[o];l.indexOf(u)===-1&&l.push(u)}}}um!==null&&um(e,a)};var yl=it(null);function jf(){var e=yl.current;return e!==null?e:ae.pooledCache}function wn(e,a){a===null?ne(yl,yl.current):ne(yl,a.pool)}function ng(){var e=jf();return e===null?null:{parent:ye._currentValue,pool:e}}var Fo=Error(C(460)),Zf=Error(C(474)),yi=Error(C(542)),Zn={then:function(){}};function rm(e){return e=e.status,e==="fulfilled"||e==="rejected"}function ig(e,a,t){switch(t=e[t],t===void 0?e.push(a):t!==a&&(a.then(tt,tt),a=t),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,im(e),e===void 0&&!("reason"in a)?Error(C(600)):e;default:if(typeof a.status=="string")a.then(tt,tt);else{if(e=ae,e!==null&&100<e.shellSuspendCounter)throw Error(C(482));e=a,e.status="pending",e.then(function(l){if(a.status==="pending"){var o=a;o.status="fulfilled",o.value=l}},function(l){if(a.status==="pending"){var o=a;o.status="rejected",o.reason=l}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,im(e),e}throw vl=a,Fo}}function hl(e){try{var a=e._init;return a(e._payload)}catch(t){throw t!==null&&typeof t=="object"&&typeof t.then=="function"?(vl=t,Fo):t}}var vl=null;function nm(){if(vl===null)throw Error(C(459));var e=vl;return vl=null,e}function im(e){if(e===Fo||e===yi)throw Error(C(483))}var yo=null,Ku=0;function rn(e){var a=Ku;return Ku+=1,yo===null&&(yo=[]),ig(yo,e,a)}function Ot(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function nn(e,a){throw a.$$typeof===DS?Error(C(525)):(e=Object.prototype.toString.call(a),Error(C(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function dg(e){function a(m,f){if(e){var h=m.deletions;h===null?(m.deletions=[f],m.flags|=16):h.push(f)}}function t(m,f){if(!e)return null;for(;f!==null;)a(m,f),f=f.sibling;return null}function l(m){for(var f=new Map;m!==null;)m.key===null?f.set(m.index,m):f.set(m.key,m),m=m.sibling;return f}function o(m,f){return m=St(m,f),m.index=0,m.sibling=null,m}function u(m,f,h){return m.index=h,e?(h=m.alternate,h!==null?(h=h.index,h<f?(m.flags|=2,f):h):(m.flags|=134217730,f)):(m.flags|=1048576,f)}function r(m){return e&&m.alternate===null&&(m.flags|=134217730),m}function n(m,f,h,L){return f===null||f.tag!==6?(f=es(h,m.mode,L),f.return=m,f):(f=o(f,h),f.return=m,f)}function i(m,f,h,L){var v=h.type;return v===uo?(m=p(m,f,h.props.children,L,h.key),Ot(m,h),m):f!==null&&(f.elementType===v||typeof v=="object"&&v!==null&&v.$$typeof===Nt&&hl(v)===f.type)?(f=o(f,h.props),Ot(f,h),f.return=m,f):(f=In(h.type,h.key,h.props,null,m.mode,L),Ot(f,h),f.return=m,f)}function s(m,f,h,L){return f===null||f.tag!==4||f.stateNode.containerInfo!==h.containerInfo||f.stateNode.implementation!==h.implementation?(f=as(h,m.mode,L),f.return=m,f):(f=o(f,h.children||[]),f.return=m,f)}function p(m,f,h,L,v){return f===null||f.tag!==7?(f=Cl(h,m.mode,L,v),f.return=m,f):(f=o(f,h),f.return=m,f)}function g(m,f,h){if(typeof f=="string"&&f!==""||typeof f=="number"||typeof f=="bigint")return f=es(""+f,m.mode,h),f.return=m,f;if(typeof f=="object"&&f!==null){switch(f.$$typeof){case Wr:return h=In(f.type,f.key,f.props,null,m.mode,h),Ot(h,f),h.return=m,h;case wu:return f=as(f,m.mode,h),f.return=m,f;case Nt:return f=hl(f),g(m,f,h)}if(Tu(f)||Su(f))return f=Cl(f,m.mode,h,null),f.return=m,f;if(typeof f.then=="function")return g(m,rn(f),h);if(f.$$typeof===at)return g(m,un(m,f),h);nn(m,f)}return null}function d(m,f,h,L){var v=f!==null?f.key:null;if(typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint")return v!==null?null:n(m,f,""+h,L);if(typeof h=="object"&&h!==null){switch(h.$$typeof){case Wr:return h.key===v?i(m,f,h,L):null;case wu:return h.key===v?s(m,f,h,L):null;case Nt:return h=hl(h),d(m,f,h,L)}if(Tu(h)||Su(h))return v!==null?null:p(m,f,h,L,null);if(typeof h.then=="function")return d(m,f,rn(h),L);if(h.$$typeof===at)return d(m,f,un(m,h),L);nn(m,h)}return null}function c(m,f,h,L,v){if(typeof L=="string"&&L!==""||typeof L=="number"||typeof L=="bigint")return m=m.get(h)||null,n(f,m,""+L,v);if(typeof L=="object"&&L!==null){switch(L.$$typeof){case Wr:return m=m.get(L.key===null?h:L.key)||null,i(f,m,L,v);case wu:return m=m.get(L.key===null?h:L.key)||null,s(f,m,L,v);case Nt:return L=hl(L),c(m,f,h,L,v)}if(Tu(L)||Su(L))return m=m.get(h)||null,p(f,m,L,v,null);if(typeof L.then=="function")return c(m,f,h,rn(L),v);if(L.$$typeof===at)return c(m,f,h,un(f,L),v);nn(f,L)}return null}function S(m,f,h,L){for(var v=null,z=null,M=f,E=f=0,ie=null;M!==null&&E<h.length;E++){M.index>E?(ie=M,M=null):ie=M.sibling;var N=d(m,M,h[E],L);if(N===null){M===null&&(M=ie);break}e&&M&&N.alternate===null&&a(m,M),f=u(N,f,E),z===null?v=N:z.sibling=N,z=N,M=ie}if(E===h.length)return t(m,M),_&&Lt(m,E),v;if(M===null){for(;E<h.length;E++)M=g(m,h[E],L),M!==null&&(f=u(M,f,E),z===null?v=M:z.sibling=M,z=M);return _&&Lt(m,E),v}for(M=l(M);E<h.length;E++)ie=c(M,m,E,h[E],L),ie!==null&&(e&&(N=ie.alternate,N!==null&&M.delete(N.key===null?E:N.key)),f=u(ie,f,E),z===null?v=ie:z.sibling=ie,z=ie);return e&&M.forEach(function(Ze){return a(m,Ze)}),_&&Lt(m,E),v}function b(m,f,h,L){if(h==null)throw Error(C(151));for(var v=null,z=null,M=f,E=f=0,ie=null,N=h.next();M!==null&&!N.done;E++,N=h.next()){M.index>E?(ie=M,M=null):ie=M.sibling;var Ze=d(m,M,N.value,L);if(Ze===null){M===null&&(M=ie);break}e&&M&&Ze.alternate===null&&a(m,M),f=u(Ze,f,E),z===null?v=Ze:z.sibling=Ze,z=Ze,M=ie}if(N.done)return t(m,M),_&&Lt(m,E),v;if(M===null){for(;!N.done;E++,N=h.next())N=g(m,N.value,L),N!==null&&(f=u(N,f,E),z===null?v=N:z.sibling=N,z=N);return _&&Lt(m,E),v}for(M=l(M);!N.done;E++,N=h.next())N=c(M,m,E,N.value,L),N!==null&&(e&&(ie=N.alternate,ie!==null&&M.delete(ie.key===null?E:ie.key)),f=u(N,f,E),z===null?v=N:z.sibling=N,z=N);return e&&M.forEach(function(Da){return a(m,Da)}),_&&Lt(m,E),v}function B(m,f,h,L){if(typeof h=="object"&&h!==null&&h.type===uo&&h.key===null&&h.props.ref===void 0&&(h=h.props.children),typeof h=="object"&&h!==null){switch(h.$$typeof){case Wr:e:{for(var v=h.key;f!==null;){if(f.key===v){if(v=h.type,v===uo){if(f.tag===7){t(m,f.sibling),L=o(f,h.props.children),Ot(L,h),L.return=m,m=L;break e}}else if(f.elementType===v||typeof v=="object"&&v!==null&&v.$$typeof===Nt&&hl(v)===f.type){t(m,f.sibling),L=o(f,h.props),Ot(L,h),L.return=m,m=L;break e}t(m,f);break}else a(m,f);f=f.sibling}h.type===uo?(L=Cl(h.props.children,m.mode,L,h.key),Ot(L,h),L.return=m,m=L):(L=In(h.type,h.key,h.props,null,m.mode,L),Ot(L,h),L.return=m,m=L)}return r(m);case wu:e:{for(v=h.key;f!==null;){if(f.key===v)if(f.tag===4&&f.stateNode.containerInfo===h.containerInfo&&f.stateNode.implementation===h.implementation){t(m,f.sibling),L=o(f,h.children||[]),L.return=m,m=L;break e}else{t(m,f);break}else a(m,f);f=f.sibling}L=as(h,m.mode,L),L.return=m,m=L}return r(m);case Nt:return h=hl(h),B(m,f,h,L)}if(Tu(h))return S(m,f,h,L);if(Su(h)){if(v=Su(h),typeof v!="function")throw Error(C(150));return h=v.call(h),b(m,f,h,L)}if(typeof h.then=="function")return B(m,f,rn(h),L);if(h.$$typeof===at)return B(m,f,un(m,h),L);nn(m,h)}return typeof h=="string"&&h!==""||typeof h=="number"||typeof h=="bigint"?(h=""+h,f!==null&&f.tag===6?(t(m,f.sibling),L=o(f,h),L.return=m,m=L):(t(m,f),L=es(h,m.mode,L),L.return=m,m=L),r(m)):t(m,f)}return function(m,f,h,L){try{Ku=0;var v=B(m,f,h,L);return yo=null,v}catch(M){if(M===Fo||M===yi)throw M;var z=$e(29,M,null,m.mode);return z.lanes=L,z.return=m,z}}}var kl=dg(!0),sg=dg(!1),Ht=!1;function Kf(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Fs(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Kt(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Qt(e,a,t){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(Z&2)!==0){var o=l.pending;return o===null?a.next=a:(a.next=o.next,o.next=a),l.pending=a,a=Vn(e),ag(e,null,t),a}return Si(e,l,a,t),Vn(e)}function zu(e,a,t){if(a=a.updateQueue,a!==null&&(a=a.shared,(t&4194048)!==0)){var l=a.lanes;l&=e.pendingLanes,t|=l,a.lanes=t,Ah(e,t)}}function ls(e,a){var t=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,t===l)){var o=null,u=null;if(t=t.firstBaseUpdate,t!==null){do{var r={lane:t.lane,tag:t.tag,payload:t.payload,callback:null,next:null};u===null?o=u=r:u=u.next=r,t=t.next}while(t!==null);u===null?o=u=a:u=u.next=a}else o=u=a;t={baseState:l.baseState,firstBaseUpdate:o,lastBaseUpdate:u,shared:l.shared,callbacks:l.callbacks},e.updateQueue=t;return}e=t.lastBaseUpdate,e===null?t.firstBaseUpdate=a:e.next=a,t.lastBaseUpdate=a}var Gs=!1;function Ou(){if(Gs){var e=Co;if(e!==null)throw e}}function qu(e,a,t,l){Gs=!1;var o=e.updateQueue;Ht=!1;var u=o.firstBaseUpdate,r=o.lastBaseUpdate,n=o.shared.pending;if(n!==null){o.shared.pending=null;var i=n,s=i.next;i.next=null,r===null?u=s:r.next=s,r=i;var p=e.alternate;p!==null&&(p=p.updateQueue,n=p.lastBaseUpdate,n!==r&&(n===null?p.firstBaseUpdate=s:n.next=s,p.lastBaseUpdate=i))}if(u!==null){var g=o.baseState;r=0,p=s=i=null,n=u;do{var d=n.lane&-536870913,c=d!==n.lane;if(c?(V&d)===d:(l&d)===d){d!==0&&d===Al&&(Gs=!0),p!==null&&(p=p.next={lane:0,tag:n.tag,payload:n.payload,callback:null,next:null});e:{var S=e,b=n;d=a;var B=t;switch(b.tag){case 1:if(S=b.payload,typeof S=="function"){g=S.call(B,g,d);break e}g=S;break e;case 3:S.flags=S.flags&-65537|128;case 0:if(S=b.payload,d=typeof S=="function"?S.call(B,g,d):S,d==null)break e;g=te({},g,d);break e;case 2:Ht=!0}}d=n.callback,d!==null&&(e.flags|=64,c&&(e.flags|=8192),c=o.callbacks,c===null?o.callbacks=[d]:c.push(d))}else c={lane:d,tag:n.tag,payload:n.payload,callback:n.callback,next:null},p===null?(s=p=c,i=g):p=p.next=c,r|=d;if(n=n.next,n===null){if(n=o.shared.pending,n===null)break;c=n,n=c.next,c.next=null,o.lastBaseUpdate=c,o.shared.pending=null}}while(!0);p===null&&(i=g),o.baseState=i,o.firstBaseUpdate=s,o.lastBaseUpdate=p,u===null&&(o.shared.lanes=0),nl|=r,e.lanes=r,e.memoizedState=g}}function fg(e,a){if(typeof e!="function")throw Error(C(191,e));e.call(a)}function cg(e,a){var t=e.callbacks;if(t!==null)for(e.callbacks=null,e=0;e<t.length;e++)fg(t[e],a)}var ul=it(null),Kn=it(0);function dm(e,a){e=Tt,ne(Kn,e),ne(ul,a),Tt=e|a.baseLanes}function Vs(){ne(Kn,Tt),ne(ul,ul.current)}function Qf(){Tt=Kn.current,Re(ul),Re(Kn)}var qe=it(null),_e=null;function Wt(e){var a=e.alternate;ne(ze,ze.current&1),ne(qe,e),_e===null&&(a===null||ul.current!==null||a.memoizedState!==null)&&(_e=e)}function Xs(e){ne(ze,ze.current),ne(qe,e),_e===null&&(_e=e)}function pg(e){e.tag===22?(ne(ze,ze.current),ne(qe,e),_e===null&&(_e=e)):Jt()}function Jt(){ne(ze,ze.current),ne(qe,qe.current)}function da(e){Re(qe),_e===e&&(_e=null),Re(ze)}var ze=it(0);function Qu(e,a){ne(qe,qe.current),ne(ze,a)}function Wf(e){Re(ze),Re(qe),_e===e&&(_e=null)}function Qn(e){for(var a=e;a!==null;){if(a.tag===13){var t=a.memoizedState;if(t!==null&&(t=t.dehydrated,t===null||Tf(t)||bc(t)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!=="independent"){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}var It=0,P=null,ee=null,Ce=null,Wn=!1,vo=!1,Ml=!1,Jn=0,Wu=0,Io=null,WC=0;function he(){throw Error(C(321))}function Jf(e,a){if(a===null)return!1;for(var t=0;t<a.length&&t<e.length;t++)if(!ga(e[t],a[t]))return!1;return!0}function $f(e,a,t,l,o,u){return It=u,P=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,U.H=e===null||e.memoizedState===null?Vg:Xg,Ml=!1,u=t(l,o),Ml=!1,vo&&(u=hg(a,t,l,o)),mg(e),u}function mg(e){U.H=$n;var a=ee!==null&&ee.next!==null;if(It=0,Ce=ee=P=null,Wn=!1,Wu=0,Io=null,a)throw Error(C(300));e===null||ve||(e=e.dependencies,e!==null&&jn(e)&&(ve=!0))}function hg(e,a,t,l){P=e;var o=0;do{if(vo&&(Io=null),Wu=0,vo=!1,25<=o)throw Error(C(301));if(o+=1,Ce=ee=null,e.updateQueue!=null){var u=e.updateQueue;u.lastEffect=null,u.events=null,u.stores=null,u.memoCache!=null&&(u.memoCache.index=0)}U.H=uy,u=a(t,l)}while(vo);return u}function JC(){var e=U.H,a=e.useState()[0];return a=typeof a.then=="function"?cr(a):a,e=e.useState()[0],(ee!==null?ee.memoizedState:null)!==e&&(P.flags|=1024),a}function ec(){var e=Jn!==0;return Jn=0,e}function ac(e,a,t){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~t}function tc(e){if(Wn){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}Wn=!1}It=0,Ce=ee=P=null,vo=!1,Wu=Jn=0,Io=null}function Ye(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Ce===null?P.memoizedState=Ce=e:Ce=Ce.next=e,Ce}function xe(){if(ee===null){var e=P.alternate;e=e!==null?e.memoizedState:null}else e=ee.next;var a=Ce===null?P.memoizedState:Ce.next;if(a!==null)Ce=a,ee=e;else{if(e===null)throw P.alternate===null?Error(C(467)):Error(C(310));ee=e,e={memoizedState:ee.memoizedState,baseState:ee.baseState,baseQueue:ee.baseQueue,queue:ee.queue,next:null},Ce===null?P.memoizedState=Ce=e:Ce=Ce.next=e}return Ce}function vi(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function cr(e){var a=Wu;return Wu+=1,Io===null&&(Io=[]),e=ig(Io,e,a),a=P,(Ce===null?a.memoizedState:Ce.next)===null&&(a=a.alternate,U.H=a===null||a.memoizedState===null?Vg:Xg),e}function Ii(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return cr(e);if(e.$$typeof===RS)return;if(e.$$typeof===at)return Ee(e)}throw Error(C(438,String(e)))}function lc(e){var a=null,t=P.updateQueue;if(t!==null&&(a=t.memoCache),a==null){var l=P.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(a={data:l.data.map(function(o){return o.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),t===null&&(t=vi(),P.updateQueue=t),t.memoCache=a,t=a.data[a.index],t===void 0)for(t=a.data[a.index]=Array(e),l=0;l<e;l++)t[l]=ES;return a.index++,t}function bt(e,a){return typeof a=="function"?a(e):a}function Tn(e){var a=xe();return oc(a,ee,e)}function oc(e,a,t){var l=e.queue;if(l===null)throw Error(C(311));l.lastRenderedReducer=t;var o=e.baseQueue,u=l.pending;if(u!==null){if(o!==null){var r=o.next;o.next=u.next,u.next=r}a.baseQueue=o=u,l.pending=null}if(u=e.baseState,o===null)e.memoizedState=u;else{a=o.next;var n=r=null,i=null,s=a,p=!1;do{var g=s.lane&-536870913;if(g!==s.lane?(V&g)===g:(It&g)===g){var d=s.revertLane;if(d===0)i!==null&&(i=i.next={lane:0,revertLane:0,gesture:null,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null}),g===Al&&(p=!0);else if((It&d)===d){s=s.next,d===Al&&(p=!0);continue}else g={lane:0,revertLane:s.revertLane,gesture:null,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null},i===null?(n=i=g,r=u):i=i.next=g,P.lanes|=d,nl|=d;g=s.action,Ml&&t(u,g),u=s.hasEagerState?s.eagerState:t(u,g)}else d={lane:g,revertLane:s.revertLane,gesture:s.gesture,action:s.action,hasEagerState:s.hasEagerState,eagerState:s.eagerState,next:null},i===null?(n=i=d,r=u):i=i.next=d,P.lanes|=g,nl|=g;s=s.next}while(s!==null&&s!==a);if(i===null?r=u:i.next=n,!ga(u,e.memoizedState)&&(ve=!0,p&&(t=Co,t!==null)))throw t;e.memoizedState=u,e.baseState=r,e.baseQueue=i,l.lastRenderedState=u}return o===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function os(e){var a=xe(),t=a.queue;if(t===null)throw Error(C(311));t.lastRenderedReducer=e;var l=t.dispatch,o=t.pending,u=a.memoizedState;if(o!==null){t.pending=null;var r=o=o.next;do u=e(u,r.action),r=r.next;while(r!==o);ga(u,a.memoizedState)||(ve=!0),a.memoizedState=u,a.baseQueue===null&&(a.baseState=u),t.lastRenderedState=u}return[u,l]}function gg(e,a,t){var l=P,o=xe(),u=_;if(u){if(t===void 0)throw Error(C(407));t=t()}else t=a();var r=!ga((ee||o).memoizedState,t);if(r&&(o.memoizedState=t,ve=!0),o=o.queue,uc(Sg.bind(null,l,o,e),[e]),e=o.getSnapshot!==a||r||Ce!==null&&(Ce.memoizedState.tag&1)!==0,Do(e?9:8,{destroy:void 0},xg.bind(null,l,o,t,a),null),e){if(l.flags|=2048,ae===null)throw Error(C(349));u||(It&127)!==0||Lg(l,a,t)}return t}function Lg(e,a,t){e.flags|=16384,e={getSnapshot:a,value:t},a=P.updateQueue,a===null?(a=vi(),P.updateQueue=a,a.stores=[e]):(t=a.stores,t===null?a.stores=[e]:t.push(e))}function xg(e,a,t,l){a.value=t,a.getSnapshot=l,Cg(a)&&yg(e)}function Sg(e,a,t){return t(function(){Cg(a)&&yg(e)})}function Cg(e){var a=e.getSnapshot;e=e.value;try{var t=a();return!ga(e,t)}catch{return!0}}function yg(e){var a=Ol(e,2);a!==null&&ea(a,e,2)}function Ys(e){var a=Ye();if(typeof e=="function"){var t=e;if(e=t(),Ml){_t(!0);try{t()}finally{_t(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:bt,lastRenderedState:e},a}function vg(e,a,t,l){return e.baseState=t,oc(e,ee,typeof l=="function"?l:bt)}function $C(e,a,t,l,o){if(wi(e))throw Error(C(485));if(e=a.action,e!==null){var u={payload:o,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(r){u.listeners.push(r)}};U.T!==null?t(!0):u.isTransition=!1,l(u),t=a.pending,t===null?(u.next=a.pending=u,Ig(a,u)):(u.next=t.next,a.pending=t.next=u)}}function Ig(e,a){var t=a.action,l=a.payload,o=e.state;if(a.isTransition){var u=U.T,r={};r.types=u!==null?u.types:null,U.T=r;try{var n=t(o,l),i=U.S;i!==null&&i(r,n),sm(e,a,n)}catch(s){js(e,a,s)}finally{u!==null&&r.types!==null&&(u.types=r.types),U.T=u}}else try{u=t(o,l),sm(e,a,u)}catch(s){js(e,a,s)}}function sm(e,a,t){t!==null&&typeof t=="object"&&typeof t.then=="function"?t.then(function(l){fm(e,a,l)},function(l){return js(e,a,l)}):fm(e,a,t)}function fm(e,a,t){a.status="fulfilled",a.value=t,bg(a),e.state=t,a=e.pending,a!==null&&(t=a.next,t===a?e.pending=null:(t=t.next,a.next=t,Ig(e,t)))}function js(e,a,t){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do a.status="rejected",a.reason=t,bg(a),a=a.next;while(a!==l)}e.action=null}function bg(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function wg(e,a){return a}function cm(e,a){if(_){var t=ae.formState;if(t!==null){e:{var l=P;if(_){if(re){a:{for(var o=re,u=Aa;o.nodeType!==8;){if(!u){o=null;break a}if(o=ka(o.nextSibling),o===null){o=null;break a}}u=o.data,o=u==="F!"||u==="F"?o:null}if(o){re=ka(o.nextSibling),l=o.data==="F!";break e}}ol(l)}l=!1}l&&(a=t[0])}}return t=Ye(),t.memoizedState=t.baseState=a,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:wg,lastRenderedState:a},t.queue=l,t=_g.bind(null,P,l),l.dispatch=t,l=Ys(!1),u=dc.bind(null,P,!1,l.queue),l=Ye(),o={state:a,dispatch:null,action:e,pending:null},l.queue=o,t=$C.bind(null,P,o,u,t),o.dispatch=t,l.memoizedState=e,[a,t,!1]}function pm(e){var a=xe();return Tg(a,ee,e)}function Tg(e,a,t){if(a=oc(e,a,wg)[0],e=Tn(bt)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var l=cr(a)}catch(r){throw r===Fo?yi:r}else l=a;a=xe();var o=a.queue,u=o.dispatch;return t!==a.memoizedState&&(P.flags|=2048,Do(9,{destroy:void 0},ey.bind(null,o,t),null)),[l,u,e]}function ey(e,a){e.action=a}function mm(e){var a=xe(),t=ee;if(t!==null)return Tg(a,t,e);xe(),a=a.memoizedState,t=xe();var l=t.queue.dispatch;return t.memoizedState=e,[a,l,!1]}function Do(e,a,t,l){return e={tag:e,create:t,deps:l,inst:a,next:null},a=P.updateQueue,a===null&&(a=vi(),P.updateQueue=a),t=a.lastEffect,t===null?a.lastEffect=e.next=e:(l=t.next,t.next=e,e.next=l,a.lastEffect=e),e}function Ag(){return xe().memoizedState}function An(e,a,t,l){var o=Ye();P.flags|=e,o.memoizedState=Do(1|a,{destroy:void 0},t,l===void 0?null:l)}function bi(e,a,t,l){var o=xe();l=l===void 0?null:l;var u=o.memoizedState.inst;ee!==null&&l!==null&&Jf(l,ee.memoizedState.deps)?o.memoizedState=Do(a,u,t,l):(P.flags|=e,o.memoizedState=Do(1|a,u,t,l))}function hm(e,a){An(8390656,8,e,a)}function uc(e,a){bi(2048,8,e,a)}function ay(e){P.flags|=4;var a=P.updateQueue;if(a===null)a=vi(),P.updateQueue=a,a.events=[e];else{var t=a.events;t===null?a.events=[e]:t.push(e)}}function kg(e){var a=xe().memoizedState;return ay({ref:a,nextImpl:e}),function(){if((Z&2)!==0)throw Error(C(440));return a.impl.apply(void 0,arguments)}}function Mg(e,a){return bi(4,2,e,a)}function Dg(e,a){return bi(4,4,e,a)}function Bg(e,a){if(typeof a=="function"){e=e();var t=a(e);return function(){typeof t=="function"?t():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function Eg(e,a,t){t=t!=null?t.concat([e]):null,bi(4,4,Bg.bind(null,a,e),t)}function rc(){}function Rg(e,a){var t=xe();a=a===void 0?null:a;var l=t.memoizedState;return a!==null&&Jf(a,l[1])?l[0]:(t.memoizedState=[e,a],e)}function zg(e,a){var t=xe();a=a===void 0?null:a;var l=t.memoizedState;if(a!==null&&Jf(a,l[1]))return l[0];if(l=e(),Ml){_t(!0);try{e()}finally{_t(!1)}}return t.memoizedState=[l,a],l}function nc(e,a,t){return t===void 0||(It&1073741824)!==0&&(V&261930)===0?e.memoizedState=a:(e.memoizedState=t,e=TL(),P.lanes|=e,nl|=e,t)}function Og(e,a,t,l){return ga(t,a)?t:ul.current!==null?(e=nc(e,t,l),ga(e,a)||(ve=!0),e):(It&106)===0||(It&1073741824)!==0&&(V&261930)===0?(ve=!0,e.memoizedState=t):(e=TL(),P.lanes|=e,nl|=e,a)}function qg(e,a,t,l,o){var u=K.p;K.p=u!==0&&8>u?u:8;var r=U.T,n={};n.types=r!==null?r.types:null,U.T=n,dc(e,!1,a,t);try{var i=o(),s=U.S;if(s!==null&&s(n,i),i!==null&&typeof i=="object"&&typeof i.then=="function"){var p=QC(i,l);Uu(e,a,p,ha(e))}else Uu(e,a,l,ha(e))}catch(g){Uu(e,a,{then:function(){},status:"rejected",reason:g},ha())}finally{K.p=u,r!==null&&n.types!==null&&(r.types=n.types),U.T=r}}function ty(){}function Zs(e,a,t,l){if(e.tag!==5)throw Error(C(476));var o=Ug(e).queue;qg(e,o,a,Sl,t===null?ty:function(){return Ng(e),t(l)})}function Ug(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:Sl,baseState:Sl,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:bt,lastRenderedState:Sl},next:null};var t={};return a.next={memoizedState:t,baseState:t,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:bt,lastRenderedState:t},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function Ng(e){var a=Ug(e);a.next===null&&(a=e.alternate.memoizedState),Uu(e,a.next.queue,{},ha())}function ic(){return Ee(Uo)}function Hg(){return xe().memoizedState}function Pg(){return xe().memoizedState}function ly(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var t=ha();e=Kt(t);var l=Qt(a,e,t);l!==null&&(ea(l,a,t),zu(l,a,t)),a={cache:Yf()},e.payload=a;return}a=a.return}}function oy(e,a,t){var l=ha();t={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null},wi(e)?Fg(a,t):(t=Gf(e,a,t,l),t!==null&&(ea(t,e,l),Gg(t,a,l)))}function _g(e,a,t){var l=ha();Uu(e,a,t,l)}function Uu(e,a,t,l){var o={lane:l,revertLane:0,gesture:null,action:t,hasEagerState:!1,eagerState:null,next:null};if(wi(e))Fg(a,o);else{var u=e.alternate;if(e.lanes===0&&(u===null||u.lanes===0)&&(u=a.lastRenderedReducer,u!==null))try{var r=a.lastRenderedState,n=u(r,t);if(o.hasEagerState=!0,o.eagerState=n,ga(n,r))return Si(e,a,o,0),ae===null&&xi(),!1}catch{}if(t=Gf(e,a,o,l),t!==null)return ea(t,e,l),Gg(t,a,l),!0}return!1}function dc(e,a,t,l){if(l={lane:2,revertLane:Cc(),gesture:null,action:l,hasEagerState:!1,eagerState:null,next:null},wi(e)){if(a)throw Error(C(479))}else a=Gf(e,t,l,2),a!==null&&ea(a,e,2)}function wi(e){var a=e.alternate;return e===P||a!==null&&a===P}function Fg(e,a){vo=Wn=!0;var t=e.pending;t===null?a.next=a:(a.next=t.next,t.next=a),e.pending=a}function Gg(e,a,t){if((t&4194048)!==0){var l=a.lanes;l&=e.pendingLanes,t|=l,a.lanes=t,Ah(e,t)}}var $n={readContext:Ee,use:Ii,useCallback:he,useContext:he,useEffect:he,useImperativeHandle:he,useLayoutEffect:he,useInsertionEffect:he,useMemo:he,useReducer:he,useRef:he,useState:he,useDebugValue:he,useDeferredValue:he,useTransition:he,useSyncExternalStore:he,useId:he,useHostTransitionStatus:he,useFormState:he,useActionState:he,useOptimistic:he,useMemoCache:he,useCacheRefresh:he,useEffectEvent:he},Vg={readContext:Ee,use:Ii,useCallback:function(e,a){return Ye().memoizedState=[e,a===void 0?null:a],e},useContext:Ee,useEffect:hm,useImperativeHandle:function(e,a,t){t=t!=null?t.concat([e]):null,An(4194308,4,Bg.bind(null,a,e),t)},useLayoutEffect:function(e,a){return An(4194308,4,e,a)},useInsertionEffect:function(e,a){An(4,2,e,a)},useMemo:function(e,a){var t=Ye();a=a===void 0?null:a;var l=e();if(Ml){_t(!0);try{e()}finally{_t(!1)}}return t.memoizedState=[l,a],l},useReducer:function(e,a,t){var l=Ye();if(t!==void 0){var o=t(a);if(Ml){_t(!0);try{t(a)}finally{_t(!1)}}}else o=a;return l.memoizedState=l.baseState=o,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:o},l.queue=e,e=e.dispatch=oy.bind(null,P,e),[l.memoizedState,e]},useRef:function(e){var a=Ye();return e={current:e},a.memoizedState=e},useState:function(e){e=Ys(e);var a=e.queue,t=_g.bind(null,P,a);return a.dispatch=t,[e.memoizedState,t]},useDebugValue:rc,useDeferredValue:function(e,a){var t=Ye();return nc(t,e,a)},useTransition:function(){var e=Ys(!1);return e=qg.bind(null,P,e.queue,!0,!1),Ye().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,t){var l=P,o=Ye();if(_){if(t===void 0)throw Error(C(407));t=t()}else{if(t=a(),ae===null)throw Error(C(349));(V&127)!==0||Lg(l,a,t)}o.memoizedState=t;var u={value:t,getSnapshot:a};return o.queue=u,hm(Sg.bind(null,l,u,e),[e]),l.flags|=2048,Do(9,{destroy:void 0},xg.bind(null,l,u,t,a),null),t},useId:function(){var e=Ye(),a=ae.identifierPrefix;if(_){var t=ot,l=lt;t=(l&~(1<<32-ma(l)-1)).toString(32)+t,a="_"+a+"R_"+t,t=Jn++,0<t&&(a+="H"+t.toString(32)),a+="_"}else t=WC++,a="_"+a+"r_"+t.toString(32)+"_";return e.memoizedState=a},useHostTransitionStatus:ic,useFormState:cm,useActionState:cm,useOptimistic:function(e){var a=Ye();a.memoizedState=a.baseState=e;var t={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=t,a=dc.bind(null,P,!0,t),t.dispatch=a,[e,a]},useMemoCache:lc,useCacheRefresh:function(){return Ye().memoizedState=ly.bind(null,P)},useEffectEvent:function(e){var a=Ye(),t={impl:e};return a.memoizedState=t,function(){if((Z&2)!==0)throw Error(C(440));return t.impl.apply(void 0,arguments)}}},Xg={readContext:Ee,use:Ii,useCallback:Rg,useContext:Ee,useEffect:uc,useImperativeHandle:Eg,useInsertionEffect:Mg,useLayoutEffect:Dg,useMemo:zg,useReducer:Tn,useRef:Ag,useState:function(){return Tn(bt)},useDebugValue:rc,useDeferredValue:function(e,a){var t=xe();return Og(t,ee.memoizedState,e,a)},useTransition:function(){var e=Tn(bt)[0],a=xe().memoizedState;return[typeof e=="boolean"?e:cr(e),a]},useSyncExternalStore:gg,useId:Hg,useHostTransitionStatus:ic,useFormState:pm,useActionState:pm,useOptimistic:function(e,a){var t=xe();return vg(t,ee,e,a)},useMemoCache:lc,useCacheRefresh:Pg,useEffectEvent:kg},uy={readContext:Ee,use:Ii,useCallback:Rg,useContext:Ee,useEffect:uc,useImperativeHandle:Eg,useInsertionEffect:Mg,useLayoutEffect:Dg,useMemo:zg,useReducer:os,useRef:Ag,useState:function(){return os(bt)},useDebugValue:rc,useDeferredValue:function(e,a){var t=xe();return ee===null?nc(t,e,a):Og(t,ee.memoizedState,e,a)},useTransition:function(){var e=os(bt)[0],a=xe().memoizedState;return[typeof e=="boolean"?e:cr(e),a]},useSyncExternalStore:gg,useId:Hg,useHostTransitionStatus:ic,useFormState:mm,useActionState:mm,useOptimistic:function(e,a){var t=xe();return ee!==null?vg(t,ee,e,a):(t.baseState=e,[e,t.queue.dispatch])},useMemoCache:lc,useCacheRefresh:Pg,useEffectEvent:kg};function us(e,a,t,l){a=e.memoizedState,t=t(l,a),t=t==null?a:te({},a,t),e.memoizedState=t,e.lanes===0&&(e.updateQueue.baseState=t)}var Ks={enqueueSetState:function(e,a,t){e=e._reactInternals;var l=ha(),o=Kt(l);o.payload=a,t!=null&&(o.callback=t),a=Qt(e,o,l),a!==null&&(ea(a,e,l),zu(a,e,l))},enqueueReplaceState:function(e,a,t){e=e._reactInternals;var l=ha(),o=Kt(l);o.tag=1,o.payload=a,t!=null&&(o.callback=t),a=Qt(e,o,l),a!==null&&(ea(a,e,l),zu(a,e,l))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var t=ha(),l=Kt(t);l.tag=2,a!=null&&(l.callback=a),a=Qt(e,l,t),a!==null&&(ea(a,e,t),zu(a,e,t))}};function gm(e,a,t,l,o,u,r){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,u,r):a.prototype&&a.prototype.isPureReactComponent?!Yu(t,l)||!Yu(o,u):!0}function Lm(e,a,t,l){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(t,l),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(t,l),a.state!==e&&Ks.enqueueReplaceState(a,a.state,null)}function Dl(e,a){var t=a;if("ref"in a){t={};for(var l in a)l!=="ref"&&(t[l]=a[l])}if(e=e.defaultProps){t===a&&(t=te({},t));for(var o in e)t[o]===void 0&&(t[o]=e[o])}return t}function Yg(e){Gn(e)}function jg(e){console.error(e)}function Zg(e){Gn(e)}function ei(e,a){try{var t=e.onUncaughtError;t(a.value,{componentStack:a.stack})}catch(l){setTimeout(function(){throw l})}}function xm(e,a,t){try{var l=e.onCaughtError;l(t.value,{componentStack:t.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(o){setTimeout(function(){throw o})}}function Qs(e,a,t){return t=Kt(t),t.tag=3,t.payload={element:null},t.callback=function(){ei(e,a)},t}function Kg(e){return e=Kt(e),e.tag=3,e}function Qg(e,a,t,l){var o=t.type.getDerivedStateFromError;if(typeof o=="function"){var u=l.value;e.payload=function(){return o(u)},e.callback=function(){xm(a,t,l)}}var r=t.stateNode;r!==null&&typeof r.componentDidCatch=="function"&&(e.callback=function(){xm(a,t,l),typeof o!="function"&&($t===null?$t=new Set([this]):$t.add(this));var n=l.stack;this.componentDidCatch(l.value,{componentStack:n!==null?n:""})})}function ry(e,a,t,l,o){if(t.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(a=t.alternate,a!==null&&wl(a,t,o,!0),t=qe.current,t!==null){switch(t.tag){case 31:case 13:case 19:return _e===null?ii():t.alternate===null&&ge===0&&(ge=3),t.flags&=-257,t.flags|=65536,t.lanes=o,l===Zn?t.flags|=16384:(a=t.updateQueue,a===null?t.updateQueue=new Set([l]):a.add(l),cs(e,l,o)),!1;case 22:return t.flags|=65536,l===Zn?t.flags|=16384:(a=t.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([l])},t.updateQueue=a):(t=a.retryQueue,t===null?a.retryQueue=new Set([l]):t.add(l)),cs(e,l,o)),!1}throw Error(C(435,t.tag))}return cs(e,l,o),ii(),!1}if(_)return a=qe.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=o,l!==Ns&&(e=Error(C(422),{cause:l}),Zu(Ta(e,t)))):(l!==Ns&&(a=Error(C(423),{cause:l}),Zu(Ta(a,t))),e=e.current.alternate,e.flags|=65536,o&=-o,e.lanes|=o,l=Ta(l,t),o=Qs(e.stateNode,l,o),ls(e,o),ge!==4&&(ge=2)),!1;var u=Error(C(520),{cause:l});if(u=Ta(u,t),_u===null?_u=[u]:_u.push(u),ge!==4&&(ge=2),a===null)return!0;l=Ta(l,t),t=a;do{switch(t.tag){case 3:return t.flags|=65536,e=o&-o,t.lanes|=e,e=Qs(t.stateNode,l,e),ls(t,e),!1;case 1:if(a=t.type,u=t.stateNode,(t.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||u!==null&&typeof u.componentDidCatch=="function"&&($t===null||!$t.has(u))))return t.flags|=65536,o&=-o,t.lanes|=o,o=Kg(o),Qg(o,e,t,l),ls(t,o),!1;break;case 22:if(t.memoizedState!==null)return t.flags|=65536,!1}t=t.return}while(t!==null);return!1}var sc=Error(C(461)),ve=!1;function Ie(e,a,t,l){a.child=e===null?sg(a,null,t,l):kl(a,e.child,t,l)}function Sm(e,a,t,l,o){t=t.render;var u=a.ref;if("ref"in l){var r={};for(var n in l)n!=="ref"&&(r[n]=l[n])}else r=l;return Tl(a),l=$f(e,a,t,r,u,o),n=ec(),e!==null&&!ve?(ac(e,a,o),wt(e,a,o)):(_&&n&&Ci(a),a.flags|=1,Ie(e,a,l,o),a.child)}function Cm(e,a,t,l,o){if(e===null){var u=t.type;return typeof u=="function"&&!Vf(u)&&u.defaultProps===void 0&&t.compare===null?(a.tag=15,a.type=u,Wg(e,a,u,l,o)):(e=In(t.type,null,l,a,a.mode,o),e.ref=a.ref,e.return=a,a.child=e)}if(u=e.child,!cc(e,o)){var r=u.memoizedProps;if(t=t.compare,t=t!==null?t:Yu,t(r,l)&&e.ref===a.ref)return wt(e,a,o)}return a.flags|=1,e=St(u,l),e.ref=a.ref,e.return=a,a.child=e}function Wg(e,a,t,l,o){if(e!==null){var u=e.memoizedProps;if(Yu(u,l)&&e.ref===a.ref)if(ve=!1,a.pendingProps=l=u,cc(e,o))(e.flags&131072)!==0&&(ve=!0);else return a.lanes=e.lanes,wt(e,a,o)}return Ws(e,a,t,l,o)}function Jg(e,a,t,l){var o=l.children,u=e!==null?e.memoizedState:null;if(e===null&&a.stateNode===null&&(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),l.mode==="hidden"){if((a.flags&128)!==0){if(u=u!==null?u.baseLanes|t:t,e!==null){for(l=a.child=e.child,o=0;l!==null;)o=o|l.lanes|l.childLanes,l=l.sibling;l=o&~u}else l=0,a.child=null;return ym(e,a,u,t,l)}if((t&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&wn(a,u!==null?u.cachePool:null),u!==null?dm(a,u):Vs(),pg(a);else return l=a.lanes=536870912,ym(e,a,u!==null?u.baseLanes|t:t,t,l)}else u!==null?(wn(a,u.cachePool),dm(a,u),Jt(),a.memoizedState=null):(e!==null&&wn(a,null),Vs(),Jt());return Ie(e,a,o,t),a.child}function Nu(e,a){return e!==null&&e.tag===22||a.stateNode!==null||(a.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),a.sibling}function ym(e,a,t,l,o){var u=jf();return u=u===null?null:{parent:ye._currentValue,pool:u},a.memoizedState={baseLanes:t,cachePool:u},e!==null&&wn(a,null),Vs(),pg(a),e!==null&&wl(e,a,l,!0),a.childLanes=o,null}function kn(e,a){return a=Ti({mode:a.mode,children:a.children},e.mode),a.ref=e.ref,e.child=a,a.return=e,a}function vm(e,a,t){return kl(a,e.child,null,t),e=kn(a,a.pendingProps),e.flags|=2,da(a),a.memoizedState=null,e}function ny(e,a,t){var l=a.pendingProps,o=(a.flags&128)!==0;if(a.flags&=-129,e===null){if(_){if(l.mode==="hidden")return e=kn(a,l),a.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Nu(null,e);if(Xs(a),(e=re)?(e=JL(e,Aa),e=e!==null&&e.data==="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:ll!==null?{id:lt,overflow:ot}:null,retryLane:536870912,hydrationErrors:null},t=lg(e),t.return=a,a.child=t,Me=a,re=null)):e=null,e===null)throw ol(a);return a.lanes=536870912,null}return kn(a,l)}var u=e.memoizedState;if(u!==null){var r=u.dehydrated;if(Xs(a),o)if(a.flags&256)a.flags&=-257,a=vm(e,a,t);else if(a.memoizedState!==null)a.child=e.child,a.flags|=128,a=null;else throw Error(C(558));else if(ve||wl(e,a,t,!1),o=(t&e.childLanes)!==0,ve||o){if(ul.current===null){if(l=ae,l!==null&&(r=kh(l,t),r!==0&&r!==u.retryLane))throw u.retryLane=r,Ol(e,r),ea(l,e,r),sc;ii()}a=vm(e,a,t)}else e=u.treeContext,re=ka(r.nextSibling),Me=a,_=!0,Zt=null,Aa=!1,e!==null&&ug(a,e),a=kn(a,l),a.flags|=134221824;return a}return e=St(e.child,{mode:l.mode,children:l.children}),e.ref=a.ref,a.child=e,e.return=a,e}function ao(e,a){var t=a.ref;if(t===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof t!="function"&&typeof t!="object")throw Error(C(284));(e===null||e.ref!==t)&&(a.flags|=4194816)}}function Ws(e,a,t,l,o){return Tl(a),t=$f(e,a,t,l,void 0,o),l=ec(),e!==null&&!ve?(ac(e,a,o),wt(e,a,o)):(_&&l&&Ci(a),a.flags|=1,Ie(e,a,t,o),a.child)}function Im(e,a,t,l,o,u){return Tl(a),a.updateQueue=null,t=hg(a,l,t,o),mg(e),l=ec(),e!==null&&!ve?(ac(e,a,u),wt(e,a,u)):(_&&l&&Ci(a),a.flags|=1,Ie(e,a,t,u),a.child)}function bm(e,a,t,l,o){if(Tl(a),a.stateNode===null){var u=po,r=t.contextType;typeof r=="object"&&r!==null&&(u=Ee(r)),u=new t(l,u),a.memoizedState=u.state!==null&&u.state!==void 0?u.state:null,u.updater=Ks,a.stateNode=u,u._reactInternals=a,u=a.stateNode,u.props=l,u.state=a.memoizedState,u.refs={},Kf(a),r=t.contextType,u.context=typeof r=="object"&&r!==null?Ee(r):po,u.state=a.memoizedState,r=t.getDerivedStateFromProps,typeof r=="function"&&(us(a,t,r,l),u.state=a.memoizedState),typeof t.getDerivedStateFromProps=="function"||typeof u.getSnapshotBeforeUpdate=="function"||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(r=u.state,typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount(),r!==u.state&&Ks.enqueueReplaceState(u,u.state,null),qu(a,l,u,o),Ou(),u.state=a.memoizedState),typeof u.componentDidMount=="function"&&(a.flags|=4194308),l=!0}else if(e===null){u=a.stateNode;var n=a.memoizedProps,i=Dl(t,n);u.props=i;var s=u.context,p=t.contextType;r=po,typeof p=="object"&&p!==null&&(r=Ee(p));var g=t.getDerivedStateFromProps;p=typeof g=="function"||typeof u.getSnapshotBeforeUpdate=="function",n=a.pendingProps!==n,p||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(n||s!==r)&&Lm(a,u,l,r),Ht=!1;var d=a.memoizedState;u.state=d,qu(a,l,u,o),Ou(),s=a.memoizedState,n||d!==s||Ht?(typeof g=="function"&&(us(a,t,g,l),s=a.memoizedState),(i=Ht||gm(a,t,i,l,d,s,r))?(p||typeof u.UNSAFE_componentWillMount!="function"&&typeof u.componentWillMount!="function"||(typeof u.componentWillMount=="function"&&u.componentWillMount(),typeof u.UNSAFE_componentWillMount=="function"&&u.UNSAFE_componentWillMount()),typeof u.componentDidMount=="function"&&(a.flags|=4194308)):(typeof u.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=l,a.memoizedState=s),u.props=l,u.state=s,u.context=r,l=i):(typeof u.componentDidMount=="function"&&(a.flags|=4194308),l=!1)}else{u=a.stateNode,Fs(e,a),r=a.memoizedProps,p=Dl(t,r),u.props=p,g=a.pendingProps,d=u.context,s=t.contextType,i=po,typeof s=="object"&&s!==null&&(i=Ee(s)),n=t.getDerivedStateFromProps,(s=typeof n=="function"||typeof u.getSnapshotBeforeUpdate=="function")||typeof u.UNSAFE_componentWillReceiveProps!="function"&&typeof u.componentWillReceiveProps!="function"||(r!==g||d!==i)&&Lm(a,u,l,i),Ht=!1,d=a.memoizedState,u.state=d,qu(a,l,u,o),Ou();var c=a.memoizedState;r!==g||d!==c||Ht||e!==null&&e.dependencies!==null&&jn(e.dependencies)?(typeof n=="function"&&(us(a,t,n,l),c=a.memoizedState),(p=Ht||gm(a,t,p,l,d,c,i)||e!==null&&e.dependencies!==null&&jn(e.dependencies))?(s||typeof u.UNSAFE_componentWillUpdate!="function"&&typeof u.componentWillUpdate!="function"||(typeof u.componentWillUpdate=="function"&&u.componentWillUpdate(l,c,i),typeof u.UNSAFE_componentWillUpdate=="function"&&u.UNSAFE_componentWillUpdate(l,c,i)),typeof u.componentDidUpdate=="function"&&(a.flags|=4),typeof u.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof u.componentDidUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(a.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(a.flags|=1024),a.memoizedProps=l,a.memoizedState=c),u.props=l,u.state=c,u.context=i,l=p):(typeof u.componentDidUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(a.flags|=4),typeof u.getSnapshotBeforeUpdate!="function"||r===e.memoizedProps&&d===e.memoizedState||(a.flags|=1024),l=!1)}return u=l,ao(e,a),l=(a.flags&128)!==0,u||l?(u=a.stateNode,t=l&&typeof t.getDerivedStateFromError!="function"?null:u.render(),a.flags|=1,e!==null&&l?(a.child=kl(a,e.child,null,o),a.child=kl(a,null,t,o)):Ie(e,a,t,o),a.memoizedState=u.state,e=a.child):e=wt(e,a,o),e}function wm(e,a,t,l){return bl(),a.flags|=256,Ie(e,a,t,l),a.child}var Js={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $s(e){return{baseLanes:e,cachePool:ng()}}function ef(e,a,t){return e=e!==null?e.childLanes&~t:0,a&&(e|=fa),e}function $g(e,a,t){var l=a.pendingProps,o=!1,u=(a.flags&128)!==0,r;if((r=u)||(r=e!==null&&e.memoizedState===null?!1:(ze.current&2)!==0),r&&(o=!0,a.flags&=-129),r=(a.flags&32)!==0,a.flags&=-33,e===null){if(_){if(o?Wt(a):Jt(),(e=re)?(e=JL(e,Aa),e=e!==null&&e.data!=="&"?e:null,e!==null&&(a.memoizedState={dehydrated:e,treeContext:ll!==null?{id:lt,overflow:ot}:null,retryLane:536870912,hydrationErrors:null},t=lg(e),t.return=a,a.child=t,Me=a,re=null)):e=null,e===null)throw ol(a);return bc(e)?a.lanes=32:a.lanes=536870912,null}return u=l.children,l=l.fallback,o?(Jt(),o=a.mode,u=Ti({mode:"hidden",children:u},o),l=Cl(l,o,t,null),u.return=a,l.return=a,u.sibling=l,a.child=u,l=a.child,l.memoizedState=$s(t),l.childLanes=ef(e,r,t),a.memoizedState=Js,Nu(null,l)):(Wt(a),fc(a,u))}var n=e.memoizedState;if(n!==null){var i=n.dehydrated;if(i!==null)return iy(e,a,u,r,l,i,n,t)}return o?(Jt(),o=l.fallback,u=a.mode,n=e.child,i=n.sibling,l=St(n,{mode:"hidden",children:l.children}),l.subtreeFlags=n.subtreeFlags&1206910976,i!==null?o=St(i,o):(o=Cl(o,u,t,null),o.flags|=2),o.return=a,l.return=a,l.sibling=o,a.child=l,Nu(null,l),l=a.child,o=e.child.memoizedState,o===null?o=$s(t):(u=o.cachePool,u!==null?(n=ye._currentValue,u=u.parent!==n?{parent:n,pool:n}:u):u=ng(),o={baseLanes:o.baseLanes|t,cachePool:u}),l.memoizedState=o,l.childLanes=ef(e,r,t),a.memoizedState=Js,Nu(e.child,l)):(Wt(a),t=e.child,e=t.sibling,t=St(t,{mode:"visible",children:l.children}),t.return=a,t.sibling=null,e!==null&&(r=a.deletions,r===null?(a.deletions=[e],a.flags|=16):r.push(e)),a.child=t,a.memoizedState=null,t)}function fc(e,a){return a=Ti({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function Ti(e,a){return e=$e(22,e,null,a),e.lanes=0,e}function dn(e,a,t){return kl(a,e.child,null,t),e=fc(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function iy(e,a,t,l,o,u,r,n){if(t)return a.flags&256?(Wt(a),a.flags&=-257,dn(e,a,n)):a.memoizedState!==null?(Jt(),a.child=e.child,a.flags|=128,null):(Jt(),u=o.fallback,r=a.mode,o=Ti({mode:"visible",children:o.children},r),u=Cl(u,r,n,null),u.flags|=2,o.return=a,u.return=a,o.sibling=u,a.child=o,kl(a,e.child,null,n),o=a.child,o.memoizedState=$s(n),o.childLanes=ef(e,l,n),a.memoizedState=Js,Nu(null,o));if(Wt(a),bc(u)){if(l=u.nextSibling&&u.nextSibling.dataset,l)var i=l.dgst;return l=i,l!==""&&(o=Error(C(419)),o.stack="",o.digest=l,Zu({value:o,source:null,stack:null})),dn(e,a,n)}if(ve||wl(e,a,n,!1),l=(n&e.childLanes)!==0,ve||l){if(ul.current!==null)return dn(e,a,n);if(l=ae,l!==null&&(o=kh(l,n),o!==0&&o!==r.retryLane))throw r.retryLane=o,Ol(e,o),ea(l,e,o),sc;return Tf(u)||ii(),dn(e,a,n)}return Tf(u)?(a.flags|=192,a.child=e.child,null):(e=r.treeContext,re=ka(u.nextSibling),Me=a,_=!0,Zt=null,Aa=!1,e!==null&&ug(a,e),a=fc(a,o.children),a.flags|=134221824,a)}function Tm(e,a,t){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a),bn(e.return,a,t)}function Am(e){for(var a=null;e!==null;){var t=e.alternate;t!==null&&Qn(t)===null&&(a=e),e=e.sibling}return a}function sn(e,a,t,l,o,u){var r=e.memoizedState;r===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:l,tail:t,tailMode:o,treeForkCount:u}:(r.isBackwards=a,r.rendering=null,r.renderingStartTime=0,r.last=l,r.tail=t,r.tailMode=o,r.treeForkCount=u)}function rs(e){var a=e.child;for(e.child=null;a!==null;){var t=a.sibling;a.sibling=e.child,e.child=a,a=t}}function af(e,a,t){var l=a.pendingProps,o=l.revealOrder,u=l.tail;l=l.children;var r=ze.current;if(a.flags&128)return Qu(a,r),null;var n=(r&2)!==0;if(n?(r=r&1|2,a.flags|=128):r&=1,Qu(a,r),o==="backwards"&&e!==null?(rs(e),Ie(e,a,l,t),rs(e)):Ie(e,a,l,t),l=_?ju:0,!n&&e!==null&&(e.flags&128)!==0)e:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Tm(e,t,a);else if(e.tag===19)Tm(e,t,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break e;for(;e.sibling===null;){if(e.return===null||e.return===a)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(o){case"backwards":t=Am(a.child),t===null?(o=a.child,a.child=null):(o=t.sibling,t.sibling=null,rs(a)),sn(a,!0,o,null,u,l);break;case"unstable_legacy-backwards":for(t=null,o=a.child,a.child=null;o!==null;){if(e=o.alternate,e!==null&&Qn(e)===null){a.child=o;break}e=o.sibling,o.sibling=t,t=o,o=e}sn(a,!0,t,null,u,l);break;case"together":sn(a,!1,null,null,void 0,l);break;case"independent":a.memoizedState=null;break;default:t=Am(a.child),t===null?(o=a.child,a.child=null):(o=t.sibling,t.sibling=null),sn(a,!1,o,t,u,l)}return a.child}function km(e,a,t){var l=a.pendingProps;return Gt(a,a.type,l.value),Ie(e,a,l.children,t),a.child}function wt(e,a,t){if(e!==null&&(a.dependencies=e.dependencies),nl|=a.lanes,(t&a.childLanes)===0)if(e!==null){if(wl(e,a,t,!1),(t&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(C(153));if(a.child!==null){for(e=a.child,t=St(e,e.pendingProps),a.child=t,t.return=a;e.sibling!==null;)e=e.sibling,t=t.sibling=St(e,e.pendingProps),t.return=a;t.sibling=null}return a.child}function cc(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&jn(e)))}function dy(e,a,t){switch(a.tag){case 3:Hn(a,a.stateNode.containerInfo),Gt(a,ye,e.memoizedState.cache),bl();break;case 27:case 5:ks(a);break;case 4:Hn(a,a.stateNode.containerInfo);break;case 10:Gt(a,a.type,a.memoizedProps.value);break;case 31:if(a.memoizedState!==null)return a.flags|=128,Xs(a),null;break;case 13:var l=a.memoizedState;if(l!==null){if(l.dehydrated!==null)return Wt(a),a.flags|=128,null;l=wl(e,a,t,!1);var o=a.child.childLanes;return l||(t&o)!==0?$g(e,a,t):(Wt(a),e=wt(e,a,t),e!==null?e.sibling:null)}Wt(a);break;case 19:if(a.flags&128)return af(e,a,t);if(o=(e.flags&128)!==0,l=(t&a.childLanes)!==0,l||(wl(e,a,t,!1),l=(t&a.childLanes)!==0),o){if(l)return af(e,a,t);a.flags|=128}if(o=a.memoizedState,o!==null&&(o.rendering=null,o.tail=null,o.lastEffect=null),Qu(a,ze.current),l)break;return null;case 22:return a.lanes=0,Jg(e,a,t,a.pendingProps);case 24:Gt(a,ye,e.memoizedState.cache)}return wt(e,a,t)}function eL(e,a,t){if(e!==null)if(e.memoizedProps!==a.pendingProps)ve=!0;else{if(!cc(e,t)&&(a.flags&128)===0)return ve=!1,dy(e,a,t);ve=(e.flags&131072)!==0}else ve=!1,_&&(a.flags&1048576)!==0&&og(a,ju,a.index);switch(a.lanes=0,a.tag){case 16:e:{var l=a.pendingProps;if(e=hl(a.elementType),a.type=e,typeof e=="function")Vf(e)?(l=Dl(e,l),a.tag=1,a=bm(null,a,e,l,t)):(a.tag=0,a=Ws(null,a,e,l,t));else{if(e!=null){var o=e.$$typeof;if(o===Bf){a.tag=11,a=Sm(null,a,e,l,t);break e}else if(o===Ef){a.tag=14,a=Cm(null,a,e,l,t);break e}else if(o===at){a.tag=10,a.type=e,a=km(null,a,t);break e}}throw a=Ts(e)||e,Error(C(306,a,""))}}return a;case 0:return Ws(e,a,a.type,a.pendingProps,t);case 1:return l=a.type,o=Dl(l,a.pendingProps),bm(e,a,l,o,t);case 3:e:{if(Hn(a,a.stateNode.containerInfo),e===null)throw Error(C(387));l=a.pendingProps;var u=a.memoizedState;o=u.element,Fs(e,a),qu(a,l,null,t);var r=a.memoizedState;if(l=r.cache,Gt(a,ye,l),l!==u.cache&&Ps(a,[ye],t,!0),Ou(),l=r.element,u.isDehydrated)if(u={element:l,isDehydrated:!1,cache:r.cache},a.updateQueue.baseState=u,a.memoizedState=u,a.flags&256){a=wm(e,a,l,t);break e}else if(l!==o){o=Ta(Error(C(424)),a),Zu(o),a=wm(e,a,l,t);break e}else for(e=a.stateNode.containerInfo,e.nodeType===9?e=e.body:e=e.nodeName==="HTML"?e.ownerDocument.body:e,re=ka(e.firstChild),Me=a,_=!0,Zt=null,Aa=!0,t=sg(a,null,l,t),a.child=t;t;)t.flags=t.flags&-3|134221824,t=t.sibling;else{if(bl(),l===o){a=wt(e,a,t);break e}Ie(e,a,l,t)}a=a.child}return a;case 26:return ao(e,a),e===null?(t=ah(a.type,null,a.pendingProps,null))?a.memoizedState=t:_||(a.stateNode=GL(a.type,a.pendingProps,jt.current,a)):a.memoizedState=ah(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return ks(a),e===null&&_&&(l=a.stateNode=$L(a.type,a.pendingProps,jt.current),Me=a,Aa=!0,o=re,dl(a.type)?(Af=o,re=ka(l.firstChild)):re=o),Ie(e,a,a.pendingProps.children,t),ao(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&_&&((o=l=re)&&(l=av(l,a.type,a.pendingProps,Aa),l!==null?(a.stateNode=l,Me=a,re=ka(l.firstChild),Aa=!1,o=!0):o=!1),o||ol(a)),ks(a),o=a.type,u=a.pendingProps,r=e!==null?e.memoizedProps:null,l=u.children,If(o,u)?l=null:r!==null&&If(o,r)&&(a.flags|=32),a.memoizedState!==null&&(o=$f(e,a,JC,null,null,t),Uo._currentValue=o),ao(e,a),Ie(e,a,l,t),a.child;case 6:return e===null&&_&&((e=t=re)&&(t=tv(t,a.pendingProps,Aa),t!==null?(a.stateNode=t,Me=a,re=null,e=!0):e=!1),e||ol(a)),null;case 13:return $g(e,a,t);case 4:return Hn(a,a.stateNode.containerInfo),l=a.pendingProps,e===null?a.child=kl(a,null,l,t):Ie(e,a,l,t),a.child;case 11:return Sm(e,a,a.type,a.pendingProps,t);case 7:return l=a.pendingProps,ao(e,a),Ie(e,a,l,t),a.child;case 8:return Ie(e,a,a.pendingProps.children,t),a.child;case 12:return Ie(e,a,a.pendingProps.children,t),a.child;case 10:return km(e,a,t);case 9:return o=a.type._context,l=a.pendingProps.children,Tl(a),o=Ee(o),l=l(o),a.flags|=1,Ie(e,a,l,t),a.child;case 14:return Cm(e,a,a.type,a.pendingProps,t);case 15:return Wg(e,a,a.type,a.pendingProps,t);case 19:return af(e,a,t);case 31:return ny(e,a,t);case 22:return Jg(e,a,t,a.pendingProps);case 24:return Tl(a),l=Ee(ye),e===null?(o=jf(),o===null&&(o=ae,u=Yf(),o.pooledCache=u,u.refCount++,u!==null&&(o.pooledCacheLanes|=t),o=u),a.memoizedState={parent:l,cache:o},Kf(a),Gt(a,ye,o)):((e.lanes&t)!==0&&(Fs(e,a),qu(a,null,null,t),Ou()),o=e.memoizedState,u=a.memoizedState,o.parent!==l?(o={parent:l,cache:l},a.memoizedState=o,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=o),Gt(a,ye,l)):(l=u.cache,Gt(a,ye,l),l!==o.cache&&Ps(a,[ye],t,!0))),Ie(e,a,a.pendingProps.children,t),a.child;case 30:return a.stateNode===null&&(a.stateNode={autoName:null,paired:null,clones:null,ref:null}),l=a.pendingProps,l.name!=null&&l.name!=="auto"?a.flags|=e===null?18882560:18874368:_&&Ci(a),e!==null&&e.memoizedProps.name!==l.name?a.flags|=4194816:ao(e,a),Ie(e,a,l.children,t),a.child;case 29:throw a.pendingProps}throw Error(C(156,a.tag))}function gt(e){e.flags|=4}function ns(e,a,t,l,o){var u;if((u=(e.mode&32)!==0)&&(u=t===null?oh(a,l):oh(a,l)&&(l.src!==t.src||l.srcSet!==t.srcSet)),u){if(e.flags|=16777216,(o&335544128)===o)if(e.stateNode.complete)e.flags|=8192;else if(ML())e.flags|=8192;else throw vl=Zn,Zf}else e.flags&=-16777217}function Mm(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!lx(a))if(ML())e.flags|=8192;else throw vl=Zn,Zf}function fn(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?wh():536870912,e.lanes|=a,Bo|=a)}function yu(e,a){if(!_)switch(e.tailMode){case"visible":break;case"collapsed":for(var t=e.tail,l=null;t!==null;)t.alternate!==null&&(l=t),t=t.sibling;l===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null;break;default:for(a=e.tail,t=null;a!==null;)a.alternate!==null&&(t=a),a=a.sibling;t===null?e.tail=null:t.sibling=null}}function ue(e){var a=e.alternate!==null&&e.alternate.child===e.child,t=0,l=0;if(a)for(var o=e.child;o!==null;)t|=o.lanes|o.childLanes,l|=o.subtreeFlags&1206910976,l|=o.flags&1206910976,o.return=e,o=o.sibling;else for(o=e.child;o!==null;)t|=o.lanes|o.childLanes,l|=o.subtreeFlags,l|=o.flags,o.return=e,o=o.sibling;return e.subtreeFlags|=l,e.childLanes=t,a}function sy(e,a,t){var l=a.pendingProps;switch(Xf(a),a.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return ue(a),null;case 1:return ue(a),null;case 3:return t=a.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),a.memoizedState.cache!==l&&(a.flags|=2048),Ct(ye),Ao(),t.pendingContext&&(t.context=t.pendingContext,t.pendingContext=null),(e===null||e.child===null)&&($l(a)?gt(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,ts())),ue(a),null;case 26:var o=a.type,u=a.memoizedState;return e===null?(gt(a),u!==null?(ue(a),Mm(a,u)):(ue(a),ns(a,o,null,l,t))):u?u!==e.memoizedState?(gt(a),ue(a),Mm(a,u)):(ue(a),a.flags&=-16777217):(e=e.memoizedProps,e!==l&&gt(a),ue(a),ns(a,o,e,l,t)),null;case 27:if(Pn(a),t=jt.current,o=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&gt(a);else{if(!l){if(a.stateNode===null)throw Error(C(166));return ue(a),a.subtreeFlags&=-33554433,null}e=ut.current,$l(a)?tm(a,e):(e=$L(o,l,t),a.stateNode=e,gt(a))}return ue(a),a.subtreeFlags&=-33554433,null;case 5:if(Pn(a),o=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&gt(a);else{if(!l){if(a.stateNode===null)throw Error(C(166));return ue(a),a.subtreeFlags&=-33554433,null}if(u=ut.current,$l(a))tm(a,u);else{var r=er(jt.current);switch(u){case 1:u=r.createElementNS("http://www.w3.org/2000/svg",o);break;case 2:u=r.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;default:switch(o){case"svg":u=r.createElementNS("http://www.w3.org/2000/svg",o);break;case"math":u=r.createElementNS("http://www.w3.org/1998/Math/MathML",o);break;case"script":u=r.createElement("div"),u.innerHTML="<script><\/script>",u=u.removeChild(u.firstChild);break;case"select":u=typeof l.is=="string"?r.createElement("select",{is:l.is}):r.createElement("select"),l.multiple?u.multiple=!0:l.size&&(u.size=l.size);break;default:u=typeof l.is=="string"?r.createElement(o,{is:l.is}):r.createElement(o)}}u[Be]=a,u[ta]=l;e:for(r=a.child;r!==null;){if(r.tag===5||r.tag===6)u.appendChild(r.stateNode);else if(r.tag!==4&&r.tag!==27&&r.child!==null){r.child.return=r,r=r.child;continue}if(r===a)break e;for(;r.sibling===null;){if(r.return===null||r.return===a)break e;r=r.return}r.sibling.return=r.return,r=r.sibling}a.stateNode=u;e:switch(Oe(u,o,l),o){case"button":case"input":case"select":case"textarea":l=!!l.autoFocus;break e;case"img":l=!0;break e;default:l=!1}l&&gt(a)}}return ue(a),a.subtreeFlags&=-33554433,ns(a,a.type,e===null?null:e.memoizedProps,a.pendingProps,t),null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==l&&gt(a);else{if(typeof l!="string"&&a.stateNode===null)throw Error(C(166));if(e=jt.current,$l(a)){if(e=a.stateNode,t=a.memoizedProps,l=null,o=Me,o!==null)switch(o.tag){case 27:case 5:l=o.memoizedProps}e[Be]=a,e=!!(e.nodeValue===t||l!==null&&l.suppressHydrationWarning===!0||_L(e.nodeValue,t)),e||ol(a,!0)}else e=er(e).createTextNode(l),e[Be]=a,a.stateNode=e}return ue(a),null;case 31:if(t=a.memoizedState,e===null||e.memoizedState!==null){if(l=$l(a),t!==null){if(e===null){if(!l)throw Error(C(318));if(e=a.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(C(557));e[Be]=a}else bl(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;ue(a),e=!1}else t=ts(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=t),e=!0;if(!e)return a.flags&256?(da(a),a):(da(a),null);if((a.flags&128)!==0)throw Error(C(558))}return ue(a),null;case 13:if(l=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(o=$l(a),l!==null&&l.dehydrated!==null){if(e===null){if(!o)throw Error(C(318));if(o=a.memoizedState,o=o!==null?o.dehydrated:null,!o)throw Error(C(317));o[Be]=a}else bl(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;ue(a),o=!1}else o=ts(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=o),o=!0;if(!o)return a.flags&256?(da(a),a):(da(a),null)}return da(a),(a.flags&128)!==0?(a.lanes=t,a):(t=l!==null,e=e!==null&&e.memoizedState!==null,t&&(l=a.child,o=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(o=l.alternate.memoizedState.cachePool.pool),u=null,l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(u=l.memoizedState.cachePool.pool),u!==o&&(l.flags|=2048)),t!==e&&t&&(a.child.flags|=8192),fn(a,a.updateQueue),ue(a),null);case 4:return Ao(),e===null&&yc(a.stateNode.containerInfo),a.flags|=67108864,ue(a),null;case 10:return Ct(a.type),ue(a),null;case 19:if(Wf(a),l=a.memoizedState,l===null)return ue(a),null;if(o=(a.flags&128)!==0,u=l.rendering,u===null)if(o)yu(l,!1);else{if(ge!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(u=Qn(e),u!==null){for(a.flags|=128,yu(l,!1),e=u.updateQueue,a.updateQueue=e,fn(a,e),a.subtreeFlags=0,e=t,t=a.child;t!==null;)tg(t,e),t=t.sibling;return Qu(a,ze.current&1|2),_&&Lt(a,l.treeForkCount),a.child}e=e.sibling}l.tail!==null&&ca()>ri&&(a.flags|=128,o=!0,yu(l,!1),a.lanes=4194304)}else{if(!o)if(e=Qn(u),e!==null){if(a.flags|=128,o=!0,e=e.updateQueue,a.updateQueue=e,fn(a,e),yu(l,!0),l.tail===null&&l.tailMode!=="collapsed"&&l.tailMode!=="visible"&&!u.alternate&&!_)return ue(a),null}else 2*ca()-l.renderingStartTime>ri&&t!==536870912&&(a.flags|=128,o=!0,yu(l,!1),a.lanes=4194304);l.isBackwards?(u.sibling=a.child,a.child=u):(e=l.last,e!==null?e.sibling=u:a.child=u,l.last=u)}if(l.tail!==null){e=l.tail;e:{for(t=e;t!==null;){if(t.alternate!==null){t=!1;break e}t=t.sibling}t=!0}return l.rendering=e,l.tail=e.sibling,l.renderingStartTime=ca(),e.sibling=null,u=ze.current,u=o?u&1|2:u&1,l.tailMode==="visible"||l.tailMode==="collapsed"||!t||_?Qu(a,u):(t=u,ne(qe,a),ne(ze,t),_e===null&&(_e=a)),_&&Lt(a,l.treeForkCount),e}return ue(a),null;case 22:case 23:return da(a),Qf(),l=a.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(a.flags|=8192):l&&(a.flags|=8192),l?(t&536870912)!==0&&(a.flags&128)===0&&(ue(a),a.subtreeFlags&6&&(a.flags|=8192)):ue(a),t=a.updateQueue,t!==null&&fn(a,t.retryQueue),t=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),l=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),l!==t&&(a.flags|=2048),e!==null&&Re(yl),null;case 24:return t=null,e!==null&&(t=e.memoizedState.cache),a.memoizedState.cache!==t&&(a.flags|=2048),Ct(ye),ue(a),null;case 25:return null;case 30:return a.flags|=33554432,ue(a),null}throw Error(C(156,a.tag))}function fy(e,a){switch(Xf(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return Ct(ye),Ao(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return Pn(a),null;case 31:if(a.memoizedState!==null){if(da(a),a.alternate===null)throw Error(C(340));bl()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 13:if(da(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(C(340));bl()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return Wf(a),e=a.flags,e&65536?(a.flags=e&-65537|128,e=a.memoizedState,e!==null&&(e.rendering=null,e.tail=null),a.flags|=4,a):null;case 4:return Ao(),null;case 10:return Ct(a.type),null;case 22:case 23:return da(a),Qf(),e!==null&&Re(yl),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return Ct(ye),null;case 25:return null;default:return null}}function aL(e,a){switch(Xf(a),a.tag){case 3:Ct(ye),Ao();break;case 26:case 27:case 5:Pn(a);break;case 4:Ao();break;case 31:a.memoizedState!==null&&da(a);break;case 13:da(a);break;case 19:Wf(a);break;case 10:Ct(a.type);break;case 22:case 23:da(a),Qf(),e!==null&&Re(yl);break;case 24:Ct(ye)}}function pr(e,a){try{var t=a.updateQueue,l=t!==null?t.lastEffect:null;if(l!==null){var o=l.next;t=o;do{if((t.tag&e)===e){l=void 0;var u=t.create,r=t.inst;l=u(),r.destroy=l}t=t.next}while(t!==o)}}catch(n){$(a,a.return,n)}}function rl(e,a,t){try{var l=a.updateQueue,o=l!==null?l.lastEffect:null;if(o!==null){var u=o.next;l=u;do{if((l.tag&e)===e){var r=l.inst,n=r.destroy;if(n!==void 0){r.destroy=void 0,o=a;var i=t,s=n;try{s()}catch(p){$(o,i,p)}}}l=l.next}while(l!==u)}}catch(p){$(a,a.return,p)}}function tL(e){var a=e.updateQueue;if(a!==null){var t=e.stateNode;try{cg(a,t)}catch(l){$(e,e.return,l)}}}function lL(e,a,t){t.props=Dl(e.type,e.memoizedProps),t.state=e.memoizedState;try{t.componentWillUnmount()}catch(l){$(e,a,l)}}function $a(e,a){try{var t=e.ref;if(t!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:var o=e.stateNode,u=vt(e.memoizedProps,o);(o.ref===null||o.ref.name!==u)&&(o.ref=jL(u)),l=o.ref;break;case 7:if(e.stateNode===null){var r=new La(e);aa(e.child,!1,$y,r,void 0,void 0),e.stateNode=r}l=e.stateNode;break;default:l=e.stateNode}typeof t=="function"?e.refCleanup=t(l):t.current=l}}catch(n){$(e,a,n)}}function De(e,a){var t=e.ref,l=e.refCleanup;if(t!==null)if(typeof l=="function")try{l()}catch(o){$(e,a,o)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof t=="function")try{t(null)}catch(o){$(e,a,o)}else t.current=null}function ai(e,a){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&a!==null)for(var t=0;t<a.length;t++)WL(e.stateNode,a[t])}function Dm(e){for(var a=e.return;a!==null&&(mc(a)&&WL(e.stateNode,a.stateNode),!pc(a));)a=a.return}function Hu(e){for(var a=e.return;a!==null&&(mc(a)&&ev(e.stateNode,a.stateNode),!pc(a));)a=a.return}function pc(e){return e.tag===5||e.tag===3||e.tag===27}function mc(e){return e&&e.tag===7&&e.stateNode!==null}function tf(e){var a=e.type,t=e.memoizedProps,l=e.stateNode;try{e:switch(a){case"button":case"input":case"select":case"textarea":t.autoFocus&&l.focus();break e;case"img":t.src?l.src=t.src:t.srcSet&&(l.srcset=t.srcSet)}}catch(o){$(e,e.return,o)}}function is(e,a,t){try{var l=e.stateNode;Oy(l,e.type,t,a),l[ta]=a}catch(o){$(e,e.return,o)}}function oL(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&dl(e.type)||e.tag===4}function ds(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||oL(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&dl(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function lf(e,a,t,l){var o=e.tag;if(o===5||o===6)o=e.stateNode,a?(t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t).insertBefore(o,a):(a=t.nodeType===9?t.body:t.nodeName==="HTML"?t.ownerDocument.body:t,a.appendChild(o),t=t._reactRootContainer,t!=null||a.onclick!==null||(a.onclick=tt)),ai(e,l),Y=!0;else if(o!==4&&(o===27&&(ai(e,l),l=null,dl(e.type)&&(t=e.stateNode,a=null)),e=e.child,e!==null))for(lf(e,a,t,l),e=e.sibling;e!==null;)lf(e,a,t,l),e=e.sibling}function ti(e,a,t,l){var o=e.tag;if(o===5||o===6)o=e.stateNode,a?t.insertBefore(o,a):t.appendChild(o),ai(e,l),Y=!0;else if(o!==4&&(o===27&&(ai(e,l),l=null,dl(e.type)&&(t=e.stateNode)),e=e.child,e!==null))for(ti(e,a,t,l),e=e.sibling;e!==null;)ti(e,a,t,l),e=e.sibling}function uL(e){var a=e.stateNode,t=e.memoizedProps;try{for(var l=e.type,o=a.attributes;o.length;)a.removeAttributeNode(o[0]);Oe(a,l,t),a[Be]=e,a[ta]=t}catch(u){$(e,e.return,u)}}var li=!1,sa=null;function Bm(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(li=!0)}var et=null;function Em(){var e=et;return et=null,e}var Je=0;function Go(e,a,t,l,o){return Je=0,rL(e.child,a,t,l,o)}function rL(e,a,t,l,o){for(var u=!1;e!==null;){if(e.tag===5){var r=e.stateNode;if(l!==null){var n=bf(r);l.push(n),n.view&&(u=!0)}else u||bf(r).view&&(u=!0);li=!0,VL(r,Je===0?a:a+"_"+Je,t),Je++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&o||rL(e.child,a,t,l,o)&&(u=!0));e=e.sibling}return u}function nt(e,a){for(;e!==null;)e.tag===5?XL(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&a||nt(e.child,a)),e=e.sibling}function Mn(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Mn(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var a=e.memoizedProps;if(a.name==null||a.name==="auto")throw Error(C(544));var t=a.name;a=kt(a.default,a.share),a!=="none"&&(Go(e,t,a,null,!1)||nt(e.child,!1))}e=e.sibling}}function of(e,a){if(e.tag===30){var t=e.stateNode,l=e.memoizedProps,o=vt(l,t),u=kt(l.default,t.paired?l.share:l.enter);u!=="none"?Go(e,o,u,null,!1)?(Mn(e),t.paired||a||Eo(e,l.onEnter)):nt(e.child,!1):Mn(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)of(e,a),e=e.sibling;else Mn(e)}function uf(e){if(sa!==null&&sa.size!==0){var a=sa;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var t=e.memoizedProps,l=t.name;if(l!=null&&l!=="auto"){var o=a.get(l);if(o!==void 0){var u=kt(t.default,t.share);if(u!=="none"&&(Go(e,l,u,null,!1)?(u=e.stateNode,o.paired=u,u.paired=o,Eo(e,t.onShare)):nt(e.child,!1)),a.delete(l),a.size===0)break}}}uf(e)}e=e.sibling}}}function rf(e){if(e.tag===30){var a=e.memoizedProps,t=vt(a,e.stateNode),l=sa!==null?sa.get(t):void 0,o=kt(a.default,l!==void 0?a.share:a.exit);o!=="none"&&(Go(e,t,o,null,!1)?l!==void 0?(o=e.stateNode,l.paired=o,o.paired=l,sa.delete(t),Eo(e,a.onShare)):Eo(e,a.onExit):nt(e.child,!1)),sa!==null&&uf(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)rf(e),e=e.sibling;else sa!==null&&uf(e)}function nL(e){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,t=vt(a,e.stateNode);a=kt(a.default,a.update),e.flags&=-5,a!=="none"&&Go(e,t,a,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&nL(e);e=e.sibling}}function nf(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.stateNode;a.paired!==null&&(a.paired=null,nt(e.child,!1))}nf(e)}e=e.sibling}}function Dn(e){if(e.tag===30)e.stateNode.paired=null,nt(e.child,!1),nf(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Dn(e),e=e.sibling;else nf(e)}function iL(e){for(e=e.child;e!==null;)e.tag===30?nt(e.child,!1):(e.subtreeFlags&33554432)!==0&&iL(e),e=e.sibling}function hc(e,a,t,l,o,u,r){for(var n=!1;a!==null;){if(a.tag===5){var i=a.stateNode;if(u!==null&&Je<u.length){var s=u[Je],p=bf(i);(s.view||p.view)&&(n=!0);var g;if(g=(e.flags&4)===0)if(p.clip)g=!0;else{g=s.rect;var d=p.rect;g=g.y!==d.y||g.x!==d.x||g.height!==d.height||g.width!==d.width}g&&(e.flags|=4),p.abs?p=!s.abs:(s=s.rect,p=p.rect,p=s.height!==p.height||s.width!==p.width),p&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&VL(i,Je===0?t:t+"_"+Je,o),n&&(e.flags&4)!==0||(et===null&&(et=[]),et.push(i,Je===0?l:l+"_"+Je,a.memoizedProps)),Je++}else(a.tag!==22||a.memoizedState===null)&&(a.tag===30&&r?e.flags|=a.flags&32:hc(e,a.child,t,l,o,u,r)&&(n=!0));a=a.sibling}return n}function dL(e,a){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,l=e.stateNode,o=vt(t,l),u=kt(t.default,t.update);if(a){l=l.clones;var r=l===null?null:l.map(_y)}else r=e.memoizedState,e.memoizedState=null;l=e;var n=e.child;Je=0,o=hc(l,n,o,o,u,r,!1),(e.flags&4)!==0&&o&&(a||Eo(e,t.onUpdate))}else(e.subtreeFlags&33554432)!==0&&dL(e,a);e=e.sibling}}var Te=!1,Q=!1,Qa=!1,ss=!1,Rm=typeof WeakSet=="function"?WeakSet:Set,Ae=null,Wa=!1,Mu=!1,oi=!1,df=!1;function cy(e,a,t){if(e=e.containerInfo,yf=No,e=Zh(e),_f(e)){if("selectionStart"in e)var l={start:e.selectionStart,end:e.selectionEnd};else e:{l=(l=e.ownerDocument)&&l.defaultView||window;var o=l.getSelection&&l.getSelection();if(o&&o.rangeCount!==0){l=o.anchorNode;var u=o.anchorOffset,r=o.focusNode;o=o.focusOffset;try{l.nodeType,r.nodeType}catch{l=null;break e}var n=0,i=-1,s=-1,p=0,g=0,d=e,c=null;a:for(;;){for(var S;d!==l||u!==0&&d.nodeType!==3||(i=n+u),d!==r||o!==0&&d.nodeType!==3||(s=n+o),d.nodeType===3&&(n+=d.nodeValue.length),(S=d.firstChild)!==null;)c=d,d=S;for(;;){if(d===e)break a;if(c===l&&++p===u&&(i=n),c===r&&++g===o&&(s=n),(S=d.nextSibling)!==null)break;d=c,c=d.parentNode}d=S}l=i===-1||s===-1?null:{start:i,end:s}}else l=null}l=l||{start:0,end:0}}else l=null;for(vf={focusedElem:e,selectionRange:l},No=!1,t=(t&335544064)===t,Ae=a,a=t?9270:1024;Ae!==null;){if(e=Ae,t&&(l=e.deletions,l!==null))for(u=0;u<l.length;u++)t&&rf(l[u]);if(e.alternate===null&&(e.flags&2)!==0)t&&Bm(e),cn(t);else{if(e.tag===22){if(l=e.alternate,e.memoizedState!==null){l!==null&&l.memoizedState===null&&t&&rf(l),cn(t);continue}else if(l!==null&&l.memoizedState!==null){t&&Bm(e),cn(t);continue}}l=e.child,(e.subtreeFlags&a)!==0&&l!==null?(l.return=e,Ae=l):(t&&nL(e),cn(t))}}sa=null}function cn(e){for(;Ae!==null;){var a=Ae,t=e,l=a.alternate,o=a.flags;switch(a.tag){case 0:case 11:case 15:break;case 1:if((o&1024)!==0&&l!==null){t=void 0,o=l.memoizedProps,l=l.memoizedState;var u=a.stateNode;try{var r=Dl(a.type,o);t=u.getSnapshotBeforeUpdate(r,l),u.__reactInternalSnapshotBeforeUpdate=t}catch(n){$(a,a.return,n)}}break;case 3:if((o&1024)!==0){if(l=a.stateNode.containerInfo,t=l.nodeType,t===9)wf(l);else if(t===1)switch(l.nodeName){case"HEAD":case"HTML":case"BODY":wf(l);break;default:l.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:t&&l!==null&&(t=vt(l.memoizedProps,l.stateNode),o=a.memoizedProps,o=kt(o.default,o.update),o!=="none"&&Go(l,t,o,l.memoizedState=[],!0));break;default:if((o&1024)!==0)throw Error(C(163))}if(l=a.sibling,l!==null){l.return=a.return,Ae=l;break}Ae=a.return}}function sL(e,a,t){var l=t.flags;switch(t.tag){case 0:case 11:case 15:Ja(e,t),l&4&&pr(5,t);break;case 1:if(Ja(e,t),l&4)if(e=t.stateNode,a===null)try{e.componentDidMount()}catch(r){$(t,t.return,r)}else{var o=Dl(t.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(o,a,e.__reactInternalSnapshotBeforeUpdate)}catch(r){$(t,t.return,r)}}l&64&&tL(t),l&512&&$a(t,t.return);break;case 3:if(Ja(e,t),l&64&&(e=t.updateQueue,e!==null)){if(a=null,t.child!==null)switch(t.child.tag){case 27:case 5:a=t.child.stateNode;break;case 1:a=t.child.stateNode}try{cg(e,a)}catch(r){$(t,t.return,r)}}break;case 27:a===null&&l&4&&uL(t);case 26:case 5:Ja(e,t),a===null&&l&4&&tf(t),l&512&&$a(t,t.return);break;case 12:Ja(e,t);break;case 31:Ja(e,t),l&4&&mL(e,t);break;case 13:Ja(e,t),l&4&&hL(e,t),l&64&&(e=t.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(t=by.bind(null,t),lv(e,t))));break;case 22:if(l=t.memoizedState!==null||Te,!l){var u=a!==null&&a.memoizedState!==null||Q;a=Te,o=Q,Te=l,(Q=u)&&!o?(l=2,(t.subtreeFlags&8772)!==0&&(l|=1),za(e,t,l)):Ja(e,t),Te=a,Q=o}break;case 30:Ja(e,t),l&512&&$a(t,t.return);break;case 7:l&512&&$a(t,t.return);default:Ja(e,t)}}function sf(e,a){for(e=e.child;e!==null;)fL(e,a),e=e.sibling}function fL(e,a){switch(e.tag){case 5:case 26:try{var t=e.stateNode;if(a){var l=t.style;typeof l.setProperty=="function"?l.setProperty("display","none","important"):l.display="none"}else{var o=e.stateNode,u=e.memoizedProps.style,r=u!=null&&u.hasOwnProperty("display")?u.display:null;o.style.display=r==null||typeof r=="boolean"?"":(""+r).trim()}}catch(i){$(e,e.return,i)}ff(e,a);break;case 6:try{e.stateNode.nodeValue=a?"":e.memoizedProps,Y=!0}catch(i){$(e,e.return,i)}break;case 18:try{var n=e.stateNode;a?Km(n,!0):Km(e.stateNode,!1)}catch(i){$(e,e.return,i)}break;case 22:case 23:e.memoizedState===null&&sf(e,a);break;default:sf(e,a)}}function ff(e,a){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var t=e,l=a;switch(t.tag){case 4:fL(t,l);break e;case 22:t.memoizedState===null&&ff(t,l);break e;default:ff(t,l)}}e=e.sibling}}function cL(e){var a=e.alternate;a!==null&&(e.alternate=null,cL(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&mi(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var ce=null,Qe=!1;function Ra(e,a,t){for(t=t.child;t!==null;)pL(e,a,t),t=t.sibling}function pL(e,a,t){if(pa&&typeof pa.onCommitFiberUnmount=="function")try{pa.onCommitFiberUnmount(rr,t)}catch{}switch(t.tag){case 26:Q||De(t,a),Ra(e,a,t),t.memoizedState?t.memoizedState.count--:t.stateNode&&!Q&&(t=t.stateNode,t.parentNode.removeChild(t));break;case 27:Q||De(t,a),Hu(t);var l=ce,o=Qe;dl(t.type)&&(ce=t.stateNode,Qe=!1),Ra(e,a,t),ex(t.stateNode,t.type,t.memoizedProps),ce=l,Qe=o;break;case 5:Q||De(t,a),Hu(t);case 6:if(t.tag===6&&Hu(t),l=ce,o=Qe,ce=null,Ra(e,a,t),ce=l,Qe=o,ce!==null)if(Qe)try{(ce.nodeType===9?ce.body:ce.nodeName==="HTML"?ce.ownerDocument.body:ce).removeChild(t.stateNode),Y=!0}catch(u){$(t,a,u)}else try{ce.removeChild(t.stateNode),Y=!0}catch(u){$(t,a,u)}break;case 18:ce!==null&&(Qe?(e=ce,Zm(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,t.stateNode),Ho(e)):Zm(ce,t.stateNode));break;case 4:l=ce,o=Qe,ce=t.stateNode.containerInfo,Qe=!0,Ra(e,a,t),ce=l,Qe=o;break;case 0:case 11:case 14:case 15:rl(2,t,a),Q||rl(4,t,a),Ra(e,a,t);break;case 1:Q||(De(t,a),l=t.stateNode,typeof l.componentWillUnmount=="function"&&lL(t,a,l)),Ra(e,a,t);break;case 21:Ra(e,a,t);break;case 22:Q=(l=Q)||t.memoizedState!==null,Ra(e,a,t),Q=l;break;case 30:De(t,a),Ra(e,a,t);break;case 7:Q||De(t,a),Ra(e,a,t);break;default:Ra(e,a,t)}}function mL(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Ho(e)}catch(t){$(a,a.return,t)}}}function hL(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Ho(e)}catch(t){$(a,a.return,t)}}function py(e){switch(e.tag){case 31:case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new Rm),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new Rm),a;default:throw Error(C(435,e.tag))}}function pn(e,a){var t=py(e);a.forEach(function(l){if(!t.has(l)){t.add(l);var o=wy.bind(null,e,l);l.then(o,o)}})}function Ve(e,a,t){var l=a.deletions;if(l!==null)for(var o=0;o<l.length;o++){var u=l[o],r=e,n=a,i=n;e:for(;i!==null;){switch(i.tag){case 27:if(dl(i.type)){ce=i.stateNode,Qe=!1;break e}break;case 5:ce=i.stateNode,Qe=!1;break e;case 3:case 4:ce=i.stateNode.containerInfo,Qe=!0;break e}i=i.return}if(ce===null)throw Error(C(160));pL(r,n,u),ce=null,Qe=!1,r=u.alternate,r!==null&&(r.return=null),u.return=null}if(a.subtreeFlags&13886)for(a=a.child;a!==null;)gL(a,e,t),a=a.sibling}var Oa=null;function gL(e,a,t){var l=e.alternate,o=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(o&4&&(l=e.updateQueue,l=l!==null?l.events:null,l!==null))for(var u=0;u<l.length;u++){var r=l[u];r.ref.impl=r.nextImpl}Ve(a,e,t),Xe(e),o&4&&(rl(3,e,e.return),pr(3,e),rl(5,e,e.return));break;case 1:Ve(a,e,t),Xe(e),o&512&&(Q||l===null||De(l,l.return)),o&64&&Te&&(e=e.updateQueue,e!==null&&(a=e.callbacks,a!==null&&(t=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=t===null?a:t.concat(a))));break;case 26:if(u=Oa,Ve(a,e,t),Xe(e),o&512&&(Q||l===null||De(l,l.return)),o&4)if(o=l!==null?l.memoizedState:null,t=e.memoizedState,l===null)if(t===null)if(e.stateNode===null)if(Te)e.stateNode=GL(e.type,e.memoizedProps,a.containerInfo,e);else{e:{a=e.type,t=e.memoizedProps,o=u.ownerDocument||u;a:switch(a){case"title":l=o.getElementsByTagName("title")[0],(!l||l[dr]||l[Be]||l.namespaceURI==="http://www.w3.org/2000/svg"||l.hasAttribute("itemprop"))&&(l=o.createElement(a),o.head.insertBefore(l,o.querySelector("head > title"))),Oe(l,a,t),l[Be]=e,ke(l),a=l;break e;case"link":if(u=lh("link","href",o).get(a+(t.href||""))){for(r=0;r<u.length;r++)if(l=u[r],l.getAttribute("href")===(t.href==null||t.href===""?null:t.href)&&l.getAttribute("rel")===(t.rel==null?null:t.rel)&&l.getAttribute("title")===(t.title==null?null:t.title)&&l.getAttribute("crossorigin")===(t.crossOrigin==null?null:t.crossOrigin)){u.splice(r,1);break a}}l=o.createElement(a),Oe(l,a,t),o.head.appendChild(l);break;case"meta":if(u=lh("meta","content",o).get(a+(t.content||""))){for(r=0;r<u.length;r++)if(l=u[r],l.getAttribute("content")===(t.content==null?null:""+t.content)&&l.getAttribute("name")===(t.name==null?null:t.name)&&l.getAttribute("property")===(t.property==null?null:t.property)&&l.getAttribute("http-equiv")===(t.httpEquiv==null?null:t.httpEquiv)&&l.getAttribute("charset")===(t.charSet==null?null:t.charSet)){u.splice(r,1);break a}}l=o.createElement(a),Oe(l,a,t),o.head.appendChild(l);break;default:throw Error(C(468,a))}l[Be]=e,ke(l),a=l}e.stateNode=a}else Te||kf(u,e.type,e.stateNode);else e.stateNode=th(u,t,e.memoizedProps);else o!==t?(o===null?(a=l.stateNode,a===null||Q||a.parentNode.removeChild(a)):o.count--,t===null?Te||kf(u,e.type,e.stateNode):th(u,t,e.memoizedProps)):t===null&&e.stateNode!==null&&is(e,e.memoizedProps,l.memoizedProps);break;case 27:Ve(a,e,t),Xe(e),o&512&&(Q||l===null||De(l,l.return)),l!==null&&o&4&&is(e,e.memoizedProps,l.memoizedProps);break;case 5:if(u=Qa,Qa=!1,Ve(a,e,t),Qa=u,Xe(e),o&512&&(Q||l===null||De(l,l.return)),e.flags&32){a=e.stateNode;try{Mo(a,""),Y=!0}catch(p){$(e,e.return,p)}}o&4&&e.stateNode!=null&&(a=e.memoizedProps,is(e,a,l!==null?l.memoizedProps:a)),o&1024&&(ss=!0);break;case 6:if(Ve(a,e,t),Xe(e),o&4){if(e.stateNode===null)throw Error(C(162));a=e.memoizedProps,t=e.stateNode;try{t.nodeValue=a,Y=!0}catch(p){$(e,e.return,p)}}break;case 3:if(Y=!1,zn=null,u=Oa,Oa=ar(a.containerInfo),Ve(a,e,t),Oa=u,Xe(e),o&4&&l!==null&&l.memoizedState.isDehydrated)try{Ho(a.containerInfo)}catch(p){$(e,e.return,p)}ss&&(ss=!1,LL(e)),Y=!1;break;case 4:o=Qa,Qa=Te,l=Hp(),u=Oa,Oa=ar(e.stateNode.containerInfo),Ve(a,e,t),Xe(e),Oa=u,Y&&Mu&&(oi=!0),Y=l,Qa=o;break;case 12:Ve(a,e,t),Xe(e);break;case 31:Ve(a,e,t),Xe(e),o&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,pn(e,a)));break;case 13:Ve(a,e,t),Xe(e),e.child.flags&8192&&e.memoizedState!==null!=(l!==null&&l.memoizedState!==null)&&(Ai=ca()),o&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,pn(e,a)));break;case 22:u=e.memoizedState!==null,r=l!==null&&l.memoizedState!==null;var n=Te,i=Q,s=Qa;Te=n||u,Qa=s||u,Q=i||r,Ve(a,e,t),Q=i,Qa=s,Te=n,Xe(e),o&8192&&(a=e.stateNode,a._visibility=u?a._visibility&-2:a._visibility|1,!u||l===null||r||Te||Q||(a=r||Q,t=Te,l=Q,Te=u||Te,Q=a,Ut(e,2),Te=t,Q=l),!u&&Qa||sf(e,u)),o&4&&(a=e.updateQueue,a!==null&&(t=a.retryQueue,t!==null&&(a.retryQueue=null,pn(e,t))));break;case 19:Ve(a,e,t),Xe(e),o&4&&(a=e.updateQueue,a!==null&&(e.updateQueue=null,pn(e,a)));break;case 30:o&512&&(Q||l===null||De(l,l.return)),o=Hp(),u=Mu,r=(t&335544064)===t,n=e.memoizedProps,Mu=r&&kt(n.default,n.update)!=="none",Ve(a,e,t),Xe(e),r&&l!==null&&Y&&(e.flags|=4),Mu=u,Y=o;break;case 21:break;case 7:o&512&&(Q||l===null||De(l,l.return)),l&&l.stateNode!==null&&(l.stateNode._fragmentFiber=e);default:Ve(a,e,t),Xe(e)}}function Xe(e){var a=e.flags;if(a&2){try{for(var t,l=e.return;l!==null;){if(oL(l)){t=l;break}l=l.return}l=null;for(var o=e.return;o!==null;){if(mc(o)){var u=o.stateNode;l===null?l=[u]:l.push(u)}if(pc(o))break;o=o.return}var r=l;if(t==null)throw Error(C(160));switch(t.tag){case 27:var n=t.stateNode,i=ds(e);ti(e,i,n,r);break;case 5:var s=t.stateNode;t.flags&32&&(Mo(s,""),t.flags&=-33);var p=ds(e);ti(e,p,s,r);break;case 3:case 4:var g=t.stateNode.containerInfo,d=ds(e);lf(e,d,g,r);break;default:throw Error(C(161))}}catch(c){$(e,e.return,c)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function LL(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;LL(a),a.tag===5&&a.flags&1024&&(a=a.stateNode,No=!0,a.reset(),No=!1),e=e.sibling}}function eo(e,a){if(a.subtreeFlags&9270)for(a=a.child;a!==null;)xL(a,e),a=a.sibling;else dL(a,!1)}function xL(e,a){var t=e.alternate;if(t===null)of(e,!1);else switch(e.tag){case 3:if(df=Wa=!1,Em(),eo(a,e),!Wa&&!oi){if(e=et,e!==null)for(var l=0;l<e.length;l+=3){t=e[l];var o=e[l+1];XL(t,e[l+2]),t=t.ownerDocument.documentElement,t!==null&&t.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+o+")"})}e=a.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),df=!0}et=null;break;case 5:eo(a,e);break;case 4:l=Wa,Wa=!1,eo(a,e),Wa&&(oi=!0),Wa=l;break;case 22:e.memoizedState===null&&(t.memoizedState!==null?of(e,!1):eo(a,e));break;case 30:l=Wa,o=Em(),Wa=!1,eo(a,e),Wa&&(e.flags|=4);var u=e.memoizedProps,r=e.stateNode;a=vt(u,r),r=vt(t.memoizedProps,r);var n=kt(u.default,u.update);n==="none"?a=!1:(u=t.memoizedState,t.memoizedState=null,t=e.child,Je=0,a=hc(e,t,a,r,n,u,!0),Je!==(u===null?0:u.length)&&(e.flags|=32)),(e.flags&4)!==0&&a?(Eo(e,e.memoizedProps.onUpdate),et=o):o!==null&&(o.push.apply(o,et),et=o),Wa=(e.flags&32)!==0?!0:l;break;default:eo(a,e)}}function Ja(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)sL(e,a.alternate,a),a=a.sibling}function Ut(e,a){for(e=e.child;e!==null;){var t=e,l=a;switch(t.tag){case 0:case 11:case 14:case 15:rl(4,t,t.return),Ut(t,l);break;case 1:De(t,t.return);var o=t.stateNode;typeof o.componentWillUnmount=="function"&&lL(t,t.return,o),Ut(t,l);break;case 27:(l&2)!==0&&ex(t.stateNode,t.type,t.memoizedProps);case 5:De(t,t.return),t.tag!==5&&t.tag!==27||Hu(t),Ut(t,l);break;case 6:Hu(t);break;case 26:De(t,t.return),o=t.stateNode,t.memoizedState!==null||o===null||Q||o.parentNode.removeChild(o),Ut(t,l);break;case 22:t.memoizedState===null&&Ut(t,l);break;case 30:De(t,t.return),Ut(t,l);break;case 7:De(t,t.return);default:Ut(t,l)}e=e.sibling}}function za(e,a,t){for(t=(a.subtreeFlags&8772)!==0?t:t&-2,a=a.child;a!==null;){var l=a.alternate,o=e,u=a,r=u.flags,n=(t&1)!==0;switch(u.tag){case 0:case 11:case 15:za(o,u,t),pr(4,u);break;case 1:if(za(o,u,t),l=u,o=l.stateNode,typeof o.componentDidMount=="function")try{o.componentDidMount()}catch(p){$(l,l.return,p)}if(l=u,o=l.updateQueue,o!==null){var i=l.stateNode;try{var s=o.shared.hiddenCallbacks;if(s!==null)for(o.shared.hiddenCallbacks=null,o=0;o<s.length;o++)fg(s[o],i)}catch(p){$(l,l.return,p)}}n&&r&64&&tL(u),$a(u,u.return);break;case 27:(t&2)!==0&&uL(u);case 5:u.tag!==5&&u.tag!==27||Dm(u),za(o,u,t),n&&l===null&&r&4&&tf(u),$a(u,u.return);break;case 6:Dm(u);break;case 26:i=u.stateNode,u.memoizedState!==null||i===null||Te||kf(ar(i.ownerDocument),u.type,i),za(o,u,t),n&&l===null&&r&4&&tf(u),$a(u,u.return);break;case 12:za(o,u,t);break;case 31:za(o,u,t),n&&r&4&&mL(o,u);break;case 13:za(o,u,t),n&&r&4&&hL(o,u);break;case 22:u.memoizedState===null&&za(o,u,t),$a(u,u.return);break;case 30:za(o,u,t),$a(u,u.return);break;case 7:$a(u,u.return);default:za(o,u,t)}a=a.sibling}}function gc(e,a){var t=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(t=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==t&&(e!=null&&e.refCount++,t!=null&&fr(t))}function Lc(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&fr(e))}function ya(e,a,t,l){var o=(t&335544064)===t;if(a.subtreeFlags&(o?10262:10256))for(a=a.child;a!==null;)SL(e,a,t,l),a=a.sibling;else o&&iL(a)}function SL(e,a,t,l){var o=(t&335544064)===t;o&&a.alternate===null&&a.return!==null&&a.return.alternate!==null&&Dn(a);var u=a.flags;switch(a.tag){case 0:case 11:case 15:ya(e,a,t,l),u&2048&&pr(9,a);break;case 1:ya(e,a,t,l);break;case 3:ya(e,a,t,l),o&&df&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),u&2048&&(u=null,a.alternate!==null&&(u=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==u&&(a.refCount++,u!=null&&fr(u)));break;case 12:if(u&2048){ya(e,a,t,l),u=a.stateNode;try{var r=a.memoizedProps,n=r.id,i=r.onPostCommit;typeof i=="function"&&i(n,a.alternate===null?"mount":"update",u.passiveEffectDuration,-0)}catch(s){$(a,a.return,s)}}else ya(e,a,t,l);break;case 31:ya(e,a,t,l);break;case 13:ya(e,a,t,l);break;case 23:break;case 22:r=a.stateNode,n=a.alternate,a.memoizedState!==null?(o&&n!==null&&n.memoizedState===null&&Dn(n),r._visibility&2?ya(e,a,t,l):Pu(e,a)):(o&&n!==null&&n.memoizedState!==null&&Dn(a),r._visibility&2?ya(e,a,t,l):(r._visibility|=2,to(e,a,t,l,(a.subtreeFlags&10256)!==0||!1))),u&2048&&gc(n,a);break;case 24:ya(e,a,t,l),u&2048&&Lc(a.alternate,a);break;case 30:o&&(u=a.alternate,u!==null&&(nt(u.child,!0),nt(a.child,!0))),ya(e,a,t,l);break;default:ya(e,a,t,l)}}function to(e,a,t,l,o){for(o=o&&((a.subtreeFlags&10256)!==0||!1),a=a.child;a!==null;){var u=e,r=a,n=t,i=l,s=r.flags;switch(r.tag){case 0:case 11:case 15:to(u,r,n,i,o),pr(8,r);break;case 23:break;case 22:var p=r.stateNode;r.memoizedState!==null?p._visibility&2?to(u,r,n,i,o):Pu(u,r):(p._visibility|=2,to(u,r,n,i,o)),o&&s&2048&&gc(r.alternate,r);break;case 24:to(u,r,n,i,o),o&&s&2048&&Lc(r.alternate,r);break;default:to(u,r,n,i,o)}a=a.sibling}}function Pu(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var t=e,l=a,o=l.flags;switch(l.tag){case 22:Pu(t,l),o&2048&&gc(l.alternate,l);break;case 24:Pu(t,l),o&2048&&Lc(l.alternate,l);break;default:Pu(t,l)}a=a.sibling}}var gl=8192;function pl(e,a,t){if(e.subtreeFlags&gl)for(e=e.child;e!==null;)CL(e,a,t),e=e.sibling}function CL(e,a,t){switch(e.tag){case 26:pl(e,a,t),e.flags&gl&&(e.memoizedState!==null?Lv(t,Oa,e.memoizedState,e.memoizedProps):(e=e.stateNode,(a&335544128)===a&&uh(t,e)));break;case 5:pl(e,a,t),e.flags&gl&&(e=e.stateNode,(a&335544128)===a&&uh(t,e));break;case 3:case 4:var l=Oa;Oa=ar(e.stateNode.containerInfo),pl(e,a,t),Oa=l;break;case 22:e.memoizedState===null&&(l=e.alternate,l!==null&&l.memoizedState!==null?(l=gl,gl=16777216,pl(e,a,t),gl=l):pl(e,a,t));break;case 30:if((e.flags&gl)!==0&&(l=e.memoizedProps.name,l!=null&&l!=="auto")){var o=e.stateNode;o.paired=null,sa===null&&(sa=new Map),sa.set(l,o)}pl(e,a,t);break;default:pl(e,a,t)}}function yL(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function vu(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var l=a[t];Ae=l,IL(l,e)}yL(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)vL(e),e=e.sibling}function vL(e){switch(e.tag){case 0:case 11:case 15:vu(e),e.flags&2048&&rl(9,e,e.return);break;case 3:vu(e);break;case 12:vu(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,Bn(e)):vu(e);break;default:vu(e)}}function Bn(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var t=0;t<a.length;t++){var l=a[t];Ae=l,IL(l,e)}yL(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:rl(8,a,a.return),Bn(a);break;case 22:t=a.stateNode,t._visibility&2&&(t._visibility&=-3,Bn(a));break;default:Bn(a)}e=e.sibling}}function IL(e,a){for(;Ae!==null;){var t=Ae;switch(t.tag){case 0:case 11:case 15:rl(8,t,a);break;case 23:case 22:if(t.memoizedState!==null&&t.memoizedState.cachePool!==null){var l=t.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:fr(t.memoizedState.cache)}if(l=t.child,l!==null)l.return=t,Ae=l;else e:for(t=e;Ae!==null;){l=Ae;var o=l.sibling,u=l.return;if(cL(l),l===t){Ae=null;break e}if(o!==null){o.return=u,Ae=o;break e}Ae=u}}}var my={getCacheForType:function(e){var a=Ee(ye),t=a.data.get(e);return t===void 0&&(t=e(),a.data.set(e,t)),t},cacheSignal:function(){return Ee(ye).controller.signal}},hy=typeof WeakMap=="function"?WeakMap:Map,Z=0,ae=null,G=null,V=0,W=0,na=null,Vt=!1,Vo=!1,xc=!1,Tt=0,ge=0,nl=0,Il=0,ui=0,fa=0,Bo=0,_u=null,We=null,cf=!1,Ai=0,bL=0,ri=1/0,ni=null,$t=null,pe=0,Ua=null,Bl=null,rt=0,pf=0,mf=null,wL=null,bo=null,wo=null,To=null,Fu=0,En=null;function ha(){return(Z&2)!==0&&V!==0?V&-V:U.T!==null?Cc():Mh()}function TL(){if(fa===0)if((V&536870912)===0||_){var e=$r;$r<<=1,($r&3932160)===0&&($r=262144),fa=e}else fa=536870912;return e=qe.current,e!==null&&(e.flags|=32),fa}function Eo(e,a){if(a!=null){var t=e.stateNode,l=t.ref;l===null&&(l=t.ref=jL(vt(e.memoizedProps,t))),wo===null&&(wo=[]),wo.push(a.bind(null,l))}}function ea(e,a,t){(e===ae&&(W===2||W===9)||e.cancelPendingCommit!==null)&&(Ro(e,0),Xt(e,V,fa,!1)),ir(e,t),((Z&2)===0||e!==ae)&&(e===ae&&((Z&2)===0&&(Il|=t),ge===4&&Xt(e,V,fa,!1)),dt(e))}function AL(e,a,t){if((Z&6)!==0)throw Error(C(327));var l=!t&&(a&127)===0&&(a&e.expiredLanes)===0||nr(e,a),o=l?xy(e,a):fs(e,a,!0),u=l;do{if(o===0){Vo&&!l&&Xt(e,a,0,!1);break}else{if(t=e.current.alternate,u&&!gy(t)){o=fs(e,a,!1),u=!1;continue}if(o===2){if(u=a,e.errorRecoveryDisabledLanes&u)var r=0;else r=e.pendingLanes&-536870913,r=r!==0?r:r&536870912?536870912:0;if(r!==0){a=r;e:{var n=e;o=_u;var i=n.current.memoizedState.isDehydrated;if(i&&(Ro(n,r).flags|=256),r=fs(n,r,!1),r!==2&&r!==6){if(xc&&!i){n.errorRecoveryDisabledLanes|=u,Il|=u,o=4;break e}u=We,We=o,u!==null&&(We===null?We=u:We.push.apply(We,u))}o=r}if(u=!1,o!==2)continue}}if(o===1){Ro(e,0),Xt(e,a,0,!0);break}e:{switch(l=e,u=o,u){case 0:case 1:throw Error(C(345));case 4:if((a&4194048)!==a&&(a&62914560)!==a)break;case 6:Xt(l,a,fa,!Vt);break e;case 2:We=null;break;case 3:case 5:break;default:throw Error(C(329))}if((a&62914560)===a&&(o=Ai+300-ca(),10<o)){if(Xt(l,a,fa,!Vt),pi(l,0,!0)!==0)break e;rt=a,l.timeoutHandle=vc(zm.bind(null,l,t,We,ni,cf,a,fa,Il,Bo,Vt,u,"Throttled",-0,0),o);break e}zm(l,t,We,ni,cf,a,fa,Il,Bo,Vt,u,null,-0,0)}}break}while(!0);dt(e)}function zm(e,a,t,l,o,u,r,n,i,s,p,g,d,c){e.timeoutHandle=-1;var S=a.subtreeFlags,b=(u&335544064)===u;if(g=null,(b||S&8192||(S&16785408)===16785408)&&(g={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:tt},sa=null,CL(a,u,g),b&&(S=g,b=e.containerInfo,b=(b.nodeType===9?b:b.ownerDocument).__reactViewTransition,b!=null&&(S.count++,S.waitingForViewTransition=!0,S=tr.bind(S),b.finished.then(S,S))),S=(u&62914560)===u?Ai-ca():(u&4194048)===u?bL-ca():0,S=xv(g,S),S!==null)){rt=u,e.cancelPendingCommit=S(qm.bind(null,e,a,u,t,l,o,r,n,i,s,p,g,null,d,c)),Xt(e,u,r,!s);return}qm(e,a,u,t,l,o,r,n,i,s,p,g)}function gy(e){for(var a=e;;){var t=a.tag;if((t===0||t===11||t===15)&&a.flags&16384&&(t=a.updateQueue,t!==null&&(t=t.stores,t!==null)))for(var l=0;l<t.length;l++){var o=t[l],u=o.getSnapshot;o=o.value;try{if(!ga(u(),o))return!1}catch{return!1}}if(t=a.child,a.subtreeFlags&16384&&t!==null)t.return=a,a=t;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function Xt(e,a,t,l){a=bh(e,a),a&=~ui,a&=~Il,e.suspendedLanes|=a,e.pingedLanes&=~a,l&&(e.warmLanes|=a),l=e.expirationTimes;for(var o=a;0<o;){var u=31-ma(o),r=1<<u;l[u]=-1,o&=~r}t!==0&&Th(e,t,a)}function ki(){return(Z&6)===0?(mr(0,!1),!1):!0}function Sc(){if(G!==null){if(W===0)var e=G.return;else e=G,xt=ql=null,tc(e),yo=null,Ku=0,e=G;for(;e!==null;)aL(e.alternate,e),e=e.return;G=null}}function Ro(e,a){var t=e.timeoutHandle;return t!==-1&&(e.timeoutHandle=-1,Ny(t)),t=e.cancelPendingCommit,t!==null&&(e.cancelPendingCommit=null,t()),rt=0,Sc(),ae=e,G=t=St(e.current,null),V=a,W=0,na=null,Vt=!1,Vo=nr(e,a),xc=!1,Bo=fa=ui=Il=nl=ge=0,We=_u=null,cf=!1,Tt=bh(e,a),xi(),t}function kL(e,a){P=null,U.H=$n,a===Fo||a===yi?(a=nm(),W=3):a===Zf?(a=nm(),W=4):W=a===sc?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,na=a,G===null&&(ge=1,ei(e,Ta(a,e.current)))}function ML(){var e=qe.current;return e===null?!0:(V&4194048)===V?_e===null:(V&62914560)===V||(V&536870912)!==0?e===_e:!1}function DL(){var e=U.H;return U.H=$n,e===null?$n:e}function BL(){var e=U.A;return U.A=my,e}function ii(){ge=4,Vt||(V&4194048)!==V&&qe.current!==null||(Vo=!0),(nl&134217727)===0&&(Il&134217727)===0||ae===null||Xt(ae,V,fa,!1)}function fs(e,a,t){var l=Z;Z|=2;var o=DL(),u=BL();(ae!==e||V!==a)&&(ni=null,Ro(e,a)),a=!1;var r=ge;e:do try{if(W!==0&&G!==null){var n=G,i=na;switch(W){case 8:Sc(),r=6;break e;case 3:case 2:case 9:case 6:qe.current===null&&(a=!0);var s=W;if(W=0,na=null,go(e,n,i,s),t&&Vo){r=0;break e}break;default:s=W,W=0,na=null,go(e,n,i,s)}}Ly(),r=ge;break}catch(p){kL(e,p)}while(!0);return a&&e.shellSuspendCounter++,xt=ql=null,Z=l,U.H=o,U.A=u,G===null&&(ae=null,V=0,xi()),r}function Ly(){for(;G!==null;)EL(G)}function xy(e,a){var t=Z;Z|=2;var l=DL(),o=BL();ae!==e||V!==a?(ni=null,ri=ca()+500,Ro(e,a)):Vo=nr(e,a);e:do try{if(W!==0&&G!==null){a=G;var u=na;a:switch(W){case 1:W=0,na=null,go(e,a,u,1);break;case 2:case 9:if(rm(u)){W=0,na=null,Om(a);break}a=function(){W!==2&&W!==9||ae!==e||(W=7),dt(e)},u.then(a,a);break e;case 3:W=7;break e;case 4:W=5;break e;case 7:rm(u)?(W=0,na=null,Om(a)):(W=0,na=null,go(e,a,u,7));break;case 5:var r=null;switch(G.tag){case 26:r=G.memoizedState;case 5:case 27:var n=G;if(r?lx(r):n.stateNode.complete){W=0,na=null;var i=n.sibling;if(i!==null)G=i;else{var s=n.return;s!==null?(G=s,Mi(s)):G=null}break a}}W=0,na=null,go(e,a,u,5);break;case 6:W=0,na=null,go(e,a,u,6);break;case 8:Sc(),ge=6;break e;default:throw Error(C(462))}}Sy();break}catch(p){kL(e,p)}while(!0);return xt=ql=null,U.H=l,U.A=o,Z=t,G!==null?0:(ae=null,V=0,xi(),ge)}function Sy(){for(;G!==null&&!qS();)EL(G)}function EL(e){var a=eL(e.alternate,e,Tt);e.memoizedProps=e.pendingProps,a===null?Mi(e):G=a}function Om(e){var a=e,t=a.alternate;switch(a.tag){case 15:case 0:a=Im(t,a,a.pendingProps,a.type,void 0,V);break;case 11:a=Im(t,a,a.pendingProps,a.type.render,a.ref,V);break;case 5:tc(a);var l=a;l===Me&&(_?(Yn(l),l.tag===5&&l.stateNode!=null&&(re=l.stateNode)):(Yn(l),_=!0));default:aL(t,a),a=G=tg(a,Tt),a=eL(t,a,Tt)}e.memoizedProps=e.pendingProps,a===null?Mi(e):G=a}function go(e,a,t,l){xt=ql=null,tc(a),yo=null,Ku=0;var o=a.return;try{if(ry(e,o,a,t,V)){ge=1,ei(e,Ta(t,e.current)),G=null;return}}catch(u){if(o!==null)throw G=o,u;ge=1,ei(e,Ta(t,e.current)),G=null;return}a.flags&32768?(_||l===1?e=!0:Vo||(V&536870912)!==0?e=!1:(Vt=e=!0,(l===2||l===9||l===3||l===6)&&(l=qe.current,l!==null&&l.tag===13&&(l.flags|=16384))),RL(a,e)):Mi(a)}function Mi(e){var a=e;do{if((a.flags&32768)!==0){RL(a,Vt);return}e=a.return;var t=sy(a.alternate,a,Tt);if(t!==null){G=t;return}if(a=a.sibling,a!==null){G=a;return}G=a=e}while(a!==null);ge===0&&(ge=5)}function RL(e,a){do{var t=fy(e.alternate,e);if(t!==null){t.flags&=32767,G=t;return}if(t=e.return,t!==null&&(t.flags|=32768,t.subtreeFlags=0,t.deletions=null),!a&&(e=e.sibling,e!==null)){G=e;return}G=e=t}while(e!==null);ge=6,G=null}function qm(e,a,t,l,o,u,r,n,i,s,p,g){e.cancelPendingCommit=null;do Di();while(pe!==0);if((Z&6)!==0)throw Error(C(327));if(a!==null){if(a===e.current)throw Error(C(177));e===ae&&(G=ae=null,V=0),Bl=a,Ua=e,rt=t,mf=o,wL=l,Cy(e,a,t,r,n,i,g)}}function Cy(e,a,t,l,o,u,r){var n=a.lanes|a.childLanes;if(pf=n,n|=Ff,YS(e,t,n,l,o,u),wo=null,(t&335544064)===t?(To=ZC(e),l=10262):(To=null,l=10256),(a.subtreeFlags&l)!==0||(a.flags&l)!==0?(e.callbackNode=null,e.callbackPriority=0,Ty(_n,function(){return xf(),null})):(e.callbackNode=null,e.callbackPriority=0),li=!1,l=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||l){l=U.T,U.T=null,o=K.p,K.p=2,u=Z,Z|=4;try{cy(e,a,t)}finally{Z=u,K.p=o,U.T=l}}pe=1,li?bo=Vy(r,e.containerInfo,To,hf,gf,vy,Lf,xf,yy,null,null):(hf(),gf(),Lf())}function yy(e){if(pe!==0){var a=Ua.onRecoverableError;a(e,{componentStack:null})}}function vy(){pe===3&&(pe=0,xL(Bl,Ua),pe=4)}function hf(){if(pe===1){pe=0;var e=Ua,a=Bl,t=rt,l=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||l){l=U.T,U.T=null;var o=K.p;K.p=2;var u=Z;Z|=4;try{Mu=oi=!1,gL(a,e,t),t=vf;var r=Zh(e.containerInfo),n=t.focusedElem,i=t.selectionRange;if(r!==n&&n&&n.ownerDocument&&jh(n.ownerDocument.documentElement,n)){if(i!==null&&_f(n)){var s=i.start,p=i.end;if(p===void 0&&(p=s),"selectionStart"in n)n.selectionStart=s,n.selectionEnd=Math.min(p,n.value.length);else{var g=n.ownerDocument||document,d=g&&g.defaultView||window;if(d.getSelection){var c=d.getSelection(),S=n.textContent.length,b=Math.min(i.start,S),B=i.end===void 0?b:Math.min(i.end,S);!c.extend&&b>B&&(r=B,B=b,b=r);var m=Jp(n,b),f=Jp(n,B);if(m&&f&&(c.rangeCount!==1||c.anchorNode!==m.node||c.anchorOffset!==m.offset||c.focusNode!==f.node||c.focusOffset!==f.offset)){var h=g.createRange();h.setStart(m.node,m.offset),c.removeAllRanges(),b>B?(c.addRange(h),c.extend(f.node,f.offset)):(h.setEnd(f.node,f.offset),c.addRange(h))}}}}for(g=[],c=n;c=c.parentNode;)c.nodeType===1&&g.push({element:c,left:c.scrollLeft,top:c.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<g.length;n++){var L=g[n];L.element.scrollLeft=L.left,L.element.scrollTop=L.top}}No=!!yf,vf=yf=null}finally{Z=u,K.p=o,U.T=l}}e.current=a,pe=2}}function gf(){if(pe===2){pe=0;var e=Ua,a=Bl,t=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||t){t=U.T,U.T=null;var l=K.p;K.p=2;var o=Z;Z|=4;try{sL(e,a.alternate,a)}finally{Z=o,K.p=l,U.T=t}}pe=3}}function Lf(){if(pe===4||pe===3){pe=0;var e=bo;bo=null,US();var a=Ua,t=Bl,l=rt,o=wL,u=(l&335544064)===l?10262:10256;if((t.subtreeFlags&u)!==0||(t.flags&u)!==0?pe=5:(pe=0,Bl=Ua=null,zL(a,a.pendingLanes)),u=a.pendingLanes,u===0&&($t=null),Of(l),t=t.stateNode,pa&&typeof pa.onCommitFiberRoot=="function")try{pa.onCommitFiberRoot(rr,t,void 0,(t.current.flags&128)===128)}catch{}if(o!==null){t=U.T,u=K.p,K.p=2,U.T=null;try{for(var r=a.onRecoverableError,n=0;n<o.length;n++){var i=o[n];r(i.value,{componentStack:i.stack})}}finally{U.T=t,K.p=u}}if(o=wo,r=To,To=null,o!==null&&(wo=null,r===null&&(r=[]),e!==null))for(i=0;i<o.length;i++)t=(0,o[i])(r),t!==void 0&&e.finished.finally(t);(rt&3)!==0&&Di(),dt(a),u=a.pendingLanes,(l&261930)!==0&&(u&42)!==0?a===En?Fu++:(Fu=0,En=a):(Fu=0,En=null),mr(0,!1)}}function zL(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,fr(a)))}function Di(){return bo!==null&&(bo.skipTransition(),bo=null),hf(),gf(),Lf(),xf()}function xf(){if(pe!==5)return!1;var e=Ua,a=pf;pf=0;var t=Of(rt),l=U.T,o=K.p;try{K.p=32>t?32:t,U.T=null,t=mf,mf=null;var u=Ua,r=rt;if(pe=0,Bl=Ua=null,rt=0,(Z&6)!==0)throw Error(C(331));var n=Z;if(Z|=4,vL(u.current),SL(u,u.current,r,t),Z=n,mr(0,!1),pa&&typeof pa.onPostCommitFiberRoot=="function")try{pa.onPostCommitFiberRoot(rr,u)}catch{}return!0}finally{K.p=o,U.T=l,zL(e,a)}}function Um(e,a,t){a=Ta(t,a),a=Qs(e.stateNode,a,2),e=Qt(e,a,2),e!==null&&(ir(e,2),dt(e))}function $(e,a,t){if(e.tag===3)Um(e,e,t);else for(;a!==null;){if(a.tag===3){Um(a,e,t);break}else if(a.tag===1){var l=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&($t===null||!$t.has(l))){e=Ta(t,e),t=Kg(2),l=Qt(a,t,2),l!==null&&(Qg(t,l,a,e),ir(l,2),dt(l));break}}a=a.return}}function cs(e,a,t){var l=e.pingCache;if(l===null){l=e.pingCache=new hy;var o=new Set;l.set(a,o)}else o=l.get(a),o===void 0&&(o=new Set,l.set(a,o));o.has(t)||(xc=!0,o.add(t),e=Iy.bind(null,e,a,t),a.then(e,e))}function Iy(e,a,t){var l=e.pingCache;l!==null&&l.delete(a),e.pingedLanes|=e.suspendedLanes&t,e.warmLanes&=~t,ae===e&&(V&t)===t&&((ge===4||ge===3&&(V&62914560)===V&&300>ca()-Ai)&&(Z&2)===0?Ro(e,0):ui|=t,Bo===V&&(Bo=0)),dt(e)}function OL(e,a){a===0&&(a=wh()),e=Ol(e,a),e!==null&&(ir(e,a),dt(e))}function by(e){var a=e.memoizedState,t=0;a!==null&&(t=a.retryLane),OL(e,t)}function wy(e,a){var t=0;switch(e.tag){case 31:case 13:var l=e.stateNode,o=e.memoizedState;o!==null&&(t=o.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(C(314))}l!==null&&l.delete(a),OL(e,t)}function Ty(e,a){return Rf(e,a)}var zo=null,lo=null,Sf=!1,di=!1,ps=!1,Yt=0;function dt(e){e!==lo&&e.next===null&&(lo===null?zo=lo=e:lo=lo.next=e),di=!0,Sf||(Sf=!0,ky())}function mr(e,a){if(!ps&&di){ps=!0;do for(var t=!1,l=zo;l!==null;){if(!a)if(e!==0){var o=l.pendingLanes;if(o===0)var u=0;else{var r=l.suspendedLanes,n=l.pingedLanes;u=(1<<31-ma(42|e)+1)-1,u&=o&~(r&~n),u=u&201326741?u&201326741|1:u?u|2:0}u!==0&&(t=!0,Nm(l,u))}else u=V,u=pi(l,l===ae?u:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(u&3)===0||nr(l,u)||(t=!0,Nm(l,u));l=l.next}while(t);ps=!1}}function Ay(){qL()}function qL(){di=Sf=!1;var e=0;Yt!==0&&Uy()&&(e=Yt);for(var a=ca(),t=null,l=zo;l!==null;){var o=l.next,u=UL(l,a);u===0?(l.next=null,t===null?zo=o:t.next=o,o===null&&(lo=t)):(t=l,(e!==0||(u&3)!==0)&&(di=!0)),l=o}pe!==0&&pe!==5||mr(e,!1),Yt!==0&&(Yt=0)}function UL(e,a){for(var t=e.suspendedLanes,l=e.pingedLanes,o=e.expirationTimes,u=e.pendingLanes&-62914561;0<u;){var r=31-ma(u),n=1<<r,i=o[r];i===-1?((n&t)===0||(n&l)!==0)&&(o[r]=XS(n,a)):i<=a&&(e.expiredLanes|=n),u&=~n}if(a=ae,t=V,t=pi(e,e===a?t:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,t===0||e===a&&(W===2||W===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Xd(l),e.callbackNode=null,e.callbackPriority=0;if((t&3)===0||nr(e,t)){if(a=t&-t,a===e.callbackPriority)return a;switch(l!==null&&Xd(l),Of(t)){case 2:case 8:t=vh;break;case 32:t=_n;break;case 268435456:t=Ih;break;default:t=_n}return l=NL.bind(null,e),t=Rf(t,l),e.callbackPriority=a,e.callbackNode=t,a}return l!==null&&l!==null&&Xd(l),e.callbackPriority=2,e.callbackNode=null,2}function NL(e,a){if(pe!==0&&pe!==5)return e.callbackNode=null,e.callbackPriority=0,null;var t=e.callbackNode;if(Di()&&e.callbackNode!==t)return null;var l=V;return l=pi(e,e===ae?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(AL(e,l,a),UL(e,ca()),e.callbackNode!=null&&e.callbackNode===t?NL.bind(null,e):null)}function Nm(e,a){if(Di())return null;AL(e,a,!0)}function ky(){Hy(function(){(Z&6)!==0?Rf(yh,Ay):qL()})}function Cc(){if(Yt===0){var e=Al;e===0&&(e=Jr,Jr<<=1,(Jr&261888)===0&&(Jr=256)),Yt=e}return Yt}function Hm(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Cn(e)}function My(e,a,t,l,o){if(a==="submit"&&t&&t.stateNode===o){var u=Hm((o[ta]||null).action),r=l.submitter;r&&(a=(a=r[ta]||null)?Hm(a.formAction):r.getAttribute("formAction"),a!==null&&(u=a,r=null));var n=new hi("action","action",null,l,o);e.push({event:n,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Yt!==0){var i=new FormData(o,r);Zs(t,{pending:!0,data:i,method:o.method,action:u},null,i)}}else typeof u=="function"&&(n.preventDefault(),i=new FormData(o,r),Zs(t,{pending:!0,data:i,method:o.method,action:u},u,i))},currentTarget:o}]})}}for(mn=0;mn<Us.length;mn++)hn=Us[mn],Pm=hn.toLowerCase(),_m=hn[0].toUpperCase()+hn.slice(1),Na(Pm,"on"+_m);var hn,Pm,_m,mn;Na(Qh,"onAnimationEnd");Na(Wh,"onAnimationIteration");Na(Jh,"onAnimationStart");Na("dblclick","onDoubleClick");Na("focusin","onFocus");Na("focusout","onBlur");Na(PC,"onTransitionRun");Na(_C,"onTransitionStart");Na(FC,"onTransitionCancel");Na($h,"onTransitionEnd");ko("onMouseEnter",["mouseout","mouseover"]);ko("onMouseLeave",["mouseout","mouseover"]);ko("onPointerEnter",["pointerout","pointerover"]);ko("onPointerLeave",["pointerout","pointerover"]);Rl("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Rl("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Rl("onBeforeInput",["compositionend","keypress","textInput","paste"]);Rl("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Rl("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Rl("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Ju="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Dy=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Ju));function HL(e,a){a=(a&4)!==0;for(var t=0;t<e.length;t++){var l=e[t],o=l.event;l=l.listeners;e:{var u=void 0;if(a)for(var r=l.length-1;0<=r;r--){var n=l[r],i=n.instance,s=n.currentTarget;if(n=n.listener,i!==u&&o.isPropagationStopped())break e;u=n,o.currentTarget=s;try{u(o)}catch(p){Gn(p)}o.currentTarget=null,u=i}else for(r=0;r<l.length;r++){if(n=l[r],i=n.instance,s=n.currentTarget,n=n.listener,i!==u&&o.isPropagationStopped())break e;u=n,o.currentTarget=s;try{u(o)}catch(p){Gn(p)}o.currentTarget=null,u=i}}}}function F(e,a){var t=a[Op];t===void 0&&(t=a[Op]=new Set);var l=e+"__bubble";t.has(l)||(PL(a,e,2,!1),t.add(l))}function ms(e,a,t){var l=0;a&&(l|=4),PL(t,e,l,a)}var gn="_reactListening"+Math.random().toString(36).slice(2);function yc(e){if(!e[gn]){e[gn]=!0,Bh.forEach(function(t){t!=="selectionchange"&&(Dy.has(t)||ms(t,!1,e),ms(t,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[gn]||(a[gn]=!0,ms("selectionchange",!1,a))}}function PL(e,a,t,l){switch(sx(a)){case 2:var o=vv;break;case 8:o=Iv;break;default:o=kc}t=o.bind(null,a,t,e),o=void 0,!Rs||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(o=!0),l?o!==void 0?e.addEventListener(a,t,{capture:!0,passive:o}):e.addEventListener(a,t,!0):o!==void 0?e.addEventListener(a,t,{passive:o}):e.addEventListener(a,t,!1)}function hs(e,a,t,l,o){var u=l;if((a&1)===0&&(a&2)===0&&l!==null)e:for(;;){if(l===null)return;var r=l.tag;if(r===3||r===4){var n=l.stateNode.containerInfo;if(n===o)break;if(r===4)for(r=l.return;r!==null;){var i=r.tag;if((i===3||i===4)&&r.stateNode.containerInfo===o)return;r=r.return}for(;n!==null;){if(r=Ll(n),r===null)return;if(i=r.tag,i===5||i===6||i===26||i===27){l=u=r;continue e}n=n.parentNode}}l=l.return}Hh(function(){var s=u,p=Uf(t),g=[];e:{var d=eg.get(e);if(d!==void 0){var c=hi,S=e;switch(e){case"keypress":if(vn(t)===0)break e;case"keydown":case"keyup":c=gC;break;case"focusin":S="focus",c=Wd;break;case"focusout":S="blur",c=Wd;break;case"beforeblur":case"afterblur":c=Wd;break;case"click":if(t.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":c=Gp;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":c=oC;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":c=yC;break;case Qh:case Wh:case Jh:c=nC;break;case $h:c=IC;break;case"scroll":case"scrollend":c=tC;break;case"wheel":c=wC;break;case"copy":case"cut":case"paste":c=dC;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":c=Xp;break;case"submit":c=SC;break;case"toggle":case"beforetoggle":c=AC}var b=(a&4)!==0,B=!b&&(e==="scroll"||e==="scrollend"),m=b?d!==null?d+"Capture":null:d;b=[];for(var f=s,h;f!==null;){var L=f;if(h=L.stateNode,L=L.tag,L!==5&&L!==26&&L!==27||h===null||m===null||(L=Vu(f,m),L!=null&&b.push($u(f,L,h))),B)break;f=f.return}0<b.length&&(d=new c(d,S,null,t,p),g.push({event:d,listeners:b}))}}if((a&7)===0){e:{if(c=e==="mouseover"||e==="pointerover",d=e==="mouseout"||e==="pointerout",c&&t!==Es&&(S=t.relatedTarget||t.fromElement)&&(Ll(S)||S[Po]))break e;(d||c)&&(S=p.window===p?p:(c=p.ownerDocument)?c.defaultView||c.parentWindow:window,d?(c=t.relatedTarget||t.toElement,d=s,c=c?Ll(c):null,c!==null&&(B=ur(c),b=c.tag,c!==B||b!==5&&b!==27&&b!==6)&&(c=null)):(d=null,c=s),d!==c&&(b=Gp,L="onMouseLeave",m="onMouseEnter",f="mouse",(e==="pointerout"||e==="pointerover")&&(b=Xp,L="onPointerLeave",m="onPointerEnter",f="pointer"),B=d==null?S:Au(d),h=c==null?S:Au(c),S=new b(L,f+"leave",d,t,p),S.target=B,S.relatedTarget=h,L=null,Ll(p)===s&&(b=new b(m,f+"enter",c,t,p),b.target=h,b.relatedTarget=B,L=b),B=L,b=d&&c?Cs(d,c,By):null,d!==null&&Fm(g,S,d,b,!1),c!==null&&B!==null&&Fm(g,B,c,b,!0)))}e:{if(d=s?Au(s):window,c=d.nodeName&&d.nodeName.toLowerCase(),c==="select"||c==="input"&&d.type==="file")var v=Kp;else if(Zp(d))if(Xh)v=UC;else{v=OC;var z=zC}else c=d.nodeName,!c||c.toLowerCase()!=="input"||d.type!=="checkbox"&&d.type!=="radio"?s&&qf(s.elementType)&&(v=Kp):v=qC;if(v&&(v=v(e,s))){Vh(g,v,t,p);break e}z&&z(e,d,s)}switch(z=s?Au(s):window,e){case"focusin":(Zp(z)||z.contentEditable==="true")&&(so=z,Os=s,Eu=null);break;case"focusout":Eu=Os=so=null;break;case"mousedown":qs=!0;break;case"contextmenu":case"mouseup":case"dragend":qs=!1,$p(g,t,p);break;case"selectionchange":if(HC)break;case"keydown":case"keyup":$p(g,t,p)}var M;if(Pf)e:{switch(e){case"compositionstart":var E="onCompositionStart";break e;case"compositionend":E="onCompositionEnd";break e;case"compositionupdate":E="onCompositionUpdate";break e}E=void 0}else io?Fh(e,t)&&(E="onCompositionEnd"):e==="keydown"&&t.keyCode===229&&(E="onCompositionStart");E&&(_h&&t.locale!=="ko"&&(io||E!=="onCompositionStart"?E==="onCompositionEnd"&&io&&(M=Ph()):(Ft=p,Nf="value"in Ft?Ft.value:Ft.textContent,io=!0)),z=si(s,E),0<z.length&&(E=new Vp(E,e,null,t,p),g.push({event:E,listeners:z}),M?E.data=M:(M=Gh(t),M!==null&&(E.data=M)))),(M=MC?DC(e,t):BC(e,t))&&(E=si(s,"onBeforeInput"),0<E.length&&(z=new Vp("onBeforeInput","beforeinput",null,t,p),g.push({event:z,listeners:E}),z.data=M)),My(g,e,s,t,p)}HL(g,a)})}function $u(e,a,t){return{instance:e,listener:a,currentTarget:t}}function si(e,a){for(var t=a+"Capture",l=[];e!==null;){var o=e,u=o.stateNode;if(o=o.tag,o!==5&&o!==26&&o!==27||u===null||(o=Vu(e,t),o!=null&&l.unshift($u(e,o,u)),o=Vu(e,a),o!=null&&l.push($u(e,o,u))),e.tag===3)return l;e=e.return}return[]}function By(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Fm(e,a,t,l,o){for(var u=a._reactName,r=[];t!==null&&t!==l;){var n=t,i=n.alternate,s=n.stateNode;if(n=n.tag,i!==null&&i===l)break;n!==5&&n!==26&&n!==27||s===null||(i=s,o?(s=Vu(t,u),s!=null&&r.unshift($u(t,s,i))):o||(s=Vu(t,u),s!=null&&r.push($u(t,s,i)))),t=t.return}r.length!==0&&e.push({event:a,listeners:r})}var Ey=/\r\n?/g,Ry=/\u0000|\uFFFD/g;function Gm(e){return(typeof e=="string"?e:""+e).replace(Ey,`
`).replace(Ry,"")}function _L(e,a){return a=Gm(a),Gm(e)===a}function J(e,a,t,l,o,u){switch(t){case"children":if(typeof l=="string")a==="body"||a==="textarea"&&l===""||Mo(e,l);else if(typeof l=="number"||typeof l=="bigint")a!=="body"&&Mo(e,""+l);else return;break;case"className":an(e,"class",l);break;case"tabIndex":an(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":an(e,t,l);break;case"style":Nh(e,l,u);return;case"data":if(a!=="object"){an(e,"data",l);break}case"src":case"href":if(l===""&&(a!=="a"||t!=="href")){e.removeAttribute(t);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(t);break}l=Cn(l),e.setAttribute(t,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(t,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof u=="function"&&(t==="formAction"?(a!=="input"&&J(e,a,"name",o.name,o,null),J(e,a,"formEncType",o.formEncType,o,null),J(e,a,"formMethod",o.formMethod,o,null),J(e,a,"formTarget",o.formTarget,o,null)):(J(e,a,"encType",o.encType,o,null),J(e,a,"method",o.method,o,null),J(e,a,"target",o.target,o,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(t);break}l=Cn(l),e.setAttribute(t,l);break;case"onClick":l!=null&&(e.onclick=tt);return;case"onScroll":l!=null&&F("scroll",e);return;case"onScrollEnd":l!=null&&F("scrollend",e);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(C(61));if(t=l.__html,t!=null){if(o.children!=null)throw Error(C(60));u?.__html!==t&&(e.innerHTML=t)}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}t=Cn(l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",t);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,l):e.removeAttribute(t);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,""):e.removeAttribute(t);break;case"capture":case"download":l===!0?e.setAttribute(t,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(t,l):e.removeAttribute(t);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(t,l):e.removeAttribute(t);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(t):e.setAttribute(t,l);break;case"popover":F("beforetoggle",e),F("toggle",e),Sn(e,"popover",l);break;case"xlinkActuate":ht(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":ht(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":ht(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":ht(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":ht(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":ht(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":ht(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":ht(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":ht(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Sn(e,"is",l);break;case"innerText":case"textContent":return;default:if(!(2<t.length)||t[0]!=="o"&&t[0]!=="O"||t[1]!=="n"&&t[1]!=="N")t=eC.get(t)||t,Sn(e,t,l);else return}Y=!0}function Cf(e,a,t,l,o,u){switch(t){case"style":Nh(e,l,u);return;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(C(61));if(t=l.__html,t!=null){if(o.children!=null)throw Error(C(60));u?.__html!==t&&(e.innerHTML=t)}}break;case"children":if(typeof l=="string")Mo(e,l);else if(typeof l=="number"||typeof l=="bigint")Mo(e,""+l);else return;break;case"onScroll":l!=null&&F("scroll",e);return;case"onScrollEnd":l!=null&&F("scrollend",e);return;case"onClick":l!=null&&(e.onclick=tt);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Eh.hasOwnProperty(t))e:{if(t[0]==="o"&&t[1]==="n"&&(o=t.endsWith("Capture"),u=t.slice(2,o?t.length-7:void 0),a=e[ta]||null,a=a!=null?a[t]:null,typeof a=="function"&&e.removeEventListener(u,a,o),typeof l=="function")){typeof a!="function"&&a!==null&&(t in e?e[t]=null:e.hasAttribute(t)&&e.removeAttribute(t)),e.addEventListener(u,l,o);break e}Y=!0,t in e?e[t]=l:l===!0?e.setAttribute(t,""):Sn(e,t,l)}return}Y=!0}function Oe(e,a,t){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":F("error",e),F("load",e);var l=!1,o=!1,u;for(u in t)if(t.hasOwnProperty(u)){var r=t[u];if(r!=null)switch(u){case"src":l=!0;break;case"srcSet":o=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(C(137,a));default:J(e,a,u,r,t,null)}}o&&J(e,a,"srcSet",t.srcSet,t,null),l&&J(e,a,"src",t.src,t,null);return;case"input":F("invalid",e);var n=u=r=o=null,i=null,s=null;for(l in t)if(t.hasOwnProperty(l)){var p=t[l];if(p!=null)switch(l){case"name":o=p;break;case"type":r=p;break;case"checked":i=p;break;case"defaultChecked":s=p;break;case"value":u=p;break;case"defaultValue":n=p;break;case"children":case"dangerouslySetInnerHTML":if(p!=null)throw Error(C(137,a));break;default:J(e,a,l,p,t,null)}}Oh(e,u,n,i,s,r,o,!1);return;case"select":F("invalid",e),l=r=u=null;for(o in t)if(t.hasOwnProperty(o)&&(n=t[o],n!=null))switch(o){case"value":u=n;break;case"defaultValue":r=n;break;case"multiple":l=n;default:J(e,a,o,n,t,null)}a=u,t=r,e.multiple=!!l,a!=null?xo(e,!!l,a,!1):t!=null&&xo(e,!!l,t,!0);return;case"textarea":F("invalid",e),u=o=l=null;for(r in t)if(t.hasOwnProperty(r)&&(n=t[r],n!=null))switch(r){case"value":l=n;break;case"defaultValue":o=n;break;case"children":u=n;break;case"dangerouslySetInnerHTML":if(n!=null)throw Error(C(91));break;default:J(e,a,r,n,t,null)}Uh(e,l,o,u);return;case"option":for(i in t)t.hasOwnProperty(i)&&(l=t[i],l!=null)&&(i==="selected"?e.selected=l&&typeof l!="function"&&typeof l!="symbol":J(e,a,i,l,t,null));return;case"dialog":F("beforetoggle",e),F("toggle",e),F("cancel",e),F("close",e);break;case"iframe":case"object":F("load",e);break;case"video":case"audio":for(l=0;l<Ju.length;l++)F(Ju[l],e);break;case"image":F("error",e),F("load",e);break;case"details":F("toggle",e);break;case"embed":case"source":case"link":F("error",e),F("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(s in t)if(t.hasOwnProperty(s)&&(l=t[s],l!=null))switch(s){case"children":case"dangerouslySetInnerHTML":throw Error(C(137,a));default:J(e,a,s,l,t,null)}return;default:if(qf(a)){for(p in t)t.hasOwnProperty(p)&&(l=t[p],l!==void 0&&Cf(e,a,p,l,t,void 0));return}}for(n in t)t.hasOwnProperty(n)&&(l=t[n],l!=null&&J(e,a,n,l,t,null))}var zy={};function Oy(e,a,t,l){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var o=null,u=null,r=null,n=null,i=null,s=null,p=null;for(c in t){var g=t[c];if(t.hasOwnProperty(c)&&g!=null)switch(c){case"checked":break;case"value":break;case"defaultValue":i=g;default:l.hasOwnProperty(c)||J(e,a,c,null,l,g)}}for(var d in l){var c=l[d];if(g=t[d],l.hasOwnProperty(d)&&(c!=null||g!=null))switch(d){case"type":c!==g&&(Y=!0),u=c;break;case"name":c!==g&&(Y=!0),o=c;break;case"checked":c!==g&&(Y=!0),s=c;break;case"defaultChecked":c!==g&&(Y=!0),p=c;break;case"value":c!==g&&(Y=!0),r=c;break;case"defaultValue":c!==g&&(Y=!0),n=c;break;case"children":case"dangerouslySetInnerHTML":if(c!=null)throw Error(C(137,a));break;default:c!==g&&J(e,a,d,c,l,g)}}Bs(e,r,n,i,s,p,u,o);return;case"select":c=r=n=d=null;for(u in t)if(i=t[u],t.hasOwnProperty(u)&&i!=null)switch(u){case"value":break;case"multiple":c=i;default:l.hasOwnProperty(u)||J(e,a,u,null,l,i)}for(o in l)if(u=l[o],i=t[o],l.hasOwnProperty(o)&&(u!=null||i!=null))switch(o){case"value":u!==i&&(Y=!0),d=u;break;case"defaultValue":u!==i&&(Y=!0),n=u;break;case"multiple":u!==i&&(Y=!0),r=u;default:u!==i&&J(e,a,o,u,l,i)}a=n,t=r,l=c,d!=null?xo(e,!!t,d,!1):!!l!=!!t&&(a!=null?xo(e,!!t,a,!0):xo(e,!!t,t?[]:"",!1));return;case"textarea":c=d=null;for(n in t)if(o=t[n],t.hasOwnProperty(n)&&o!=null&&!l.hasOwnProperty(n))switch(n){case"value":break;case"children":break;default:J(e,a,n,null,l,o)}for(r in l)if(o=l[r],u=t[r],l.hasOwnProperty(r)&&(o!=null||u!=null))switch(r){case"value":o!==u&&(Y=!0),d=o;break;case"defaultValue":o!==u&&(Y=!0),c=o;break;case"children":break;case"dangerouslySetInnerHTML":if(o!=null)throw Error(C(91));break;default:o!==u&&J(e,a,r,o,l,u)}qh(e,d,c);return;case"option":for(var S in t)d=t[S],t.hasOwnProperty(S)&&d!=null&&!l.hasOwnProperty(S)&&(S==="selected"?e.selected=!1:J(e,a,S,null,l,d));for(i in l)d=l[i],c=t[i],l.hasOwnProperty(i)&&d!==c&&(d!=null||c!=null)&&(i==="selected"?(d!==c&&(Y=!0),e.selected=d&&typeof d!="function"&&typeof d!="symbol"):J(e,a,i,d,l,c));return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var b in t)d=t[b],t.hasOwnProperty(b)&&d!=null&&!l.hasOwnProperty(b)&&J(e,a,b,null,l,d);for(s in l)if(d=l[s],c=t[s],l.hasOwnProperty(s)&&d!==c&&(d!=null||c!=null))switch(s){case"children":case"dangerouslySetInnerHTML":if(d!=null)throw Error(C(137,a));break;default:J(e,a,s,d,l,c)}return;default:if(qf(a)){for(var B in t)d=t[B],t.hasOwnProperty(B)&&d!==void 0&&!l.hasOwnProperty(B)&&Cf(e,a,B,void 0,l,d);for(p in l)d=l[p],c=t[p],!l.hasOwnProperty(p)||d===c||d===void 0&&c===void 0||Cf(e,a,p,d,l,c);return}}for(var m in t)d=t[m],t.hasOwnProperty(m)&&d!=null&&!l.hasOwnProperty(m)&&J(e,a,m,null,l,d);for(g in l)d=l[g],c=t[g],!l.hasOwnProperty(g)||d===c||d==null&&c==null||J(e,a,g,d,l,c)}function Vm(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function qy(){if(typeof performance.getEntriesByType=="function"){for(var e=0,a=0,t=performance.getEntriesByType("resource"),l=0;l<t.length;l++){var o=t[l],u=o.transferSize,r=o.initiatorType,n=o.duration;if(u&&n&&Vm(r)){for(r=0,n=o.responseEnd,l+=1;l<t.length;l++){var i=t[l],s=i.startTime;if(s>n)break;var p=i.transferSize,g=i.initiatorType;p&&Vm(g)&&(i=i.responseEnd,r+=p*(i<n?1:(n-s)/(i-s)))}if(--l,a+=8*(u+r)/(o.duration/1e3),e++,10<e)break}}if(0<e)return a/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var yf=null,vf=null;function er(e){return e.nodeType===9?e:e.ownerDocument}function Xm(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function FL(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function GL(e,a,t,l){return t=er(t).createElement(e),t[Be]=l,t[ta]=a,Oe(t,e,a),ke(t),t}function If(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var gs=null;function Uy(){var e=window.event;return e&&e.type==="popstate"?e===gs?!1:(gs=e,!0):(gs=null,!1)}var vc=typeof setTimeout=="function"?setTimeout:void 0,Ny=typeof clearTimeout=="function"?clearTimeout:void 0,Ym=typeof Promise=="function"?Promise:void 0,jm=typeof requestAnimationFrame=="function"?requestAnimationFrame:vc,Hy=typeof queueMicrotask=="function"?queueMicrotask:typeof Ym<"u"?function(e){return Ym.resolve(null).then(e).catch(Py)}:vc;function Py(e){setTimeout(function(){throw e})}function dl(e){return e==="head"}function Zm(e,a){var t=a,l=0;do{var o=t.nextSibling;if(e.removeChild(t),o&&o.nodeType===8)if(t=o.data,t==="/$"||t==="/&"){if(l===0){e.removeChild(o),Ho(a);return}l--}else if(t==="$"||t==="$?"||t==="$~"||t==="$!"||t==="&")l++;else if(t==="html")xs(e.ownerDocument.documentElement);else if(t==="head"){t=e.ownerDocument.head,xs(t);for(var u=t.firstChild;u;){var r=u.nextSibling,n=u.nodeName;u[dr]||n==="SCRIPT"||n==="STYLE"||n==="LINK"&&u.rel.toLowerCase()==="stylesheet"||t.removeChild(u),u=r}}else t==="body"&&xs(e.ownerDocument.body);t=o}while(t);Ho(a)}function Km(e,a){var t=e;e=0;do{var l=t.nextSibling;if(t.nodeType===1?a?(t._stashedDisplay=t.style.display,t.style.display="none"):(t.style.display=t._stashedDisplay||"",t.getAttribute("style")===""&&t.removeAttribute("style")):t.nodeType===3&&(a?(t._stashedText=t.nodeValue,t.nodeValue=""):t.nodeValue=t._stashedText||""),l&&l.nodeType===8)if(t=l.data,t==="/$"){if(e===0)break;e--}else t!=="$"&&t!=="$?"&&t!=="$~"&&t!=="$!"||e++;t=l}while(t)}function VL(e,a,t){if(a=CSS.escape(a)!==a?"r-"+btoa(a).replace(/=/g,""):a,e.style.viewTransitionName=a,t!=null&&(e.style.viewTransitionClass=t),t=getComputedStyle(e),t.display==="inline"){if(a=e.getClientRects(),a.length===1)var l=1;else for(var o=l=0;o<a.length;o++){var u=a[o];0<u.width&&0<u.height&&l++}l===1&&(e=e.style,e.display=a.length===1?"inline-block":"block",e.marginTop="-"+t.paddingTop,e.marginBottom="-"+t.paddingBottom)}}function XL(e,a){e=e.style,a=a.style;var t=a!=null?a.hasOwnProperty("viewTransitionName")?a.viewTransitionName:a.hasOwnProperty("view-transition-name")?a["view-transition-name"]:null:null;e.viewTransitionName=t==null||typeof t=="boolean"?"":(""+t).trim(),t=a!=null?a.hasOwnProperty("viewTransitionClass")?a.viewTransitionClass:a.hasOwnProperty("view-transition-class")?a["view-transition-class"]:null:null,e.viewTransitionClass=t==null||typeof t=="boolean"?"":(""+t).trim(),e.display==="inline-block"&&(a==null?e.display=e.margin="":(t=a.display,e.display=t==null||typeof t=="boolean"?"":t,t=a.margin,t!=null?e.margin=t:(t=a.hasOwnProperty("marginTop")?a.marginTop:a["margin-top"],e.marginTop=t==null||typeof t=="boolean"?"":t,a=a.hasOwnProperty("marginBottom")?a.marginBottom:a["margin-bottom"],e.marginBottom=a==null||typeof a=="boolean"?"":a)))}function YL(e,a,t){return t=t.ownerDocument.defaultView,{rect:e,abs:a.position==="absolute"||a.position==="fixed",clip:a.clipPath!=="none"||a.overflow!=="visible"||a.filter!=="none"||a.mask!=="none"||a.mask!=="none"||a.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=t.innerHeight&&e.left<=t.innerWidth}}function bf(e){var a=e.getBoundingClientRect(),t=getComputedStyle(e);return YL(a,t,e)}function _y(e){var a=e.getBoundingClientRect();a=new DOMRect(a.x+2e4,a.y+2e4,a.width,a.height);var t=getComputedStyle(e);return YL(a,t,e)}function Fy(e){return e.documentElement.clientHeight}function Gy(e){this.addEventListener("load",e),this.addEventListener("error",e)}function Vy(e,a,t,l,o,u,r,n,i){var s=a.nodeType===9?a:a.ownerDocument;try{var p=s.startViewTransition({update:function(){var d=s.defaultView,c=d.navigation&&d.navigation.transition,S=s.fonts.status;l();var b=[];if(S==="loaded"&&(Fy(s),s.fonts.status==="loading"&&b.push(s.fonts.ready)),S=b.length,e!==null)for(var B=e.suspenseyImages,m=0,f=0;f<B.length;f++){var h=B[f];if(!h.complete){var L=h.getBoundingClientRect();if(0<L.bottom&&0<L.right&&L.top<d.innerHeight&&L.left<d.innerWidth){if(m+=ox(h),m>On){b.length=S;break}h=new Promise(Gy.bind(h)),b.push(h)}}}if(0<b.length)return d=Promise.race([Promise.all(b),new Promise(function(v){return setTimeout(v,500)})]).then(o,o),(c?Promise.allSettled([c.finished,d]):d).then(u,u);if(o(),c)return c.finished.then(u,u);u()},types:t});s.__reactViewTransition=p;var g=[];return p.ready.then(function(){for(var d=s.documentElement.getAnimations({subtree:!0}),c=0;c<d.length;c++){var S=d[c],b=S.effect,B=b.pseudoElement;if(B!=null&&B.startsWith("::view-transition")){g.push(S),S=b.getKeyframes();for(var m=B=void 0,f=!0,h=0;h<S.length;h++){var L=S[h],v=L.width;if(B===void 0)B=v;else if(B!==v){f=!1;break}if(v=L.height,m===void 0)m=v;else if(m!==v){f=!1;break}delete L.width,delete L.height,L.transform==="none"&&delete L.transform}f&&B!==void 0&&m!==void 0&&(b.setKeyframes(S),f=getComputedStyle(b.target,b.pseudoElement),f.width!==B||f.height!==m)&&(f=S[0],f.width=B,f.height=m,f=S[S.length-1],f.width=B,f.height=m,b.setKeyframes(S))}}r()},function(d){s.__reactViewTransition===p&&(s.__reactViewTransition=null);try{typeof d=="object"&&d!==null&&d.name==="InvalidStateError"&&(d.message==="View transition was skipped because document visibility state is hidden."||d.message==="Skipping view transition because document visibility state has become hidden."||d.message==="Skipping view transition because viewport size changed."||d.message==="Transition was aborted because of invalid state")&&(d=null),d!==null&&i(d)}finally{l(),o(),r()}}),p.finished.finally(function(){for(var d=0;d<g.length;d++)g[d].cancel();s.__reactViewTransition===p&&(s.__reactViewTransition=null),n()}),p}catch{return l(),o(),r(),null}}function xl(e,a){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+a+")"}xl.prototype.animate=function(e,a){return a=typeof a=="number"?{duration:a}:te({},a),a.pseudoElement=this._selector,this._scope.animate(e,a)};xl.prototype.getAnimations=function(){for(var e=this._scope,a=this._selector,t=e.getAnimations({subtree:!0}),l=[],o=0;o<t.length;o++){var u=t[o].effect;u!==null&&u.target===e&&u.pseudoElement===a&&l.push(t[o])}return l};xl.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function jL(e){return{name:e,group:new xl("group",e),imagePair:new xl("image-pair",e),old:new xl("old",e),new:new xl("new",e)}}function La(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}La.prototype.addEventListener=function(e,a,t){var l=null,o=null;if(!(t!=null&&typeof t!="boolean"&&(l=t.signal||null,l!==null&&l.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var u=this._eventListeners;if(ZL(u,e,a,t)===-1){var r=this,n=a;t!=null&&typeof t!="boolean"&&t.once===!0&&(n=function(i){r.removeEventListener(e,a,t),typeof a=="function"?a.call(this,i):a.handleEvent(i)}),l!==null&&(o=r.removeEventListener.bind(r,e,a,t),l.addEventListener("abort",o,{once:!0}),o=l.removeEventListener.bind(l,"abort",o)),l=Oo(t),u.push({type:e,listener:a,optionsOrUseCapture:t,attachedListener:n,cleanup:o}),aa(this._fragmentFiber.child,!1,Xy,e,n,l)}this._eventListeners=u}};function Xy(e,a,t,l){return be(e).addEventListener(a,t,l),!1}La.prototype.removeEventListener=function(e,a,t){var l=this._eventListeners;if(l!==null&&(a=ZL(l,e,a,t),a!==-1)){var o=l[a];t=o.attachedListener;var u=o.cleanup;o=Oo(o.optionsOrUseCapture),aa(this._fragmentFiber.child,!1,Yy,e,t,o),l.splice(a,1),u!==null&&u()}};function Yy(e,a,t,l){return be(e).removeEventListener(a,t,l),!1}function Oo(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function Qm(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function ZL(e,a,t,l){if(e.length===0)return-1;l=Qm(l);for(var o=0;o<e.length;o++){var u=e[o];if(u.type===a&&u.listener===t&&Qm(u.optionsOrUseCapture)===l)return o}return-1}La.prototype.dispatchEvent=function(e){var a=El(this._fragmentFiber);if(a===null)return!0;a=be(a);var t=this._eventListeners;if(t!==null&&0<t.length||!e.bubbles){var l=a.nodeType===9?a.createComment(""):document.createTextNode("");if(t)for(var o=0;o<t.length;o++){var u=t[o];l.addEventListener(u.type,u.attachedListener,Oo(u.optionsOrUseCapture))}if(a.appendChild(l),e=l.dispatchEvent(e),t)for(o=0;o<t.length;o++)u=t[o],l.removeEventListener(u.type,u.attachedListener,Oo(u.optionsOrUseCapture));return a.removeChild(l),e}return a.dispatchEvent(e)};La.prototype.focus=function(e){aa(this._fragmentFiber.child,!0,KL,e,void 0,void 0)};function KL(e,a){return e.tag===6?!1:(e=be(e),ov(e,a))}La.prototype.focusLast=function(e){var a=[];aa(this._fragmentFiber.child,!0,Ic,a,void 0,void 0);for(var t=a.length-1;0<=t&&!KL(a[t],e);t--);};function Ic(e,a){return a.push(e),!1}La.prototype.blur=function(){var e=El(this._fragmentFiber);e!==null&&(e=be(e),e=er(e).activeElement,e!==null&&aa(this._fragmentFiber.child,!1,jy,e,void 0,void 0))};function jy(e,a){return e.tag===6?!1:(e=be(e),e===a||e.contains(a)?(a.blur(),!0):!1)}La.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),aa(this._fragmentFiber.child,!1,Zy,e,void 0,void 0)};function Zy(e,a){return e.tag===6||(e=be(e),a.observe(e)),!1}La.prototype.unobserveUsing=function(e){var a=this._observers;if(a!==null&&a.has(e)){a.delete(e),aa(this._fragmentFiber.child,!1,Ky,e,void 0,void 0);for(var t=a=0;t<qa.length;t++){var l=qa[t];l.fragmentInstance===this&&l.observer===e?e.unobserve(l.instance):qa[a++]=l}qa.length=a}};function Ky(e,a){return e.tag===6||(e=be(e),a.unobserve(e)),!1}var qa=[],Ls=!1;function Qy(e,a,t){qa.push({fragmentInstance:e,observer:a,instance:t}),Ls||(Ls=!0,uv(function(){Ls=!1;var l=qa;qa=[];for(var o=0;o<l.length;o++){var u=l[o];u.observer.unobserve(u.instance)}}))}La.prototype.getClientRects=function(){var e=[];return aa(this._fragmentFiber.child,!1,Wy,e,void 0,void 0),e};function Wy(e,a){if(e.tag===6){e=e.stateNode;var t=e.ownerDocument.createRange();t.selectNodeContents(e),a.push.apply(a,t.getClientRects())}else e=be(e),a.push.apply(a,e.getClientRects());return!1}La.prototype.getRootNode=function(e){var a=El(this._fragmentFiber);return a===null?this:be(a).getRootNode(e)};La.prototype.compareDocumentPosition=function(e){var a=El(this._fragmentFiber);if(a===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var t=[];aa(this._fragmentFiber.child,!1,Ic,t,void 0,void 0);var l=be(a);if(t.length===0){if(t=l,Mp(this._fragmentFiber)){e:{for(a=this._fragmentFiber.return;a!==null;){if(a.tag===4){a=a.stateNode.containerInfo;break e}if(a.tag===3||a.tag===5||a.tag===27)break;a=a.return}a=null}a!=null&&(t=a)}a=this._fragmentFiber;var o=l=t.compareDocumentPosition(e);return t===e?o=Node.DOCUMENT_POSITION_CONTAINS:l&Node.DOCUMENT_POSITION_CONTAINED_BY&&(t=Lh(a)[1],t===null?o=Node.DOCUMENT_POSITION_PRECEDING:(e=be(t).compareDocumentPosition(e),o=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),o|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}a=be(t[0]),o=be(t[t.length-1]);var u=Mp(this._fragmentFiber)?a.parentElement:l;if(u==null)return Node.DOCUMENT_POSITION_DISCONNECTED;l=u.compareDocumentPosition(a)&Node.DOCUMENT_POSITION_CONTAINED_BY,u=u.compareDocumentPosition(o)&Node.DOCUMENT_POSITION_CONTAINED_BY;var r=a.compareDocumentPosition(e),n=o.compareDocumentPosition(e),i=r&Node.DOCUMENT_POSITION_CONTAINED_BY||n&Node.DOCUMENT_POSITION_CONTAINED_BY;return n=l&&u&&r&Node.DOCUMENT_POSITION_FOLLOWING&&n&Node.DOCUMENT_POSITION_PRECEDING,a=l&&a===e||u&&o===e||i||n?Node.DOCUMENT_POSITION_CONTAINED_BY:!l&&a===e||!u&&o===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:r,a&Node.DOCUMENT_POSITION_DISCONNECTED||a&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Jy(a,this._fragmentFiber,t[0],t[t.length-1],e)?a:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Jy(e,a,t,l,o){var u=Ll(o);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(t=!!u)e:{for(;u!==null;){if(u.tag===7&&(u===a||u.alternate===a)){t=!0;break e}u=u.return}t=!1}return t}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(u===null)return u=o.ownerDocument,o===u||o===u.documentElement||o===u.body;e:{for(u=a,a=El(a);u!==null;){if(!(u.tag!==5&&u.tag!==3&&u.tag!==27||u!==a&&u.alternate!==a)){u=!0;break e}u=u.return}u=!1}return u}return e&Node.DOCUMENT_POSITION_PRECEDING?((a=!!u)&&!(a=u===t)&&(a=Cs(t,u,Dp),a===null?a=!1:(aa(a,!0,kS,u,t),u=oo,oo=null,a=u!==null)),a):e&Node.DOCUMENT_POSITION_FOLLOWING?((a=!!u)&&!(a=u===l)&&(a=Cs(l,u,Dp),a===null?a=!1:(aa(a,!0,MS,u,l),u=oo,Ss=oo=null,a=u!==null)),a):!1}function Wm(e,a){var t=e.ownerDocument.createRange();t.selectNodeContents(e),e=t.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,a?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}La.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(C(566));var a=[];aa(this._fragmentFiber.child,!1,Ic,a,void 0,void 0);var t=e!==!1;if(a.length===0){var l=Lh(this._fragmentFiber);if(l=t?l[1]||l[0]||El(this._fragmentFiber):l[0]||l[1],l===null)return;if(l.tag===6){e=be(l),Wm(e,t);return}if(l=be(l),l.nodeType!==9){if(l.nodeType===11){t="host"in l?l.host:null,t!==null&&t.scrollIntoView(e);return}l.scrollIntoView(e)}}for(l=t?a.length-1:0;l!==(t?-1:a.length);){var o=a[l];o.tag===6?(o=be(o),Wm(o,t)):be(o).scrollIntoView(e),l+=t?-1:1}};function $y(e,a){return e=be(e),QL(e,a),!1}function QL(e,a){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(a)}function WL(e,a){var t=a._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var o=t[l];e.addEventListener(o.type,o.attachedListener,Oo(o.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(u){for(var r=0,n=0;n<qa.length;n++){var i=qa[n];(i.fragmentInstance!==a||i.observer!==u||i.instance!==e)&&(qa[r++]=i)}qa.length=r,u.observe(e)}),QL(e,a))}function ev(e,a){var t=a._eventListeners;if(t!==null)for(var l=0;l<t.length;l++){var o=t[l];e.removeEventListener(o.type,o.attachedListener,Oo(o.optionsOrUseCapture))}e.nodeType!==3&&(t=a._observers,t!==null&&t.forEach(function(u){typeof u.rootMargin=="string"?Qy(a,u,e):u.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(a))}function wf(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var t=a;switch(a=a.nextSibling,t.nodeName){case"HTML":case"HEAD":case"BODY":wf(t),mi(t);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(t.rel.toLowerCase()==="stylesheet")continue}e.removeChild(t)}}function av(e,a,t,l){for(;e.nodeType===1;){var o=t;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[dr])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(u=e.getAttribute("rel"),u==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(u!==o.rel||e.getAttribute("href")!==(o.href==null||o.href===""?null:o.href)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin)||e.getAttribute("title")!==(o.title==null?null:o.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(u=e.getAttribute("src"),(u!==(o.src==null?null:o.src)||e.getAttribute("type")!==(o.type==null?null:o.type)||e.getAttribute("crossorigin")!==(o.crossOrigin==null?null:o.crossOrigin))&&u&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var u=o.name==null?null:""+o.name;if(o.type==="hidden"&&e.getAttribute("name")===u)return e}else return e;if(e=ka(e.nextSibling),e===null)break}return null}function tv(e,a,t){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!t||(e=ka(e.nextSibling),e===null))return null;return e}function JL(e,a){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=ka(e.nextSibling),e===null))return null;return e}function Tf(e){return e.data==="$?"||e.data==="$~"}function bc(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function lv(e,a){var t=e.ownerDocument;if(e.data==="$~")e._reactRetry=a;else if(e.data!=="$?"||t.readyState!=="loading")a();else{var l=function(){a(),t.removeEventListener("DOMContentLoaded",l)};t.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function ka(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"||a==="F!"||a==="F")break;if(a==="/$"||a==="/&")return null}}return e}var Af=null;function Jm(e){e=e.nextSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="/$"||t==="/&"){if(a===0)return ka(e.nextSibling);a--}else t!=="$"&&t!=="$!"&&t!=="$?"&&t!=="$~"&&t!=="&"||a++}e=e.nextSibling}return null}function $m(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var t=e.data;if(t==="$"||t==="$!"||t==="$?"||t==="$~"||t==="&"){if(a===0)return e;a--}else t!=="/$"&&t!=="/&"||a++}e=e.previousSibling}return null}function ov(e,a){function t(){l=!0}if(e.ownerDocument.activeElement===e)return!0;var l=!1;try{e.ownerDocument.addEventListener("focus",t,!0),(e.focus||HTMLElement.prototype.focus).call(e,a)}finally{e.ownerDocument.removeEventListener("focus",t,!0)}return l}function uv(e){jm(function(){jm(function(a){return e(a)})})}function $L(e,a,t){switch(a=er(t),e){case"html":if(e=a.documentElement,!e)throw Error(C(452));return e;case"head":if(e=a.head,!e)throw Error(C(453));return e;case"body":if(e=a.body,!e)throw Error(C(454));return e;default:throw Error(C(451))}}function ex(e,a,t){for(var l in t){var o=t[l];t.hasOwnProperty(l)&&o!=null&&J(e,a,l,null,zy,o)}t.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===tt&&(e.onclick=null),mi(e)}function xs(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);mi(e)}var Ma=new Map,eh=new Set;function ar(e){if(typeof e.getRootNode=="function"){var a=e.getRootNode();if(a.nodeType===9||a.nodeType===11)return a}return e.nodeType===9?e:e.ownerDocument}var Mt=K.d;K.d={f:rv,r:nv,D:iv,C:dv,L:sv,m:fv,X:pv,S:cv,M:mv};function rv(){var e=Mt.f(),a=ki();return e||a}function nv(e){var a=_o(e);a!==null&&a.tag===5&&a.type==="form"?Ng(a):Mt.r(e)}var Xo=typeof document>"u"?null:document;function ax(e,a,t){var l=Xo;if(l&&typeof a=="string"&&a){var o=wa(a);o='link[rel="'+e+'"][href="'+o+'"]',typeof t=="string"&&(o+='[crossorigin="'+t+'"]'),eh.has(o)||(eh.add(o),e={rel:e,crossOrigin:t,href:a},l.querySelector(o)===null&&(a=l.createElement("link"),Oe(a,"link",e),ke(a),l.head.appendChild(a)))}}function iv(e){Mt.D(e),ax("dns-prefetch",e,null)}function dv(e,a){Mt.C(e,a),ax("preconnect",e,a)}function sv(e,a,t){Mt.L(e,a,t);var l=Xo;if(l&&e&&a){var o='link[rel="preload"][as="'+wa(a)+'"]';a==="image"&&t&&t.imageSrcSet?(o+='[imagesrcset="'+wa(t.imageSrcSet)+'"]',typeof t.imageSizes=="string"&&(o+='[imagesizes="'+wa(t.imageSizes)+'"]')):o+='[href="'+wa(e)+'"]';var u=o;switch(a){case"style":u=qo(e);break;case"script":u=Yo(e)}if(!(Ma.has(u)||(e=te({rel:"preload",href:a==="image"&&t&&t.imageSrcSet?void 0:e,as:a},t),Ma.set(u,e),l.querySelector(o)!==null||a==="style"&&l.querySelector(hr(u))||a==="script"&&l.querySelector(gr(u))))){var r=l.createElement("link");Oe(r,"link",e),a==="style"&&(r[Fn]=!0,r.onload=r.onerror=function(){Dh(r)}),ke(r),l.head.appendChild(r)}}}function fv(e,a){Mt.m(e,a);var t=Xo;if(t&&e){var l=a&&typeof a.as=="string"?a.as:"script",o='link[rel="modulepreload"][as="'+wa(l)+'"][href="'+wa(e)+'"]',u=o;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":u=Yo(e)}if(!Ma.has(u)&&(e=te({rel:"modulepreload",href:e},a),Ma.set(u,e),t.querySelector(o)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(t.querySelector(gr(u)))return}l=t.createElement("link"),Oe(l,"link",e),ke(l),t.head.appendChild(l)}}}function cv(e,a,t){Mt.S(e,a,t);var l=Xo;if(l&&e){var o=Lo(l).hoistableStyles,u=qo(e);a=a||"default";var r=o.get(u);if(!r){var n={loading:0,preload:null};if(r=l.querySelector(hr(u)))n.loading=5;else{e=te({rel:"stylesheet",href:e,"data-precedence":a},t),(t=Ma.get(u))&&wc(e,t);var i=r=l.createElement("link");ke(i),Oe(i,"link",e),i._p=new Promise(function(s,p){i.onload=s,i.onerror=p}),i.addEventListener("load",function(){n.loading|=1}),i.addEventListener("error",function(){n.loading|=2}),n.loading|=4,Rn(r,a,l)}r={type:"stylesheet",instance:r,count:1,state:n},o.set(u,r)}}}function pv(e,a){Mt.X(e,a);var t=Xo;if(t&&e){var l=Lo(t).hoistableScripts,o=Yo(e),u=l.get(o);u||(u=t.querySelector(gr(o)),u||(e=te({src:e,async:!0},a),(a=Ma.get(o))&&Tc(e,a),u=t.createElement("script"),ke(u),Oe(u,"link",e),t.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(o,u))}}function mv(e,a){Mt.M(e,a);var t=Xo;if(t&&e){var l=Lo(t).hoistableScripts,o=Yo(e),u=l.get(o);u||(u=t.querySelector(gr(o)),u||(e=te({src:e,async:!0,type:"module"},a),(a=Ma.get(o))&&Tc(e,a),u=t.createElement("script"),ke(u),Oe(u,"link",e),t.head.appendChild(u)),u={type:"script",instance:u,count:1,state:null},l.set(o,u))}}function ah(e,a,t,l){var o=(o=jt.current)?ar(o):null;if(!o)throw Error(C(446));switch(e){case"meta":case"title":return null;case"style":return typeof t.precedence=="string"&&typeof t.href=="string"?(t=qo(t.href),a=Lo(o).hoistableStyles,l=a.get(t),l||(l={type:"style",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(t.rel==="stylesheet"&&typeof t.href=="string"&&typeof t.precedence=="string"){e=qo(t.href);var u=Lo(o).hoistableStyles,r=u.get(e);if(r||(o=o.ownerDocument||o,r={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},u.set(e,r),(u=o.querySelector(hr(e)))?u._p||(r.instance=u,r.state.loading=5):(u=Ma.get(e),u||(u={rel:"preload",as:"style",href:t.href,crossOrigin:t.crossOrigin,integrity:t.integrity,media:t.media,hrefLang:t.hrefLang,referrerPolicy:t.referrerPolicy},Ma.set(e,u)),hv(o,e,u,r.state))),a&&l===null)throw Error(C(528,""));return r}if(a&&l!==null)throw Error(C(529,""));return null;case"script":return a=t.async,t=t.src,typeof t=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(t=Yo(t),a=Lo(o).hoistableScripts,l=a.get(t),l||(l={type:"script",instance:null,count:0,state:null},a.set(t,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(C(444,e))}}function qo(e){return'href="'+wa(e)+'"'}function hr(e){return'link[rel="stylesheet"]['+e+"]"}function tx(e){return te({},e,{"data-precedence":e.precedence,precedence:null})}function hv(e,a,t,l){if(a=e.querySelector('link[rel="preload"][as="style"]['+a+"]")){if(a[Fn]!==!0){l.loading=1;return}}else a=e.createElement("link"),a[Fn]=!0,a.onload=a.onerror=Dh.bind(null,a),Oe(a,"link",t),ke(a),e.head.appendChild(a);l.preload=a,a.addEventListener("load",function(){return l.loading|=1}),a.addEventListener("error",function(){return l.loading|=2})}function Yo(e){return'[src="'+wa(e)+'"]'}function gr(e){return"script[async]"+e}function th(e,a,t){if(a.count++,a.instance===null)switch(a.type){case"style":var l=e.querySelector('style[data-href~="'+wa(t.href)+'"]');if(l)return a.instance=l,ke(l),l;var o=te({},t,{"data-href":t.href,"data-precedence":t.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),ke(l),Oe(l,"style",o),Rn(l,t.precedence,e),a.instance=l;case"stylesheet":o=qo(t.href);var u=e.querySelector(hr(o));if(u)return a.state.loading|=4,a.instance=u,ke(u),u;l=tx(t),(o=Ma.get(o))&&wc(l,o),u=(e.ownerDocument||e).createElement("link"),ke(u);var r=u;return r._p=new Promise(function(n,i){r.onload=n,r.onerror=i}),Oe(u,"link",l),a.state.loading|=4,Rn(u,t.precedence,e),a.instance=u;case"script":return u=Yo(t.src),(o=e.querySelector(gr(u)))?(a.instance=o,ke(o),o):(l=t,(o=Ma.get(u))&&(l=te({},t),Tc(l,o)),e=e.ownerDocument||e,o=e.createElement("script"),ke(o),Oe(o,"link",l),e.head.appendChild(o),a.instance=o);case"void":return null;default:throw Error(C(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(l=a.instance,a.state.loading|=4,Rn(l,t.precedence,e));return a.instance}function Rn(e,a,t){for(var l=t.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),o=l.length?l[l.length-1]:null,u=o,r=0;r<l.length;r++){var n=l[r];if(n.dataset.precedence===a)u=n;else if(u!==o)break}u?u.parentNode.insertBefore(e,u.nextSibling):(a=t.nodeType===9?t.head:t,a.insertBefore(e,a.firstChild))}function wc(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function Tc(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var zn=null;function lh(e,a,t){if(zn===null){var l=new Map,o=zn=new Map;o.set(t,l)}else o=zn,l=o.get(t),l||(l=new Map,o.set(t,l));if(l.has(e))return l;for(l.set(e,null),t=t.getElementsByTagName(e),o=0;o<t.length;o++){var u=t[o];if(!(u[dr]||u[Be]||e==="link"&&u.getAttribute("rel")==="stylesheet")&&u.namespaceURI!=="http://www.w3.org/2000/svg"){var r=u.getAttribute(a)||"";r=e+r;var n=l.get(r);n?n.push(u):l.set(r,[u])}}return l}function kf(e,a,t){e=e.ownerDocument||e,e.head.insertBefore(t,a==="title"?e.querySelector("head > title"):null)}function gv(e,a,t){if(t===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;return a.rel==="stylesheet"?(e=a.disabled,typeof a.precedence=="string"&&e==null):!0;case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function oh(e,a){return e==="img"&&a.src!=null&&a.src!==""&&a.onLoad==null&&a.loading!=="lazy"}function lx(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function ox(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function uh(e,a){typeof a.decode=="function"&&(e.imgCount++,a.complete||(e.imgBytes+=ox(a),e.suspenseyImages.push(a)),e=Sv.bind(e),a.decode().then(e,e))}function Lv(e,a,t,l){if(t.type==="stylesheet"&&(typeof l.media!="string"||matchMedia(l.media).matches!==!1)&&(t.state.loading&4)===0){if(t.instance===null){var o=qo(l.href),u=a.querySelector(hr(o));if(u){a=u._p,a!==null&&typeof a=="object"&&typeof a.then=="function"&&(e.count++,e=tr.bind(e),a.then(e,e)),t.state.loading|=4,t.instance=u,ke(u);return}u=a.ownerDocument||a,l=tx(l),(o=Ma.get(o))&&wc(l,o),u=u.createElement("link"),ke(u);var r=u;r._p=new Promise(function(n,i){r.onload=n,r.onerror=i}),Oe(u,"link",l),t.instance=u}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(t,a),(a=t.state.preload)&&(t.state.loading&3)===0&&(e.count++,t=tr.bind(e),a.addEventListener("load",t),a.addEventListener("error",t))}}var On=0;function xv(e,a){return e.stylesheets&&e.count===0&&qn(e,e.stylesheets),0<e.count||0<e.imgCount?function(t){var l=setTimeout(function(){if(e.stylesheets&&qn(e,e.stylesheets),e.unsuspend){var u=e.unsuspend;e.unsuspend=null,u()}},6e4+a);0<e.imgBytes&&On===0&&(On=62500*qy());var o=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&qn(e,e.stylesheets),e.unsuspend)){var u=e.unsuspend;e.unsuspend=null,u()}},(e.imgBytes>On?50:800)+a);return e.unsuspend=t,function(){e.unsuspend=null,clearTimeout(l),clearTimeout(o)}}:null}function ux(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)qn(e,e.stylesheets);else if(e.unsuspend){var a=e.unsuspend;e.unsuspend=null,a()}}}function tr(){this.count--,ux(this)}function Sv(){this.imgCount--,ux(this)}var fi=null;function qn(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,fi=new Map,a.forEach(Cv,e),fi=null,tr.call(e))}function Cv(e,a){if(!(a.state.loading&4)){var t=fi.get(e);if(t)var l=t.get(null);else{t=new Map,fi.set(e,t);for(var o=e.querySelectorAll("link[data-precedence],style[data-precedence]"),u=0;u<o.length;u++){var r=o[u];(r.nodeName==="LINK"||r.getAttribute("media")!=="not all")&&(t.set(r.dataset.precedence,r),l=r)}l&&t.set(null,l)}o=a.instance,r=o.getAttribute("data-precedence"),u=t.get(r)||l,u===l&&t.set(null,o),t.set(r,o),this.count++,l=tr.bind(this),o.addEventListener("load",l),o.addEventListener("error",l),u?u.parentNode.insertBefore(o,u.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(o,e.firstChild)),a.state.loading|=4}}var Uo={$$typeof:at,Provider:null,Consumer:null,_currentValue:Sl,_currentValue2:Sl,_threadCount:0};function yv(e,a,t,l,o,u,r,n,i){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Yd(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Yd(0),this.hiddenUpdates=Yd(null),this.identifierPrefix=l,this.onUncaughtError=o,this.onCaughtError=u,this.onRecoverableError=r,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=i,this.transitionTypes=null,this.incompleteTransitions=new Map}function rx(e,a,t,l,o,u,r,n,i,s,p,g){return e=new yv(e,a,t,r,i,s,p,g,n),a=1,u===!0&&(a|=24),u=$e(3,null,null,a),e.current=u,u.stateNode=e,a=Yf(),a.refCount++,e.pooledCache=a,a.refCount++,u.memoizedState={element:l,isDehydrated:t,cache:a},Kf(u),e}function nx(e){return e?(e=po,e):po}function ix(e,a,t,l,o,u){o=nx(o),l.context===null?l.context=o:l.pendingContext=o,l=Kt(a),l.payload={element:t},u=u===void 0?null:u,u!==null&&(l.callback=u),t=Qt(e,l,a),t!==null&&(ea(t,e,a),zu(t,e,a))}function rh(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var t=e.retryLane;e.retryLane=t!==0&&t<a?t:a}}function Ac(e,a){rh(e,a),(e=e.alternate)&&rh(e,a)}function dx(e){if(e.tag===13||e.tag===31){var a=Ol(e,67108864);a!==null&&ea(a,e,67108864),Ac(e,67108864)}}function nh(e){if(e.tag===13||e.tag===31){var a=ha();a=zf(a);var t=Ol(e,a);t!==null&&ea(t,e,a),Ac(e,a)}}var No=!0;function vv(e,a,t,l){var o=U.T;U.T=null;var u=K.p;try{K.p=2,kc(e,a,t,l)}finally{K.p=u,U.T=o}}function Iv(e,a,t,l){var o=U.T;U.T=null;var u=K.p;try{K.p=8,kc(e,a,t,l)}finally{K.p=u,U.T=o}}function kc(e,a,t,l){if(No){var o=Mf(l);if(o===null)hs(e,a,l,ci,t),ih(e,l);else if(wv(o,e,a,t,l))l.stopPropagation();else if(ih(e,l),a&4&&-1<bv.indexOf(e)){for(;o!==null;){var u=_o(o);if(u!==null)switch(u.tag){case 3:if(u=u.stateNode,u.current.memoizedState.isDehydrated){var r=ml(u.pendingLanes);if(r!==0){var n=u;for(n.pendingLanes|=2,n.entangledLanes|=2;r;){var i=1<<31-ma(r);n.entanglements[1]|=i,r&=~i}dt(u),(Z&6)===0&&(ri=ca()+500,mr(0,!1))}}break;case 31:case 13:n=Ol(u,2),n!==null&&ea(n,u,2),ki(),Ac(u,2)}if(u=Mf(l),u===null&&hs(e,a,l,ci,t),u===o)break;o=u}o!==null&&l.stopPropagation()}else hs(e,a,l,null,t)}}function Mf(e){return e=Uf(e),Mc(e)}var ci=null;function Mc(e){if(ci=null,e=Ll(e),e!==null){var a=ur(e);if(a===null)e=null;else{var t=a.tag;if(t===13){if(e=mh(a),e!==null)return e;e=null}else if(t===31){if(e=hh(a),e!==null)return e;e=null}else if(t===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return ci=e,null}function sx(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(NS()){case yh:return 2;case vh:return 8;case _n:case HS:return 32;case Ih:return 268435456;default:return 32}default:return 32}}var Df=!1,el=null,al=null,tl=null,lr=new Map,or=new Map,Pt=[],bv="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function ih(e,a){switch(e){case"focusin":case"focusout":el=null;break;case"dragenter":case"dragleave":al=null;break;case"mouseover":case"mouseout":tl=null;break;case"pointerover":case"pointerout":lr.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":or.delete(a.pointerId)}}function Iu(e,a,t,l,o,u){return e===null||e.nativeEvent!==u?(e={blockedOn:a,domEventName:t,eventSystemFlags:l,nativeEvent:u,targetContainers:[o]},a!==null&&(a=_o(a),a!==null&&dx(a)),e):(e.eventSystemFlags|=l,a=e.targetContainers,o!==null&&a.indexOf(o)===-1&&a.push(o),e)}function wv(e,a,t,l,o){switch(a){case"focusin":return el=Iu(el,e,a,t,l,o),!0;case"dragenter":return al=Iu(al,e,a,t,l,o),!0;case"mouseover":return tl=Iu(tl,e,a,t,l,o),!0;case"pointerover":var u=o.pointerId;return lr.set(u,Iu(lr.get(u)||null,e,a,t,l,o)),!0;case"gotpointercapture":return u=o.pointerId,or.set(u,Iu(or.get(u)||null,e,a,t,l,o)),!0}return!1}function fx(e){var a=Ll(e.target);if(a!==null){var t=ur(a);if(t!==null){if(a=t.tag,a===13){if(a=mh(t),a!==null){e.blockedOn=a,zp(e.priority,function(){nh(t)});return}}else if(a===31){if(a=hh(t),a!==null){e.blockedOn=a,zp(e.priority,function(){nh(t)});return}}else if(a===3&&t.stateNode.current.memoizedState.isDehydrated){e.blockedOn=t.tag===3?t.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Un(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var t=Mf(e.nativeEvent);if(t===null){t=e.nativeEvent;var l=new t.constructor(t.type,t);Es=l,t.target.dispatchEvent(l),Es=null}else return a=_o(t),a!==null&&dx(a),e.blockedOn=t,!1;a.shift()}return!0}function dh(e,a,t){Un(e)&&t.delete(a)}function Tv(){Df=!1,el!==null&&Un(el)&&(el=null),al!==null&&Un(al)&&(al=null),tl!==null&&Un(tl)&&(tl=null),lr.forEach(dh),or.forEach(dh)}function Ln(e,a){e.blockedOn===a&&(e.blockedOn=null,Df||(Df=!0,we.unstable_scheduleCallback(we.unstable_NormalPriority,Tv)))}var xn=null;function sh(e){xn!==e&&(xn=e,we.unstable_scheduleCallback(we.unstable_NormalPriority,function(){xn===e&&(xn=null);for(var a=0;a<e.length;a+=3){var t=e[a],l=e[a+1],o=e[a+2];if(typeof l!="function"){if(Mc(l||t)===null)continue;break}var u=_o(t);u!==null&&(e.splice(a,3),a-=3,Zs(u,{pending:!0,data:o,method:t.method,action:l},l,o))}}))}function Ho(e){function a(i){return Ln(i,e)}el!==null&&Ln(el,e),al!==null&&Ln(al,e),tl!==null&&Ln(tl,e),lr.forEach(a),or.forEach(a);for(var t=0;t<Pt.length;t++){var l=Pt[t];l.blockedOn===e&&(l.blockedOn=null)}for(;0<Pt.length&&(t=Pt[0],t.blockedOn===null);)fx(t),t.blockedOn===null&&Pt.shift();if(t=(e.ownerDocument||e).$$reactFormReplay,t!=null)for(l=0;l<t.length;l+=3){var o=t[l],u=t[l+1],r=o[ta]||null;if(typeof u=="function")r||sh(t);else if(r){var n=null;if(u&&u.hasAttribute("formAction")){if(o=u,r=u[ta]||null)n=r.formAction;else if(Mc(o)!==null)continue}else n=r.action;typeof n=="function"?t[l+1]=n:(t.splice(l,3),l-=3),sh(t)}}}function cx(){function e(u){u.canIntercept&&u.info==="react-transition"&&u.intercept({handler:function(){return new Promise(function(r){return o=r})},focusReset:"manual",scroll:"manual"})}function a(){o!==null&&(o(),o=null),l||setTimeout(t,20)}function t(){if(!l&&!navigation.transition){var u=navigation.currentEntry;u&&u.url!=null&&navigation.navigate(u.url,{state:u.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var l=!1,o=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",a),navigation.addEventListener("navigateerror",a),setTimeout(t,100),function(){l=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",a),navigation.removeEventListener("navigateerror",a),o!==null&&(o(),o=null)}}}function Dc(e){this._internalRoot=e}Bi.prototype.render=Dc.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(C(409));var t=a.current,l=ha();ix(t,l,e,a,null,null)};Bi.prototype.unmount=Dc.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;ix(e.current,2,null,e,null,null),ki(),a[Po]=null}};function Bi(e){this._internalRoot=e}Bi.prototype.unstable_scheduleHydration=function(e){if(e){var a=Mh();e={blockedOn:null,target:e,priority:a};for(var t=0;t<Pt.length&&a!==0&&a<Pt[t].priority;t++);Pt.splice(t,0,e),t===0&&fx(e)}};var fh=ch.version;if(fh!=="19.3.1")throw Error(C(527,fh,"19.3.1"));K.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(C(188)):(e=Object.keys(e).join(","),Error(C(268,e)));return e=AS(a),e=e!==null?gh(e):null,e=e===null?null:e.stateNode,e};var Av={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:U,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"&&(bu=__REACT_DEVTOOLS_GLOBAL_HOOK__,!bu.isDisabled&&bu.supportsFiber))try{rr=bu.inject(Av),pa=bu}catch{}var bu;Ei.createRoot=function(e,a){if(!ph(e))throw Error(C(299));var t=!1,l="",o=Yg,u=jg,r=Zg;return a!=null&&(a.unstable_strictMode===!0&&(t=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(o=a.onUncaughtError),a.onCaughtError!==void 0&&(u=a.onCaughtError),a.onRecoverableError!==void 0&&(r=a.onRecoverableError)),a=rx(e,1,!1,null,null,t,l,null,o,u,r,cx),e[Po]=a.current,yc(e),new Dc(a)};Ei.hydrateRoot=function(e,a,t){if(!ph(e))throw Error(C(299));var l=!1,o="",u=Yg,r=jg,n=Zg,i=null;return t!=null&&(t.unstable_strictMode===!0&&(l=!0),t.identifierPrefix!==void 0&&(o=t.identifierPrefix),t.onUncaughtError!==void 0&&(u=t.onUncaughtError),t.onCaughtError!==void 0&&(r=t.onCaughtError),t.onRecoverableError!==void 0&&(n=t.onRecoverableError),t.formState!==void 0&&(i=t.formState)),a=rx(e,1,!0,a,t??null,l,o,i,u,r,n,cx),a.context=nx(null),t=a.current,l=ha(),l=zf(l),o=Kt(l),o.callback=null,Qt(t,o,l),t=l,a.current.lanes=t,ir(a,t),dt(a),e[Po]=a.current,yc(e),new Bi(a)};Ei.version="19.3.1"});var Bc=Za((v1,hx)=>{"use strict";function mx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(mx)}catch(e){console.error(e)}}mx(),hx.exports=px()});var l0=Za(zi=>{"use strict";var Mv=Symbol.for("react.transitional.element"),Dv=Symbol.for("react.fragment");function t0(e,a,t){var l=null;if(t!==void 0&&(l=""+t),a.key!==void 0&&(l=""+a.key),"key"in a){t={};for(var o in a)o!=="key"&&(t[o]=a[o])}else t=a;return a=t.ref,{$$typeof:Mv,type:e,key:l,ref:a!==void 0?a:null,props:t}}zi.Fragment=Dv;zi.jsx=t0;zi.jsxs=t0});var Se=Za((zb,o0)=>{"use strict";o0.exports=l0()});var nd=j(Sa(),1),P0=j(Bc(),1);var Ri=j(Sa(),1);var gx=e=>e?.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase();function Lx(e,a,t=[]){if(a==null)throw new Error("[lucide]: iconNode is required when icon name is used");return{name:gx(e),size:24,node:a,...t.length>0?{aliases:t}:{}}}var xx=e=>{let a="",t=!1;for(let l of e){if(l==="-"||l==="_"||l<=" "){t=a.length>0;continue}a.length===0?a+=l.toLowerCase():a+=t?l.toUpperCase():l,t=!1}return a};var Sx=e=>{let a=xx(e);return a.charAt(0).toUpperCase()+a.slice(1)};var xr=j(Sa(),1);var Lr=(...e)=>e.filter((a,t,l)=>!!a&&a.trim()!==""&&l.indexOf(a)===t).join(" ").trim();var sl={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor","stroke-width":2,"stroke-linecap":"round","stroke-linejoin":"round"};function Ec(e){return e!=null}function Cx(e,a={}){let t=a.attributeNames??{},l=d=>t[d]??d,o=e.size??e.width??sl.width,u=e.size??e.height??sl.height,r=e.aliases?.filter(d=>typeof d=="string"&&d.trim()!=="").map(d=>`lucide-${d}`)??[],n=[...e.name?[`lucide-${e.name}`]:[],...r],i=a.className?.split(" ").filter(Boolean)??[],s=a.includeDefaultClasses===!1?Lr(...i):Lr("lucide",...n,...i),p=a.absoluteStrokeWidth?Number(a.strokeWidth??sl["stroke-width"])*Number(e.size??e.width??sl.width)/Number(a.size??a.width??sl.width):a.strokeWidth??sl["stroke-width"];return["svg",{...Object.entries(sl).reduce((d,[c,S])=>(d[l(c)]=S,d),{}),..."color"in a&&a.color&&{[l("stroke")]:a.color},..."size"in a&&Ec(a.size)&&{[l("width")]:a.size,[l("height")]:a.size},..."width"in a&&Ec(a.width)&&{[l("width")]:a.width},..."height"in a&&Ec(a.height)&&{[l("height")]:a.height},[l("stroke-width")]:p,...s&&{[l("class")]:s},[l("viewBox")]:`0 0 ${o} ${u}`,...a.hasA11yProp===!1?{[l("aria-hidden")]:"true"}:{},..."attributes"in a&&a.attributes},e.node.map(d=>{let[c,S,b]=d,B=a.nonScalingStroke?{[l("vector-effect")]:"non-scaling-stroke",...S}:S;return b?[c,B,b]:[c,B]})]}function yx(e,a={}){return Cx(e,{...a,attributeNames:{...a.attributeNames,class:"className","stroke-width":"strokeWidth","stroke-linecap":"strokeLinecap","stroke-linejoin":"strokeLinejoin","vector-effect":"vectorEffect"}})}var vx=e=>{for(let a in e)if(a.startsWith("aria-")||a==="role"||a==="title")return!0;return!1};var jo=j(Sa(),1);var kv=(0,jo.createContext)({});var Ix=()=>(0,jo.useContext)(kv);var bx=(0,xr.forwardRef)(({color:e,size:a,width:t,height:l,strokeWidth:o,absoluteStrokeWidth:u,nonScalingStroke:r,className:n="",children:i,iconNode:s=[],icon:p={node:s,aliases:[],size:24},...g},d)=>{let{size:c=24,strokeWidth:S=2,absoluteStrokeWidth:b=!1,nonScalingStroke:B=!1,color:m="currentColor",className:f=""}=Ix()??{},h=!!i||vx(g),[L,v,z=[]]=yx(p,{color:e??m,width:t??a??c,height:l??a??c,strokeWidth:o??S,absoluteStrokeWidth:u??b,nonScalingStroke:r??B,className:Lr(f,n),hasA11yProp:h,attributes:g});return(0,xr.createElement)(L,{ref:d,...v},[...z.map(([M,E])=>(0,xr.createElement)(M,E)),...Array.isArray(i)?i:[i]])});function D(e,a=[],t=[]){let l=typeof e=="string"?Lx(e,a,t):e,o=(0,Ri.forwardRef)(({className:u,...r},n)=>(0,Ri.createElement)(bx,{ref:n,icon:l,className:u,...r}));return l.name&&(o.displayName=Sx(l.name)),o}var wx={name:"arrow-down",size:24,node:[["path",{d:"M12 5v14",key:"s699le"}],["path",{d:"m19 12-7 7-7-7",key:"1idqje"}]]};wx.node;var Sr=D(wx);var Tx={name:"arrow-right",size:24,node:[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]};Tx.node;var Ha=D(Tx);var Ax={name:"book-open",size:24,node:[["path",{d:"M12 5v16",key:"1f6ucr"}],["path",{d:"M20.001 19A2 2 0 0022 17V5a2 2 0 00-1.999-2L16 3.002A5 5 0 0012 5a5 5 0 00-4-2H4a2 2 0 00-2 2v12a2 2 0 001.999 2H8a5 5 0 014 2 5 5 0 014-2z",key:"1fyvmf"}]]};Ax.node;var fl=D(Ax);var kx={name:"bookmark-check",size:24,node:[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",key:"oz39mx"}],["path",{d:"m9 10 2 2 4-4",key:"1gnqz4"}]]};kx.node;var Ul=D(kx);var Mx={name:"bookmark",size:24,node:[["path",{d:"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z",key:"oz39mx"}]]};Mx.node;var Pa=D(Mx);var Dx={name:"check",size:24,node:[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]};Dx.node;var Cr=D(Dx);var Bx={name:"chevron-left",size:24,node:[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]};Bx.node;var Zo=D(Bx);var Ex={name:"chevron-right",size:24,node:[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]};Ex.node;var yr=D(Ex);var Rx={name:"circle-check",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m16 9-5.5 5.5L8 12",key:"xofnsj"}]],aliases:["check-circle-2"]};Rx.node;var st=D(Rx);var zx={name:"circle-question-mark",size:24,node:[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3",key:"1u773s"}],["path",{d:"M12 17h.01",key:"p32p05"}]],aliases:["help-circle","circle-help"]};zx.node;var _a=D(zx);var Ox={name:"file-up",size:24,node:[["path",{d:"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z",key:"1oefj6"}],["path",{d:"M14 2v5a1 1 0 0 0 1 1h5",key:"wfsgrz"}],["path",{d:"M12 12v6",key:"3ahymv"}],["path",{d:"m15 15-3-3-3 3",key:"15xj92"}]]};Ox.node;var Ko=D(Ox);var qx={name:"headphones",size:24,node:[["path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3",key:"1xhozi"}]]};qx.node;var Nl=D(qx);var Ux={name:"highlighter",size:24,node:[["path",{d:"m9 11-6 6v3h9l3-3",key:"1a3l36"}],["path",{d:"m22 12-4.6 4.6a2 2 0 0 1-2.8 0l-5.2-5.2a2 2 0 0 1 0-2.8L14 4",key:"14a9rk"}]]};Ux.node;var vr=D(Ux);var Nx={name:"languages",size:24,node:[["path",{d:"m5 8 6 6",key:"1wu5hv"}],["path",{d:"m4 14 6-6 2-3",key:"1k1g8d"}],["path",{d:"M2 5h12",key:"or177f"}],["path",{d:"M7 2h1",key:"1t2jsx"}],["path",{d:"m22 22-5-10-5 10",key:"don7ne"}],["path",{d:"M14 18h6",key:"1m8k6r"}]]};Nx.node;var Dt=D(Nx);var Hx={name:"leaf",size:24,node:[["path",{d:"M11 20a10 10 0 0010-10 25.9 25.9 0 00-1.04-7.281 1 1 0 00-1.755-.325C15.833 5.5 13 5.5 9.8 6.1A7 7 0 0011 20",key:"1wjnjv"}],["path",{d:"M2 21a5 5 0 012.911-4.544C7.613 15.212 8.351 15.24 11 13",key:"c1ejpn"}]]};Hx.node;var Ir=D(Hx);var Px={name:"list",size:24,node:[["path",{d:"M3 5h.01",key:"18ugdj"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M3 19h.01",key:"noohij"}],["path",{d:"M8 5h13",key:"1pao27"}],["path",{d:"M8 12h13",key:"1za7za"}],["path",{d:"M8 19h13",key:"m83p4d"}]]};Px.node;var br=D(Px);var _x={name:"loader-circle",size:24,node:[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]],aliases:["loader-2"]};_x.node;var Fa=D(_x);var Fx={name:"mouse-pointer-2",size:24,node:[["path",{d:"M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",key:"edeuup"}]]};Fx.node;var wr=D(Fx);var Gx={name:"move-vertical",size:24,node:[["path",{d:"M12 2v20",key:"t6zp3m"}],["path",{d:"m8 18 4 4 4-4",key:"bh5tu3"}],["path",{d:"m8 6 4-4 4 4",key:"ybng9g"}]]};Gx.node;var Tr=D(Gx);var Vx={name:"panel-right-close",size:24,node:[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",key:"afitv7"}],["path",{d:"M15 3v18",key:"14nvp0"}],["path",{d:"m8 9 3 3-3 3",key:"12hl5m"}]]};Vx.node;var Ar=D(Vx);var Xx={name:"pause",size:24,node:[["rect",{x:"14",y:"3",width:"5",height:"18",rx:"1",key:"kaeet6"}],["rect",{x:"5",y:"3",width:"5",height:"18",rx:"1",key:"1wsw3u"}]]};Xx.node;var Qo=D(Xx);var Yx={name:"play",size:24,node:[["path",{d:"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z",key:"10ikf1"}]]};Yx.node;var Bt=D(Yx);var jx={name:"refresh-cw",size:24,node:[["path",{d:"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8",key:"v9h5vc"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}],["path",{d:"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16",key:"3uifl3"}],["path",{d:"M8 16H3v5",key:"1cv678"}]]};jx.node;var Wo=D(jx);var Zx={name:"repeat-2",size:24,node:[["path",{d:"m2 9 3-3 3 3",key:"1ltn5i"}],["path",{d:"M13 18H7a2 2 0 0 1-2-2V6",key:"1r6tfw"}],["path",{d:"m22 15-3 3-3-3",key:"4rnwn2"}],["path",{d:"M11 6h6a2 2 0 0 1 2 2v10",key:"2f72bc"}]]};Zx.node;var kr=D(Zx);var Kx={name:"search",size:24,node:[["path",{d:"m21 21-4.34-4.34",key:"14j7rj"}],["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}]]};Kx.node;var Jo=D(Kx);var Qx={name:"settings-2",size:24,node:[["path",{d:"M14 17H5",key:"gfn3mx"}],["path",{d:"M19 7h-9",key:"6i9tg"}],["circle",{cx:"17",cy:"17",r:"3",key:"18b49y"}],["circle",{cx:"7",cy:"7",r:"3",key:"dfmy0x"}]]};Qx.node;var Mr=D(Qx);var Wx={name:"skip-back",size:24,node:[["path",{d:"M17.971 4.285A2 2 0 0 1 21 6v12a2 2 0 0 1-3.029 1.715l-9.997-5.998a2 2 0 0 1-.003-3.432z",key:"15892j"}],["path",{d:"M3 20V4",key:"1ptbpl"}]]};Wx.node;var Dr=D(Wx);var Jx={name:"sparkles",size:24,node:[["path",{d:"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",key:"1s2grr"}],["path",{d:"M20 2v4",key:"1rf3ol"}],["path",{d:"M22 4h-4",key:"gwowj6"}],["circle",{cx:"4",cy:"20",r:"2",key:"6kqj1y"}]],aliases:["stars"]};Jx.node;var la=D(Jx);var $x={name:"star",size:24,node:[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]]};$x.node;var Br=D($x);var e0={name:"volume-2",size:24,node:[["path",{d:"M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",key:"uqj9uw"}],["path",{d:"M16 9a5 5 0 0 1 0 6",key:"1q6k2b"}],["path",{d:"M19.364 18.364a9 9 0 0 0 0-12.728",key:"ijwkga"}]]};e0.node;var Er=D(e0);var a0={name:"x",size:24,node:[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]};a0.node;var Hl=D(a0);var oa=j(Se(),1);function Rr({small:e=!1}){return(0,oa.jsxs)("span",{className:`brand ${e?"small":""}`,children:[(0,oa.jsx)("span",{className:"brand-mark",children:(0,oa.jsx)("img",{src:typeof chrome<"u"&&chrome.runtime?.id?chrome.runtime.getURL("icons/128.png"):"icons/128.png",alt:"","aria-hidden":"true"})}),(0,oa.jsxs)("span",{children:["wordlight",(0,oa.jsx)("span",{className:"brand-dot",children:"."})]})]})}function Fe({label:e,children:a,onClick:t,active:l=!1,disabled:o=!1,className:u=""}){return(0,oa.jsx)("button",{type:"button",className:`icon-button ${l?"active":""} ${u}`,title:e,"aria-label":e,onClick:t,disabled:o,children:a})}/* @include shared/online-speech.js {"SPEAK_FN":"Bv","SEND_FN":"ra","COMP_FN":"Oi","JSX_NS":"oa"} */function u0(){return(0,oa.jsxs)("span",{className:"ai-badge",children:[(0,oa.jsx)(la,{size:12})," AI \u8BED\u5883\u89E3\u6790"]})}/* @include shared/tts-settings-norm.js */
/* @include shared/settings-schema.js {"DEFAULTS_VAR":"Pl","NORM_FN":"Rc","SAN_FN":"zr","CLAMP_FN":"ua","HEX_FN":"r0","FONT_FN":"n0"} */
function qi(e){return e.toLowerCase().replace(/’/g,"'").trim()}function Ui(e,a){return{id:`${a.platform}:${a.id}:${Math.round(e.start*1e3)}`,sentence:e.text,translation:e.translation||"",source:a,start:e.start,end:e.end,addedAt:Date.now()}}function zc(e,a,t,l){let o=Date.now();return{id:qi(a),word:e,lemma:qi(a),phonetic:t?.phonetic||"",definition:t?.translation||"",status:"learning",contexts:[l],notes:"",tags:[],createdAt:o,updatedAt:o,reviewCount:0,nextReviewAt:o}}function Oc(e,a){if(!e)return a;let t=new Map(e.contexts.map(l=>[l.id,l]));return a.contexts.forEach(l=>t.set(l.id,{...t.get(l.id),...l})),{...e,...a,createdAt:e.createdAt,contexts:[...t.values()].sort((l,o)=>o.addedAt-l.addedAt),updatedAt:Date.now()}}function Ni(e){if(!e||typeof e!="object")return!1;let a=e;return typeof a.id=="string"&&a.id.length>0&&a.id.length<100&&typeof a.word=="string"&&typeof a.lemma=="string"&&typeof a.definition=="string"&&typeof a.notes=="string"&&Array.isArray(a.tags)&&a.tags.every(t=>typeof t=="string")&&["learning","known","ignored"].includes(a.status)&&Number.isFinite(a.createdAt)&&Number.isFinite(a.updatedAt)&&Array.isArray(a.contexts)&&a.contexts.every(t=>typeof t.id=="string"&&typeof t.sentence=="string"&&typeof t.translation=="string"&&Number.isFinite(t.start)&&Number.isFinite(t.end)&&t.source&&typeof t.source.id=="string"&&typeof t.source.title=="string"&&typeof t.source.url=="string"&&["youtube","demo"].includes(t.source.platform))}var Hi=class{async get(a){let t=localStorage.getItem(`wordlight:${a}`);return t?JSON.parse(t):void 0}async set(a,t){localStorage.setItem(`wordlight:${a}`,JSON.stringify(t)),window.dispatchEvent(new CustomEvent("wordlight-storage",{detail:{key:a}}))}async remove(a){localStorage.removeItem(`wordlight:${a}`)}};
/* @include shared/storage-repo.js {"CLASS_NAME":"Pi","NORM_FN":"Rc","VALID_WORD_FN":"Ni","MERGE_WORD_FN":"Oc"} */
var Ue=class extends Error{constructor(t,l=!1){super(t);this.retryable=l}retryable};function Rv(e){let a=new URL(e.trim());if(a.protocol!=="https:"&&!(a.protocol==="http:"&&["localhost","127.0.0.1"].includes(a.hostname)))throw new Ue("\u6A21\u578B\u5730\u5740\u9700\u8981 HTTPS\uFF08\u672C\u673A\u670D\u52A1\u53EF\u4F7F\u7528 HTTP\uFF09");if(a.username||a.password)throw new Ue("\u6A21\u578B\u5730\u5740\u4E0D\u80FD\u5305\u542B\u7528\u6237\u540D\u6216\u5BC6\u7801");a.hash="",a.search="";let t=a.pathname.replace(/\/+$/,"");return a.pathname=t.endsWith("/chat/completions")?t:`${t}/chat/completions`,a.toString()}function zv(e){let a=e.trim().replace(/^```(?:json)?\s*/i,"").replace(/\s*```$/,"");try{return JSON.parse(a)}catch{throw new Ue("\u6A21\u578B\u6CA1\u6709\u8FD4\u56DE\u6709\u6548 JSON\uFF0C\u8BF7\u91CD\u8BD5\u6216\u68C0\u67E5\u6A21\u578B\u7684 JSON \u6A21\u5F0F\u8BBE\u7F6E")}}/* @include shared/ai-translation-parser.js {"U_FN":"Ov"} */

/* @include shared/ai-client.js {"SSE_FN":"qv","CALL_FN":"_i","URL_FN":"Rv","ERR_CLS":"Ue","PARSE_FN":"zv","SALVAGE_FN":"Ov"} */
/* @include shared/ai-translation.js {"O_FN":"i0","X_FN":"_i","G_FN":"Ue"} */
/* @include shared/ai-context-analysis.js {"FN":"d0","X_FN":"_i","G_FN":"Ue"} */
/* @include player/native-alignment.js */function Gi(e){return e.map(a=>({...a,nativeTranslation:a.nativeTranslation??a.translation}))}var wlViCache=new WeakMap();function Vi(e,a){
  let wlKey=a==="ai"?"ai":"native";
  let wlEntry=wlViCache.get(e);
  if(wlEntry&&wlEntry[wlKey])return wlEntry[wlKey];
  const wlTranslation = a === "ai" ? e.aiTranslation : e.nativeTranslation;
  const wlView = { ...e, translation: wlTranslation ? wlStripCaptionSoundAnnotations(wlTranslation) : undefined };
  if(!wlEntry){wlEntry={};wlViCache.set(e,wlEntry)}
  wlEntry[wlKey]=wlView;
  return wlView;
}function qc(t,e){let r=new Map,rn=new Map;for(let o of Object.values(e))if(o.translation){r.set(o.text,o.translation);let nt=wlNormTrText(o.text);nt&&!rn.has(nt)&&rn.set(nt,o.translation)}let n={};for(let o of t){let s=e[o.id],i=s?.text===o.text?s.translation:r.get(o.text)||rn.get(wlNormTrText(o.text));i&&(n[o.id]=i)}return n}var Xi=new Map,Yi=new Map;function Uv(e,a){let l=(Yi.get(e)??Promise.resolve()).catch(()=>{}).then(a);Yi.set(e,l);let o=()=>{Yi.get(e)===l&&Yi.delete(e)};return l.then(o,o),l}function s0(e){return Array.isArray(e)&&e.length<=5e4&&e.every(a=>typeof a=="string"&&a.length>0&&a.length<100)}async function Uc(e){return[...new Uint8Array(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(e)))].map(a=>a.toString(16).padStart(2,"0")).join("")}async function f0(e){return Uc(JSON.stringify([e.provider,e.baseUrl,e.model,e.temperature,e.reasoningEffort||"none",e.jsonMode]))}
/* @include shared/broker.js {"FN":"c0","SAN_FN":"zr","VALID_IDS_FN":"s0","AI_CALL_FN":"_i","MODEL_HASH_FN":"f0","TEXT_HASH_FN":"Uc","LOOKUP_FN":"qc","TR_FN":"i0","POOL_VAR":"Xi","ANALYZE_FN":"d0"} */
var $o=typeof chrome<"u"&&!!chrome.runtime?.id,Nv=$o?null:new Pi(new Hi);function Ga(e){return $o?chrome.runtime.getURL(e):`/${e}`}async function ra(e){if(!$o)return c0(e,Nv,!0);let a;try{a=await chrome.runtime.sendMessage(e)}catch{throw new Error("\u6269\u5C55\u5DF2\u66F4\u65B0\uFF0C\u8BF7\u5237\u65B0\u8FD9\u4E2A\u89C6\u9891\u9875\u9762")}if(!a?.ok)throw new Error(a?.error||"\u8BF7\u6C42\u672A\u5B8C\u6210");return a.data}function _l(e="library"){$o?ra({type:"app:open",page:e}):window.open(`/app.html#${e}`,"_blank","noopener")}function p0(e){if($o&&location.protocol!=="chrome-extension:"){let t=(l,o)=>{o.id===chrome.runtime.id&&l.type==="wordlight:changed"&&e()};return chrome.runtime.onMessage.addListener(t),()=>chrome.runtime.onMessage.removeListener(t)}if($o){let t=(l,o)=>{o==="local"&&("settings"in l||"words"in l)&&e()};return chrome.storage.onChanged.addListener(t),()=>chrome.storage.onChanged.removeListener(t)}let a=t=>{let l=t.type==="storage"?t.key?.replace("wordlight:",""):t.detail?.key;(!l||l==="settings"||l==="words")&&e()};return window.addEventListener("storage",a),window.addEventListener("wordlight-storage",a),()=>{window.removeEventListener("storage",a),window.removeEventListener("wordlight-storage",a)}}var N0=j(Bc(),1);var w=j(Sa(),1);var ji=e=>e.replace(/<[^>]*>/g,"").replace(/&amp;/g,"&").replace(/&lt;/g,"<").replace(/&gt;/g,">").replace(/&quot;/g,'"').replace(/&#39;/g,"'").replace(/>>/g," ").replace(/\s+/g," ").trim();
/* @include shared/caption-sound-annotations.js */
function Ur(e){let a=wlFilterCaptionSoundCues(e.filter(l=>Number.isFinite(l.start)&&l.end>l.start&&ji(l.text)).map(l=>({...l,text:ji(l.text)})).sort((l,o)=>l.start-o.start)),t=[];for(let l=0;l<a.length;l++){let o=a[l],u=t.at(-1);if(u&&!o.wlSoundBreakBefore&&u.text===o.text&&o.start<=u.end+.15){u.end=Math.max(u.end,o.end);continue}u&&u.end>o.start&&(u.end=o.start),t.push({...o,id:`${Math.round(o.start*1e3)}-${t.length}`})}return t.filter(l=>l.end>l.start)}/* @include player/native-json3.js {"FN":"Hv","REFLOW_FN":"Ur"} */function Nc(e){if(!e.trim())return[];try{let l=JSON.parse(e);return Hv(l)}catch{}if(e.trimStart().startsWith("WEBVTT")||/\d\d:\d\d[.,]\d{3}\s+-->/.test(e))return Hc(e);let a=[],t=/<(text|p)\b([^>]*)>([\s\S]*?)<\/\1>/g;for(let l of e.matchAll(t)){let o=l[2],u=l[1]==="p",r=Number(o.match(u?/\bt="([\d.]+)"/:/\bstart="([\d.]+)"/)?.[1]),n=Number(o.match(u?/\bd="([\d.]+)"/:/\bdur="([\d.]+)"/)?.[1]||(u?2500:2.5));Number.isFinite(r)&&a.push({id:"",start:r/(u?1e3:1),end:(r+n)/(u?1e3:1),text:l[3]})}return Ur(a)}function Hc(e){let a=e.replace(/^\uFEFF/,"").replace(/\r/g,"").split(`
`),t=[];for(let l=0;l<a.length;l++){let o=a[l].match(/((?:\d+:)?\d{2}:\d{2}[.,]\d{3})\s*-->\s*((?:\d+:)?\d{2}:\d{2}[.,]\d{3})/);if(!o)continue;let u=m0(o[1]),r=m0(o[2]),n=[];for(;l+1<a.length&&a[l+1].trim();)n.push(a[++l]);t.push({id:"",start:u,end:r,text:n.join(" ")})}return Ur(t)}function m0(e){return e.replace(",",".").split(":").reduce((a,t)=>a*60+Number(t),0)}


function y0(text) {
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
    const cleaned = ji(raw);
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
      const wlEventText = ji(groups.map((wlGroup) => wlGroup.text).join(""));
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
        distance > Va.maxGap &&
        distance < Va.maxSentenceSeconds &&
        next.start > cue.start &&
        next.start - cue.start <= Va.maxGap &&
        incomplete.test(context)
      ) {
        const separator = nonSpeech.find(
          (segment) =>
            segment.start > previous.start &&
            segment.start < cue.start &&
            segment.end <= cue.start,
        );
        if (separator) {
          previous.text = au(previous.text, cue.text);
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
  if (!timed.length) return tu(Nc(text));
  const unique = [
    ...new Map(
      timed.map((cue) => [`${Math.round(cue.start * 1000)}:${cue.text}`, cue]),
    ).values(),
  ].sort((left, right) => left.start - right.start);
  for (let i = 0; i + 1 < unique.length; i++)
    unique[i].end = Math.min(unique[i].end, unique[i + 1].start);
  const wlRepaired = repairTrailingWords(unique.filter((cue) => cue.end > cue.start));
  return tu([...wlRepaired, ...nonSpeech]);
}


var Va={latinChars:76,latinWords:14,cjkChars:30,maxSeconds:7,maxGap:1.35,maxSentenceChars:360,maxSentenceSeconds:30},h0=/[\u3400-\u9fff]/,Pv=/[A-Za-z0-9]+(?:['’][A-Za-z0-9]+)*(?:-[A-Za-z0-9]+)*/g,_v=/^(?:and|but|or|so|because|although|though|while|if|when|which|that|who|where|as|than|then)$/i,Fv=/^(?:is|are|was|were|be|been|being|of|to|the|a|an|in|on|at|for|with|by|from|as|it|this|that|these|those|and|but|or)$/i,Gv=/[.!?。！？]["'”’)\]]*\s*$/,Vv=/(?:\b(?:Mr|Mrs|Ms|Dr|Prof|Sr|Jr|St|vs)|\b[A-Z])\.$/,g0=typeof Intl.Segmenter=="function"?new Intl.Segmenter("en",{granularity:"sentence"}):void 0,L0=e=>Gv.test(e)&&!Vv.test(e.replace(/["'”’)\]]+\s*$/,""));function Wi(e){return e.match(Pv)?.length??0}function lu(e){let a=e.replace(/\s/g,"");return a?(a.match(/[\u3400-\u9fff]/g)?.length??0)/a.length>=.25:!1}function Pc(e){return lu(e)?{chars:Va.cjkChars,words:Number.POSITIVE_INFINITY}:{chars:Va.latinChars,words:Va.latinWords}}function Fl(e){let a=Pc(e);return e.length<=a.chars&&Wi(e)<=a.words}function Xv(e){let a=Pc(e);return e.length<=Math.floor(a.chars*.8)&&Wi(e)<=Math.floor(a.words*.8)}function Zi(e){return e.replace(/\s/g,"").length}function Ki(e){return lu(e)?Zi(e)<10:Wi(e)<4}function x0(e,a){return Fl(au(e,a))}function au(e,a){if(!e)return a;if(!a)return e;let t=e.at(-1)??"",l=a[0]??"";return(h0.test(t)||/[，。；：、！？]/.test(t))&&h0.test(l)?`${e}${a}`:/[,.;:!?，。；：、)\]】」』”’]/.test(l)?`${e}${a}`:(t===","||t===".")&&/[0-9]/.test(e.at(-2)??"")&&/^[0-9]/.test(l)?`${e}${a}`:`${e} ${a}`}function Yv(e){let a=e.trim();if(!a)return[];let t=a.replace(/["'”’)\]]+\s*$/,""),l=t.match(/[.!?。！？]/g)?.length??0;if(l===0||l===1&&/[.!?。！？]$/.test(t))return[a];if(g0){let u=Array.from(g0.segment(a)).map(({segment:r})=>r.trim()).filter(Boolean);if(u.length)return u}let o=a.split(/(?<=[.!?。！？]["'”’)\]]*)\s+/u).map(u=>u.trim()).filter(Boolean);return o.length?o:[a]}function jv(e){let a=[],t="";for(let l of Array.from(e))t&&(t.length+l.length>Va.cjkChars||/[。！？；]/.test(t.at(-1)))&&(a.push(t.trim()),t=""),t+=l;return t.trim()&&a.push(t.trim()),a}function S0(e){if(Fl(e))return[e];if(lu(e)&&!/\s/.test(e))return eu(qr(jv(e)));let a=e.match(/\S+/g)??[e];if(a.length<2)return[e];let t=Pc(e),l=Math.max(Math.ceil(e.length/t.chars),t.words===Number.POSITIVE_INFINITY?1:Math.ceil(a.length/t.words)),o=Math.max(2,Math.min(6,Math.floor(a.length/3)));for(let u=Math.max(2,l);u<=o;u++){let r=eu(qr(C0(a,u)));if(r.length>1&&r.every(Fl))return r}return eu(qr(C0(a,Math.min(Math.max(2,l),o))))}function C0(e,a){let t=[];for(let u=1;u<a;u++){let r=Math.round(e.length*u/a),n=Math.max(2,Math.floor(e.length/a/2)),i=Math.max(1,(t.at(-1)??0)+1),s=Math.min(Math.max(r,i),e.length-1),p=Number.NEGATIVE_INFINITY;for(let g=Math.max(i,r-n);g<=Math.min(e.length-1,r+n);g++){let d=e[g-1].replace(/[^\w'’-]+$/,""),c=e[g],S=-Math.abs(g-r)*2;/[,;:—–]$/.test(e[g-1])&&(S+=4),_v.test(c.replace(/[^\w'’-]+$/,""))&&(S+=8),Fv.test(d)&&(S-=3),S>p&&(p=S,s=g)}t.push(s)}let l=[],o=0;for(let u of t)u<=o||(l.push(e.slice(o,u).join(" ")),o=u);return l.push(e.slice(o).join(" ")),l.filter(Boolean)}function Qi(e){if(lu(e)&&!/\s/.test(e)){let t=Array.from(e.replace(/\s/g,""));return t.length?{units:t,separator:"",threshold:10}:null}let a=e.match(/\S+/g)??[];return a.length?{units:a,separator:" ",threshold:4}:null}function qr(e){let a=[...e];for(let t=1;t<a.length;t++){let l=Qi(a[t]);if(!l||l.units.length>=l.threshold)continue;let o=Qi(a[t-1]);if(o?.separator===l.separator){for(;l.units.length<l.threshold&&o.units.length>o.threshold;)l.units.unshift(o.units.pop());a[t-1]=o.units.join(o.separator),a[t]=l.units.join(l.separator)}}return a.filter(Boolean)}function eu(e){if(e.length<2)return e;let a=[];for(let t of e){let l=a.at(-1);l&&Ki(t)&&x0(l,t)?a[a.length-1]=au(l,t):a.push(t)}return a.length>1&&Ki(a[0])&&x0(a[0],a[1])&&a.splice(0,2,au(a[0],a[1])),a}function Zv(e){return e.split(/(?<=[,;，、；—–])(?![0-9])/).map(a=>a.trim()).filter(Boolean)}function Kv(e){let a=[...e];for(let t=0;t+1<a.length;t++){let l=Qi(a[t]),o=Qi(a[t+1]);if(!l||!o||l.units.length>=3||l.separator!==o.separator||o.units.length<3)continue;let u=l.separator===" "?8:12,r=!1;for(;l.units.length<u&&o.units.length>2;){let n=[...l.units,o.units[0]].join(l.separator);if(!Fl(n))break;l.units.push(o.units.shift()),r=!0}r&&(a[t]=l.units.join(l.separator),a[t+1]=o.units.join(o.separator))}return a.filter(Boolean)}function Qv(e){if(Fl(e))return[e];let a=Zv(e);if(a.length>1){let t=[],l="";for(let o of a){let u=Fl(o)?[o]:S0(o);for(let r of u){if(!l){l=r;continue}let n=au(l,r);Xv(n)||Ki(l)&&Fl(n)?l=n:(t.push(l),l=r)}}return l&&t.push(l),qr(eu(Kv(eu(t))))}return qr(eu(S0(e)))}function Wv(e,a){let t=e.map(u=>Math.max(1,Zi(u))),l=t.reduce((u,r)=>u+r,0),o=[];for(let u=0;u<e.length;u++){let r=e[u],n=l?a*t[u]/l:0,i=lu(r)&&!/\s/.test(r)?Math.floor(Zi(r)/6):Wi(r),s=i>=6?Math.min(4,Math.floor(i/3),Math.ceil(n/Va.maxSeconds)):1;if(n>Va.maxSeconds&&s>1){let p=Jv(r,s);if(p.length>1&&p.every(g=>!Ki(g))){o.push(...p);continue}}o.push(r)}return o}function Jv(e,a){if(a<2)return[e];if(lu(e)&&!/\s/.test(e)){let u=Array.from(e);if(u.length<a*2)return[e];let r=[],n=0;for(let i=1;i<a;i++){let s=Math.round(u.length*i/a);s<=n||(r.push(u.slice(n,s).join("").trim()),n=s)}return r.push(u.slice(n).join("").trim()),r.filter(Boolean)}let t=e.match(/\S+/g)??[];if(t.length<a*2)return[e];let l=[],o=0;for(let u=1;u<a;u++){let r=Math.round(t.length*u/a);r<=o||(l.push(t.slice(o,r).join(" ")),o=r)}return l.push(t.slice(o).join(" ")),l.filter(Boolean)}
function $v(cues) {
  const sentences = [];
  let current;
  const flush = () => {
    if (current?.text.trim()) sentences.push(current);
    current = undefined;
  };
  const wlSortedCues = [...cues].sort((left, right) => left.start - right.start);
  for (const cue of wlFilterCaptionSoundCues(wlSortedCues)) {
    const text = ji(cue.text);
    if (
      !text ||
      !Number.isFinite(cue.start) ||
      !Number.isFinite(cue.end) ||
      cue.end <= cue.start
    )
      continue;
    if (cue.wlSoundBreakBefore) flush();
    if (current) {
      const combined = au(current.text, text);
      if (
        cue.start - current.end > Va.maxGap ||
        combined.length > Va.maxSentenceChars ||
        cue.end - current.start > Va.maxSentenceSeconds
      )
        flush();
    }
    // Keep the original time interval for each piece of source text. Reflow
    // must not stretch a fast phrase over a later pause or a slower phrase.
    if (!current)
      current = { text: "", start: cue.start, end: cue.end, timings: [], wlSoundBreakBefore: cue.wlSoundBreakBefore };
    current.timings.push({
      offset: Zi(current.text),
      length: Zi(text),
      start: cue.start,
      end: cue.end,
    });
    current.text = au(current.text, text);
    current.end = Math.max(current.end, cue.end);
    if (
      L0(text) ||
      L0(current.text) ||
      current.text.length >= Va.maxSentenceChars ||
      current.end - current.start >= Va.maxSentenceSeconds
    )
      flush();
  }
  flush();
  return sentences;
}

function e1(sentence, pieces) {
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
function tu(e){let a=[],t=new Set;for(let l of $v(e)){let o=Yv(l.text).flatMap(Qv).filter(r=>/[A-Za-z0-9\u3400-\u9fff]/.test(r));if(!o.length||(o=Wv(o,l.end-l.start),!o.length))continue;let u=`sentence-${Math.round(l.start*1e3)}`;for(let r of e1(l,o)){let n=u;for(let s=2;t.has(n);s++)n=`${u}-${s}`;t.add(n);let i=a.at(-1);i&&i.end>r.start&&(i.end=r.start),r.end>r.start&&a.push({...r,id:n})}}return a}function Nr(e,a){let t=0,l=e.length-1,o=-1;for(;t<=l;){let u=t+l>>>1;e[u].start<=a?(o=u,t=u+1):l=u-1}return o>=0&&a<e[o].end?o:-1}function Hr(e){let a=Math.max(0,Math.floor(e));return`${Math.floor(a/60)}:${String(a%60).padStart(2,"0")}`}function Ji(e){return(e.match(/[A-Za-z]+(?:['’][A-Za-z]+)*(?:-[A-Za-z]+)*|[^A-Za-z]+/g)||[]).map(a=>({text:a,word:/^[A-Za-z]/.test(a)}))}var v0={am:"be",is:"be",are:"be",was:"be",were:"be",been:"be",being:"be",has:"have",had:"have",does:"do",did:"do",done:"do","it's":"it","that's":"that","there's":"there","here's":"here","i'm":"i","you're":"you","we're":"we","they're":"they","i've":"have","you've":"have","we've":"have","they've":"have","don't":"do","doesn't":"do","didn't":"do","can't":"can",cannot:"can","won't":"will","isn't":"be","aren't":"be","wasn't":"be","weren't":"be","couldn't":"could","wouldn't":"would","shouldn't":"should","haven't":"have","hasn't":"have","hadn't":"have","let's":"let"},$i=class{constructor(a){this.assetUrl=a;this.ready=fetch(a("dictionary/index.json")).then(t=>{if(!t.ok)throw new Error("\u8BCD\u5178\u7D22\u5F15\u672A\u52A0\u8F7D");return t.json()}).then(t=>{this.index=t})}assetUrl;index={ranks:{},aliases:{}};shards=new Map;pending=new Map;ready;async initialize(){await this.ready}

lemma(value) {
    const word = qi(value);
    if (v0[word]) return v0[word];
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

load(a){if(this.shards.has(a))return Promise.resolve();let t=this.pending.get(a);if(t)return t;let l=fetch(this.assetUrl(`dictionary/${a}.json`)).then(o=>{if(!o.ok)throw new Error("\u8BCD\u5178\u5206\u7247\u52A0\u8F7D\u5931\u8D25");return o.json()}).then(o=>{this.shards.set(a,o)}).finally(()=>this.pending.delete(a));return this.pending.set(a,l),l}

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
    if (v0[word]) return [v0[word]];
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

};var ed=class{constructor(a){this.video=a;a.addEventListener("seeking",this.seeking),a.addEventListener("ratechange",this.rateChanged);for(let t of["play","pause","seeked","loadedmetadata","timeupdate","playing"])a.addEventListener(t,this.update);typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisibility),this.update()}video;cues=[];index=-1;options={hoverPause:!0,autoPause:!1,loop:!1};hovering=!1;hoverCue=null;loopCue=null;lastTime=0;frame=0;running=!1;timer;disposed=!1;wasPaused=!0;hoverProbe;heldIndex=null;pausedBoundary=null;hoverPaused=!1;onChange=()=>{};resync(){this.rateChanged()}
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
hover(a,t){this.resumeFromHover(a),this.hovering=a,this.hoverCue=a&&this.cues[Nr(this.cues,this.video.currentTime)]||null,this.arm()}seek(a,t=!0){let l=this.cues[a];l&&(this.heldIndex=null,this.pausedBoundary=null,this.hoverPaused=!1,this.hoverCue=this.hovering?l:null,this.loopCue=this.options.loop?l:null,this.video.currentTime=l.start+.005,this.index=a,this.lastTime=this.video.currentTime,this.onChange(a,this.video.paused),t&&this.video.play().catch(()=>{}),this.arm())}replay(){let a=this.index;a<0&&(a=this.cues.findLastIndex(t=>t.start<=this.video.currentTime)),this.seek(Math.max(0,a))}previous(){let a=this.index>=0?this.index:this.cues.findLastIndex(t=>t.start<this.video.currentTime);this.seek(Math.max(0,this.index>=0?a-1:a))}next(){let a=this.index>=0?this.index:this.cues.findLastIndex(t=>t.start<this.video.currentTime);this.seek(Math.min(this.cues.length-1,a+1))}toggle(){this.hoverPaused=!1,this.video.paused?this.video.play().catch(()=>{}):this.video.pause()}pause(){this.video.paused||(this.hoverPaused=!1,this.heldIndex=null,clearTimeout(this.timer),this.video.pause())}tick=()=>{if(this.running=!1,!this.disposed&&this.options.enabled!==!1){if(this.video.paused||!this.isVisible()){this.update();return}this.update()}};isVisible(){return typeof document>"u"||!document.hidden}ensureLoop(){this.disposed||this.options.enabled===!1||this.running||this.video.paused||!this.isVisible()||(this.running=!0,this.frame=requestAnimationFrame(this.tick))}onVisibility=()=>{if(!this.disposed&&this.options.enabled!==!1){if(!this.isVisible()){this.running=!1,cancelAnimationFrame(this.frame),this.frame=0;return}this.update()}};
seeking = () => {
    this.hoverPaused = false;
    this.heldIndex = null;
    this.pausedBoundary = null;
    const cue = this.cues[Nr(this.cues, this.video.currentTime)] || null;
    this.hoverCue = this.hovering ? cue : null;
    this.loopCue = this.options.loop ? cue : null;
    this.index = -2;
    this.lastTime = this.video.currentTime;
    this.update();
  };
rateChanged=()=>{this.lastTime=this.video.currentTime,this.update(),this.arm()};update=()=>{if(this.disposed||this.options.enabled===!1)return;let a=this.video.currentTime,t=a-this.lastTime;if(this.video.paused||(this.heldIndex=null,this.hoverPaused=!1),this.hoverProbe){let r=this.hoverProbe();this.resumeFromHover(r),r&&(!this.hovering||!this.hoverCue||a<this.hoverCue.start-.1||a>this.hoverCue.end+.6||this.pausedBoundary===this.hoverCue.id&&a>=this.hoverCue.end)&&(this.hoverCue=this.cues[Nr(this.cues,a)]||null),this.hovering=r}let l=this.cues[this.index],o=this.loopCue||(this.hovering&&this.options.hoverPause?this.hoverCue:null)||(this.options.autoPause?l:null);!this.video.paused&&o&&t>=-.1&&a>=o.end&&(this.options.loop||o.id!==this.pausedBoundary)&&a<o.end+.6&&(this.options.loop?(this.loopCue=o,this.video.currentTime=o.start+.005):(this.heldIndex=this.cues.findIndex(r=>r.id===o.id),this.pausedBoundary=o.id,this.hoverPaused=this.hovering&&this.options.hoverPause&&!this.options.autoPause,this.video.pause()));let u=this.video.paused&&this.heldIndex!==null?this.heldIndex:Nr(this.cues,this.video.currentTime);(u!==this.index||this.wasPaused!==this.video.paused)&&(this.index=u,this.wasPaused=this.video.paused,this.options.loop&&u>=0&&!this.loopCue&&(this.loopCue=this.cues[u]),this.onChange(u,this.video.paused),this.arm()),this.lastTime=this.video.currentTime,this.ensureLoop()};resumeFromHover(a){!a&&this.hoverPaused&&(this.hoverPaused=!1,!this.disposed&&!this.options.autoPause&&this.video.paused&&!this.video.ended&&(this.heldIndex=null,this.video.play().catch(()=>{})))}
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
dispose(){this.disposed=!0,this.running=!1,cancelAnimationFrame(this.frame),clearTimeout(this.timer),typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisibility),this.video.removeEventListener("seeking",this.seeking),this.video.removeEventListener("ratechange",this.rateChanged);for(let a of["play","pause","seeked","loadedmetadata","timeupdate","playing"])this.video.removeEventListener(a,this.update)}};var __wlSpV2=1;/* @include player/speed-engine.js {"CLAMP_FN":"ou","FMT_FN":"T0","CLASS_NAME":"td"} */
/* @include player/speed-ui.js {"FMT_FN":"T0","CLOSE_ICON":"Hl"} */
var k0=j(Sa(),1);var uu=j(Se(),1),ld=(0,k0.memo)(function({cue:a,dictionary:t,saved:l,settings:o,showWord:u,selectWord:r,ready:n}){return(0,uu.jsx)(uu.Fragment,{children:Ji(a.text).map((i,s)=>{if(!i.word)return(0,uu.jsx)("span",{children:i.text},s);let p=t.lemma(i.text),g=l.get(p)?.status,c=g==="learning"?"saved":"";return(0,uu.jsx)("button",{className:`word-token ${c}`,"data-word":i.text,"data-cue-id":a.id,"data-token-idx":s,onFocus:S=>u(i.text,a,S.currentTarget),onClick:S=>r({word:i.text,cue:a,lemma:p,entry:t.lookupSync(i.text),rect:S.currentTarget.getBoundingClientRect(),tokenIdx:s,shiftKey:S.shiftKey}),children:i.text},s)})})});var ft=j(Sa(),1);var O=j(Se(),1);/* @include player/transcript-panel.js {"FN":"M0","REACT_NS":"ft","JSX_NS":"O","TOKEN_COMP":"ld","FMT_TIME":"Hr","RELOAD_ICON":"Wo","REPLAY_ICON":"Dr","LOOP_ICON":"kr","EMPTY_ICON":"Dt","FOLLOW_ICON":"Sr"} */
/* @include player/hover-shortcuts-phrase.js {"TOK_FN":"Ji","PRON_COMP":"Oi","SAVED_ICON":"Ul","SAVE_ICON":"Pa","ARROW_ICON":"Ha","CLOSE_ICON":"Hl"} */
/* @include player/resize-handle.js */
var od=j(Sa(),1),ru=j(Se(),1);function Gl({label:e,value:a,min:t,max:l,unit:o,onChange:u}){let[r,n]=(0,od.useState)(a);return(0,od.useEffect)(()=>n(a),[a]),(0,ru.jsxs)("label",{className:"compact-range",children:[(0,ru.jsxs)("span",{children:[e,(0,ru.jsxs)("b",{children:[r,o]})]}),(0,ru.jsx)("input",{type:"range",min:t,max:l,value:r,onChange:i=>n(Number(i.target.value)),onPointerUp:()=>u(r),onKeyUp:()=>u(r)})]})}var T=j(Se(),1);
/* @include player/word-detail.js {"FN":"D0","SPEAK_FN":"Bv","FMT_TIME":"Hr","PRON_COMP":"Oi","OPEN_PAGE":"_l"} */
var Xa=j(Se(),1);function B0({source:e,onChange:a,translating:t,progress:l,loading:o,label:u,message:r,retry:n}){let i=Math.round(Math.min(1,Math.max(0,l))*100),s=e==="native"?`\u7AD9\u70B9\u8BD1\u6587${u?` \xB7 ${u}`:""}${r?` \xB7 ${r}`:""}${o?" \xB7 \u6B63\u5728\u8BFB\u53D6":" \xB7 \u70B9\u51FB\u91CD\u65B0\u8BFB\u53D6"}`:"\u5207\u6362\u5230\u7AD9\u70B9\u8BD1\u6587",p=t?`AI \u8BD1\u6587 \xB7 \u6B63\u5728\u7FFB\u8BD1 ${i}%`:e==="ai"?"AI \u8BD1\u6587 \xB7 \u70B9\u51FB\u7FFB\u8BD1\u5F53\u524D\u7A97\u53E3":"\u5207\u6362\u5230 AI \u8BD1\u6587\u5E76\u7FFB\u8BD1\u5F53\u524D\u7A97\u53E3";return(0,Xa.jsxs)("div",{className:"translation-source-control",role:"radiogroup","aria-label":"\u5B57\u5E55\u8BD1\u6587\u6765\u6E90",children:[(0,Xa.jsxs)("button",{type:"button",role:"radio","aria-checked":e==="native","aria-label":"\u7AD9\u70B9\u8BD1\u6587","aria-busy":o&&e==="native",title:s,className:`${e==="native"?"selected":""}${r?" has-alert":""}`,onClick:()=>{e==="native"?o||n():a("native")},children:[o&&e==="native"?(0,Xa.jsx)(Fa,{className:"spin",size:12}):(0,Xa.jsx)(Dt,{size:12}),(0,Xa.jsx)("span",{children:"\u7AD9\u70B9"})]}),(0,Xa.jsxs)("button",{type:"button",role:"radio","aria-checked":e==="ai","aria-label":t?`AI \u8BD1\u6587\uFF0C\u6B63\u5728\u7FFB\u8BD1 ${i}%`:"AI \u8BD1\u6587","aria-busy":t,title:p,className:e==="ai"?"selected":"",onClick:()=>a("ai"),children:[t?(0,Xa.jsx)(Fa,{className:"spin",size:12}):(0,Xa.jsx)(la,{size:12}),(0,Xa.jsx)("span",{children:t?`${i}%`:"AI"})]})]})}var E0=j(Sa(),1);var nu=j(Se(),1);function Pr(e,a,t){return Math.min(Math.max(0,e),Math.max(0,a-t-8))}function R0({anchor:e,bottom:a,videoHeight:t,onChange:l,dragging:o}){let u=(0,E0.useRef)(null);return(0,nu.jsx)("button",{className:"subtitle-drag-handle","aria-label":"\u62D6\u52A8\u5B57\u5E55\u4E0A\u4E0B\u79FB\u52A8",title:"\u4E0A\u4E0B\u62D6\u52A8\u5B57\u5E55 \xB7 \u65B9\u5411\u952E\u5FAE\u8C03 \xB7 \u53CC\u51FB\u590D\u4F4D",onPointerDown:r=>{if(r.button!==0)return;r.preventDefault(),r.stopPropagation();let n=e.current?.offsetHeight||140;u.current={y:r.clientY,bottom:a,value:a,height:n},o.current=!0,r.currentTarget.setPointerCapture(r.pointerId)},onPointerMove:r=>{let n=u.current;if(!n)return;r.preventDefault();let i=Pr(n.bottom+n.y-r.clientY,t,n.height);n.value=i,e.current&&(e.current.style.bottom=`${i}px`)},onPointerUp:r=>{let n=u.current;n&&(u.current=null,o.current=!1,r.currentTarget.releasePointerCapture(r.pointerId),r.currentTarget.blur(),l(Math.round(n.value)))},onPointerCancel:()=>{u.current=null,o.current=!1,e.current&&(e.current.style.bottom=`${a}px`)},onLostPointerCapture:()=>{u.current&&(u.current=null,o.current=!1,e.current&&(e.current.style.bottom=`${a}px`))},onDoubleClick:()=>l(Pr(68,t,e.current?.offsetHeight||140)),onKeyDown:r=>{(r.key==="ArrowUp"||r.key==="ArrowDown")&&(r.preventDefault(),r.stopPropagation(),l(Pr(a+(r.key==="ArrowUp"?8:-8),t,e.current?.offsetHeight||140)))},children:(0,nu.jsxs)("svg",{width:10,height:14,viewBox:"0 0 10 14",fill:"currentColor","aria-hidden":"true",children:[(0,nu.jsx)("circle",{cx:3,cy:3,r:1.25}),(0,nu.jsx)("circle",{cx:7,cy:3,r:1.25}),(0,nu.jsx)("circle",{cx:3,cy:7,r:1.25}),(0,nu.jsx)("circle",{cx:7,cy:7,r:1.25}),(0,nu.jsx)("circle",{cx:3,cy:11,r:1.25}),(0,nu.jsx)("circle",{cx:7,cy:11,r:1.25})]})})}/* @include player/translation-scheduler.js */
/* @include shared/zh-tts-chunks.js */
/* @include player/chinese-dubbing.js {"SEND_FN":"ra"} */
/* @include shared/dub-volume-control.js {"REACT_NS":"w","JSX_NS":"y"} */
/* @include player/dub-volume-quick.js */
/* @include player/video-control-bar.js */
var y=j(Se(),1),Vl=new $i(Ga),z0=40,d1=10;function O0({adapter:e,layout:a}){let[t,l]=(0,w.useState)(zr(Pl)),[o,u]=(0,w.useState)([]),[r,n]=(0,w.useState)(Gi(e.cues)),[i,s]=(0,w.useState)(e.tracks),[p,g]=(0,w.useState)(e.message),[d,c]=(0,w.useState)(!1),[S,b]=(0,w.useState)({loading:!!e.nativeLoading,message:e.nativeMessage||"",label:e.nativeLabel||"\u7AD9\u70B9\u8BD1\u6587"}),[B,m]=(0,w.useState)(140),[f,h]=(0,w.useState)(-1),[L,v]=(0,w.useState)(e.video.paused),[z,M]=(0,w.useState)(!0),[E,ie]=(0,w.useState)("transcript"),[N,Ze]=(0,w.useState)(null),[Da,id]=(0,w.useState)(null),[_0,dd]=(0,w.useState)(null),[F0,sd]=(0,w.useState)(!1),[G0,Fc]=(0,w.useState)(""),[fd,V0]=(0,w.useState)(!1),[_r,xa]=(0,w.useState)(""),[cd,iu]=(0,w.useState)(!1),[X0,pd]=(0,w.useState)(0),[Fr,du]=(0,w.useState)(""),[su,Xl]=(0,w.useState)(!1),[wlSpOpen,wlSetSpOpen]=(0,w.useState)(!1),[wlHelpOpen,wlSetHelpOpen]=(0,w.useState)(!1),[wlDubOn,wlSetDubOn]=(0,w.useState)(!1),[wlDubSpeaking,wlSetDubSpeaking]=(0,w.useState)(!1),[wlDubVoice,wlSetDubVoice]=(0,w.useState)(""),wlDubRef=(0,w.useRef)(null),[wlCopiedAll,wlSetCopiedAll]=(0,w.useState)(!1),wlCopyAllTimer=(0,w.useRef)(null),wlTrWorkers=(0,w.useRef)(0),wlTrFastWorkers=(0,w.useRef)(0),wlTrSummary=(0,w.useRef)(""),wlTrPending=(0,w.useRef)(new Set()),wlTrSkipped=(0,w.useRef)(new Set()),wlTrSeekTimer=(0,w.useRef)(null),wlTrLastIdx=(0,w.useRef)(-1),wlHelpPopRef=(0,w.useRef)(null),wlHelpBtnRef=(0,w.useRef)(null),wlPhraseAnchorRef=(0,w.useRef)(null),wlSuppressClickUntil=(0,w.useRef)(0),[wlHud,wlSetHud]=(0,w.useState)(null),[wlBoosting,wlSetBoosting]=(0,w.useState)(!1),[wlLiveRate,wlSetLiveRate]=(0,w.useState)(1),wlSpPopRef=(0,w.useRef)(null),wlSpBtnRef=(0,w.useRef)(null),wlSpSaveTimer=(0,w.useRef)(null),[Ke,Y0]=(0,w.useState)({left:0,top:0,width:0,height:0}),[Gc,j0]=(0,w.useState)({left:0,top:0}),[md,Z0]=(0,w.useState)(!!document.fullscreenElement),[wlPlayerBox,wlSetPlayerBox]=(0,w.useState)(null),[wlNativePeek,wlSetNativePeek]=(0,w.useState)(!1),X=(0,w.useMemo)(()=>new ed(e.video),[e]),hd=(0,w.useRef)(null),Ya=(0,w.useRef)(r);Ya.current=r;let Ne=(0,w.useRef)(t);Ne.current=t;let ja=(0,w.useRef)(0),Et=(0,w.useRef)(!1),gd=(0,w.useRef)(!1),fu=(0,w.useRef)(0),Gr=(0,w.useRef)(!1),Yl=(0,w.useRef)(void 0),Vc=(0,w.useRef)(null),Ld=(0,w.useRef)(null),xd=(0,w.useRef)(!1),Sd=(0,w.useRef)(null),cu=(0,w.useRef)(null),pu=(0,w.useRef)(null);(0,w.useEffect)(()=>{if(!su)return;let x=A=>{let q=A.composedPath();cu.current&&q.includes(cu.current)||pu.current&&q.includes(pu.current)||Xl(!1)},I=A=>{A.key==="Escape"&&Xl(!1)},k=A=>{let q=A.composedPath();cu.current&&q.includes(cu.current)||pu.current&&q.includes(pu.current)||Xl(!1)};return document.addEventListener("pointerdown",x,!0),document.addEventListener("keydown",I,!0),document.addEventListener("focusin",k,!0),()=>{document.removeEventListener("pointerdown",x,!0),document.removeEventListener("keydown",I,!0),document.removeEventListener("focusin",k,!0)}},[su]),(0,w.useEffect)(()=>X.setHoverProbe(()=>Ne.current.enabled&&(gd.current||xd.current)),[X]),(0,w.useEffect)(()=>{let x=Sd.current;if(!x)return;let wlLeaveTimer=0,wlWordOrCard=el=>!!el?.closest(".caption-anchor .word-token, .caption-anchor .hover-card"),I=A=>{let q=A.target instanceof Element?A.target:null;if(wlWordOrCard(q)){clearTimeout(wlLeaveTimer),xd.current=!0}else if(xd.current){clearTimeout(wlLeaveTimer),wlLeaveTimer=setTimeout(()=>{xd.current=!1,X.update?.()},120)}},k=A=>{let q=A.target instanceof Element?A.target:null,me=A.relatedTarget instanceof Element?A.relatedTarget:null;wlWordOrCard(q)&&!wlWordOrCard(me)&&(clearTimeout(wlLeaveTimer),wlLeaveTimer=setTimeout(()=>{xd.current=!1,X.update?.()},120))};return x.addEventListener("pointerover",I,!0),x.addEventListener("pointerout",k,!0),()=>{clearTimeout(wlLeaveTimer),x.removeEventListener("pointerover",I,!0),x.removeEventListener("pointerout",k,!0)}},[X]),(0,w.useEffect)(()=>{ja.current++,iu(!1),Et.current=!1,wlTrWorkers.current=0,wlTrFastWorkers.current=0,wlTrSummary.current="",wlTrPending.current.clear(),wlTrSkipped.current.clear(),clearTimeout(wlTrSeekTimer.current)},[t.enabled,t.model.enabled,t.model.model,t.model.baseUrl,t.model.reasoningEffort,t.model.provider,t.model.temperature,t.model.jsonMode]);let mu=(0,w.useMemo)(()=>new Map(o.map(x=>[x.id,x])),[o]),Vr=(0,w.useMemo)(()=>r.map(x=>Vi(x,t.translationSource)),[r,t.translationSource]),jl=Vr[f],Cd=(0,w.useMemo)(()=>r.map(x=>`${x.id}:${x.text}`).join(`
`),[r]),yd=[t.model.provider,t.model.baseUrl,t.model.model,t.model.reasoningEffort,t.model.temperature,t.model.jsonMode].join("|"),vd=(0,w.useRef)(null),Id=Pr(t.subtitleBottom,Ke.height,B);
const [wlDubVolume, wlChangeDubVolume] = wlUseDubVolume(t.tts?.duckVolume, ra, l, xa);
(0,w.useEffect)(()=>{let wlD=wlCreateChineseDubber(e.video,{ttsConfig:Ne.current?.tts,getLoop:()=>!!Ne.current?.loop,getPauseLock:()=>!!(Ne.current?.autoPause||X.hovering||X.hoverPaused),onNotice:xa,onStateChange:st=>{wlSetDubSpeaking(!!st.speaking);if(st.voiceName)wlSetDubVoice(st.voiceName)}});return wlDubRef.current=wlD,()=>{wlD.dispose(),wlDubRef.current=null}},[e.video]),(0,w.useEffect)(()=>{wlDubRef.current?.setTtsConfig({...t.tts,duckVolume:wlDubVolume})},[t.tts,wlDubVolume]),(0,w.useEffect)(()=>{!t.enabled&&wlDubOn&&(wlSetDubOn(!1),wlDubRef.current?.setEnabled(!1,[],-1))},[t.enabled,wlDubOn]),(0,w.useEffect)(()=>{wlDubRef.current?.syncCue(Vr,f)},[Vr,f,wlDubOn]);let wlToggleDub=()=>{let next=!wlDubOn;wlSetDubOn(next);let dub=wlDubRef.current;if(next){dub?.setTtsConfig({...t.tts,duckVolume:wlDubVolume});dub?.setEnabled(!0,Vr,f);let info=dub?.getEngineInfo?.(),hasZh=Vr.some(c=>!!wlCueZhText(c)),engLabel=info?.engine==="volcengine"?"豆包 3.0 语音":info?.engine==="edge-neural"?"微软神经语音":"在线中文语音",dvPct=wlDubVolume,volLabel=dvPct===0?"原声已静音":dvPct>=100?"保留原声":`原声 ${dvPct}%`;hasZh?xa(`已开启听中文（${engLabel} · ${volLabel}）`):xa(t.translationSource==="native"&&S.loading?"已开启听中文 · 译文加载后自动朗读":"已开启听中文 · 暂无中文译文，请先切换顶部「AI」翻译")}else dub?.setEnabled(!1,Vr,f),xa("已关闭听中文 · 临时语音缓存已清理")};(0,w.useEffect)(()=>{let x=!0,wlSettingsRefresh=0;
const I=()=>{
  const wlRequest=++wlSettingsRefresh;
  return Promise.all([ra({type:"settings:get"}),ra({type:"words:list"})])
    .then(([A,q])=>{if(x&&wlRequest===wlSettingsRefresh){l(A);u(q);c(!0)}})
    .catch(A=>{if(x&&wlRequest===wlSettingsRefresh)xa(A.message)});
};
I();let k=p0(()=>{I()});return()=>{x=!1,k()}},[]),(0,w.useEffect)(()=>{Vl.initialize().then(()=>V0(!0)).catch(()=>xa("\u79BB\u7EBF\u8BCD\u5178\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u91CD\u65B0\u52A0\u8F7D\u6269\u5C55"))},[]),(0,w.useEffect)(()=>{let x=e.cues,I=A=>A.map(q=>`${q.id}:${q.start}:${q.end}:${q.text}`).join(`
`),k=I(e.cues);return e.onChange=()=>{if(!Gr.current&&e.cues.length&&e.cues!==x){x=e.cues,n(q=>{let me=new Map(q.map(de=>[de.id,de])),le=new Map(q.filter(de=>de.aiTranslation).map(de=>[de.text,de.aiTranslation]));return Gi(e.cues).map(de=>{let ct=me.get(de.id),se=ct?.text===de.text?ct.aiTranslation:void 0;return{...de,aiTranslation:se??le.get(de.text)}})});let A=I(e.cues);A!==k&&(k=A,X.setCues(e.cues))}b({loading:!!e.nativeLoading,message:e.nativeMessage||"",label:e.nativeLabel||"\u7AD9\u70B9\u8BD1\u6587"}),s([...e.tracks]),g(e.message)},X.onChange=(A,q)=>{h(A),v(q)},e.cues.length&&(n(Gi(e.cues)),X.setCues(e.cues)),()=>{e.onChange=()=>{},X.dispose(),ja.current++,fu.current++,clearTimeout(Yl.current),wlTrWorkers.current=0,wlTrFastWorkers.current=0,wlTrSummary.current="",wlTrPending.current.clear(),clearTimeout(wlTrSeekTimer.current)}},[e,X]),(0,w.useEffect)(()=>{X.configure({enabled:t.enabled,hoverPause:t.enabled&&t.hoverPause,autoPause:t.enabled&&t.autoPause,loop:t.enabled&&t.loop})},[t.enabled,t.hoverPause,t.autoPause,t.loop,X]),(0,w.useEffect)(()=>{a.set(z,t.sidebarWidth,t.enabled,t.bottomControls!==!1,wlNativePeek)},[z,t.sidebarWidth,t.enabled,t.bottomControls,wlNativePeek,a]),(0,w.useEffect)(()=>{wlSetNativePeek(!1)},[e.source.id,t.bottomControls]),(0,w.useEffect)(()=>{if(e.source.platform!=="demo")return;let hide=!!(t.enabled&&t.bottomControls!==!1);e.video.controls=!hide,e.video.style.cursor=hide?"pointer":"";if(!hide)return;let onClick=()=>X.toggle();return e.video.addEventListener("click",onClick),()=>{e.video.removeEventListener("click",onClick),e.video.controls=!0,e.video.style.cursor=""}},[e,X,t.enabled,t.bottomControls]),(0,w.useEffect)(()=>{let x=Ld.current;if(!x)return;let I=new ResizeObserver(()=>m(x.offsetHeight));return I.observe(x),m(x.offsetHeight),()=>I.disconnect()},[Ke.height,t.enabled,t.showCaptions]),(0,w.useEffect)(()=>{t.enabled&&t.translationSource==="native"&&r.length&&!Gr.current&&e.loadNativeTranslation?.()},[e,Cd,t.enabled,t.translationSource]),(0,w.useEffect)(()=>{if(!d||!r.length)return;let x=!0,I=Ya.current,k=vd.current!==null&&vd.current!==yd;return vd.current=yd,k&&(n(A=>A.map(q=>({...q,aiTranslation:void 0}))),du("")),ra({type:"ai:translations:get",videoId:e.source.id,cues:I.map(({id:A,text:q})=>({id:A,text:q}))}).then(A=>{x&&(n(q=>q.map(me=>A[me.id]?{...me,aiTranslation:A[me.id]}:me)),pd(Math.min(1,Object.keys(A).length/Math.max(1,I.length))))}).catch(A=>{x&&du(A.message)}),()=>{x=!1}},[d,e,Cd,yd]),(0,w.useEffect)(()=>{let x=()=>{let isFs=!!document.fullscreenElement,se=e.video.getBoundingClientRect();Y0(pt=>isFs?pt.left===se.left&&pt.top===se.top&&pt.width===se.width&&pt.height===se.height?pt:{left:se.left,top:se.top,width:se.width,height:se.height}:pt.width===se.width&&pt.height===se.height?pt:{...pt,width:se.width,height:se.height});let Ba=Math.round(se.left+window.scrollX),Ea=Math.round(se.top+window.scrollY);j0(pt=>pt.left===Ba&&pt.top===Ea?pt:{left:Ba,top:Ea});let wlPel=e.video.closest("#movie_player, .demo-video-wrap")||e.video,wlPr=wlPel.getBoundingClientRect(),wlPl=Math.round(wlPr.left+window.scrollX),wlPt=Math.round(wlPr.top+window.scrollY),wlW=Math.round(wlPr.width),wlH=Math.round(wlPr.height);wlSetPlayerBox(pt=>isFs?pt&&pt.left===wlPr.left&&pt.top===wlPr.top&&pt.width===wlW&&pt.height===wlH?pt:{left:wlPr.left,top:wlPr.top,width:wlW,height:wlH,pageLeft:wlPl,pageTop:wlPt}:pt&&pt.width===wlW&&pt.height===wlH&&pt.pageLeft===wlPl&&pt.pageTop===wlPt?pt:{left:wlPr.left,top:wlPr.top,width:wlW,height:wlH,pageLeft:wlPl,pageTop:wlPt})},I=0,k=()=>{cancelAnimationFrame(I),I=requestAnimationFrame(x)},A=()=>{Z0(!!document.fullscreenElement),k()},q=new ResizeObserver(k);q.observe(e.video);let me=e.video.closest(".html5-video-player, .demo-video-wrap"),le=new ResizeObserver(k);me&&le.observe(me),window.addEventListener("resize",k),window.addEventListener("scroll",k,{passive:!0}),window.addEventListener("orientationchange",k),document.addEventListener("fullscreenchange",A),document.addEventListener("yt-navigate-finish",k),document.addEventListener("yt-page-data-updated",k),document.addEventListener("yt-player-updated",k);let de=[0,80,200,450,900,1600].map(se=>window.setTimeout(k,se)),ct=window.setInterval(()=>{!document.hidden&&Ne.current.enabled&&k()},1e3);return x(),()=>{q.disconnect(),le.disconnect(),de.forEach(clearTimeout),clearInterval(ct),cancelAnimationFrame(I),window.removeEventListener("resize",k),window.removeEventListener("scroll",k),window.removeEventListener("orientationchange",k),document.removeEventListener("fullscreenchange",A),document.removeEventListener("yt-navigate-finish",k),document.removeEventListener("yt-page-data-updated",k),document.removeEventListener("yt-player-updated",k)}},[e]),(0,w.useEffect)(()=>{!fd||!r.length||Vl.prefetch(r.slice(Math.max(0,f-2),Math.max(15,f+10)).flatMap(x=>Ji(x.text).filter(I=>I.word).map(I=>I.text))).catch(()=>{})},[fd,r,f]),(0,w.useEffect)(()=>{if(!_r)return;let x=setTimeout(()=>xa(""),3200);return()=>clearTimeout(x)},[_r]);let Le=(0,w.useCallback)(x=>{l(I=>({...I,...x})),ra({type:"settings:set",patch:x}).then(()=>ra({type:"settings:get"})).then(l).catch(I=>xa(I.message))},[]);(0,w.useEffect)(()=>{let x=I=>{if(!Ne.current.enabled||I.repeat||I.altKey||I.ctrlKey||I.metaKey)return;let k=I.composedPath()[0];if(k?.isContentEditable||/INPUT|TEXTAREA|SELECT/.test(k?.tagName)||k?.closest('[role="textbox"]'))return;let A=I.key.toLowerCase(),q={a:()=>X.previous(),s:()=>X.replay(),d:()=>X.next(),w:()=>X.toggle(),q:()=>Le({autoPause:!Ne.current.autoPause}),l:()=>Le({loop:!Ne.current.loop})};q[A]&&(I.preventDefault(),I.stopImmediatePropagation(),q[A]())};return window.addEventListener("keydown",x,!0),()=>window.removeEventListener("keydown",x,!0)},[X,Le]),(0,w.useEffect)(()=>{if(!wlSpOpen)return;let x=A=>{let q=A.composedPath();wlSpPopRef.current&&q.includes(wlSpPopRef.current)||wlSpBtnRef.current&&q.includes(wlSpBtnRef.current)||wlSetSpOpen(!1)},I=A=>{A.key==="Escape"&&wlSetSpOpen(!1)};return document.addEventListener("pointerdown",x,!0),document.addEventListener("keydown",I,!0),()=>{document.removeEventListener("pointerdown",x,!0),document.removeEventListener("keydown",I,!0)}},[wlSpOpen]),(0,w.useEffect)(()=>{let x=new td(e.video,{...Ne.current.speed,enabled:!!(Ne.current.enabled&&Ne.current.speed.enabled)},{onToast:xa,onHudChange:wlSetHud,onBoostChange:(b,rt)=>{wlSetBoosting(b),wlSetLiveRate(rt)},onBaseSpeedChange:I=>{let k={...Ne.current.speed,baseSpeed:I};wlSetLiveRate(I),l(A=>({...A,speed:k})),clearTimeout(wlSpSaveTimer.current),wlSpSaveTimer.current=setTimeout(()=>{ra({type:"settings:set",patch:{speed:k}}).catch(()=>{})},220)},onRateApplied:()=>X.resync()});return hd.current=x,()=>{clearTimeout(wlSpSaveTimer.current),x.dispose(),hd.current=null}},[e,X]),(0,w.useEffect)(()=>{hd.current?.setSettings({...t.speed,enabled:!!(t.enabled&&t.speed.enabled)}),wlBoosting||wlSetLiveRate(ou(t.speed.baseSpeed))},[t.enabled,t.speed,wlBoosting]);let bd=(0,w.useCallback)((x,I,k)=>{clearTimeout(Yl.current),I=Vi(I,Ne.current.translationSource);let A=Vl.lemma(x),q={word:x,cue:I,lemma:A,entry:Vl.lookupSync(x),rect:k.getBoundingClientRect()};Ze(q),X.hover(!0,I),q.entry||Vl.lookup(x).then(me=>Ze(le=>le?.word===x&&le.cue.id===I.id?{...le,entry:me}:le))},[X]),Xc=(0,w.useCallback)(()=>{clearTimeout(Yl.current),Yl.current=setTimeout(()=>{Ze(null),gd.current||X.hover(!1)},120)},[X]);(0,w.useEffect)(()=>{if(!wlHelpOpen)return;let x=A=>{let q=A.composedPath();wlHelpPopRef.current&&q.includes(wlHelpPopRef.current)||wlHelpBtnRef.current&&q.includes(wlHelpBtnRef.current)||wlSetHelpOpen(!1)},I=A=>{A.key==="Escape"&&wlSetHelpOpen(!1)};return document.addEventListener("pointerdown",x,!0),document.addEventListener("keydown",I,!0),()=>{document.removeEventListener("pointerdown",x,!0),document.removeEventListener("keydown",I,!0)}},[wlHelpOpen]),(0,w.useEffect)(()=>{let x=Sd.current;if(!x)return;let I="",drag=null;let paintDrag=()=>{if(!drag)return;let lo=Math.min(drag.startIdx,drag.endIdx),hi=Math.max(drag.startIdx,drag.endIdx);drag.scope.querySelectorAll(".word-token").forEach(btn=>{let idx=Number(btn.dataset.tokenIdx);btn.classList.toggle("is-phrase-picking",drag.moved&&idx>=lo&&idx<=hi)})};let clearDrag=()=>{drag?.scope?.querySelectorAll(".word-token.is-phrase-picking").forEach(btn=>btn.classList.remove("is-phrase-picking"));drag=null};let onDown=q=>{if(q.button!==0||q.shiftKey)return;let me=q.target instanceof Element?q.target:null;let le=me?.closest(".word-token");if(!le)return;let scope=le.closest(".caption-line.original-line, .cue-original");if(!scope)return;drag={cueId:le.dataset.cueId,startIdx:Number(le.dataset.tokenIdx),endIdx:Number(le.dataset.tokenIdx),scope,moved:!1}};let onUp=()=>{if(!drag)return;let d=drag;clearDrag();if(d.moved&&d.startIdx!==d.endIdx){wlSuppressClickUntil.current=Date.now()+260;let cue=Ya.current.find(Ea=>Ea.id===d.cueId);let phrase=cue&&wlBuildPhrase(cue.text,d.startIdx,d.endIdx);if(phrase){let rect=d.scope.getBoundingClientRect();Yc({word:phrase,cue:Vi(cue,Ne.current.translationSource),lemma:qi(phrase),isPhrase:!0,entry:null,rect})}}};let k=q=>{let me=q.target instanceof Element?q.target:null;if(drag){let le=me?.closest(".word-token");if(le&&le.dataset.cueId===drag.cueId&&drag.scope.contains(le)){let idx=Number(le.dataset.tokenIdx);if(idx!==drag.endIdx){drag.endIdx=idx;if(idx!==drag.startIdx){drag.moved=!0;Ze(null)}paintDrag()}}return}if(me?.closest(".hover-card")){clearTimeout(Yl.current);return}let le=me?.closest(".word-token");if(!le)return;let de=le.dataset.word,ct=le.dataset.cueId,se=`${ct}:${de}`;if(!de||se===I)return;let Ba=Ya.current.find(Ea=>Ea.id===ct);Ba&&(I=se,bd(de,Ba,le))},A=q=>{if(drag)return;let me=q.target instanceof Element?q.target:null;if((q.relatedTarget instanceof Element?q.relatedTarget:null)?.closest(".hover-card")){clearTimeout(Yl.current);return}me?.closest(".word-token,.hover-card")&&(I="",Xc())};return x.addEventListener("pointerdown",onDown,!0),window.addEventListener("pointerup",onUp,!0),window.addEventListener("pointercancel",clearDrag,!0),x.addEventListener("pointerover",k,!0),x.addEventListener("pointermove",k,!0),x.addEventListener("pointerout",A,!0),()=>{clearDrag(),x.removeEventListener("pointerdown",onDown,!0),window.removeEventListener("pointerup",onUp,!0),window.removeEventListener("pointercancel",clearDrag,!0),x.removeEventListener("pointerover",k,!0),x.removeEventListener("pointermove",k,!0),x.removeEventListener("pointerout",A,!0)}},[bd,Xc]);let Yc=(0,w.useCallback)(x=>{
        if(!x.isPhrase&&Date.now()<wlSuppressClickUntil.current)return;
        if(!x.isPhrase&&x.shiftKey&&x.tokenIdx!=null){
          let anc=wlPhraseAnchorRef.current;
          if(anc&&anc.cueId===x.cue.id&&anc.tokenIdx!==x.tokenIdx){
            let ph=wlBuildPhrase(x.cue.text,anc.tokenIdx,x.tokenIdx);
            wlPhraseAnchorRef.current=null;
            if(ph){x={word:ph,cue:x.cue,lemma:qi(ph),isPhrase:!0,entry:null,rect:x.rect}}
          }else{
            wlPhraseAnchorRef.current={cueId:x.cue.id,tokenIdx:x.tokenIdx};
            xa("已选短语起点，再按住 Shift 点击终点词即可解析短语");
            return;
          }
        }else if(!x.isPhrase&&x.tokenIdx!=null){
          wlPhraseAnchorRef.current={cueId:x.cue.id,tokenIdx:x.tokenIdx};
        }
        ++fu.current,
        dd(null),
        Fc(""),
        sd(Ne.current.model.configured && Ne.current.model.enabled),
        id({ ...x, detailRevision: fu.current }),
        M(!0),
        ie("word"),Ze(null),X.hover(!0,X.cues[X.index]),X.pause(),x.isPhrase||x.entry||Vl.lookup(x.word).then(I=>id(k=>k?.word===x.word&&k.cue.id===x.cue.id?{...k,entry:I}:k))},[X]),jc=async x=>{try{let I=mu.get(x.lemma),k=Vi(Ya.current.find(q=>q.id===x.cue.id)||x.cue,Ne.current.translationSource),_fullCtx=wlResolveSentence(Ya.current.map(q=>Vi(q,Ne.current.translationSource)),k,x.word),_fullCue={...k,text:_fullCtx.text,translation:_fullCtx.translation||k.translation,start:_fullCtx.start,end:_fullCtx.end},_aiDef=Da?.word===x.word&&_0?(_0.definitions?.length?_0.definitions.map(d=>(d.partOfSpeech?`${d.partOfSpeech} `:"")+d.meaning).join("\n"):(_0.context?.partOfSpeech?`${_0.context.partOfSpeech} `:"")+(_0.context?.meaning||"")):"",_entry=x.entry||(_aiDef?{phonetic:"",translation:_aiDef}:null),A=I?{...I,definition:I.definition||_aiDef,contexts:[Ui(_fullCue,e.source)],updatedAt:Date.now()}:{...zc(x.word,x.lemma,_entry,Ui(_fullCue,e.source)),tags:x.isPhrase||/\s/.test(x.word)?["短语"]:[]};await ra({type:"words:save",word:A}),u(await ra({type:"words:list"})),xa(I?"已保存这句新的学习语境":x.isPhrase?"已收藏短语，连同这句话一起":"已收藏，连同这句话一起")}catch(I){xa(I.message)}},K0=async x=>{let I=mu.get(x.lemma)||zc(x.word,x.lemma,x.entry,Ui(x.cue,e.source));await ra({type:"words:save",word:{...I,status:I.status==="known"?"learning":"known"}}),u(await ra({type:"words:list"}))},wd=(0,w.useCallback)(async x=>{let I=++fu.current;if(dd(null),Fc(""),!Ne.current.model.configured||!Ne.current.model.enabled){sd(!1);return}sd(!0);let k=wlResolveSentence(Ya.current,x.cue,x.word);try{let A=await ra({type:"ai:analyze",word:x.word,sentence:k.text,previous:k.previousText,next:k.nextText});if(I===fu.current)return A}catch(A){I===fu.current&&Fc(A.message)}finally{I===fu.current&&sd(!1)}},[]);(0,w.useEffect)(()=>{let x=!0;return Da&&wd(Da).then(I=>{x&&I&&dd(I)}),()=>{x=!1}},[Da?.detailRevision,wd]);let wlDispatchRef=(0,w.useRef)(null);
  let wlLaunchBatch=(0,w.useCallback)((plan,gen,manualTrigger=!1)=>{
    let mode=Array.isArray(plan)?"rolling":(plan?.mode||"rolling");
    let batch=Array.isArray(plan)?plan:(plan?.batch||[]);
    let chainNext=Array.isArray(plan)?!1:!!plan?.chainNext;
    if(!batch.length)return;
    wlTrWorkers.current++;
    if(mode==="fast")wlTrFastWorkers.current++;
    Et.current=!0;
    iu(!0);
    for(let c of batch)wlTrPending.current.add(c.id);
    let wlPrevCtx=wlCollectPrevContext(Ya.current,batch);
    let wlTitle=(e.source.title||"").slice(0,120);
    let wlChannel=(e.source.channel||"").slice(0,60);
    let hadError=!1,gotCount=0;
    ra({type:"ai:translate",cues:batch.map(({id:cid,text:txt})=>({id:cid,text:txt})),videoId:e.source.id,videoTitle:wlTitle,videoChannel:wlChannel,summary:wlTrSummary.current,prevContext:wlPrevCtx,wantSummary:!0}).then(res=>{
      if(gen!==ja.current)return;
      if(typeof res?.summary==="string"&&res.summary.trim())wlTrSummary.current=res.summary.trim();
      let tr=res?.translations||{};
      gotCount=Object.keys(tr).length;
      if(gotCount){
        n(prev=>{
          let next=prev.map(c=>tr[c.id]?{...c,aiTranslation:tr[c.id]}:c);
          Ya.current=next;
          let done=next.reduce((acc,c)=>acc+(c.aiTranslation?1:0),0);
          pd(next.length?done/next.length:0);
          return next;
        });
      }
      if(res?.error){
        hadError=!0;
        let all=Ya.current,done=all.filter(c=>c.aiTranslation||tr[c.id]).length;
        du(`已保存 ${done}/${all.length} 句。${res.error}。继续时只翻译缺失的句子。`);
      }else{
        for(let c of batch)if(!tr[c.id])wlTrSkipped.current.add(c.id);
      }
    }).catch(err=>{
      hadError=!0;
      if(gen!==ja.current)return;
      let all=Ya.current,done=all.filter(c=>c.aiTranslation).length;
      du(`已保存 ${done}/${all.length} 句。${err.message}；可继续补译，不会从头开始。`);
    }).finally(()=>{
      for(let c of batch)wlTrPending.current.delete(c.id);
      if(gen!==ja.current)return;
      wlTrWorkers.current=Math.max(0,wlTrWorkers.current-1);
      if(mode==="fast")wlTrFastWorkers.current=Math.max(0,wlTrFastWorkers.current-1);
      if(wlTrWorkers.current===0){
        Et.current=!1;
        iu(!1);
      }
      // Never auto-chain after an error or empty batch (prevents infinite retry storms!)
      if(hadError||gotCount===0)return;
      let st=Ne.current;
      if(st.enabled&&st.translationSource==="ai"&&st.model.enabled&&st.model.configured){
        if(mode==="fast"&&chainNext&&(manualTrigger||(st.model.autoTranslate&&!X.video?.paused))){
          setTimeout(()=>wlDispatchRef.current?.(!1,{chainFromFast:!0}),0);
        }else if(st.model.autoTranslate){
          setTimeout(()=>wlDispatchRef.current?.(!1),0);
        }
      }
    });
  },[e,X]);
  let Xr=(0,w.useCallback)((manual=!1,extraOpts={})=>{
    let st=Ne.current;
    if(!st.model.enabled){manual&&xa("请先在 AI 模型设置中启用翻译与解析");return}
    if(!st.model.configured){manual&&_l("model");return}
    if(manual){
      du("");
      wlTrSkipped.current.clear();
      st.translationSource!=="ai"&&Le({translationSource:"ai",showTranslation:!0});
    }
    let all=Ya.current;
    if(!all.length)return;
    let anchor=Math.max(0,X.index>=0?X.index:0);
    let doneCount=all.reduce((acc,c)=>acc+(c.aiTranslation?1:0),0);
    pd(doneCount/all.length);
    let gen=ja.current;
    let wlBlocked=wlTrSkipped.current.size?new Set([...wlTrPending.current,...wlTrSkipped.current]):wlTrPending.current;
    let plan=wlPlanNextTranslationBatch(all,anchor,wlBlocked,{
      manual,
      autoTranslate:!!st.model.autoTranslate,
      videoPaused:!!X.video?.paused,
      activeWorkers:wlTrWorkers.current,
      maxConcurrent:WL_TR_MAX_CONCURRENT,
      fastInFlight:wlTrFastWorkers.current>0,
      chainFromFast:!!extraOpts?.chainFromFast,
    });
    if(plan&&plan.batch.length){
      wlLaunchBatch(plan,gen,manual);
    }
  },[X,Le,wlLaunchBatch]);
  wlDispatchRef.current=Xr;
  let wlToggleCueLoop=(0,w.useCallback)(idx=>{let next=!(Ne.current.loop&&X.index===idx);X.seek(idx),X.video?.paused&&X.toggle(),Le({loop:next})},[X,Le]);
  let wlReloadCaptions=(0,w.useCallback)(x=>{Gr.current=!1,e.load(x)},[e]);
  let wlManualTranslate=(0,w.useCallback)(()=>{Xr(!0)},[Xr]);
  (0,w.useEffect)(()=>{
    if(!t.enabled||t.translationSource!=="ai"||!t.model.enabled||!t.model.autoTranslate||!t.model.configured||!r.length)return;
    let anchor=f>=0?f:0;
    let jumped=wlTrLastIdx.current>=0&&Math.abs(anchor-wlTrLastIdx.current)>2;
    wlTrLastIdx.current=anchor;
    if(Fr){
      if(!jumped)return;
      du("");
    }
    let all=Ya.current;
    let wlBlocked=wlTrSkipped.current.size?new Set([...wlTrPending.current,...wlTrSkipped.current]):wlTrPending.current;
    let covered=wlCountCoveredAhead(all,anchor,wlBlocked,WL_TR_LOOKAHEAD_CAP);
    if(covered>=WL_TR_LOOKAHEAD_TRIGGER)return;
    clearTimeout(wlTrSeekTimer.current);
    if(jumped){
      // 320ms seek debounce: rapid timeline scrubbing only translates the final destination!
      wlTrSeekTimer.current=setTimeout(()=>Xr(!1),WL_TR_SEEK_DEBOUNCE);
    }else{
      Xr(!1);
    }
    return()=>clearTimeout(wlTrSeekTimer.current);
  },[f,Cd,Fr,t.enabled,t.translationSource,t.model.enabled,t.model.autoTranslate,t.model.configured,r.length,Xr]);let Q0=async x=>{if(!x)return;if(x.size>8e6){xa("\u5B57\u5E55\u6587\u4EF6\u8BF7\u5C0F\u4E8E 8MB");return}let I=tu(Hc(await x.text()));if(!I.length){xa("\u672A\u627E\u5230\u5B57\u5E55\u65F6\u95F4\u8F74\uFF0C\u8BF7\u9009\u62E9 SRT \u6216 VTT \u6587\u4EF6");return}ja.current++,iu(!1),Et.current=!1,Gr.current=!0,e.cues=I,X.setCues(I),n(I),id(null),Ze(null),ie("transcript"),g(""),xa(`\u5DF2\u5BFC\u5165 ${I.length} \u6761\u5B57\u5E55`)},Zc={dictionary:Vl,saved:mu,settings:t,showWord:bd,selectWord:Yc,ready:fd},Td=N?mu.get(N.lemma):void 0;(0,w.useEffect)(()=>{e.source.platform==="demo"&&(document.documentElement.dataset.theme=t.uiTheme==="dark"?"dark":"light",document.documentElement.dataset.palette=t.uiPalette||"cobalt")},[e.source.platform,t.uiTheme,t.uiPalette]);let W0={"--original-size":`${t.originalSize}px`,"--translated-size":`${t.translatedSize}px`,"--original-font":t.originalFont,"--translated-font":t.translatedFont,"--original-weight":t.originalWeight,"--translated-weight":t.translatedWeight,"--caption-bg":`rgba(14,17,22,${t.backgroundOpacity/100})`,"--scrim-opacity":t.backgroundOpacity/100,"--cinema-text":t.cinemaTextColor||"#ffffff","--cinema-outline":t.cinemaOutlineColor||"#000000","--cinema-outline-width":`${t.cinemaOutlineWidth??3.2}px`,"--caption-radius":`${t.captionRadius}px`,"--caption-padding":`${t.captionPadding}px`};return(0,y.jsxs)("div",{className:"wordlight-ui","data-theme":t.uiTheme,"data-palette":t.uiPalette||"cobalt",ref:Sd,style:{"--panel-width":`${t.sidebarWidth}px`,"--highlight-unknown":t.unknownHighlightColor,"--highlight-saved":t.savedHighlightColor},children:[t.enabled?(0,y.jsxs)(y.Fragment,{children:[(t.showCaptions!==!1||wlHud)&&Ke.width>150&&Ke.height>0&&(0,y.jsxs)("div",{className:`caption-stage${md?" fullscreen":""}`,"data-background":t.captionBackground,style:{left:md?Ke.left:Gc.left,top:md?Ke.top:Gc.top,width:Ke.width,height:Ke.height,...W0},children:[wlHud&&(0,y.jsx)(WlSpeedHud,{hud:wlHud}),t.showCaptions!==!1&&(0,y.jsxs)("div",{className:"caption-anchor",ref:Ld,style:{bottom:Id},children:[jl&&(0,y.jsxs)("div",{className:"caption-content","data-testid":"caption",children:[(0,y.jsx)("div",{className:"caption-line original-line",children:(0,y.jsx)(ld,{cue:jl,...Zc})}),t.showTranslation&&jl.translation!==""&&(0,y.jsx)("div",{className:`caption-line translated-line ${jl.translation?"":"muted"}`,children:jl.translation||(t.translationSource==="native"?S.loading?"\u6B63\u5728\u8BFB\u53D6\u7AD9\u70B9\u8BD1\u6587\u2026":S.message||"\u7AD9\u70B9\u6682\u65E0\u8BD1\u6587\uFF0C\u53EF\u5207\u6362 AI \u8BD1\u6587":cd?"\u6B63\u5728\u7FFB\u8BD1\u8FD9\u6BB5\u5B57\u5E55\u2026":t.model.configured?Fr?"AI \u7FFB\u8BD1\u4E2D\u65AD\uFF0C\u70B9\u51FB\u201CAI \u7FFB\u8BD1\u201D\u7EE7\u7EED":"\u70B9\u51FB AI \u7FFB\u8BD1\uFF0C\u6216\u5F00\u542F\u81EA\u52A8\u9884\u8BD1":"\u914D\u7F6E\u6A21\u578B\u540E\uFF0C\u5F00\u542F AI \u8BD1\u6587")}),(0,y.jsxs)("div",{className:"caption-toolbar",children:[(0,y.jsx)(R0,{anchor:Ld,bottom:Id,videoHeight:Ke.height,dragging:gd,onChange:x=>Le({subtitleBottom:x})}),(0,y.jsx)("span",{className:"caption-toolbar-sep","aria-hidden":"true"}),(0,y.jsx)("button",{type:"button",className:"caption-hide-button",title:"关闭插件字幕","aria-label":"关闭插件字幕",onClick:()=>{Le({showCaptions:!1}),xa("插件字幕已关闭，点顶部字幕按钮恢复")},children:(0,y.jsx)(Hl,{size:11})})]})]}),N&&(0,y.jsx)(WlHoverCard,{hover:N,isSaved:Td,onSave:jc,onDetail:Yc,style:{left:Math.max(12,Math.min(Ke.width-316,N.rect.left-Ke.left-30)),...jl&&Ke.height-Math.min(t.subtitleBottom,Math.max(0,Ke.height-B-8))-B<240?{top:"calc(100% + 12px)",bottom:"auto"}:{bottom:jl?void 0:80}}})]})]}),t.bottomControls!==!1&&wlPlayerBox&&(0,y.jsx)(WlVideoControlBar,{video:e.video,controller:X,cues:Vr,savedWords:o,videoId:e.source.id,box:wlPlayerBox,isFullscreen:md,isYouTube:e.source.platform==="youtube",nativePeek:wlNativePeek,onToggleNativePeek:()=>wlSetNativePeek(x=>!x),showCaptions:t.showCaptions!==!1,onToggleCaptions:()=>{let x=t.showCaptions!==!1;Le({showCaptions:!x}),xa(x?"插件字幕已关闭，点 CC 按钮恢复":"插件字幕已显示")},speedRate:t.speed.enabled?wlBoosting?wlLiveRate:t.speed.baseSpeed:e.video?.playbackRate||1,onSelectSpeed:r=>{t.speed.enabled&&hd.current?hd.current.setBaseSpeed(r):e.video&&(e.video.playbackRate=r)},onToast:xa}),!z&&(0,y.jsxs)("button",{className:"launch-pill",onClick:()=>M(!0),children:[(0,y.jsx)(Rr,{small:!0}),(0,y.jsx)("span",{className:"pill-separator"}),r.length?"\u7EE7\u7EED\u5B66\u4E60":"\u8BFB\u53D6\u5B57\u5E55",(0,y.jsx)(Zo,{size:15})]}),z&&(0,y.jsxs)("aside",{className:"learning-panel","aria-label":"Wordlight \u5B66\u4E60\u4FA7\u680F",children:[(0,y.jsx)(WlPanelResizeHandle,{width:t.sidebarWidth,rootRef:Sd,layout:a,enabled:t.enabled,onCommit:w=>Le({sidebarWidth:w})}),(0,y.jsxs)("header",{className:"panel-header",children:[(0,y.jsx)(Rr,{small:!0}),(0,y.jsxs)("div",{className:"header-actions",children:[(0,y.jsx)(B0,{source:t.translationSource,onChange:x=>{Le({translationSource:x}),x==="ai"&&Xr(!0)},translating:cd,progress:X0,loading:S.loading,label:S.label,message:S.message,retry:()=>e.loadNativeTranslation?.(!0)}),(0,y.jsxs)(Fe,{label:"\u6253\u5F00\u751F\u8BCD\u672C",onClick:()=>_l("library"),children:[(0,y.jsx)(Pa,{size:18}),(0,y.jsx)("span",{className:"count-dot",children:o.filter(x=>x.status==="learning").length||""})]}),(0,y.jsx)(Fe,{label:t.showCaptions===!1?"显示插件字幕":"关闭插件字幕",className:`caption-toggle${t.showCaptions===!1?" is-off":""}`,onClick:()=>{let x=t.showCaptions!==!1;Le({showCaptions:!x}),xa(x?"插件字幕已关闭，点顶部字幕按钮恢复":"插件字幕已显示")},children:(0,y.jsx)("span",{className:"caption-cc",children:"CC"})}),(0,y.jsx)("span",{className:"appearance-toggle",ref:pu,children:(0,y.jsx)(Fe,{label:"\u5B57\u5E55\u5916\u89C2\u8BBE\u7F6E",active:su,onClick:()=>Xl(!su),children:(0,y.jsx)(Mr,{size:18})})}),(0,y.jsx)(Fe,{label:"\u6536\u8D77\u4FA7\u680F",onClick:()=>M(!1),children:(0,y.jsx)(Ar,{size:18})})]})]}),(0,y.jsxs)("div",{className:"wl-tabs-row",children:[(0,y.jsxs)("div",{className:"panel-tabs",role:"tablist",children:[(0,y.jsxs)("button",{role:"tab","aria-selected":E==="transcript",className:E==="transcript"?"selected":"",onClick:()=>ie("transcript"),children:["全部字幕",(0,y.jsx)("span",{children:r.length||"—"})]}),(0,y.jsx)("button",{role:"tab","aria-selected":E==="word",className:E==="word"?"selected":"",onClick:()=>ie("word"),children:"单词详情"})]}),E==="transcript"&&(0,y.jsxs)("div",{className:"wl-tabs-tools",children:[(0,y.jsx)(Fe,{label:wlCopiedAll?"已复制全部原文":"复制全部字幕原文",active:wlCopiedAll,onClick:()=>{let lines=(Vr||[]).map(x=>(x.text||"").trim()).filter(Boolean);if(!lines.length){xa("当前暂无可复制的字幕");return}let payload=lines.join("\n");let done=()=>{wlSetCopiedAll(!0),clearTimeout(wlCopyAllTimer.current),wlCopyAllTimer.current=setTimeout(()=>wlSetCopiedAll(!1),1500),xa(`已复制全部 ${lines.length} 条字幕原文`)};if(navigator.clipboard?.writeText){navigator.clipboard.writeText(payload).then(done).catch(()=>{try{let ta=document.createElement("textarea");ta.value=payload,ta.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(ta),ta.select(),document.execCommand("copy"),ta.remove(),done()}catch{xa("复制失败，请检查剪贴板权限")}})}else{try{let ta=document.createElement("textarea");ta.value=payload,ta.style.cssText="position:fixed;opacity:0;pointer-events:none",document.body.appendChild(ta),ta.select(),document.execCommand("copy"),ta.remove(),done()}catch{xa("复制失败，请检查剪贴板权限")}}},children:wlCopiedAll?(0,y.jsx)("svg",{width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round",children:(0,y.jsx)("path",{d:"M3.5 8.5L6.5 11.5L12.5 4.5"})}):(0,y.jsx)("svg",{width:14,height:14,viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:1.6,strokeLinecap:"round",strokeLinejoin:"round",children:[(0,y.jsx)("rect",{x:5.5,y:5.5,width:8,height:8,rx:1.5}),(0,y.jsx)("path",{d:"M3.5 10.5H3a1.5 1.5 0 0 1-1.5-1.5V3A1.5 1.5 0 0 1 3 1.5h6A1.5 1.5 0 0 1 10.5 3v.5"})]})}),(0,y.jsx)(Fe,{label:"重新读取字幕",onClick:()=>{Gr.current=!1,e.load()},children:(0,y.jsx)(Wo,{size:13})})]})]}),su&&(0,y.jsxs)("div",{className:"appearance-popover",ref:cu,children:[(0,y.jsxs)("div",{className:"section-label",children:["\u8BA9\u5B57\u5E55\u9002\u5408\u4F60\u7684\u773C\u775B",(0,y.jsx)(Fe,{label:"\u5173\u95ED\u5916\u89C2\u8BBE\u7F6E",onClick:()=>Xl(!1),children:(0,y.jsx)(Hl,{size:14})})]}),(0,y.jsxs)("div",{className:"theme-picker",children:[(0,y.jsx)("span",{children:"\u754C\u9762\u4E3B\u9898"}),(0,y.jsxs)("div",{role:"radiogroup","aria-label":"\u754C\u9762\u4E3B\u9898",children:[(0,y.jsx)("button",{role:"radio","aria-checked":t.uiTheme==="light",className:t.uiTheme==="light"?"selected":"",onClick:()=>Le({uiTheme:"light"}),children:"\u6E05\u6DE1"}),(0,y.jsx)("button",{role:"radio","aria-checked":t.uiTheme==="dark",className:t.uiTheme==="dark"?"selected":"",onClick:()=>Le({uiTheme:"dark"}),children:"\u6DF1\u8272"})]})]}),(0,y.jsxs)("div",{className:"wl-palette-picker",children:[(0,y.jsx)("span",{children:"界面风格"}),(0,y.jsx)("div",{className:"wl-palette-row",role:"radiogroup","aria-label":"界面风格主题",children:[["cobalt","汽水蓝","#2563eb"],["vibrant","霓虹块","#39ff14"],["skeuo","拟物风","#8b4513"],["inclusive","高对比","#003366"],["hero","星云紫","#6366f1"]].map(([pid,lbl,dot])=>(0,y.jsxs)("button",{type:"button",role:"radio","aria-checked":(t.uiPalette||"cobalt")===pid,className:`wl-pal-btn${(t.uiPalette||"cobalt")===pid?" is-active":""}`,onClick:()=>Le({uiPalette:pid}),children:[(0,y.jsx)("i",{className:"wl-pal-dot",style:{background:dot}}),lbl]},pid))})]}),(0,y.jsxs)("div",{className:"subtitle-controls",children:[(0,y.jsx)("span",{className:"section-label",children:"\u5B57\u5E55\u4E0E\u64AD\u653E"}),(0,y.jsxs)("div",{className:"subtitle-controls-row",children:[(0,y.jsx)(Fe,{label:"\u4E0A\u4E00\u53E5 A",onClick:()=>X.previous(),children:(0,y.jsx)(Zo,{size:17})}),(0,y.jsx)(Fe,{label:L?"\u64AD\u653E W":"\u6682\u505C W",onClick:()=>X.toggle(),children:L?(0,y.jsx)(Bt,{size:15}):(0,y.jsx)(Qo,{size:15})}),(0,y.jsx)(Fe,{label:"\u91CD\u64AD\u5F53\u524D\u53E5 S",onClick:()=>X.replay(),children:(0,y.jsx)(Dr,{size:16})}),(0,y.jsx)(Fe,{label:"\u4E0B\u4E00\u53E5 D",onClick:()=>X.next(),children:(0,y.jsx)(yr,{size:17})}),(0,y.jsx)("span",{className:"tool-divider"}),(0,y.jsxs)(Fe,{label:"\u53E5\u672B\u81EA\u52A8\u6682\u505C Q",active:t.autoPause,onClick:()=>Le({autoPause:!t.autoPause}),children:[(0,y.jsx)(Qo,{size:15}),(0,y.jsx)("span",{className:"tiny-text",children:"AP"})]}),(0,y.jsx)(Fe,{label:"\u5FAA\u73AF\u5F53\u524D\u53E5 L",active:t.loop,onClick:()=>Le({loop:!t.loop}),children:(0,y.jsx)(kr,{size:16})}),(0,y.jsx)(Fe,{label:"\u663E\u793A / \u9690\u85CF\u7FFB\u8BD1",active:t.showTranslation,onClick:()=>Le({showTranslation:!t.showTranslation}),children:(0,y.jsx)(Dt,{size:17})})]})]}),(0,y.jsxs)("div",{className:"caption-style-picker",children:[(0,y.jsx)("span",{children:"字幕样式"}),(0,y.jsxs)("div",{role:"radiogroup","aria-label":"字幕样式预设",children:[["glass","玻璃","通透磨砂胶囊（强对比高清晰）"],["cinema","电影","无底框外描边（支持自定义文字/描边色与粗细）"],["scrim","柔幕","流媒体无框柔幕渐影（Apple TV+ / Netflix 双语视觉分层）"]].map(([wlVal,wlLbl,wlTip])=>(0,y.jsx)("button",{role:"radio",title:wlTip,"aria-checked":t.captionBackground===wlVal,className:t.captionBackground===wlVal?"selected":"",onClick:()=>Le({captionBackground:wlVal}),children:wlLbl},wlVal))})]}),(0,y.jsx)(Gl,{label:"\u539F\u6587\u5927\u5C0F",value:t.originalSize,min:16,max:44,unit:"px",onChange:x=>Le({originalSize:x})}),(0,y.jsx)(Gl,{label:"\u8BD1\u6587\u5927\u5C0F",value:t.translatedSize,min:12,max:32,unit:"px",onChange:x=>Le({translatedSize:x})}),t.captionBackground==="cinema"&&(0,y.jsxs)("div",{className:"wl-cinema-colors",children:[
    (0,y.jsxs)("div",{className:"wl-cc-head",children:[
      (0,y.jsx)("span",{children:"电影字幕配色"}),
      ((t.cinemaTextColor||"#ffffff").toLowerCase()!=="#ffffff"||(t.cinemaOutlineColor||"#000000").toLowerCase()!=="#000000"||Math.abs((t.cinemaOutlineWidth??3.2)-3.2)>=0.05)&&(0,y.jsx)("button",{type:"button",className:"wl-cc-reset",onClick:()=>Le({cinemaTextColor:"#ffffff",cinemaOutlineColor:"#000000",cinemaOutlineWidth:3.2}),children:"恢复默认"})
    ]}),
    (0,y.jsx)("div",{className:"wl-cc-combos",role:"group","aria-label":"推荐电影配色",children:[
      ["#ffffff","#000000","白字黑边"],
      ["#ffe066","#000000","黄字黑边"],
      ["#ffffff","#e09f00","白字黄边"],
      ["#ffffff","#1d4ed8","白字蓝边"],
      ["#ffffff","#b91c1c","白字红边"]
    ].map(([fg,ol,tip])=>{
      let active=(t.cinemaTextColor||"#ffffff").toLowerCase()===fg&&(t.cinemaOutlineColor||"#000000").toLowerCase()===ol;
      return(0,y.jsx)("button",{type:"button",className:`wl-cc-combo${active?" is-active":""}`,title:tip,style:{color:fg,WebkitTextStroke:`2.2px ${ol}`,paintOrder:"stroke fill"},onClick:()=>Le({cinemaTextColor:fg,cinemaOutlineColor:ol}),children:"Aa"},tip);
    })}),
    (0,y.jsxs)("div",{className:"wl-cc-row",children:[
      (0,y.jsx)("span",{children:"文字"}),
      (0,y.jsxs)("div",{className:"wl-cc-swatches",children:[
        ...["#ffffff","#ffe066","#f5f0dc","#bae6fd","#181c1a"].map(c=>(0,y.jsx)("button",{type:"button",className:`wl-cc-dot${(t.cinemaTextColor||"#ffffff").toLowerCase()===c?" is-active":""}`,title:`文字颜色 ${c}`,style:{background:c},onClick:()=>Le({cinemaTextColor:c})},c)),
        (0,y.jsx)("label",{className:"wl-cc-picker",title:"自定义文字颜色",children:(0,y.jsx)("input",{type:"color",value:t.cinemaTextColor||"#ffffff",onChange:ev=>Le({cinemaTextColor:ev.target.value})})})
      ]})
    ]}),
    (0,y.jsxs)("div",{className:"wl-cc-row",children:[
      (0,y.jsx)("span",{children:"描边"}),
      (0,y.jsxs)("div",{className:"wl-cc-swatches",children:[
        ...["#000000","#e09f00","#1d4ed8","#b91c1c","#166534"].map(c=>(0,y.jsx)("button",{type:"button",className:`wl-cc-dot${(t.cinemaOutlineColor||"#000000").toLowerCase()===c?" is-active":""}`,title:`描边颜色 ${c}`,style:{background:c},onClick:()=>Le({cinemaOutlineColor:c})},c)),
        (0,y.jsx)("label",{className:"wl-cc-picker",title:"自定义描边颜色",children:(0,y.jsx)("input",{type:"color",value:t.cinemaOutlineColor||"#000000",onChange:ev=>Le({cinemaOutlineColor:ev.target.value})})})
      ]})
    ]}),
    (0,y.jsxs)("div",{className:"wl-cc-row wl-cc-width-row",children:[
      (0,y.jsx)("span",{children:"粗细"}),
      (0,y.jsx)("input",{type:"range",className:"wl-cc-range","aria-label":"电影描边粗细",min:0,max:8,step:0.2,value:t.cinemaOutlineWidth??3.2,onChange:ev=>Le({cinemaOutlineWidth:Number(ev.target.value)})}),
      (0,y.jsx)("strong",{className:"wl-cc-width-val",children:`${Number(t.cinemaOutlineWidth??3.2).toFixed(1)}px`})
    ]})
  ]}),(t.captionBackground==="glass"||t.captionBackground==="scrim")&&(0,y.jsx)(Gl,{label:t.captionBackground==="scrim"?"柔幕浓度":"背景不透明度",value:t.backgroundOpacity,min:0,max:100,unit:"%",onChange:x=>Le({backgroundOpacity:x})}),t.captionBackground==="glass"&&(0,y.jsx)(Gl,{label:"背景圆角",value:t.captionRadius,min:0,max:28,unit:"px",onChange:x=>Le({captionRadius:x})}),t.captionBackground==="glass"&&(0,y.jsx)(Gl,{label:"背景留白",value:t.captionPadding,min:0,max:14,unit:"px",onChange:x=>Le({captionPadding:x})}),(0,y.jsx)(Gl,{label:"\u5B57\u5E55\u4E0A\u4E0B\u4F4D\u7F6E",value:Math.round(Id),min:0,max:Math.max(0,Math.floor(Ke.height-B-8)),unit:"px",onChange:x=>Le({subtitleBottom:x})}),(0,y.jsxs)("div",{className:"theme-picker",children:[(0,y.jsx)("span",{children:"播放控制栏"}),(0,y.jsxs)("div",{role:"radiogroup","aria-label":"播放控制栏位置",children:[(0,y.jsx)("button",{role:"radio","aria-checked":t.bottomControls!==!1,className:t.bottomControls!==!1?"selected":"",onClick:()=>Le({bottomControls:!0}),children:"底置独立"}),(0,y.jsx)("button",{role:"radio","aria-checked":t.bottomControls===!1,className:t.bottomControls===!1?"selected":"",onClick:()=>Le({bottomControls:!1}),children:"页面原生"})]})]}),(0,y.jsxs)("button",{className:"text-button",onClick:()=>{Xl(!1),_l("appearance")},children:["\u5B57\u4F53\u3001\u500D\u901F\u53CA\u66F4\u591A\u8BBE\u7F6E",(0,y.jsx)(Ha,{size:14})]})]}),E==="transcript"?(0,y.jsx)(M0,{cues:Vr,index:f,controller:X,tokenProps:Zc,message:p,reload:wlReloadCaptions,translate:wlManualTranslate,error:Fr,loop:t.loop,onToggleLoop:wlToggleCueLoop,onToast:xa}):(0,y.jsx)(D0,{selected:Da?{...Da,cue:Vr.find(x=>x.id===Da.cue.id)||Da.cue}:null,cues:Vr,controller:X,saved:mu,saveWord:jc,known:K0,analysis:_0,analyzing:F0,analysisError:G0,configured:t.model.configured&&t.model.enabled,retry:()=>{Da&&wd(Da).then(x=>x&&dd(x))}}),wlSpOpen&&(0,y.jsx)(WlSpeedPopover,{speed:t.speed,liveRate:wlLiveRate,boosting:wlBoosting,popoverRef:wlSpPopRef,onSelectRate:(r,silent)=>hd.current?.setBaseSpeed(r,!!silent),onStep:d=>hd.current?.step(d),onReset:()=>hd.current?.setBaseSpeed(1),onPatchSpeed:p=>Le({speed:{...t.speed,...p}}),onOpenSettings:()=>{wlSetSpOpen(!1),_l("appearance")},onClose:()=>wlSetSpOpen(!1)}),wlHelpOpen&&(0,y.jsx)(WlShortcutsPopover,{speed:t.speed,popoverRef:wlHelpPopRef,onClose:()=>wlSetHelpOpen(!1)}),(0,y.jsxs)("footer",{className:"panel-footer wl-dock-v3",children:[(0,y.jsxs)("div",{className:"wl-dock-left",children:[(0,y.jsxs)("button",{ref:wlSpBtnRef,type:"button",className:`wl-speed-trigger${wlBoosting?" is-boosting":Math.abs(t.speed.baseSpeed-1)>=.005?" is-custom":""}${wlSpOpen?" is-open":""}`,title:"点击调速 · 双击恢复/切回 1.0x · 滚轮微调",onClick:()=>{Xl(!1),wlSetHelpOpen(!1),wlSetSpOpen(v=>!v)},onDoubleClick:ev=>{ev.stopPropagation(),hd.current?.toggleNormalSpeed()},onWheel:ev=>{hd.current?.step(ev.deltaY<0?1:-1)},children:[wlBoosting&&(0,y.jsx)("span",{children:"»"}),T0(wlBoosting?wlLiveRate:t.speed.baseSpeed)]}),(0,y.jsxs)("button",{type:"button",className:`wl-dock-pill${t.autoPause?" is-active":""}`,title:"句末自动暂停 (Q)",onClick:()=>Le({autoPause:!t.autoPause}),children:[(0,y.jsx)(Qo,{size:12}),"AP"]}),(0,y.jsxs)("button",{type:"button",className:`wl-dock-pill${t.loop?" is-active":""}`,title:"单句循环 (L)",onClick:()=>Le({loop:!t.loop}),children:[(0,y.jsx)(kr,{size:12}),"循环"]}),(0,y.jsxs)("button",{type:"button",className:`wl-dock-pill${t.showTranslation?" is-active":""}`,title:t.showTranslation?"隐藏中文译文":"显示中文译文","aria-label":t.showTranslation?"隐藏中文译文":"显示中文译文","aria-pressed":!!t.showTranslation,onClick:()=>Le({showTranslation:!t.showTranslation}),children:[(0,y.jsx)(Dt,{size:12}),"译文"]}),(0,y.jsxs)("button",{type:"button","data-testid":"wl-dub-toggle",className:`wl-dock-pill wl-dub-pill${wlDubOn?" is-active":""}${wlDubOn&&wlDubSpeaking?" is-speaking":""}`,title:wlDubOn?`关闭听中文（${wlDubVoice||"在线中文语音"}）`:"开启听中文配音","aria-label":wlDubOn?"关闭听中文配音":"开启听中文配音","aria-pressed":!!wlDubOn,onClick:wlToggleDub,children:[wlDubOn&&wlDubSpeaking?(0,y.jsxs)("span",{className:"wl-dub-eq","aria-hidden":!0,children:[(0,y.jsx)("i",{}),(0,y.jsx)("i",{}),(0,y.jsx)("i",{})]}):(0,y.jsx)("svg",{viewBox:"0 0 24 24",width:12,height:12,fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":!0,children:(0,y.jsx)("path",{d:"M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3"})}),"听中文"]}),
      (0,y.jsx)(WlDubVolumeQuick,{value:wlDubVolume,onChange:wlChangeDubVolume,onOpenSettings:()=>_l("dubbing")})
    ]}),(0,y.jsxs)("div",{className:"wl-dock-right",children:[(0,y.jsx)("button",{type:"button",className:"wl-dock-icon",title:"更多设置（字体 / 倍速 / 模型）","aria-label":"更多设置",onClick:()=>_l("appearance"),children:(0,y.jsx)(vr,{size:14})}),(0,y.jsx)("button",{ref:wlHelpBtnRef,type:"button",className:`wl-dock-icon wl-help-trigger${wlHelpOpen?" is-open":""}`,title:"快捷键速查","aria-label":"快捷键速查",onClick:()=>{Xl(!1),wlSetSpOpen(!1),wlSetHelpOpen(v=>!v)},children:(0,y.jsx)(_a,{size:15})})]})]})]})]}):(0,y.jsxs)("button",{className:"launch-pill",onClick:()=>Le({enabled:!0}),children:[(0,y.jsx)(fl,{size:17}),"\u5F00\u542F\u8BED\u5149"]}),_r&&(0,y.jsxs)("div",{className:"toast",role:"status",children:[(0,y.jsx)(Cr,{size:15}),_r]})]})}var ud=class{constructor(a){this.host=a;this.style=document.createElement("style"),this.style.id="wordlight-page-layout",this.style.textContent=`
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
    `,document.documentElement.append(this.style),document.addEventListener("fullscreenchange",this.fullscreen),window.addEventListener("resize",this.resize)}host;style;bottomControls=!0;nativePeek=!1;lastLayoutSig="";set(a,t,l=!0,u,o){if(typeof u=="boolean")this.bottomControls=u;if(typeof o=="boolean")this.nativePeek=o;let sig=`${!!(a&&l)}|${!!l}|${!!(l&&this.bottomControls)}|${t}`;document.documentElement.classList.toggle("wordlight-panel-open",a&&l),document.documentElement.classList.toggle("wordlight-enabled",l),document.documentElement.classList.toggle("wordlight-bottom-controls",l&&this.bottomControls),document.documentElement.classList.toggle("wordlight-native-peek",l&&this.bottomControls&&this.nativePeek),document.documentElement.style.setProperty("--wordlight-panel-width",`${t}px`),this.resize(),this.fullscreen(),sig!==this.lastLayoutSig&&(this.lastLayoutSig=sig,requestAnimationFrame(()=>window.dispatchEvent(new Event("resize"))))}resize=()=>{let a=Number.parseFloat(document.documentElement.style.getPropertyValue("--wordlight-panel-width"))||390;document.documentElement.style.setProperty("--wordlight-page-width",`${Math.max(240,document.documentElement.clientWidth-a)}px`)};fullscreen=()=>{let a=document.fullscreenElement,t=a||document.body;this.host.parentElement!==t&&t.append(this.host),document.querySelectorAll(".wordlight-fullscreen-room").forEach(l=>l.classList.remove("wordlight-fullscreen-room")),a&&document.documentElement.classList.contains("wordlight-panel-open")&&a.classList.add("wordlight-fullscreen-room")};dispose(){this.style.remove(),document.documentElement.classList.remove("wordlight-panel-open","wordlight-enabled","wordlight-bottom-controls","wordlight-native-peek"),document.documentElement.style.removeProperty("--wordlight-panel-width"),document.documentElement.style.removeProperty("--wordlight-page-width"),document.querySelectorAll(".wordlight-fullscreen-room").forEach(a=>a.classList.remove("wordlight-fullscreen-room")),document.removeEventListener("fullscreenchange",this.fullscreen),window.removeEventListener("resize",this.resize)}};var rd=class{constructor(a){this.video=a;let t=new URL(location.href).searchParams.get("v")||"";this.source={id:t,title:document.querySelector("h1.ytd-watch-metadata")?.textContent?.trim()||document.title.replace(/ - YouTube$/,""),url:`https://www.youtube.com/watch?v=${encodeURIComponent(t)}`,channel:"",platform:"youtube"},window.addEventListener("message",this.receive),this.load()}video;source;cues=[];tracks=[];message="\u6B63\u5728\u8BFB\u53D6\u89C6\u9891\u5B57\u5E55\u2026";onChange=()=>{};nativeLoading=!1;nativeMessage="";nativeLabel="\u7AD9\u70B9\u8BD1\u6587";nativeCues=[];retry;attempts=0;load=(a="en")=>{this.attempts++,window.postMessage({source:"wordlight:extension",type:"load",language:a},location.origin),clearTimeout(this.retry),this.attempts<4&&(this.retry=setTimeout(()=>{this.cues.length||this.load(a)},5e3))};loadNativeTranslation=(a=!1)=>{this.nativeLoading||!a&&this.nativeCues.length||(this.nativeLoading=!0,this.nativeMessage="",this.onChange(),window.postMessage({source:"wordlight:extension",type:"load-native",refresh:a},location.origin))};receive=a=>{let t=a.data;if(!(a.source!==window||a.origin!==location.origin||t?.source!=="wordlight:page"||t.videoId!==this.source.id)){if(t.type==="tracks"&&(Array.isArray(t.tracks)&&(this.tracks=t.tracks.filter(l=>typeof l.language=="string"&&typeof l.name=="string").slice(0,100)),typeof t.title=="string"&&(this.source.title=t.title.slice(0,500)),typeof t.channel=="string"&&(this.source.channel=t.channel.slice(0,200)),this.onChange()),t.type==="native-translation"&&typeof t.text=="string"&&t.text.length<=8e6){let l=Nc(t.text);this.nativeLoading=!1,l.length?(this.nativeCues=l,this.nativeLabel=typeof t.label=="string"?t.label.slice(0,80):"\u7AD9\u70B9\u8BD1\u6587",this.nativeMessage="",this.cues=Fi(this.cues,l)):this.nativeMessage="\u7AD9\u70B9\u8BD1\u6587\u6682\u672A\u8FD4\u56DE\uFF0C\u53EF\u91CD\u65B0\u8BFB\u53D6",this.onChange()}if(t.type==="native-status"&&(this.nativeLoading=!!t.loading,this.nativeMessage=typeof t.message=="string"?t.message.slice(0,300):"",this.onChange()),t.type==="captions"&&typeof t.text=="string"&&t.text.length<=8e6&&!t.translated){if(!/^en(?:-|$)/i.test(t.language)&&this.tracks.some(o=>/^en(?:-|$)/i.test(o.language)))return;let l=y0(t.text);l.length&&(this.cues=this.nativeCues.length?Fi(l,this.nativeCues):l,this.message="",clearTimeout(this.retry),this.onChange())}if(t.type==="transcript"&&Array.isArray(t.cues)&&t.cues.length<=3e4){let l=tu(Ur(t.cues.filter(o=>typeof o.text=="string"&&o.text.length<1e4)));l.length&&(this.cues=this.nativeCues.length?Fi(l,this.nativeCues):l,this.message="",clearTimeout(this.retry),this.onChange())}t.type==="waiting"&&!this.cues.length&&typeof t.message=="string"&&(this.message=t.message.slice(0,500),this.onChange())}};dispose=()=>{clearTimeout(this.retry),window.removeEventListener("message",this.receive)}};var q0=`:host {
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


`;var H0=j(Se(),1),U0=null;function f1(e){U0??=fetch(Ga("fonts.css")).then(a=>a.ok?a.text():"").catch(()=>""),U0.then(a=>{if(!a||!e.host.isConnected)return;let t=document.createElement("style");t.textContent=a.replaceAll("url(fonts/",`url(${Ga("fonts/")}`),e.prepend(t)})}function _c(e){let a=document.createElement("div");a.id="wordlight-root";let t=a.attachShadow({mode:"open"}),l=document.createElement("style");l.textContent=q0,t.append(l),f1(t);let o=document.createElement("div");t.append(o),document.body.append(a);let u=new ud(a),r=(0,N0.createRoot)(o);return r.render((0,H0.jsx)(O0,{adapter:e,layout:u})),()=>{r.unmount(),e.dispose(),u.dispose(),a.remove()}}if(location.hostname==="www.youtube.com"){let l=function(){let u=new URL(location.href).searchParams.get("v")||"",r=document.querySelector("video.html5-main-video");u&&r&&(u!==a||r!==t)?(e?.(),a=u,t=r,e=_c(new rd(r))):!u&&e&&(e(),e=void 0,a="",t=null)};c1=l;let e,a="",t=null,o=()=>{l(),setTimeout(l,500)};document.addEventListener("yt-navigate-finish",o),document.addEventListener("yt-player-updated",o),window.addEventListener("popstate",o),setInterval(l,1500),l()}var c1;var R=j(Se(),1);function p1(){let e=(0,nd.useRef)(null);return(0,nd.useEffect)(()=>{let a,t=!0;return fetch(Ga("demo-cues.json")).then(l=>l.json()).then(l=>{if(!t||!e.current)return;l=wlFilterCaptionSoundCues(l);let o={video:e.current,source:{id:"wordlight-field-notes-001",title:"The art of paying attention.\uFF5C\u628A\u597D\u5947\u5FC3\u7559\u7ED9\u4E16\u754C",channel:"Wordlight Studio",url:location.href,platform:"demo"},cues:l,tracks:[{language:"en",name:"English \xB7 \u7EC3\u4E60\u5B57\u5E55",auto:!1}],message:"",onChange:()=>{},load:()=>{o.cues=l,o.onChange()},dispose:()=>{}};a=_c(o);let u=Number(new URL(location.href).searchParams.get("t")||0);if(u>0){let r=()=>{e.current&&(e.current.currentTime=u)};e.current.readyState>=1?r():e.current.addEventListener("loadedmetadata",r,{once:!0})}}),()=>{t=!1,a?.()}},[]),(0,R.jsxs)("div",{className:"wordlight-demo-page",children:[(0,R.jsxs)("header",{className:"demo-header",children:[(0,R.jsx)(Rr,{}),(0,R.jsx)("span",{children:"THE LEARNING ROOM"}),(0,R.jsxs)("a",{href:Ga("app.html#library"),children:[(0,R.jsx)(Pa,{size:15}),"\u6211\u7684\u751F\u8BCD\u672C",(0,R.jsx)(Ha,{size:14})]})]}),(0,R.jsxs)("main",{className:"demo-main",children:[(0,R.jsxs)("div",{className:"demo-kicker",children:[(0,R.jsx)("span",{className:"demo-dot"})," FIELD NOTES \u2014 001",(0,R.jsx)("span",{children:"ENGLISH / EVERYDAY IDEAS"})]}),(0,R.jsx)("div",{className:"demo-video-wrap",children:(0,R.jsx)("video",{ref:e,controls:!0,playsInline:!0,preload:"auto",poster:Ga("assets/demo-poster.jpg"),src:Ga("assets/demo.mp4"),"aria-label":"Wordlight \u82F1\u8BED\u7EC3\u4E60\u89C6\u9891"})}),(0,R.jsxs)("div",{className:"demo-title",children:[(0,R.jsxs)("div",{children:[(0,R.jsx)("span",{children:"WATCH. NOTICE. REMEMBER."}),(0,R.jsxs)("h1",{children:["The art of paying attention",(0,R.jsx)("span",{children:"."})]}),(0,R.jsx)("p",{children:"\u628A\u597D\u5947\u5FC3\u7559\u7ED9\u4E16\u754C\u3002"})]}),(0,R.jsxs)("div",{className:"demo-author",children:[(0,R.jsxs)("span",{children:["W",(0,R.jsx)("span",{children:"\u2733"})]}),(0,R.jsxs)("div",{children:["Wordlight Studio",(0,R.jsx)("small",{children:"\u4E00\u6BB5\u5173\u4E8E\u597D\u5947\u5FC3\u7684\u7EC3\u4E60\u5F71\u7247"})]})]})]}),(0,R.jsxs)("div",{className:"demo-notice",children:[(0,R.jsx)(Nl,{size:16}),(0,R.jsx)("p",{children:"\u8FD9\u662F\u4E00\u6BB5\u5185\u7F6E\u7EC3\u4E60\u5F71\u7247\uFF0C\u82F1\u6587\u65C1\u767D\u4E0E\u53CC\u8BED\u5B57\u5E55\u5747\u5DF2\u51C6\u5907\u597D\u3002\u4F60\u53EF\u4EE5\u76F4\u63A5\u4F53\u9A8C\u67E5\u8BCD\u3001\u6682\u505C\u548C\u6536\u85CF\u3002"}),(0,R.jsxs)("span",{children:["\u79BB\u7EBF\u53EF\u7528",(0,R.jsx)(st,{size:12})]})]}),(0,R.jsxs)("div",{className:"demo-guide",children:[(0,R.jsxs)("div",{children:[(0,R.jsx)("span",{className:"guide-number",children:"01"}),(0,R.jsx)(wr,{size:21,strokeWidth:1.5}),(0,R.jsx)("h3",{children:"\u505C\u5728\u4E00\u53E5\u82F1\u6587\u4E0A"}),(0,R.jsxs)("p",{children:["\u70B9\u51FB\u64AD\u653E\uFF0C\u5C06\u9F20\u6807\u653E\u5728\u5B57\u5E55\u4E0A\u3002",(0,R.jsx)("br",{}),"\u6574\u53E5\u8BDD\u8BF4\u5B8C\uFF0C\u89C6\u9891\u4F1A\u4E3A\u4F60\u505C\u4E0B\u3002"]})]}),(0,R.jsxs)("div",{children:[(0,R.jsx)("span",{className:"guide-number",children:"02"}),(0,R.jsx)(la,{size:21,strokeWidth:1.5}),(0,R.jsx)("h3",{children:"\u9047\u89C1\u4E00\u4E2A\u597D\u5947\u7684\u8BCD"}),(0,R.jsxs)("p",{children:["\u60AC\u505C\u67E5\u8BCD\uFF0C\u70B9\u51FB\u5C55\u5F00\u8BED\u5883\u8BE6\u60C5\u3002",(0,R.jsx)("br",{}),"\u8BD5\u8BD5 curiosity\u3001remarkable\u3002"]})]}),(0,R.jsxs)("div",{children:[(0,R.jsx)("span",{className:"guide-number",children:"03"}),(0,R.jsx)(Pa,{size:21,strokeWidth:1.5}),(0,R.jsx)("h3",{children:"\u7559\u4F4F\u8FD9\u6B21\u5C0F\u5C0F\u53D1\u73B0"}),(0,R.jsxs)("p",{children:["\u6536\u85CF\u5355\u8BCD\uFF0C\u4E5F\u4FDD\u5B58\u8FD9\u53E5\u8BDD\u7684\u6545\u4E8B\u3002",(0,R.jsx)("br",{}),"\u6309 S \u91CD\u64AD\uFF0C\u6309 A / D \u524D\u540E\u5207\u6362\u3002"]})]})]}),(0,R.jsxs)("footer",{className:"demo-footer",children:[(0,R.jsx)(Ir,{size:15}),(0,R.jsx)("span",{children:"A LITTLE CURIOSITY GOES A LONG WAY."}),(0,R.jsxs)("a",{href:Ga("app.html#model"),children:["\u8FDE\u63A5\u4F60\u7684 DeepSeek",(0,R.jsx)(Ha,{size:12})]})]})]})]})}(0,P0.createRoot)(document.getElementById("root")).render((0,R.jsx)(p1,{}));
/*! Bundled license information:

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
lucide-react/dist/esm/icons/leaf.mjs:
lucide-react/dist/esm/icons/list.mjs:
lucide-react/dist/esm/icons/loader-circle.mjs:
lucide-react/dist/esm/icons/mouse-pointer-2.mjs:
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
