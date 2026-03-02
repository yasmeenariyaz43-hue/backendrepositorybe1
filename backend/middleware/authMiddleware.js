// middleware/authMiddleware.js
const authMiddleware = (req, res, next) => {
  const userId = req.headers['user-id'];

  if (!userId) {
    return res.status(401).json({ error: "Unauthorized: User ID missing in headers" });
  }

  // Agar User ID hai, toh agle step par jao
  req.userId = userId;
  next();
};

module.exports = authMiddleware;
