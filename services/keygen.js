const { v4: uuidv4 } = require("uuid")
const db = require("../db")

function generateKey() {
   const key = "yoka_" + uuidv4()

   db.createKey(key, 100)

   return key
}

module.exports = generateKey
