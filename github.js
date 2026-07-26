/* ==========================================================
   TUAN SNOWE PANEL
   GITHUB.JS
========================================================== */

const axios = require("axios");

/* ==========================================
   ENV
========================================== */

const TOKEN = process.env.GITHUB_TOKEN;

const GIST_ID = process.env.GIST_ID;

const GIST_FILE = process.env.GIST_FILE;

/* ==========================================
   API
========================================== */

const api = axios.create({

  baseURL: "https://api.github.com",

  headers: {

    Authorization: `token ${TOKEN}`,

    Accept: "application/vnd.github+json"

  }

});

/* ==========================================
   GET DATABASE
========================================== */

async function getDatabase() {

  try {

    const {
      data
    } = await api.get(

      `/gists/${GIST_ID}`

    );

    const file = data.files[GIST_FILE];

    if (!file) {

      throw new Error("File Gist tidak ditemukan.");

    }

    return JSON.parse(file.content);

  } catch (err) {

    console.error("GET DATABASE ERROR");

    console.error(err.response?.data || err.message);

    throw err;

  }

}

/* ==========================================
   SAVE DATABASE
========================================== */

async function saveDatabase(database) {

  try {

    await api.patch(

      `/gists/${GIST_ID}`,

      {

        files: {

          [GIST_FILE]: {

            content: JSON.stringify(

              database,

              null,

              2

            )

          }

        }

      }

    );

    return true;

  } catch (err) {

    console.error("SAVE DATABASE ERROR");

    console.error(err.response?.data || err.message);

    throw err;

  }

}

/* ==========================================
   GET NUMBERS
========================================== */

async function getNumbers() {

  const database = await getDatabase();

  if (!database.allowed_numbers) {

    database.allowed_numbers = [];

  }

  return database.allowed_numbers;

}

/* ==========================================
   ADD NUMBER
========================================== */

async function addNumber(number) {

  const database = await getDatabase();

  if (!database.allowed_numbers) {

    database.allowed_numbers = [];

  }

  if (

    database.allowed_numbers.includes(number)

  ) {

    throw new Error(

      "Nomor sudah terdaftar."

    );

  }

  database.allowed_numbers.push(number);

  await saveDatabase(database);

  return true;

}

/* ==========================================
   DELETE NUMBER
========================================== */

async function deleteNumber(number) {

  const database = await getDatabase();

  database.allowed_numbers =

  database.allowed_numbers.filter(

    item => item !== number

  );

  await saveDatabase(database);

  return true;

}

/* ==========================================
   UPDATE NUMBER
========================================== */

async function updateNumber(

  oldNumber,

  newNumber

) {

  const database = await getDatabase();

  const index =

  database.allowed_numbers.indexOf(

    oldNumber

  );

  if (index === -1) {

    throw new Error(

      "Nomor tidak ditemukan."

    );

  }

  database.allowed_numbers[index] =

  newNumber;

  await saveDatabase(database);

  return true;

}

/* ==========================================
   EXPORT
========================================== */

module.exports = {

  getDatabase,

  saveDatabase,

  getNumbers,

  addNumber,

  deleteNumber,

  updateNumber

};