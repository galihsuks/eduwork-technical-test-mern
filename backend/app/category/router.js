const router = require("express").Router();
const categoryController = require("./controller");
const authToken = require("../../services/authToken");

router.post("/", authToken, categoryController.store);
router.get("/", authToken, categoryController.index);
router.get("/:id", authToken, categoryController.index);
router.put("/:id", authToken, categoryController.update);
router.delete("/:id", authToken, categoryController.destroy);
module.exports = router;
