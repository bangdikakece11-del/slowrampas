/* ==========================================================
   TUAN SNOWE PANEL
   AUTH.JS
========================================================== */

const express = require("express");
const jwt = require("jsonwebtoken");

const router = express.Router();

/* ==========================================
   LOGIN
========================================== */

router.post("/login", (req, res) => {

    const { password } = req.body;

    if (!password) {

        return res.status(400).json({

            success: false,

            message: "Password wajib diisi."

        });

    }

    let role = null;

    if (password === process.env.ADMIN_PASSWORD) {

        role = "Administrator";

    }

    else if (password === process.env.OPERATOR_PASSWORD) {

        role = "Operator";

    }

    else {

        return res.status(401).json({

            success: false,

            message: "Password salah."

        });

    }

    const token = jwt.sign(

        {

            role

        },

        process.env.JWT_SECRET,

        {

            expiresIn: process.env.JWT_EXPIRE

        }

    );

    res.json({

        success: true,

        message: "Login berhasil.",

        token,

        role

    });

});

/* ==========================================
   VERIFY TOKEN
========================================== */

function verifyToken(req, res, next) {

    const authHeader = req.headers.authorization;

    if (!authHeader) {

        return res.status(401).json({

            success: false,

            message: "Token tidak ditemukan."

        });

    }

    const token = authHeader.split(" ")[1];

    if (!token) {

        return res.status(401).json({

            success: false,

            message: "Token tidak valid."

        });

    }

    try {

        const decoded = jwt.verify(

            token,

            process.env.JWT_SECRET

        );

        req.user = decoded;

        next();

    }

    catch (err) {

        return res.status(401).json({

            success: false,

            message: "Token sudah kedaluwarsa."

        });

    }

}

/* ==========================================
   ADMIN ONLY
========================================== */

function adminOnly(req, res, next) {

    if (req.user.role !== "Administrator") {

        return res.status(403).json({

            success: false,

            message: "Akses hanya untuk Administrator."

        });

    }

    next();

}

/* ==========================================
   EXPORT
========================================== */

module.exports = router;

module.exports.verifyToken = verifyToken;

module.exports.adminOnly = adminOnly;