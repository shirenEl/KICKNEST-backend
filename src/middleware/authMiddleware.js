
const jwt = require("jsonwebtoken");

// Memeriksa JWT Token
const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers.authorization;

        // Memastikan token dikirim
        if (!authHeader || !authHeader.startsWith("Bearer ")) {
            return res.status(401).json({
                message: "Token tidak ditemukan"
            });
        }

        // Mengambil token dari header
        const token = authHeader.split(" ")[1];

        // Memverifikasi token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        // Menyimpan data user ke request
        req.user = decoded;

        next();

    } catch (error) {
        return res.status(401).json({
            message: "Token tidak valid atau sudah kedaluwarsa"
        });
    }
};

module.exports = authMiddleware;
