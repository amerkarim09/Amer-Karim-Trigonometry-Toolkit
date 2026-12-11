# Amer Karim - Trigonometry Toolkit

The trigonometry the Thanawiya maths and mechanics papers ask for, as a working page: the ratios at any
angle with the quadrant and the exact value, a right triangle solved from one angle and one side, the
sine rule, the cosine rule, the area of a triangle and the angle between three known sides.

Every number on the page comes from `lib.js`, the same file the test suite runs, so the page and the
tests cannot drift apart.

## What it does

- **sin, cos and tan** at any angle, in degrees and radians, with the quadrant the angle ends in and the
  exact fraction for 0, 30, 45, 60 and 90 degrees. `tan 90` is refused rather than printed as a huge
  number.
- **A right triangle** from one acute angle and the opposite, adjacent or hypotenuse side: both other
  sides and the second acute angle.
- **The sine rule** for a side, and for the angle, refusing a triangle that cannot exist.
- **The cosine rule** for the third side and for the angle, so Pythagoras shows up as the special case at
  90 degrees.
- **Area** from two sides and the angle between them.
- Refusals: an angle outside 0 to 180 degrees where a triangle needs one, a side that is not positive, an
  impossible triangle and text that is not a number all raise a clear message.

## Run the tests

```bash
npm test
```

Node 18, 20 and 22 are tested in CI (`.github/workflows/ci.yml`), which also checks that the page still
loads `lib.js`.

## Files

- `lib.js` - every calculation and the exact-value table, no DOM.
- `index.html` - the page, Arabic, right to left, calling `lib.js`.
- `test/trig.test.mjs` - the suite.

## License

MIT, Amer Karim.