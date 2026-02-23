const router = require("express").Router();
const AIController = require("../controllers/aiController");
const authentication = require("../middlewares/authentication");

router.use(authentication);

router.post("/ai/recommend", AIController.recommendBuild);

module.exports = router;
