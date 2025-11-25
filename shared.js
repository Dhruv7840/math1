function updateTime() {
  let today = new Date();
  let hour = today.getHours();
  let minute = today.getMinutes();
  let second = today.getSeconds();
  let day = today.getDate();
  let month = today.getMonth() + 1;
  let year = today.getFullYear();
  let ampm = hour >= 12 ? 'PM' : 'AM';
  hour = hour % 12;
  hour = hour ? hour : 12;
  let formattedHour = hour.toString().padStart(2, '0');
  let formattedMinute = minute.toString().padStart(2, '0');
  let formattedSecond = second.toString().padStart(2, '0');
  let formattedDay = day.toString().padStart(2, '0');
  let formattedMonth = month.toString().padStart(2, '0');
  let formattedTime = `Time: ${formattedHour}:${formattedMinute}:${formattedSecond} ${ampm} ${year}-${formattedMonth}-${formattedDay}`;
  document.getElementById('clock').innerText = formattedTime;
}
setInterval(updateTime, 1000);
updateTime();

function pushHistory(text) {
  const history = document.getElementById('history');
  history.innerHTML += text + '<br>';
  history.scrollTop = history.scrollHeight;
}

function calcArea() {
  const length = parseFloat(document.getElementById('area-length').value);
  const width = parseFloat(document.getElementById('area-width').value);
  if (isNaN(length) || isNaN(width)) return;
  const res = `Area: ${(length * width).toFixed(4)}`;
  document.getElementById('area-result').innerText = res;
  pushHistory(res);
}

function calcFactorial() {
  const n = parseInt(document.getElementById('factorial-number').value);
  if (n < 0 || !Number.isInteger(n)) {
    const err = 'Invalid input';
    document.getElementById('factorial-result').innerText = err;
    pushHistory(err);
    return;
  }
  let f = 1;
  for (let i = 2; i <= n; i++) f *= i;
  const res = `Factorial: ${f}`;
  document.getElementById('factorial-result').innerText = res;
  pushHistory(res);
}

function findBiggestNum() {
  const nums = [
    parseFloat(document.getElementById('biggest-1').value),
    parseFloat(document.getElementById('biggest-2').value),
    parseFloat(document.getElementById('biggest-3').value)
  ];
  if (nums.some(isNaN)) return;
  const res = `Biggest: ${Math.max(...nums)}`;
  document.getElementById('biggest-result').innerText = res;
  pushHistory(res);
}

function calcRoot() {
  const index = parseFloat(document.getElementById('root-index').value);
  const radicand = parseFloat(document.getElementById('root-radicand').value);
  if (index === 0 || (radicand < 0 && index % 2 === 0)) {
    const err = 'Invalid input';
    document.getElementById('root-result').innerText = err;
    pushHistory(err);
    return;
  }
  const root = Math.pow(radicand, 1 / index);
  const res = `Result: ${root.toFixed(4)}`;
  document.getElementById('root-result').innerText = res;
  pushHistory(res);
}

function calcAverage() {
  const numbers = document.getElementById('average-numbers').value.split(',').map(Number).filter(n => !isNaN(n));
  if (numbers.length === 0) return;
  const avg = numbers.reduce((a, b) => a + b, 0) / numbers.length;
  const res = `Average: ${avg.toFixed(4)}`;
  document.getElementById('average-result').innerText = res;
  pushHistory(res);
}

function calcPythagorean() {
  const a = parseFloat(document.getElementById('pythagorean-a').value);
  const b = parseFloat(document.getElementById('pythagorean-b').value);
  if (isNaN(a) || isNaN(b)) return;
  const c = Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));
  const res = `Hypotenuse: ${c.toFixed(2)}`;
  document.getElementById('pythagorean-result').innerText = res;
  pushHistory(res);
}

function calcLog() {
  const n = parseFloat(document.getElementById('log-number').value);
  const base = parseFloat(document.getElementById('log-base').value) || Math.E;
  if (n <= 0 || base <= 0) {
    const err = 'Invalid input';
    document.getElementById('log-result').innerText = err;
    pushHistory(err);
    return;
  }
  const res = `Log: ${(Math.log(n) / Math.log(base)).toFixed(4)}`;
  document.getElementById('log-result').innerText = res;
  pushHistory(res);
}

function calcExp() {
  const base = parseFloat(document.getElementById('exp-base').value);
  const exponent = parseFloat(document.getElementById('exp-exponent').value);
  if (isNaN(base) || isNaN(exponent)) return;
  const res = `Result: ${Math.pow(base, exponent).toFixed(4)}`;
  document.getElementById('exp-result').innerText = res;
  pushHistory(res);
}

function calcFibonacci() {
  const n = parseInt(document.getElementById('fib-n').value);
  if (n < 0 || !Number.isInteger(n)) return;
  let a = 0, b = 1;
  for (let i = 0; i < n; i++) [a, b] = [b, a + b];
  const res = `Fibonacci(${n}): ${a}`;
  document.getElementById('fib-result').innerText = res;
  pushHistory(res);
}

let memory = 0;
const display = document.getElementById('display');
if (display) {
  display.removeAttribute('readonly');
  display.addEventListener('keydown', e => {
    if (e.key === 'Enter') {
      if (display.value.trim() === '') return;
      try {
        const result = evalWithCombinatorics(display.value);
        pushHistory(`${display.value} = ${result}`);
        display.value = result;
      } catch {
        display.value = 'Error';
      }
    } else if (e.key === 'Escape') display.value = '';
  });
}

