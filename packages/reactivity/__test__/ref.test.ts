import { describe, it, expect, vi, beforeEach } from "vitest";
import { effect, ref } from "../src";

describe("ref", () => {
  it("数字和字符串简单值", () => {
    let r = ref(0);
    let val;
    effect(() => {
      val = r.value;
    });
    expect(val).toBe(0);
    r.value = 1;
    expect(val).toBe(1);
  });
  it("ref支持复杂数据", () => {
    let r = ref({ name: "zs" });
    let val;
    effect(() => {
      val = r.value.name;
    });
    expect(val).toBe("zs");
    r.value.name = "ls";
    expect(val).toBe("ls");
  });
});
