import { projectQueue } from './model.js';

const form = document.querySelector('#scenario');
const bars = document.querySelector('#bars');
const table = document.querySelector('#daily');
const number = new Intl.NumberFormat('pt-BR');
let exportedRows = [];

function render() {
  const fields = Object.fromEntries(Array.from(new FormData(form), ([key, value]) => [key, Number(value)]));
  const current = projectQueue(fields);
  const alternative = projectQueue({ ...fields, agents: fields.alternative });
  const difference = current.final - alternative.final;
  const count = number.format(Math.abs(difference));
  const days = fields.days === 1 ? 'um dia' : `${fields.days} dias`;
  const tickets = Math.abs(difference) === 1 ? 'chamado' : 'chamados';
  document.querySelector('#summary').textContent = difference === 0
    ? `Os dois cenários terminam com a mesma fila após ${days}.`
    : `O cenário alternativo termina com ${count} ${tickets} a ${difference > 0 ? 'menos' : 'mais'} na fila.`;

  for (const [name, result] of Object.entries({ current, alternative })) {
    document.querySelector(`#${name}-final`).textContent = number.format(result.final);
    document.querySelector(`#${name}-capacity`).textContent =
      `Pendentes no último dia · capacidade de ${number.format(result.capacity)}/dia`;
  }

  const scale = Math.max(1, ...current.timeline.map(day => day.backlog), ...alternative.timeline.map(day => day.backlog));
  bars.replaceChildren();
  table.replaceChildren();
  exportedRows = [];
  current.timeline.forEach((day, index) => {
    const comparison = alternative.timeline[index];
    const chartRow = document.createElement('div');
    chartRow.className = 'chart-row';
    const label = document.createElement('span');
    label.textContent = `Dia ${day.day}`;
    const tracks = document.createElement('div');
    tracks.className = 'tracks';
    for (const count of [day.backlog, comparison.backlog]) {
      const track = document.createElement('div');
      const bar = document.createElement('span');
      bar.style.width = `${100 * count / scale}%`;
      track.append(bar);
      tracks.append(track);
    }
    chartRow.append(label, tracks);
    bars.append(chartRow);

    const values = [day.day, day.resolved, day.backlog, comparison.resolved, comparison.backlog];
    const row = table.insertRow();
    values.forEach(value => { row.insertCell().textContent = number.format(value); });
    exportedRows.push(values.join(','));
  });
}

form.addEventListener('submit', event => {
  event.preventDefault();
  render();
});
form.addEventListener('reset', () => requestAnimationFrame(render));
document.querySelector('#export').addEventListener('click', () => {
  const header = 'dia,resolvidos_atual,pendentes_atual,resolvidos_alternativa,pendentes_alternativa';
  const url = URL.createObjectURL(new Blob([[header, ...exportedRows].join('\n') + '\n'], { type: 'text/csv' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = 'projecao-atendimento.csv';
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
render();
