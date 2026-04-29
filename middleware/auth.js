const db = require("../db")

module.exports = (req, res, next) => {

   const key = req.query.apikey

   if (!key) {
      return res.json({
         status: false,
         creator: "Yoka",
         message: "API key required"
      })
   }

   const user = db.getKey(key)

   if (!user) {
      return res.json({
         status: false,
         creator: "Yoka",
         message: "Invalid API key"
      })
   }

   if (user.status !== "active") {
      return res.json({
         status: false,
         creator: "Yoka",
         message: "API key banned"
      })
   }

   if (user.usage >= user.limit) {
      return res.json({
         status: false,
         creator: "Yoka",
         message: "Limit reached"
      })
   }

   req.user = user
   next()
}
