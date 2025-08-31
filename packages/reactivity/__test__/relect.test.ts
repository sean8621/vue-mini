import { describe, it, expect, vi, beforeEach } from "vitest";
import { effect, reactive } from "../src";

describe("Relect", () => {
  it("为什么需要Relect", () => {
    let obj = {
      _age: 18,
      get age() {
        return this._age;
      },
    };
    let p = reactive(obj);
    let fn = vi.fn((...args) => {});
    effect(() => {
      fn(p.age);
    });
    expect(fn).toHaveBeenCalledTimes(1);
    p._age++;
    expect(fn).toHaveBeenCalledTimes(2);
  });
});
