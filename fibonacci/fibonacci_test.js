import { expect } from "jsr:@std/expect";
import { fibonacci } from "./fibonacci.js";

Deno.test("test first Fibonacci number", () => {
  expect(fibonacci(0)).toBe(1);
});

Deno.test("test second Fibonacci number", () => {
  expect(fibonacci(1)).toBe(1);
});

Deno.test("test fifth Fibonacci number", () => {
  expect(fibonacci(4)).toBe(5);
});

Deno.test("test invalid input (negative number)", () => {  
  expect(fibonacci(-1)).toBe(undefined);
});

Deno.test("test invalid input (string)", () => {
  expect(fibonacci("a")).toBe(undefined);
});