// Synthetic examples only. No network requests or configuration changes.
const chooser = document.querySelector('#chooser');
const buttons = chooser.querySelectorAll('button');
const outputs = document.querySelectorAll('.diagram output');
const original = Array.from(outputs, item => item.textContent);
const descriptions = [
  'The gateway keeps its address when the backend moves.',
  '↻ Two targets change. The public name stays put.',
  '↻ The alias and two URLs change. The backend stays put.'
];

buttons.forEach((button, index) => {
  button.addEventListener('click', () => {
    const label = index === 2 ? 'archive' : 'docs';
    const ip = index === 1 ? '192.0.2.20' : '192.0.2.10';
    const url = 'https://' + label + '.example.test';
    const values = [label + ' → gateway', ip + ':18000', url, url, ip];
    document.querySelector('#input').textContent =
      'label = "' + label + '";\nbackend = "' + ip + '";\nport = 18000;';
    buttons.forEach(b => b.setAttribute('aria-pressed', String(b === button)));
    outputs.forEach((item, position) => {
      item.textContent = values[position];
      item.parentElement.classList.toggle('changed', values[position] !== original[position]);
    });
    document.querySelector('#explain').textContent = descriptions[index];
  });
});
chooser.hidden = false;
