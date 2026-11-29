const button = document.getElementById('click-btn');
const counter = document.getElementById('counter');

let count = 0;

button.addEventListener('click', () => {
  count += 1;
  counter.textContent = `点击次数：${count}`;
});
