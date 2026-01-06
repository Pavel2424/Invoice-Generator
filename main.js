/* ================= GLOBAL ================= */
let currency = "$";
const items = document.getElementById("items");

/* ================= INIT ================= */
invoiceNo.textContent = "INV-" + Math.floor(Math.random() * 100000);

/* ================= LIVE DATE ================= */
function updateDate() {
  const now = new Date();
  date.textContent = now.toLocaleDateString();
}

// Update immediately and every minute
updateDate();
setInterval(updateDate, 60000);

/* ================= ROWS ================= */
function addRow() {
  const row = document.createElement("tr");
  row.innerHTML = `
    <td><input placeholder="Description"></td>
    <td><input type="number" value="1" min="1" oninput="calc()"></td>
    <td><input type="number" value="0" min="0" oninput="calc()"></td>
    <td>${currency}<span class="rowTotal">0.00</span></td>
    <td class="actions"><button onclick="removeRow(this)">✕</button></td>
  `;
  items.appendChild(row);
}

function removeRow(btn) {
  btn.closest("tr").remove();
  calc();
}

/* ================= CALC ================= */
function calc() {
  let subtotal = 0;

  document.querySelectorAll("#items tr").forEach((row) => {
    const qty = +row.children[1].firstChild.value;
    const price = +row.children[2].firstChild.value;
    const total = qty * price;
    row.querySelector(".rowTotal").textContent = total.toFixed(2);
    subtotal += total;
  });

  const tax = subtotal * 0.1;
  const grand = subtotal + tax;

  subtotalEl.textContent = currency + subtotal.toFixed(2);
  taxEl.textContent = currency + tax.toFixed(2);
  totalEl.textContent = currency + grand.toFixed(2);
}

/* ================= CURRENCY ================= */
function setCurrency(cur) {
  currency = cur;
  calc();
}

/* ================= LOGO ================= */
function uploadLogo(event) {
  const file = event.target.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (e) {
    logo.src = e.target.result;
    logo.style.display = "block";
  };
  reader.readAsDataURL(file);
}

/* ================= CACHE ================= */
const subtotalEl = document.getElementById("subtotal");
const taxEl = document.getElementById("tax");
const totalEl = document.getElementById("total");

/* ================= START ================= */
addRow();
