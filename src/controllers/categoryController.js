
const db = require("../config/database");

// CREATE CATEGORY
const createCategory = async (req, res) => {
    try {
        const { name, description } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: "Nama kategori wajib diisi"
            });
        }

        const result = await db.query(
            `INSERT INTO categories (name, description)
             VALUES ($1, $2)
             RETURNING *`,
            [name.trim(), description || null]
        );

        res.status(201).json({
            message: "Kategori berhasil ditambahkan",
            data: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Gagal menambahkan kategori"
        });
    }
};

// READ ALL CATEGORIES
const getCategories = async (req, res) => {
    try {
        const result = await db.query(
            "SELECT * FROM categories ORDER BY id DESC"
        );

        res.status(200).json({
            message: "Data kategori berhasil diambil",
            data: result.rows
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Gagal mengambil data kategori"
        });
    }
};

// READ CATEGORY BY ID
const getCategoryById = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await db.query(
            "SELECT * FROM categories WHERE id = $1",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Kategori tidak ditemukan"
            });
        }

        res.status(200).json({
            message: "Detail kategori berhasil diambil",
            data: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Gagal mengambil detail kategori"
        });
    }
};

// UPDATE CATEGORY
const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, description } = req.body;

        if (!name || !name.trim()) {
            return res.status(400).json({
                message: "Nama kategori wajib diisi"
            });
        }

        const result = await db.query(
            `UPDATE categories
             SET name = $1, description = $2
             WHERE id = $3
             RETURNING *`,
            [name.trim(), description || null, id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Kategori tidak ditemukan"
            });
        }

        res.status(200).json({
            message: "Kategori berhasil diperbarui",
            data: result.rows[0]
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Gagal memperbarui kategori"
        });
    }
};

// DELETE CATEGORY
const deleteCategory = async (req, res) => {
    try {
        const { id } = req.params;

        const result = await db.query(
            "DELETE FROM categories WHERE id = $1 RETURNING *",
            [id]
        );

        if (result.rows.length === 0) {
            return res.status(404).json({
                message: "Kategori tidak ditemukan"
            });
        }

        res.status(200).json({
            message: "Kategori berhasil dihapus"
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({
            message: "Gagal menghapus kategori"
        });
    }
};

module.exports = {
    createCategory,
    getCategories,
    getCategoryById,
    updateCategory,
    deleteCategory
};
