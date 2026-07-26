/* ==========================================================
   TUAN SNOWE PANEL
   DASHBOARD.JS
========================================================== */

const API_URL = "http://localhost:3000";

const token = localStorage.getItem("token");
const role = localStorage.getItem("role");

/* ==========================================
   AUTH
========================================== */

if (!token) {

  window.location.href = "index.html";

}

/* ==========================================
   ELEMENT
========================================== */

const totalNumbers = document.getElementById("totalNumbers");
const activeNumbers = document.getElementById("activeNumbers");
const blockedNumbers = document.getElementById("blockedNumbers");
const todayNumbers = document.getElementById("todayNumbers");

const numberInput = document.getElementById("numberInput");
const addNumberBtn = document.getElementById("addNumberBtn");

const searchInput = document.getElementById("searchInput");
const refreshBtn = document.getElementById("refreshBtn");

const numbersContainer = document.getElementById("numbersContainer");

const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

const loadingScreen = document.getElementById("loadingScreen");

/* ==========================================
   LOADING
========================================== */

function showLoading() {

  loadingScreen.classList.add("show");

}

function hideLoading() {

  loadingScreen.classList.remove("show");

}

/* ==========================================
   TOAST
========================================== */

function showToast(message) {

  toastMessage.innerText = message;

  toast.classList.add("show");

  setTimeout(()=> {

    toast.classList.remove("show");

  }, 3000);

}

/* ==========================================
   LOAD CONFIG
========================================== */

async function loadConfig() {

  try {

    const res = await fetch("../config/config.json");

    const config = await res.json();

    document.getElementById("brandName").innerText =
    config.panel.name;

    document.getElementById("panelSubtitle").innerText =
    config.panel.subtitle;

    document.getElementById("siteLogo").src =
    config.panel.logo;

    document.querySelector(".background").style.backgroundImage =
    `url('${config.panel.background}')`;

  }catch(err) {

    console.error(err);

  }

}

loadConfig();

/* ==========================================
   LOAD NUMBERS
========================================== */

async function loadNumbers() {

  showLoading();

  try {

    const res = await fetch(

      API_URL + "/numbers",

      {

        headers: {

          Authorization:
          "Bearer " + token

        }

      }

    );

    const data = await res.json();

    renderNumbers(data);

  }catch(err) {

    console.error(err);

    showToast("Gagal mengambil data.");

  }

  hideLoading();

}

/* ==========================================
   RENDER NUMBER
========================================== */

function renderNumbers(data) {

  numbersContainer.innerHTML = "";

  totalNumbers.innerText = data.length;

  activeNumbers.innerText =
  data.filter(x => !x.blocked).length;

  blockedNumbers.innerText =
  data.filter(x => x.blocked).length;

  todayNumbers.innerText =
  data.filter(x => {

    const today =
    new Date().toDateString();

    return new Date(x.createdAt)
    .toDateString() === today;

  }).length;

  data.forEach(item => {

    const card = document.createElement("div");

    card.className = "number-card";

    card.innerHTML = `

    <div class="number-left">

    <div class="wa-icon">

    📱

    </div>

    <div>

    <h3>${item.number}</h3>

    <small>

    Ditambahkan :
    ${new Date(item.createdAt)
    .toLocaleString("id-ID")}

    </small>

    </div>

    </div>

    <div class="number-right">

    <span class="badge ${
    item.blocked
    ? "badge-block": "badge-active"
    }">

    ${
    item.blocked
    ? "BLOCK": "AKTIF"
    }

    </span>

    <button
    class="action-btn copy"
    onclick="copyNumber('${item.number}')">

    📋

    </button>

    <button
    class="action-btn edit"
    onclick="editNumber('${item.id}')">

    ✏️

    </button>

    <button
    class="action-btn block"
    onclick="blockNumber('${item.id}')">

    🚫

    </button>

    <button
    class="action-btn delete"
    onclick="deleteNumber('${item.id}')">

    🗑

    </button>

    </div>

    `;

    numbersContainer.appendChild(card);

  });

}

