let count = 0; 
const counter = document.getElementById("counter");
const plus = document.getElementById("plus");
const minus = document.getElementById("minus");

plus.addEventListener("click", () => {
    count++;
    counter.innerText = count;
    counter.style.color = "green";
});

minus.addEventListener("click", () => {
    if (count > 0) {
        count--;
        counter.innerText = count;
        counter.style.color = "red";
    }
});

const block = document.querySelector('.block-1');
const text = document.querySelector('.text');

block.addEventListener("mousemove", function(event) {
  const x = event.offsetX;
  const y = event.offsetY;

  text.innerText = `x: ${x} y: ${y}`;
});

const input = document.getElementById("colorInput");

input.addEventListener("input", () => {
  document.body.style.backgroundColor = input.value;
});