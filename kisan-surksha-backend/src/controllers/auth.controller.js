  const db = require("../config/db");
  const bcrypt = require("bcryptjs");
  const jwt = require("jsonwebtoken");

  /* ================= REGISTER ================= */
  exports.register = (req, res) => {
    const { name, phone, email, password, role, location } = req.body;

    if (!name || !password) {
      return res.status(400).json({ message: "Required fields missing" });
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    const sql = `
      INSERT INTO users (name, phone, email, password, role, location)
      VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
      sql,
      [name, phone, email, hashedPassword, role || "farmer", location],
      (err, result) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
          success: true,
          message: "User registered successfully"
        });
      }
    );
  };

  /* ================= LOGIN ================= */
  exports.login = (req, res) => {
    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ?";

    db.query(sql, [email], (err, users) => {
      if (err) return res.status(500).json({ error: err.message });
      if (users.length === 0)
        return res.status(401).json({ message: "Invalid credentials" });

      const user = users[0];
      const isMatch = bcrypt.compareSync(password, user.password);

      if (!isMatch)
        return res.status(401).json({ message: "Invalid credentials" });

      const token = jwt.sign(
        { id: user.user_id, role: user.role },
        process.env.JWT_SECRET,
        { expiresIn: process.env.JWT_EXPIRES_IN }
      );

      res.json({
        success: true,
        token,
        user: {
          id: user.user_id,
          name: user.name,
          role: user.role
        }
      });
    });
  };
