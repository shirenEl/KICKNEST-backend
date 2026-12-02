
const express = require("express");
const router = express.Router();

const {
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
} = require("../controllers/categoryController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");

// READ: Semua pengguna boleh melihat kategori
router.get("/", getCategories);
router.get("/:id", getCategoryById);

// CREATE: Khusus admin
router.post(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    createCategory
);

// UPDATE: Khusus admin
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    updateCategory
);

// DELETE: Khusus admin
router.delete(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    deleteCategory
);

module.exports = router;
