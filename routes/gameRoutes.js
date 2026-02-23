const router = require("express").Router();
const GameController = require("../controllers/gameController");
const authentication = require("../middlewares/authentication");

router.use(authentication);

router.get("/games/search", GameController.searchGame);
router.get("/games/:id", GameController.gameDetail);
router.post("/games/analyze", GameController.analyzeBuild);

module.exports = router;
