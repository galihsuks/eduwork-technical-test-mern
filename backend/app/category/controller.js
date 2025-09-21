const Category = require("./model");
const Product = require("../product/model");

const store = async (req, res, next) => {
    try {
        const { ct_name } = req.body;
        const category = new Category({ ct_name });
        await category.save();
        return res.status(200).json({
            message: "Kategori berhasil dibuat!",
            data: category,
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message,
            data: err.errors,
        });
    }
};
const update = async (req, res, next) => {
    try {
        const { ct_name } = req.body;
        const { id } = req.params;
        const category = await Category.findByIdAndUpdate(id, { ct_name });
        if (!category) {
            return res.status(400).json({
                message: "Kategori tidak ditemukan!",
                data: null,
            });
        }
        return res.status(200).json({
            message: "Kategori berhasil diubah!",
            data: category,
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message,
            data: err.errors,
        });
    }
};
const destroy = async (req, res, next) => {
    try {
        // cek apakah category exist
        const category = await Category.findById(req.params.id);
        if (!category) {
            return res.status(400).json({
                message: "Kategori tidak ditemukan!",
                data: null,
            });
        }

        // cek apakah ada product yg menggunakan ct_id nya
        const product = await Product.find({
            pd_ct_id: req.params.id,
        }).select("pd_ic pd_cod pd_name");
        if (product.length > 0) {
            return res.status(400).json({
                message: "Terdapat produk yang menggunakan kategori ini!",
                data: product,
            });
        }

        await category.deleteOne();
        return res.status(200).json({
            message: "Kategori berhasil dihapus!",
            data: category,
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message,
            data: err.errors,
        });
    }
};
const index = async (req, res, next) => {
    try {
        const { id } = req.params;
        let category;
        if (id) {
            category = await Category.findById(id);
        } else {
            category = await Category.find();
        }
        return res.status(200).json({
            message: "Kategori berhasil didapatkan!",
            data: category,
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message,
            data: err.errors,
        });
    }
};

module.exports = { store, update, destroy, index };
