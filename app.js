// Bienvenida -> llevar a home.html
document.getElementById("enterBtn")?.addEventListener("click", () => {
  window.location.href = "home.html";
});

// decor flotante
const floaters = document.querySelector(".floaters");
const icons = ["🧡","🧡","🧡","🧡","🧡","☕","☁️","✨","🍮"];

function rand(min, max){ return Math.random() * (max - min) + min; }

for (let i = 0; i < 40; i++){
  const el = document.createElement("div");
  el.className = "floater";
  el.textContent = icons[Math.floor(Math.random() * icons.length)];
  el.style.left = rand(0, 100) + "vw";
  el.style.animationDuration = rand(10, 22) + "s";
  el.style.animationDelay = rand(-22, 0) + "s";
  el.style.fontSize = rand(14, 22) + "px";
  floaters.appendChild(el);
}


// ---- HOME: contador años/meses/días desde 2025-11-28 ----
(function initCounter(){
  const elYears = document.getElementById("years");
  const elMonths = document.getElementById("months");
  const elDays = document.getElementById("days");

  // Si no estamos en home.html, no hace nada
  if (!elYears || !elMonths || !elDays) return;

  const start = new Date(2025, 10, 28); // meses: 0=ene ... 10=nov
  const today = new Date();

  function diffYMD(from, to){
    let y = to.getFullYear() - from.getFullYear();
    let m = to.getMonth() - from.getMonth();
    let d = to.getDate() - from.getDate();

    if (d < 0) {
      // días del mes anterior
      const prevMonth = new Date(to.getFullYear(), to.getMonth(), 0).getDate();
      d += prevMonth;
      m -= 1;
    }
    if (m < 0) {
      m += 12;
      y -= 1;
    }
    return { y, m, d };
  }

  const { y, m, d } = diffYMD(start, today);
  elYears.textContent = y;
  elMonths.textContent = m;
  elDays.textContent = d;
})();
