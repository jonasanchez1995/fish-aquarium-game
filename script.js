const aquarium = document.getElementById("aquarium");
const toast = document.getElementById("toast");
const coinsEl = document.getElementById("coins");
const energyEl = document.getElementById("energy");
let coins = 120;
let energy = 110;
let selectedTool = null;
let collected = 0;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1300);
}

for (let i = 0; i < 15; i++) {
  const bubble = document.createElement("span");
  bubble.className = "bubble";
  bubble.style.left = `${8 + ((i * 37) % 84)}%`;
  bubble.style.animationDelay = `${(i * 0.43) % 5}s`;
  bubble.style.animationDuration = `${4 + (i % 4)}s`;
  bubble.style.width = bubble.style.height = `${4 + (i % 5)}px`;
  document.getElementById("bubbles").appendChild(bubble);
}

document.queryAll = () => {};

document.querySelectorAll(".tray-slot").forEach(slot => {
  slot.addEventListener("click", () => {
    document.querySelectorAll(".tray-slot").forEach(s => s.classList.remove("selected"));
    slot.classList.add("selected");
    selectedTool = slot.dataset.tool;
    showToast(selectedTool === "net" ? "Red seleccionada" : "Herramienta seleccionada");
  });
});

document.querySelectorAll(".fish").forEach(fish => {
  fish.addEventListener("click", () => {
    if (fish.classList.contains("collected")) return;
    if (selectedTool !== "net") {
      showToast("Selecciona la red");
      return;
    }
    fish.classList.add("collected");
    collected++;
    coins += 15;
    energy = Math.max(0, energy - 3);
    coinsEl.textContent = coins;
    energyEl.textContent = energy;
    document.getElementById("energyBar").style.width = `${Math.max(8, energy / 110 * 100)}%`;
    showToast("+15 monedas");
    setTimeout(() => {
      fish.classList.remove("collected");
      const randomX = 8 + Math.random() * 78;
      const randomY = 10 + Math.random() * 42;
      fish.style.left = `${randomX}%`;
      fish.style.top = `${randomY}%`;
      fish.style.bottom = "auto";
    }, 900);
  });
});

document.getElementById("coinPlus").addEventListener("click", () => showToast("Tienda de monedas"));
document.querySelector(".heart-tool").addEventListener("click", () => showToast("Vida: " + document.getElementById("hearts").textContent));
document.getElementById("saleBubble").addEventListener("click", () => showToast("Oferta especial"));
document.getElementById("taskButton").addEventListener("click", () => showToast("Atrapa 3 peces"));
document.querySelector(".search").addEventListener("click", () => showToast("Encuentra los peces"));
