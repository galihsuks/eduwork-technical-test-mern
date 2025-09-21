const router = require("express").Router();
const orderController = require("./controller");
const authToken = require("../../services/authToken");

router.get("/:id", authToken, orderController.index);
router.get("/", authToken, orderController.index);
router.post("/", authToken, orderController.store);
router.put("/:id", authToken, orderController.update);
router.delete("/:id", authToken, orderController.destroy);

module.exports = router;
