/* ==========================================================
   TUAN SNOWE PANEL
   LOGIN.JS
========================================================== */

const API_URL = "http://localhost:3000";

const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const loadingScreen = document.getElementById("loadingScreen");
const toast = document.getElementById("toast");
const toastMessage = document.getElementById("toastMessage");

/* ==========================================
   SHOW / HIDE PASSWORD
========================================== */

if (togglePassword) {

  togglePassword.addEventListener("click", () => {

    if (passwordInput.type === "password") {

      passwordInput.type = "text";
      togglePassword.innerHTML = "🙈";

    } else {

      passwordInput.type = "password";
      togglePassword.innerHTML = "👁";

    }

  });

}

/* ==========================================
   LOADING
========================================== */

function showLoading() {

  if (loadingScreen) {

    loadingScreen.classList.add("show");

  }

}

function hideLoading() {

  if (loadingScreen) {

    loadingScreen.classList.remove("show");

  }

}

/* ==========================================
   TOAST
========================================== */

function showToast(message) {

  if (!toast) return;

  toastMessage.innerText = message;

  toast.classList.add("show");

  setTimeout(() => {

    toast.classList.remove("show");

  }, 3000);

}

/* ==========================================
   LOGIN
========================================== */

if (loginForm) {

  loginForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const password = passwordInput.value.trim();

    if (password === "") {

      showToast("Password tidak boleh kosong.");

      return;

    }

    showLoading();

    try {

      const response = await fetch(`${API_URL}/auth/login`, {

        method: "POST",

        headers: {

          "Content-Type": "application/json"

        },

        body: JSON.stringify({

          password

        })

      });

      const result = await response.json();

      hideLoading();

      if (!response.ok) {

        showToast(result.message || "Login gagal.");

        return;

      }

      localStorage.setItem("token", result.token);

      localStorage.setItem("role", result.role);

      showToast("Login berhasil.");

      setTimeout(() => {

        window.location.href = "dashboard.html";

      }, 1000);

    } catch (err) {

      hideLoading();

      console.error(err);

      showToast("Server tidak dapat dihubungi.");

    }

  });

}

/* ==========================================
   LOAD CONFIG
========================================== */

async function loadConfig() {

  try {

    const res = await fetch("../config/config.json");

    const config = await res.json();

    document.title = config.panel.title;

    const brand = document.getElementById("brandName");
    const subtitle = document.getElementById("panelSubtitle");
    const status = document.getElementById("statusText");
    const logo = document.getElementById("logo");
    const bg = document.getElementById("backgroundImage");
    const buy = document.getElementById("buyLink");
    const channel = document.getElementById("channelLink");

    if (brand) brand.innerText = config.panel.name;
    if (subtitle) subtitle.innerText = config.panel.subtitle;
    if (status) status.innerText = config.panel.status;

    if (logo) {

      logo.src = config.panel.logo;

    }

    if (bg) {

      bg.style.backgroundImage = `url('${config.panel.background}')`;

    }

    if (buy) {

      buy.href = config.panel.whatsapp;

    }

    if (channel) {

      channel.href = config.panel.channel;

    }

  } catch (error) {

    console.error("Config gagal dimuat.", error);

  }

}

loadConfig();