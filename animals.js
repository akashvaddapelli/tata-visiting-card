function calculate(a, b, c) {
  if (a && b && c) {
    const p = a * a + b * b + c * c + 2 * (a * b + b * c + c * a);
    return p;
  } else if (a && b) {
    const q = a * a + b * b + 2 * (a * b);
    return q;
  } else {
    return null;
  }
}

const r = calculate(2, 2);
const s = calculate(4, 5, 6);
const z = calculate(3, 3, 3);
const x = calculate(r, s, z);
const t = calculate(null, undefined);
const u = calculate(3, undefined, null);

console.log(r);
console.log(s);
console.log(t);
console.log(u);
console.log(x);
console.log(z);
