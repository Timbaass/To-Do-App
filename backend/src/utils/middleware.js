export const errorHandler = (err, req, res, next) => {
  console.error(err.message)

  if (err.name === "CastError") {
    return res.status(400).json({ error: "Malformed ID" })
  }

  if (err.name === "ValidationError") {
    return res.status(400).json({ error: err.message })
  }

  if (err.name === "MongoServerError") {
    return res.status(500).json({ error: "Database error" })
  }

  res.status(500).json({ error: "Internal Server Error" })
}
