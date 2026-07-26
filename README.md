# 🚀 TUAN SNOWE PANEL

Website Panel untuk mengelola nomor WhatsApp menggunakan **GitHub Gist API**.

---

# 📸 Fitur

- 🔐 Login 2 Password (Administrator & Operator)
- ☁️ GitHub Gist API
- ➕ Tambah Nomor
- ✏️ Edit Nomor
- 🗑 Hapus Nomor
- 🚫 Block Nomor
- 🔍 Cari Nomor
- 📊 Dashboard Modern
- 🌌 Background Full Screen
- 🖼 Logo Custom
- 🎵 Background Music
- 📱 Responsive Android & Desktop
- ⚙️ Konfigurasi melalui config/config.json

---

# 📂 Struktur Project

```
project/
│
├── frontend/
│   ├── index.html
│   ├── dashboard.html
│   ├── settings.html
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── login.js
│   │   └── dashboard.js
│   └── assets/
│       ├── logo.png
│       ├── background.jpg
│       └── audio/
│           └── background.mp3
│
├── backend/
│   ├── server.js
│   ├── github.js
│   ├── routes/
│   │   ├── auth.js
│   │   └── numbers.js
│   └── .env
│
├── config/
│   └── config.json
│
├── package.json
├── .env.example
└── README.md
```

---

# ⚙️ Instalasi

## 1. Install Node.js

Download Node.js:

https://nodejs.org

---

## 2. Install Dependency

```bash
npm install
```

---

## 3. Salin File Environment

Salin file:

```
.env.example
```

menjadi

```
.env
```

Kemudian isi semua konfigurasi.

---

## 4. Jalankan Server

```bash
npm start
```

atau

```bash
npm run dev
```

---

# 🌐 Akses Website

```
http://localhost:3000
```

atau gunakan domain Anda sendiri.

---

# ⚙️ Konfigurasi Website

Semua tampilan dapat diubah melalui:

```
config/config.json
```

Yang dapat diubah:

- Nama Panel
- Subtitle
- Status Website
- Logo
- Background
- Background Music
- Warna Tema
- Link WhatsApp
- Link Channel
- Hak Akses Operator

---

# 🔐 Password Login

Password diubah melalui:

```
backend/.env
```

Contoh:

```
ADMIN_PASSWORD=PasswordAdmin
OPERATOR_PASSWORD=PasswordOperator
```

---

# ☁️ GitHub Gist

Isi konfigurasi berikut pada file `.env`:

```
GITHUB_TOKEN=

GIST_ID=

GIST_FILE=database.json
```

---

# 📱 Dashboard

Dashboard memiliki fitur:

- Statistik Nomor
- Tambah Nomor
- Cari Nomor
- Refresh
- Copy Nomor
- Edit Nomor
- Block Nomor
- Delete Nomor
- Logout

---

# 🎵 Mengganti Musik

Ganti file:

```
frontend/assets/audio/background.mp3
```

Tidak perlu mengubah kode.

---

# 🖼 Mengganti Logo

Ganti file:

```
frontend/assets/logo.png
```

---

# 🌄 Mengganti Background

Ganti file:

```
frontend/assets/background.jpg
```

---

# 🛠 Teknologi

- HTML5
- CSS3
- JavaScript
- Node.js
- Express.js
- GitHub Gist API
- JSON Web Token (JWT)

---

# 👨‍💻 Author

**TUAN SNOWE**

Website Administration Panel 2026

---

# 📜 License

MIT License

Bebas digunakan untuk kebutuhan pribadi maupun pengembangan lanjutan.