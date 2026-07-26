/* ==========================================================
   TUAN SNOWE PANEL
   NUMBERS.JS
========================================================== */

const express = require("express");

const router = express.Router();

const github = require("../github");

const {

  verifyToken,

  adminOnly

} = require("./auth");

/* ==========================================
   GET ALL NUMBERS
========================================== */

router.get(

  "/",

  verifyToken,

  async (req, res) => {

    try {

      const numbers =

      await github.getNumbers();

      const data = numbers.map(

        (number, index) => ({

          id: index + 1,

          number,

          blocked: false,

          createdAt: new Date()

        })

      );

      res.json(data);

    }

    catch (err) {

      console.error(err);

      res.status(500).json({

        success: false,

        message: "Gagal mengambil data."

      });

    }

  }

);

/* ==========================================
   ADD NUMBER
========================================== */

router.post(

  "/",

  verifyToken,

  async (req, res) => {

    try {

      const {
        number
      } = req.body;

      if (!number) {

        return res.status(400).json({

          success: false,

          message: "Nomor wajib diisi."

        });

      }

      await github.addNumber(number);

      res.json({

        success: true,

        message: "Nomor berhasil ditambahkan."

      });

    }

    catch (err) {

      console.error(err);

      res.status(500).json({

        success: false,

        message: err.message

      });

    }

  }

);

/* ==========================================
   UPDATE NUMBER
========================================== */

router.put(

  "/:id",

  verifyToken,

  adminOnly,

  async (req, res) => {

    try {

      const numbers =

      await github.getNumbers();

      const oldNumber =

      numbers[req.params.id - 1];

      if (!oldNumber) {

        return res.status(404).json({

          success: false,

          message: "Nomor tidak ditemukan."

        });

      }

      await github.updateNumber(

        oldNumber,

        req.body.number

      );

      res.json({

        success: true,

        message: "Nomor berhasil diperbarui."

      });

    }

    catch (err) {

      console.error(err);

      res.status(500).json({

        success: false,

        message: err.message

      });

    }

  }

);

/* ==========================================
   DELETE NUMBER
========================================== */

router.delete(

  "/:id",

  verifyToken,

  adminOnly,

  async (req, res) => {

    try {

      const numbers =

      await github.getNumbers();

      const number =

      numbers[req.params.id - 1];

      if (!number) {

        return res.status(404).json({

          success: false,

          message: "Nomor tidak ditemukan."

        });

      }

      await github.deleteNumber(number);

      res.json({

        success: true,

        message: "Nomor berhasil dihapus."

      });

    }

    catch (err) {

      console.error(err);

      res.status(500).json({

        success: false,

        message: err.message

      });

    }

  }

);

/* ==========================================
   BLOCK / UNBLOCK
========================================== */

router.patch(

  "/:id/block",

  verifyToken,

  adminOnly,

  async (req, res) => {

    res.json({

      success: true,

      message:

      "Fitur Block siap dikembangkan."

    });

  }

);

/* ==========================================
   EXPORT
========================================== */

module.exports = router;