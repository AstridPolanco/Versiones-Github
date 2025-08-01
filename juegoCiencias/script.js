const palabras = document.querySelectorAll(".palabra");
const zonas = document.querySelectorAll(".drop-area");

palabras.forEach(p => {
  p.addEventListener("dragstart", e => {
    e.dataTransfer.setData("text/plain", p.textContent.trim().toLowerCase());
    e.dataTransfer.setData("id", p.textContent.trim());
  });
});

zonas.forEach(z => {
  z.addEventListener("dragover", e => e.preventDefault());
  z.addEventListener("drop", e => {
    e.preventDefault();
    const data = e.dataTransfer.getData("text/plain");
    const id = e.dataTransfer.getData("id");
    const correcta = z.dataset.parte.toLowerCase();

    if (data === correcta) {
      z.textContent = id;
      z.style.backgroundColor = "#d4edda";
    } else {
      z.textContent = "❌";
      z.style.backgroundColor = "#f8d7da";
    }
  });
});
