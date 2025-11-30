import assert from "node:assert";
import { describe, it } from "node:test";

import { add, greet } from "../src/index.js";

describe("greet", () => {
  it("should return a greeting message", () => {
    const result = greet("World");
    assert.strictEqual(result, "Hello, World!");
  });

  it("should handle empty string", () => {
    const result = greet("");
    assert.strictEqual(result, "Hello, !");
  });
});

describe("add", () => {
  it("should add two positive numbers", () => {
    const result = add(2, 3);
    assert.strictEqual(result, 5);
  });

  it("should handle negative numbers", () => {
    const result = add(-1, 1);
    assert.strictEqual(result, 0);
  });

  it("should handle zero", () => {
    const result = add(0, 0);
    assert.strictEqual(result, 0);
  });
});
