document.getElementById("btn").addEventListener("click", () => {
  alert("At your service! We are located inside Kwabenya Opposite Pappa's Pizza. Call us at 0598905056 for inquiries.");
});
const button = document.querySelector("button");
let count = 0;

button.addEventListener("click", function () {
  count = count + 1;
  button.textContent = "Clicked " + count + " times";
  if (count === 10) {
    button.textContent = "Ei, 10 clicks!";
    button.style.backgroundColor = "green";
  }
});
