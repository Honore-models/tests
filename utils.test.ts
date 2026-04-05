import { isEven, sum, diff } from "./utils";

describe("Checking if a number is even or not", () => {
  test("Checking if 4 is even", () => {
    expect(isEven(4)).toBe(true);
  });
});

describe("Adding and subtraction tests", () => {
  test("Chech if 7 - 5 equal 2", () => {
    expect(diff(7, 5)).toBe(2);
  });

  test("Check if 4 + 6 equals 10", () => {
    expect(sum(4, 6)).toBe(10);
  });
});
