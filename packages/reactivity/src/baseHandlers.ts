// get set delete等proxy操作
import { track, trigger, pauseTrack, startTrack } from "./effect";
import { reactive } from "./reactive";

let arrayInstrumentations = {};
// 1. 重写数组的7个方法
// 2. push shift unshift pop unshift splice sort reverse

["push", "pop", "shift", "unshift"].forEach((method) => {
  const originMethod = Array.prototype[method];
  arrayInstrumentations[method] = function (...args) {
    pauseTrack();
    let res = originMethod.apply(this, arguments);
    startTrack();
    return res;
  };
});

// track 收集依赖
function createGetter(shallow: boolean) {
  return function get(target, key, receiver) {
    if (Array.isArray(target) && arrayInstrumentations.hasOwnProperty(key)) {
      return Reflect.get(arrayInstrumentations, key, receiver);
    }
    track(target, "get", key);
    let res = Reflect.get(target, key, receiver);
    if (typeof res == "object") {
      return shallow ? res : reactive(res);
    }
    return res;
  };
}

function set(target, key, value, receiver) {
  Reflect.set(target, key, value, receiver);
  trigger(target, "set", key, value);
  return true;
}

function hasOwn(target, key) {
  return Object.prototype.hasOwnProperty.call(target, key);
}
function deleteProperty(target, key) {
  const hasKey = hasOwn(target, key);
  let result = Reflect.deleteProperty(target, key);
  if (result && hasKey) {
    trigger(target, "delete", key);
  }
  return result;
}

export const mutableHandlers = {
  get: createGetter(false),
  set,
  deleteProperty,
};

export const shallowReactiveHandlers = {
  get: createGetter(true),
  set,
  deleteProperty,
};
