const router = require("express").Router();
const userController = require("./controller");
const authToken = require("../../services/authToken");

router.get("/", authToken, userController.index);
router.get("/me", authToken, userController.me);
router.get("/:id", authToken, userController.index);
router.post("/", authToken, userController.add);
router.put("/:id", authToken, userController.update);
router.delete("/:id", authToken, userController.destroy);

module.exports = router;
