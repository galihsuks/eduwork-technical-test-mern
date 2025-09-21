const User = require("../user/model");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const config = require("../../config/config");

const login = async (req, res) => {
    try {
        const { email, password } = req.body;
        const user = await User.findOne({ us_email: email }).select(
            "-__v -us_created_at -us_updated_at -_id"
        );
        if (!user) {
            return res.status(400).json({
                message: "Email tidak ditemukan!",
                data: null,
            });
        }
        if (!bcrypt.compareSync(password, user.us_password)) {
            return res.status(400).json({
                message: "Password salah!",
                data: null,
            });
        }
        const { us_password, ...payloadJWT } = user.toJSON();
        const token = jwt.sign(payloadJWT, config.secretKey);
        return res.status(200).json({
            message: "Login berhasil!",
            data: {
                user: payloadJWT,
                token,
            },
        });
    } catch (err) {
        return res.status(500).json({
            message: err.message,
            data: err.errors,
        });
    }
};

module.exports = { login };
