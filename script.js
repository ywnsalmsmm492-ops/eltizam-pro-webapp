let count = 0;
const btn = document.getElementById("btn");
const message = document.getElementById("message");

btn.addEventListener("click", () => {
  count++;
  message.textContent = `تم الضغط ${count} مرة`;
});
