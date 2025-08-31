import { track, trigger } from "./effect";
import { reactive } from "./reactive";

export function isRef(val) {
  return !!(val && val.__isRef);
}
export function ref(val) {
  if (isRef(val)) {
    return val;
  }
  return new RefImpl(val);
}

class RefImpl {
  constructor(value) {
    this.__isRef = true;
    this._val = convert(value);
  }
  get value() {
    track(this, "ref-get", "value");
    return this._val;
  }
  set value(val) {
    if (val !== this._val) {
      this._val = convert(val);
      trigger(this, "ref-set", "value");
    }
  }
}

function convert(val) {
  return typeof val === "object" ? reactive(val) : val;
}
