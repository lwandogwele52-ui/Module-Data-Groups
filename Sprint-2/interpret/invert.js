// Let's define how invert should work

// Given an object
// When invert is passed this object
// Then it should swap the keys and values in the object

// E.g. invert({x : 10, y : 20}), target output: {"10": "x", "20": "y"}

function invert(obj) {
  const invertedObj = {};

  for (const [key, value] of Object.entries(obj)) {
    invertedObj[value] = key;
  }

  return invertedObj;
}

// a) What is the current return value when invert is called with { a : 1 }

// b) What is the current return value when invert is called with { a: 1, b: 2 }

// c) What is the target return value when invert is called with {a : 1, b: 2}

// c) What does Object.entries return? Why is it needed in this program?

// d) Explain why the current return value is different from the target output

// e) Fix the implementation of invert (and write tests to prove it's fixed!)

module.exports = invert;

// ANSWERS
// a) { key: 1 }
// b) { key: 2 }
// c) { "1": "a", "2": "b" }
// c) (Object.entries) It returns an array of [key, value] pairs. It is needed so the loop can read each key and its value.
// d) "invertedObj.key = value" creates a property literally named "key", so every loop overwrites the same property. It should use bracket notation, invertedObj[value] = key, so the variable's value becomes the property name and the key and value are swapped.
// e) Fixed above: invertedObj[value] = key. Tests are in invert.test.js.
