// import { getActiveEffect } from "./effect";

// let bucket = new Set<Function | null>();
// export function reactive(target: object) {
//   const obj = new Proxy(target, {
//     get(target, key) {
//       bucket.add(getActiveEffect());
//       return target[key];
//     },
//     set(target, key, value) {
//       target[key] = value;
//       bucket.forEach((fn) => {
//         if (fn) fn();
//       });
//       return true;
//     },
//   });
//   return obj;
// }
import { mutableHandlers, shallowReactiveHandlers } from "./baseHandlers";
export const reactiveMap = new WeakMap();
export const shallowReactiveMap = new WeakMap();
export function reactive(target) {
  return createReactiveObject(target, reactiveMap, mutableHandlers);
}

export function shallowReactive(target) {
  return createReactiveObject(target, shallowReactiveMap, shallowReactiveHandlers);
}

function createReactiveObject(target, proxyMap, proxyHandlers) {
  if (typeof target !== "object") {
    console.warn("target只能传入对象");
    return target;
  }
  const existingProxy = proxyMap.get(target);
  if (existingProxy) {
    return existingProxy;
  }
  const proxy = new Proxy(target, proxyHandlers);
  proxyMap.set(target, proxy);
  return proxy;
}
