const { program } = require('commander');
const fs = require('fs');

// ---------- Параметри командного рядка ----------
program
  .requiredOption('-i, --input <path>', 'input JSON file path')
  .option('-o, --output <path>', 'output file path')
  .option('-d, --display', 'display result in console')
  .option('-m, --mfo', 'show MFO code before bank name')
  .option('-n, --normal', 'show only banks with COD_STATE = 1');

program.parse(process.argv);
const options = program.opts();

// ---------- Перевірка обов’язкового параметра ----------
if (!options.input) {
  console.error('Please, specify input file');
  process.exit(1);
}

if (!fs.existsSync(options.input)) {
  console.error('Cannot find input file');
  process.exit(1);
}

// ---------- Читання JSON ----------
const data = JSON.parse(fs.readFileSync(options.input, 'utf8'));

// ---------- Обробка ----------
let result = data;
if (options.normal) {
  result = result.filter(bank => bank.COD_STATE === "1" || bank.COD_STATE === 1);
}

let outputLines = result.map(bank => {
  let line = '';
  if (options.mfo) line += `${bank.MFO} `;
  line += `${bank.NAME || bank.BankName}`;
  return line;
});

const output = outputLines.join('\n');

// ---------- Вивід ----------
if (options.display) {
  console.log(output);
}

if (options.output) {
  fs.writeFileSync(options.output, output);
}
