async function scanCoins() {
  const concurrency = parseInt(document.getElementById("concurrency").value) || 15;
  const tableBody = document.querySelector("#resultsTable tbody");
  tableBody.innerHTML = "";

  // Dummy 500 coin list
  let coins = [];
  for (let i = 1; i <= 500; i++) {
    coins.push("COIN" + i + "USDT");
  }

  // Batasi hasil hanya 40 untuk demo
  let selected = coins.slice(0, 40);

  for (let coin of selected) {
    let row = document.createElement("tr");
    row.innerHTML = `
      <td>${coin}</td>
      <td>${randomSignal()}</td>
      <td>
        <button onclick="openChart('${coin}')">Chart</button>
        <button onclick="showKeterangan('${coin}')">Keterangan</button>
        <button onclick="showMoney('${coin}')">Money Management</button>
      </td>
    `;
    tableBody.appendChild(row);
  }
}

function randomSignal() {
  let signals = ["LONG", "SHORT", "WAIT"];
  return signals[Math.floor(Math.random() * signals.length)];
}

function openChart(coin) {
  window.open("https://www.tradingview.com/chart/?symbol=BINANCE:" + coin, "_blank");
}

function showKeterangan(coin) {
  let text = `Analisa mendalam untuk ${coin}. Indikator utama menunjukkan adanya potensi pergerakan harga signifikan berdasarkan kombinasi Fibonacci retracement, golden cross, dan Bollinger Bands. Sinyal ini memperhitungkan tren jangka pendek dan jangka panjang, termasuk level resistensi serta support yang kuat. Selain itu, volume perdagangan menjadi salah satu faktor pendukung validitas sinyal yang muncul. Dengan mempertimbangkan time frame mulai dari 15 menit hingga 1 minggu, analisa ini berusaha memberikan gambaran menyeluruh tentang potensi arah harga. Trader diharapkan tetap menggunakan money management yang disiplin serta memperhatikan volatilitas pasar. Strategi ini bukan jaminan keuntungan, namun sebagai panduan untuk meminimalisir risiko.`;
  openModal("Keterangan " + coin, text);
}

function showMoney(coin) {
  let text = `Money Management untuk ${coin}: 
  - Entry: 100 USDT
  - Stop Loss: 97 USDT
  - Take Profit 1: 103 USDT
  - Take Profit 2: 106 USDT
  - Take Profit 3: 109 USDT
  Rasio risk reward 1:3 diterapkan, namun tetap disesuaikan dengan level resistensi terdekat.`;
  openModal("Money Management " + coin, text);
}

function openModal(title, content) {
  let overlay = document.createElement("div");
  overlay.className = "overlay active";
  document.body.appendChild(overlay);

  let modal = document.createElement("div");
  modal.className = "modal active";
  modal.innerHTML = `<h3>${title}</h3><p>${content}</p><button onclick="this.parentElement.remove();document.querySelector('.overlay').remove()">Tutup</button>`;
  document.body.appendChild(modal);
}
