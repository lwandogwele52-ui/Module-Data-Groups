const invert = require("./invert.js");

test("inverts a single key/value pair", () => {
  expect(invert({ a: 1 })).toEqual({ "1": "a" });
});

test("inverts multiple key/value pairs", () => {
  expect(invert({ x: 10, y: 20 })).toEqual({ "10": "x", "20": "y" });
});

test("returns an empty object for an empty object", () => {
  expect(invert({})).toEqual({});
});
