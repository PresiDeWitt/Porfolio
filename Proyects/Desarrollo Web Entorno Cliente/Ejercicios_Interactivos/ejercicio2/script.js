const colors = ["blue", "red", "green", "yellow"];
let currentIndex = 0;

function cambiarColor() {
    const p = document.getElementById("texto");
    p.style.color = colors[currentIndex];
    currentIndex = (currentIndex + 1) % colors.length;
}