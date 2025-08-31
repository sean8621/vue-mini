import { describe, it, expect } from "vitest";

function add(a, b) {
  return Number(a) + Number(b);
}

describe("学习", () => {
  it("测试", () => {
    expect(add(1, 2)).toBe(3);
  });
  it("测试2", () => {
    expect(add("2", "3")).toBe(5);
  });
});
