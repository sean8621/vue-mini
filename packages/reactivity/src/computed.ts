// 特殊effect
import { effect, track, trigger } from "./effect";
export function computed(getter) {
  let value;
  let dirty = true; //脏值检查
  const effectFn = effect(getter, {
    lazy: true,
    scheduler() {
      if (!dirty) {
        dirty = true;
      }
    },
  });
  let obj = {
    get value() {
      if (dirty) {
        value = effectFn();
        dirty = false;
      }
      return value;
    },
    // set value(){}
  };
  return obj;
}
