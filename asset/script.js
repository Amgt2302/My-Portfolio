{
  // Copyright automatique
  const months = ["Janvier", "Février", "Mars", "Avril", "Mai", "Juin", "Juillet", "Août", "Septembre", "Octobre", "Novembre", "Décembre"];
  const now = new Date();
  document.getElementById("Auto-Year").textContent = `Anthony MIGNOT - ${months[now.getMonth()]} ${now.getFullYear()}`;

  // Message caché dans la console
  console.log(`
     ))
    (((
  +------+
  |Coffee|╗
  |   ϕ  |╝
  "------"

  You need break time ??
`);
  console.log(
    "%cHey! Try this: ↑ ↓ ← → B A ↵",
    "background: #2563eb;"
  );

  // Easter egg
  const secret = ["arrowup", "arrowdown", "arrowleft", "arrowright", "b", "a", "enter"];
  let step = 0;

  document.addEventListener("keydown", (event) => {
    step = event.key.toLowerCase() === secret[step] ? step + 1 : 0;
    if (step < secret.length) return;
    step = 0;
    alert("Easter Egg unlocked !");
    window.location.href = "https://amgt2302.github.io/Web-Space/Hidden.html";
  });
}