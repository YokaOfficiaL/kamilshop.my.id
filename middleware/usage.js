const db = require("../db")

module.exports = (req, res, next) => {
   db.useKey(req.user.key)
   next()
}
