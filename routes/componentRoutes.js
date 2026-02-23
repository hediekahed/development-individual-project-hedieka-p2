const router = require("express").Router();
const ComponentController = require("../controllers/componentController");

router.get("/components", ComponentController.getComponents);

module.exports = router;
