const express = require("express")
const api = require("./routes/api")
const admin = require("./routes/admin")

const app = express()

app.use(express.json())

app.use("/api", api)
app.use("/admin", admin)

// health check
app.get("/", (req, res) => {
   res.json({
      status: true,
      creator: "Yoka",
      message: "Yoka AI SaaS API Running"
   })
})

app.listen(3000, () => {
   console.log("[Yoka:] SaaS API running on port 3000")
})