/* ==========================================
   ADD NUMBER
========================================== */

addNumberBtn.onclick = async () => {

  const number =
  numberInput.value.trim();

  if (number === "") {

    showToast("Masukkan nomor.");

    return;

  }

  showLoading();

  try {

    const res = await fetch(

      API_URL + "/numbers",

      {

        method: "POST",

        headers: {

          "Content-Type": "application/json",

          Authorization:
          "Bearer " + token

        },

        body: JSON.stringify({

          number

        })

      }

    );

    const result =
    await res.json();

    hideLoading();

    showToast(result.message);

    numberInput.value = "";

    loadNumbers();

  }catch(err) {

    hideLoading();

    console.error(err);

  }

};

/* ==========================================
   SEARCH
========================================== */

searchInput.onkeyup = () => {

  const keyword =
  searchInput.value.toLowerCase();

  document
  .querySelectorAll(".number-card")
  .forEach(card => {

    card.style.display =

    card.innerText
    .toLowerCase()
    .includes(keyword)

    ? "": "none";

  });

};

/* ==========================================
   COPY
========================================== */

function copyNumber(number) {

  navigator.clipboard.writeText(number);

  showToast("Nomor berhasil disalin.");

}

/* ==========================================
   REFRESH
========================================== */

refreshBtn.onclick = loadNumbers;

/* ==========================================
   LOGOUT
========================================== */

document
.getElementById("logoutBtn")
.onclick = () => {

  localStorage.clear();

  window.location.href =
  "index.html";

};

/* ==========================================
   START
========================================== */

loadNumbers();

/* ==========================================
   EDIT NUMBER
========================================== */

async function editNumber(id) {

  const newNumber = prompt("Masukkan nomor baru:");

  if (!newNumber) return;

  showLoading();

  try {

    const res = await fetch(

      API_URL + "/numbers/" + id,

      {

        method: "PUT",

        headers: {

          "Content-Type": "application/json",

          Authorization: "Bearer " + token

        },

        body: JSON.stringify({

          number: newNumber

        })

      }

    );

    const result = await res.json();

    hideLoading();

    showToast(result.message);

    loadNumbers();

  }catch(err) {

    hideLoading();

    console.error(err);

    showToast("Gagal mengubah nomor.");

  }

}

/* ==========================================
   BLOCK / UNBLOCK NUMBER
========================================== */

async function blockNumber(id) {

  if (!confirm("Ubah status nomor ini?")) return;

  showLoading();

  try {

    const res = await fetch(

      API_URL + "/numbers/" + id + "/block",

      {

        method: "PATCH",

        headers: {

          Authorization: "Bearer " + token

        }

      }

    );

    const result = await res.json();

    hideLoading();

    showToast(result.message);

    loadNumbers();

  }catch(err) {

    hideLoading();

    console.error(err);

    showToast("Gagal mengubah status.");

  }

}

/* ==========================================
   DELETE NUMBER
========================================== */

async function deleteNumber(id) {

  if (!confirm("Yakin ingin menghapus nomor ini?")) return;

  showLoading();

  try {

    const res = await fetch(

      API_URL + "/numbers/" + id,

      {

        method: "DELETE",

        headers: {

          Authorization: "Bearer " + token

        }

      }

    );

    const result = await res.json();

    hideLoading();

    showToast(result.message);

    loadNumbers();

  }catch(err) {

    hideLoading();

    console.error(err);

    showToast("Gagal menghapus nomor.");

  }

}

/* ==========================================
   AUTO REFRESH
========================================== */

setInterval(() => {

  loadNumbers();

}, 5000);

/* ==========================================
   ENTER KEY
========================================== */

numberInput.addEventListener("keypress", (e)=> {

  if (e.key === "Enter") {

    e.preventDefault();

    addNumberBtn.click();

  }

});

/* ==========================================
   WINDOW LOAD
========================================== */

window.addEventListener("load", ()=> {

  loadNumbers();

});