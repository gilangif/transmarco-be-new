import express from "express"
import router from "./routes/index.js"
import err from "./middleware/error.middleware.js"

const app = express()

const PORT = process.env.PORT || 3000

app.use(express.json({ limit: "200mb" }))
app.use(express.urlencoded({ limit: "200mb", extended: true }))

app.use(router)
app.use(err)

app.listen(PORT, () => {
  console.log(`# SERVER LISTENING ON HTTP://LOCALHOST:${PORT}`)
})
