// Запуск: node tests/test.js (з кореня проєкту)
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const path = require('node:path');
const context = vm.createContext({ performance });
for (const name of ['functional.js', 'oop.js', 'benchmark.js'])
  vm.runInContext(fs.readFileSync(path.join(__dirname, '..', name), 'utf8'), context);
vm.runInContext('globalThis.engines = [functional, new Calculator()]; globalThis.calc = calculateWith;', context);
let passed = 0;
for (const engine of context.engines) {
  for (const [op,a,b,expected] of [['add',24,3,27],['sub',24,3,21],['mul',24,3,72],['div',24,3,8],['mod',25,3,1],['left',24,3,192],['right',24,3,3],['div',1,4,.25],['add',-2,5,3]]) {
    assert.equal(context.calc(engine,a,b,op),expected); passed++;
  }
  for (const [op,a,b] of [['div',5,0],['mod',5,0],['add',NaN,3],['left',1.5,2],['right',1,32],['wrong',1,2],['mul',1e308,10],['add',Infinity,2]]) {
    assert.throws(()=>context.calc(engine,a,b,op)); passed++;
  }
}
console.log(`${passed} tests passed (17 per approach)`);
