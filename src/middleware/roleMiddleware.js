
const roleMiddleware = (...allowedRoles) => {
    return (req, res, next) => {

        // Memastikan user sudah login
        if (!req.user) {
            return res.status(401).json({
                message: "Silakan login terlebih dahulu"
            });
        }

        // Memeriksa role user
        if (!allowedRoles.includes(req.user.role)) {
            return res.status(403).json({
                message: "Akses ditolak! Kamu tidak memiliki izin."
            });
        }

        next();
    };
};

module.exports = roleMiddleware;
