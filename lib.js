// Amer Karim Trigonometry Toolkit - ratios, right triangles, the sine and cosine rules, radians (no DOM)
(function (root) {
  'use strict';
  var D2R = Math.PI / 180;

  function pos(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    if (n <= 0) throw new Error('القيمة ' + name + ' لازم تكون أكبر من صفر');
    return n;
  }
  function real(v, name) {
    var n = Number(v);
    if (!isFinite(n)) throw new Error('القيمة ' + name + ' مش رقم');
    return n;
  }
  function angle(v, name) {
    var a = real(v, name);
    if (a <= 0 || a >= 180) throw new Error('الزاوية ' + name + ' لازم تكون بين صفر و180 درجة');
    return a;
  }

  function toRadians(deg) { return real(deg, 'الزاوية') * D2R; }
  function toDegrees(rad) { return real(rad, 'الزاوية') / D2R; }

  function sinDeg(deg) { return Math.sin(real(deg, 'الزاوية') * D2R); }
  function cosDeg(deg) { return Math.cos(real(deg, 'الزاوية') * D2R); }
  function tanDeg(deg) {
    var a = real(deg, 'الزاوية');
    if (Math.abs(((a % 180) + 180) % 180 - 90) < 1e-9) throw new Error('ظل 90 درجة مش معرّف');
    return Math.tan(a * D2R);
  }

  // A right triangle: give one acute angle and one side, get the other two sides
  // which: 'opposite' | 'adjacent' | 'hypotenuse' says which side you gave
  function rightTriangle(angleDeg, side, which) {
    var A = angle(angleDeg, 'A');
    var s = pos(side, 'الضلع');
    var sin = Math.sin(A * D2R), cos = Math.cos(A * D2R), tan = Math.tan(A * D2R);
    var opposite, adjacent, hypotenuse;
    if (which === 'opposite') { opposite = s; hypotenuse = s / sin; adjacent = s / tan; }
    else if (which === 'adjacent') { adjacent = s; hypotenuse = s / cos; opposite = s * tan; }
    else if (which === 'hypotenuse') { hypotenuse = s; opposite = s * sin; adjacent = s * cos; }
    else throw new Error('قول لي الضلع المعطى: opposite أو adjacent أو hypotenuse');
    var B = 90 - A;
    return { A: A, B: B, C: 90, opposite: opposite, adjacent: adjacent, hypotenuse: hypotenuse };
  }

  // Sine rule: a / sin A = b / sin B, so b = a sin B / sin A
  function sineRuleSide(a, angleA, angleB) {
    return pos(a, 'الضلع a') * Math.sin(angle(angleB, 'B') * D2R) / Math.sin(angle(angleA, 'A') * D2R);
  }
  // The angle opposite a known side, from the same rule
  function sineRuleAngle(a, angleA, b) {
    var s = pos(b, 'الضلع b') * Math.sin(angle(angleA, 'A') * D2R) / pos(a, 'الضلع a');
    if (s > 1 + 1e-12) throw new Error('مفيش مثلث بالقياسات دي');
    return Math.asin(Math.min(1, s)) / D2R;
  }

  // Cosine rule: c^2 = a^2 + b^2 - 2ab cos C
  function cosineRuleSide(a, b, angleC) {
    var A = pos(a, 'الضلع a'), B = pos(b, 'الضلع b'), C = angle(angleC, 'C') * D2R;
    return Math.sqrt(A * A + B * B - 2 * A * B * Math.cos(C));
  }
  // The angle opposite c, from the same rule
  function cosineRuleAngle(a, b, c) {
    var A = pos(a, 'الضلع a'), B = pos(b, 'الضلع b'), C = pos(c, 'الضلع c');
    var cosC = (A * A + B * B - C * C) / (2 * A * B);
    if (cosC > 1 + 1e-12 || cosC < -1 - 1e-12) throw new Error('مفيش مثلث بالقياسات دي');
    return Math.acos(Math.max(-1, Math.min(1, cosC))) / D2R;
  }

  // Area of a triangle from two sides and the angle between them
  function triangleArea(a, b, angleC) {
    return 0.5 * pos(a, 'الضلع a') * pos(b, 'الضلع b') * Math.sin(angle(angleC, 'C') * D2R);
  }

  // The exact values the exam asks for, as fractions the student writes
  var EXACT = {
    '0': { sin: '0', cos: '1', tan: '0' },
    '30': { sin: '1/2', cos: '√3/2', tan: '1/√3' },
    '45': { sin: '√2/2', cos: '√2/2', tan: '1' },
    '60': { sin: '√3/2', cos: '1/2', tan: '√3' },
    '90': { sin: '1', cos: '0', tan: 'غير معرّف' }
  };
  function exactValue(angleDeg, ratio) {
    var key = String(real(angleDeg, 'الزاوية'));
    if (!EXACT[key]) throw new Error('القيم المضبوطة موجودة للزوايا 0 و30 و45 و60 و90 بس');
    var r = String(ratio || '').toLowerCase();
    if (!EXACT[key][r]) throw new Error('النسبة لازم تكون sin أو cos أو tan');
    return EXACT[key][r];
  }

  // The quadrant an angle ends in, in degrees, for the sign of the ratios
  function quadrant(angleDeg) {
    var a = ((real(angleDeg, 'الزاوية') % 360) + 360) % 360;
    if (a === 0 || a === 90 || a === 180 || a === 270) return 'on the axis';
    if (a < 90) return 'first';
    if (a < 180) return 'second';
    if (a < 270) return 'third';
    return 'fourth';
  }

  var api = {
    toRadians: toRadians,
    toDegrees: toDegrees,
    sinDeg: sinDeg,
    cosDeg: cosDeg,
    tanDeg: tanDeg,
    rightTriangle: rightTriangle,
    sineRuleSide: sineRuleSide,
    sineRuleAngle: sineRuleAngle,
    cosineRuleSide: cosineRuleSide,
    cosineRuleAngle: cosineRuleAngle,
    triangleArea: triangleArea,
    exactValue: exactValue,
    quadrant: quadrant,
    EXACT: EXACT
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Trig = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);