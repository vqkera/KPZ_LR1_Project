const operations = { add: '+', sub: '−', mul: '×', div: '÷', mod: '%', left: '<<', right: '>>' };
const count = 1_000_000;
function validate(a, b, op) {
  if (!Object.hasOwn(operations, op)) throw new Error('Невідома операція');
  if (!Number.isFinite(a) || !Number.isFinite(b)) throw new Error('Введіть два скінченні числа');
  if (op === 'left' || op === 'right') {
    if (!Number.isInteger(a) || a < -2147483648 || a > 2147483647 || !Number.isInteger(b) || b < 0 || b > 31)
      throw new RangeError('Для зсуву: ціле 32-бітне число та кількість бітів від 0 до 31');
  }
}
function calculateWith(engine, a, b, op) {
  validate(a, b, op);
  const value = engine[op](a, b);
  if (!Number.isFinite(value)) throw new RangeError('Результат поза діапазоном Number');
  return value;
}
function measure(engine, op, iterations) {
  let checksum = 0;
  const start = performance.now();
  for (let i = 0; i < iterations; i++) {
    // Різні операнди, дільник ніколи не дорівнює нулю.
    checksum += engine[op]((i % 1024) + 1, (i % 15) + 1);
  }
  return { ms: performance.now() - start, checksum };
}
function median(values) { return [...values].sort((a,b) => a-b)[Math.floor(values.length/2)]; }
function compare() {
  const object = new Calculator();
  return Object.keys(operations).map(op => {
    measure(functional, op, 20000); measure(object, op, 20000);
    const f = [], o = [];
    let checksum;
    for (let i = 0; i < 5; i++) {
      let x, y;
      if (i % 2 === 0) { x = measure(functional, op, count); y = measure(object, op, count); }
      else { y = measure(object, op, count); x = measure(functional, op, count); }
      if (x.checksum !== y.checksum) throw new Error('Контрольні суми різняться');
      f.push(x.ms); o.push(y.ms); checksum = x.checksum;
    }
    return { op, functional: median(f), oop: median(o), checksum };
  });
}
