function goToPage2() {

  // tampilkan loading
  document.getElementById("loading").style.display = "flex";

  // delay
  setTimeout(() => {

    // pindah halaman
    document.getElementById("page1").classList.remove("active");
    document.getElementById("page2").classList.add("active");

    // sembunyikan loading
    document.getElementById("loading").style.display = "none";

    // jalankan efek uang
    startMoneyRain();

  }, 2000);
}

/* ===== EFEK UANG ===== */
function startMoneyRain() {
  const container = document.getElementById("money-container");

  for (let i = 0; i < 30; i++) {
    const money = document.createElement("div");
    money.classList.add("money");
    money.innerHTML = "💸";

    money.style.left = Math.random() * 100 + "vw";
    money.style.animationDuration = (Math.random() * 3 + 2) + "s";
    money.style.fontSize = (Math.random() * 20 + 20) + "px";

    container.appendChild(money);

    setTimeout(() => {
      money.remove();
    }, 5000);
  }
}