const jwt = require("jsonwebtoken");
const SECRET = process.env.JWT_SECRET;

// Generar token
 const generateToken = (userId, role) => {
  return jwt.sign(
    { userId, role },
    SECRET,
    { expiresIn: "8h" }
  );
};

//  Middleware: validar token
 const validateToken = (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({ message: "Access denied. No token provided." });
    }

    // Formato esperado: Bearer TOKEN
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    const decoded = jwt.verify(token, SECRET);

    req.user = decoded; // { userId, role }
    next();
  } catch (error) {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
};
const decodeToken = (token) => {
  try {
    if (!token) {
      throw new Error("Token requerido");
    }

    // Soporta "Bearer TOKEN" o solo TOKEN
    const cleanToken = token.startsWith("Bearer ")
      ? token.split(" ")[1]
      : token;

    const decoded = jwt.verify(cleanToken, SECRET);

    return decoded; // { userId, role, iat, exp }
  } catch (error) {
    throw new Error("Token inválido o expirado");
  }
};

//  Middleware: verificar rol
 const checkRole = (requiredRole) => {
  return (req, res, next) => {
    try {
      const user = req.user;

      if (!user) {
        return res.status(401).json({ message: "Unauthorized" });
      }

      if (user.role !== requiredRole) {
        return res.status(403).json({ message: "Forbidden: insufficient permissions" });
      }

      next();
    } catch (error) {
      return res.status(500).json({ message: "Server error" });
    }
  };
};

module.exports={generateToken,decodeToken}