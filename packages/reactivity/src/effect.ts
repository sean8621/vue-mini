// export function getActiveEffect() {
//   return activeEffect;
// }
let shouldTrack = true;

export function pauseTrack() {
  shouldTrack = false;
}
export function startTrack() {
  shouldTrack = true;
}

let activeEffect = null;
let effectStack = [];

interface EffectOption {
  scheduler?: (effectFn: Function) => void;
  lazy?: boolean;
}
export function effect<T>(fn: () => T, options: EffectOption = {}) {
  const effectFn = () => {
    let res;
    try {
      cleanup(effectFn);
      activeEffect = effectFn;
      effectStack.push(activeEffect);
      res = fn();
    } finally {
      activeEffect = null;
    }
    return res;
  };
  effectFn.deps = [];
  if (!options.lazy) {
    effectFn();
  }
  effectStack.pop();
  activeEffect = effectStack[effectStack.length - 1];
  effectFn.options = options || {};
  return effectFn;
}

function cleanup(effectFn) {
  for (let i = 0; i < effectFn.deps.length; i++) {
    effectFn.deps[i].delete(effectFn); //删除依赖
  }
  effectFn.deps.length = 0; //清空依赖
}

const targetMap = new WeakMap();
export function track(target, type, key) {
  if (!shouldTrack || !activeEffect) {
    return;
  }
  let depsMap = targetMap.get(target);
  if (!depsMap) {
    depsMap = new Map();
    targetMap.set(target, depsMap);
  }
  let deps = depsMap.get(key);
  if (!deps) {
    deps = new Set();
  }
  if (activeEffect) {
    deps.add(activeEffect);
    activeEffect.deps.push(deps);
  }
  depsMap.set(key, deps);
}

export function trigger(target, type, key, value = "") {
  let depsMap = targetMap.get(target);
  if (!depsMap) {
    return;
  }
  let deps = depsMap.get(key);
  if (!deps) {
    return;
  }
  const depsToRun = new Set(deps);
  depsToRun.forEach((effectFn) => {
    if (effectFn !== activeEffect) {
      if (effectFn.options.scheduler) {
        effectFn.options.scheduler(effectFn);
      } else {
        effectFn();
      }
    }
  });
}
