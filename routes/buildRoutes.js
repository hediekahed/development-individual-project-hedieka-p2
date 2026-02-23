const router = require("express").Router();
const BuildController = require("../controllers/buildController");
const authentication = require("../middlewares/authentication");

router.use(authentication);

router.post("/builds", BuildController.createBuild);
router.get("/builds", BuildController.getMyBuilds);
router.post("/builds/:id/components", BuildController.addComponent);
router.delete("/builds/:id/components/:componentId", BuildController.removeComponent);
router.put("/builds/:id/components/:componentId", BuildController.replaceComponent);

module.exports = router;
