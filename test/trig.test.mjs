import { test } from "node:test";
import assert from "node:assert/strict";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const T = require("../lib.js");
const close = (got, want, tol, label) =>
  assert.ok(Math.abs(got - want) <= tol, `${label}: got ${got}, expected ${want}`);

test("the ratios at the angles the exam uses", () => {
  close(T.sinDeg(30), 0.5, 1e-12, "sin 30");
  close(T.cosDeg(60), 0.5, 1e-12, "cos 60");
  close(T.sinDeg(45), Math.SQRT2 / 2, 1e-12, "sin 45");
  close(T.tanDeg(45), 1, 1e-12, "tan 45");
  close(T.tanDeg(0), 0, 1e-12, "tan 0");
  assert.throws(() => T.tanDeg(90), /مش معرّف/);
  assert.throws(() => T.tanDeg(270), /مش معرّف/);
});

test("degrees and radians convert both ways", () => {
  close(T.toRadians(180), Math.PI, 1e-12, "180 degrees");
  close(T.toDegrees(Math.PI / 2), 90, 1e-12, "a quarter turn");
});

test("a right triangle is solved from one angle and one side", () => {
  const fromOpposite = T.rightTriangle(30, 5, "opposite");
  close(fromOpposite.hypotenuse, 10, 1e-12, "opposite of 30 is half the hypotenuse");
  close(fromOpposite.adjacent, 5 * Math.sqrt(3), 1e-12, "and the adjacent follows");
  close(fromOpposite.B, 60, 1e-12, "the other acute angle");
  const fromHypotenuse = T.rightTriangle(30, 10, "hypotenuse");
  close(fromHypotenuse.opposite, 5, 1e-12, "and back the other way");
  const fromAdjacent = T.rightTriangle(45, 7, "adjacent");
  close(fromAdjacent.opposite, 7, 1e-12, "45 degrees makes the two legs equal");
  assert.throws(() => T.rightTriangle(30, 5, "side"), /opposite/);
  assert.throws(() => T.rightTriangle(0, 5, "opposite"), /بين صفر و180/);
});

test("the sine rule gives the side and the angle", () => {
  close(T.sineRuleSide(5, 30, 90), 10, 1e-12, "a = 5 opposite 30, so the hypotenuse is 10");
  close(T.sineRuleAngle(5, 30, 10), 90, 1e-5, "and the angle comes back, to the precision the arcsine gives");
  assert.throws(() => T.sineRuleAngle(5, 30, 20), /مفيش مثلث/);
});

test("the cosine rule gives the side and the angle", () => {
  close(T.cosineRuleSide(3, 4, 90), 5, 1e-12, "Pythagoras is the cosine rule at 90 degrees");
  close(T.cosineRuleAngle(3, 4, 5), 90, 1e-9, "and the right angle comes back");
  close(T.cosineRuleSide(2, 2, 60), 2, 1e-12, "an equilateral triangle from two sides and 60 degrees");
  assert.throws(() => T.cosineRuleAngle(1, 1, 5), /مفيش مثلث/);
});

test("the area from two sides and the angle between them", () => {
  close(T.triangleArea(3, 4, 90), 6, 1e-12, "half of three by four");
  close(T.triangleArea(2, 2, 60), Math.sqrt(3), 1e-12, "an equilateral triangle of side two");
});

test("the exact values are the fractions the student writes", () => {
  assert.equal(T.exactValue(30, "sin"), "1/2");
  assert.equal(T.exactValue(45, "tan"), "1");
  assert.equal(T.exactValue(60, "cos"), "1/2");
  assert.equal(T.exactValue(90, "tan"), "غير معرّف");
  assert.throws(() => T.exactValue(37, "sin"), /0 و30 و45 و60 و90/);
  assert.throws(() => T.exactValue(30, "cot"), /sin/);
});

test("the quadrant of an angle, wrapping past a full turn", () => {
  assert.equal(T.quadrant(45), "first");
  assert.equal(T.quadrant(135), "second");
  assert.equal(T.quadrant(225), "third");
  assert.equal(T.quadrant(315), "fourth");
  assert.equal(T.quadrant(450), "on the axis", "450 degrees is 90 degrees, which sits on the axis");
  assert.equal(T.quadrant(180), "on the axis");
});

test("nonsense input is refused, not guessed", () => {
  assert.throws(() => T.sinDeg("abc"), /مش رقم/);
  assert.throws(() => T.rightTriangle(30, 0, "opposite"), /أكبر من صفر/);
  assert.throws(() => T.sineRuleSide(-5, 30, 60), /أكبر من صفر/);
});