document.querySelectorAll('.calculator-buttons button').forEach(btn => {
  btn.addEventListener("click", () => handleCalc(btn.dataset.value));
});

function handleCalc(value) {
  switch (value) {
    case 'C': display.value = ''; break;
    case 'Back': display.value = display.value.slice(0,-1); break;
    case '=':
      if (display.value.trim() === '') return;
      try {
        const result = evalWithCombinatorics(display.value);
        pushHistory(`${display.value} = ${result}`);
        display.value = result;
      } catch {
        display.value = 'Error';
      }
      break;
    case 'MC': memory = ''; break;
    case 'MR': display.value = display.value === '' ? memory : Number(display.value) + Number(memory); break;
    case 'nCr': display.value += 'nCr('; break;
    case 'nPr': display.value += 'nPr('; break;
    case 'pol': display.value += 'Pol('; break;
    case 'rec': display.value += 'Rec('; break;
    default: display.value += value;
  }
}

function factorial(n) {
  if (n < 0 || !Number.isInteger(n)) throw 'Invalid factorial';
  let f = 1;
  for (let i = 2; i <= n; i++) f *= i;
  return f;
}

function nCr(n, r) {
  if (n < r) return 'Error';
  else {
    return factorial(n) / (factorial(r) * factorial((n - r)));
  }
}

function nPr(n, r) {
  if (n < r) return 'Error';
  else return factorial(n) / factorial((n - r));
}

function Pol(x, y) {
  const r = Math.sqrt(x * x + y * y);
  const theta = Math.atan2(y, x) * (180 / Math.PI);
  return `r = ${r.toFixed(4)}, θ = ${theta.toFixed(2)}°`;
}

function Rec(r, thetaDeg) {
  const thetaRad = thetaDeg * (Math.PI / 180);
  const x = r * Math.cos(thetaRad);
  const y = r * Math.sin(thetaRad);
  return `x = ${x.toFixed(4)}, y = ${y.toFixed(4)}`;
}

function convertUnit() {
  const raw = document.getElementById("unit-convert").innerText.trim();
  const resultEl = document.getElementById("convert-result");
  const value = parseFloat(raw);
  const unit = raw.replace(/[0-9.]/g, "");
  if (isNaN(value)) {
    resultEl.innerText = "Error";
    return;
  }
  if (unit === "cm") {
    resultEl.innerText = `${value}cm = ${(value / 2.54).toFixed(3)}in`;
  } else if (unit === "in") {
    resultEl.innerText = `${value}in = ${(value * 2.54).toFixed(3)}cm`;
  } else if (unit === "kg") {
    resultEl.innerText = `${value}kg = ${(value * 2.20462).toFixed(3)}lb`;
  } else if (unit === "lb") {
    resultEl.innerText = `${value}lb = ${(value / 2.20462).toFixed(3)}kg`;
  } else {
    resultEl.innerText = "Error";
  }
}

function evalWithCombinatorics(expr) {
  let modified = expr.replace(/(\d+)C(\d+)/g, (match, n, r) => nCr(parseInt(n), parseInt(r)));
  modified = modified.replace(/(\d+)P(\d+)/g, (match, n, r) => nPr(parseInt(n), parseInt(r)));
  return eval(modified);
}

let stopwatchInterval;
let stopwatchTime = 0;
let timerInterval;
let timerTime = 0;

function formatTime(seconds) {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return (
    String(hrs).padStart(2, "0") +
    ":" +
    String(mins).padStart(2, "0") +
    ":" +
    String(secs).padStart(2, "0")
  );
}

function startStopwatch() {
  clearInterval(stopwatchInterval);
  stopwatchInterval = setInterval(() => {
    stopwatchTime++;
    document.getElementById("time1").textContent = formatTime(stopwatchTime);
  }, 1000);
}

function stopStopwatch() { clearInterval(stopwatchInterval); }

function resetStopwatch() {
  clearInterval(stopwatchInterval);
  stopwatchTime = 0;
  document.getElementById("time1").textContent = "00:00:00";
}

function startTimer() {
  clearInterval(timerInterval);
  const input = document.getElementById("timer");
  timerTime = Number(input.value);
  const display = document.getElementById("time2");

  if (isNaN(timerTime) || timerTime <= 0) {
    display.textContent = "Enter valid time";
    return;
  }

  display.textContent = formatTime(timerTime);

  timerInterval = setInterval(() => {
    timerTime--;
    display.textContent = formatTime(timerTime);
    if (timerTime <= 0) {
      clearInterval(timerInterval);
      display.textContent = "Time's up!";
    }
  }, 1000);
}

const modeBtn = document.getElementById('mode-btn');
const body = document.body;
document.body.classList.add('light');

modeBtn.addEventListener('click', () => {
  if (body.classList.contains('light')) {
    body.classList.remove('light');
    body.classList.add('dark');
  } else {
    body.classList.remove('dark');
    body.classList.add('light');
  }
});
export default modeBtn;

window.Tool = {
  pushHistory,
  calcArea,
  calcFactorial,
  findBiggestNum,
  calcRoot,
  calcAverage,
  calcPythagorean,
  calcLog,
  calcExp,
  calcFibonacci,
  nCr,
  nPr,
  Pol,
  Rec,
  convertUnit,
  startStopwatch,
  stopStopwatch,
  resetStopwatch,
  startTimer
};