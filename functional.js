// Окремі чисті функції: результат залежить лише від аргументів.
const functional = Object.freeze({
  add: (a, b) => a + b,
  sub: (a, b) => a - b,
  mul: (a, b) => a * b,
  div: (a, b) => { if (b === 0) throw new RangeError('Ділення на нуль'); return a / b; },
  mod: (a, b) => { if (b === 0) throw new RangeError('Остача від ділення на нуль'); return a % b; },
  left: (a, b) => a << b,
  right: (a, b) => a >> b
});
