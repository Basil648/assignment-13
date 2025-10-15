const mongoose = require("mongoose");

const checkValidId = (req, res, next) => {
  const { id } = req.params

  if (!id) {
    return res.status(400).json({ message: "id required" })
  }

  if (!mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ message: "invalid id format" })
  }

  next()
}

module.exports = { checkValidId };
