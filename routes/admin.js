const express = require("express")
const db = require("../db")
const generateKey = require("../services/keygen")
const config = require("../config")

const router = express.Router()

// CREATE API KEY
router.get("/create", (req, res) => {

   const master = req.query.master

   if (master !== config.MASTER_KEY) {
      return res.json({
         status: false,
         creator: "Yoka",
         message: "Unauthorized"
      })
   }

   const key = generateKey()

   res.json({
      status: true,
      creator: "Yoka",
      key
   })
})

// LIST ALL KEYS
router.get("/keys", (req, res) => {
   res.json({
      status: true,
      creator: "Yoka",
      data: db.all()
   })
})

module.exports = router
