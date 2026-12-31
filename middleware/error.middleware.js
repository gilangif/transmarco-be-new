const err = (err, req, res, next) => {
  try {
    const status = err?.status || 500
    const code = err?.code || ""

    const message = err?.message || err || "ISE"
    const detail = err?.detail || ""

    console.log("\x1b[31m")
    console.error(`# ERROR ${status} : ${message}`)

    res.status(status).json({ code, message, detail })
  } catch (error) {
    console.log("📢[:68]: ", error)

    return res.send("error")
  }
}

export default err
