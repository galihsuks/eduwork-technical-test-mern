require("dotenv").config();
const jwt = require("jsonwebtoken");
const config = require("../config/config");

function authenticateToken(req, res, next) {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];
    if (token == null) {
        return res.status(401).json({
            message: "Login dahulu!",
            data: null,
        });
    }

    jwt.verify(token, config.secretKey, async (err, payload) => {
        if (err) {
            return res.status(401).json({
                message: "Login dahulu!",
                data: null,
            });
        }
        req.user = payload;
        next();
    });
}
module.exports = authenticateToken;
