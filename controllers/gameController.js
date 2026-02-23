const axios = require("axios");
const { Build, Component } = require("../models");

class GameController {

  // 🔍 SEARCH GAME
  static async searchGame(req, res, next) {
    try {

      const { search } = req.query;

      const response = await axios.get(
        `https://api.rawg.io/api/games`,
        {
          params: {
            key: process.env.RAWG_API_KEY,
            search
          }
        }
      );

      res.json(response.data.results);

    } catch (err) {
      next(err);
    }
  }

  // 🎮 GET GAME DETAIL
  static async gameDetail(req, res, next) {
    try {

      const { id } = req.params;

      const response = await axios.get(
        `https://api.rawg.io/api/games/${id}`,
        {
          params: {
            key: process.env.RAWG_API_KEY
          }
        }
      );

      res.json(response.data);

    } catch (err) {
      next(err);
    }
  }

  // 🧠 ANALYZE BUILD VS GAME
  static async analyzeBuild(req, res, next) {
    try {

      const { buildId, gameId } = req.body;

      const build = await Build.findByPk(buildId, {
        include: Component
      });

      if (!build) {
        return res.status(404).json({ message: "Build not found" });
      }

      const response = await axios.get(
        `https://api.rawg.io/api/games/${gameId}`,
        {
          params: {
            key: process.env.RAWG_API_KEY
          }
        }
      );

      const game = response.data;

      const pcRequirements = game.platforms?.[0]?.requirements_en;

      let analysis = "No requirement data available.";

      if (pcRequirements) {
        analysis = `
Game: ${game.name}

Minimum Requirements:
${pcRequirements.minimum}

Recommended Requirements:
${pcRequirements.recommended}
        `;
      }

      res.json({
        buildName: build.name,
        totalPrice: build.totalPrice,
        gameAnalysis: analysis
      });

    } catch (err) {
      next(err);
    }
  }

}

module.exports = GameController;
