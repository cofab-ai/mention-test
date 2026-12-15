const test = require("node:test");
const assert = require("node:assert/strict");

const { capitalize } = require("../utils/strings");

test("capitalize uppercases the first character", () => {
  assert.equal(capitalize("hello"), "Hello");
});
