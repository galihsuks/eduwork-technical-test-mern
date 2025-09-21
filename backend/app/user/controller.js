const User = require("../user/model");
const config = require("../../config/config");

const add = async (req, res) => {
    try {
        const payload = req.body;
        const user = new User(payload);
        await user.save();
        return res.status(200).json({
            message: "User berhasil ditambahkan!",
            data: user,
        });
    } catch (err) {
        if (err.name === "ValidationError") {
            const messages = Object.values(err.errors).map((e) => e.message);
            return res.status(400).json({
                message: messages[0], // kalau mau ambil pertama aja
                data: null,
            });
        }
        return res.status(500).json({
            message: err.message,
            data: err.errors,
        });
    }
};

const index = async (req, res) => {
    try {
        const { id } = req.params;
        let user;
        if (id) {
            user = await User.findById(id);
        } else {
            user = await User.find();
        }
        return res.status(200).json({
            message: "User berhasil didapatkan!",
            data: user,
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message,
            data: err.errors,
        });
    }
};

const me = async (req, res) => {
    try {
        console.log(req.user.us_email);
        const user = await User.findOne({ us_email: req.user.us_email });
        return res.status(200).json({
            message: "User berhasil didapatkan!",
            data: user,
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message,
            data: err.errors,
        });
    }
};

const update = async (req, res) => {
    try {
        const payload = req.body;
        const { id } = req.params;
        const user = await User.findByIdAndUpdate(id, payload);
        if (!user) {
            return res.status(400).json({
                message: "User tidak ditemukan!",
                data: null,
            });
        }
        return res.status(200).json({
            message: "User berhasil diubah!",
            data: user,
        });
    } catch (err) {
        if (err.name === "ValidationError") {
            const messages = Object.values(err.errors).map((e) => e.message);
            return res.status(400).json({
                message: messages[0], // kalau mau ambil pertama aja
                data: null,
            });
        }
        return res.status(500).json({
            message: err.message,
            data: err.errors,
        });
    }
};

const destroy = async (req, res) => {
    try {
        const user = await User.findByIdAndDelete(req.params.id);
        return res.status(200).json({
            message: "User berhasil dihapus!",
            data: user,
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message,
            data: err.errors,
        });
    }
};

module.exports = { add, index, update, destroy, me };
