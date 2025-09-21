const User = require("../user/model");
const Category = require("../category/model");
const Product = require("../product/model");
const Order = require("../order/model");
const config = require("../../config/config");
const dummy = require("./dataDummy");

const users = async (req, res, next) => {
    try {
        const response = await User.create(dummy.users);
        return res.status(200).json({
            message: "Data dummy user berhasil dimasukkan!",
            data: {
                jumlah: response.length,
            },
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message,
            data: err.errors,
        });
    }
};

const categories = async (req, res, next) => {
    try {
        const response = await Category.insertMany(dummy.categories);
        return res.status(200).json({
            message: "Data dummy category berhasil dimasukkan!",
            data: {
                jumlah: response.length,
            },
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message,
            data: err.errors,
        });
    }
};

const products = async (req, res, next) => {
    try {
        const categories = await Category.find();
        if (categories.length == 0) {
            return res.status(403).json({
                message: "Harus menambahkan data dummy category dahulu!",
            });
        }
        let payload = [];
        for (let i = 0; i < categories.length; i++) {
            const categoryCurr = categories[i];
            const productsFilter = dummy.products.filter((e) => {
                return e.pd_ct_id == categoryCurr.ct_code;
            });
            for (let k = 0; k < productsFilter.length; k++) {
                const productCurr = productsFilter[k];
                payload.push({
                    ...productCurr,
                    pd_ct_id: categoryCurr.ct_id,
                });
            }
        }
        const response = await Product.insertMany(payload);
        return res.status(200).json({
            message: "Data dummy produk berhasil dimasukkan!",
            data: {
                jumlah: response.length,
            },
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message,
            data: err.errors,
        });
    }
};

const orders = async (req, res, next) => {
    try {
        const product = await Product.findOne();
        if (!product) {
            return res.status(403).json({
                message: "Harus menambahkan data dummy product dahulu!",
            });
        }
        let payload = [];
        for (let i = 0; i < dummy.orders.length; i++) {
            const orderCurr = dummy.orders[i];
            const productCurr = await Product.findOne({
                pd_code: orderCurr.or_pd_id,
            });
            payload.push({
                ...orderCurr,
                or_pd_id: productCurr.pd_id,
            });
        }
        const response = await Order.insertMany(payload);
        return res.status(200).json({
            message: "Data dummy order berhasil dimasukkan!",
            data: {
                jumlah: response.length,
            },
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message,
            data: err.errors,
        });
    }
};

module.exports = { users, categories, products, orders };
