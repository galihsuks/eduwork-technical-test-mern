const Order = require("./model");
const mongoose = require("mongoose");
const Product = require("../product/model");

const store = async (req, res, next) => {
    try {
        let payload = req.body;

        if (!payload.or_product) {
            return res.status(400).json({
                message: "Produk tidak ditemukan!",
                data: null,
            });
        }

        // cari product
        let queryProduct = [
            { pd_code: payload.or_product },
            { pd_name: { $regex: payload.or_product, $options: "i" } },
        ];
        if (mongoose.Types.ObjectId.isValid(payload.or_product)) {
            queryProduct.push({ pd_id: payload.or_product });
        }
        const product = await Product.findOne({ $or: queryProduct });
        if (product) payload = { ...payload, or_pd_id: product.pd_id };
        else {
            return res.status(400).json({
                message: "Produk tidak ditemukan!",
                data: null,
            });
        }
        delete payload.or_product;

        // tambahakn amountnya aja kalau produknya udah ada yg di order
        let orderExist = await Order.findOne({ or_pd_id: product.pd_id });
        if (orderExist) {
            orderExist.or_amount =
                Number(orderExist.or_amount) + Number(payload.or_amount);
            await orderExist.save();
            return res.status(200).json({
                message: "Order berhasil diupdate!",
                data: orderExist,
            });
        }

        const order = new Order(payload);
        await order.save();
        return res.status(200).json({
            message: "Order berhasil dibuat!",
            data: order,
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
        let { or_amount } = req.body;
        const { id } = req.params;
        const order = await Order.findByIdAndUpdate(id, { or_amount });
        if (!order) {
            return res.status(400).json({
                message: "Order tidak ditemukan!",
                data: null,
            });
        }
        return res.status(200).json({
            message: "Order berhasil diubah!",
            data: order,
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
        if (id) {
            const order = await Order.findById(id).populate("product");
            if (!order) {
                return res.status(400).json({
                    message: "Order tidak ditemukan!",
                    data: order,
                });
            }
            return res.status(200).json({
                message: "Order berhasil didapatkan!",
                data: order,
            });
        }
        let { pag = 1 } = req.query;
        const limit = 10;
        const skip = (pag - 1) * limit;
        const count = await Order.find().countDocuments();
        const orders = await Order.find()
            .skip(parseInt(skip))
            .limit(parseInt(limit))
            .populate("product")
            .sort("-or_created_at");
        return res.status(200).json({
            message: "Order berhasil didapatkan!",
            data: {
                orders,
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

const destroy = async (req, res, next) => {
    try {
        const order = await Order.findByIdAndDelete(req.params.id);
        if (!order) {
            return res.status(400).json({
                message: "Order tidak ditemukan!",
                data: null,
            });
        }
        return res.status(200).json({
            message: "Order berhasil dihapus!",
            data: order,
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message,
            data: err.errors,
        });
    }
};

module.exports = { store, index, update, destroy };
