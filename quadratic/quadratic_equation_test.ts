import { expect } from "jsr:@std/expect";
import { solve } from "./quadratic_equation.ts";

Deno.test("should return two solutions when discriminant is positive", () => {
  const solutions = solve(1, 10, 16);
  expect(solutions).toEqual([-2, -8]);
});

Deno.test("should return one solution when discriminant is zero", () => {
  const solutions = solve(1, 2, 1);
  expect(solutions).toEqual([-1]);
});

Deno.test("should return no solutions when discriminant is negative", () => {
  const solutions = solve(1, 1, 1);
  expect(solutions).toEqual([]);
});