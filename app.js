const $ = id => document.getElementById(id);
const calculator = new Calculator();
$('calculate').onclick = () => {
  const answer = $('answer');
  try {
    const a = $('a').valueAsNumber, b = $('b').valueAsNumber, op = $('op').value;
    const f = calculateWith(functional, a, b, op);
    const o = calculateWith(calculator, a, b, op);
    answer.className = '';
    answer.textContent = `Функції: ${f} | ООП: ${o}`;
  } catch (error) { answer.className = 'error'; answer.textContent = `Помилка: ${error.message}`; }
};
$('run').onclick = () => {
  $('run').disabled = true;
  $('status').textContent = 'Виконується тестування…';
  setTimeout(() => {
    try {
      const data = compare();
      window.lastBenchmark = data;
      const rows = $('rows'); rows.replaceChildren();
      const addRow = values => {
        const row = rows.insertRow();
        values.forEach(value => { row.insertCell().textContent = value; });
      };
      data.forEach(r => addRow([operations[r.op], r.functional.toFixed(3), r.oop.toFixed(3), r.checksum.toFixed(2)]));
      const sum = key => data.reduce((s,r) => s+r[key],0).toFixed(3);
      addRow(['Сума медіан', sum('functional'), sum('oop'), 'збігаються']);
      $('status').textContent = 'Готово: 7 операцій, 5 повторів; контрольні суми збігаються.';
    } catch (error) { $('status').textContent = error.message; }
    finally { $('run').disabled = false; }
  }, 30);
};
