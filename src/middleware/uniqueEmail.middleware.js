const fs = require("fs");
const path = require("path");

const dbPath = path.join(__dirname, "../db.json");

const uniqueEmail = (req, res, next) => {
  const db = JSON.parse(fs.readFileSync(dbPath, "utf-8"));
  const exists = db.users.find(u => u.email === req.body.email);

  if (exists) {
    return res.status(409).json({
      error: "Email already exists"
    });
  }

  next();
};

module.exports = uniqueEmail;
