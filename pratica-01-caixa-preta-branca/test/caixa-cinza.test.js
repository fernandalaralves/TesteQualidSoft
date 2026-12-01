const test = require("node:test");
const assert = require("node:assert/strict");
const { precoIngresso } = require("../src/ingresso.js");

test("adulto, sábado: preço integral", () => {
  assert.equal(precoIngresso(30, "sab", false), 30);
});

test("adulto, domingo: preço integral", () => {
  assert.equal(precoIngresso(30, "dom", false), 30);
});

test("criança com até 2 anos não paga (idade 0)", () => {
  assert.equal(precoIngresso(0, "sab", false), 0);
});

test("criança com até 2 anos não paga (idade 2)", () => {
  assert.equal(precoIngresso(2, "sab", false), 0);
});

test("criança de 3 anos paga inteira", () => {
  assert.equal(precoIngresso(3, "sab", false), 30);
});

test("estudante, sábado: meia-entrada", () => {
  assert.equal(precoIngresso(20, "sab", true), 15);
});

test("idoso (60 anos), sábado: meia-entrada", () => {
  assert.equal(precoIngresso(60, "sab", false), 15);
});

test("idoso (65 anos), sábado: meia-entrada", () => {
  assert.equal(precoIngresso(65, "sab", false), 15);
});

test("estudante com 60 anos ou mais paga uma única meia-entrada", () => {
  assert.equal(precoIngresso(60, "sab", true), 15);
});

test("estudante com 65 anos paga uma única meia-entrada", () => {
  assert.equal(precoIngresso(65, "sab", true), 15);
});

test("adulto, terça-feira: 20% de desconto sobre a inteira", () => {
  assert.equal(precoIngresso(30, "ter", false), 24);
});

test("estudante, terça-feira: 20% de desconto sobre a meia-entrada", () => {
  assert.equal(precoIngresso(20, "ter", true), 12);
});

test("idoso, terça-feira: 20% de desconto sobre a meia-entrada", () => {
  assert.equal(precoIngresso(65, "ter", false), 12);
});

test("estudante com 65 anos, terça-feira: desconto sobre uma única meia-entrada", () => {
  assert.equal(precoIngresso(65, "ter", true), 12);
});

test("criança com até 2 anos não paga mesmo na terça-feira", () => {
  assert.equal(precoIngresso(2, "ter", false), 0);
});

test("dia 'terca' (sem acento) é inválido conforme a especificação", () => {
  assert.throws(() => precoIngresso(30, "terca", false), Error);
});

test("dia 'ter' é válido conforme a especificação", () => {
  assert.equal(precoIngresso(30, "ter", false), 24);
});

test("dia 'seg' é válido", () => {
  assert.equal(precoIngresso(30, "seg", false), 30);
});

test("dia 'qua' não aplica promoção adolescente da especificação", () => {
  assert.equal(precoIngresso(15, "qua", false), 30);
});

test("dia 'qui' é válido", () => {
  assert.equal(precoIngresso(30, "qui", false), 30);
});

test("dia 'sex' é válido", () => {
  assert.equal(precoIngresso(30, "sex", false), 30);
});

test("erro para dia da semana inválido", () => {
  assert.throws(() => precoIngresso(30, "feriado", false), Error);
});

test("erro para idade não inteira", () => {
  assert.throws(() => precoIngresso(30.5, "sab", false), Error);
});

test("erro para idade negativa", () => {
  assert.throws(() => precoIngresso(-1, "sab", false), Error);
});

test("erro para idade maior que 120", () => {
  assert.throws(() => precoIngresso(121, "sab", false), Error);
});

test("idade 120 é válida", () => {
  assert.equal(precoIngresso(120, "sab", false), 15);
});