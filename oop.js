// Обчислення згруповані у класі; екземпляр має спільний інтерфейс.
class Calculator {
  add(a, b) { return a + b; }
  sub(a, b) { return a - b; }
  mul(a, b) { return a * b; }
  div(a, b) { if (b === 0) throw new RangeError('Ділення на нуль'); return a / b; }
  mod(a, b) { if (b === 0) throw new RangeError('Остача від ділення на нуль'); return a % b; }
  left(a, b) { return a << b; }
  right(a, b) { return a >> b; }
}
