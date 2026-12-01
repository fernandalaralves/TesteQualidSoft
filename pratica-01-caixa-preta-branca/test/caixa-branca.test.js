const { test } = require("node:test");
const assert = require("node:assert/strict");
const { precoIngresso } = require("../src/ingresso.js");

test("lança erro para dia da semana inválido", () => {
  assert.throws(() => precoIngresso(25, "feriado", false), /Dia da semana inválido/);
});

test("lança erro para dia vazio", () => {
  assert.throws(() => precoIngresso(25, "", false), /Dia da semana inválido/);
});

test("aceita todos os dias válidos sem lançar erro", () => {
  for (const dia of ["dom", "seg", "terca", "qua", "qui", "sex", "sab"]) {
    assert.doesNotThrow(() => precoIngresso(25, dia, false));
  }
});

test("bebê com menos de 2 anos é grátis", () => {
  assert.equal(precoIngresso(1, "seg", false), 0);
});

test("bebê com menos de 2 anos é grátis mesmo em dia de promoção", () => {
  assert.equal(precoIngresso(0, "terca", true), 0);
});

test("adolescente de 13 a 17 anos na quarta-feira paga 10", () => {
  assert.equal(precoIngresso(13, "qua", false), 10);
  assert.equal(precoIngresso(17, "qua", true), 10);
});

test("adolescente de 12 anos na quarta-feira não recebe promoção", () => {
  assert.equal(precoIngresso(12, "qua", false), 30);
});

test("adolescente de 18 anos na quarta-feira não recebe promoção", () => {
  assert.equal(precoIngresso(18, "qua", false), 30);
});

test("adulto sem benefícios paga inteira em dia comum", () => {
  assert.equal(precoIngresso(30, "seg", false), 30);
});

test("estudante paga meia", () => {
  assert.equal(precoIngresso(30, "seg", true), 15);
});

test("idoso acima de 60 paga meia", () => {
  assert.equal(precoIngresso(61, "seg", false), 15);
});

test("idoso com exatamente 60 anos paga inteira", () => {
  assert.equal(precoIngresso(60, "seg", false), 30);
});

test("estudante idoso acumula descontos pagando um quarto", () => {
  assert.equal(precoIngresso(65, "seg", true), 7.5);
});

test("terça-feira aplica 20% de desconto sobre a inteira", () => {
  assert.equal(precoIngresso(30, "terca", false), 24);
});

test("terça-feira aplica desconto sobre a meia de estudante", () => {
  assert.equal(precoIngresso(30, "terca", true), 12);
});

test("terça-feira aplica desconto sobre meia de idoso", () => {
  assert.equal(precoIngresso(70, "terca", false), 12);
});

test("terça-feira com estudante idoso aplica todos os descontos", () => {
  assert.equal(precoIngresso(70, "terca", true), 6);
});

test("terça-feira com bebê continua grátis", () => {
  assert.equal(precoIngresso(1, "terca", false), 0);
});

test("promoção adolescente de quarta não sofre desconto de terça", () => {
  assert.equal(precoIngresso(15, "qua", true), 10);
});