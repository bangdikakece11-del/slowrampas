/* ==========================================================
   TUAN SNOWE PANEL
   SERVER.JS
========================================================== */

require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const compression = require("compression");
const morgan = require("morgan");
const rateLimit = require("express-rate-limit");

const authRoute = require("./routes/auth");
const numbersRoute = require("./routes/numbers");

const app = express();

/* ==========================================
   MIDDLEWARE
========================================== */

app.use(cors());

app.use(express.json());

app.use(express.urlencoded({
  extended: true
}));

app.use(helmet());

app.use(compression());

app.use(morgan("dev"));

/* ==========================================
   RATE LIMIT
========================================== */

const limiter = rateLimit( {

  windowMs: Number(process.env.RATE_LIMIT_WINDOW),

  max: Number(process.env.RATE_LIMIT_MAX),

  standardHeaders: true,

  legacyHeaders: false,

  message: {

    success: false,

    message: "Terlalu banyak permintaan."

  }

});

app.use(limiter);

/* ==========================================
   STATIC FILE
========================================== */

app.use(express.static("../frontend"));

/* ==========================================
   ROUTE
========================================== */

app.get("/", (req, res) => {

  res.json({

    success: true,

    panel: process.env.BRAND_NAME,

    version: "1.0.0",

    status: process.env.STATUS,

    message: "TUAN SNOWE PANEL API"

  });

});

app.use("/auth", authRoute);

app.use("/numbers", numbersRoute);

/* ==========================================
   404
========================================== */

app.use((req, res) => {

  res.status(404).json({

    success: false,

    message: "Route tidak ditemukan."

  });

});

/* ==========================================
   ERROR
========================================== */

app.use((err, req, res, next) => {

  console.error(err);

  res.status(500).json({

    success: false,

    message: "Internal Server Error"

  });

});

/* ==========================================
   START SERVER
========================================== */

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {

  console.log("");

  console.log("===================================");

  console.log("TUAN SNOWE PANEL");

  console.log("===================================");

  console.log("Status :", process.env.STATUS);

  console.log("Port   :", PORT);

  console.log("Panel  :", process.env.BRAND_NAME);

  console.log("===================================");

});