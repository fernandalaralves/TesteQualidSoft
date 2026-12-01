```javascript
const test = require("node:test");
const assert = require("node:assert/strict");
const { precoIngresso } = require("../src/ingresso.js");

test("precoIngresso - criança até 5 anos é grátis", () => {
  assert.equal(precoIngresso(0), 0);
  assert.equal(precoIngresso(3), 0);
  assert.equal(precoIngresso(5), 0);
});

test("precoIngresso - criança de 6 a 12 anos paga meia", () => {
  assert.equal(precoIngresso(6), 15);
  assert.equal(precoIngresso(9), 15);
  assert.equal(precoIngresso(12), 15);
});

test("precoIngresso - adulto de 13 a 59 anos paga inteira", () => {
  assert.equal(precoIngresso(13), 30);
  assert.equal(precoIngresso(35), 30);
  assert.equal(precoIngresso(59), 30);
});

test("precoIngresso - idoso a partir de 60 anos é grátis", () => {
  assert.equal(precoIngresso(60), 0);
  assert.equal(precoIngresso(75), 0);
  assert.equal(precoIngresso(120), 0);
});

test("precoIngresso - estudante paga meia em qualquer idade adulta", () => {
  assert.equal(precoIngresso(20, true), 15);
  assert.equal(precoIngresso(59, true), 15);
});

test("precoIngresso - estudante criança de 6 a 12 continua meia", () => {
  assert.equal(precoIngresso(10, true), 15);
});

test("precoIngresso - estudante idoso continua grátis", () => {
  assert.equal(precoIngresso(65, true), 0);
});

test("precoIngresso - estudante criança até 5 anos continua grátis", () => {
  assert.equal(precoIngresso(5, true), 0);
});

test("precoIngresso - erro para idade negativa", () => {
  assert.throws(() => precoIngresso(-1), RangeError);
  assert.throws(() => precoIngresso(-100), RangeError);
});

test("precoIngresso - erro para idade não numérica", () => {
  assert.throws(() => precoIngresso("10"), TypeError);
  assert.throws(() => precoIngresso(null), TypeError);
  assert.throws(() => precoIngresso(undefined), TypeError);
  assert.throws(() => precoIngresso(NaN), TypeError);
});

test("precoIngresso - erro para idade não inteira", () => {
  assert.throws(() => precoIngresso(10.5), TypeError);
  assert.throws(() => precoIngresso(30.1), TypeError);
});
```