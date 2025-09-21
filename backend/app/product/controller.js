const Product = require("./model");
const Category = require("../category/model");
const Order = require("../order/model");
const mongoose = require("mongoose");

const store = async (req, res, next) => {
    try {
        let payload = req.body;

        // cari category
        let queryCategory = [
            { ct_code: payload.pd_category },
            { ct_name: { $regex: payload.pd_category, $options: "i" } },
        ];
        if (mongoose.Types.ObjectId.isValid(payload.pd_category)) {
            queryCategory.push({ ct_id: payload.pd_category });
        }
        const category = await Category.findOne({ $or: queryCategory });
        if (category) payload = { ...payload, pd_ct_id: category.ct_id };
        else {
            return res.status(400).json({
                message: "Kategori tidak ditemukan!",
                data: null,
            });
        }
        delete payload.pd_category;

        // generate pd_code
        const lastProduct = await Product.findOne({
            pd_code: { $regex: `${category.ct_code}-`, $options: "i" },
        }).sort({ pd_code: -1 });
        const lastCode = lastProduct
            ? Number(lastProduct.pd_code.split("-")[1])
            : 0;
        payload.pd_code = `${category.ct_code}-${String(lastCode + 1).padStart(
            4,
            "0"
        )}`;

        const product = new Product(payload);
        await product.save();
        return res.status(200).json({
            message: "Produk berhasil ditambahkan!",
            data: product,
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
        const { pag = 1, q = "", category = "" } = req.query;
        let criteria = {};
        if (q.length) {
            criteria = {
                ...criteria,
                pd_name: { $regex: `${q}`, $options: "i" },
            };
        }
        if (category.length) {
            const categoryResult = await Category.findOne({
                ct_code: category,
            });
            if (categoryResult)
                criteria = { ...criteria, pd_ct_id: categoryResult.ct_id };
        }

        const limit = 10;
        const skip = (pag - 1) * limit;
        const count = await Product.find(criteria).countDocuments();
        const products = await Product.find(criteria)
            .skip(parseInt(skip))
            .limit(parseInt(limit))
            .populate("category");
        return res.status(200).json({
            message: "Produk berhasil didapatkan!",
            data: {
                products,
                count,
            },
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message,
            data: err.errors,
        });
    }
};
const indexDetail = async (req, res, next) => {
    try {
        const product = await Product.findById(req.params.id).populate(
            "category"
        );
        if (!product) {
            return res.status(400).json({
                message: "Produk tidak ditemukan!",
                data: null,
            });
        }
        return res.status(200).json({
            message: "Produk berhasil didapatkan!",
            data: product,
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
        let payload = req.body;
        const { id } = req.params;
        const product = await Product.findById(id);
        if (!product) {
            return res.status(400).json({
                message: "Produk tidak ditemukan!",
                data: null,
            });
        }

        if (payload.pd_category) {
            // cari category
            let queryCategory = [
                { ct_code: payload.pd_category },
                { ct_name: { $regex: payload.pd_category, $options: "i" } },
            ];
            if (mongoose.Types.ObjectId.isValid(payload.pd_category)) {
                queryCategory.push({ ct_id: payload.pd_category });
            }
            const category = await Category.findOne({ $or: queryCategory });
            if (category) payload = { ...payload, pd_ct_id: category.ct_id };
            else {
                return res.status(400).json({
                    message: "Kategori tidak ditemukan!",
                    data: null,
                });
            }
            delete payload.pd_category;

            if (String(category.ct_id) != String(product.pd_ct_id)) {
                // update pd_code karena mengandung code dari category
                const lastProduct = await Product.findOne({
                    pd_code: { $regex: `${category.ct_code}-`, $options: "i" },
                }).sort({ pd_code: -1 });
                const lastCode = lastProduct
                    ? Number(lastProduct.pd_code.split("-")[1])
                    : 0;
                payload.pd_code = `${category.ct_code}-${String(
                    lastCode + 1
                ).padStart(4, "0")}`;
            }
        }

        product.set(payload);
        await product.save();
        return res.status(200).json({
            message: "Produk berhasil diupdate!",
            data: product,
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
        const product = await Product.findByIdAndDelete(req.params.id);
        if (!product) {
            return res.status(400).json({
                message: "Produk tidak ditemukan!",
                data: null,
            });
        }

        // hapus ordernya
        await Order.findOneAndDelete({ or_pd_id: product.pd_id });

        return res.status(200).json({
            message: "Produk berhasil dihapus!",
            data: product,
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message,
            data: err.errors,
        });
    }
};

module.exports = { store, index, update, destroy, indexDetail };
