const router = require("express").Router();
const productController = require("./controller");
const authToken = require("../../services/authToken");

router.post("/", authToken, productController.store);
router.get("/", authToken, productController.index);
router.get("/:id", authToken, productController.indexDetail);
router.put("/:id", authToken, productController.update);
router.delete("/:id", authToken, productController.destroy);

module.exports = router;
