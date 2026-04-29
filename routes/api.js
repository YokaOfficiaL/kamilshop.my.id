const express = require("express")
const auth = require("../middleware/auth")
const usage = require("../middleware/usage")
const yokaThink = require("../services/yokaEngine")

const router = express.Router()

router.get("/yoka", auth, usage, async (req, res) => {

   const q = req.query.q

   if (!q) {
      return res.json({
         status: false,
         creator: "Yoka",
         message: "parameter q required"
      })
   }

   const result = await yokaThink(q)

   if (!result) {
      return res.json({
         status: false,
         creator: "Yoka",
         message: "Yoka AI not responding"
      })
   }

   res.json({
      status: true,
      creator: "Yoka",
      usage: req.user.usage,
      limit: req.user.limit,
      result
   })
})

module.exports = router
